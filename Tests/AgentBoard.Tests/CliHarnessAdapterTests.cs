using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Helpers;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Tests.TestHelpers;

namespace AgentBoard.Tests;

public sealed class CliHarnessAdapterTests : IDisposable
{
    private readonly string _tempRoot;

    public CliHarnessAdapterTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-cli-tests-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理异常。
        }
    }

    // 行为: AgentBoard/CliCommandLineGuard对常规提示词放行而对超长或转义膨胀提示词拦截
    [Fact]
    public void ExceedsDirectArgLimit_DirectExecutable_ChecksEscapedAndUtf8Limits()
    {
        Assert.False(CliCommandLineGuard.ExceedsDirectArgLimit(
            "短提示词",
            ["run", "--json"],
            isWindowsCmdWrapper: false));

        string over24K = new('a', AdapterConsts.CLI_WINDOWS_SAFE_COMMAND_LINE_LENGTH + 1);
        Assert.True(CliCommandLineGuard.ExceedsDirectArgLimit(
            over24K,
            ["run", "--json"],
            isWindowsCmdWrapper: false));

        // 13,000 个引号或反斜杠原长未到 24,000，但经转义估算超过 26,000
        string escapeHeavy = new('"', 13_000);
        Assert.True(CliCommandLineGuard.ExceedsDirectArgLimit(
            escapeHeavy,
            ["run"],
            isWindowsCmdWrapper: false));

        // 结合较长 UTF-8 多字节文本：约 33,000 个 3 字节中文虽未超过 96 KB 仍超 24K 字符上限
        string utf8Mid = new('中', 12_000);
        Assert.False(CliCommandLineGuard.ExceedsDirectArgLimit(
            utf8Mid,
            ["run"],
            isWindowsCmdWrapper: false));
    }

    // 行为: AgentBoard/CliCommandLineGuard对Windows批处理包装器校验换行与长度上限
    [Fact]
    public void ExceedsDirectArgLimit_WindowsCmdWrapper_RejectsMultilineAndOver2K()
    {
        Assert.False(CliCommandLineGuard.ExceedsDirectArgLimit(
            "单行短提示词",
            ["run"],
            isWindowsCmdWrapper: true));

        Assert.True(CliCommandLineGuard.ExceedsDirectArgLimit(
            "第一行\n第二行",
            ["run"],
            isWindowsCmdWrapper: true));

        Assert.True(CliCommandLineGuard.ExceedsDirectArgLimit(
            new string('x', AdapterConsts.PASEO_CMD_PROMPT_SAFE_LENGTH + 1),
            ["run"],
            isWindowsCmdWrapper: true));
    }

    // 行为: AgentBoard/CliHarnessAdapter常规短提示词保持直接命令行参数模式而超长UTF8提示词自动切换stdin传输
    [Fact]
    public async Task LaunchAndSendPrompt_LongMultilineUtf8Prompt_UsesStdinTemplatesAndPreservesBytes()
    {
        string shortOut = Path.Combine(_tempRoot, "short-launch.txt");
        string longLaunchOut = Path.Combine(_tempRoot, "long-launch.txt");
        string longResumeOut = Path.Combine(_tempRoot, "long-resume.txt");

        string exe = OperatingSystem.IsWindows() ? ResolveWindowsPowerShellHost() : "sh";
        IReadOnlyList<string> shortArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-NonInteractive", "-Command", $"[System.IO.File]::WriteAllText('{EscapePsSingleQuoted(shortOut)}', '{{prompt}}', (New-Object System.Text.UTF8Encoding($false)))"]
            : ["-c", $"printf '%s' '{{prompt}}' > \"{shortOut}\""];
        IReadOnlyList<string> stdinLaunchArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-NonInteractive", "-Command", BuildPsReadStdinToFileCommand(longLaunchOut)]
            : ["-c", $"cat > \"{longLaunchOut}\""];
        IReadOnlyList<string> shortResumeArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-NonInteractive", "-Command", "exit 1"]
            : ["-c", "exit 1"];
        IReadOnlyList<string> stdinResumeArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-NonInteractive", "-Command", BuildPsReadStdinToFileCommand(longResumeOut)]
            : ["-c", $"cat > \"{longResumeOut}\""];

        CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = "claude-code",
            Executable = exe,
            ArgumentTemplates = shortArgs,
            ResumeArgumentTemplates = shortResumeArgs,
            StdinArgumentTemplates = stdinLaunchArgs,
            StdinResumeArgumentTemplates = stdinResumeArgs,
            UseGuidSessionId = true
        }, _tempRoot);

        // 1) 短提示词走 ArgumentTemplates
        AdapterLaunchResult shortLaunched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 1, Title = "短提示", ExecutionMode = Enum_ExecutionMode.PlanOnly },
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            SessionTitle = "短提示",
            Prompt = "short-ok",
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        string shortActual = await TestCliStubHelper.WaitForCaptureFileAsync(
            shortOut,
            adapter: adapter,
            sessionId: shortLaunched.SessionId,
            requiredMarker: null);
        Assert.Equal("short-ok", shortActual);

        // 2) 超长（>= 35,000 字符）含中文/换行/引号/反斜杠的提示词自动切换 stdin
        string longPrompt = BuildLongMultilinePrompt(35_000);
        AdapterLaunchResult longLaunched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 397, Title = "超长启动", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "超长启动",
            Prompt = longPrompt,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        string actualLaunch = await TestCliStubHelper.WaitForCaptureFileAsync(
            longLaunchOut,
            adapter: adapter,
            sessionId: longLaunched.SessionId,
            requiredMarker: null);
        Assert.Equal(longPrompt, actualLaunch);

        // 3) SendPromptToSessionAsync 超长文本自动切换 StdinResumeArgumentTemplates
        string longFollowUp = BuildLongMultilinePrompt(35_000, suffix: "\n[追发裁决指令]");
        bool resumed = await adapter.SendPromptToSessionAsync(longLaunched.SessionId, longFollowUp, CancellationToken.None);
        Assert.True(resumed);

        string actualResume = await TestCliStubHelper.WaitForCaptureFileAsync(
            longResumeOut,
            adapter: adapter,
            sessionId: longLaunched.SessionId,
            requiredMarker: null);
        Assert.Equal(longFollowUp, actualResume);
    }

    private static string ResolveWindowsPowerShellHost()
    {
        string? pathEnv = Environment.GetEnvironmentVariable("PATH");
        if (!string.IsNullOrWhiteSpace(pathEnv))
        {
            foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
            {
                string candidate = Path.Combine(dir.Trim(), "pwsh.exe");
                if (File.Exists(candidate))
                {
                    return "pwsh";
                }
            }
        }

        return "powershell";
    }

    private static string BuildPsReadStdinToFileCommand(string outputPath)
    {
        string escaped = EscapePsSingleQuoted(outputPath);
        return $"$r = New-Object System.IO.StreamReader([Console]::OpenStandardInput(), [System.Text.Encoding]::UTF8); $t = $r.ReadToEnd(); [System.IO.File]::WriteAllText('{escaped}', $t, (New-Object System.Text.UTF8Encoding($false)))";
    }

    private static string EscapePsSingleQuoted(string value) => value.Replace("'", "''", StringComparison.Ordinal);

    private static string BuildLongMultilinePrompt(int minLength, string suffix = "")
    {
        const string chunk = "工单 #397 测试 \"双引号\" '单引号' 与 \\反斜杠\\ D:\\Workspace\\GalaxyBox\\Engine\\src\n";
        StringBuilder sb = new(minLength + chunk.Length + suffix.Length);
        while (sb.Length < minLength)
        {
            sb.Append(chunk);
        }

        sb.Append(suffix);
        return sb.ToString();
    }

    // 行为: CliHarnessAdapter 对未知会话返回 NotFound，对已退出及持久化死 PID 会话严格保留 Exited
    [Fact]
    public async Task GetSessionStatus_ReturnsNotFoundForUnknown_AndPreservesExitedForKnownAndDeadPersistedPid()
    {
        string storePath = Path.Combine(_tempRoot, "codex-status-map.json");
        string captureFile = Path.Combine(_tempRoot, "quick-args.txt");
        string stubExe = TestCliStubHelper.CreateAtomicArgsCaptureScript(_tempRoot, "quick-stub", captureFile);

        using CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = stubExe,
            ArgumentTemplates = ["exec", "{prompt}"],
            UseGuidSessionId = true,
            SessionIdStorePath = storePath
        }, _tempRoot);

        // 1) 从未记录过的未知会话 ID 返回 NotFound
        AdapterSessionStatus unknownStatus = await adapter.GetSessionStatusAsync("never-seen-session-xyz", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.NotFound, unknownStatus.RunState);

        // 2) 真实启动并退出的会话保留 Exited
        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 781, Title = "三态退出校验", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "三态退出校验",
            Prompt = "hello",
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        await TestCliStubHelper.WaitForCaptureFileAsync(
            captureFile,
            adapter: adapter,
            sessionId: launched.SessionId,
            requiredMarker: null);
        AdapterSessionStatus exitedStatus = await adapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Exited, exitedStatus.RunState);

        // 3) 持久化文件中的失效死 PID 会话在清理死 PID 后仍严格返回 Exited（绝不退化为 NotFound）
        string deadPidStorePath = Path.Combine(_tempRoot, "dead-pid-map.json");
        File.WriteAllText(deadPidStorePath, """
        {
          "sessions": {
            "persisted-dead-session": {
              "nativeSessionId": "thr_dead_001",
              "workingDirectory": ".",
              "pid": 999999,
              "processStartTimeUtc": "2020-01-01T00:00:00Z",
              "updatedAtUtc": "2026-01-01T00:00:00Z"
            }
          }
        }
        """, new UTF8Encoding(false));

        using CliHarnessAdapter reloadedAdapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = stubExe,
            ArgumentTemplates = ["exec", "{prompt}"],
            CaptureNativeSessionIdFromOutput = true,
            SessionIdStorePath = deadPidStorePath
        }, _tempRoot);

        AdapterSessionStatus firstDeadCheck = await reloadedAdapter.GetSessionStatusAsync("persisted-dead-session", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Exited, firstDeadCheck.RunState);

        AdapterSessionStatus secondDeadCheck = await reloadedAdapter.GetSessionStatusAsync("persisted-dead-session", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Exited, secondDeadCheck.RunState);

        AdapterSessionStatus unknownReloaded = await reloadedAdapter.GetSessionStatusAsync("totally-unknown-id", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.NotFound, unknownReloaded.RunState);
    }

    // 行为: CliHarnessAdapter 并发 SendPromptToSessionAsync 拒绝覆盖运行中句柄，且 Dispose 释放托管子进程
    [Fact]
    public async Task SendPromptToSession_PreventsConcurrentHandleOverwrite_AndDisposeStopsRunningChild()
    {
        string sleepStub = CreateLightweightSleepStub(_tempRoot, "sleep-stub");

        using CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = sleepStub,
            ArgumentTemplates = ["--session-id", "{sessionId}", "{prompt}"],
            ResumeArgumentTemplates = ["--resume", "{sessionId}", "{prompt}"],
            UseGuidSessionId = true
        }, _tempRoot);

        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 782, Title = "并发续跑守卫", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "并发续跑守卫",
            Prompt = "stay-alive",
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        AdapterSessionStatus runningStatus = await adapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Running, runningStatus.RunState);

        // 1) 原进程仍在运行时，并发 SendPromptToSessionAsync 必须被拒绝且不覆盖原运行句柄
        Task<bool>[] concurrentAttempts =
        [
            adapter.SendPromptToSessionAsync(launched.SessionId, "resume-1", CancellationToken.None),
            adapter.SendPromptToSessionAsync(launched.SessionId, "resume-2", CancellationToken.None)
        ];
        bool[] results = await Task.WhenAll(concurrentAttempts);
        Assert.All(results, r => Assert.False(r));

        AdapterSessionStatus stillRunning = await adapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Running, stillRunning.RunState);

        // 2) Dispose 主动终止并释放托管子进程
        adapter.Dispose();
        AdapterSessionStatus afterDispose = await adapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Exited, afterDispose.RunState);
    }

    // 行为: CliHarnessAdapter 状态字典遵循有界 LRU，且 CliHarnessAdapter/PaseoCliRunner 支持 sourceEnv 注入无环境变量污染
    [Fact]
    public void SessionStateCaches_EnforceBoundedLru_AndSourceEnvIsolatesEnvironmentConstruction()
    {
        using CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = "claude",
            ArgumentTemplates = ["{prompt}"],
            UseGuidSessionId = true
        }, _tempRoot);

        int totalToAdd = CliHarnessAdapter.MAX_PERSISTED_NATIVE_SESSION_ENTRIES + 25;
        for (int i = 0; i < totalToAdd; i++)
        {
            adapter.RememberSessionWorkingDirectory($"sess-lru-{i}", _tempRoot);
        }

        Assert.True(adapter.TrackedWorkingDirCount <= CliHarnessAdapter.MAX_PERSISTED_NATIVE_SESSION_ENTRIES);
        Assert.True(adapter.HasTrackedSessionState($"sess-lru-{totalToAdd - 1}"));
        Assert.False(adapter.HasTrackedSessionState("sess-lru-0"));

        // sourceEnv 注入验证（不修改当前测试进程全局环境变量）
        string fakeHome = Path.Combine(_tempRoot, "fake-ab-home");
        Dictionary<string, string?> customEnv = new(StringComparer.OrdinalIgnoreCase)
        {
            ["PATH"] = @"C:\ExistingBin",
            [AdapterConsts.ENV_AGENTBOARD_SERVER_URL] = "http://127.0.0.1:49999/",
            ["AGENTBOARD_HOME"] = fakeHome,
            ["CUSTOM_KEEP"] = "kept-value"
        };

        ProcessStartInfo cliPsi = new();
        CliHarnessAdapter.ApplyAgentBoardEnvironment(
            cliPsi,
            taskId: 78,
            repositoryId: "repo-env",
            toolProfile: AdapterConsts.TOOL_PROFILE_WORKER,
            sessionId: "sess-env-78",
            serverUrl: null,
            sourceEnv: customEnv);

        Assert.Equal("http://127.0.0.1:49999", cliPsi.Environment[AdapterConsts.ENV_AGENTBOARD_SERVER_URL]);
        Assert.Equal("kept-value", cliPsi.Environment["CUSTOM_KEEP"]);
        string expectedBin = Path.Combine(Path.GetFullPath(fakeHome), "bin");
        Assert.StartsWith(expectedBin, cliPsi.Environment["PATH"]!, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal);

        string tempPaseoCli = Path.Combine(_tempRoot, OperatingSystem.IsWindows() ? "paseo-stub.cmd" : "paseo-stub.sh");
        File.WriteAllText(tempPaseoCli, OperatingSystem.IsWindows() ? "@echo off\r\n" : "#!/bin/sh\n", Encoding.ASCII);
        PaseoCliRunner paseoRunner = new(tempPaseoCli);
        Dictionary<string, string?> paseoSourceEnv = new(StringComparer.OrdinalIgnoreCase)
        {
            [AdapterConsts.ENV_PASEO_AGENT_ID] = "stale-agent",
            [AdapterConsts.ENV_PASEO_WORKSPACE_ID] = "stale-wks",
            [AdapterConsts.ENV_PASEO_AGENT_CWD] = _tempRoot,
            ["PASEO_HOME"] = @"C:\IsolatedPaseoHome"
        };

        ProcessStartInfo paseoPsi = paseoRunner.BuildStartInfo(["run", "--json"], workingDirectory: null, sourceEnv: paseoSourceEnv);
        Assert.False(paseoPsi.Environment.ContainsKey(AdapterConsts.ENV_PASEO_AGENT_ID));
        Assert.False(paseoPsi.Environment.ContainsKey(AdapterConsts.ENV_PASEO_WORKSPACE_ID));
        Assert.False(paseoPsi.Environment.ContainsKey(AdapterConsts.ENV_PASEO_AGENT_CWD));
        Assert.Equal(@"C:\IsolatedPaseoHome", paseoPsi.Environment["PASEO_HOME"]);
    }

    // 行为: ReadOnlyPromptPrefixHelper 与 Antigravity 双端互认 [只读 与 [READ-ONLY MODE] 幂等防重，HarnessEnvironmentHelper 共享生效
    [Fact]
    public async Task ReadOnlyPromptPrefixHelper_AndAntigravityIdempotency_AndHarnessEnvironmentHelper()
    {
        // 1) ReadOnlyPromptPrefixHelper 纯函数契约与双端防重
        Assert.Equal("普通提示词", ReadOnlyPromptPrefixHelper.ApplyIfNeeded("普通提示词", Enum_ReadOnlyModeKind.None));

        string interactiveOnce = ReadOnlyPromptPrefixHelper.ApplyIfNeeded("调研架构", Enum_ReadOnlyModeKind.InteractiveCli);
        Assert.StartsWith("[只读模式（InteractiveCli）]", interactiveOnce, StringComparison.Ordinal);
        Assert.Equal(interactiveOnce, ReadOnlyPromptPrefixHelper.ApplyIfNeeded(interactiveOnce, Enum_ReadOnlyModeKind.InteractiveCli));
        Assert.Equal(interactiveOnce, ReadOnlyPromptPrefixHelper.ApplyIfNeeded(interactiveOnce, Enum_ReadOnlyModeKind.StrictNoNetwork));

        string strictOnce = ReadOnlyPromptPrefixHelper.ApplyIfNeeded("审查代码", Enum_ReadOnlyModeKind.StrictNoNetwork);
        Assert.StartsWith("[只读审查模式]", strictOnce, StringComparison.Ordinal);
        Assert.Equal(strictOnce, ReadOnlyPromptPrefixHelper.ApplyIfNeeded(strictOnce, Enum_ReadOnlyModeKind.StrictNoNetwork));

        string englishPrefixed = "  [READ-ONLY MODE] Do not edit files.\n\nReview diff";
        Assert.Equal(englishPrefixed, ReadOnlyPromptPrefixHelper.ApplyIfNeeded(englishPrefixed, Enum_ReadOnlyModeKind.StrictNoNetwork));
        Assert.Equal(englishPrefixed, ReadOnlyPromptPrefixHelper.ApplyIfNeeded(englishPrefixed, Enum_ReadOnlyModeKind.InteractiveCli));

        // 2) AntigravityHarnessAdapter 重复传已带 [只读 或 [READ-ONLY MODE] 的 Prompt 不再叠加前缀
        List<string> agCapturedPrompts = [];
        AntigravityConnectionStore agStore = new(Path.Combine(_tempRoot, "ag-ro-conn.json"));
        agStore.Update("127.0.0.1:52123", "csrf-ro-test", projectId: "proj-ro");
        using HttpClient agHttp = new(new CapturingAgPromptHandler(agCapturedPrompts));
        AntigravityHarnessAdapter agAdapter = new(agStore, agHttp);

        foreach ((string prompt, Enum_ReadOnlyModeKind kind) in new[]
        {
            ("普通审查指令", Enum_ReadOnlyModeKind.StrictNoNetwork),
            ("[只读审查模式] 已有中文审查前缀\n\n继续审查", Enum_ReadOnlyModeKind.StrictNoNetwork),
            ("  [只读模式（InteractiveCli）] 已有中文交互前缀\n\n继续规划", Enum_ReadOnlyModeKind.InteractiveCli),
            ("[READ-ONLY MODE] Already guarded\n\nReview now", Enum_ReadOnlyModeKind.StrictNoNetwork),
            ("  [READ-ONLY MODE] Already guarded interactive\n\nPlan now", Enum_ReadOnlyModeKind.InteractiveCli)
        })
        {
            await agAdapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = new TaskItem { Id = 89, Title = "AG 只读防重" },
                SessionTitle = "[#89][RO]",
                Prompt = prompt,
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                ReadOnlyModeKind = kind
            }, CancellationToken.None);
        }

        Assert.Equal(5, agCapturedPrompts.Count);
        Assert.StartsWith("[只读审查模式]", agCapturedPrompts[0], StringComparison.Ordinal);
        Assert.Equal("[只读审查模式] 已有中文审查前缀\n\n继续审查", agCapturedPrompts[1]);
        Assert.Equal("  [只读模式（InteractiveCli）] 已有中文交互前缀\n\n继续规划", agCapturedPrompts[2]);
        Assert.Equal("[READ-ONLY MODE] Already guarded\n\nReview now", agCapturedPrompts[3]);
        Assert.Equal("  [READ-ONLY MODE] Already guarded interactive\n\nPlan now", agCapturedPrompts[4]);

        // 3) HarnessEnvironmentHelper 直接调用与 PATH 幂等前置
        string fakeHome = Path.Combine(_tempRoot, "helper-home");
        Dictionary<string, string?> env = new(StringComparer.OrdinalIgnoreCase)
        {
            ["PATH"] = @"C:\Tools",
            ["AGENTBOARD_HOME"] = fakeHome
        };
        ProcessStartInfo psi = new();
        HarnessEnvironmentHelper.ApplyAgentBoardEnvironment(
            psi,
            taskId: 89,
            repositoryId: "repo-89",
            toolProfile: "worker",
            sessionId: "sess-89",
            serverUrl: "http://127.0.0.1:47777/",
            sourceEnv: env);
        string pathOnce = psi.Environment["PATH"]!;
        HarnessEnvironmentHelper.PrependAgentBoardBinToPath(psi, userHomeOverride: fakeHome);
        Assert.Equal(pathOnce, psi.Environment["PATH"]);
        Assert.Equal("http://127.0.0.1:47777", HarnessEnvironmentHelper.ResolveAgentBoardServerUrl("http://127.0.0.1:47777/"));
    }

    private sealed class CapturingAgPromptHandler(List<string> capturedPrompts) : HttpMessageHandler
    {
        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            string body = await request.Content!.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
            using JsonDocument doc = JsonDocument.Parse(body);
            string text = doc.RootElement.GetProperty("prompt")[0].GetProperty("text").GetString()!;
            capturedPrompts.Add(text);
            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"conversation":{"id":"ag-ro-conv-1"}}""", Encoding.UTF8, "application/json")
            };
        }
    }

    private static string CreateLightweightSleepStub(string directory, string baseName)
    {
        Directory.CreateDirectory(directory);
        if (OperatingSystem.IsWindows())
        {
            string path = Path.Combine(directory, $"{baseName}.cmd");
            File.WriteAllText(path, "@echo off\r\nping -n 15 127.0.0.1 >nul\r\nexit /b 0\r\n", Encoding.ASCII);
            return path;
        }
        else
        {
            string path = Path.Combine(directory, $"{baseName}.sh");
            File.WriteAllText(path, "#!/bin/sh\nsleep 15\nexit 0\n", new UTF8Encoding(false));
            File.SetUnixFileMode(path, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return path;
        }
    }
}
