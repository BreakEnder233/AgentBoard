using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;

if (args.Contains("--mcp-stdio", StringComparer.OrdinalIgnoreCase))
{
    string serverUrl = ReadArgValue(args, "--server-url")
        ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
    bool autoStart = args.Contains("--auto-start", StringComparer.OrdinalIgnoreCase);
    string? autoStartRepo = ReadArgValue(args, "--repo");
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await McpStdioBridge.RunAsync(serverUrl, autoStart, autoStartRepo, cts.Token).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitTaskRaw = ReadArgValue(args, "--wait-task");
if (!string.IsNullOrWhiteSpace(waitTaskRaw) && long.TryParse(waitTaskRaw, out long waitTaskId))
{
    string serverUrl = ReadArgValue(args, "--server-url")
        ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunAsync(serverUrl, waitTaskId, cts.Token).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitCollabRaw = ReadArgValue(args, "--wait-collab");
if (!string.IsNullOrWhiteSpace(waitCollabRaw) && long.TryParse(waitCollabRaw, out long waitCollabTaskId))
{
    string serverUrl = ReadArgValue(args, "--server-url")
        ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunCollaborationWaitAsync(serverUrl, waitCollabTaskId, cts.Token).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitMergeRaw = ReadArgValue(args, "--wait-merge");
if (!string.IsNullOrWhiteSpace(waitMergeRaw) && long.TryParse(waitMergeRaw, out long waitMergeTaskId))
{
    string serverUrl = ReadArgValue(args, "--server-url")
        ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunMergeWaitAsync(serverUrl, waitMergeTaskId, cts.Token).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitTestRunId = ReadArgValue(args, "--wait-test");
if (!string.IsNullOrWhiteSpace(waitTestRunId))
{
    string serverUrl = ReadArgValue(args, "--server-url")
        ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunTestWaitAsync(serverUrl, waitTestRunId.Trim(), cts.Token).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string repoRoot = ResolveRepositoryRoot(ReadArgValue(args, "--repo"));
string? explicitConfigPath = ReadArgValue(args, "--config");
string host = ReadArgValue(args, "--host") ?? BoardCoreConsts.DEFAULT_HOST;
int port = int.TryParse(ReadArgValue(args, "--port"), out int parsedPort) ? parsedPort : BoardCoreConsts.DEFAULT_PORT;
bool isDaemon = args.Contains("--daemon", StringComparer.OrdinalIgnoreCase);

// 防止从某个 Paseo 会话内拉起 --daemon 时继承其临时会话上下文；否则该会话归档后 Paseo 会拒绝创建新会话。
PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();

BoardProjectConfig projectConfig = BoardConfigLoader.Load(repoRoot, explicitConfigPath);
string databasePath = projectConfig.ResolveDatabasePath();
BoardLogStore logStore = new(
    projectConfig.ResolveLogsRootPath(),
    projectConfig.ResolveTestLogsRootPath(),
    projectConfig.LogRetentionDays,
    projectConfig.LogMaxFileSizeMb);
LogLevel configuredLogLevel = BoardLogStore.ParseMinLevel(projectConfig.LogMinLevel, LogLevel.Information);

AppDomain.CurrentDomain.UnhandledException += (_, eventArgs) =>
{
    Exception? ex = eventArgs.ExceptionObject as Exception;
    logStore.Append(
        LogLevel.Critical,
        "AgentBoard.AppDomain",
        0,
        $"捕获到未处理异常（IsTerminating={eventArgs.IsTerminating}）：{ex?.Message ?? eventArgs.ExceptionObject?.ToString()}",
        ex);
};
TaskScheduler.UnobservedTaskException += (_, eventArgs) =>
{
    logStore.Append(
        LogLevel.Error,
        "AgentBoard.TaskScheduler",
        0,
        $"捕获到未观察的后台任务异常：{eventArgs.Exception.Message}",
        eventArgs.Exception);
};

string webRootPath = ResolveWebRootPath();
WebApplicationBuilder builder = WebApplication.CreateBuilder(new WebApplicationOptions
{
    Args = args,
    ContentRootPath = AppContext.BaseDirectory,
    WebRootPath = webRootPath
});
if (isDaemon)
{
    builder.Logging.ClearProviders();
}
builder.Logging.SetMinimumLevel(configuredLogLevel);
builder.Logging.AddProvider(new BoardFileLoggerProvider(logStore, configuredLogLevel));
builder.Services.AddSingleton(logStore);
builder.WebHost.UseUrls($"http://{host}:{port}");
builder.WebHost.ConfigureKestrel(options =>
{
    options.Limits.MaxRequestBodySize = 42L * 1024 * 1024;
});
builder.Services.Configure<Microsoft.AspNetCore.Http.Features.FormOptions>(options =>
{
    options.MultipartBodyLengthLimit = 42L * 1024 * 1024;
});
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});

builder.Services.AddSingleton(projectConfig);
builder.Services.AddSingleton<BoardChangeNotifier>();
builder.Services.AddSingleton<BoardRuntimeController>();
builder.Services.AddSingleton<ITaskRepository>(_ =>
{
    SqliteTaskRepository repo = new(databasePath);
    repo.Initialize();
    return repo;
});
builder.Services.AddSingleton<ITagRepository>(_ => new SqliteTagRepository(databasePath));
builder.Services.AddSingleton<ITaskTimelineRepository>(_ => new SqliteTaskTimelineRepository(databasePath));
builder.Services.AddSingleton<ITaskMessageRepository>(_ => new SqliteTaskMessageRepository(databasePath));
builder.Services.AddSingleton<ITaskAttachmentRepository>(_ => new SqliteTaskAttachmentRepository(databasePath));
builder.Services.AddSingleton<IAdapterModelRepository>(_ => new SqliteAdapterModelRepository(databasePath));
builder.Services.AddSingleton<IScheduledTaskRepository>(_ => new SqliteScheduledTaskRepository(databasePath));
builder.Services.AddSingleton<ITestQueueStateRepository>(_ =>
{
    SqliteTestQueueStateRepository repo = new(databasePath);
    repo.Initialize();
    return repo;
});

builder.Services.AddSingleton<TagService>();
builder.Services.AddSingleton<TaskAttachmentService>();
builder.Services.AddSingleton<TaskStorageService>();
builder.Services.AddSingleton<TaskMessageService>();
builder.Services.AddSingleton<TimelineAnalyticsService>();
builder.Services.AddSingleton<TaskBoardService>();
builder.Services.AddSingleton<IProcessRunner, ProcessRunner>();
builder.Services.AddSingleton<IScheduledPrecheckRunner, ProcessScheduledPrecheckRunner>();
builder.Services.AddSingleton<ScheduledTaskService>();
builder.Services.AddSingleton<MergeProgressTracker>();
builder.Services.AddSingleton<IMergeProgressObserver>(sp => sp.GetRequiredService<MergeProgressTracker>());
builder.Services.AddSingleton<TestDurationStatsService>();
builder.Services.AddSingleton<TestExecutionQueueService>();
builder.Services.AddSingleton<ITestSlotCoordinator>(sp => sp.GetRequiredService<TestExecutionQueueService>());
builder.Services.AddSingleton<ISystemCpuPerformanceController, WindowsCpuPerformanceController>();
builder.Services.AddSingleton<ISystemNotificationSender, WindowsSystemNotificationSender>();
string performancePlanPath = Path.Combine(
    Path.GetDirectoryName(databasePath) ?? repoRoot,
    AgentBoard.Core.Constants.PerformancePlanConsts.STORE_FILE_NAME);
builder.Services.AddSingleton(sp => new PerformancePlanService(
    performancePlanPath,
    sp.GetRequiredService<BoardRuntimeController>(),
    sp.GetRequiredService<BoardChangeNotifier>(),
    sp.GetRequiredService<ISystemCpuPerformanceController>(),
    sp.GetRequiredService<ISystemNotificationSender>(),
    onTestConcurrencyChanged: () => sp.GetRequiredService<TestExecutionQueueService>().NotifyConcurrencyLimitChanged()));
builder.Services.AddSingleton<IGitWorkspaceManager, GitWorkspaceManager>();
string antigravityConnectionPath = Path.Combine(
    Path.GetDirectoryName(databasePath) ?? repoRoot,
    "antigravity-connection.json");
builder.Services.AddSingleton(_ => new AntigravityConnectionStore(antigravityConnectionPath));

builder.Services.AddHttpClient(AdapterConsts.ADAPTER_ANTIGRAVITY, client =>
{
    client.Timeout = TimeSpan.FromSeconds(AdapterConsts.HTTP_TIMEOUT_SECONDS);
});

builder.Services.AddHttpClient(AdapterConsts.REMOTE_BRIDGE_HTTP_CLIENT_NAME, client =>
{
    client.Timeout = TimeSpan.FromSeconds(AdapterConsts.HTTP_TIMEOUT_SECONDS);
});

string remoteBridgeStorePath = Path.Combine(
    Path.GetDirectoryName(databasePath) ?? repoRoot,
    AdapterConsts.REMOTE_BRIDGE_STORE_FILE_NAME);
builder.Services.AddSingleton(_ => new RemoteBridgeConnectionStore(remoteBridgeStorePath));

builder.Services.AddSingleton<IHarnessAdapter>(sp =>
{
    IHttpClientFactory factory = sp.GetRequiredService<IHttpClientFactory>();
    HttpClient client = factory.CreateClient(AdapterConsts.ADAPTER_ANTIGRAVITY);
    return new AntigravityHarnessAdapter(sp.GetRequiredService<AntigravityConnectionStore>(), client);
});

builder.Services.AddSingleton<IPaseoCliRunner>(_ => new PaseoCliRunner());
builder.Services.AddSingleton<IHarnessAdapter>(sp =>
    new PaseoHarnessAdapter(sp.GetRequiredService<IPaseoCliRunner>(), projectConfig.RepositoryRoot));

builder.Services.AddSingleton<IHarnessAdapter>(_ => new CliHarnessAdapter(
    new CliHarnessProfile
    {
        Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
        Executable = "claude",
        ArgumentTemplates = ["-p", "{prompt}"],
        OpenHintTemplate = "claude --resume {sessionId}"
    },
    projectConfig.RepositoryRoot));

builder.Services.AddSingleton<IHarnessAdapter>(_ => new CliHarnessAdapter(
    new CliHarnessProfile
    {
        Name = AdapterConsts.ADAPTER_CODEX,
        Executable = "codex",
        ArgumentTemplates = ["exec", "{prompt}"],
        OpenHintTemplate = "codex resume {sessionId}"
    },
    projectConfig.RepositoryRoot));

builder.Services.AddSingleton<HarnessAdapterRegistry>();
builder.Services.AddSingleton<ModelCatalogService>();
builder.Services.AddSingleton<AdapterPromptProfileResolver>();
builder.Services.AddSingleton<BoardMcpAdapterHandler>();
builder.Services.AddSingleton<SessionWakeHub>();
builder.Services.AddSingleton<CollaborationWaitHub>();
builder.Services.AddSingleton<MergeWaitHub>();
builder.Services.AddSingleton<BoardSnapshotPayloadBuilder>();
builder.Services.AddSingleton<TaskExecutionCoordinator>();
builder.Services.AddSingleton<BoardMcpToolDispatcher>();
builder.Services.AddHostedService<TaskSchedulerBackgroundService>();
builder.Services.AddHostedService<ScheduledTaskBackgroundService>();
builder.Services.AddHostedService<PerformancePlanBackgroundService>();
builder.Services.AddHostedService<MergeQueueBackgroundService>();
builder.Services.AddHostedService<ExternalSessionMonitorBackgroundService>();

WebApplication app = builder.Build();
app.UseMiddleware<BoardRequestAuditMiddleware>();
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapBoardApi();
app.MapAdapterApi();
app.MapTagAndModelApi();
app.MapScheduledTaskApi();
app.MapPerformancePlanApi();
app.MapCollaborationApi();
app.MapAttachmentApi();
app.MapTestQueueApi();
app.MapLogApi();
app.MapMcpEndpoints();

// 恢复已持久化的远程插件桥接适配器（初始 IsAvailable=false，由后台异步探活确认可用后再放行派发）。
RestoreRemoteBridgeAdapters(
    app.Services.GetRequiredService<RemoteBridgeConnectionStore>(),
    app.Services.GetRequiredService<HarnessAdapterRegistry>(),
    app.Services.GetRequiredService<IHttpClientFactory>(),
    app.Services.GetRequiredService<BoardChangeNotifier>(),
    app.Logger,
    app.Lifetime.ApplicationStopping);

// 尽早激活托管测试队列服务，使热更新前持久化的排队测试与代码树复用缓存立即恢复执行。
_ = app.Services.GetRequiredService<TestExecutionQueueService>();

app.Logger.LogInformation(
    "AgentBoard 已启动：http://{Host}:{Port} | 模式：{Mode} | 仓库：{RepoRoot} | 主分支：{BaseBranch} | 并发上限：{MaxConcurrency} | 测试并发上限：{MaxConcurrentTestRuns} | 日志目录：{LogsDir}",
    host,
    port,
    isDaemon ? "daemon" : "foreground",
    projectConfig.RepositoryRoot,
    projectConfig.BaseBranch,
    projectConfig.MaxConcurrency,
    projectConfig.MaxConcurrentTestRuns,
    logStore.LogsRootPath);

app.Run();

static string? ReadArgValue(string[] cliArgs, string flag)
{
    for (int i = 0; i < cliArgs.Length - 1; i++)
    {
        if (string.Equals(cliArgs[i], flag, StringComparison.OrdinalIgnoreCase))
        {
            return cliArgs[i + 1];
        }
    }
    return null;
}

static string ResolveRepositoryRoot(string? explicitRepo)
{
    if (!string.IsNullOrWhiteSpace(explicitRepo))
    {
        return Path.GetFullPath(explicitRepo);
    }

    DirectoryInfo? current = new(Directory.GetCurrentDirectory());
    while (current is not null)
    {
        if (Directory.Exists(Path.Combine(current.FullName, ".git")) || File.Exists(Path.Combine(current.FullName, ".git")))
        {
            return current.FullName;
        }
        current = current.Parent;
    }

    return Directory.GetCurrentDirectory();
}

static string ResolveWebRootPath()
{
    string outputWebRoot = Path.Combine(AppContext.BaseDirectory, "wwwroot");
    if (Directory.Exists(outputWebRoot))
    {
        return outputWebRoot;
    }

    return Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");
}

static void RestoreRemoteBridgeAdapters(
    RemoteBridgeConnectionStore bridgeStore,
    HarnessAdapterRegistry adapterRegistry,
    IHttpClientFactory httpClientFactory,
    BoardChangeNotifier notifier,
    ILogger logger,
    CancellationToken applicationStopping)
{
    IReadOnlyList<RemoteBridgeRegistration> savedRegistrations = bridgeStore.GetAll();
    List<RemoteBridgeHarnessAdapter> restored = [];

    foreach (RemoteBridgeRegistration reg in savedRegistrations)
    {
        if (adapterRegistry.IsBuiltIn(reg.AdapterName))
        {
            continue;
        }

        try
        {
            RemoteBridgeHarnessAdapter adapter = new(reg, httpClientFactory, initiallyAvailable: false);
            adapterRegistry.RegisterOrUpdateDynamic(adapter);
            restored.Add(adapter);
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "恢复远程插件适配器 {AdapterName} 失败，已跳过。", reg.AdapterName);
        }
    }

    if (restored.Count == 0)
    {
        return;
    }

    _ = Task.Run(async () =>
    {
        foreach (RemoteBridgeHarnessAdapter adapter in restored)
        {
            if (applicationStopping.IsCancellationRequested)
            {
                break;
            }

            try
            {
                AgentBoard.Adapters.Models.HarnessProbeResult probe = await adapter
                    .ProbeAsync(clearOnFailure: false, applicationStopping)
                    .ConfigureAwait(false);
                if (probe.Connected)
                {
                    bridgeStore.Upsert(adapter.GetRegistrationSnapshot());
                    notifier.NotifyChanged($"adapter_restored:{adapter.Name}");
                    logger.LogInformation("已恢复远程插件适配器 {AdapterName}（可用，模型数：{ModelCount}）", adapter.Name, probe.SyncedModelCount);
                }
                else
                {
                    logger.LogInformation("远程插件适配器 {AdapterName} 暂未在线（已保留注册记录）：{Message}", adapter.Name, probe.Message);
                }
            }
            catch (Exception ex)
            {
                logger.LogWarning(ex, "启动探测远程插件适配器 {AdapterName} 时发生异常。", adapter.Name);
            }
        }
    }, CancellationToken.None);
}
