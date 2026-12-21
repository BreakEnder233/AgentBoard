using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;

string? applyUpdatePlanPath = ReadArgValue(args, "--apply-update");
if (!string.IsNullOrWhiteSpace(applyUpdatePlanPath))
{
    int exitCode = await UpdateApplier.RunAsync(applyUpdatePlanPath).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

if (args.Contains("--restart-server", StringComparer.OrdinalIgnoreCase))
{
    int oldPid = int.TryParse(ReadArgValue(args, "--old-pid"), out int parsedOldPid) ? parsedOldPid : 0;
    string restartHost = ReadArgValue(args, "--host") ?? BoardCoreConsts.DEFAULT_HOST;
    int restartPort = int.TryParse(ReadArgValue(args, "--port"), out int parsedRestartPort)
        ? parsedRestartPort
        : BoardCoreConsts.DEFAULT_PORT;
    string? restartUserHome = ReadArgValue(args, "--user-home");
    string? restartRepo = ReadArgValue(args, "--repo");
    string? restartConfig = ReadArgValue(args, "--config");
    string? restartLockToken = ReadArgValue(args, "--lock-token");

    int exitCode = await ServerRestartRunner.RunAsync(
        oldPid,
        restartHost,
        restartPort,
        restartUserHome,
        restartRepo,
        restartConfig,
        restartLockToken).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

if (args.Contains("--print-eager-mcp-tools", StringComparer.OrdinalIgnoreCase) ||
    args.Contains("--print-mcp-tools", StringComparer.OrdinalIgnoreCase))
{
    string? printMcpModeRaw = ReadArgValue(args, "--mcp-mode");
    IReadOnlyList<string> toolsToPrint = McpToolCatalog.TryParseExposureMode(printMcpModeRaw, out McpExposureMode parsedPrintMode) &&
        parsedPrintMode == McpExposureMode.UiOnly
            ? McpToolCatalog.GetUiOnlyEagerToolNames()
            : McpToolCatalog.GetEagerModelVisibleToolNames();
    Console.WriteLine(System.Text.Json.JsonSerializer.Serialize(toolsToPrint));
    Environment.Exit(0);
    return;
}

if (args.Contains("--print-all-mcp-tools", StringComparer.OrdinalIgnoreCase))
{
    Console.WriteLine(System.Text.Json.JsonSerializer.Serialize(McpToolCatalog.GetModelVisibleToolNames()));
    Environment.Exit(0);
    return;
}

if (args.Contains("--mcp-stdio", StringComparer.OrdinalIgnoreCase))
{
    string serverUrl = ResolveCliServerUrl(args);
    bool autoStart = args.Contains("--auto-start", StringComparer.OrdinalIgnoreCase);
    string? autoStartRepo = ReadArgValue(args, "--repo");
    string? mcpUserHome = ReadArgValue(args, "--user-home");
    string? stdioMcpMode = ReadArgValue(args, "--mcp-mode");
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await McpStdioBridge.RunAsync(serverUrl, autoStart, autoStartRepo, cts.Token, mcpUserHome, stdioMcpMode).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitRepoId = ReadArgValue(args, "--repo-id");

string? waitTaskRaw = ReadArgValue(args, "--wait-task");
if (!string.IsNullOrWhiteSpace(waitTaskRaw) && long.TryParse(waitTaskRaw, out long waitTaskId))
{
    string serverUrl = ResolveCliServerUrl(args);
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunAsync(serverUrl, waitTaskId, cts.Token, waitRepoId).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitCollabRaw = ReadArgValue(args, "--wait-collab");
if (!string.IsNullOrWhiteSpace(waitCollabRaw) && long.TryParse(waitCollabRaw, out long waitCollabTaskId))
{
    string serverUrl = ResolveCliServerUrl(args);
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunCollaborationWaitAsync(serverUrl, waitCollabTaskId, cts.Token, waitRepoId).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitMergeRaw = ReadArgValue(args, "--wait-merge");
if (!string.IsNullOrWhiteSpace(waitMergeRaw) && long.TryParse(waitMergeRaw, out long waitMergeTaskId))
{
    string serverUrl = ResolveCliServerUrl(args);
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunMergeWaitAsync(serverUrl, waitMergeTaskId, cts.Token, waitRepoId).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitTestRunId = ReadArgValue(args, "--wait-test");
if (!string.IsNullOrWhiteSpace(waitTestRunId))
{
    string serverUrl = ResolveCliServerUrl(args);
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunTestWaitAsync(serverUrl, waitTestRunId.Trim(), cts.Token, waitRepoId).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

string? waitWorkflowStepRaw = ReadArgValue(args, "--wait-workflow-step");
if (!string.IsNullOrWhiteSpace(waitWorkflowStepRaw))
{
    string wfRunId = waitWorkflowStepRaw.Trim();
    string? wfExecId = ReadArgValue(args, "--execution-id")?.Trim();
    if (string.IsNullOrWhiteSpace(wfExecId))
    {
        int sepIdx = wfRunId.IndexOf(':');
        if (sepIdx > 0 && sepIdx < wfRunId.Length - 1)
        {
            wfExecId = wfRunId[(sepIdx + 1)..].Trim();
            wfRunId = wfRunId[..sepIdx].Trim();
        }
    }

    if (string.IsNullOrWhiteSpace(wfRunId) || string.IsNullOrWhiteSpace(wfExecId))
    {
        Console.Error.WriteLine("用法：--wait-workflow-step <runId> --execution-id <executionId> [--server-url <url>] [--repo-id <repoId>]");
        Environment.Exit(2);
        return;
    }

    string serverUrl = ResolveCliServerUrl(args);
    using CancellationTokenSource cts = new();
    Console.CancelKeyPress += (_, e) =>
    {
        e.Cancel = true;
        cts.Cancel();
    };
    int exitCode = await TaskWaitClient.RunWorkflowStepWaitAsync(serverUrl, wfRunId, wfExecId, cts.Token, waitRepoId).ConfigureAwait(false);
    Environment.Exit(exitCode);
    return;
}

// 防止从某个 Paseo 会话内拉起 --daemon 时继承其临时会话上下文；否则该会话归档后 Paseo 会拒绝创建新会话。
PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();

string? explicitUserHome = ReadArgValue(args, "--user-home");
UserBoardConfigStore userConfigStore = new(explicitUserHome);
UserBoardConfig initialUserConfig = userConfigStore.Load();

string? explicitRepoArg = ReadArgValue(args, "--repo");
string? explicitConfigPath = ReadArgValue(args, "--config");
string host = ReadArgValue(args, "--host") ?? initialUserConfig.ServerHost;
int port = int.TryParse(ReadArgValue(args, "--port"), out int parsedPort) ? parsedPort : initialUserConfig.ServerPort;
bool isDaemon = args.Contains("--daemon", StringComparer.OrdinalIgnoreCase);

// 将当前实际监听地址注入本进程环境变量，确保生成的 --wait-* 命令与实际端口一致。
if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("AGENTBOARD_SERVER_URL")))
{
    Environment.SetEnvironmentVariable("AGENTBOARD_SERVER_URL", $"http://{host}:{port}");
}

BoardLogStore globalLogStore = new(
    userConfigStore.ResolveGlobalLogsRootPath(),
    userConfigStore.ResolveGlobalTestLogsRootPath(),
    BoardCoreConsts.DEFAULT_LOG_RETENTION_DAYS,
    BoardCoreConsts.DEFAULT_LOG_MAX_FILE_SIZE_MB);
LogLevel configuredLogLevel = BoardLogStore.ParseMinLevel(BoardCoreConsts.DEFAULT_LOG_MIN_LEVEL, LogLevel.Information);

AppDomain.CurrentDomain.UnhandledException += (_, eventArgs) =>
{
    Exception? ex = eventArgs.ExceptionObject as Exception;
    globalLogStore.Append(
        LogLevel.Critical,
        "AgentBoard.AppDomain",
        0,
        $"捕获到未处理异常（IsTerminating={eventArgs.IsTerminating}）：{ex?.Message ?? eventArgs.ExceptionObject?.ToString()}",
        ex);
};
TaskScheduler.UnobservedTaskException += (_, eventArgs) =>
{
    globalLogStore.Append(
        LogLevel.Error,
        "AgentBoard.TaskScheduler",
        0,
        $"捕获到未观察的后台任务异常：{eventArgs.Exception.Message}",
        eventArgs.Exception);
};

// 兼容升级迁移：若首次从旧单仓 local/agent-board 升级到 ~/.agentboard，自动复制一次历史连接与性能计划文件。
List<string> legacyCandidateDirs = BuildLegacySeedDirectories(explicitRepoArg, initialUserConfig);
string performancePlanPath = userConfigStore.ResolveGlobalFileWithLegacySeed(
    PerformancePlanConsts.STORE_FILE_NAME,
    legacyCandidateDirs);
string antigravityConnectionPath = userConfigStore.ResolveGlobalFileWithLegacySeed(
    "antigravity-connection.json",
    legacyCandidateDirs);
string remoteBridgeStorePath = userConfigStore.ResolveGlobalFileWithLegacySeed(
    AdapterConsts.REMOTE_BRIDGE_STORE_FILE_NAME,
    legacyCandidateDirs);
string codexSessionMapPath = userConfigStore.ResolveGlobalFileWithLegacySeed(
    CliHarnessAdapter.CODEX_SESSION_MAP_FILE_NAME,
    legacyCandidateDirs);
string claudeSessionMapPath = userConfigStore.ResolveGlobalFileWithLegacySeed(
    CliHarnessAdapter.CLAUDE_SESSION_MAP_FILE_NAME,
    legacyCandidateDirs);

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
builder.Logging.AddProvider(new BoardFileLoggerProvider(globalLogStore, configuredLogLevel));
builder.Services.AddSingleton(userConfigStore);
builder.Services.AddSingleton(globalLogStore);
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

builder.Services.AddSingleton<BoardChangeNotifier>();
builder.Services.AddSingleton<IProcessRunner, ProcessRunner>();
builder.Services.AddSingleton<ISystemCpuPerformanceController, WindowsCpuPerformanceController>();
builder.Services.AddSingleton<ISystemNotificationSender, WindowsSystemNotificationSender>();
builder.Services.AddSingleton(_ => new AntigravityConnectionStore(antigravityConnectionPath));
builder.Services.AddSingleton(_ => new RemoteBridgeConnectionStore(remoteBridgeStorePath));

builder.Services.AddHttpClient(AdapterConsts.ADAPTER_ANTIGRAVITY, client =>
{
    client.Timeout = TimeSpan.FromSeconds(AdapterConsts.HTTP_TIMEOUT_SECONDS);
});

builder.Services.AddHttpClient(AdapterConsts.REMOTE_BRIDGE_HTTP_CLIENT_NAME, client =>
{
    client.Timeout = TimeSpan.FromSeconds(AdapterConsts.HTTP_TIMEOUT_SECONDS);
});

builder.Services.AddHttpClient(UpdateService.HTTP_CLIENT_NAME, client =>
{
    client.Timeout = Timeout.InfiniteTimeSpan;
    client.DefaultRequestHeaders.UserAgent.ParseAdd(UpdateService.USER_AGENT);
});

builder.Services.AddSingleton<IHarnessAdapter>(sp =>
{
    IHttpClientFactory factory = sp.GetRequiredService<IHttpClientFactory>();
    HttpClient client = factory.CreateClient(AdapterConsts.ADAPTER_ANTIGRAVITY);
    return new AntigravityHarnessAdapter(
        sp.GetRequiredService<AntigravityConnectionStore>(),
        client,
        AntigravityModelDiscovery.DiscoverFromCliAsync);
});

builder.Services.AddSingleton<IPaseoCliRunner>(_ => new PaseoCliRunner());
builder.Services.AddSingleton<IHarnessAdapter>(sp =>
    new PaseoHarnessAdapter(sp.GetRequiredService<IPaseoCliRunner>()));

builder.Services.AddSingleton<IHarnessAdapter>(_ => new CliHarnessAdapter(
    new CliHarnessProfile
    {
        Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
        Executable = "claude",
        ArgumentTemplates = ["--session-id", "{sessionId}", "-p", "{prompt}"],
        ResumeArgumentTemplates = ["--resume", "{sessionId}", "-p", "{prompt}"],
        StdinArgumentTemplates = ["--session-id", "{sessionId}", "-p"],
        StdinResumeArgumentTemplates = ["--resume", "{sessionId}", "-p"],
        ModelArgumentFlag = "--model",
        ModelFlagInsertIndex = 0,
        ReadOnlyExtraArguments = ["--permission-mode", "plan"],
        ReadOnlyFlagInsertIndex = 0,
        ModelAliasMap = CliModelDiscovery.BuildClaudeCodeAliasMap(),
        BuiltInModels = CliModelDiscovery.BuildClaudeCodeBuiltInModels(),
        DynamicModelDiscoverer = ct => CliModelDiscovery.DiscoverClaudeCodeModelsAsync(cancellationToken: ct),
        UseGuidSessionId = true,
        SessionIdStorePath = claudeSessionMapPath,
        OpenHintTemplate = "claude --resume {sessionId}",
        PromptProfile = AgentBoard.Adapters.Models.HarnessPromptProfile.ClaudeCode
    }));

builder.Services.AddSingleton<IHarnessAdapter>(_ => new CliHarnessAdapter(
    new CliHarnessProfile
    {
        Name = AdapterConsts.ADAPTER_CODEX,
        Executable = "codex",
        ArgumentTemplates = ["exec", "--json", "{prompt}"],
        ResumeArgumentTemplates = ["exec", "resume", "{sessionId}", "{prompt}"],
        StdinArgumentTemplates = ["exec", "--json", "-"],
        StdinResumeArgumentTemplates = ["exec", "resume", "{sessionId}", "-"],
        ModelArgumentFlag = "-m",
        ModelFlagInsertIndex = 1,
        ReadOnlyExtraArguments = ["-s", "read-only"],
        ReadOnlyFlagInsertIndex = 1,
        BuiltInModels = CliModelDiscovery.BuildCodexBuiltInModels(),
        DynamicModelDiscoverer = ct => CliModelDiscovery.DiscoverCodexModelsAsync(cancellationToken: ct),
        CaptureNativeSessionIdFromOutput = true,
        SessionIdStorePath = codexSessionMapPath,
        OpenHintTemplate = "codex resume {sessionId}",
        PromptProfile = AgentBoard.Adapters.Models.HarnessPromptProfile.Codex
    }));

builder.Services.AddSingleton<HarnessAdapterRegistry>();
builder.Services.AddSingleton<BoardRepositoryManager>();
builder.Services.AddSingleton<ISessionHibernateCoordinator>(sp =>
{
    BoardRepositoryManager repoManager = sp.GetRequiredService<BoardRepositoryManager>();
    SessionHibernateCoordinator coordinator = new(
        repoManager,
        sp.GetRequiredService<ILogger<SessionHibernateCoordinator>>());
    repoManager.AttachHibernateCoordinator(coordinator);
    return coordinator;
});
builder.Services.AddSingleton(sp =>
{
    BoardRepositoryManager repoManager = sp.GetRequiredService<BoardRepositoryManager>();
    ISessionHibernateCoordinator hibernateCoordinator = sp.GetRequiredService<ISessionHibernateCoordinator>();
    PerformancePlanService service = new(
        performancePlanPath,
        runtime: null,
        sp.GetRequiredService<BoardChangeNotifier>(),
        sp.GetRequiredService<ISystemCpuPerformanceController>(),
        sp.GetRequiredService<ISystemNotificationSender>(),
        onTestConcurrencyChanged: () => repoManager.NotifyAllTestQueuesConcurrencyChanged(),
        runtimeControllersProvider: () => repoManager.GetAllRuntimeControllers(),
        hibernateCoordinator: hibernateCoordinator);
    repoManager.AttachPerformancePlanService(service);
    return service;
});
builder.Services.AddSingleton(new ServerRuntimeMetadata(
    Host: host,
    Port: port,
    IsDaemon: isDaemon,
    ExplicitRepoPath: explicitRepoArg,
    ExplicitConfigPath: explicitConfigPath,
    StartedAtUtc: DateTimeOffset.UtcNow));
builder.Services.AddSingleton(sp =>
{
    BoardRepositoryManager repoManager = sp.GetRequiredService<BoardRepositoryManager>();
    SessionLocalWorkflowService service = new(
        sp.GetRequiredService<UserBoardConfigStore>(),
        sp.GetRequiredService<BoardChangeNotifier>(),
        sp.GetRequiredService<ILogger<SessionLocalWorkflowService>>(),
        sp.GetRequiredService<HarnessAdapterRegistry>());
    repoManager.AttachSessionLocalWorkflowService(service);
    return service;
});
builder.Services.AddSingleton<BoardMcpWorkflowHandler>(sp => new BoardMcpWorkflowHandler(
    sp.GetRequiredService<BoardRepositoryManager>(),
    sp.GetRequiredService<SessionLocalWorkflowService>(),
    logger: sp.GetRequiredService<ILogger<BoardMcpWorkflowHandler>>()));
builder.Services.AddSingleton<UpdateService>();
builder.Services.AddSingleton<ServerLifecycleService>();
McpExposureMode defaultServerMcpMode = ResolveServerDefaultMcpMode(args);
builder.Services.AddSingleton(sp => new MultiRepoMcpDispatcher(
    sp.GetRequiredService<BoardRepositoryManager>(),
    sp.GetRequiredService<ILogger<MultiRepoMcpDispatcher>>(),
    sp.GetRequiredService<UpdateService>(),
    sp.GetRequiredService<ServerLifecycleService>(),
    sp.GetRequiredService<SessionLocalWorkflowService>(),
    sessionStore: null,
    hibernateCoordinator: sp.GetRequiredService<ISessionHibernateCoordinator>(),
    defaultMcpMode: defaultServerMcpMode));
builder.Services.AddHostedService(sp => sp.GetRequiredService<BoardRepositoryManager>());
builder.Services.AddHostedService<PerformancePlanBackgroundService>();

WebApplication app = builder.Build();

// 先激活性能计划与 session_local 工作流服务关联到多仓库管理器，再初始化已登记或启动参数传入的仓库（无仓库时优雅进入无仓库模式）。
_ = app.Services.GetRequiredService<PerformancePlanService>();
_ = app.Services.GetRequiredService<SessionLocalWorkflowService>();
BoardRepositoryManager repositoryManager = app.Services.GetRequiredService<BoardRepositoryManager>();
repositoryManager.InitializeFromStartup(explicitRepoArg, explicitConfigPath);

app.UseMiddleware<BoardRequestAuditMiddleware>();
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapRepositoryApi();
app.MapBoardApi();
app.MapAdapterApi();
app.MapTagAndModelApi();
app.MapScheduledTaskApi();
app.MapPerformancePlanApi();
app.MapCollaborationApi();
app.MapAttachmentApi();
app.MapTestQueueApi();
app.MapLogApi();
app.MapUpdateApi();
app.MapSystemApi();
app.MapWorkflowApi();
app.MapCliApi();
app.MapMcpEndpoints();

// 恢复已持久化的远程插件桥接适配器（初始 IsAvailable=false，由后台异步探活确认可用后再放行派发）。
RestoreRemoteBridgeAdapters(
    app.Services.GetRequiredService<RemoteBridgeConnectionStore>(),
    app.Services.GetRequiredService<HarnessAdapterRegistry>(),
    app.Services.GetRequiredService<IHttpClientFactory>(),
    app.Services.GetRequiredService<BoardChangeNotifier>(),
    app.Logger,
    app.Lifetime.ApplicationStopping);

// 后台预热内置运行环境的探活状态与模型列表，避免冷启动 auto 默认适配器误判并使模型选择器立即可选。
WarmupRefreshableAdapterModels(
    app.Services.GetRequiredService<HarnessAdapterRegistry>(),
    repositoryManager,
    app.Services.GetRequiredService<BoardChangeNotifier>(),
    app.Logger,
    app.Lifetime.ApplicationStopping);

BoardRepositoryContext? activeContext = repositoryManager.GetActiveContext();
app.Logger.LogInformation(
    "AgentBoard 已启动：http://{Host}:{Port} | 模式：{Mode} | 用户配置目录：{UserHome} | 已加载仓库：{RepoCount} | 当前活跃仓库：{ActiveRepo} | 全局日志目录：{LogsDir}",
    host,
    port,
    isDaemon ? "daemon" : "foreground",
    userConfigStore.UserHomeDirectory,
    repositoryManager.GetAllLoadedContexts().Count,
    activeContext is null ? "（无仓库模式，可在界面中添加或新建）" : $"{activeContext.Config.RepositoryName} ({activeContext.Config.RepositoryRoot})",
    globalLogStore.LogsRootPath);

app.Run();

static McpExposureMode ResolveServerDefaultMcpMode(string[] cliArgs)
{
    string? explicitMode = ReadArgValue(cliArgs, "--mcp-mode");
    if (McpToolCatalog.TryParseExposureMode(explicitMode, out McpExposureMode parsedCliMode))
    {
        return parsedCliMode;
    }

    string? envMode = Environment.GetEnvironmentVariable(AgentBoard.Protocol.ProtocolConsts.ENV_MCP_MODE);
    if (McpToolCatalog.TryParseExposureMode(envMode, out McpExposureMode parsedEnvMode))
    {
        return parsedEnvMode;
    }

    return McpExposureMode.UiOnly;
}

static string ResolveCliServerUrl(string[] cliArgs)
{
    string? explicitUrl = ReadArgValue(cliArgs, "--server-url");
    if (!string.IsNullOrWhiteSpace(explicitUrl))
    {
        return explicitUrl;
    }

    string? envUrl = Environment.GetEnvironmentVariable("AGENTBOARD_SERVER_URL");
    if (!string.IsNullOrWhiteSpace(envUrl))
    {
        return envUrl;
    }

    try
    {
        UserBoardConfigStore store = new(ReadArgValue(cliArgs, "--user-home"));
        UserBoardConfig cfg = store.Load();
        return $"http://{cfg.ServerHost}:{cfg.ServerPort}";
    }
    catch
    {
        return $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
    }
}

static List<string> BuildLegacySeedDirectories(string? explicitRepoArg, UserBoardConfig userConfig)
{
    List<string> dirs = [];
    if (!string.IsNullOrWhiteSpace(explicitRepoArg))
    {
        try
        {
            dirs.Add(Path.GetFullPath(Path.Combine(explicitRepoArg, BoardCoreConsts.DEFAULT_DATA_RELATIVE_DIR)));
        }
        catch
        {
            // 忽略非法路径。
        }
    }

    foreach (RegisteredRepositoryEntry entry in userConfig.Repositories)
    {
        if (string.IsNullOrWhiteSpace(entry.Path))
        {
            continue;
        }

        try
        {
            dirs.Add(Path.GetFullPath(Path.Combine(entry.Path, BoardCoreConsts.DEFAULT_DATA_RELATIVE_DIR)));
        }
        catch
        {
            // 忽略非法路径。
        }
    }

    return dirs;
}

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

static void WarmupRefreshableAdapterModels(
    HarnessAdapterRegistry registry,
    BoardRepositoryManager repositoryManager,
    BoardChangeNotifier notifier,
    ILogger logger,
    CancellationToken applicationStopping)
{
    List<IHarnessAdapter> targets = registry.GetAll()
        .Where(a => (a is IModelRefreshableHarnessAdapter || a is IProbeableHarnessAdapter) && registry.IsBuiltIn(a.Name))
        .ToList();
    if (targets.Count == 0)
    {
        return;
    }

    _ = Task.Run(async () =>
    {
        foreach (IHarnessAdapter adapter in targets)
        {
            if (applicationStopping.IsCancellationRequested)
            {
                break;
            }

            try
            {
                if (adapter is IProbeableHarnessAdapter probeable)
                {
                    bool wasAvailable = adapter.IsAvailable;
                    using CancellationTokenSource probeCts = CancellationTokenSource.CreateLinkedTokenSource(applicationStopping);
                    probeCts.CancelAfter(TimeSpan.FromSeconds(12));
                    AgentBoard.Adapters.Models.HarnessProbeResult probe =
                        await probeable.ProbeAsync(clearOnFailure: false, probeCts.Token).ConfigureAwait(false);
                    if (probe.Connected != wasAvailable || adapter.IsAvailable != wasAvailable)
                    {
                        repositoryManager.RefreshUserDefaultsOnLoadedContexts();
                        notifier.NotifyChanged($"adapter_probed:{adapter.Name}");
                    }
                }

                if (adapter is IModelRefreshableHarnessAdapter refreshable)
                {
                    using CancellationTokenSource cts = CancellationTokenSource.CreateLinkedTokenSource(applicationStopping);
                    cts.CancelAfter(TimeSpan.FromSeconds(12));
                    IReadOnlyList<AgentBoard.Core.Models.AdapterModelOption> models =
                        await refreshable.RefreshModelsAsync(cts.Token).ConfigureAwait(false);
                    if (models.Count > 0)
                    {
                        notifier.NotifyChanged($"adapter_models_warmed:{adapter.Name}");
                    }
                }
            }
            catch (Exception ex)
            {
                logger.LogDebug(ex, "启动预热运行环境 {AdapterName} 状态/模型列表失败（已忽略）。", adapter.Name);
            }
        }
    }, CancellationToken.None);
}
