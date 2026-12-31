using System.Net;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class SystemControlTests : IDisposable
{
    private readonly string _tempRoot;

    public SystemControlTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-system-control-{Guid.NewGuid():N}");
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

    // 行为: 系统生命周期状态文件支持写入、校验、token 匹配清除与过期自动失效
    [Fact]
    public async Task ServerLifecycleStateHelper_WriteReadClearAndExpire()
    {
        string userHome = Path.Combine(_tempRoot, "state-helper");
        Assert.False(ServerLifecycleStateHelper.TryReadActiveState(userHome, out _));

        ServerLifecycleStateHelper.WriteState(
            userHome,
            ServerLifecycleStateHelper.ACTION_RESTARTING,
            "tok-abc",
            TimeSpan.FromMinutes(1));

        Assert.True(ServerLifecycleStateHelper.TryReadActiveState(userHome, out ServerLifecycleStateInfo? info));
        Assert.NotNull(info);
        Assert.Equal(ServerLifecycleStateHelper.ACTION_RESTARTING, info!.Action);
        Assert.Equal("tok-abc", info.Token);

        // 错误 token 不允许清除
        Assert.False(ServerLifecycleStateHelper.ClearState(userHome, "wrong-token"));
        Assert.True(ServerLifecycleStateHelper.TryReadActiveState(userHome, out _));

        // 正确 token 清除成功
        Assert.True(ServerLifecycleStateHelper.ClearState(userHome, "tok-abc"));
        Assert.False(ServerLifecycleStateHelper.TryReadActiveState(userHome, out _));

        // 过期状态读取返回 false
        ServerLifecycleStateHelper.WriteState(
            userHome,
            ServerLifecycleStateHelper.ACTION_SHUTTING_DOWN,
            "tok-short",
            TimeSpan.FromMilliseconds(30));
        await TestAsyncWaitHelper.WaitUntilAsync(
            () => !ServerLifecycleStateHelper.TryReadActiveState(userHome, out _),
            failureMessage: "等待生命周期状态文件过期失效超时");
        Assert.False(ServerLifecycleStateHelper.TryReadActiveState(userHome, out _));
    }

    // 行为: ServerLifecycleService 支持重启、关闭、幂等保护与更新中冲突拦截
    [Fact]
    public async Task ServerLifecycleService_RestartShutdownAndUpdateConflictGuard()
    {
        string userHome = Path.Combine(_tempRoot, "service-guard");
        (UserBoardConfigStore store, BoardRepositoryManager manager, UpdateService updateService) = CreateCoreServices(userHome);
        ServerRuntimeMetadata meta = new("127.0.0.1", 18490, true, null, null, DateTimeOffset.UtcNow.AddMinutes(-5));

        int stopCount = 0;
        string? capturedRestartToken = null;
        ServerLifecycleService svc = new(
            meta,
            store,
            manager,
            updateService,
            new StubHostLifetime(),
            NullLogger<ServerLifecycleService>.Instance,
            stopApplicationAction: () => Interlocked.Increment(ref stopCount),
            launchRestartHelperAction: token => capturedRestartToken = token,
            enableHardExitFallback: false);

        // 1. 正常状态查询
        SystemStatusPayload status = svc.GetStatus();
        Assert.Equal(updateService.BootId, status.BootId);
        Assert.Equal(18490, status.Port);
        Assert.Equal("http://127.0.0.1:18490", status.ServerUrl);
        Assert.True(status.IsDaemon);
        Assert.False(status.IsUpdating);
        Assert.Null(status.PendingAction);

        // 2. 更新锁活跃时禁止重启和关闭
        UpdateLockHelper.WriteLock(userHome, "upd-lock-1", "1.0.0", TimeSpan.FromMinutes(2));
        Assert.True(svc.GetStatus().IsUpdating);
        Assert.Throws<InvalidOperationException>(() => svc.RequestRestart());
        Assert.Throws<InvalidOperationException>(() => svc.RequestShutdown());
        UpdateLockHelper.ReleaseLock(userHome, "upd-lock-1");

        // 3. 发起重启：写入 Restarting 状态、拉起辅助进程、异步触发停机，且重复请求幂等
        SystemControlResult restartRes = svc.RequestRestart();
        Assert.True(restartRes.Accepted);
        Assert.Equal("restart", restartRes.Action);
        Assert.False(string.IsNullOrWhiteSpace(capturedRestartToken));
        Assert.True(ServerLifecycleStateHelper.TryReadActiveState(userHome, out ServerLifecycleStateInfo? restartState));
        Assert.Equal(ServerLifecycleStateHelper.ACTION_RESTARTING, restartState!.Action);
        Assert.Equal(ServerLifecycleStateHelper.ACTION_RESTARTING, svc.GetStatus().PendingAction);

        // 幂等重入不抛错且不重复拉起
        string firstToken = capturedRestartToken!;
        SystemControlResult secondRestart = svc.RequestRestart();
        Assert.True(secondRestart.Accepted);
        Assert.Equal(firstToken, capturedRestartToken);

        // 重启中禁止同时发起关闭
        Assert.Throws<InvalidOperationException>(() => svc.RequestShutdown());

        await WaitUntilCountAsync(() => Volatile.Read(ref stopCount), expected: 1);
        Assert.Equal(1, Volatile.Read(ref stopCount));
    }

    // 行为: SystemApiEndpoints 暴露 /api/system/status、/api/system/restart 与 /api/system/stop 契约
    [Fact]
    public async Task SystemApiEndpoints_StatusAndStopContract()
    {
        string userHome = Path.Combine(_tempRoot, "http-system");
        (UserBoardConfigStore store, BoardRepositoryManager manager, UpdateService updateService) = CreateCoreServices(userHome);
        ServerRuntimeMetadata meta = new("127.0.0.1", 19555, false, null, null, DateTimeOffset.UtcNow);

        int stopCalled = 0;
        ServerLifecycleService lifecycleService = new(
            meta,
            store,
            manager,
            updateService,
            new StubHostLifetime(),
            NullLogger<ServerLifecycleService>.Instance,
            stopApplicationAction: () => Interlocked.Increment(ref stopCalled),
            launchRestartHelperAction: _ => { },
            enableHardExitFallback: false);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(options =>
        {
            options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddSingleton(lifecycleService);

        await using WebApplication app = builder.Build();
        app.MapSystemApi();
        await app.StartAsync();

        string address = app.Services.GetRequiredService<IServer>()
            .Features.Get<IServerAddressesFeature>()!
            .Addresses.First();

        using HttpClient client = new() { BaseAddress = new Uri(address) };

        // 1. GET /api/system/status
        using (HttpResponseMessage statusResp = await client.GetAsync("/api/system/status"))
        {
            Assert.Equal(HttpStatusCode.OK, statusResp.StatusCode);
            string body = await statusResp.Content.ReadAsStringAsync();
            using JsonDocument doc = JsonDocument.Parse(body);
            Assert.Equal(updateService.BootId, doc.RootElement.GetProperty("bootId").GetString());
            Assert.Equal(19555, doc.RootElement.GetProperty("port").GetInt32());
            Assert.Equal("ReleaseBundle", doc.RootElement.GetProperty("installMode").GetString());
        }

        // 2. 更新中 -> POST /api/system/stop 返回 409 Conflict
        UpdateLockHelper.WriteLock(userHome, "upd-lock-2", "1.2.0", TimeSpan.FromMinutes(2));
        using (HttpResponseMessage conflictResp = await client.PostAsync("/api/system/stop", content: null))
        {
            Assert.Equal(HttpStatusCode.Conflict, conflictResp.StatusCode);
        }
        UpdateLockHelper.ReleaseLock(userHome, "upd-lock-2");

        // 3. POST /api/system/stop -> 202 Accepted，写入 ShuttingDown 冷却态并触发停机
        using (HttpResponseMessage stopResp = await client.PostAsync("/api/system/stop", content: null))
        {
            Assert.Equal(HttpStatusCode.Accepted, stopResp.StatusCode);
            string body = await stopResp.Content.ReadAsStringAsync();
            using JsonDocument doc = JsonDocument.Parse(body);
            Assert.True(doc.RootElement.GetProperty("accepted").GetBoolean());
            Assert.Equal("shutdown", doc.RootElement.GetProperty("action").GetString());
        }

        Assert.True(ServerLifecycleStateHelper.TryReadActiveState(userHome, out ServerLifecycleStateInfo? shutdownState));
        Assert.Equal(ServerLifecycleStateHelper.ACTION_SHUTTING_DOWN, shutdownState!.Action);

        await WaitUntilCountAsync(() => Volatile.Read(ref stopCalled), expected: 1);
        Assert.Equal(1, Volatile.Read(ref stopCalled));
    }

    // 行为: board_manage_system 为 app-only 全局 MCP 工具，可在无仓库模式下查询与触发重启/关闭
    [Fact]
    public async Task MultiRepoMcpDispatcher_BoardManageSystem_IsAppOnlyAndRoutesActions()
    {
        IReadOnlyList<string> modelVisibleNames = McpToolCatalog.GetModelVisibleToolNames();
        Assert.DoesNotContain("board_manage_system", modelVisibleNames);

        string userHome = Path.Combine(_tempRoot, "mcp-system");
        (UserBoardConfigStore store, BoardRepositoryManager manager, UpdateService updateService) = CreateCoreServices(userHome);
        ServerRuntimeMetadata meta = new("127.0.0.1", 18490, true, null, null, DateTimeOffset.UtcNow);

        int stopCalled = 0;
        int restartLaunched = 0;
        ServerLifecycleService lifecycleService = new(
            meta,
            store,
            manager,
            updateService,
            new StubHostLifetime(),
            NullLogger<ServerLifecycleService>.Instance,
            stopApplicationAction: () => Interlocked.Increment(ref stopCalled),
            launchRestartHelperAction: _ => Interlocked.Increment(ref restartLaunched),
            enableHardExitFallback: false);

        MultiRepoMcpDispatcher dispatcher = new(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            updateService,
            lifecycleService);

        string statusReq = """{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"board_manage_system","arguments":{"action":"status"}}}""";
        string? statusResp = await dispatcher.HandleJsonRpcAsync(statusReq, CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(statusResp));
        using (JsonDocument doc = JsonDocument.Parse(statusResp!))
        {
            JsonElement structured = doc.RootElement.GetProperty("result").GetProperty("structuredContent");
            Assert.Equal(updateService.BootId, structured.GetProperty("bootId").GetString());
            Assert.Equal(18490, structured.GetProperty("port").GetInt32());
        }

        string restartReq = """{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"board_manage_system","arguments":{"action":"restart"}}}""";
        string? restartResp = await dispatcher.HandleJsonRpcAsync(restartReq, CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(restartResp));
        using (JsonDocument doc = JsonDocument.Parse(restartResp!))
        {
            JsonElement structured = doc.RootElement.GetProperty("result").GetProperty("structuredContent");
            Assert.True(structured.GetProperty("accepted").GetBoolean());
            Assert.Equal("restart", structured.GetProperty("action").GetString());
        }

        Assert.Equal(1, Volatile.Read(ref restartLaunched));
        await WaitUntilCountAsync(() => Volatile.Read(ref stopCalled), expected: 1);
        Assert.Equal(1, Volatile.Read(ref stopCalled));
    }

    private static Task WaitUntilCountAsync(Func<int> getter, int expected, int timeoutMs = 15_000)
        => TestAsyncWaitHelper.WaitUntilAsync(
            () => getter() >= expected,
            timeout: TimeSpan.FromMilliseconds(Math.Max(timeoutMs, 15_000)),
            failureMessage: $"等待计数达到 {expected} 超时",
            diagnosticsProvider: () => $"current={getter()}");

    private (UserBoardConfigStore Store, BoardRepositoryManager Manager, UpdateService UpdateService) CreateCoreServices(string userHome)
    {
        UserBoardConfigStore store = new(userHome);
        BoardLogStore logStore = new(
            store.ResolveGlobalLogsRootPath(),
            store.ResolveGlobalTestLogsRootPath(),
            7,
            10);
        BoardChangeNotifier notifier = new();
        ProcessRunner processRunner = new();
        BoardRepositoryManager manager = new(
            store,
            notifier,
            new HarnessAdapterRegistry([]),
            processRunner,
            logStore,
            NullLoggerFactory.Instance);
        UpdateService updateService = new(
            store,
            manager,
            new StubHttpClientFactory(),
            processRunner,
            notifier,
            NullLogger<UpdateService>.Instance,
            new ServerHostInvocation(
                FileName: Path.Combine(userHome, "AgentBoard.Server.exe"),
                PrefixArguments: [],
                InstallMode: Enum_UpdateInstallMode.ReleaseBundle,
                InstallRootDirectory: userHome,
                StableExecutablePath: null));
        return (store, manager, updateService);
    }

    private sealed class StubHostLifetime : IHostApplicationLifetime
    {
        private readonly CancellationTokenSource _stopping = new();
        public CancellationToken ApplicationStarted => CancellationToken.None;
        public CancellationToken ApplicationStopping => _stopping.Token;
        public CancellationToken ApplicationStopped => CancellationToken.None;
        public void StopApplication() => _stopping.Cancel();
    }

    private sealed class StubHttpClientFactory : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new();
    }
}
