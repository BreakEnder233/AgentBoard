using System.Collections.Concurrent;
using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Enums;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// McpStdioBridge 会话状态：缓存首包 initialize 原文与当前 Mcp-Session-Id，
/// 配合 startupLock 双检实现热更新断连与 404/SESSION_EXPIRED 无感防惊群自愈。
/// </summary>
public sealed class McpBridgeSessionState
{
    private string? _cachedInitializeRequestJson;
    private string? _currentSessionId;
    private int _replayCount;

    public string? CachedInitializeRequestJson => Volatile.Read(ref _cachedInitializeRequestJson);
    public string? CurrentSessionId => Volatile.Read(ref _currentSessionId);
    public int ReplayCount => Volatile.Read(ref _replayCount);
    public bool HasCachedInitialize => !string.IsNullOrWhiteSpace(CachedInitializeRequestJson);

    public void CacheInitializeRequest(string requestJson)
    {
        if (!string.IsNullOrWhiteSpace(requestJson))
        {
            Volatile.Write(ref _cachedInitializeRequestJson, requestJson);
        }
    }

    public void SetSessionId(string? sessionId)
    {
        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            Volatile.Write(ref _currentSessionId, sessionId.Trim());
        }
    }

    public void IncrementReplayCount()
    {
        Interlocked.Increment(ref _replayCount);
    }
}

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

        using SemaphoreSlim stdoutLock = new(1, 1);
        using SemaphoreSlim startupLock = new(1, 1);
        McpBridgeSessionState sessionState = new();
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

        try
        {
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
                    sessionState,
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
        }
        finally
        {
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
        }

        return 0;
    }

    private static async Task ProcessLineAsync(
        string requestJson,
        HttpClient httpClient,
        StreamWriter stdout,
        SemaphoreSlim stdoutLock,
        SemaphoreSlim startupLock,
        McpBridgeSessionState sessionState,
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
            sessionState,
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

    /// <summary>
    /// 将单条 JSON-RPC 请求通过 HTTP /mcp 转发，并支持：
    /// 1) 缓存首包 initialize 原文并持久化服务端签发的 Mcp-Session-Id；
    /// 2) 收到 404/SESSION_EXPIRED 或断连恢复后，于 startupLock 内按 currentSessionId == failedSessionId 双检防惊群静默重放 initialize 并重试当前请求。
    /// </summary>
    public static async Task<string?> ForwardWithAutoRecoverAsync(
        HttpClient httpClient,
        SemaphoreSlim startupLock,
        McpBridgeSessionState sessionState,
        string serverBaseUrl,
        string requestJson,
        bool autoStartServer,
        string? autoStartRepoPath,
        string? userHomePath,
        Action markHandshakeDone,
        Action resetHandshake,
        CancellationToken cancellationToken)
    {
        bool isInitialize = IsInitializeRequest(requestJson);
        if (isInitialize)
        {
            sessionState.CacheInitializeRequest(requestJson);
        }

        bool recoveredConnection = false;
        bool recoveredSession = false;

        for (int attempt = 0; attempt < 3; attempt++)
        {
            string? usedSessionId = isInitialize ? null : sessionState.CurrentSessionId;
            try
            {
                using HttpRequestMessage req = BuildMcpPostRequest(serverBaseUrl, requestJson, usedSessionId);
                using HttpResponseMessage response = await httpClient.SendAsync(req, cancellationToken).ConfigureAwait(false);

                string? returnedSessionId = TryReadSessionIdHeader(response);
                if (!string.IsNullOrWhiteSpace(returnedSessionId))
                {
                    sessionState.SetSessionId(returnedSessionId);
                }

                if (response.StatusCode == HttpStatusCode.Accepted)
                {
                    return null;
                }

                string responseBody = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
                if (response.StatusCode == HttpStatusCode.NotFound &&
                    !isInitialize &&
                    !recoveredSession &&
                    sessionState.HasCachedInitialize &&
                    IsSessionExpiredResponse(responseBody, usedSessionId))
                {
                    bool replayed = await TryReplayInitializeUnderLockAsync(
                        httpClient,
                        startupLock,
                        serverBaseUrl,
                        sessionState,
                        failedSessionId: usedSessionId,
                        cancellationToken).ConfigureAwait(false);
                    if (replayed)
                    {
                        recoveredSession = true;
                        continue;
                    }
                }

                return responseBody;
            }
            catch (HttpRequestException) when (!recoveredConnection && (autoStartServer || (!isInitialize && sessionState.HasCachedInitialize)))
            {
                recoveredConnection = true;
                resetHandshake();
                if (autoStartServer)
                {
                    await EnsureServerRunningAsync(httpClient, startupLock, serverBaseUrl, autoStartRepoPath, userHomePath, cancellationToken).ConfigureAwait(false);
                }

                if (await TrySyncAntigravityHandshakeAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
                {
                    markHandshakeDone();
                }

                if (!isInitialize && sessionState.HasCachedInitialize)
                {
                    await TryReplayInitializeUnderLockAsync(
                        httpClient,
                        startupLock,
                        serverBaseUrl,
                        sessionState,
                        failedSessionId: usedSessionId,
                        cancellationToken).ConfigureAwait(false);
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

    private static async Task<bool> TryReplayInitializeUnderLockAsync(
        HttpClient httpClient,
        SemaphoreSlim startupLock,
        string serverBaseUrl,
        McpBridgeSessionState sessionState,
        string? failedSessionId,
        CancellationToken cancellationToken)
    {
        string? cachedInit = sessionState.CachedInitializeRequestJson;
        if (string.IsNullOrWhiteSpace(cachedInit))
        {
            return false;
        }

        await startupLock.WaitAsync(cancellationToken).ConfigureAwait(false);
        try
        {
            // 防惊群双检：若其他并发协程已在锁内重放并更新了 sessionId，直接复用新会话即可。
            if (!string.Equals(sessionState.CurrentSessionId, failedSessionId, StringComparison.Ordinal))
            {
                return !string.IsNullOrWhiteSpace(sessionState.CurrentSessionId);
            }

            using HttpRequestMessage replayReq = BuildMcpPostRequest(serverBaseUrl, cachedInit, sessionId: null);
            using HttpResponseMessage replayResp = await httpClient.SendAsync(replayReq, cancellationToken).ConfigureAwait(false);
            if (!replayResp.IsSuccessStatusCode)
            {
                return false;
            }

            string? newSessionId = TryReadSessionIdHeader(replayResp);
            if (!string.IsNullOrWhiteSpace(newSessionId))
            {
                sessionState.SetSessionId(newSessionId);
            }

            sessionState.IncrementReplayCount();
            return true;
        }
        catch
        {
            return false;
        }
        finally
        {
            startupLock.Release();
        }
    }

    private static HttpRequestMessage BuildMcpPostRequest(string serverBaseUrl, string requestJson, string? sessionId)
    {
        HttpRequestMessage req = new(HttpMethod.Post, $"{serverBaseUrl.TrimEnd('/')}{ServerConsts.ROUTE_MCP}")
        {
            Content = new StringContent(requestJson, Encoding.UTF8, "application/json")
        };
        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.SESSION_HEADER_NAME, sessionId.Trim());
        }

        return req;
    }

    private static string? TryReadSessionIdHeader(HttpResponseMessage response)
    {
        if (response.Headers.TryGetValues(McpSessionStore.SESSION_HEADER_NAME, out IEnumerable<string>? values))
        {
            return values.FirstOrDefault(v => !string.IsNullOrWhiteSpace(v))?.Trim();
        }

        return null;
    }

    private static bool IsInitializeRequest(string requestJson)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(requestJson);
            return doc.RootElement.ValueKind == JsonValueKind.Object &&
                   doc.RootElement.TryGetProperty("method", out JsonElement methodEl) &&
                   methodEl.ValueKind == JsonValueKind.String &&
                   string.Equals(methodEl.GetString(), "initialize", StringComparison.Ordinal);
        }
        catch
        {
            return false;
        }
    }

    private static bool IsSessionExpiredResponse(string responseBody, string? usedSessionId)
    {
        if (!string.IsNullOrWhiteSpace(responseBody) &&
            responseBody.Contains(McpSessionStore.SESSION_EXPIRED_CODE, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        return !string.IsNullOrWhiteSpace(usedSessionId);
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
