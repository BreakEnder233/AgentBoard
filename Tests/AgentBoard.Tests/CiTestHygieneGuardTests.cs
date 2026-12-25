using System.Diagnostics;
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

    // 行为: 静态守卫拦截缺分支git-init、缺UTF-8的RedirectStandardInput（含带参ProcessStartInfo）、冷启powershell.exe、非隔离SetEnvironmentVariable、非原子多行.cmd追加以及轮询循环内裸文件读取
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

        return violations;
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
