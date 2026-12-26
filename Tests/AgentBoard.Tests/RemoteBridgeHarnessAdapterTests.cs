using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Tests;

public sealed class RemoteBridgeHarnessAdapterTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _storePath;

    public RemoteBridgeHarnessAdapterTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardRemoteBridgeTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _storePath = Path.Combine(_tempDir, AdapterConsts.REMOTE_BRIDGE_STORE_FILE_NAME);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempDir))
        {
            Directory.Delete(_tempDir, recursive: true);
        }
    }

    // 行为: AgentBoard/远程桥接URL回环校验与UserInfo绕过拦截
    [Theory]
    [InlineData("http://127.0.0.1:4321/", true, "http://127.0.0.1:4321")]
    [InlineData("http://localhost:8080/bridge/", true, "http://localhost:8080/bridge")]
    [InlineData("http://[::1]:9000", true, "http://[::1]:9000")]
    [InlineData("http://example.com:8080", false, "")]
    [InlineData("http://127.0.0.1@evil.com:8080", false, "")]
    [InlineData("file:///C:/Windows/win.ini", false, "")]
    [InlineData("not-a-url", false, "")]
    public void RemoteBridgeUrlValidator_ValidatesLoopbackAndRejectsBypass(string rawUrl, bool expectedValid, string expectedNormalized)
    {
        bool ok = RemoteBridgeUrlValidator.TryNormalizeAndValidate(rawUrl, out string normalized, out _);
        Assert.Equal(expectedValid, ok);
        if (expectedValid)
        {
            Assert.Equal(expectedNormalized, normalized);
        }
    }

    // 行为: AgentBoard/注册表内置适配器保护与动态命名校验
    [Fact]
    public void HarnessAdapterRegistry_ProtectsBuiltIns_AndValidatesDynamicNames()
    {
        StubAdapter builtIn = new(AdapterConsts.ADAPTER_ANTIGRAVITY);
        HarnessAdapterRegistry registry = new([builtIn]);

        Assert.True(registry.IsBuiltIn(AdapterConsts.ADAPTER_ANTIGRAVITY));
        Assert.Throws<InvalidOperationException>(() => registry.RegisterOrUpdateDynamic(new StubAdapter(AdapterConsts.ADAPTER_ANTIGRAVITY)));
        Assert.Throws<InvalidOperationException>(() => registry.RemoveDynamic(AdapterConsts.ADAPTER_ANTIGRAVITY));
        Assert.Throws<ArgumentException>(() => registry.RegisterOrUpdateDynamic(new StubAdapter("Bad_Name!")));

        StubAdapter dynamicAdapter = new("deepseek-harness");
        registry.RegisterOrUpdateDynamic(dynamicAdapter);
        Assert.False(registry.IsBuiltIn("deepseek-harness"));
        Assert.True(registry.TryResolve("deepseek-harness", out IHarnessAdapter? resolved));
        Assert.Same(dynamicAdapter, resolved);
        Assert.True(registry.RemoveDynamic("deepseek-harness"));
        Assert.False(registry.TryResolve("deepseek-harness", out _));
    }

    // 行为: AgentBoard/远程桥接持久化恢复初始不可用且探活降级不删盘
    [Fact]
    public async Task RemoteBridge_RestoresUnavailableUntilProbeSucceeds_AndDegradesWithoutDeletingStore()
    {
        RemoteBridgeConnectionStore writer = new(_storePath);
        writer.Upsert(new RemoteBridgeRegistration
        {
            AdapterName = "deepseek-harness",
            DisplayName = "DeepSeek Harness",
            BaseUrl = "http://127.0.0.1:4321",
            Models = [new AdapterModelOption { AdapterName = "deepseek-harness", ModelId = "ds-v1", DisplayName = "DS V1" }]
        });

        RemoteBridgeConnectionStore reader = new(_storePath);
        Assert.True(reader.TryGet("deepseek-harness", out RemoteBridgeRegistration? loaded));
        Assert.NotNull(loaded);

        bool healthOnline = true;
        int httpCallCount = 0;
        StubHttpClientFactory factory = new(req =>
        {
            httpCallCount++;
            if (!healthOnline)
            {
                return new HttpResponseMessage(HttpStatusCode.ServiceUnavailable);
            }

            return JsonResponse(HttpStatusCode.OK, """
                {
                  "statusSummary": "DeepSeek Harness 在线",
                  "models": [
                    { "modelId": "deepseek-reasoner", "displayName": "DeepSeek Reasoner" },
                    { "modelId": "deepseek-chat", "displayName": "DeepSeek Chat" }
                  ]
                }
                """);
        });

        RemoteBridgeHarnessAdapter adapter = new(loaded!, factory, initiallyAvailable: false);
        Assert.False(adapter.IsAvailable);
        Assert.Single(adapter.GetBuiltInModels());
        Assert.Equal(0, httpCallCount);

        HarnessProbeResult okProbe = await adapter.ProbeAsync(clearOnFailure: true, CancellationToken.None);
        Assert.True(okProbe.Connected);
        Assert.True(adapter.IsAvailable);
        Assert.Equal(2, okProbe.SyncedModelCount);
        Assert.Equal(2, adapter.GetBuiltInModels().Count);

        healthOnline = false;
        HarnessProbeResult failProbe = await adapter.ProbeAsync(clearOnFailure: true, CancellationToken.None);
        Assert.False(failProbe.Connected);
        Assert.False(adapter.IsAvailable);
        Assert.True(File.Exists(_storePath));
        Assert.True(new RemoteBridgeConnectionStore(_storePath).TryGet("deepseek-harness", out _));
    }

    // 行为: AgentBoard/远程桥接会话全链路与状态映射
    [Fact]
    public async Task RemoteBridge_FullSessionLifecycle_AndStatusMapping()
    {
        string currentState = "Running";
        bool return404 = false;
        List<string> hitPaths = [];

        StubHttpClientFactory factory = new(req =>
        {
            string pathAndQuery = req.RequestUri!.PathAndQuery;
            hitPaths.Add($"{req.Method.Method} {pathAndQuery}");

            if (req.Method == HttpMethod.Post && pathAndQuery == "/sessions")
            {
                return JsonResponse(HttpStatusCode.OK, """
                    { "sessionId": "dsh-sess-1", "sessionTitle": "[#7][Dev] 测试", "openHint": "dsh://session/dsh-sess-1" }
                    """);
            }

            if (req.Method == HttpMethod.Get && pathAndQuery == "/sessions/dsh-sess-1")
            {
                if (return404)
                {
                    return new HttpResponseMessage(HttpStatusCode.NotFound);
                }

                return JsonResponse(HttpStatusCode.OK, $$"""{ "status": "{{currentState}}", "title": "[#7][Dev] 测试" }""");
            }

            if (req.Method == HttpMethod.Get && pathAndQuery == "/sessions?taskId=7")
            {
                return JsonResponse(HttpStatusCode.OK, """{ "sessionIds": ["dsh-sess-1", "dsh-sess-2"] }""");
            }

            if (req.Method == HttpMethod.Get && pathAndQuery == "/health")
            {
                return JsonResponse(HttpStatusCode.OK, """{ "models": [{ "id": "m-refreshed", "name": "Refreshed" }] }""");
            }

            return JsonResponse(HttpStatusCode.OK, """{ "ok": true }""");
        });

        RemoteBridgeHarnessAdapter adapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "deepseek-harness",
                DisplayName = "DeepSeek Harness",
                BaseUrl = "http://127.0.0.1:4321"
            },
            factory,
            initiallyAvailable: true);

        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 7, Title = "测试", Model = "deepseek-reasoner" },
            SessionTitle = "[#7][Dev] 测试",
            Prompt = "do work",
            ExecutionMode = Enum_ExecutionMode.AutoImplement
        }, CancellationToken.None);
        Assert.Equal("dsh-sess-1", launched.SessionId);
        Assert.Equal("dsh://session/dsh-sess-1", launched.OpenHint);

        Assert.Equal(Enum_SessionRunState.Running, (await adapter.GetSessionStatusAsync("dsh-sess-1", CancellationToken.None)).RunState);

        currentState = "Completed";
        Assert.Equal(Enum_SessionRunState.Exited, (await adapter.GetSessionStatusAsync("dsh-sess-1", CancellationToken.None)).RunState);

        currentState = "Failed";
        Assert.Equal(Enum_SessionRunState.Exited, (await adapter.GetSessionStatusAsync("dsh-sess-1", CancellationToken.None)).RunState);

        return404 = true;
        Assert.Equal(Enum_SessionRunState.NotFound, (await adapter.GetSessionStatusAsync("dsh-sess-1", CancellationToken.None)).RunState);

        Assert.True(await adapter.CancelSessionAsync("dsh-sess-1", CancellationToken.None));
        Assert.True(await adapter.ArchiveSessionAsync("dsh-sess-1", true, CancellationToken.None));
        Assert.True(await adapter.MarkSessionMergedAsync("dsh-sess-1", 7, "[#7][Dev] 测试", "abc1234", CancellationToken.None));

        IReadOnlyList<string> sessionIds = await adapter.ListTaskSessionIdsAsync(7, CancellationToken.None);
        Assert.Equal(["dsh-sess-1", "dsh-sess-2"], sessionIds);

        IReadOnlyList<AdapterModelOption> refreshed = await adapter.RefreshModelsAsync(CancellationToken.None);
        Assert.Single(refreshed);
        Assert.Equal("m-refreshed", refreshed[0].ModelId);
    }

    // 行为: AgentBoard/远程桥接插件版本与指纹随注册及探活透传展示
    [Fact]
    public async Task RemoteBridge_TracksPluginVersionAndCodeHash_FromRegistrationAndHealth()
    {
        StubHttpClientFactory factory = new(_ => JsonResponse(HttpStatusCode.OK, """
            {
              "ok": true,
              "pluginVersion": "0.1.2",
              "pluginCodeHash": "deadbeef",
              "pluginLoadedAt": "2026-12-10T08:30:00.000Z",
              "models": []
            }
            """));

        RemoteBridgeHarnessAdapter adapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "deepseek-harness",
                DisplayName = "DeepSeek Harness",
                BaseUrl = "http://127.0.0.1:4321",
                PluginVersion = "0.1.1",
                PluginCodeHash = "12345678",
                PluginLoadedAt = "2026-12-10T08:00:00.000Z"
            },
            factory,
            initiallyAvailable: true);

        Assert.Contains("v0.1.1", adapter.StatusSummary);
        Assert.Contains("#12345678", adapter.StatusSummary);

        HarnessProbeResult probe = await adapter.ProbeAsync(clearOnFailure: true, CancellationToken.None);
        Assert.True(probe.Connected);
        Assert.NotNull(probe.Details);
        Assert.Contains("v0.1.2", probe.StatusSummary);
        Assert.Contains("#deadbeef", probe.StatusSummary);
        Assert.Equal("0.1.2", probe.Details["pluginVersion"]);
        Assert.Equal("deadbeef", probe.Details["pluginCodeHash"]);
        Assert.Equal("2026-12-10T08:30:00.000Z", probe.Details["pluginLoadedAt"]);
    }

    // 行为: AgentBoard/RemoteBridgeConnectionStore 兼容旧版无 tierModels 磁盘文件且重启完整恢复 TierModels，损坏磁盘记录警告日志
    [Fact]
    public void RemoteBridgeConnectionStore_RestoresTierModels_AndRemainsCompatibleWithLegacyJsonWithoutTierModels()
    {
        // 1) 旧版无 tierModels 字段的 JSON 零报错加载，缺省为空字典
        string legacyJson = """
            [
              {
                "adapterName": "legacy-dsh",
                "displayName": "Legacy DSH",
                "baseUrl": "http://127.0.0.1:4321",
                "models": [
                  { "adapterName": "legacy-dsh", "modelId": "deepseek/deepseek-chat", "displayName": "Chat" }
                ]
              }
            ]
            """;
        File.WriteAllText(_storePath, legacyJson, Encoding.UTF8);

        RecordingLogger storeLogger = new();
        RemoteBridgeConnectionStore legacyReader = new(_storePath, storeLogger);
        Assert.True(legacyReader.TryGet("legacy-dsh", out RemoteBridgeRegistration? legacyLoaded));
        Assert.NotNull(legacyLoaded);
        Assert.NotNull(legacyLoaded!.TierModels);
        Assert.Empty(legacyLoaded.TierModels);
        Assert.Empty(storeLogger.Entries);

        // 2) 新版含 TierModels 持久化并跨重启恢复，adapter 自动命中档位回退
        legacyReader.Upsert(new RemoteBridgeRegistration
        {
            AdapterName = "deepseek-harness",
            DisplayName = "DeepSeek Harness",
            BaseUrl = "http://127.0.0.1:4322",
            TierModels = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["pro"] = "deepseek/deepseek-reasoner",
                ["flash"] = "deepseek/deepseek-chat",
                ["flash_lite"] = "deepseek/deepseek-lite"
            }
        });

        RemoteBridgeConnectionStore reloaded = new(_storePath, storeLogger);
        Assert.True(reloaded.TryGet("deepseek-harness", out RemoteBridgeRegistration? restored));
        Assert.NotNull(restored);
        Assert.NotNull(restored!.TierModels);
        Assert.Equal("deepseek/deepseek-reasoner", restored.TierModels["pro"]);
        Assert.Equal("deepseek/deepseek-chat", restored.TierModels["flash"]);
        Assert.Equal("deepseek/deepseek-lite", restored.TierModels["lite"]);

        RemoteBridgeHarnessAdapter restoredAdapter = new(
            restored,
            new StubHttpClientFactory(_ => JsonResponse(HttpStatusCode.OK, "{}")),
            initiallyAvailable: false);
        Assert.Equal("deepseek/deepseek-reasoner", restoredAdapter.ResolveUnconfiguredTierFallback("pro", "fallback"));
        Assert.Equal("deepseek/deepseek-lite", restoredAdapter.ResolveUnconfiguredTierFallback("lite", "fallback"));

        // 3) 损坏 JSON 读盘失败时安全降级为空表并记录 Warning 日志
        string corruptPath = Path.Combine(_tempDir, "corrupt-bridges.json");
        File.WriteAllText(corruptPath, "{ invalid json !!!", Encoding.UTF8);
        RecordingLogger corruptLogger = new();
        RemoteBridgeConnectionStore corruptStore = new(corruptPath, corruptLogger);
        Assert.Empty(corruptStore.GetAll());
        Assert.Contains(corruptLogger.Entries, e => e.Level == LogLevel.Warning);
    }

    // 行为: AgentBoard/liveSteering 语义隔离：SendLiveSteeringPromptAsync 仅在 RemoteBridge 透传 liveSteering=true，普通 SendPromptToSessionAsync 不透传且默认接口转发兼容其余 Harness
    [Fact]
    public async Task RemoteBridge_SendLiveSteeringPromptAsync_IsolatesLiveSteeringFlag_AndDefaultInterfaceForwards()
    {
        List<string> capturedBodies = [];
        StubHttpClientFactory factory = new(req =>
        {
            string body = req.Content is null ? string.Empty : req.Content.ReadAsStringAsync().GetAwaiter().GetResult();
            capturedBodies.Add(body);
            return JsonResponse(HttpStatusCode.OK, """{"accepted":true,"delivered":true}""");
        });

        RecordingLogger logger = new();
        RemoteBridgeHarnessAdapter adapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "deepseek-harness",
                DisplayName = "DeepSeek Harness",
                BaseUrl = "http://127.0.0.1:4321"
            },
            factory,
            initiallyAvailable: true,
            logger: logger);

        // 1) 普通追发：绝不透传 liveSteering
        Assert.True(await adapter.SendPromptToSessionAsync("s-1", "普通追发", CancellationToken.None));
        // 2) 即时纠偏：显式透传 liveSteering: true
        Assert.True(await adapter.SendLiveSteeringPromptAsync("s-1", "即时纠偏", CancellationToken.None));

        Assert.Equal(2, capturedBodies.Count);
        using (JsonDocument normalDoc = JsonDocument.Parse(capturedBodies[0]))
        {
            Assert.Equal("普通追发", normalDoc.RootElement.GetProperty("prompt").GetString());
            Assert.False(normalDoc.RootElement.TryGetProperty("liveSteering", out _));
        }

        using (JsonDocument steeringDoc = JsonDocument.Parse(capturedBodies[1]))
        {
            Assert.Equal("即时纠偏", steeringDoc.RootElement.GetProperty("prompt").GetString());
            Assert.True(steeringDoc.RootElement.GetProperty("liveSteering").GetBoolean());
        }

        // 3) 非 RemoteBridge 适配器通过 IHarnessAdapter 默认实现自动转发 SendPromptToSessionAsync
        StubAdapter defaultForwardAdapter = new("antigravity-stub");
        IHarnessAdapter asInterface = defaultForwardAdapter;
        Assert.True(await asInterface.SendLiveSteeringPromptAsync("s-default", "hello-default", CancellationToken.None));
        Assert.Equal(("s-default", "hello-default"), defaultForwardAdapter.LastSentPrompt);
    }

    // 行为: AgentBoard/RemoteBridgeHarnessAdapter 记录关键失败日志，且 GetSessionUsageAsync 严禁吞掉调用方 OperationCanceledException
    [Fact]
    public async Task RemoteBridge_LogsKeyFailures_AndDoesNotSwallowCallerCancellationInGetSessionUsageAsync()
    {
        RecordingLogger logger = new();
        StubHttpClientFactory failingFactory = new(req =>
        {
            if (req.RequestUri!.PathAndQuery.EndsWith("/messages", StringComparison.Ordinal))
            {
                return new HttpResponseMessage(HttpStatusCode.Conflict);
            }

            return new HttpResponseMessage(HttpStatusCode.ServiceUnavailable);
        });

        RemoteBridgeHarnessAdapter adapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "deepseek-harness",
                DisplayName = "DeepSeek Harness",
                BaseUrl = "http://127.0.0.1:4321"
            },
            failingFactory,
            initiallyAvailable: true,
            logger: logger);

        Assert.False(await adapter.SendLiveSteeringPromptAsync("s-1", "steer", CancellationToken.None));
        Assert.Contains(logger.Entries, e => e.Level == LogLevel.Warning && e.Message.Contains("liveSteering=True", StringComparison.Ordinal));

        using CancellationTokenSource cts = new();
        cts.Cancel();
        RemoteBridgeHarnessAdapter cancelAdapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "deepseek-harness",
                DisplayName = "DeepSeek Harness",
                BaseUrl = "http://127.0.0.1:4321"
            },
            new CancellingHttpClientFactory(),
            initiallyAvailable: true,
            logger: logger);

        await Assert.ThrowsAnyAsync<OperationCanceledException>(() =>
            cancelAdapter.GetSessionUsageAsync("s-cancel", cts.Token));
    }

    // 行为: AgentBoard/RemoteBridgeHarnessAdapter 严禁在 C# 侧预加只读前缀（防与 DSH 双重横幅），并通过 HarnessEnvironmentHelper 解析 serverUrl
    [Fact]
    public async Task RemoteBridge_LaunchReadOnly_DoesNotPrependBannerInCSharp_AndResolvesServerUrl()
    {
        List<string> capturedBodies = [];
        StubHttpClientFactory factory = new(req =>
        {
            capturedBodies.Add(req.Content!.ReadAsStringAsync().GetAwaiter().GetResult());
            return JsonResponse(HttpStatusCode.OK, """{"sessionId":"dsh-ro-1"}""");
        });

        RemoteBridgeHarnessAdapter adapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "deepseek-harness",
                DisplayName = "DeepSeek Harness",
                BaseUrl = "http://127.0.0.1:4321"
            },
            factory,
            initiallyAvailable: true);

        await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 89, Title = "只读审查" },
            SessionTitle = "[#89][Review]",
            Prompt = "原始审查提示词",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.StrictNoNetwork,
            ServerUrl = "http://127.0.0.1:48000/"
        }, CancellationToken.None);

        await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 90, Title = "交互规划" },
            SessionTitle = "[#90][Plan]",
            Prompt = "原始规划提示词",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
            ServerUrl = "http://127.0.0.1:48001/"
        }, CancellationToken.None);

        Assert.Equal(2, capturedBodies.Count);

        using (JsonDocument strictDoc = JsonDocument.Parse(capturedBodies[0]))
        {
            Assert.Equal("原始审查提示词", strictDoc.RootElement.GetProperty("prompt").GetString());
            Assert.True(strictDoc.RootElement.GetProperty("readOnlyMode").GetBoolean());
            Assert.Equal("StrictNoNetwork", strictDoc.RootElement.GetProperty("readOnlyModeKind").GetString());
            Assert.Equal("http://127.0.0.1:48000", strictDoc.RootElement.GetProperty("serverUrl").GetString());
        }

        using (JsonDocument interactiveDoc = JsonDocument.Parse(capturedBodies[1]))
        {
            Assert.Equal("原始规划提示词", interactiveDoc.RootElement.GetProperty("prompt").GetString());
            Assert.True(interactiveDoc.RootElement.GetProperty("readOnlyMode").GetBoolean());
            Assert.Equal("InteractiveCli", interactiveDoc.RootElement.GetProperty("readOnlyModeKind").GetString());
            Assert.Equal("http://127.0.0.1:48001", interactiveDoc.RootElement.GetProperty("serverUrl").GetString());
        }
    }

    private static HttpResponseMessage JsonResponse(HttpStatusCode statusCode, string json)
    {
        return new HttpResponseMessage(statusCode)
        {
            Content = new StringContent(json, Encoding.UTF8, "application/json")
        };
    }

    private sealed class StubHttpClientFactory : IHttpClientFactory
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responder;

        public StubHttpClientFactory(Func<HttpRequestMessage, HttpResponseMessage> responder)
        {
            _responder = responder;
        }

        public HttpClient CreateClient(string name)
        {
            return new HttpClient(new StubHandler(_responder));
        }
    }

    private sealed class StubHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responder;

        public StubHandler(Func<HttpRequestMessage, HttpResponseMessage> responder)
        {
            _responder = responder;
        }

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            return Task.FromResult(_responder(request));
        }
    }

    private sealed class CancellingHttpClientFactory : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new(new CancellingHandler());
    }

    private sealed class CancellingHandler : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            cancellationToken.ThrowIfCancellationRequested();
            return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK));
        }
    }

    private sealed class RecordingLogger : ILogger
    {
        public List<(LogLevel Level, string Message)> Entries { get; } = [];
        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;
        public bool IsEnabled(LogLevel logLevel) => true;

        public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, Exception? exception, Func<TState, Exception?, string> formatter)
        {
            Entries.Add((logLevel, formatter(state, exception)));
        }
    }

    private sealed class StubAdapter : IHarnessAdapter
    {
        public StubAdapter(string name) => Name = name;
        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "OK";
        public (string SessionId, string Prompt)? LastSentPrompt { get; private set; }
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            throw new NotSupportedException();
        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            LastSentPrompt = (sessionId, prompt);
            return Task.FromResult(true);
        }
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            throw new NotSupportedException();
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
