using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests.TestHelpers;

/// <summary>
/// 统一内存进程内 Kestrel HTTP 测试宿主构建器：
/// 内置 <see cref="SocketsHttpHandler.UseProxy"/> = <see langword="false"/> 避免本机代理劫持回环请求，
/// 统一装配 <see cref="BoardRepositoryManager"/>、<see cref="HarnessAdapterRegistry"/>、<see cref="AdapterManagementService"/>
/// 与标准 JSON 枚举转换器，并自动托管临时目录及异步释放。
/// </summary>
internal sealed class BoardTestHostBuilder
{
    private readonly List<IHarnessAdapter> _adapters = [];
    private readonly List<Action<IServiceCollection>> _serviceConfigurators = [];
    private readonly List<Action<WebApplication>> _endpointMappers = [];
    private string? _userHome;
    private IProcessRunner? _processRunner;
    private bool _mapDefaultCoreEndpoints = true;

    public BoardTestHostBuilder WithUserHome(string userHome)
    {
        _userHome = userHome;
        return this;
    }

    public BoardTestHostBuilder WithAdapter(IHarnessAdapter adapter)
    {
        ArgumentNullException.ThrowIfNull(adapter);
        _adapters.Add(adapter);
        return this;
    }

    public BoardTestHostBuilder WithAdapters(params IHarnessAdapter[] adapters)
    {
        foreach (IHarnessAdapter adapter in adapters)
        {
            WithAdapter(adapter);
        }

        return this;
    }

    public BoardTestHostBuilder WithProcessRunner(IProcessRunner processRunner)
    {
        _processRunner = processRunner;
        return this;
    }

    public BoardTestHostBuilder ConfigureServices(Action<IServiceCollection> configure)
    {
        _serviceConfigurators.Add(configure);
        return this;
    }

    public BoardTestHostBuilder MapEndpoints(Action<WebApplication> mapper, bool includeDefaultCoreEndpoints = true)
    {
        _mapDefaultCoreEndpoints = includeDefaultCoreEndpoints;
        _endpointMappers.Add(mapper);
        return this;
    }

    public async Task<BoardTestHost> BuildAndStartAsync(CancellationToken cancellationToken = default)
    {
        TempDirectoryScope? ownedScope = null;
        string userHome;
        if (string.IsNullOrWhiteSpace(_userHome))
        {
            ownedScope = new TempDirectoryScope("ab-http-host");
            userHome = ownedScope.CreateSubDirectory("user-home");
        }
        else
        {
            userHome = _userHome;
            Directory.CreateDirectory(userHome);
        }

        List<IHarnessAdapter> effectiveAdapters = _adapters.Count > 0
            ? [.. _adapters]
            : [new ConfigurableStubHarnessAdapter(AdapterConsts.ADAPTER_PASEO)];

        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry adapterRegistry = new(effectiveAdapters);
        AntigravityConnectionStore antigravityStore = new(
            Path.Combine(userHome, "antigravity-connection.json"),
            NullLogger<AntigravityConnectionStore>.Instance);
        RemoteBridgeConnectionStore remoteBridgeStore = new(
            Path.Combine(userHome, AdapterConsts.REMOTE_BRIDGE_STORE_FILE_NAME),
            NullLogger<RemoteBridgeConnectionStore>.Instance);
        AdapterManagementService adapterManagement = new(adapterRegistry, remoteBridgeStore, notifier);
        BoardLogStore logStore = new(
            Path.Combine(userHome, "logs"),
            Path.Combine(userHome, "test-logs"),
            retentionDays: 7,
            maxFileSizeMb: 10);
        IProcessRunner processRunner = _processRunner ?? new ProcessRunner();
        BoardRepositoryManager repoManager = new(
            userConfigStore,
            notifier,
            adapterRegistry,
            processRunner,
            logStore,
            NullLoggerFactory.Instance);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(options =>
        {
            options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });

        builder.Services
            .AddHttpClient(string.Empty)
            .ConfigurePrimaryHttpMessageHandler(() => new SocketsHttpHandler { UseProxy = false });
        builder.Services
            .AddHttpClient(AdapterConsts.REMOTE_BRIDGE_HTTP_CLIENT_NAME)
            .ConfigurePrimaryHttpMessageHandler(() => new SocketsHttpHandler { UseProxy = false });

        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(adapterRegistry);
        builder.Services.AddSingleton(antigravityStore);
        builder.Services.AddSingleton(remoteBridgeStore);
        builder.Services.AddSingleton(adapterManagement);
        builder.Services.AddSingleton(logStore);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(repoManager);

        foreach (Action<IServiceCollection> configure in _serviceConfigurators)
        {
            configure(builder.Services);
        }

        WebApplication app = builder.Build();
        app.Use(async (ctx, next) =>
        {
            try
            {
                await next().ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                if (!ctx.Response.HasStarted)
                {
                    ctx.Response.StatusCode = 500;
                    ctx.Response.ContentType = "text/plain; charset=utf-8";
                    await ctx.Response.WriteAsync(ex.ToString()).ConfigureAwait(false);
                }
            }
        });
        app.UseRouting();
        if (_mapDefaultCoreEndpoints)
        {
            app.MapRepositoryApi();
            app.MapBoardApi();
            app.MapAdapterApi();
            app.MapTagAndModelApi();
            app.MapCollaborationApi();
            app.MapTestQueueApi();
            app.MapCheckpointApi();
        }

        foreach (Action<WebApplication> mapper in _endpointMappers)
        {
            mapper(app);
        }

        await app.StartAsync(cancellationToken).ConfigureAwait(false);

        SocketsHttpHandler clientHandler = new() { UseProxy = false };
        HttpClient client = new(clientHandler, disposeHandler: true)
        {
            BaseAddress = new Uri(app.Urls.First()),
            Timeout = TimeSpan.FromSeconds(30)
        };

        return new BoardTestHost(
            app,
            client,
            repoManager,
            adapterRegistry,
            adapterManagement,
            remoteBridgeStore,
            notifier,
            userConfigStore,
            processRunner,
            userHome,
            ownedScope);
    }
}

internal sealed class BoardTestHost : IAsyncDisposable
{
    private readonly WebApplication _app;
    private readonly TempDirectoryScope? _ownedScope;
    private bool _disposed;

    public BoardTestHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager repoManager,
        HarnessAdapterRegistry adapterRegistry,
        AdapterManagementService adapterManagement,
        RemoteBridgeConnectionStore remoteBridgeStore,
        BoardChangeNotifier notifier,
        UserBoardConfigStore userConfigStore,
        IProcessRunner processRunner,
        string userHome,
        TempDirectoryScope? ownedScope)
    {
        _app = app;
        Client = client;
        RepoManager = repoManager;
        AdapterRegistry = adapterRegistry;
        AdapterManagement = adapterManagement;
        RemoteBridgeStore = remoteBridgeStore;
        Notifier = notifier;
        UserConfigStore = userConfigStore;
        ProcessRunner = processRunner;
        UserHome = userHome;
        _ownedScope = ownedScope;
    }

    public HttpClient Client { get; }
    public BoardRepositoryManager RepoManager { get; }
    public HarnessAdapterRegistry AdapterRegistry { get; }
    public AdapterManagementService AdapterManagement { get; }
    public RemoteBridgeConnectionStore RemoteBridgeStore { get; }
    public BoardChangeNotifier Notifier { get; }
    public UserBoardConfigStore UserConfigStore { get; }
    public IProcessRunner ProcessRunner { get; }
    public string UserHome { get; }
    public Uri BaseAddress => Client.BaseAddress!;

    public async Task<BoardRepositorySummary> AddInitializedGitRepositoryAsync(
        string repoPath,
        string? name = null,
        bool activate = true,
        CancellationToken cancellationToken = default)
    {
        await TestGitHelper.InitRepoAsync(ProcessRunner, repoPath, defaultBranch: "main", cancellationToken: cancellationToken)
            .ConfigureAwait(false);
        await File.WriteAllTextAsync(Path.Combine(repoPath, "README.md"), "# Seed Repo\n", TestGitHelper.Utf8NoBom, cancellationToken)
            .ConfigureAwait(false);
        await TestGitHelper.CommitAllAsync(ProcessRunner, repoPath, "Initial commit", cancellationToken)
            .ConfigureAwait(false);

        return await RepoManager.AddOrCreateRepositoryAsync(
            path: repoPath,
            name: name ?? Path.GetFileName(repoPath),
            baseBranch: "main",
            createDirectory: false,
            initializeGit: false,
            createInitialCommit: false,
            activate: activate,
            requireWalkthrough: false,
            cancellationToken: cancellationToken).ConfigureAwait(false);
    }

    public Task<BoardRepositorySummary> AddDirectoryRepositoryAsync(
        string repoPath,
        string? name = null,
        Enum_WorkspaceIsolationMode isolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
        bool activate = true,
        CancellationToken cancellationToken = default)
    {
        Directory.CreateDirectory(repoPath);
        File.WriteAllText(Path.Combine(repoPath, "notes.txt"), "directory seed\n", TestGitHelper.Utf8NoBom);
        return RepoManager.AddOrCreateRepositoryAsync(
            path: repoPath,
            name: name ?? Path.GetFileName(repoPath),
            baseBranch: null,
            createDirectory: false,
            initializeGit: false,
            createInitialCommit: false,
            activate: activate,
            requireWalkthrough: false,
            cancellationToken: cancellationToken,
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: isolationMode);
    }

    public async ValueTask DisposeAsync()
    {
        if (_disposed)
        {
            return;
        }

        _disposed = true;
        Client.Dispose();
        try
        {
            await _app.StopAsync().ConfigureAwait(false);
        }
        catch
        {
            // 忽略关闭期取消异常。
        }

        await _app.DisposeAsync().ConfigureAwait(false);
        await RepoManager.DisposeAsync().ConfigureAwait(false);
        _ownedScope?.Dispose();
    }
}
