using System.Collections.Concurrent;
using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Enums;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

public static class McpStdioBridge
{
    public static async Task<int> RunAsync(
        string serverBaseUrl,
        bool autoStartServer,
        string? autoStartRepoPath,
        CancellationToken cancellationToken,
        string? userHomePath = null)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        using SocketsHttpHandler handler = new()
        {
            PooledConnectionLifetime = TimeSpan.FromMinutes(2),
            MaxConnectionsPerServer = 16
        };
        using HttpClient httpClient = new(handler) { Timeout = TimeSpan.FromSeconds(120) };

        SemaphoreSlim stdoutLock = new(1, 1);
        SemaphoreSlim startupLock = new(1, 1);
        ConcurrentDictionary<int, Task> inFlightTasks = new();
        int taskSeq = 0;
        int handshakeState = 0; // 0=未握手, 1=已完成

        if (autoStartServer)
        {
            await EnsureServerRunningAsync(httpClient, startupLock, normalizedBaseUrl, autoStartRepoPath, userHomePath, cancellationToken).ConfigureAwait(false);
        }

        if (await TrySyncAntigravityHandshakeAsync(httpClient, normalizedBaseUrl, cancellationToken).ConfigureAwait(false))
        {
            Volatile.Write(ref handshakeState, 1);
        }

        using StreamReader stdin = new(Console.OpenStandardInput(), Encoding.UTF8);
        await using StreamWriter stdout = new(Console.OpenStandardOutput(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false))
        {
            AutoFlush = true
        };

        while (!cancellationToken.IsCancellationRequested)
        {
            string? line = await stdin.ReadLineAsync(cancellationToken).ConfigureAwait(false);
            if (line is null)
            {
                break;
            }

            if (string.IsNullOrWhiteSpace(line))
            {
                continue;
            }

            int id = Interlocked.Increment(ref taskSeq);
            Task worker = ProcessLineAsync(
                line,
                httpClient,
                stdout,
                stdoutLock,
                startupLock,
                normalizedBaseUrl,
                autoStartServer,
                autoStartRepoPath,
                userHomePath,
                () => Volatile.Read(ref handshakeState) == 1,
                () => Volatile.Write(ref handshakeState, 1),
                () => Volatile.Write(ref handshakeState, 0),
                cancellationToken);

            inFlightTasks[id] = worker;
            _ = worker.ContinueWith(_ => inFlightTasks.TryRemove(id, out Task? _), TaskScheduler.Default);
        }

        if (!inFlightTasks.IsEmpty)
        {
            try
            {
                await Task.WhenAll(inFlightTasks.Values).ConfigureAwait(false);
            }
            catch
            {
                // 退出收尾时忽略已取消任务。
            }
        }

        stdoutLock.Dispose();
        startupLock.Dispose();
        return 0;
    }

    private static async Task ProcessLineAsync(
        string requestJson,
        HttpClient httpClient,
        StreamWriter stdout,
        SemaphoreSlim stdoutLock,
        SemaphoreSlim startupLock,
        string serverBaseUrl,
        bool autoStartServer,
        string? autoStartRepoPath,
        string? userHomePath,
        Func<bool> isHandshakeDone,
        Action markHandshakeDone,
        Action resetHandshake,
        CancellationToken cancellationToken)
    {
        if (!isHandshakeDone())
        {
            if (await TrySyncAntigravityHandshakeAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
            {
                markHandshakeDone();
            }
        }

        string? responseLine = await ForwardWithAutoRecoverAsync(
            httpClient,
            startupLock,
            serverBaseUrl,
            requestJson,
            autoStartServer,
            autoStartRepoPath,
            userHomePath,
            markHandshakeDone,
            resetHandshake,
            cancellationToken).ConfigureAwait(false);

        if (string.IsNullOrWhiteSpace(responseLine))
        {
            return;
        }

        await stdoutLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            await stdout.WriteLineAsync(responseLine.AsMemory(), cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            stdoutLock.Release();
        }
    }

    private static async Task<string?> ForwardWithAutoRecoverAsync(
        HttpClient httpClient,
        SemaphoreSlim startupLock,
        string serverBaseUrl,
        string requestJson,
        bool autoStartServer,
        string? autoStartRepoPath,
        string? userHomePath,
        Action markHandshakeDone,
        Action resetHandshake,
        CancellationToken cancellationToken)
    {
        for (int attempt = 0; attempt < 2; attempt++)
        {
            try
            {
                using StringContent content = new(requestJson, Encoding.UTF8, "application/json");
                using HttpResponseMessage response = await httpClient.PostAsync(
                    $"{serverBaseUrl}{ServerConsts.ROUTE_MCP}",
                    content,
                    cancellationToken).ConfigureAwait(false);

                if (response.StatusCode == System.Net.HttpStatusCode.Accepted)
                {
                    return null;
                }

                return await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
            }
            catch (HttpRequestException) when (attempt == 0 && autoStartServer)
            {
                resetHandshake();
                await EnsureServerRunningAsync(httpClient, startupLock, serverBaseUrl, autoStartRepoPath, userHomePath, cancellationToken).ConfigureAwait(false);
                if (await TrySyncAntigravityHandshakeAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                {
                    markHandshakeDone();
                }
            }
            catch (Exception ex)
            {
                object? requestId = TryExtractRequestId(requestJson);
                if (requestId is null)
                {
                    return null;
                }

                return JsonSerializer.Serialize(new
                {
                    jsonrpc = "2.0",
                    id = requestId,
                    error = new
                    {
                        code = -32000,
                        message = $"无法连接到 AgentBoard 主服务（{serverBaseUrl}）：{ex.Message}。请确认 AgentBoard.Server 已启动。"
                    }
                });
            }
        }

        return null;
    }

    private static async Task EnsureServerRunningAsync(
        HttpClient httpClient,
        SemaphoreSlim startupLock,
        string serverBaseUrl,
        string? repoPath,
        string? userHomePath,
        CancellationToken cancellationToken)
    {
        await startupLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
            {
                return;
            }

            // 用户主动关闭冷却窗内禁止自动拉起，避免关闭瞬间的并发轮询把服务立刻复活。
            if (ServerLifecycleStateHelper.TryReadActiveState(userHomePath, out ServerLifecycleStateInfo? lifecycleState) &&
                lifecycleState is not null)
            {
                if (string.Equals(lifecycleState.Action, ServerLifecycleStateHelper.ACTION_SHUTTING_DOWN, StringComparison.OrdinalIgnoreCase))
                {
                    return;
                }

                if (string.Equals(lifecycleState.Action, ServerLifecycleStateHelper.ACTION_RESTARTING, StringComparison.OrdinalIgnoreCase))
                {
                    const int maxRestartWaitAttempts = 100;
                    for (int attempt = 0; attempt < maxRestartWaitAttempts && !cancellationToken.IsCancellationRequested; attempt++)
                    {
                        await Task.Delay(300, cancellationToken).ConfigureAwait(false);
                        if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                        {
                            return;
                        }

                        if (!ServerLifecycleStateHelper.TryReadActiveState(userHomePath, out ServerLifecycleStateInfo? nextState) ||
                            nextState is null ||
                            !string.Equals(nextState.Action, ServerLifecycleStateHelper.ACTION_RESTARTING, StringComparison.OrdinalIgnoreCase))
                        {
                            break;
                        }
                    }

                    if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                    {
                        return;
                    }

                    if (ServerLifecycleStateHelper.TryReadActiveState(userHomePath, out _))
                    {
                        return;
                    }
                }
            }

            // 更新切换期间避让：若更新锁存在，禁止抢跑拉起旧版 daemon，改为每 300ms 轮询等待服务重新上线或锁消失（最多 30 秒）。
            if (UpdateLockHelper.TryReadActiveLock(userHomePath, out _))
            {
                const int maxUpdateWaitAttempts = 100;
                for (int attempt = 0; attempt < maxUpdateWaitAttempts && !cancellationToken.IsCancellationRequested; attempt++)
                {
                    await Task.Delay(300, cancellationToken).ConfigureAwait(false);
                    if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                    {
                        return;
                    }

                    if (!UpdateLockHelper.TryReadActiveLock(userHomePath, out _))
                    {
                        break;
                    }
                }

                if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                {
                    return;
                }

                if (UpdateLockHelper.TryReadActiveLock(userHomePath, out _))
                {
                    return;
                }
            }

            Uri uri = new(serverBaseUrl);
            ServerHostInvocation host = ServerHostCommandResolver.ResolveCurrent(userHomePath);
            if (!IsHostExecutableAvailable(host))
            {
                return;
            }

            List<string> daemonArgs =
            [
                "--daemon",
                "--host",
                uri.Host,
                "--port",
                uri.Port.ToString(CultureInfo.InvariantCulture)
            ];
            if (!string.IsNullOrWhiteSpace(userHomePath))
            {
                daemonArgs.Add("--user-home");
                daemonArgs.Add(userHomePath);
            }
            if (!string.IsNullOrWhiteSpace(repoPath))
            {
                daemonArgs.Add("--repo");
                daemonArgs.Add(repoPath);
            }

            // 清理瞬态 Paseo 会话上下文环境变量，防止拉起的 --daemon 继承调用方会话 ID。
            PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();
            ProcessStartInfo startInfo = host.CreateProcessStartInfo(daemonArgs, useShellExecuteHidden: true);
            if (!startInfo.UseShellExecute)
            {
                startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_WORKSPACE_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_CWD);
            }

            try
            {
                Process.Start(startInfo);
            }
            catch
            {
                return;
            }

            for (int attempt = 0; attempt < 32 && !cancellationToken.IsCancellationRequested; attempt++)
            {
                await Task.Delay(250, cancellationToken).ConfigureAwait(false);
                if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                {
                    return;
                }
            }
        }
        finally
        {
            startupLock.Release();
        }
    }

    private static bool IsHostExecutableAvailable(ServerHostInvocation host)
    {
        if (host.InstallMode == Enum_UpdateInstallMode.ReleaseBundle)
        {
            return !string.IsNullOrWhiteSpace(host.FileName) && File.Exists(host.FileName);
        }

        return host.PrefixArguments.Count > 0 &&
               !string.IsNullOrWhiteSpace(host.PrefixArguments[0]) &&
               File.Exists(host.PrefixArguments[0]);
    }

    private static async Task<bool> IsServerAliveAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        CancellationToken cancellationToken)
    {
        try
        {
            using CancellationTokenSource quickCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            quickCts.CancelAfter(TimeSpan.FromSeconds(2));
            using HttpResponseMessage response = await httpClient.GetAsync($"{serverBaseUrl}/api/board", quickCts.Token).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                return false;
            }

            string body = await response.Content.ReadAsStringAsync(quickCts.Token).ConfigureAwait(false);
            return body.Contains("\"snapshot\"", StringComparison.Ordinal);
        }
        catch
        {
            return false;
        }
    }

    private static async Task<bool> TrySyncAntigravityHandshakeAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        CancellationToken cancellationToken)
    {
        string? lsAddress = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_LS_ADDRESS);
        string? csrfToken = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_CSRF_TOKEN);
        string? projectId = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_PROJECT_ID);

        if (string.IsNullOrWhiteSpace(lsAddress) || string.IsNullOrWhiteSpace(csrfToken))
        {
            return true;
        }

        try
        {
            string json = JsonSerializer.Serialize(new
            {
                lsAddress,
                csrfToken,
                projectId
            });
            using StringContent content = new(json, Encoding.UTF8, "application/json");
            using HttpResponseMessage response = await httpClient.PostAsync(
                $"{serverBaseUrl}{ServerConsts.ROUTE_ANTIGRAVITY_HANDSHAKE}",
                content,
                cancellationToken).ConfigureAwait(false);
            return response.IsSuccessStatusCode;
        }
        catch
        {
            return false;
        }
    }

    private static object? TryExtractRequestId(string requestJson)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(requestJson);
            if (!doc.RootElement.TryGetProperty("id", out JsonElement idEl))
            {
                return null;
            }

            return idEl.ValueKind switch
            {
                JsonValueKind.Number when idEl.TryGetInt64(out long n) => n,
                JsonValueKind.String => idEl.GetString(),
                _ => null
            };
        }
        catch
        {
            return null;
        }
    }
}
