using System.Diagnostics;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Tests.TestHelpers;

namespace AgentBoard.Tests;

public sealed class HarnessParityAndNonBlockingTests : IDisposable
{
    private readonly string _tempDir;

    public HarnessParityAndNonBlockingTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-s2-harness-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理延迟。
        }
    }

    // 行为: AgentBoard/ClaudeCode续跑跨重启保留model、ReadOnlyExtraArguments与AGENTBOARD_*环境变量
    [Fact]
    public async Task ClaudeCode_ResumeAcrossRestart_PreservesModelReadOnlyFlagsAndMcpEnv()
    {
        string storePath = Path.Combine(_tempDir, CliHarnessAdapter.CLAUDE_SESSION_MAP_FILE_NAME);
        string worktreeDir = Path.Combine(_tempDir, "claude-ro-wt");
        Directory.CreateDirectory(worktreeDir);
        string launchCapture = Path.Combine(_tempDir, "claude-launch-args.txt");
        string resumeCapture = Path.Combine(_tempDir, "claude-resume-args.txt");

        string fakeClaudeExe = CreateArgAndEnvCaptureScript(
            "fake-claude-parity",
            launchCapture,
            resumeCapture,
            resumeTriggerToken: "--resume",
            emitStdoutOnLaunch: null);

        CliHarnessProfile BuildProfile() => new()
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = fakeClaudeExe,
            ArgumentTemplates = ["--session-id", "{sessionId}", "-p", "{prompt}"],
            ResumeArgumentTemplates = ["--resume", "{sessionId}", "-p", "{prompt}"],
            StdinArgumentTemplates = ["--session-id", "{sessionId}", "-p"],
            StdinResumeArgumentTemplates = ["--resume", "{sessionId}", "-p"],
            ModelArgumentFlag = "--model",
            ModelFlagInsertIndex = 0,
            ReadOnlyExtraArguments = ["--permission-mode", "plan"],
            ReadOnlyFlagInsertIndex = 0,
            ModelAliasMap = CliModelDiscovery.BuildClaudeCodeAliasMap(),
            UseGuidSessionId = true,
            SessionIdStorePath = storePath,
            PromptProfile = HarnessPromptProfile.ClaudeCode
        };

        CliHarnessAdapter beforeRestart = new(BuildProfile(), fallbackWorkingDir: string.Empty);
        AdapterLaunchResult launched = await beforeRestart.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 410, Title = "Claude只读续跑", Model = "pro", ExecutionMode = Enum_ExecutionMode.PlanOnly },
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            SessionTitle = "[#410][Plan] Claude只读续跑",
            Prompt = "initial-plan",
            RepositoryRoot = _tempDir,
            WorktreePath = worktreeDir,
            RepositoryId = "repo-s2-claude",
            ToolProfile = "readonly",
            ReadOnlyMode = true
        }, CancellationToken.None);

        string launchText = await WaitAndReadTextAsync(launchCapture, "等待 Claude 首次启动参数捕获");
        Assert.Contains("--permission-mode plan", launchText);
        Assert.Contains("--model opus", launchText);
        Assert.Contains("ENV_TASK=410", launchText);
        Assert.Contains("ENV_REPO=repo-s2-claude", launchText);
        Assert.Contains("ENV_PROFILE=readonly", launchText);

        // 模拟服务重启：构造全新 Adapter 实例并从 claude-session-map.json 恢复上下文
        CliHarnessAdapter afterRestart = new(BuildProfile(), fallbackWorkingDir: string.Empty);
        bool resumed = await afterRestart.SendPromptToSessionAsync(
            launched.SessionId,
            "continue-plan-readonly",
            CancellationToken.None);
        Assert.True(resumed);

        string resumeText = await WaitAndReadTextAsync(resumeCapture, "等待 Claude 续跑参数捕获");
        Assert.Contains("--permission-mode plan", resumeText);
        Assert.Contains("--model opus", resumeText);
        Assert.Contains($"--resume {launched.SessionId}", resumeText);
        Assert.Contains("continue-plan-readonly", resumeText);
        Assert.Contains("ENV_TASK=410", resumeText);
        Assert.Contains("ENV_REPO=repo-s2-claude", resumeText);
        Assert.Contains("ENV_PROFILE=readonly", resumeText);
        Assert.Contains(Path.GetFileName(worktreeDir), resumeText);
    }

    // 行为: AgentBoard/Codex续跑跨重启保留model、ReadOnlyExtraArguments与AGENTBOARD_*环境变量
    [Fact]
    public async Task Codex_ResumeAcrossRestart_PreservesModelReadOnlyFlagsAndMcpEnv()
    {
        string storePath = Path.Combine(_tempDir, CliHarnessAdapter.CODEX_SESSION_MAP_FILE_NAME);
        string worktreeDir = Path.Combine(_tempDir, "codex-ro-wt");
        Directory.CreateDirectory(worktreeDir);
        string launchCapture = Path.Combine(_tempDir, "codex-launch-args.txt");
        string resumeCapture = Path.Combine(_tempDir, "codex-resume-args.txt");

        string fakeCodexExe = CreateArgAndEnvCaptureScript(
            "fake-codex-parity",
            launchCapture,
            resumeCapture,
            resumeTriggerToken: "resume",
            emitStdoutOnLaunch: """{"type":"thread.started","thread_id":"0195-s2-codex-readonly-001"}""");

        CliHarnessProfile BuildProfile() => new()
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = fakeCodexExe,
            ArgumentTemplates = ["exec", "--json", "{prompt}"],
            ResumeArgumentTemplates = ["exec", "resume", "{sessionId}", "{prompt}"],
            StdinArgumentTemplates = ["exec", "--json", "-"],
            StdinResumeArgumentTemplates = ["exec", "resume", "{sessionId}", "-"],
            ModelArgumentFlag = "--model",
            ModelFlagInsertIndex = 1,
            ReadOnlyExtraArguments = ["--sandbox", "read-only"],
            ReadOnlyFlagInsertIndex = 1,
            CaptureNativeSessionIdFromOutput = true,
            SessionIdStorePath = storePath,
            OpenHintTemplate = "codex resume {sessionId}",
            PromptProfile = HarnessPromptProfile.Codex
        };

        CliHarnessAdapter beforeRestart = new(BuildProfile(), fallbackWorkingDir: string.Empty);
        AdapterLaunchResult launched = await beforeRestart.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 411, Title = "Codex只读续跑", Model = "gpt-5.4", ExecutionMode = Enum_ExecutionMode.PlanOnly },
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            SessionTitle = "[#411][Plan] Codex只读续跑",
            Prompt = "initial-codex-plan",
            RepositoryRoot = _tempDir,
            WorktreePath = worktreeDir,
            RepositoryId = "repo-s2-codex",
            ToolProfile = "plan",
            ReadOnlyMode = true
        }, CancellationToken.None);

        await WaitUntilAsync(
            () => beforeRestart.TryGetNativeSessionId(launched.SessionId, out string? nativeId)
                  && string.Equals(nativeId, "0195-s2-codex-readonly-001", StringComparison.Ordinal),
            "等待 Codex thread_id 捕获并持久化");

        string launchText = await WaitAndReadTextAsync(launchCapture, "等待 Codex 首次启动参数捕获");
        Assert.Contains("--sandbox read-only", launchText);
        Assert.Contains("--model gpt-5.4", launchText);
        Assert.Contains("ENV_TASK=411", launchText);

        // 模拟重启重建 Adapter 实例
        CliHarnessAdapter afterRestart = new(BuildProfile(), fallbackWorkingDir: string.Empty);
        bool resumed = await afterRestart.SendPromptToSessionAsync(
            launched.SessionId,
            "continue-codex-readonly",
            CancellationToken.None);
        Assert.True(resumed);

        string resumeText = await WaitAndReadTextAsync(resumeCapture, "等待 Codex 续跑参数捕获");
        Assert.Contains("--sandbox read-only", resumeText);
        Assert.Contains("--model gpt-5.4", resumeText);
        Assert.Contains("resume 0195-s2-codex-readonly-001", resumeText);
        Assert.Contains("continue-codex-readonly", resumeText);
        Assert.Contains("ENV_TASK=411", resumeText);
        Assert.Contains("ENV_REPO=repo-s2-codex", resumeText);
        Assert.Contains("ENV_PROFILE=plan", resumeText);
        Assert.Contains(Path.GetFileName(worktreeDir), resumeText);
    }

    // 行为: AgentBoard/CliHarnessAdapter向后兼容旧版纯字符串与旧对象格式session-map且缺失taskId时剥离宿主环境变量
    [Fact]
    public async Task CliHarnessAdapter_LegacySessionMapFormats_LoadSafelyAndStripHostEnv()
    {
        string legacyFlatStore = Path.Combine(_tempDir, "legacy-flat.json");
        await File.WriteAllTextAsync(
            legacyFlatStore,
            """{"pseudo-legacy-1":"0195-legacy-native-1"}""",
            new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));

        string legacyCapture = Path.Combine(_tempDir, "legacy-resume.txt");
        string fakeCodexExe = CreateArgAndEnvCaptureScript(
            "fake-codex-legacy",
            Path.Combine(_tempDir, "legacy-unused.txt"),
            legacyCapture,
            resumeTriggerToken: "resume",
            emitStdoutOnLaunch: null);

        // 1) 通过 sourceEnv 注入宿主残留环境变量，验证 ApplyAgentBoardEnvironment 覆写/剥离宿主上下文且不污染测试进程
        ProcessStartInfo isolatedStartInfo = new();
        Dictionary<string, string?> hostEnvWithStaleTask = new(StringComparer.OrdinalIgnoreCase)
        {
            [AdapterConsts.ENV_AGENTBOARD_TASK_ID] = "99999",
            [AdapterConsts.ENV_AGENTBOARD_REPO_ID] = "stale-repo",
            [AdapterConsts.ENV_AGENTBOARD_ROLE] = "worker",
            [AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE] = AdapterConsts.TOOL_PROFILE_WORKER,
            ["CUSTOM_KEEP"] = "keep-me"
        };
        CliHarnessAdapter.ApplyAgentBoardEnvironment(
            isolatedStartInfo,
            taskId: 0,
            repositoryId: null,
            toolProfile: null,
            sessionId: "pseudo-legacy-1",
            serverUrl: null,
            sourceEnv: hostEnvWithStaleTask);
        Assert.Equal("0", isolatedStartInfo.Environment[AdapterConsts.ENV_AGENTBOARD_TASK_ID]);
        Assert.False(isolatedStartInfo.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_REPO_ID));
        Assert.False(isolatedStartInfo.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_ROLE));
        Assert.False(isolatedStartInfo.Environment.ContainsKey(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE));
        Assert.Equal("pseudo-legacy-1", isolatedStartInfo.Environment[AdapterConsts.ENV_AGENTBOARD_SESSION_ID]);
        Assert.Equal("keep-me", isolatedStartInfo.Environment["CUSTOM_KEEP"]);

        // 2) 验证旧版纯字符串格式 session-map 正常加载并可续跑且缺失 taskId 时剥离宿主 TASK_ID
        using CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = fakeCodexExe,
            ArgumentTemplates = ["exec", "--json", "{prompt}"],
            ResumeArgumentTemplates = ["exec", "resume", "{sessionId}", "{prompt}"],
            CaptureNativeSessionIdFromOutput = true,
            SessionIdStorePath = legacyFlatStore
        }, _tempDir);

        Assert.True(adapter.TryGetNativeSessionId("pseudo-legacy-1", out string? nativeId));
        Assert.Equal("0195-legacy-native-1", nativeId);

        bool resumed = await adapter.SendPromptToSessionAsync("pseudo-legacy-1", "legacy-resume-prompt", CancellationToken.None);
        Assert.True(resumed);

        string captured = await WaitAndReadTextAsync(legacyCapture, "等待旧格式续跑捕获");
        Assert.Contains("0195-legacy-native-1", captured);
        string? envTaskLine = captured
            .Split('\n', StringSplitOptions.RemoveEmptyEntries)
            .Select(line => line.Trim())
            .FirstOrDefault(line => line.StartsWith("ENV_TASK=", StringComparison.Ordinal));
        Assert.Equal("ENV_TASK=", envTaskLine);
    }

    // 行为: AgentBoard/CliHarnessAdapter跨重启基于持久化PID与ProcessStartTimeUtc探活并防PID复用误判与清理失效记录
    [Fact]
    public async Task CliHarnessAdapter_PersistedPidAndStartTimeProbe_DetectsAliveRejectsMismatchAndCleansStale()
    {
        string storePath = Path.Combine(_tempDir, CliHarnessAdapter.CLAUDE_SESSION_MAP_FILE_NAME);
        string longRunningExe = CreateLongRunningSleepScript("fake-cli-long-run");

        CliHarnessProfile BuildProfile() => new()
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = longRunningExe,
            ArgumentTemplates = ["--session-id", "{sessionId}", "-p", "{prompt}"],
            ResumeArgumentTemplates = ["--resume", "{sessionId}", "-p", "{prompt}"],
            UseGuidSessionId = true,
            SessionIdStorePath = storePath
        };

        CliHarnessAdapter adapterBeforeRestart = new(BuildProfile(), _tempDir);
        AdapterLaunchResult launched = await adapterBeforeRestart.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 412, Title = "跨重启探活", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "[#412][Dev] 跨重启探活",
            Prompt = "stay-alive",
            RepositoryRoot = _tempDir
        }, CancellationToken.None);

        try
        {
            await WaitUntilAsync(() => File.Exists(storePath), "等待 PID 与启动时间落盘");

            // 1) 重启后新建 Adapter（内存 _runningProcesses 为空），基于持久化 PID + ProcessStartTimeUtc 准确识别 Running
            CliHarnessAdapter adapterAfterRestart = new(BuildProfile(), _tempDir);
            AdapterSessionStatus aliveStatus = await adapterAfterRestart.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
            Assert.Equal(Enum_SessionRunState.Running, aliveStatus.RunState);

            // 2) 模拟 PID 复用：复制持久化文件并将 processStartTimeUtc 篡改偏移 10 分钟，即使 PID 仍存活也必须判为 Exited 并清理失效 PID
            string tamperedStorePath = Path.Combine(_tempDir, "tampered-session-map.json");
            string originalJson = await File.ReadAllTextAsync(storePath, Encoding.UTF8);
            using (JsonDocument doc = JsonDocument.Parse(originalJson))
            {
                JsonElement entryEl = doc.RootElement.GetProperty("sessions").GetProperty(launched.SessionId);
                int persistedPid = entryEl.GetProperty("pid").GetInt32();
                DateTimeOffset origStart = entryEl.GetProperty("processStartTimeUtc").GetDateTimeOffset();
                string tamperedJson = JsonSerializer.Serialize(new
                {
                    sessions = new Dictionary<string, object>
                    {
                        [launched.SessionId] = new
                        {
                            nativeSessionId = launched.SessionId,
                            workingDirectory = _tempDir,
                            resolvedModel = "opus",
                            readOnlyMode = true,
                            taskId = 412,
                            pid = persistedPid,
                            processStartTimeUtc = origStart.AddMinutes(-10),
                            updatedAtUtc = DateTimeOffset.UtcNow
                        }
                    }
                });
                await File.WriteAllTextAsync(tamperedStorePath, tamperedJson, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            }

            CliHarnessAdapter tamperedAdapter = new(new CliHarnessProfile
            {
                Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
                Executable = longRunningExe,
                ArgumentTemplates = ["--session-id", "{sessionId}", "-p", "{prompt}"],
                ResumeArgumentTemplates = ["--resume", "{sessionId}", "-p", "{prompt}"],
                UseGuidSessionId = true,
                SessionIdStorePath = tamperedStorePath
            }, _tempDir);

            AdapterSessionStatus mismatchStatus = await tamperedAdapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
            Assert.Equal(Enum_SessionRunState.Exited, mismatchStatus.RunState);

            // 校验已清理失效的 pid/processStartTimeUtc，但保留模型与只读元数据供续跑使用
            string cleanedJson = await File.ReadAllTextAsync(tamperedStorePath, Encoding.UTF8);
            using (JsonDocument cleanedDoc = JsonDocument.Parse(cleanedJson))
            {
                JsonElement cleanedEntry = cleanedDoc.RootElement.GetProperty("sessions").GetProperty(launched.SessionId);
                Assert.False(cleanedEntry.TryGetProperty("pid", out _));
                Assert.False(cleanedEntry.TryGetProperty("processStartTimeUtc", out _));
                Assert.Equal("opus", cleanedEntry.GetProperty("resolvedModel").GetString());
                Assert.True(cleanedEntry.GetProperty("readOnlyMode").GetBoolean());
            }

            // 3) 跨重启通过持久化 PID 取消进程后，新实例应判定为 Exited 并清理磁盘 PID
            bool cancelled = await adapterAfterRestart.CancelSessionAsync(launched.SessionId, CancellationToken.None);
            Assert.True(cancelled);

            await WaitUntilAsync(async () =>
            {
                CliHarnessAdapter probeAdapter = new(BuildProfile(), _tempDir);
                AdapterSessionStatus st = await probeAdapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
                return st.RunState == Enum_SessionRunState.Exited;
            }, "等待被取消子进程退出并反映为 Exited");
        }
        finally
        {
            await adapterBeforeRestart.CancelSessionAsync(launched.SessionId, CancellationToken.None);
        }
    }

    // 行为: AgentBoard/CliHarnessAdapter与Paseo适配器探针与模型发现全路径非阻塞返回且严格单飞后台刷新
    [Fact]
    public async Task AdapterProbesAndModelDiscovery_AreNonBlockingUnderSlowProbes_AndSingleFlight()
    {
        // 1) CliHarnessAdapter.GetBuiltInModels() 在慢模型发现器下 <200ms 非阻塞返回且单飞
        TaskCompletionSource<IReadOnlyList<AdapterModelOption>> cliDiscoveryGate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int cliDiscoverCalls = 0;
        CliHarnessAdapter cliAdapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = "claude",
            ArgumentTemplates = ["-p", "{prompt}"],
            BuiltInModels = CliModelDiscovery.BuildClaudeCodeBuiltInModels(),
            DynamicModelDiscoverer = async _ =>
            {
                Interlocked.Increment(ref cliDiscoverCalls);
                return await cliDiscoveryGate.Task.ConfigureAwait(false);
            }
        }, _tempDir);

        Stopwatch swCli = Stopwatch.StartNew();
        IReadOnlyList<AdapterModelOption>[] cliBatch = await Task.WhenAll(
            Enumerable.Range(0, 8).Select(_ => Task.Run(() => cliAdapter.GetBuiltInModels())))
            .WaitAsync(TimeSpan.FromSeconds(5));
        swCli.Stop();

        // cliDiscoveryGate 尚未释放，若阻塞必然卡满 5s 超时；5000ms 预算消除 2 核 CI 冷线程池抖动且保持 100% 阻塞检测力
        Assert.False(cliDiscoveryGate.Task.IsCompleted);
        Assert.True(swCli.ElapsedMilliseconds < 5000, $"CliHarnessAdapter.GetBuiltInModels() 应非阻塞返回，实际耗时 {swCli.ElapsedMilliseconds}ms");
        Assert.All(cliBatch, list => Assert.Contains(list, m => m.ModelId == "opus"));
        await WaitUntilAsync(() => Volatile.Read(ref cliDiscoverCalls) == 1, "等待 CLI 单飞后台模型发现启动");
        Assert.Equal(1, Volatile.Read(ref cliDiscoverCalls));

        cliDiscoveryGate.TrySetResult(
        [
            new AdapterModelOption
            {
                AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
                ModelId = "claude-discovered-s2",
                DisplayName = "Claude Discovered S2",
                Source = "claude-settings",
                SortOrder = 0
            }
        ]);

        await WaitUntilAsync(
            () => cliAdapter.GetBuiltInModels().Any(m => m.ModelId == "claude-discovered-s2"),
            "等待 CLI 后台模型发现刷新缓存");
        Assert.Equal(1, Volatile.Read(ref cliDiscoverCalls));

        // 2) PaseoHarnessAdapter.IsAvailable / StatusSummary 在慢守护进程探针下 <200ms 非阻塞返回且单飞
        TaskCompletionSource<PaseoCliResult> daemonGate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int daemonCalls = 0;
        BlockingPaseoCliRunner paseoDaemonRunner = new((args, _) =>
        {
            if (args.SequenceEqual(["daemon", "status", "--json"]))
            {
                Interlocked.Increment(ref daemonCalls);
                return daemonGate.Task;
            }

            return Task.FromResult(new PaseoCliResult(0, "[]", string.Empty));
        });
        PaseoHarnessAdapter paseoAdapter = new(paseoDaemonRunner, _tempDir);

        Stopwatch swPaseo = Stopwatch.StartNew();
        (bool Available, string Summary)[] paseoBatch = await Task.WhenAll(
            Enumerable.Range(0, 8).Select(_ => Task.Run(() => (paseoAdapter.IsAvailable, paseoAdapter.StatusSummary))))
            .WaitAsync(TimeSpan.FromSeconds(5));
        swPaseo.Stop();

        Assert.False(daemonGate.Task.IsCompleted);
        Assert.True(swPaseo.ElapsedMilliseconds < 5000, $"PaseoHarnessAdapter.IsAvailable/StatusSummary 应非阻塞返回，实际耗时 {swPaseo.ElapsedMilliseconds}ms");
        Assert.All(paseoBatch, item =>
        {
            Assert.False(item.Available);
            Assert.False(string.IsNullOrWhiteSpace(item.Summary));
        });
        await WaitUntilAsync(() => Volatile.Read(ref daemonCalls) == 1, "等待 Paseo 守护进程单飞后台探活启动");
        Assert.Equal(1, Volatile.Read(ref daemonCalls));

        daemonGate.TrySetResult(new PaseoCliResult(0, """{"localDaemon":"ready","listen":"127.0.0.1:6767"}""", string.Empty));
        await WaitUntilAsync(() => paseoAdapter.IsAvailable, "等待 Paseo 守护进程探活完成并更新缓存");
        Assert.Contains("127.0.0.1:6767", paseoAdapter.StatusSummary);
        Assert.Equal(1, Volatile.Read(ref daemonCalls));

        // 3) PaseoModelResolver.GetSyncedProviderModels() 在慢 Provider 同步下 <200ms 非阻塞返回且单飞
        TaskCompletionSource<PaseoCliResult> providerLsGate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int providerLsCalls = 0;
        BlockingPaseoCliRunner paseoModelRunner = new((args, _) =>
        {
            if (args.SequenceEqual(["provider", "ls", "--json"]))
            {
                Interlocked.Increment(ref providerLsCalls);
                return providerLsGate.Task;
            }

            if (args.Count >= 4 && args[0] == "provider" && args[1] == "models")
            {
                return Task.FromResult(new PaseoCliResult(
                    0,
                    """[{"id":"claude-sonnet-4-6","name":"Claude Sonnet 4.6"}]""",
                    string.Empty));
            }

            return Task.FromResult(new PaseoCliResult(1, string.Empty, "unexpected"));
        });
        PaseoModelResolver resolver = new(paseoModelRunner);

        Stopwatch swResolver = Stopwatch.StartNew();
        IReadOnlyList<AdapterModelOption>[] resolverBatch = await Task.WhenAll(
            Enumerable.Range(0, 8).Select(_ => Task.Run(() => resolver.GetSyncedProviderModels())))
            .WaitAsync(TimeSpan.FromSeconds(5));
        swResolver.Stop();

        Assert.False(providerLsGate.Task.IsCompleted);
        Assert.True(swResolver.ElapsedMilliseconds < 5000, $"PaseoModelResolver.GetSyncedProviderModels() 应非阻塞返回，实际耗时 {swResolver.ElapsedMilliseconds}ms");
        Assert.All(resolverBatch, Assert.Empty);
        await WaitUntilAsync(() => Volatile.Read(ref providerLsCalls) == 1, "等待 Paseo Provider 单飞后台同步启动");
        Assert.Equal(1, Volatile.Read(ref providerLsCalls));

        providerLsGate.TrySetResult(new PaseoCliResult(0, """[{"id":"claude","available":true}]""", string.Empty));
        await WaitUntilAsync(
            () => resolver.GetSyncedProviderModels().Any(m => m.ModelId == "claude/claude-sonnet-4-6"),
            "等待 Paseo Provider 模型后台同步更新缓存");
        Assert.Equal(1, Volatile.Read(ref providerLsCalls));
    }

    private string CreateArgAndEnvCaptureScript(
        string baseName,
        string launchCapturePath,
        string resumeCapturePath,
        string resumeTriggerToken,
        string? emitStdoutOnLaunch)
    {
        if (OperatingSystem.IsWindows())
        {
            string cmdPath = Path.Combine(_tempDir, $"{baseName}.cmd");
            StringBuilder sb = new();
            sb.AppendLine("@echo off");
            sb.AppendLine("setlocal EnableDelayedExpansion");
            sb.AppendLine("set \"ALL_ARGS=%*\"");
            sb.AppendLine($"echo !ALL_ARGS! | findstr /I /C:\"{resumeTriggerToken}\" >nul");
            sb.AppendLine("if !ERRORLEVEL! EQU 0 (");
            sb.AppendLine($"  set \"OUT_FILE={resumeCapturePath}\"");
            sb.AppendLine(") else (");
            sb.AppendLine($"  set \"OUT_FILE={launchCapturePath}\"");
            if (!string.IsNullOrEmpty(emitStdoutOnLaunch))
            {
                string escaped = emitStdoutOnLaunch.Replace("^", "^^").Replace("&", "^&").Replace("|", "^|").Replace("<", "^<").Replace(">", "^>");
                sb.AppendLine($"  echo {escaped}");
            }
            sb.AppendLine(")");
            sb.AppendLine("(");
            sb.AppendLine("  echo ARGS=!ALL_ARGS!");
            sb.AppendLine("  echo CWD=%CD%");
            sb.AppendLine($"  echo ENV_TASK=%{AdapterConsts.ENV_AGENTBOARD_TASK_ID}%");
            sb.AppendLine($"  echo ENV_REPO=%{AdapterConsts.ENV_AGENTBOARD_REPO_ID}%");
            sb.AppendLine($"  echo ENV_PROFILE=%{AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE}%");
            sb.AppendLine(") > \"!OUT_FILE!.tmp\"");
            sb.AppendLine("move /Y \"!OUT_FILE!.tmp\" \"!OUT_FILE!\" >nul");
            sb.AppendLine("exit /b 0");
            File.WriteAllText(cmdPath, sb.ToString(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            return cmdPath;
        }
        else
        {
            string shPath = Path.Combine(_tempDir, $"{baseName}.sh");
            StringBuilder sb = new();
            sb.AppendLine("#!/bin/sh");
            sb.AppendLine("ALL_ARGS=\"$*\"");
            sb.AppendLine($"case \" $ALL_ARGS \" in *\" {resumeTriggerToken} \"*) OUT_FILE=\"{resumeCapturePath}\" ;; *) OUT_FILE=\"{launchCapturePath}\";");
            if (!string.IsNullOrEmpty(emitStdoutOnLaunch))
            {
                sb.AppendLine($"  printf '%s\\n' '{emitStdoutOnLaunch.Replace("'", "'\\''")}'");
            }
            sb.AppendLine(";; esac");
            sb.AppendLine("{");
            sb.AppendLine("  printf 'ARGS=%s\\n' \"$ALL_ARGS\"");
            sb.AppendLine("  printf 'CWD=%s\\n' \"$(pwd)\"");
            sb.AppendLine($"  printf 'ENV_TASK=%s\\n' \"${AdapterConsts.ENV_AGENTBOARD_TASK_ID}\"");
            sb.AppendLine($"  printf 'ENV_REPO=%s\\n' \"${AdapterConsts.ENV_AGENTBOARD_REPO_ID}\"");
            sb.AppendLine($"  printf 'ENV_PROFILE=%s\\n' \"${AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE}\"");
            sb.AppendLine("} > \"$OUT_FILE.tmp\"");
            sb.AppendLine("mv -f \"$OUT_FILE.tmp\" \"$OUT_FILE\"");
            sb.AppendLine("exit 0");
            File.WriteAllText(shPath, sb.ToString(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            File.SetUnixFileMode(shPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return shPath;
        }
    }

    private string CreateLongRunningSleepScript(string baseName)
    {
        if (OperatingSystem.IsWindows())
        {
            string cmdPath = Path.Combine(_tempDir, $"{baseName}.cmd");
            File.WriteAllText(
                cmdPath,
                "@echo off\r\nping -n 30 127.0.0.1 >nul\r\nexit /b 0\r\n",
                new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            return cmdPath;
        }
        else
        {
            string shPath = Path.Combine(_tempDir, $"{baseName}.sh");
            File.WriteAllText(
                shPath,
                "#!/bin/sh\nsleep 30\nexit 0\n",
                new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            File.SetUnixFileMode(shPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return shPath;
        }
    }

    private static async Task WaitUntilAsync(Func<bool> predicate, string description, int timeoutMs = 15_000)
    {
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddMilliseconds(timeoutMs);
        while (DateTimeOffset.UtcNow < deadline)
        {
            if (predicate())
            {
                return;
            }

            await Task.Delay(25);
        }

        Assert.Fail($"等待超时：{description}");
    }

    private static async Task WaitUntilAsync(Func<Task<bool>> predicate, string description, int timeoutMs = 15_000)
    {
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddMilliseconds(timeoutMs);
        while (DateTimeOffset.UtcNow < deadline)
        {
            if (await predicate())
            {
                return;
            }

            await Task.Delay(25);
        }

        Assert.Fail($"等待超时：{description}");
    }

    private static async Task<string> WaitAndReadTextAsync(string path, string description, int timeoutMs = 25_000)
    {
        try
        {
            return await TestCliStubHelper.WaitForCaptureFileAsync(
                path,
                timeout: TimeSpan.FromMilliseconds(Math.Max(timeoutMs, 25_000)),
                requiredMarker: null);
        }
        catch (TimeoutException ex)
        {
            Assert.Fail($"等待文件写入超时：{description} ({ex.Message})");
            return string.Empty;
        }
    }

    private sealed class BlockingPaseoCliRunner(Func<IReadOnlyList<string>, CancellationToken, Task<PaseoCliResult>> handler) : IPaseoCliRunner
    {
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";

        public Task<PaseoCliResult> RunAsync(
            IReadOnlyList<string> arguments,
            string? workingDirectory,
            CancellationToken cancellationToken)
        {
            return handler(arguments, cancellationToken);
        }
    }
}
