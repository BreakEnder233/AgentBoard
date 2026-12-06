using System.Net;
using System.Text;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Models;

namespace AgentBoard.Tests;

public sealed class AntigravityConnectionStoreAndProbeTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _persistencePath;

    public AntigravityConnectionStoreAndProbeTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardAgProbeTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _persistencePath = Path.Combine(_tempDir, "antigravity-connection.json");
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempDir))
        {
            Directory.Delete(_tempDir, recursive: true);
        }
    }

    // 行为: AgentBoard/Antigravity连接持久化与重连探活
    [Fact]
    public void Update_PersistsConnectionToDisk_AndNewStoreRecoversWhenEnvMissing()
    {
        AntigravityConnectionStore writerStore = new(_persistencePath);
        writerStore.Update("http://localhost:19999/", "secret-token", "proj-123");

        Assert.True(File.Exists(_persistencePath));
        string savedJson = File.ReadAllText(_persistencePath);
        Assert.Contains("localhost:19999", savedJson);
        Assert.Contains("secret-token", savedJson);
        Assert.Contains("proj-123", savedJson);

        AntigravityConnectionStore readerStore = new(_persistencePath);
        AntigravityConnectionInfo snapshot = readerStore.GetSnapshot();
        Assert.True(snapshot.IsConfigured);
        Assert.False(string.IsNullOrWhiteSpace(snapshot.LsAddress));
        Assert.False(string.IsNullOrWhiteSpace(snapshot.CsrfToken));
    }

    // 行为: AgentBoard/Antigravity探活成功与失效清理
    [Fact]
    public async Task ProbeConnectionAsync_ClearsInvalidConnection_AndKeepsValidConnection()
    {
        AntigravityConnectionStore store = new(_persistencePath);
        store.Update("localhost:18888", "valid-token", "proj-ok");

        StubHandler handler = new(_ => new HttpResponseMessage(HttpStatusCode.OK)
        {
            Content = new StringContent("{\"conversations\":[]}", Encoding.UTF8, "application/json")
        });
        using HttpClient okClient = new(handler);
        AntigravityHarnessAdapter okAdapter = new(store, okClient);

        AntigravityProbeResult okResult = await okAdapter.ProbeConnectionAsync();
        Assert.True(okResult.Connected);
        Assert.Equal("localhost:18888", okResult.LsAddress);
        Assert.True(okAdapter.IsAvailable);

        StubHandler failHandler = new(_ => new HttpResponseMessage(HttpStatusCode.Unauthorized)
        {
            Content = new StringContent("invalid csrf", Encoding.UTF8, "text/plain")
        });
        using HttpClient failClient = new(failHandler);
        AntigravityHarnessAdapter failAdapter = new(store, failClient);

        AntigravityProbeResult failResult = await failAdapter.ProbeConnectionAsync(clearOnFailure: true);
        Assert.False(failResult.Connected);
        Assert.False(failAdapter.IsAvailable);
        Assert.False(File.Exists(_persistencePath));
    }

    // 行为: AgentBoard/Antigravity手动连接先探活后保存
    [Fact]
    public async Task ConnectAndProbeAsync_SavesOnlyWhenProbeSucceeds()
    {
        AntigravityConnectionStore store = new(_persistencePath);
        store.Update("localhost:17777", "old-token", "proj-old");

        StubHandler failHandler = new(_ => new HttpResponseMessage(HttpStatusCode.Forbidden));
        using HttpClient failClient = new(failHandler);
        AntigravityHarnessAdapter failAdapter = new(store, failClient);

        AntigravityProbeResult failResult = await failAdapter.ConnectAndProbeAsync("localhost:16666", "bad-token", "proj-new");
        Assert.False(failResult.Connected);
        Assert.Equal("localhost:17777", store.GetSnapshot().LsAddress);

        StubHandler okHandler = new(_ => new HttpResponseMessage(HttpStatusCode.OK)
        {
            Content = new StringContent("{}", Encoding.UTF8, "application/json")
        });
        using HttpClient okClient = new(okHandler);
        AntigravityHarnessAdapter okAdapter = new(store, okClient);

        AntigravityProbeResult okResult = await okAdapter.ConnectAndProbeAsync("localhost:16666", "new-token", "proj-new");
        Assert.True(okResult.Connected);
        Assert.Equal("localhost:16666", store.GetSnapshot().LsAddress);
        Assert.Equal("new-token", store.GetSnapshot().CsrfToken);
        Assert.Equal("proj-new", store.GetSnapshot().ProjectId);
    }

    private sealed class StubHandler(Func<HttpRequestMessage, HttpResponseMessage> responder) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            return Task.FromResult(responder(request));
        }
    }
}
