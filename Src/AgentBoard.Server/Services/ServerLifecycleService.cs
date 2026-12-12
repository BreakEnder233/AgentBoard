using System.Diagnostics;
using System.Globalization;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Server.Services;

public sealed record ServerRuntimeMetadata(
    string Host,
    int Port,
    bool IsDaemon,
    string? ExplicitRepoPath,
    string? ExplicitConfigPath,
    DateTimeOffset StartedAtUtc)
{
    public string ServerUrl => $"http://{Host}:{Port}";
}

public sealed class SystemStatusPayload
{
    public string BootId { get; set; } = string.Empty;
    public int Pid { get; set; }
    public DateTimeOffset StartedAtUtc { get; set; }
    public string Host { get; set; } = BoardCoreConsts.DEFAULT_HOST;
    public int Port { get; set; } = BoardCoreConsts.DEFAULT_PORT;
    public string ServerUrl { get; set; } = string.Empty;
    public bool IsDaemon { get; set; }
    public Enum_UpdateInstallMode InstallMode { get; set; } = Enum_UpdateInstallMode.GitSource;
    public string Version { get; set; } = string.Empty;
    public int LoadedRepositoryCount { get; set; }
    public int RunningTaskCount { get; set; }
    public int ActiveMergeCount { get; set; }
    public int ActiveTestCount { get; set; }
    public bool IsUpdating { get; set; }
    public string? PendingAction { get; set; }
}

public sealed class SystemControlResult
{
    public bool Accepted { get; set; }
    public string Action { get; set; } = string.Empty;
    public string BootId { get; set; } = string.Empty;
    public int Pid { get; set; }
    public string Message { get; set; } = string.Empty;
}

/// <summary>
/// 管理系统状态查询、主动重启与优雅关闭（复用当前宿主命令解析器，兼容 ReleaseBundle 与 GitSource）。
/// </summary>
public sealed class ServerLifecycleService
{
    private static readonly TimeSpan RestartLockTtl = TimeSpan.FromSeconds(60);
    private static readonly TimeSpan ShutdownCooldownTtl = TimeSpan.FromSeconds(15);
    private static readonly TimeSpan StopDelay = TimeSpan.FromMilliseconds(200);
    private static readonly TimeSpan HardExitFallbackDelay = TimeSpan.FromSeconds(6);

    private readonly ServerRuntimeMetadata _runtimeMetadata;
    private readonly UserBoardConfigStore _userConfigStore;
    private readonly BoardRepositoryManager _repoManager;
    private readonly UpdateService _updateService;
    private readonly IHostApplicationLifetime _lifetime;
    private readonly ILogger<ServerLifecycleService> _logger;
    private readonly Action _stopApplicationAction;
    private readonly Action<string> _launchRestartHelperAction;
    private readonly bool _enableHardExitFallback;
    private readonly Lock _stateLock = new();

    private string? _pendingAction;

    public ServerLifecycleService(
        ServerRuntimeMetadata runtimeMetadata,
        UserBoardConfigStore userConfigStore,
        BoardRepositoryManager repoManager,
        UpdateService updateService,
        IHostApplicationLifetime lifetime,
        ILogger<ServerLifecycleService> logger,
        Action? stopApplicationAction = null,
        Action<string>? launchRestartHelperAction = null,
        bool enableHardExitFallback = true)
    {
        _runtimeMetadata = runtimeMetadata;
        _userConfigStore = userConfigStore;
        _repoManager = repoManager;
        _updateService = updateService;
        _lifetime = lifetime;
        _logger = logger;
        _stopApplicationAction = stopApplicationAction ?? (() => _lifetime.StopApplication());
        _launchRestartHelperAction = launchRestartHelperAction ?? LaunchRestartHelperProcess;
        _enableHardExitFallback = enableHardExitFallback;
    }

    public SystemStatusPayload GetStatus()
    {
        UpdateStatusPayload updateStatus = _updateService.GetStatus();
        IReadOnlyList<BoardRepositoryContext> loadedContexts = _repoManager.GetAllLoadedContexts();

        int runningTaskCount = 0;
        int activeMergeCount = 0;
        int activeTestCount = 0;

        foreach (BoardRepositoryContext ctx in loadedContexts)
        {
            if (ctx.RuntimeController.ActiveMergeTaskId.HasValue)
            {
                activeMergeCount++;
            }

            activeTestCount += ctx.TestQueueService.GetSnapshot().ActiveCount;

            try
            {
                IReadOnlyList<TaskItem> tasks = ctx.TaskRepository.GetAllTasks();
                foreach (TaskItem task in tasks)
                {
                    if (!task.IsArchived && task.Status is Enum_TaskStatus.Planning or Enum_TaskStatus.Running or Enum_TaskStatus.MergeQueued)
                    {
                        runningTaskCount++;
                    }
                }
            }
            catch
            {
                // 忽略单仓统计读取异常，避免阻断系统控制查询。
            }
        }

        bool isUpdating = IsUpdateInProgress(updateStatus);
        string? pendingAction;
        lock (_stateLock)
        {
            pendingAction = _pendingAction;
        }

        return new SystemStatusPayload
        {
            BootId = updateStatus.BootId,
            Pid = Environment.ProcessId,
            StartedAtUtc = _runtimeMetadata.StartedAtUtc,
            Host = _runtimeMetadata.Host,
            Port = _runtimeMetadata.Port,
            ServerUrl = _runtimeMetadata.ServerUrl,
            IsDaemon = _runtimeMetadata.IsDaemon,
            InstallMode = updateStatus.InstallMode,
            Version = updateStatus.CurrentVersion,
            LoadedRepositoryCount = loadedContexts.Count,
            RunningTaskCount = runningTaskCount,
            ActiveMergeCount = activeMergeCount,
            ActiveTestCount = activeTestCount,
            IsUpdating = isUpdating,
            PendingAction = pendingAction
        };
    }

    public SystemControlResult RequestRestart()
    {
        UpdateStatusPayload updateStatus = _updateService.GetStatus();
        if (IsUpdateInProgress(updateStatus))
        {
            throw new InvalidOperationException("当前正在执行软件更新，请等待更新完成后再重启 AgentBoard。");
        }

        string token;
        lock (_stateLock)
        {
            if (string.Equals(_pendingAction, ServerLifecycleStateHelper.ACTION_SHUTTING_DOWN, StringComparison.Ordinal))
            {
                throw new InvalidOperationException("AgentBoard 正在关闭中，无法同时执行重启。");
            }

            if (string.Equals(_pendingAction, ServerLifecycleStateHelper.ACTION_RESTARTING, StringComparison.Ordinal))
            {
                return new SystemControlResult
                {
                    Accepted = true,
                    Action = "restart",
                    BootId = updateStatus.BootId,
                    Pid = Environment.ProcessId,
                    Message = "AgentBoard 正在重启中，请稍候自动重连..."
                };
            }

            _pendingAction = ServerLifecycleStateHelper.ACTION_RESTARTING;
            token = Guid.NewGuid().ToString("N");
        }

        try
        {
            ServerLifecycleStateHelper.WriteState(
                _userConfigStore.UserHomeDirectory,
                ServerLifecycleStateHelper.ACTION_RESTARTING,
                token,
                RestartLockTtl);

            _launchRestartHelperAction(token);
        }
        catch (Exception ex)
        {
            lock (_stateLock)
            {
                _pendingAction = null;
            }

            ServerLifecycleStateHelper.ClearState(_userConfigStore.UserHomeDirectory, token);
            _logger.LogError(ex, "启动 AgentBoard 重启辅助进程失败。");
            throw new InvalidOperationException($"启动重启辅助进程失败：{ex.Message}", ex);
        }

        _logger.LogInformation(
            "收到主动重启请求，已拉起重启辅助进程（Pid={Pid}, ServerUrl={ServerUrl}），即将优雅停机。",
            Environment.ProcessId,
            _runtimeMetadata.ServerUrl);

        ScheduleGracefulStop("restart");

        return new SystemControlResult
        {
            Accepted = true,
            Action = "restart",
            BootId = updateStatus.BootId,
            Pid = Environment.ProcessId,
            Message = "已触发重启，服务将在数秒内重新上线。"
        };
    }

    public SystemControlResult RequestShutdown()
    {
        UpdateStatusPayload updateStatus = _updateService.GetStatus();
        if (IsUpdateInProgress(updateStatus))
        {
            throw new InvalidOperationException("当前正在执行软件更新，请等待更新完成后再关闭 AgentBoard。");
        }

        string token;
        lock (_stateLock)
        {
            if (string.Equals(_pendingAction, ServerLifecycleStateHelper.ACTION_RESTARTING, StringComparison.Ordinal))
            {
                throw new InvalidOperationException("AgentBoard 正在重启中，无法同时执行关闭。");
            }

            if (string.Equals(_pendingAction, ServerLifecycleStateHelper.ACTION_SHUTTING_DOWN, StringComparison.Ordinal))
            {
                return new SystemControlResult
                {
                    Accepted = true,
                    Action = "shutdown",
                    BootId = updateStatus.BootId,
                    Pid = Environment.ProcessId,
                    Message = "AgentBoard 正在关闭中..."
                };
            }

            _pendingAction = ServerLifecycleStateHelper.ACTION_SHUTTING_DOWN;
            token = Guid.NewGuid().ToString("N");
        }

        try
        {
            ServerLifecycleStateHelper.WriteState(
                _userConfigStore.UserHomeDirectory,
                ServerLifecycleStateHelper.ACTION_SHUTTING_DOWN,
                token,
                ShutdownCooldownTtl);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "写入关闭冷却状态文件失败，将继续执行关闭流程。");
        }

        _logger.LogInformation(
            "收到主动关闭请求（Pid={Pid}, ServerUrl={ServerUrl}），即将优雅停机。",
            Environment.ProcessId,
            _runtimeMetadata.ServerUrl);

        ScheduleGracefulStop("shutdown");

        return new SystemControlResult
        {
            Accepted = true,
            Action = "shutdown",
            BootId = updateStatus.BootId,
            Pid = Environment.ProcessId,
            Message = "已发送关闭指令，AgentBoard 服务即将停止。"
        };
    }

    private bool IsUpdateInProgress(UpdateStatusPayload status)
    {
        if (status.State is not Enum_UpdateOperationState.Idle and not Enum_UpdateOperationState.Failed)
        {
            return true;
        }

        return UpdateLockHelper.TryReadActiveLock(_userConfigStore.UserHomeDirectory, out _);
    }

    private void LaunchRestartHelperProcess(string lockToken)
    {
        ServerHostInvocation host = ServerHostCommandResolver.ResolveCurrent(_userConfigStore.UserHomeDirectory);
        List<string> args =
        [
            "--restart-server",
            "--old-pid",
            Environment.ProcessId.ToString(CultureInfo.InvariantCulture),
            "--host",
            _runtimeMetadata.Host,
            "--port",
            _runtimeMetadata.Port.ToString(CultureInfo.InvariantCulture),
            "--user-home",
            _userConfigStore.UserHomeDirectory,
            "--lock-token",
            lockToken
        ];

        if (!string.IsNullOrWhiteSpace(_runtimeMetadata.ExplicitRepoPath))
        {
            args.Add("--repo");
            args.Add(_runtimeMetadata.ExplicitRepoPath);
        }

        if (!string.IsNullOrWhiteSpace(_runtimeMetadata.ExplicitConfigPath))
        {
            args.Add("--config");
            args.Add(_runtimeMetadata.ExplicitConfigPath);
        }

        PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();
        ProcessStartInfo startInfo = host.CreateProcessStartInfo(args, useShellExecuteHidden: true);
        if (!startInfo.UseShellExecute)
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_ID);
            startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_WORKSPACE_ID);
            startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_CWD);
        }

        Process? proc = Process.Start(startInfo);
        if (proc is null)
        {
            throw new InvalidOperationException("操作系统未返回重启辅助进程句柄。");
        }
    }

    private void ScheduleGracefulStop(string action)
    {
        _ = Task.Run(async () =>
        {
            try
            {
                await Task.Delay(StopDelay).ConfigureAwait(false);
                _stopApplicationAction();
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "触发优雅停机失败（action={Action}）。", action);
            }

            if (_enableHardExitFallback)
            {
                await Task.Delay(HardExitFallbackDelay).ConfigureAwait(false);
                Environment.Exit(0);
            }
        }, CancellationToken.None);
    }
}
