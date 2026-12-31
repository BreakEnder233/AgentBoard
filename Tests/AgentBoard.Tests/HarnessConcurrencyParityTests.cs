using System.Collections.Concurrent;
using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;

namespace AgentBoard.Tests;

public sealed class HarnessConcurrencyParityTests : IDisposable
{
    private readonly string _tempRoot;

    public HarnessConcurrencyParityTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-harness-conc-{Guid.NewGuid():N}");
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
            // 忽略临时测试目录清理异常。
        }
    }

    // 行为: 全 5-Harness 显式声明 SupportsAuthoritativeSessionLookup（Antigravity/Paseo/RemoteBridge=true，ProcessCli=false）并在 API 负载暴露
    [Fact]
    public void AllFiveHarnesses_DeclareAuthoritativeSessionLookupCapabilityConsistently()
    {
        AntigravityConnectionStore agStore = new(Path.Combine(_tempRoot, "ag.json"));
        AntigravityHarnessAdapter ag = new(agStore, new HttpClient());
        PaseoHarnessAdapter paseo = new(new StubPaseoCliRunner((_, _) => Task.FromResult(new PaseoCliResult(0, "{}", string.Empty))), _tempRoot);
        RemoteBridgeHarnessAdapter remote = new(
            new RemoteBridgeRegistration { AdapterName = "deepseek-harness", BaseUrl = "http://127.0.0.1:3080/bridge" },
            new StubHttpClientFactory(new HttpClient()));
        CliHarnessAdapter claude = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = "claude",
            ArgumentTemplates = ["-p", "{prompt}"]
        }, _tempRoot);
        CliHarnessAdapter codex = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = "codex",
            ArgumentTemplates = ["exec", "{prompt}"]
        }, _tempRoot);

        Assert.True(ag.Capabilities.SupportsAuthoritativeSessionLookup);
        Assert.True(paseo.Capabilities.SupportsAuthoritativeSessionLookup);
        Assert.True(remote.Capabilities.SupportsAuthoritativeSessionLookup);
        Assert.False(claude.Capabilities.SupportsAuthoritativeSessionLookup);
        Assert.False(codex.Capabilities.SupportsAuthoritativeSessionLookup);
        Assert.False(HarnessCapabilities.CreateDefault("custom").SupportsAuthoritativeSessionLookup);

        HarnessAdapterRegistry registry = new([ag, paseo, claude, codex]);
        registry.RegisterOrUpdateDynamic(remote);

        foreach (IHarnessAdapter adapter in new IHarnessAdapter[] { ag, paseo, remote, claude, codex })
        {
            object payload = AdapterApiEndpoints.BuildAdapterItemPayload(adapter, registry);
            using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(payload));
            bool exposed = doc.RootElement
                .GetProperty("capabilities")
                .GetProperty("supportsAuthoritativeSessionLookup")
                .GetBoolean();
            Assert.Equal(adapter.Capabilities.SupportsAuthoritativeSessionLookup, exposed);
        }
    }

    // 行为: PaseoCliRunner.RunAsync 使用 ReadToEndAsync 完整读取大段 JSON 且超时时在 2s 有界排空内安全返回
    [Fact]
    public async Task PaseoCliRunner_ReadToEndAsync_PreservesLargeJsonAndDrainsBoundedOnTimeout()
    {
        string jsonScript = CreateLargeJsonOutputScript(_tempRoot, "paseo-large-json");
        PaseoCliRunner okRunner = new(jsonScript)
        {
            CommandTimeout = TimeSpan.FromSeconds(15),
            PostKillDrainTimeout = TimeSpan.FromSeconds(2)
        };

        PaseoCliResult okResult = await okRunner.RunAsync(["workspace", "ls", "--json"], _tempRoot, CancellationToken.None);
        Assert.True(okResult.IsSuccess, $"预期成功，实际 exit={okResult.ExitCode}, stderr={okResult.StdErr}");
        using (JsonDocument doc = JsonDocument.Parse(okResult.StdOut))
        {
            Assert.Equal(JsonValueKind.Array, doc.RootElement.ValueKind);
            Assert.Equal(120, doc.RootElement.GetArrayLength());
            Assert.Equal("item-119", doc.RootElement[119].GetProperty("id").GetString());
        }

        string slowScript = CreateSlowBlockingScript(_tempRoot, "paseo-slow");
        PaseoCliRunner timeoutRunner = new(slowScript)
        {
            CommandTimeout = TimeSpan.FromMilliseconds(250),
            PostKillDrainTimeout = TimeSpan.FromSeconds(2)
        };

        PaseoCliResult timedOut = await timeoutRunner.RunAsync(["daemon", "status"], _tempRoot, CancellationToken.None);
        Assert.False(timedOut.IsSuccess);
        Assert.Equal(-1, timedOut.ExitCode);
        Assert.Contains("超时", timedOut.StdErr, StringComparison.Ordinal);
    }

    // 行为: PaseoHarnessAdapter 按规范归属键分片锁：跨工单并发零阻塞，同工单 Launch 与 Archive 命中同一分片锁杜绝误归档
    [Fact]
    public async Task PaseoHarnessAdapter_ShardedWorkspaceLocks_AllowCrossTaskConcurrencyAndSerializeSameTaskLaunchArchive()
    {
        Assert.Equal("task:42", PaseoWorkspaceCoordinator.TryParseOwnerKeyFromWorkspaceTitle("[#42][Dev] 并发治理"));
        Assert.Equal("task:9", PaseoWorkspaceCoordinator.TryParseOwnerKeyFromWorkspaceTitle("[已合入] [#9][Dev] 示例"));
        Assert.Equal("wfd:wfd_root_abc", PaseoWorkspaceCoordinator.TryParseOwnerKeyFromWorkspaceTitle("探索 [WFD-ROOT:wfd_root_abc]"));
        Assert.Null(PaseoWorkspaceCoordinator.TryParseOwnerKeyFromWorkspaceTitle("main"));

        // 1) 跨工单（task:101 与 task:202）并发拉起必须并行进入各自工作区锁，不互相串行阻塞
        TaskCompletionSource task101Entered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource task202Entered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource releaseCrossTask = new(TaskCreationOptions.RunContinuationsAsynchronously);

        StubPaseoCliRunner crossTaskRunner = new(async (args, ct) =>
        {
            if (args.SequenceEqual(["workspace", "ls", "--json"]))
            {
                return new PaseoCliResult(0, """[{"workspaceId":"wks_101","title":"[#101] A"},{"workspaceId":"wks_202","title":"[#202] B"}]""", string.Empty);
            }

            if (args.Count > 0 && args[0] == "run")
            {
                if (args.Contains("wks_101"))
                {
                    task101Entered.TrySetResult();
                    await releaseCrossTask.Task.WaitAsync(TimeSpan.FromSeconds(10), ct);
                    return new PaseoCliResult(0, """{"agent":{"id":"ag_101"}}""", string.Empty);
                }

                if (args.Contains("wks_202"))
                {
                    task202Entered.TrySetResult();
                    await releaseCrossTask.Task.WaitAsync(TimeSpan.FromSeconds(10), ct);
                    return new PaseoCliResult(0, """{"agent":{"id":"ag_202"}}""", string.Empty);
                }
            }

            return new PaseoCliResult(0, "{}", string.Empty);
        });

        PaseoHarnessAdapter crossAdapter = new(crossTaskRunner, _tempRoot);
        Task<AdapterLaunchResult> launch101 = crossAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 101, Title = "A", Model = "flash" },
            SessionTitle = "[#101] A",
            Prompt = "do A",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);
        Task<AdapterLaunchResult> launch202 = crossAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 202, Title = "B", Model = "flash" },
            SessionTitle = "[#202] B",
            Prompt = "do B",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        await Task.WhenAll(task101Entered.Task, task202Entered.Task).WaitAsync(TimeSpan.FromSeconds(10));
        releaseCrossTask.TrySetResult();
        await Task.WhenAll(launch101, launch202).WaitAsync(TimeSpan.FromSeconds(10));
        Assert.Equal(0, crossAdapter.ActiveWorkspaceShardLockCount);

        // 2) 同工单（task:55）并发 LaunchSessionAsync 与冷启动 ArchiveSessionAsync 必须命中同一分片锁，严禁在 Launch 途中误归档 wks_55
        TaskCompletionSource launchRunInFlight = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource releaseLaunchRun = new(TaskCreationOptions.RunContinuationsAsynchronously);
        int workspaceArchiveCalls = 0;
        bool newAgentCreated = false;
        bool oldAgentArchived = false;

        StubPaseoCliRunner sameTaskRunner = new(async (args, ct) =>
        {
            if (args.Count >= 2 && args[0] == "archive" && args[1] == "ag_old_55")
            {
                oldAgentArchived = true;
                return new PaseoCliResult(0, """{"ok":true}""", string.Empty);
            }

            if (args.Count > 0 && args[0] == "ls")
            {
                List<object> agents = [new { id = "ag_old_55", workspaceId = "wks_55", archived = oldAgentArchived }];
                if (newAgentCreated)
                {
                    agents.Add(new { id = "ag_new_55", workspaceId = "wks_55", archived = false });
                }

                return new PaseoCliResult(0, JsonSerializer.Serialize(new { agents }), string.Empty);
            }

            if (args.SequenceEqual(["workspace", "ls", "--json"]))
            {
                return new PaseoCliResult(0, """[{"workspaceId":"wks_55","title":"[#55] 同工单竞争"}]""", string.Empty);
            }

            if (args.Count > 0 && args[0] == "run")
            {
                launchRunInFlight.TrySetResult();
                await releaseLaunchRun.Task.WaitAsync(TimeSpan.FromSeconds(10), ct);
                newAgentCreated = true;
                return new PaseoCliResult(0, """{"agent":{"id":"ag_new_55"}}""", string.Empty);
            }

            if (args.Count >= 2 && args[0] == "workspace" && args[1] == "archive")
            {
                Interlocked.Increment(ref workspaceArchiveCalls);
                return new PaseoCliResult(0, """{"ok":true}""", string.Empty);
            }

            return new PaseoCliResult(0, "{}", string.Empty);
        });

        PaseoHarnessAdapter sameAdapter = new(sameTaskRunner, _tempRoot);
        Task<AdapterLaunchResult> launch55 = sameAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 55, Title = "同工单竞争", Model = "flash" },
            SessionTitle = "[#55] 同工单竞争",
            Prompt = "step 2",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        await launchRunInFlight.Task.WaitAsync(TimeSpan.FromSeconds(10));

        // 此时 Launch 正持有 task:55 分片锁；并发发起冷启动 ArchiveSessionAsync("ag_old_55")
        Task<bool> archiveOld55 = sameAdapter.ArchiveSessionAsync("ag_old_55", archived: true, CancellationToken.None);
        // 放行 Launch 创建 ag_new_55 并释放分片锁
        releaseLaunchRun.TrySetResult();

        AdapterLaunchResult launched = await launch55.WaitAsync(TimeSpan.FromSeconds(10));
        bool archivedOk = await archiveOld55.WaitAsync(TimeSpan.FromSeconds(10));

        Assert.Equal("ag_new_55", launched.SessionId);
        Assert.True(archivedOk);
        Assert.Equal(0, workspaceArchiveCalls);
        Assert.Equal(0, sameAdapter.ActiveWorkspaceShardLockCount);
    }

    // 行为: CliHarnessAdapter 引用计数句柄消除 Cancel/Dispose 竞态，多轮恢复等待上轮排空并按代次隔离，补齐 ListTaskSessionIdsAsync 与 ArchiveSessionAsync 清理
    [Fact]
    public async Task CliHarnessAdapter_MultiTurnDrainGeneration_TaskListAndArchive_AndConcurrentCancelSafe()
    {
        string storePath = Path.Combine(_tempRoot, "codex-sessions.json");
        string stubExe = CreateMultiTurnUsageCliScript(_tempRoot, "codex-multiturn");

        CliHarnessProfile profile = new()
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = stubExe,
            ArgumentTemplates = ["start", "{prompt}"],
            ResumeArgumentTemplates = ["resume", "{sessionId}", "{prompt}"],
            CaptureNativeSessionIdFromOutput = true,
            SessionIdStorePath = storePath
        };

        using CliHarnessAdapter adapter = new(profile, _tempRoot);
        AdapterLaunchResult turn1 = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 77, Title = "多轮恢复测试" },
            SessionTitle = "[#77] 多轮恢复",
            Prompt = "turn-one",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = _tempRoot,
            WorktreePath = _tempRoot
        }, CancellationToken.None);

        // 等待首轮退出且 stdout 排空完成
        AdapterSessionUsage? usage1 = await adapter.WaitForSessionExitAndUsageAsync(turn1.SessionId, CancellationToken.None);
        Assert.NotNull(usage1);
        Assert.Equal(100L, usage1!.InputTokens);
        Assert.Equal(20L, usage1.OutputTokens);
        Assert.True(adapter.TryGetNativeSessionId(turn1.SessionId, out string? nativeId));
        Assert.Equal("thread_conc_77", nativeId);

        // 发起第二轮恢复：必须先等待上轮排空，再累积用量并覆盖为第二轮输出
        bool resumed = await adapter.SendPromptToSessionAsync(turn1.SessionId, "turn-two", CancellationToken.None);
        Assert.True(resumed);

        AdapterSessionUsage? usage2 = await adapter.WaitForSessionExitAndUsageAsync(turn1.SessionId, CancellationToken.None);
        Assert.NotNull(usage2);
        Assert.Equal(300L, usage2!.InputTokens);
        Assert.Equal(70L, usage2.OutputTokens);

        AdapterSessionStatus statusAfterTurn2 = await adapter.GetSessionStatusAsync(turn1.SessionId, CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Exited, statusAfterTurn2.RunState);
        Assert.Contains("turn-two-done", statusAfterTurn2.Summary ?? string.Empty, StringComparison.Ordinal);

        // ListTaskSessionIdsAsync 返回该工单会话，且不混入其他工单
        IReadOnlyList<string> task77Sessions = await adapter.ListTaskSessionIdsAsync(77, CancellationToken.None);
        Assert.Contains(turn1.SessionId, task77Sessions);
        Assert.Empty(await adapter.ListTaskSessionIdsAsync(78, CancellationToken.None));

        // ArchiveSessionAsync 清理工单会话（持久化映射、内存追踪与缓存）
        Assert.True(await adapter.ArchiveSessionAsync(turn1.SessionId, archived: true, CancellationToken.None));
        Assert.Empty(await adapter.ListTaskSessionIdsAsync(77, CancellationToken.None));
        Assert.False(adapter.HasTrackedSessionState(turn1.SessionId));
        Assert.Null(await adapter.GetSessionUsageAsync(turn1.SessionId, CancellationToken.None));

        // 并发 CancelSessionAsync 与 Dispose 在运行中长进程上不得抛出 ObjectDisposedException
        string blockingExe = CreateSlowBlockingScript(_tempRoot, "codex-blocking");
        CliHarnessAdapter cancelAdapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CODEX,
            Executable = blockingExe,
            ArgumentTemplates = ["{prompt}"],
            SessionIdStorePath = Path.Combine(_tempRoot, "codex-cancel.json")
        }, _tempRoot);

        AdapterLaunchResult live = await cancelAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 79, Title = "并发取消" },
            SessionTitle = "[#79] 并发取消",
            Prompt = "stay-alive",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = _tempRoot,
            WorktreePath = _tempRoot
        }, CancellationToken.None);

        Task<bool> cancelTask = Task.Run(() => cancelAdapter.CancelSessionAsync(live.SessionId, CancellationToken.None));
        Task disposeTask = Task.Run(() => cancelAdapter.Dispose());
        await Task.WhenAll(cancelTask, disposeTask).WaitAsync(TimeSpan.FromSeconds(10));
    }

    // 行为: Antigravity 代次 CAS 防止过期探活失败清空新连接，且防止过期模型刷新覆盖新连接
    [Fact]
    public async Task Antigravity_GenerationCas_PreventsStaleProbeAndModelRefreshFromClobberingNewConnection()
    {
        string storeFile = Path.Combine(_tempRoot, "ag-conn.json");
        AntigravityConnectionStore store = new(storeFile);
        store.Update("127.0.0.1:10001", "old-token", "old-proj");

        TaskCompletionSource oldProbeEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource releaseOldProbe = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource modelRefreshEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource releaseModelRefresh = new(TaskCreationOptions.RunContinuationsAsynchronously);

        using HttpClient httpClient = new(new DelegatingStubHttpMessageHandler(async (req, ct) =>
        {
            if (req.RequestUri!.Port == 10001)
            {
                oldProbeEntered.TrySetResult();
                await releaseOldProbe.Task.WaitAsync(TimeSpan.FromSeconds(10), ct);
                return new HttpResponseMessage(HttpStatusCode.Unauthorized)
                {
                    Content = new StringContent("stale token")
                };
            }

            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"conversations":[]}""", Encoding.UTF8, "application/json")
            };
        }));

        AntigravityHarnessAdapter adapter = new(
            store,
            httpClient,
            modelDiscoverer: async ct =>
            {
                modelRefreshEntered.TrySetResult();
                await releaseModelRefresh.Task.WaitAsync(TimeSpan.FromSeconds(10), ct);
                return
                [
                    new AdapterModelOption
                    {
                        AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
                        ModelId = "stale-model-v1",
                        DisplayName = "Stale Model"
                    }
                ];
            });

        // 同时发起针对旧连接（10001）的探活与模型刷新
        Task<AntigravityProbeResult> staleProbeTask = adapter.ProbeConnectionAsync(clearOnFailure: true, CancellationToken.None);
        Task<IReadOnlyList<AdapterModelOption>> staleRefreshTask = adapter.RefreshModelsAsync(CancellationToken.None);

        await Task.WhenAll(oldProbeEntered.Task, modelRefreshEntered.Task).WaitAsync(TimeSpan.FromSeconds(10));

        // 并发写入新连接（10002）并带入新模型
        AntigravityProbeResult newConnect = await adapter.ConnectAndProbeAsync(
            "127.0.0.1:10002",
            "new-token",
            "new-proj",
            cancellationToken: CancellationToken.None);
        Assert.True(newConnect.Connected);
        store.Update(
            "127.0.0.1:10002",
            "new-token",
            "new-proj",
            syncedModels: [new AdapterModelOption { ModelId = "fresh-model-v2", DisplayName = "Fresh Model" }]);

        // 放行过期探活（返回 401）与过期模型刷新
        releaseOldProbe.TrySetResult();
        releaseModelRefresh.TrySetResult();
        AntigravityProbeResult staleProbeResult = await staleProbeTask.WaitAsync(TimeSpan.FromSeconds(10));
        _ = await staleRefreshTask.WaitAsync(TimeSpan.FromSeconds(10));

        Assert.False(staleProbeResult.Connected);

        // 新连接与新模型必须毫发无损
        AntigravityConnectionInfo finalSnapshot = store.GetSnapshot();
        Assert.True(finalSnapshot.IsConfigured);
        Assert.Equal("127.0.0.1:10002", finalSnapshot.LsAddress);
        Assert.Equal("new-token", finalSnapshot.CsrfToken);
        Assert.Equal("new-proj", finalSnapshot.ProjectId);
        Assert.Contains(store.GetSyncedModels(), m => m.ModelId == "fresh-model-v2");
        Assert.DoesNotContain(store.GetSyncedModels(), m => m.ModelId == "stale-model-v1");
    }

    // 行为: RemoteBridge 代次 CAS 防止过期探活覆写新注册，原子落盘无残留 .tmp，且注销期间在途探活不得复活已删适配器
    [Fact]
    public async Task RemoteBridge_GenerationCas_AtomicSave_AndUnregisterVsProbeNoResurrection()
    {
        string bridgesFile = Path.Combine(_tempRoot, "adapter-bridges.json");
        RemoteBridgeConnectionStore store = new(bridgesFile);

        TaskCompletionSource oldHealthEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource releaseOldHealth = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource deleteRaceEntered = new(TaskCreationOptions.RunContinuationsAsynchronously);
        TaskCompletionSource releaseDeleteRace = new(TaskCreationOptions.RunContinuationsAsynchronously);

        using HttpClient sharedClient = new(new DelegatingStubHttpMessageHandler(async (req, ct) =>
        {
            if (req.RequestUri!.Port == 20001)
            {
                oldHealthEntered.TrySetResult();
                await releaseOldHealth.Task.WaitAsync(TimeSpan.FromSeconds(10), ct);
                return new HttpResponseMessage(HttpStatusCode.InternalServerError)
                {
                    Content = new StringContent("old bridge dead")
                };
            }

            if (req.RequestUri.Port == 20003)
            {
                deleteRaceEntered.TrySetResult();
                await releaseDeleteRace.Task.WaitAsync(TimeSpan.FromSeconds(10), ct);
                return new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new StringContent("""{"ok":true,"models":["m-live"]}""", Encoding.UTF8, "application/json")
                };
            }

            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"ok":true,"models":["m-new"]}""", Encoding.UTF8, "application/json")
            };
        }));

        StubHttpClientFactory httpFactory = new(sharedClient);
        HarnessAdapterRegistry registry = new([]);
        AdapterManagementService management = new(registry, store);

        // 1) 注册旧地址（20001），发起探活并卡在网络中；期间用新地址（20002）热更新注册
        (RemoteBridgeHarnessAdapter bridge, _) = management.RegisterOrUpdateRemoteBridge(
            new RemoteBridgeRegistration
            {
                AdapterName = "dsh-race",
                DisplayName = "DSH Race",
                BaseUrl = "http://127.0.0.1:20001/bridge",
                Models = [new AdapterModelOption { ModelId = "m-old", DisplayName = "Old" }]
            },
            httpFactory);

        Task<HarnessProbeResult> staleProbe = management.ProbeAsync("dsh-race", CancellationToken.None);
        await oldHealthEntered.Task.WaitAsync(TimeSpan.FromSeconds(10));

        management.RegisterOrUpdateRemoteBridge(
            new RemoteBridgeRegistration
            {
                AdapterName = "dsh-race",
                DisplayName = "DSH Race v2",
                BaseUrl = "http://127.0.0.1:20002/bridge",
                Models = [new AdapterModelOption { ModelId = "m-v2", DisplayName = "V2" }]
            },
            httpFactory);

        releaseOldHealth.TrySetResult();
        HarnessProbeResult staleResult = await staleProbe.WaitAsync(TimeSpan.FromSeconds(10));
        Assert.False(staleResult.Connected);

        // 过期探活失败绝不能把新注册（20002）标为离线或篡改地址
        Assert.True(bridge.IsAvailable);
        Assert.Equal("http://127.0.0.1:20002/bridge", bridge.GetRegistrationSnapshot().BaseUrl);
        Assert.True(store.TryGet("dsh-race", out RemoteBridgeRegistration? persistedReg));
        Assert.Equal("http://127.0.0.1:20002/bridge", persistedReg!.BaseUrl);

        // 2) 在途 ProbeAsync 期间执行 UnregisterRemoteBridge（DELETE /register），探活返回 200 后严禁将已删适配器复活写回存储
        management.RegisterOrUpdateRemoteBridge(
            new RemoteBridgeRegistration
            {
                AdapterName = "dsh-delete-race",
                BaseUrl = "http://127.0.0.1:20003/bridge"
            },
            httpFactory);

        Task<HarnessProbeResult> probeDuringDelete = management.ProbeAsync("dsh-delete-race", CancellationToken.None);
        await deleteRaceEntered.Task.WaitAsync(TimeSpan.FromSeconds(10));

        Assert.True(management.UnregisterRemoteBridge("dsh-delete-race"));
        releaseDeleteRace.TrySetResult();
        HarnessProbeResult afterDeleteProbe = await probeDuringDelete.WaitAsync(TimeSpan.FromSeconds(10));
        Assert.True(afterDeleteProbe.Connected);

        Assert.False(registry.TryResolve("dsh-delete-race", out _));
        Assert.False(store.TryGet("dsh-delete-race", out _));

        // 3) 校验磁盘原子持久化无残留 .tmp 文件且重启加载一致
        Assert.Empty(Directory.GetFiles(_tempRoot, "*.tmp"));
        RemoteBridgeConnectionStore reloaded = new(bridgesFile);
        Assert.True(reloaded.TryGet("dsh-race", out RemoteBridgeRegistration? reloadedReg));
        Assert.Equal("http://127.0.0.1:20002/bridge", reloadedReg!.BaseUrl);
        Assert.False(reloaded.TryGet("dsh-delete-race", out _));
    }

    private static string CreateLargeJsonOutputScript(string dir, string baseName)
    {
        string jsonFile = Path.Combine(dir, $"{baseName}-payload.json");
        var items = Enumerable.Range(0, 120)
            .Select(i => new { id = $"item-{i}", title = $"Workspace #{i} " + new string('x', 400) })
            .ToArray();
        File.WriteAllText(jsonFile, JsonSerializer.Serialize(items), new UTF8Encoding(false));

        if (OperatingSystem.IsWindows())
        {
            string scriptPath = Path.Combine(dir, $"{baseName}.cmd");
            File.WriteAllText(scriptPath, $"@echo off\r\ntype \"{jsonFile}\"\r\nexit /b 0\r\n", Encoding.ASCII);
            return scriptPath;
        }

        string shPath = Path.Combine(dir, $"{baseName}.sh");
        File.WriteAllText(shPath, $"#!/bin/sh\ncat \"{jsonFile}\"\nexit 0\n", new UTF8Encoding(false));
        File.SetUnixFileMode(shPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
        return shPath;
    }

    private static string CreateSlowBlockingScript(string dir, string baseName)
    {
        if (OperatingSystem.IsWindows())
        {
            string scriptPath = Path.Combine(dir, $"{baseName}.cmd");
            File.WriteAllText(scriptPath, "@echo off\r\necho partial-before-timeout\r\nping -n 30 127.0.0.1 >nul\r\nexit /b 0\r\n", Encoding.ASCII);
            return scriptPath;
        }

        string shPath = Path.Combine(dir, $"{baseName}.sh");
        File.WriteAllText(shPath, "#!/bin/sh\necho partial-before-timeout\nsleep 30\nexit 0\n", new UTF8Encoding(false));
        File.SetUnixFileMode(shPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
        return shPath;
    }

    private static string CreateMultiTurnUsageCliScript(string dir, string baseName)
    {
        string turn1File = Path.Combine(dir, $"{baseName}-t1.jsonl");
        string turn2File = Path.Combine(dir, $"{baseName}-t2.jsonl");
        File.WriteAllText(
            turn1File,
            """
            {"type":"thread.started","thread_id":"thread_conc_77"}
            {"type":"turn.completed","usage":{"input_tokens":100,"output_tokens":20}}
            {"type":"result","result":"turn-one-done"}
            """,
            new UTF8Encoding(false));
        File.WriteAllText(
            turn2File,
            """
            {"type":"turn.completed","usage":{"input_tokens":200,"output_tokens":50}}
            {"type":"result","result":"turn-two-done"}
            """,
            new UTF8Encoding(false));

        if (OperatingSystem.IsWindows())
        {
            string scriptPath = Path.Combine(dir, $"{baseName}.cmd");
            File.WriteAllText(
                scriptPath,
                $"@echo off\r\nif \"%1\"==\"resume\" (\r\n  type \"{turn2File}\"\r\n) else (\r\n  type \"{turn1File}\"\r\n)\r\nexit /b 0\r\n",
                Encoding.ASCII);
            return scriptPath;
        }

        string shPath = Path.Combine(dir, $"{baseName}.sh");
        File.WriteAllText(
            shPath,
            $"#!/bin/sh\nif [ \"$1\" = \"resume\" ]; then\n  cat \"{turn2File}\"\nelse\n  cat \"{turn1File}\"\nfi\nexit 0\n",
            new UTF8Encoding(false));
        File.SetUnixFileMode(shPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
        return shPath;
    }

    private sealed class StubPaseoCliRunner(Func<IReadOnlyList<string>, CancellationToken, Task<PaseoCliResult>> handler) : IPaseoCliRunner
    {
        public bool IsCliInstalled => true;
        public string? ResolvedCliPath => "paseo";
        public bool SupportsDirectMultiLineArgs => true;

        public Task<PaseoCliResult> RunAsync(
            IReadOnlyList<string> arguments,
            string? workingDirectory,
            CancellationToken cancellationToken) =>
            handler(arguments, cancellationToken);
    }

    private sealed class StubHttpClientFactory(HttpClient client) : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => client;
    }

    private sealed class DelegatingStubHttpMessageHandler(
        Func<HttpRequestMessage, CancellationToken, Task<HttpResponseMessage>> handler) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            handler(request, cancellationToken);
    }
}
