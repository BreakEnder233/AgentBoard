using System.Collections;
using System.Diagnostics;
using System.Globalization;
using System.Text.Json;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

internal sealed record ResolvedServerLaunch(string FileName, IReadOnlyList<string> PrefixArguments);

/// <summary>
/// 跨进程防惊群守护进程自动拉起器：
/// 1) 严格避让 lifecycle-state.json（ShuttingDown/Restarting）与 updates/updating.lock；
/// 2) 获取跨进程文件锁 ~/.agentboard/.daemon-start.lock 后双检 GET /api/system/status；
/// 3) 按优先级探测 Server 产物并在拉起前清理 PASEO_* 与 AGENTBOARD_* 会话变量防污染。
/// </summary>
internal static class ServerAutoStarter
{
    private const int MaxLifecycleWaitAttempts = 100; // 100 * 300ms = 30s
    private const int MaxStartLockWaitMs = 20_000;
    private const int MaxReadyPollAttempts = 40; // 40 * 250ms = 10s

    private static readonly string[] ServerExeCandidates = OperatingSystem.IsWindows()
        ? ["AgentBoard.Server.exe", "AgentBoard.Server.dll"]
        : ["AgentBoard.Server", "AgentBoard.Server.dll"];

    private static readonly string[] ClearedExactEnvVars =
    [
        ProtocolConsts.ENV_TASK_ID,
        ProtocolConsts.ENV_REPO_ID,
        ProtocolConsts.ENV_ROLE,
        ProtocolConsts.ENV_TOOL_PROFILE,
        ProtocolConsts.ENV_SESSION_ID,
        ProtocolConsts.ENV_SERVER_URL,
        ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID,
        ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID
    ];

    public static async Task<bool> IsServerAliveAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        CancellationToken cancellationToken,
        int timeoutMs = 1500)
    {
        try
        {
            using CancellationTokenSource cts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            cts.CancelAfter(TimeSpan.FromMilliseconds(timeoutMs));
            using HttpResponseMessage resp = await httpClient
                .GetAsync($"{serverBaseUrl.TrimEnd('/')}{ProtocolConsts.ROUTE_SYSTEM_STATUS}", cts.Token)
                .ConfigureAwait(false);
            return resp.IsSuccessStatusCode;
        }
        catch
        {
            return false;
        }
    }

    public static async Task<bool> EnsureServerRunningAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        string userHomeDirectory,
        CancellationToken cancellationToken)
    {
        if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
        {
            return true;
        }

        // 1. 锁前先做生命周期与更新锁避让，避免在停机/热更新瞬间排队抢锁
        if (!await CheckLifecycleAndUpdateLocksAsync(httpClient, serverBaseUrl, userHomeDirectory, cancellationToken).ConfigureAwait(false))
        {
            return await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false);
        }

        Directory.CreateDirectory(userHomeDirectory);
        string lockPath = Path.Combine(userHomeDirectory, ProtocolConsts.DAEMON_START_LOCK_FILE_NAME);

        // 2. 获取跨进程排他文件锁防惊群（等待锁期间若其他进程已拉起成功则直接返回）
        using FileStream? lockStream = await AcquireCrossProcessLockAsync(
            lockPath,
            httpClient,
            serverBaseUrl,
            cancellationToken).ConfigureAwait(false);

        if (lockStream is null)
        {
            return await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false);
        }

        // 3. 持锁后双检 GET /api/system/status
        if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
        {
            return true;
        }

        // 4. 持锁后再复检生命周期状态与更新锁
        if (!await CheckLifecycleAndUpdateLocksAsync(httpClient, serverBaseUrl, userHomeDirectory, cancellationToken).ConfigureAwait(false))
        {
            return await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false);
        }

        if (!Uri.TryCreate(serverBaseUrl, UriKind.Absolute, out Uri? serverUri))
        {
            return false;
        }

        ResolvedServerLaunch? launch = ResolveServerLaunch(userHomeDirectory);
        if (launch is null)
        {
            return false;
        }

        List<string> daemonArgs =
        [
            "--daemon",
            "--host",
            serverUri.Host,
            "--port",
            serverUri.Port.ToString(CultureInfo.InvariantCulture),
            "--user-home",
            userHomeDirectory
        ];

        if (!StartDetachedDaemon(launch, daemonArgs))
        {
            return false;
        }

        for (int attempt = 0; attempt < MaxReadyPollAttempts && !cancellationToken.IsCancellationRequested; attempt++)
        {
            await Task.Delay(250, cancellationToken).ConfigureAwait(false);
            if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
            {
                return true;
            }
        }

        return false;
    }

    /// <summary>
    /// 返回 true 表示允许尝试拉起守护进程；返回 false 表示当前处于 ShuttingDown / 更新中或重启期间已恢复/仍受限，禁止拉起。
    /// </summary>
    internal static async Task<bool> CheckLifecycleAndUpdateLocksAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        string userHomeDirectory,
        CancellationToken cancellationToken)
    {
        if (TryReadActiveLifecycleState(userHomeDirectory, out LifecycleStateDto? state) && state is not null)
        {
            if (string.Equals(state.Action, ProtocolConsts.LIFECYCLE_ACTION_SHUTTING_DOWN, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            if (string.Equals(state.Action, ProtocolConsts.LIFECYCLE_ACTION_RESTARTING, StringComparison.OrdinalIgnoreCase))
            {
                for (int attempt = 0; attempt < MaxLifecycleWaitAttempts && !cancellationToken.IsCancellationRequested; attempt++)
                {
                    await Task.Delay(300, cancellationToken).ConfigureAwait(false);
                    if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                    {
                        return false;
                    }

                    if (!TryReadActiveLifecycleState(userHomeDirectory, out LifecycleStateDto? next) ||
                        next is null ||
                        !string.Equals(next.Action, ProtocolConsts.LIFECYCLE_ACTION_RESTARTING, StringComparison.OrdinalIgnoreCase))
                    {
                        break;
                    }
                }

                if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                {
                    return false;
                }

                if (TryReadActiveLifecycleState(userHomeDirectory, out _))
                {
                    return false;
                }
            }
        }

        if (TryReadActiveUpdateLock(userHomeDirectory, out _))
        {
            for (int attempt = 0; attempt < MaxLifecycleWaitAttempts && !cancellationToken.IsCancellationRequested; attempt++)
            {
                await Task.Delay(300, cancellationToken).ConfigureAwait(false);
                if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                {
                    return false;
                }

                if (!TryReadActiveUpdateLock(userHomeDirectory, out _))
                {
                    break;
                }
            }

            if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
            {
                return false;
            }

            if (TryReadActiveUpdateLock(userHomeDirectory, out _))
            {
                return false;
            }
        }

        return true;
    }

    internal static bool TryReadActiveLifecycleState(string userHomeDirectory, out LifecycleStateDto? state)
    {
        state = null;
        string statePath = Path.Combine(userHomeDirectory, ProtocolConsts.LIFECYCLE_STATE_FILE_NAME);
        if (!File.Exists(statePath))
        {
            return false;
        }

        try
        {
            string raw = File.ReadAllText(statePath);
            LifecycleStateDto? parsed = JsonSerializer.Deserialize(raw, CliProtocolJsonContext.Default.LifecycleStateDto);
            if (parsed is null ||
                string.IsNullOrWhiteSpace(parsed.Action) ||
                string.IsNullOrWhiteSpace(parsed.Token) ||
                parsed.ExpiresAtUtc <= DateTimeOffset.UtcNow)
            {
                return false;
            }

            state = parsed;
            return true;
        }
        catch
        {
            return false;
        }
    }

    internal static bool TryReadActiveUpdateLock(string userHomeDirectory, out UpdateLockDto? lockInfo)
    {
        lockInfo = null;
        string lockPath = Path.Combine(userHomeDirectory, ProtocolConsts.UPDATES_SUBDIR, ProtocolConsts.UPDATING_LOCK_FILE_NAME);
        if (!File.Exists(lockPath))
        {
            return false;
        }

        try
        {
            string raw = File.ReadAllText(lockPath);
            UpdateLockDto? parsed = JsonSerializer.Deserialize(raw, CliProtocolJsonContext.Default.UpdateLockDto);
            if (parsed is null ||
                string.IsNullOrWhiteSpace(parsed.Token) ||
                parsed.ExpiresAtUtc <= DateTimeOffset.UtcNow)
            {
                return false;
            }

            lockInfo = parsed;
            return true;
        }
        catch
        {
            return false;
        }
    }

    private static async Task<FileStream?> AcquireCrossProcessLockAsync(
        string lockPath,
        HttpClient httpClient,
        string serverBaseUrl,
        CancellationToken cancellationToken)
    {
        Stopwatch sw = Stopwatch.StartNew();
        while (sw.ElapsedMilliseconds < MaxStartLockWaitMs && !cancellationToken.IsCancellationRequested)
        {
            try
            {
                return new FileStream(
                    lockPath,
                    FileMode.OpenOrCreate,
                    FileAccess.ReadWrite,
                    FileShare.None,
                    bufferSize: 1,
                    FileOptions.None);
            }
            catch (IOException)
            {
                // 锁正由并发进程持有：先探测服务是否已经就绪，避免无谓等待
                if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken, timeoutMs: 800).ConfigureAwait(false))
                {
                    return null;
                }

                await Task.Delay(120, cancellationToken).ConfigureAwait(false);
            }
            catch (UnauthorizedAccessException)
            {
                if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken, timeoutMs: 800).ConfigureAwait(false))
                {
                    return null;
                }

                await Task.Delay(120, cancellationToken).ConfigureAwait(false);
            }
        }

        return null;
    }

    /// <summary>
    /// 按严格优先级探测 Server 启动命令：
    /// 1) $AGENTBOARD_SERVER_BIN
    /// 2) ../server/（相对 CLI 所在目录）
    /// 3) ~/.agentboard/app/current/server/（及 app/current/ 兼容）
    /// 4) ~/.agentboard/server-host.json
    /// 5) 源码构建产物（向上查找 Src/AgentBoard.Server/bin/{Release|Debug}/net10.0）
    /// </summary>
    internal static ResolvedServerLaunch? ResolveServerLaunch(string userHomeDirectory)
    {
        // 1. $AGENTBOARD_SERVER_BIN
        string? envBin = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_SERVER_BIN);
        if (!string.IsNullOrWhiteSpace(envBin))
        {
            ResolvedServerLaunch? fromEnv = ResolveFromFileOrDirectory(envBin.Trim());
            if (fromEnv is not null)
            {
                return fromEnv;
            }
        }

        // 2. ../server/（相对 CLI 二进制目录）
        string baseDir = AppContext.BaseDirectory.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string? parentDir = Directory.GetParent(baseDir)?.FullName;
        if (!string.IsNullOrWhiteSpace(parentDir))
        {
            ResolvedServerLaunch? sibling = ResolveFromDirectory(Path.Combine(parentDir, "server"));
            if (sibling is not null)
            {
                return sibling;
            }
        }

        // 3. <userHome>/app/current/server/ (及 <userHome>/app/current/)
        ResolvedServerLaunch? installed = ResolveFromDirectory(Path.Combine(userHomeDirectory, "app", "current", "server"))
            ?? ResolveFromDirectory(Path.Combine(userHomeDirectory, "app", "current"));
        if (installed is not null)
        {
            return installed;
        }

        // 4. <userHome>/server-host.json
        string hostJsonPath = Path.Combine(userHomeDirectory, ProtocolConsts.SERVER_HOST_FILE_NAME);
        if (File.Exists(hostJsonPath))
        {
            try
            {
                string raw = File.ReadAllText(hostJsonPath);
                ServerHostDescriptor? desc = JsonSerializer.Deserialize(raw, CliProtocolJsonContext.Default.ServerHostDescriptor);
                if (desc is not null && !string.IsNullOrWhiteSpace(desc.ExecutablePath))
                {
                    string exe = desc.ExecutablePath.Trim();
                    string[] prefix = desc.PrefixArguments ?? [];
                    bool available = File.Exists(exe) ||
                        (string.Equals(exe, "dotnet", StringComparison.OrdinalIgnoreCase) &&
                         prefix.Length > 0 &&
                         File.Exists(prefix[0]));
                    if (available)
                    {
                        return new ResolvedServerLaunch(exe, prefix);
                    }
                }
            }
            catch
            {
                // 忽略损坏的 server-host.json
            }
        }

        // 5. 源码构建产物探测
        foreach (string startDir in new[] { baseDir, TryGetCurrentDirectory() }.Where(static d => !string.IsNullOrWhiteSpace(d))!)
        {
            string? cursor = startDir;
            for (int depth = 0; depth < 8 && !string.IsNullOrWhiteSpace(cursor); depth++)
            {
                string serverProjectDir = Path.Combine(cursor, "Src", "AgentBoard.Server");
                if (Directory.Exists(serverProjectDir))
                {
                    foreach (string config in new[] { "Release", "Debug" })
                    {
                        string binDir = Path.Combine(serverProjectDir, "bin", config, "net10.0");
                        ResolvedServerLaunch? found = ResolveFromDirectory(binDir);
                        if (found is not null)
                        {
                            return found;
                        }
                    }
                }

                cursor = Directory.GetParent(cursor)?.FullName;
            }
        }

        return null;
    }

    private static ResolvedServerLaunch? ResolveFromFileOrDirectory(string path)
    {
        if (File.Exists(path))
        {
            string fullPath = Path.GetFullPath(path);
            if (fullPath.EndsWith(".dll", StringComparison.OrdinalIgnoreCase))
            {
                return new ResolvedServerLaunch("dotnet", [fullPath]);
            }

            return new ResolvedServerLaunch(fullPath, []);
        }

        if (Directory.Exists(path))
        {
            return ResolveFromDirectory(path);
        }

        return null;
    }

    private static ResolvedServerLaunch? ResolveFromDirectory(string dir)
    {
        if (!Directory.Exists(dir))
        {
            return null;
        }

        foreach (string candidate in ServerExeCandidates)
        {
            string full = Path.Combine(dir, candidate);
            if (File.Exists(full))
            {
                if (full.EndsWith(".dll", StringComparison.OrdinalIgnoreCase))
                {
                    return new ResolvedServerLaunch("dotnet", [full]);
                }

                return new ResolvedServerLaunch(full, []);
            }
        }

        return null;
    }

    private static string? TryGetCurrentDirectory()
    {
        try
        {
            return Directory.GetCurrentDirectory();
        }
        catch
        {
            return null;
        }
    }

    private static bool StartDetachedDaemon(ResolvedServerLaunch launch, IReadOnlyList<string> daemonArgs)
    {
        List<string> allArgs = new(launch.PrefixArguments.Count + daemonArgs.Count);
        allArgs.AddRange(launch.PrefixArguments);
        allArgs.AddRange(daemonArgs);

        if (OperatingSystem.IsWindows())
        {
            // Windows 使用 UseShellExecute=true + Hidden，确保守护进程彻底脱离 CLI 重定向管道；
            // 拉起前后临时清空并还原需隔离的环境变量，确保子进程绝不继承 PASEO_* 或当前工单上下文。
            Dictionary<string, string?> saved = StripTransientProcessEnvVars();
            try
            {
                ProcessStartInfo psi = new()
                {
                    FileName = launch.FileName,
                    Arguments = string.Join(' ', allArgs.Select(QuoteWindowsArg)),
                    UseShellExecute = true,
                    WindowStyle = ProcessWindowStyle.Hidden
                };
                using Process? proc = Process.Start(psi);
                return proc is not null;
            }
            catch
            {
                return false;
            }
            finally
            {
                RestoreProcessEnvVars(saved);
            }
        }

        try
        {
            ProcessStartInfo psi = new()
            {
                FileName = launch.FileName,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardInput = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            foreach (string arg in allArgs)
            {
                psi.ArgumentList.Add(arg);
            }

            List<string> keysToRemove = [];
            foreach (string key in psi.Environment.Keys)
            {
                if (ShouldStripEnvVar(key))
                {
                    keysToRemove.Add(key);
                }
            }

            foreach (string key in keysToRemove)
            {
                psi.Environment.Remove(key);
            }

            using Process? proc = Process.Start(psi);
            if (proc is null)
            {
                return false;
            }

            try
            {
                proc.StandardInput.Close();
                proc.StandardOutput.Close();
                proc.StandardError.Close();
            }
            catch
            {
                // 忽略流关闭异常
            }

            return true;
        }
        catch
        {
            return false;
        }
    }

    internal static bool ShouldStripEnvVar(string key)
    {
        if (string.IsNullOrWhiteSpace(key))
        {
            return false;
        }

        if (key.StartsWith("PASEO_", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        foreach (string exact in ClearedExactEnvVars)
        {
            if (string.Equals(key, exact, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private static Dictionary<string, string?> StripTransientProcessEnvVars()
    {
        Dictionary<string, string?> saved = new(StringComparer.OrdinalIgnoreCase);
        foreach (DictionaryEntry entry in Environment.GetEnvironmentVariables())
        {
            string? key = entry.Key as string;
            if (key is not null && ShouldStripEnvVar(key))
            {
                saved[key] = entry.Value as string;
                Environment.SetEnvironmentVariable(key, null);
            }
        }

        return saved;
    }

    private static void RestoreProcessEnvVars(Dictionary<string, string?> saved)
    {
        foreach (KeyValuePair<string, string?> kv in saved)
        {
            Environment.SetEnvironmentVariable(kv.Key, kv.Value);
        }
    }

    internal static string QuoteWindowsArg(string arg)
    {
        if (string.IsNullOrEmpty(arg))
        {
            return "\"\"";
        }

        bool needsQuotes = false;
        foreach (char c in arg)
        {
            if (char.IsWhiteSpace(c) || c == '"')
            {
                needsQuotes = true;
                break;
            }
        }

        if (!needsQuotes)
        {
            return arg;
        }

        // 标准 Windows CommandLineToArgvW 转义规则：
        // 仅加倍紧邻双引号或位于闭合引号之前的连续反斜杠，保留 UNC 与普通路径中的反斜杠。
        System.Text.StringBuilder sb = new(arg.Length + 8);
        sb.Append('"');
        int pendingBackslashes = 0;
        foreach (char c in arg)
        {
            if (c == '\\')
            {
                pendingBackslashes++;
            }
            else if (c == '"')
            {
                sb.Append('\\', pendingBackslashes * 2 + 1);
                sb.Append('"');
                pendingBackslashes = 0;
            }
            else
            {
                if (pendingBackslashes > 0)
                {
                    sb.Append('\\', pendingBackslashes);
                    pendingBackslashes = 0;
                }

                sb.Append(c);
            }
        }

        if (pendingBackslashes > 0)
        {
            sb.Append('\\', pendingBackslashes * 2);
        }

        sb.Append('"');
        return sb.ToString();
    }
}
