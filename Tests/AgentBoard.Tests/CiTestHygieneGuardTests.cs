using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Tests.TestHelpers;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 毫秒级静态守卫单测：扫描 Tests/AgentBoard.Tests/**/*.cs，在本机 dotnet test 阶段即拦截
/// 导致“本机全绿、GitHub Actions Windows Runner CI 失败”的典型脆弱测试写法。
/// </summary>
public sealed class CiTestHygieneGuardTests
{
    private static readonly Regex BareGitInitWithoutBranchRegex = new(
        @"(?:\[\s*""init""(?:\s*,\s*""--bare"")?\s*(?:,\s*[^\]""]*?)?\]|\""init\""\s*,\s*\""--bare\""\s*\))",
        RegexOptions.Compiled);

    private static readonly Regex ProcessStartInfoBlockRegex = new(
        @"new(?:\s+(?:System\.Diagnostics\.)?ProcessStartInfo(?:\s*\((?>[^();]*)(?:\((?>[^();]*)\)(?>[^();]*))*\))?|\s*\((?>[^();]*)(?:\((?>[^();]*)\)(?>[^();]*))*\))\s*\{(?<body>[^{}]*RedirectStandardInput\s*=\s*(?:true|[^\r\n,;]+)[^{}]*)\}",
        RegexOptions.Compiled | RegexOptions.Singleline);

    private static readonly Regex RedirectStandardInputAssignmentRegex = new(
        @"\.RedirectStandardInput\s*=\s*(?!false\b)",
        RegexOptions.Compiled);

    private static readonly Regex BareSetEnvironmentVariableRegex = new(
        @"\bEnvironment\.SetEnvironmentVariable\s*\(",
        RegexOptions.Compiled);

    private static readonly Regex ColdPowerShellFileNameRegex = new(
        @"FileName\s*=\s*""powershell(?:\.exe)?""",
        RegexOptions.Compiled | RegexOptions.IgnoreCase);

    // 匹配字符串字面量中 .cmd 风格的追加重定向：>>"..." / >> "..." / >>\"{var}\"
    private static readonly Regex CmdAppendRedirectRegex = new(
        @">>\s*(?:\\?""|')?(?:\{[A-Za-z0-9_.]+\}|[^""'\r\n;]+)",
        RegexOptions.Compiled);

    // 匹配文件存在性轮询内裸调 File.ReadAllText / File.ReadAllBytes / File.ReadAllLines / File.OpenText（默认 FileShare.Read 会阻断外部子进程写句柄）
    private static readonly Regex BareFileReadInPollingRegex = new(
        @"\bFile\.(?:ReadAllText|ReadAllBytes|ReadAllLines|OpenText)(?:Async)?\s*\(",
        RegexOptions.Compiled);

    // 匹配文件存在性轮询内未配对 FileShare.ReadWrite 的 StreamReader 构造
    private static readonly Regex StreamReaderCtorRegex = new(
        @"(?:\bnew\s+(?:System\.IO\.)?StreamReader\s*\(|\bStreamReader\s+[A-Za-z_][A-Za-z0-9_]*\s*=\s*new\s*\()",
        RegexOptions.Compiled);

    // Guard #6: 禁止进程全局 SqliteConnection.ClearAllPools()（跨并行测试破坏他人连接池）
    private static readonly Regex ClearAllPoolsRegex = new(
        @"\bSqliteConnection\.ClearAllPools\s*\(",
        RegexOptions.Compiled);

    // Guard #7: 禁止无 CancellationToken 且未链式 .WaitAsync(...) 的裸 .WaitForExitAsync()
    private static readonly Regex BareWaitForExitAsyncRegex = new(
        @"\.WaitForExitAsync\s*\(\s*\)",
        RegexOptions.Compiled);

    private static readonly Regex ChainedWaitForExitAsyncWithWaitAsyncRegex = new(
        @"\.WaitForExitAsync\s*\(\s*\)\s*\.WaitAsync\s*\(",
        RegexOptions.Compiled);

    // Guard #8: 禁止丢弃返回值、无超时或 < 10000ms 的 Process.WaitForExit(...)
    private static readonly Regex ProcessWaitForExitCallRegex = new(
        @"\.WaitForExit\s*\((?<args>(?:[^()]|\([^()]*\))*)\)",
        RegexOptions.Compiled);

    private static readonly Regex DiscardedWaitForExitStatementRegex = new(
        @"^(?:_\s*=\s*)?[A-Za-z_][A-Za-z0-9_.\[\]?]*\.WaitForExit\s*\(",
        RegexOptions.Compiled);

    private static readonly Regex IntegerLiteralRegex = new(
        @"^[0-9][0-9_]*$",
        RegexOptions.Compiled);

    private static readonly Regex TimeSpanFromMsRegex = new(
        @"TimeSpan\.FromMilliseconds\s*\(\s*(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\s*\)",
        RegexOptions.Compiled);

    private static readonly Regex TimeSpanFromSecondsRegex = new(
        @"TimeSpan\.FromSeconds\s*\(\s*(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\s*\)",
        RegexOptions.Compiled);

    // Guard #9: 禁止 < 1500ms 的紧 Stopwatch 上限断言
    private static readonly Regex TightStopwatchMsRegex = new(
        @"\.ElapsedMilliseconds\s*<=?\s*(?<val>[0-9][0-9_]*)\b",
        RegexOptions.Compiled);

    private static readonly Regex TightStopwatchMsReversedRegex = new(
        @"\b(?<val>[0-9][0-9_]*)\s*>=?\s*[A-Za-z_][A-Za-z0-9_.]*\.ElapsedMilliseconds\b",
        RegexOptions.Compiled);

    private static readonly Regex TightStopwatchTotalMsRegex = new(
        @"\.Elapsed\.TotalMilliseconds\s*<=?\s*(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\b",
        RegexOptions.Compiled);

    private static readonly Regex TightStopwatchTotalMsReversedRegex = new(
        @"\b(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\s*>=?\s*[A-Za-z_][A-Za-z0-9_.]*\.Elapsed\.TotalMilliseconds\b",
        RegexOptions.Compiled);

    private static readonly Regex TightStopwatchTimeSpanMsRegex = new(
        @"\.Elapsed\s*<=?\s*TimeSpan\.FromMilliseconds\s*\(\s*(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\s*\)",
        RegexOptions.Compiled);

    private static readonly Regex TightStopwatchTimeSpanSecRegex = new(
        @"\.Elapsed\s*<=?\s*TimeSpan\.FromSeconds\s*\(\s*(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\s*\)",
        RegexOptions.Compiled);

    private static readonly Regex TightStopwatchInRangeRegex = new(
        @"Assert\.InRange\s*\(\s*[A-Za-z_][A-Za-z0-9_.]*\.Elapsed(?:Milliseconds|\.TotalMilliseconds)\s*,[^,]+,\s*(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\s*[,)]",
        RegexOptions.Compiled);

    // Guard #10: 禁止总时长 <= 2000ms 的固定小次数 for + Task.Delay 轮询
    private static readonly Regex FixedCountForLoopHeaderRegex = new(
        @"\bfor\s*\(\s*(?:int|var)\s+(?<var>[A-Za-z_][A-Za-z0-9_]*)\s*=\s*(?<start>[0-9][0-9_]*)\s*;\s*\k<var>\s*(?<op><=|<)\s*(?<limit>[0-9][0-9_]*)\s*;",
        RegexOptions.Compiled);

    private static readonly Regex TaskDelayIntMsRegex = new(
        @"\bTask\.Delay\s*\(\s*(?<val>[0-9][0-9_]*)\s*[,)]",
        RegexOptions.Compiled);

    private static readonly Regex TaskDelayTimeSpanMsRegex = new(
        @"\bTask\.Delay\s*\(\s*TimeSpan\.FromMilliseconds\s*\(\s*(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\s*\)\s*[,)]",
        RegexOptions.Compiled);

    private static readonly Regex TaskDelayTimeSpanSecRegex = new(
        @"\bTask\.Delay\s*\(\s*TimeSpan\.FromSeconds\s*\(\s*(?<val>[0-9][0-9_]*(?:\.[0-9]+)?)\s*\)\s*[,)]",
        RegexOptions.Compiled);

    // Guard #11: 禁止轮询 .CurrentStepId 却未校验 Running/SessionId 的半就绪循环
    private static readonly Regex WaitUntilCallStartRegex = new(
        @"\bWaitUntil(?:Value)?Async\s*\(",
        RegexOptions.Compiled);

    // 行为: 静态守卫拦截全部 11 类 CI 脆弱测试写法（Guard #1-#11）
    [Fact]
    public void TestSuite_CompliesWithCiDeterminismHygieneGuards()
    {
        string testsDir = ResolveTestsProjectDirectory();
        List<string> violations = [];

        foreach (string filePath in Directory.EnumerateFiles(testsDir, "*.cs", SearchOption.AllDirectories))
        {
            string fileName = Path.GetFileName(filePath);
            if (string.Equals(fileName, nameof(CiTestHygieneGuardTests) + ".cs", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string relPath = Path.GetRelativePath(testsDir, filePath).Replace('\\', '/');
            string content = File.ReadAllText(filePath);
            violations.AddRange(ScanSourceForViolations(relPath, content));
        }

        Assert.True(
            violations.Count == 0,
            "检测到违反 CI 测试确定性守卫的写法：\n - " + string.Join("\n - ", violations));
    }

    // 行为: 静态守卫能准确识别非原子.cmd多行追加与轮询循环内裸File.ReadAllTextAsync违规样本
    [Fact]
    public void HygieneScanner_DetectsUnsafeCmdMultiAppendAndPollingFileReadAllText()
    {
        const string unsafeCmdSource = """
            string cmd = Path.Combine(dir, "stub.cmd");
            File.WriteAllText(cmd,
                $"@echo off\r\n>\"{outFile}\" echo A=1\r\n>>\"{outFile}\" echo B=2\r\n>>\"{outFile}\" echo END\r\n");
            """;
        List<string> cmdViolations = ScanSourceForViolations("SampleUnsafeCmd.cs", unsafeCmdSource);
        Assert.Contains(cmdViolations, v => v.Contains("多行 >>", StringComparison.Ordinal));

        const string safeAtomicCmdSource = """
            string tmpFile = outFile + ".tmp";
            string cmd = Path.Combine(dir, "stub.cmd");
            File.WriteAllText(cmd,
                $"@echo off\r\n>\"{tmpFile}\" echo A=1\r\n>>\"{tmpFile}\" echo B=2\r\nmove /Y \"{tmpFile}\" \"{outFile}\" >nul\r\n");
            """;
        Assert.Empty(ScanSourceForViolations("SampleSafeAtomicCmd.cs", safeAtomicCmdSource));

        const string unsafePollingSource = """
            while (DateTimeOffset.UtcNow < deadline)
            {
                if (File.Exists(filePath))
                {
                    string txt = await File.ReadAllTextAsync(filePath, Encoding.UTF8);
                    if (txt.Contains("END")) return txt;
                }
                await Task.Delay(30);
            }
            """;
        List<string> pollViolations = ScanSourceForViolations("SampleUnsafePoll.cs", unsafePollingSource);
        Assert.Contains(pollViolations, v => v.Contains("File.ReadAllText", StringComparison.Ordinal));

        const string unsafeReadAllBytesPollingSource = """
            while (DateTimeOffset.UtcNow < deadline)
            {
                if (File.Exists(filePath))
                {
                    byte[] raw = await File.ReadAllBytesAsync(filePath);
                    if (raw.Length > 0) return raw;
                }
                await Task.Delay(30);
            }
            """;
        List<string> bytesPollViolations = ScanSourceForViolations("SampleUnsafeBytesPoll.cs", unsafeReadAllBytesPollingSource);
        Assert.Contains(bytesPollViolations, v => v.Contains("File.ReadAllBytes", StringComparison.Ordinal));

        const string unsafeStreamReaderPollingSource = """
            while (DateTimeOffset.UtcNow < deadline)
            {
                if (File.Exists(filePath))
                {
                    using StreamReader sr = new(filePath, Encoding.UTF8);
                    string txt = await sr.ReadToEndAsync();
                    if (txt.Contains("END")) return txt;
                }
                await Task.Delay(30);
            }
            """;
        List<string> readerPollViolations = ScanSourceForViolations("SampleUnsafeReaderPoll.cs", unsafeStreamReaderPollingSource);
        Assert.Contains(readerPollViolations, v => v.Contains("StreamReader", StringComparison.Ordinal));

        const string safeSharedStreamReaderPollingSource = """
            while (DateTimeOffset.UtcNow < deadline)
            {
                if (File.Exists(filePath))
                {
                    using FileStream fs = new(filePath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
                    using StreamReader sr = new(fs, Encoding.UTF8);
                    string txt = await sr.ReadToEndAsync();
                    if (txt.Contains("END")) return txt;
                }
                await Task.Delay(30);
            }
            """;
        Assert.Empty(ScanSourceForViolations("SampleSafeSharedReaderPoll.cs", safeSharedStreamReaderPollingSource));

        const string unsafeParamPsiSource = """
            ProcessStartInfo psi = new ProcessStartInfo("git", "status")
            {
                UseShellExecute = false,
                RedirectStandardInput = true,
                RedirectStandardOutput = true
            };
            """;
        List<string> paramPsiViolations = ScanSourceForViolations("SampleUnsafeParamPsi.cs", unsafeParamPsiSource);
        Assert.Contains(paramPsiViolations, v => v.Contains("StandardInputEncoding", StringComparison.Ordinal));

        const string unsafeTargetTypedPsiSource = """
            ProcessStartInfo psi = new("git")
            {
                RedirectStandardInput = true
            };
            """;
        Assert.Contains(
            ScanSourceForViolations("SampleUnsafeTargetTypedPsi.cs", unsafeTargetTypedPsiSource),
            v => v.Contains("StandardInputEncoding", StringComparison.Ordinal));

        const string unsafeAssignPsiSource = """
            ProcessStartInfo psi = new("git");
            psi.RedirectStandardInput = true;
            """;
        Assert.Contains(
            ScanSourceForViolations("SampleUnsafeAssignPsi.cs", unsafeAssignPsiSource),
            v => v.Contains("StandardInputEncoding", StringComparison.Ordinal));

        const string safeParamPsiSource = """
            ProcessStartInfo psi = new ProcessStartInfo("git", "status")
            {
                UseShellExecute = false,
                RedirectStandardInput = true,
                StandardInputEncoding = new UTF8Encoding(false)
            };
            """;
        Assert.Empty(ScanSourceForViolations("SampleSafeParamPsi.cs", safeParamPsiSource));

        const string unsafeSetEnvSource = """
            Environment.SetEnvironmentVariable("AGENTBOARD_TASK_ID", "999");
            """;
        List<string> setEnvViolations = ScanSourceForViolations("SampleUnsafeSetEnv.cs", unsafeSetEnvSource);
        Assert.Contains(setEnvViolations, v => v.Contains("Environment.SetEnvironmentVariable", StringComparison.Ordinal));
        Assert.Empty(ScanSourceForViolations("TestHelpers/CiTestEnvironmentIsolation.cs", unsafeSetEnvSource));
    }

    // 行为: Guard #6-#11 能准确识别 ClearAllPools、裸 WaitForExitAsync、不安全 WaitForExit、紧 Stopwatch、短 for+Task.Delay 与半就绪 CurrentStepId 轮询，并对合法写法与 escape-hatch 零误报
    [Fact]
    public void HygieneScanner_Guards6To11_ValidatePositiveNegativeAndEscapeHatches()
    {
        // --- Guard #6: SqliteConnection.ClearAllPools ---
        Assert.Contains(
            ScanSourceForViolations("G6Unsafe.cs", "SqliteConnection.ClearAllPools();"),
            v => v.Contains("SqliteConnection.ClearAllPools", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G6UnsafeFqn.cs", "Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();"),
            v => v.Contains("SqliteConnection.ClearAllPools", StringComparison.Ordinal));
        Assert.Empty(ScanSourceForViolations("G6Safe.cs", """
            // 严禁调用 SqliteConnection.ClearAllPools()
            TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
            """));
        Assert.Empty(ScanSourceForViolations("G6Escape.cs", "SqliteConnection.ClearAllPools(); // ci-guard: allow-clear-all-pools"));

        // --- Guard #7: 裸 WaitForExitAsync() ---
        Assert.Contains(
            ScanSourceForViolations("G7UnsafeBare.cs", "await proc.WaitForExitAsync();"),
            v => v.Contains("WaitForExitAsync", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G7UnsafeConfigureAwait.cs", "await proc.WaitForExitAsync().ConfigureAwait(false);"),
            v => v.Contains("WaitForExitAsync", StringComparison.Ordinal));
        Assert.Empty(ScanSourceForViolations("G7SafeCt.cs", "await proc.WaitForExitAsync(cts.Token);"));
        Assert.Empty(ScanSourceForViolations("G7SafeChained.cs", "await proc.WaitForExitAsync().WaitAsync(TimeSpan.FromSeconds(25));"));
        Assert.Empty(ScanSourceForViolations("G7SafeChainedMultiline.cs", """
            await proc.WaitForExitAsync()
                .WaitAsync(TimeSpan.FromSeconds(25));
            """));
        Assert.Empty(ScanSourceForViolations("G7Escape.cs", "await proc.WaitForExitAsync(); // ci-guard: allow-unbounded-wait-for-exit"));

        // --- Guard #8: 丢弃返回值或 <10s 的 Process.WaitForExit ---
        Assert.Contains(
            ScanSourceForViolations("G8UnsafeDiscarded.cs", "proc.WaitForExit(15_000);"),
            v => v.Contains("WaitForExit", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G8UnsafeExplicitDiscard.cs", "_ = proc.WaitForExit(20000);"),
            v => v.Contains("WaitForExit", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G8UnsafeShortInt.cs", "Assert.True(proc.WaitForExit(5000));"),
            v => v.Contains("WaitForExit", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G8UnsafeShortBoundary.cs", "Assert.True(proc.WaitForExit(9_999));"),
            v => v.Contains("WaitForExit", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G8UnsafeShortTimeSpan.cs", "Assert.True(proc.WaitForExit(TimeSpan.FromSeconds(5)));"),
            v => v.Contains("WaitForExit", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G8UnsafeUnbounded.cs", "proc.WaitForExit();"),
            v => v.Contains("WaitForExit", StringComparison.Ordinal));
        Assert.Empty(ScanSourceForViolations("G8SafeAssert.cs", """Assert.True(proc.WaitForExit(20_000), "timeout");"""));
        Assert.Empty(ScanSourceForViolations("G8SafeIf.cs", "if (!proc.WaitForExit(10_000)) throw new TimeoutException();"));
        Assert.Empty(ScanSourceForViolations("G8SafeTimeSpan.cs", "bool exited = proc.WaitForExit(TimeSpan.FromSeconds(15));"));
        Assert.Empty(ScanSourceForViolations("G8Escape.cs", "proc.WaitForExit(5000); // ci-guard: allow-short-wait-for-exit"));

        // --- Guard #9: <1500ms 紧 Stopwatch 上限断言 ---
        Assert.Contains(
            ScanSourceForViolations("G9UnsafeMs.cs", "Assert.True(sw.ElapsedMilliseconds < 800);"),
            v => v.Contains("Stopwatch", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G9UnsafeLeq.cs", "Assert.True(sw.ElapsedMilliseconds <= 1_499);"),
            v => v.Contains("Stopwatch", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G9UnsafeReversed.cs", "Assert.True(1000 > sw.ElapsedMilliseconds);"),
            v => v.Contains("Stopwatch", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G9UnsafeTotalMs.cs", "Assert.True(sw.Elapsed.TotalMilliseconds < 1200);"),
            v => v.Contains("Stopwatch", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G9UnsafeTimeSpanSec.cs", "Assert.True(sw.Elapsed < TimeSpan.FromSeconds(1));"),
            v => v.Contains("Stopwatch", StringComparison.Ordinal));
        Assert.Contains(
            ScanSourceForViolations("G9UnsafeInRange.cs", "Assert.InRange(sw.ElapsedMilliseconds, 0, 1200);"),
            v => v.Contains("Stopwatch", StringComparison.Ordinal));
        Assert.Empty(ScanSourceForViolations("G9SafeBoundary.cs", "Assert.True(sw.ElapsedMilliseconds < 1500);"));
        Assert.Empty(ScanSourceForViolations("G9SafeWide.cs", "Assert.True(sw.ElapsedMilliseconds < 2500);"));
        Assert.Empty(ScanSourceForViolations("G9SafeLowerBound.cs", "Assert.True(sw.ElapsedMilliseconds >= 200);"));
        Assert.Empty(ScanSourceForViolations("G9SafeTimeSpan.cs", "Assert.True(sw.Elapsed < TimeSpan.FromSeconds(12));"));
        Assert.Empty(ScanSourceForViolations("G9Escape.cs", "Assert.True(sw.ElapsedMilliseconds < 500); // ci-guard: allow-tight-stopwatch"));

        // --- Guard #10: <=2000ms 固定小次数 for + Task.Delay 轮询 ---
        const string g10UnsafeBoundary = """
            for (int i = 0; i < 40; i++)
            {
                if (ready) break;
                await Task.Delay(50);
            }
            """;
        Assert.Contains(
            ScanSourceForViolations("G10UnsafeBoundary.cs", g10UnsafeBoundary),
            v => v.Contains("for + Task.Delay", StringComparison.Ordinal));

        const string g10UnsafeTimeSpan = """
            for (int attempt = 1; attempt <= 20; attempt++)
            {
                if (ready) break;
                await Task.Delay(TimeSpan.FromMilliseconds(25), ct);
            }
            """;
        Assert.Contains(
            ScanSourceForViolations("G10UnsafeTimeSpan.cs", g10UnsafeTimeSpan),
            v => v.Contains("for + Task.Delay", StringComparison.Ordinal));

        const string g10SafeLong = """
            for (int i = 0; i < 400; i++)
            {
                if (ready) break;
                await Task.Delay(50);
            }
            """;
        Assert.Empty(ScanSourceForViolations("G10SafeLong.cs", g10SafeLong));

        const string g10SafeSeconds = """
            for (int i = 0; i < 10; i++)
            {
                if (ready) break;
                await Task.Delay(TimeSpan.FromSeconds(1));
            }
            """;
        Assert.Empty(ScanSourceForViolations("G10SafeSeconds.cs", g10SafeSeconds));

        const string g10EscapeHeader = """
            for (int i = 0; i < 10; i++) // ci-guard: allow-short-poll-loop
            {
                if (ready) break;
                await Task.Delay(50);
            }
            """;
        Assert.Empty(ScanSourceForViolations("G10EscapeHeader.cs", g10EscapeHeader));

        const string g10EscapeBody = """
            for (int i = 0; i < 10; i++)
            {
                await Task.Delay(50); // ci-guard: allow-short-poll-loop
            }
            """;
        Assert.Empty(ScanSourceForViolations("G10EscapeBody.cs", g10EscapeBody));

        // --- Guard #11: 缺少 Running/SessionId 校验的 CurrentStepId 轮询 ---
        const string g11UnsafeWhile = """
            while (DateTimeOffset.UtcNow < deadline)
            {
                var run = repo.GetRun(runId);
                if (run?.CurrentStepId == "review") break;
                await Task.Delay(30);
            }
            """;
        Assert.Contains(
            ScanSourceForViolations("G11UnsafeWhile.cs", g11UnsafeWhile),
            v => v.Contains("CurrentStepId", StringComparison.Ordinal));

        const string g11UnsafeFor = """
            for (int i = 0; i < 400; i++)
            {
                if (string.Equals(repo.GetRun(runId)?.CurrentStepId, "review", StringComparison.Ordinal)) break;
                await Task.Delay(50);
            }
            """;
        Assert.Contains(
            ScanSourceForViolations("G11UnsafeFor.cs", g11UnsafeFor),
            v => v.Contains("CurrentStepId", StringComparison.Ordinal));

        const string g11UnsafeWaitUntil = """
            await TestAsyncWaitHelper.WaitUntilAsync(() =>
                string.Equals(repo.GetRun(runId)?.CurrentStepId, "review", StringComparison.Ordinal));
            """;
        Assert.Contains(
            ScanSourceForViolations("G11UnsafeWaitUntil.cs", g11UnsafeWaitUntil),
            v => v.Contains("CurrentStepId", StringComparison.Ordinal));

        const string g11SafeRunningAndSession = """
            while (DateTimeOffset.UtcNow < deadline)
            {
                var run = repo.GetRun(runId);
                if (run?.CurrentStepId == "review")
                {
                    var exec = repo.GetStepExecution(run.CurrentExecutionId!);
                    if (exec is not null && exec.Status == WorkflowStepExecutionStatus.Running && !string.IsNullOrWhiteSpace(exec.SessionId))
                    {
                        break;
                    }
                }
                await Task.Delay(30);
            }
            """;
        Assert.Empty(ScanSourceForViolations("G11SafeRunningAndSession.cs", g11SafeRunningAndSession));

        const string g11SafeDiagnosticsOnly = """
            await TestAsyncWaitHelper.WaitUntilAsync(
                () => repo.GetRun(runId)?.Status == WorkflowRunStatus.Completed,
                diagnosticsProvider: () => $"CurrentStepId={repo.GetRun(runId)?.CurrentStepId}");
            """;
        Assert.Empty(ScanSourceForViolations("G11SafeDiagnosticsOnly.cs", g11SafeDiagnosticsOnly));

        const string g11Escape = """
            while (DateTimeOffset.UtcNow < deadline) // ci-guard: allow-step-id-only-poll
            {
                if (repo.GetRun(runId)?.CurrentStepId == "review") break;
                await Task.Delay(30);
            }
            """;
        Assert.Empty(ScanSourceForViolations("G11Escape.cs", g11Escape));
    }

    // 行为: TestCliStubHelper原子临时文件重命名与共享读模式在高并发争抢下零共享锁违例
    [Fact]
    public async Task TestCliStubHelper_AtomicCaptureAndSharedRead_SurvivesConcurrentPollingStress()
    {
        string tempDir = Path.Combine(Path.GetTempPath(), $"ab-stub-stress-{Guid.NewGuid():N}");
        Directory.CreateDirectory(tempDir);
        try
        {
            string captureFile = Path.Combine(tempDir, "capture.txt");
            string scriptPath = TestCliStubHelper.CreateAtomicCaptureScript(tempDir, "stress-stub", captureFile);
            UTF8Encoding utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);

            for (int i = 0; i < 15; i++)
            {
                if (File.Exists(captureFile))
                {
                    File.Delete(captureFile);
                }

                ProcessStartInfo psi = new()
                {
                    FileName = scriptPath,
                    WorkingDirectory = tempDir,
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardInput = true,
                    RedirectStandardOutput = true,
                    RedirectStandardError = true,
                    StandardInputEncoding = utf8NoBom
                };
                psi.ArgumentList.Add("--allowedTools");
                psi.ArgumentList.Add("Bash(agentboard *)");
                psi.Environment["AGENTBOARD_ROLE"] = "worker";
                psi.Environment["AGENTBOARD_TASK_ID"] = i.ToString();

                using Process proc = Process.Start(psi)!;
                using CancellationTokenSource hammerCts = new();
                // 刻意模拟激进轮询读并发（即使使用 FileShare.Read 也不得击穿 .tmp + move 原子发布）
                Task hammerTask = Task.Run(() =>
                {
                    while (!hammerCts.IsCancellationRequested)
                    {
                        if (File.Exists(captureFile))
                        {
                            try
                            {
                                _ = File.ReadAllText(captureFile, Encoding.UTF8); // ci-guard: allow-polling-read
                            }
                            catch
                            {
                                // 忽略并发读瞬态异常
                            }
                        }
                    }
                });

                byte[] promptBytes = utf8NoBom.GetBytes($"[只读模式] iter={i}\n\nplan body");
                await proc.StandardInput.BaseStream.WriteAsync(promptBytes);
                await proc.StandardInput.BaseStream.FlushAsync();
                proc.StandardInput.Close();

                string stderr = await proc.StandardError.ReadToEndAsync();
                await proc.WaitForExitAsync().WaitAsync(TimeSpan.FromSeconds(15));
                hammerCts.Cancel();
                await hammerTask;

                Assert.Equal(0, proc.ExitCode);
                Assert.True(string.IsNullOrWhiteSpace(stderr), $"子进程 stderr 应为空，实际：{stderr}");

                string captured = await TestCliStubHelper.WaitForCaptureFileAsync(captureFile, TimeSpan.FromSeconds(10));
                Assert.Contains("ROLE=worker", captured, StringComparison.Ordinal);
                Assert.Contains($"TASK={i}", captured, StringComparison.Ordinal);
                Assert.Contains("Bash(agentboard *)", captured, StringComparison.Ordinal);
                Assert.Contains($"iter={i}", captured, StringComparison.Ordinal);
                Assert.Contains(TestCliStubHelper.DEFAULT_END_MARKER, captured, StringComparison.Ordinal);
            }
        }
        finally
        {
            try
            {
                if (Directory.Exists(tempDir))
                {
                    Directory.Delete(tempDir, recursive: true);
                }
            }
            catch
            {
                // 忽略临时目录清理延迟
            }
        }
    }

    internal static List<string> ScanSourceForViolations(string relPath, string content)
    {
        List<string> violations = [];
        string[] lines = content.Split('\n');

        // 1) 拦截缺少 -b / --initial-branch 的 git init（兼容旧版 Git 的 fallback 行可用注释 `ci-guard: allow-bare-init` 显式声明）
        for (int i = 0; i < lines.Length; i++)
        {
            string line = lines[i];
            string trimmed = line.Trim();
            if (trimmed.StartsWith("//", StringComparison.Ordinal))
            {
                continue;
            }

            if (line.Contains("\"init\"", StringComparison.Ordinal) &&
                !line.Contains("\"-m\"", StringComparison.Ordinal) &&
                !line.Contains("Prompt =", StringComparison.Ordinal) &&
                !line.Contains("ci-guard: allow-bare-init", StringComparison.OrdinalIgnoreCase) &&
                !line.Contains("\"-b\"", StringComparison.Ordinal) &&
                !line.Contains("--initial-branch", StringComparison.Ordinal))
            {
                // 仅当调用形态为 git init 参数列表（含 RunGit/RequireGit/RunAsync 或数组 ["init"]）时报告
                if (BareGitInitWithoutBranchRegex.IsMatch(line) ||
                    (line.Contains("git", StringComparison.OrdinalIgnoreCase) && line.Contains("[\"init\"", StringComparison.Ordinal)))
                {
                    violations.Add(
                        $"{relPath}:{i + 1} 检测到未显式指定默认分支的 git init（CI 默认 master 会导致 main 缺失）；请使用 TestGitHelper.InitRepoAsync/InitBareRepoAsync 或显式传 \"-b\", \"main\"。");
                }
            }

            // 2) 拦截直接将 ProcessStartInfo.FileName 设为 powershell / powershell.exe 的冷启动写法
            if (ColdPowerShellFileNameRegex.IsMatch(line) &&
                !line.Contains("ci-guard: allow-powershell", StringComparison.OrdinalIgnoreCase))
            {
                violations.Add(
                    $"{relPath}:{i + 1} 禁止在测试中直接冷启动 powershell.exe（GitHub Actions 2 核 Runner 冷启动易超时）；请改用轻量 .cmd 桩脚本或 pwsh。");
            }

            // 2b) 拦截非隔离测试中的裸 Environment.SetEnvironmentVariable（会污染并发 xUnit 测试进程全局状态）
            if (!relPath.EndsWith("CiTestEnvironmentIsolation.cs", StringComparison.OrdinalIgnoreCase) &&
                BareSetEnvironmentVariableRegex.IsMatch(line) &&
                !line.Contains("ci-guard: allow-process-env-mutation", StringComparison.OrdinalIgnoreCase))
            {
                violations.Add(
                    $"{relPath}:{i + 1} 禁止在测试中直接调用 Environment.SetEnvironmentVariable（会污染并发测试进程）；请改用 sourceEnv 参数注入或 ProcessStartInfo.Environment。");
            }

            // 3b) 拦截语句赋值形态的 psi.RedirectStandardInput = true 却未在同上下文设置 StandardInputEncoding
            if (RedirectStandardInputAssignmentRegex.IsMatch(line) &&
                !line.Contains("ci-guard: allow-stdin-encoding", StringComparison.OrdinalIgnoreCase))
            {
                int ctxStart = Math.Max(0, i - 10);
                int ctxEnd = Math.Min(lines.Length, i + 16);
                bool hasEncoding = false;
                for (int k = ctxStart; k < ctxEnd; k++)
                {
                    if (lines[k].Contains("StandardInputEncoding", StringComparison.Ordinal))
                    {
                        hasEncoding = true;
                        break;
                    }
                }

                if (!hasEncoding)
                {
                    violations.Add(
                        $"{relPath}:{i + 1} 启用 RedirectStandardInput 时必须显式设置 StandardInputEncoding（推荐无 BOM UTF-8 或复用 TestGitHelper.CreateUtf8ProcessStartInfo），避免英文 Windows CI 默认 CP437 损坏中文 stdin。");
                }
            }
        }

        // 3) 拦截启用 RedirectStandardInput 但同上下文未设置 StandardInputEncoding 的 ProcessStartInfo（含无参、带参及目标类型 new(...) 构造）
        foreach (Match m in ProcessStartInfoBlockRegex.Matches(content))
        {
            string body = m.Groups["body"].Value;
            if (Regex.IsMatch(body, @"RedirectStandardInput\s*=\s*false\b", RegexOptions.CultureInvariant))
            {
                continue;
            }

            int matchEnd = Math.Min(content.Length, m.Index + m.Length + 260);
            string surrounding = content[m.Index..matchEnd];
            if (!surrounding.Contains("StandardInputEncoding", StringComparison.Ordinal))
            {
                int lineNum = content[..m.Index].Count(c => c == '\n') + 1;
                violations.Add(
                    $"{relPath}:{lineNum} 启用 RedirectStandardInput 时必须显式设置 StandardInputEncoding（推荐无 BOM UTF-8 或复用 TestGitHelper.CreateUtf8ProcessStartInfo），避免英文 Windows CI 默认 CP437 损坏中文 stdin。");
            }
        }

        // 4) 拦截 .cmd 桩脚本在同一代码块中多次 >> 直接追加写入非 .tmp 文件且无原子 move 发布
        if (!relPath.EndsWith("TestCliStubHelper.cs", StringComparison.OrdinalIgnoreCase) &&
            content.Contains(".cmd", StringComparison.OrdinalIgnoreCase))
        {
            for (int i = 0; i < lines.Length; i++)
            {
                string line = lines[i];
                if (line.TrimStart().StartsWith("//", StringComparison.Ordinal) ||
                    !line.Contains(".cmd", StringComparison.OrdinalIgnoreCase) ||
                    line.Contains("ci-guard: allow-direct-append", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                int windowEnd = Math.Min(lines.Length, i + 25);
                int appendHits = 0;
                int firstAppendLine = -1;
                bool hasAtomicMove = false;
                bool writesTmp = false;

                for (int j = i; j < windowEnd; j++)
                {
                    string wLine = lines[j];
                    if (wLine.TrimStart().StartsWith("//", StringComparison.Ordinal))
                    {
                        continue;
                    }

                    if (wLine.Contains("ci-guard: allow-direct-append", StringComparison.OrdinalIgnoreCase))
                    {
                        appendHits = 0;
                        break;
                    }

                    if (wLine.Contains("move /Y", StringComparison.OrdinalIgnoreCase) ||
                        wLine.Contains("move /y", StringComparison.OrdinalIgnoreCase))
                    {
                        hasAtomicMove = true;
                    }

                    if (wLine.Contains(".tmp", StringComparison.OrdinalIgnoreCase) ||
                        wLine.Contains("tmpFile", StringComparison.OrdinalIgnoreCase))
                    {
                        writesTmp = true;
                    }

                    if (wLine.Contains(">>", StringComparison.Ordinal) &&
                        (wLine.Contains("echo", StringComparison.OrdinalIgnoreCase) ||
                         wLine.Contains("findstr", StringComparison.OrdinalIgnoreCase) ||
                         wLine.Contains(">>\\\"", StringComparison.Ordinal) ||
                         wLine.Contains(">> \\\"", StringComparison.Ordinal)))
                    {
                        int countInLine = CmdAppendRedirectRegex.Matches(wLine).Count;
                        if (countInLine > 0)
                        {
                            appendHits += countInLine;
                            if (firstAppendLine < 0)
                            {
                                firstAppendLine = j + 1;
                            }
                        }
                    }
                }

                if (appendHits >= 2 && !(hasAtomicMove && writesTmp))
                {
                    violations.Add(
                        $"{relPath}:{firstAppendLine} 检测到 .cmd 桩脚本多行 >> 直接追加写目标捕获文件（无 .tmp + move /Y 原子发布），在 Windows CI 并发轮询下极易触发 ERROR_SHARING_VIOLATION；请复用 TestCliStubHelper.CreateAtomicCaptureScript。");
                }
            }
        }

        // 5) 拦截轮询循环体内直接对 File.Exists(...) 文件调用 File.ReadAllText/File.ReadAllBytes/File.ReadAllLines/File.OpenText 或未配对 FileShare.ReadWrite 的 StreamReader
        if (!relPath.EndsWith("TestCliStubHelper.cs", StringComparison.OrdinalIgnoreCase))
        {
            HashSet<int> reportedPollingLines = [];
            for (int i = 0; i < lines.Length; i++)
            {
                string trimmed = lines[i].Trim();
                if (trimmed.StartsWith("//", StringComparison.Ordinal))
                {
                    continue;
                }

                bool isPollingLoopStart =
                    (trimmed.StartsWith("while", StringComparison.Ordinal) || trimmed.StartsWith("for (", StringComparison.Ordinal)) &&
                    (trimmed.Contains("deadline", StringComparison.OrdinalIgnoreCase) ||
                     trimmed.Contains("timeout", StringComparison.OrdinalIgnoreCase) ||
                     trimmed.Contains("i < ", StringComparison.Ordinal));
                if (!isPollingLoopStart)
                {
                    continue;
                }

                int loopWindowEnd = Math.Min(lines.Length, i + 45);
                int braceDepth = 0;
                bool enteredLoopBody = false;
                bool hasFileExists = false;
                bool hasDelay = false;
                bool hasFileShareReadWrite = false;
                int bareReadLine = -1;

                for (int j = i; j < loopWindowEnd; j++)
                {
                    string wLine = lines[j];
                    string wTrimmed = wLine.TrimStart();
                    if (wTrimmed.StartsWith("//", StringComparison.Ordinal))
                    {
                        continue;
                    }

                    foreach (char ch in wLine)
                    {
                        if (ch == '{')
                        {
                            braceDepth++;
                            enteredLoopBody = true;
                        }
                        else if (ch == '}')
                        {
                            braceDepth--;
                        }
                    }

                    if (j > i && enteredLoopBody)
                    {
                        if (wLine.Contains("File.Exists(", StringComparison.Ordinal))
                        {
                            hasFileExists = true;
                        }

                        if (wLine.Contains("Task.Delay(", StringComparison.Ordinal) ||
                            wLine.Contains("Thread.Sleep(", StringComparison.Ordinal))
                        {
                            hasDelay = true;
                        }

                        if (wLine.Contains("FileShare.ReadWrite", StringComparison.Ordinal))
                        {
                            hasFileShareReadWrite = true;
                        }

                        if (hasFileExists &&
                            !wLine.Contains("ci-guard: allow-polling-read", StringComparison.OrdinalIgnoreCase) &&
                            (BareFileReadInPollingRegex.IsMatch(wLine) ||
                             (!hasFileShareReadWrite && StreamReaderCtorRegex.IsMatch(wLine))))
                        {
                            bareReadLine = j + 1;
                        }
                    }

                    if (enteredLoopBody && braceDepth <= 0)
                    {
                        break;
                    }
                }

                if (hasFileExists && hasDelay && bareReadLine > 0 && reportedPollingLines.Add(bareReadLine))
                {
                    violations.Add(
                        $"{relPath}:{bareReadLine} 禁止在文件存在性轮询循环中直接调用 File.ReadAllText/File.ReadAllBytes/StreamReader（默认 FileShare.Read 会阻断外部子进程写入）；请改用 TestCliStubHelper.WaitForCaptureFileAsync、TestCliStubHelper.ReadAllTextSharedAsync 或显式 FileShare.ReadWrite。");
                }
            }
        }

        // 6)-9) 单行静态防线（ClearAllPools、裸 WaitForExitAsync、不安全 WaitForExit、紧 Stopwatch 上限）
        for (int i = 0; i < lines.Length; i++)
        {
            string rawLine = lines[i];
            string codeLine = StripTrailingLineComment(rawLine);
            string trimmedCode = codeLine.Trim();
            if (trimmedCode.Length == 0)
            {
                continue;
            }

            // 6) 禁止 SqliteConnection.ClearAllPools()
            if (ClearAllPoolsRegex.IsMatch(codeLine) &&
                !rawLine.Contains("ci-guard: allow-clear-all-pools", StringComparison.OrdinalIgnoreCase))
            {
                violations.Add(
                    $"{relPath}:{i + 1} 禁止在测试中调用进程全局 SqliteConnection.ClearAllPools()（会并发破坏其他测试的 SQLite 连接池）；请改用 TempDirectoryScope.ClearSqlitePoolsUnderDirectory。");
            }

            // 7) 禁止无 CancellationToken 且未链式调用 .WaitAsync(...) 的裸 .WaitForExitAsync()
            if (BareWaitForExitAsyncRegex.IsMatch(codeLine) &&
                !rawLine.Contains("ci-guard: allow-unbounded-wait-for-exit", StringComparison.OrdinalIgnoreCase))
            {
                string lookahead = codeLine;
                for (int next = i + 1; next < Math.Min(lines.Length, i + 3); next++)
                {
                    string nextCode = StripTrailingLineComment(lines[next]).Trim();
                    if (nextCode.Length > 0)
                    {
                        lookahead = codeLine + " " + nextCode;
                        break;
                    }
                }

                if (!ChainedWaitForExitAsyncWithWaitAsyncRegex.IsMatch(lookahead))
                {
                    violations.Add(
                        $"{relPath}:{i + 1} 禁止无超时边界的裸 WaitForExitAsync()；请传入超时 CancellationToken、链式调用 .WaitAsync(timeout) 或改用 TestAsyncWaitHelper.RunProcessWithTimeoutAsync。");
                }
            }

            // 8) 禁止丢弃 bool 返回值、无超时或 < 10000ms 的 Process.WaitForExit(...)
            if (ProcessWaitForExitCallRegex.IsMatch(codeLine) &&
                !rawLine.Contains("ci-guard: allow-short-wait-for-exit", StringComparison.OrdinalIgnoreCase))
            {
                Match waitMatch = ProcessWaitForExitCallRegex.Match(codeLine);
                string args = waitMatch.Groups["args"].Value.Trim();
                bool isUnbounded = args.Length == 0;
                bool isDiscarded = !isUnbounded && DiscardedWaitForExitStatementRegex.IsMatch(trimmedCode);
                bool isShort = !isUnbounded && TryParseWaitForExitTimeoutMs(args, out double waitMs) && waitMs < 10_000d;

                if (isUnbounded || isDiscarded || isShort)
                {
                    string reason = isUnbounded
                        ? "无超时参数的同步 WaitForExit()"
                        : isDiscarded && isShort
                            ? "丢弃返回值且超时 < 10000ms 的 WaitForExit"
                            : isDiscarded
                                ? "丢弃 bool 返回值的 WaitForExit"
                                : "超时 < 10000ms 的 WaitForExit";
                    violations.Add(
                        $"{relPath}:{i + 1} 禁止{reason}（2 核 CI 下易静默未退出或提前误判）；请检查返回值且超时 >= 10000ms，或改用 TestAsyncWaitHelper.RunProcessWithTimeoutAsync。");
                }
            }

            // 9) 禁止 < 1500ms 的紧 Stopwatch 上限断言
            if (codeLine.Contains("Elapsed", StringComparison.Ordinal) &&
                !rawLine.Contains("ci-guard: allow-tight-stopwatch", StringComparison.OrdinalIgnoreCase) &&
                HasTightStopwatchUpperBound(codeLine))
            {
                violations.Add(
                    $"{relPath}:{i + 1} 禁止 < 1500ms 的紧 Stopwatch 上限断言（2 核 CI 线程调度抖动下极易误报）；请放宽至 >= 1500ms 或改用确定性屏障。");
            }
        }

        // 10) 禁止总时长 <= 2000ms 的固定小次数 for + Task.Delay 轮询
        for (int i = 0; i < lines.Length; i++)
        {
            string headerRaw = lines[i];
            string headerCode = StripTrailingLineComment(headerRaw);
            Match forMatch = FixedCountForLoopHeaderRegex.Match(headerCode);
            if (!forMatch.Success)
            {
                continue;
            }

            if (!TryParseIntLiteral(forMatch.Groups["start"].Value, out long startVal) ||
                !TryParseIntLiteral(forMatch.Groups["limit"].Value, out long limitVal))
            {
                continue;
            }

            string op = forMatch.Groups["op"].Value;
            long iterations = string.Equals(op, "<=", StringComparison.Ordinal)
                ? limitVal - startVal + 1
                : limitVal - startVal;
            if (iterations <= 0)
            {
                continue;
            }

            if (headerRaw.Contains("ci-guard: allow-short-poll-loop", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            int loopWindowEnd = Math.Min(lines.Length, i + 45);
            int braceDepth = 0;
            bool enteredLoopBody = false;
            bool escaped = false;
            double delayPerIterMs = 0d;

            for (int j = i; j < loopWindowEnd; j++)
            {
                string wRaw = lines[j];
                if (wRaw.Contains("ci-guard: allow-short-poll-loop", StringComparison.OrdinalIgnoreCase))
                {
                    escaped = true;
                    break;
                }

                string wCode = StripTrailingLineComment(wRaw);
                if (wCode.Trim().Length == 0)
                {
                    continue;
                }

                UpdateBraceDepth(wCode, ref braceDepth, ref enteredLoopBody);

                if (j >= i)
                {
                    delayPerIterMs += SumLiteralTaskDelayMs(wCode);
                }

                if (enteredLoopBody && braceDepth <= 0)
                {
                    break;
                }
            }

            if (!escaped && delayPerIterMs > 0d && iterations * delayPerIterMs <= 2000d)
            {
                violations.Add(
                    $"{relPath}:{i + 1} 禁止总预算 <= 2000ms 的固定小次数 for + Task.Delay 轮询（当前 {iterations} × {delayPerIterMs:0.##}ms = {iterations * delayPerIterMs:0.##}ms）；请改用 TestAsyncWaitHelper.WaitUntilAsync（默认 15s 超时 + 诊断）。");
            }
        }

        // 11) 禁止轮询 .CurrentStepId 却未校验 Running/SessionId 的半就绪循环（覆盖 while/for 与 WaitUntilAsync/WaitUntilValueAsync）
        HashSet<int> reportedStepPollLines = [];
        for (int i = 0; i < lines.Length; i++)
        {
            string rawLine = lines[i];
            string codeLine = StripTrailingLineComment(rawLine);
            string trimmedCode = codeLine.Trim();
            if (trimmedCode.Length == 0)
            {
                continue;
            }

            bool isLoopStart = trimmedCode.StartsWith("while", StringComparison.Ordinal) ||
                               trimmedCode.StartsWith("for (", StringComparison.Ordinal) ||
                               trimmedCode.StartsWith("for(", StringComparison.Ordinal);
            if (isLoopStart)
            {
                int loopWindowEnd = Math.Min(lines.Length, i + 50);
                int braceDepth = 0;
                bool enteredLoopBody = false;
                bool escaped = rawLine.Contains("ci-guard: allow-step-id-only-poll", StringComparison.OrdinalIgnoreCase);
                bool hasDelay = false;
                bool hasStepIdCheck = false;
                bool hasReadinessCheck = false;

                for (int j = i; j < loopWindowEnd && !escaped; j++)
                {
                    string wRaw = lines[j];
                    if (wRaw.Contains("ci-guard: allow-step-id-only-poll", StringComparison.OrdinalIgnoreCase))
                    {
                        escaped = true;
                        break;
                    }

                    string wCode = StripTrailingLineComment(wRaw);
                    if (wCode.Trim().Length == 0)
                    {
                        continue;
                    }

                    UpdateBraceDepth(wCode, ref braceDepth, ref enteredLoopBody);

                    if (wCode.Contains("Task.Delay(", StringComparison.Ordinal) ||
                        wCode.Contains("Thread.Sleep(", StringComparison.Ordinal))
                    {
                        hasDelay = true;
                    }

                    if (ContainsCodeCurrentStepId(wCode))
                    {
                        hasStepIdCheck = true;
                    }

                    if (HasStepReadinessCheck(wCode))
                    {
                        hasReadinessCheck = true;
                    }

                    if (enteredLoopBody && braceDepth <= 0)
                    {
                        break;
                    }
                }

                if (!escaped && hasDelay && hasStepIdCheck && !hasReadinessCheck && reportedStepPollLines.Add(i + 1))
                {
                    violations.Add(
                        $"{relPath}:{i + 1} 禁止仅轮询 .CurrentStepId 却未校验 WorkflowStepExecutionStatus.Running / SessionId / GetStepExecution 的半就绪循环（2 核 CI 下易抢在会话落库前推进）；请改用 TestAsyncWaitHelper.WaitUntilWorkflowStepReadyAsync。");
                }
            }

            if (WaitUntilCallStartRegex.IsMatch(codeLine))
            {
                string firstArg = ExtractFirstCallArgument(lines, i, out bool escaped);
                if (!escaped &&
                    ContainsCodeCurrentStepId(firstArg) &&
                    !HasStepReadinessCheck(firstArg) &&
                    reportedStepPollLines.Add(i + 1))
                {
                    violations.Add(
                        $"{relPath}:{i + 1} 禁止在 WaitUntilAsync/WaitUntilValueAsync 中仅轮询 .CurrentStepId 而未校验 WorkflowStepExecutionStatus.Running / SessionId / GetStepExecution；请改用 TestAsyncWaitHelper.WaitUntilWorkflowStepReadyAsync。");
                }
            }
        }

        return violations;
    }

    private static string StripTrailingLineComment(string line)
    {
        bool inString = false;
        bool inChar = false;
        for (int i = 0; i < line.Length; i++)
        {
            char c = line[i];
            if (inString)
            {
                if (c == '\\' && i + 1 < line.Length)
                {
                    i++;
                }
                else if (c == '"')
                {
                    inString = false;
                }
            }
            else if (inChar)
            {
                if (c == '\\' && i + 1 < line.Length)
                {
                    i++;
                }
                else if (c == '\'')
                {
                    inChar = false;
                }
            }
            else
            {
                if (c == '"')
                {
                    inString = true;
                }
                else if (c == '\'')
                {
                    inChar = true;
                }
                else if (c == '/' && i + 1 < line.Length && line[i + 1] == '/')
                {
                    return line[..i];
                }
            }
        }

        return line;
    }

    private static bool TryParseIntLiteral(string text, out long value)
    {
        return long.TryParse(
            text.Replace("_", string.Empty, StringComparison.Ordinal),
            NumberStyles.Integer,
            CultureInfo.InvariantCulture,
            out value);
    }

    private static bool TryParseDoubleLiteral(string text, out double value)
    {
        return double.TryParse(
            text.Replace("_", string.Empty, StringComparison.Ordinal),
            NumberStyles.Float,
            CultureInfo.InvariantCulture,
            out value);
    }

    private static bool TryParseWaitForExitTimeoutMs(string args, out double milliseconds)
    {
        milliseconds = 0d;
        if (IntegerLiteralRegex.IsMatch(args) && TryParseIntLiteral(args, out long intMs))
        {
            milliseconds = intMs;
            return true;
        }

        Match msMatch = TimeSpanFromMsRegex.Match(args);
        if (msMatch.Success && TryParseDoubleLiteral(msMatch.Groups["val"].Value, out double tsMs))
        {
            milliseconds = tsMs;
            return true;
        }

        Match secMatch = TimeSpanFromSecondsRegex.Match(args);
        if (secMatch.Success && TryParseDoubleLiteral(secMatch.Groups["val"].Value, out double tsSec))
        {
            milliseconds = tsSec * 1000d;
            return true;
        }

        return false;
    }

    private static bool HasTightStopwatchUpperBound(string codeLine)
    {
        foreach (Match m in TightStopwatchMsRegex.Matches(codeLine))
        {
            if (TryParseIntLiteral(m.Groups["val"].Value, out long ms) && ms < 1500)
            {
                return true;
            }
        }

        foreach (Match m in TightStopwatchMsReversedRegex.Matches(codeLine))
        {
            if (TryParseIntLiteral(m.Groups["val"].Value, out long ms) && ms < 1500)
            {
                return true;
            }
        }

        foreach (Match m in TightStopwatchTotalMsRegex.Matches(codeLine))
        {
            if (TryParseDoubleLiteral(m.Groups["val"].Value, out double ms) && ms < 1500d)
            {
                return true;
            }
        }

        foreach (Match m in TightStopwatchTotalMsReversedRegex.Matches(codeLine))
        {
            if (TryParseDoubleLiteral(m.Groups["val"].Value, out double ms) && ms < 1500d)
            {
                return true;
            }
        }

        foreach (Match m in TightStopwatchTimeSpanMsRegex.Matches(codeLine))
        {
            if (TryParseDoubleLiteral(m.Groups["val"].Value, out double ms) && ms < 1500d)
            {
                return true;
            }
        }

        foreach (Match m in TightStopwatchTimeSpanSecRegex.Matches(codeLine))
        {
            if (TryParseDoubleLiteral(m.Groups["val"].Value, out double sec) && sec < 1.5d)
            {
                return true;
            }
        }

        foreach (Match m in TightStopwatchInRangeRegex.Matches(codeLine))
        {
            if (TryParseDoubleLiteral(m.Groups["val"].Value, out double ms) && ms < 1500d)
            {
                return true;
            }
        }

        return false;
    }

    private static double SumLiteralTaskDelayMs(string codeLine)
    {
        double sum = 0d;
        foreach (Match m in TaskDelayIntMsRegex.Matches(codeLine))
        {
            if (TryParseIntLiteral(m.Groups["val"].Value, out long ms) && ms > 0)
            {
                sum += ms;
            }
        }

        foreach (Match m in TaskDelayTimeSpanMsRegex.Matches(codeLine))
        {
            if (TryParseDoubleLiteral(m.Groups["val"].Value, out double ms) && ms > 0d)
            {
                sum += ms;
            }
        }

        foreach (Match m in TaskDelayTimeSpanSecRegex.Matches(codeLine))
        {
            if (TryParseDoubleLiteral(m.Groups["val"].Value, out double sec) && sec > 0d)
            {
                sum += sec * 1000d;
            }
        }

        return sum;
    }

    private static void UpdateBraceDepth(string codeLine, ref int braceDepth, ref bool enteredBody)
    {
        bool inString = false;
        bool inChar = false;
        for (int i = 0; i < codeLine.Length; i++)
        {
            char c = codeLine[i];
            if (inString)
            {
                if (c == '\\' && i + 1 < codeLine.Length)
                {
                    i++;
                }
                else if (c == '"')
                {
                    inString = false;
                }
            }
            else if (inChar)
            {
                if (c == '\\' && i + 1 < codeLine.Length)
                {
                    i++;
                }
                else if (c == '\'')
                {
                    inChar = false;
                }
            }
            else if (c == '"')
            {
                inString = true;
            }
            else if (c == '\'')
            {
                inChar = true;
            }
            else if (c == '{')
            {
                braceDepth++;
                enteredBody = true;
            }
            else if (c == '}')
            {
                braceDepth--;
            }
        }
    }

    private static bool ContainsCodeCurrentStepId(string code)
    {
        if (!code.Contains(".CurrentStepId", StringComparison.Ordinal))
        {
            return false;
        }

        // 跳过纯粹的异常消息或双引号字符串字面量内的诊断插值（例如 $"CurrentStepId={run.CurrentStepId}"）
        string withoutStrings = StripQuotedLiterals(code);
        return withoutStrings.Contains(".CurrentStepId", StringComparison.Ordinal);
    }

    private static string StripQuotedLiterals(string code)
    {
        StringBuilder sb = new(code.Length);
        bool inString = false;
        bool inChar = false;
        for (int i = 0; i < code.Length; i++)
        {
            char c = code[i];
            if (inString)
            {
                if (c == '\\' && i + 1 < code.Length)
                {
                    i++;
                }
                else if (c == '"')
                {
                    inString = false;
                }
            }
            else if (inChar)
            {
                if (c == '\\' && i + 1 < code.Length)
                {
                    i++;
                }
                else if (c == '\'')
                {
                    inChar = false;
                }
            }
            else if (c == '"')
            {
                inString = true;
            }
            else if (c == '\'')
            {
                inChar = true;
            }
            else
            {
                sb.Append(c);
            }
        }

        return sb.ToString();
    }

    private static bool HasStepReadinessCheck(string code)
    {
        return code.Contains("SessionId", StringComparison.Ordinal) ||
               code.Contains("GetStepExecution", StringComparison.Ordinal) ||
               code.Contains("WorkflowStepExecutionStatus.Running", StringComparison.Ordinal);
    }

    private static string ExtractFirstCallArgument(string[] lines, int startLineIndex, out bool escaped)
    {
        escaped = false;
        StringBuilder sb = new();
        int parenDepth = 0;
        bool started = false;
        int windowEnd = Math.Min(lines.Length, startLineIndex + 25);

        for (int lineIdx = startLineIndex; lineIdx < windowEnd; lineIdx++)
        {
            string raw = lines[lineIdx];
            if (raw.Contains("ci-guard: allow-step-id-only-poll", StringComparison.OrdinalIgnoreCase))
            {
                escaped = true;
                return string.Empty;
            }

            string code = StripTrailingLineComment(raw);
            int startCol = 0;
            if (!started)
            {
                Match m = WaitUntilCallStartRegex.Match(code);
                if (!m.Success)
                {
                    return string.Empty;
                }

                startCol = m.Index + m.Length - 1; // 指向 '('
            }

            bool inString = false;
            bool inChar = false;
            for (int cIdx = startCol; cIdx < code.Length; cIdx++)
            {
                char c = code[cIdx];
                if (inString)
                {
                    if (started)
                    {
                        sb.Append(c);
                    }

                    if (c == '\\' && cIdx + 1 < code.Length)
                    {
                        cIdx++;
                        if (started)
                        {
                            sb.Append(code[cIdx]);
                        }
                    }
                    else if (c == '"')
                    {
                        inString = false;
                    }

                    continue;
                }

                if (inChar)
                {
                    if (started)
                    {
                        sb.Append(c);
                    }

                    if (c == '\\' && cIdx + 1 < code.Length)
                    {
                        cIdx++;
                        if (started)
                        {
                            sb.Append(code[cIdx]);
                        }
                    }
                    else if (c == '\'')
                    {
                        inChar = false;
                    }

                    continue;
                }

                if (c == '"')
                {
                    inString = true;
                    if (started)
                    {
                        sb.Append(c);
                    }
                }
                else if (c == '\'')
                {
                    inChar = true;
                    if (started)
                    {
                        sb.Append(c);
                    }
                }
                else if (c == '(')
                {
                    if (started)
                    {
                        sb.Append(c);
                    }

                    parenDepth++;
                    started = true;
                }
                else if (c == ')')
                {
                    parenDepth--;
                    if (parenDepth <= 0)
                    {
                        return sb.ToString();
                    }

                    sb.Append(c);
                }
                else if (c == ',' && parenDepth == 1)
                {
                    return sb.ToString();
                }
                else if (started)
                {
                    sb.Append(c);
                }
            }

            if (started)
            {
                sb.Append('\n');
            }
        }

        return sb.ToString();
    }

    private static string ResolveTestsProjectDirectory()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            string candidate = Path.Combine(dir.FullName, "Tests", "AgentBoard.Tests");
            if (Directory.Exists(candidate))
            {
                return candidate;
            }

            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException("无法定位 Tests/AgentBoard.Tests 源码目录。");
    }
}
