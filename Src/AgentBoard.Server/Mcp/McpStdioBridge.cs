using System.Collections.Concurrent;
using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Enums;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// McpStdioBridge 会话状态：缓存首包 initialize 原文与当前 Mcp-Session-Id，
/// 配合 startupLock 双检实现热更新断连与 404/SESSION_EXPIRED 无感防惊群自愈。
/// </summary>
public sealed class McpBridgeSessionState
{
    public static readonly TimeSpan DefaultRootsRequestTimeout = TimeSpan.FromMilliseconds(500);

    private string? _cachedInitializeRequestJson;
    private string? _currentSessionId;
    private string? _resolvedRootCwd;
    private Task? _pendingRootsDiscoveryTask;
    private int _clientSupportsRoots;
    private int _rootsDiscoveryAttempted;
    private bool _rootsDiscoveryInFlight;
    private bool _rootsRefreshPending;
    private long _rootsRequestSeq;
    private long _latestAppliedRootsSeq;
    private readonly object _rootsSync = new();
    private int _replayCount;

    public string? CachedInitializeRequestJson => Volatile.Read(ref _cachedInitializeRequestJson);
    public string? CurrentSessionId => Volatile.Read(ref _currentSessionId);
    public string? ResolvedRootCwd => Volatile.Read(ref _resolvedRootCwd);
    public Task? PendingRootsDiscoveryTask => Volatile.Read(ref _pendingRootsDiscoveryTask);
    public bool ClientSupportsRoots => Volatile.Read(ref _clientSupportsRoots) == 1;
    public int ReplayCount => Volatile.Read(ref _replayCount);
    public bool HasCachedInitialize => !string.IsNullOrWhiteSpace(CachedInitializeRequestJson);

    public string? ExplicitRepoIdOverride { get; init; }
    public string? ExplicitTaskIdOverride { get; init; }
    public string? ExplicitToolProfileOverride { get; init; }
    public string? ExplicitMcpModeOverride { get; init; }
    public string? FallbackCwdOverride { get; init; }
    public TimeSpan RootsRequestTimeout { get; init; } = DefaultRootsRequestTimeout;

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

    public void SetClientSupportsRoots(bool supported)
    {
        Volatile.Write(ref _clientSupportsRoots, supported ? 1 : 0);
    }

    public bool TryBeginRootsDiscovery()
    {
        return Interlocked.CompareExchange(ref _rootsDiscoveryAttempted, 1, 0) == 0;
    }

    /// <summary>
    /// 原子进入 roots/list 探查或在已有探查进行中时登记待补发标志（同锁保护，消除 lost-wakeup 竞态）。
    /// </summary>
    public bool TryBeginOrQueueRootsDiscovery()
    {
        lock (_rootsSync)
        {
            if (_rootsDiscoveryInFlight)
            {
                _rootsRefreshPending = true;
                return false;
            }

            _rootsDiscoveryInFlight = true;
            _rootsRefreshPending = false;
            return true;
        }
    }

    /// <summary>
    /// 原子检查是否需要继续补发一轮 roots/list；若无需补发则在同一锁内退出 in-flight 状态，返回 true 表示可安全退出循环。
    /// </summary>
    public bool TryFinishOrContinueRootsDiscovery(bool cancelled)
    {
        lock (_rootsSync)
        {
            if (!cancelled && _rootsRefreshPending)
            {
                _rootsRefreshPending = false;
                return false;
            }

            _rootsDiscoveryInFlight = false;
            _rootsRefreshPending = false;
            return true;
        }
    }

    public long NextRootsRequestSeq()
    {
        return Interlocked.Increment(ref _rootsRequestSeq);
    }

    public void SetPendingRootsDiscoveryTask(Task? task)
    {
        Volatile.Write(ref _pendingRootsDiscoveryTask, task);
    }

    public void SetResolvedRootCwd(string? rootCwd, long requestSeq)
    {
        if (string.IsNullOrWhiteSpace(rootCwd))
        {
            return;
        }

        string trimmed = rootCwd.Trim();
        lock (_rootsSync)
        {
            if (requestSeq < _latestAppliedRootsSeq)
            {
                return;
            }

            _latestAppliedRootsSeq = requestSeq;
            Volatile.Write(ref _resolvedRootCwd, trimmed);
        }
    }

    public string? GetEffectiveRepoId()
    {
        string? raw = !string.IsNullOrWhiteSpace(ExplicitRepoIdOverride)
            ? ExplicitRepoIdOverride
            : Environment.GetEnvironmentVariable(AdapterConsts.ENV_AGENTBOARD_REPO_ID);
        return string.IsNullOrWhiteSpace(raw) ? null : raw.Trim();
    }

    public long? GetEffectiveTaskId()
    {
        string? raw = !string.IsNullOrWhiteSpace(ExplicitTaskIdOverride)
            ? ExplicitTaskIdOverride
            : Environment.GetEnvironmentVariable(AdapterConsts.ENV_AGENTBOARD_TASK_ID);
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        return long.TryParse(raw.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsed) && parsed > 0
            ? parsed
            : null;
    }

    public string? GetEffectiveToolProfile()
    {
        string? raw = !string.IsNullOrWhiteSpace(ExplicitToolProfileOverride)
            ? ExplicitToolProfileOverride
            : Environment.GetEnvironmentVariable(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE);
        return string.IsNullOrWhiteSpace(raw) ? null : raw.Trim();
    }

    public string? GetEffectiveMcpMode()
    {
        string? raw = !string.IsNullOrWhiteSpace(ExplicitMcpModeOverride)
            ? ExplicitMcpModeOverride
            : Environment.GetEnvironmentVariable(ProtocolConsts.ENV_MCP_MODE);
        return string.IsNullOrWhiteSpace(raw) ? null : raw.Trim();
    }

    public string? GetEffectiveCwd()
    {
        string? resolved = ResolvedRootCwd;
        if (!string.IsNullOrWhiteSpace(resolved))
        {
            return resolved;
        }

        if (!string.IsNullOrWhiteSpace(FallbackCwdOverride))
        {
            return FallbackCwdOverride.Trim();
        }

        try
        {
            string cwd = Directory.GetCurrentDirectory();
            return string.IsNullOrWhiteSpace(cwd) ? null : cwd;
        }
        catch
        {
            return null;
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
        string? userHomePath = null,
        string? mcpMode = null)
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
        McpBridgeSessionState sessionState = new()
        {
            ExplicitMcpModeOverride = string.IsNullOrWhiteSpace(mcpMode) ? null : mcpMode.Trim()
        };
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

        await RunStreamLoopAsync(
            stdin,
            stdout,
            httpClient,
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
            cancellationToken).ConfigureAwait(false);

        return 0;
    }

    public static async Task RunStreamLoopAsync(
        TextReader stdin,
        TextWriter stdout,
        HttpClient httpClient,
        SemaphoreSlim stdoutLock,
        SemaphoreSlim startupLock,
        McpBridgeSessionState sessionState,
        string normalizedBaseUrl,
        bool autoStartServer,
        string? autoStartRepoPath,
        string? userHomePath,
        Func<bool> isHandshakeDone,
        Action markHandshakeDone,
        Action resetHandshake,
        CancellationToken cancellationToken)
    {
        ConcurrentDictionary<int, Task> inFlightTasks = new();
        ConcurrentDictionary<string, TaskCompletionSource<JsonElement>> pendingClientRequests = new(StringComparer.Ordinal);
        int taskSeq = 0;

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

                if (TryCompletePendingClientResponse(line, pendingClientRequests, sessionState))
                {
                    continue;
                }

                if (IsInitializeRequest(line))
                {
                    sessionState.SetClientSupportsRoots(ClientDeclaresRootsCapability(line));
                }
                else if (IsInitializedNotification(line) &&
                         sessionState.ClientSupportsRoots &&
                         sessionState.TryBeginRootsDiscovery())
                {
                    StartBoundedRootsDiscovery(
                        stdout,
                        stdoutLock,
                        pendingClientRequests,
                        sessionState,
                        inFlightTasks,
                        ref taskSeq,
                        cancellationToken);
                }
                else if (IsRootsListChangedNotification(line))
                {
                    if (sessionState.ClientSupportsRoots)
                    {
                        StartBoundedRootsDiscovery(
                            stdout,
                            stdoutLock,
                            pendingClientRequests,
                            sessionState,
                            inFlightTasks,
                            ref taskSeq,
                            cancellationToken);
                    }

                    // notifications/roots/list_changed 由桥接层本地消费并刷新 root cwd，无需转发后端 /mcp。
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
                    isHandshakeDone,
                    markHandshakeDone,
                    resetHandshake,
                    cancellationToken);

                inFlightTasks[id] = worker;
                _ = worker.ContinueWith(_ => inFlightTasks.TryRemove(id, out Task? _), TaskScheduler.Default);
            }
        }
        finally
        {
            foreach (KeyValuePair<string, TaskCompletionSource<JsonElement>> kv in pendingClientRequests)
            {
                kv.Value.TrySetCanceled();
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
        }
    }

    private static async Task ProcessLineAsync(
        string requestJson,
        HttpClient httpClient,
        TextWriter stdout,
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
        bool isInitializedNotification = !isInitialize && IsInitializedNotification(requestJson);
        if (isInitialize)
        {
            sessionState.CacheInitializeRequest(requestJson);
        }
        else if (!isInitializedNotification)
        {
            Task? pendingRoots = sessionState.PendingRootsDiscoveryTask;
            if (pendingRoots is not null && !pendingRoots.IsCompleted)
            {
                try
                {
                    await pendingRoots.WaitAsync(cancellationToken).ConfigureAwait(false);
                }
                catch
                {
                    // roots/list 有界探查失败或超时时静默回退进程 cwd。
                }
            }
        }

        bool recoveredConnection = false;
        bool recoveredSession = false;

        for (int attempt = 0; attempt < 3; attempt++)
        {
            string? usedSessionId = isInitialize ? null : sessionState.CurrentSessionId;
            try
            {
                using HttpRequestMessage req = BuildMcpPostRequest(serverBaseUrl, requestJson, usedSessionId, sessionState);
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

            using HttpRequestMessage replayReq = BuildMcpPostRequest(serverBaseUrl, cachedInit, sessionId: null, sessionState);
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

    private const string ROOTS_REQUEST_ID_PREFIX = "agentboard-roots-";

    private static void StartBoundedRootsDiscovery(
        TextWriter stdout,
        SemaphoreSlim stdoutLock,
        ConcurrentDictionary<string, TaskCompletionSource<JsonElement>> pendingClientRequests,
        McpBridgeSessionState sessionState,
        ConcurrentDictionary<int, Task> inFlightTasks,
        ref int taskSeq,
        CancellationToken cancellationToken)
    {
        if (!sessionState.TryBeginOrQueueRootsDiscovery())
        {
            return;
        }

        Task discoveryTask = DiscoverPrimaryRootAsync(
            stdout,
            stdoutLock,
            pendingClientRequests,
            sessionState,
            cancellationToken);
        sessionState.SetPendingRootsDiscoveryTask(discoveryTask);
        int discoveryId = Interlocked.Increment(ref taskSeq);
        inFlightTasks[discoveryId] = discoveryTask;
        _ = discoveryTask.ContinueWith(_ => inFlightTasks.TryRemove(discoveryId, out Task? _), TaskScheduler.Default);
    }

    public static HttpRequestMessage BuildMcpPostRequest(
        string serverBaseUrl,
        string requestJson,
        string? sessionId,
        McpBridgeSessionState? sessionState)
    {
        string? repoId = sessionState?.GetEffectiveRepoId();
        long? taskId = sessionState?.GetEffectiveTaskId();
        string? toolProfile = sessionState?.GetEffectiveToolProfile();
        string? mcpMode = sessionState?.GetEffectiveMcpMode();
        string? effectiveCwd = sessionState?.GetEffectiveCwd();

        List<string> queryParts = [];
        if (!string.IsNullOrWhiteSpace(repoId))
        {
            queryParts.Add($"repoId={Uri.EscapeDataString(repoId)}");
        }

        if (taskId.HasValue && taskId.Value > 0)
        {
            queryParts.Add($"taskId={taskId.Value.ToString(CultureInfo.InvariantCulture)}");
        }

        if (!string.IsNullOrWhiteSpace(toolProfile))
        {
            queryParts.Add($"profile={Uri.EscapeDataString(toolProfile)}");
        }

        if (!string.IsNullOrWhiteSpace(mcpMode))
        {
            queryParts.Add($"{ProtocolConsts.QUERY_MCP_MODE}={Uri.EscapeDataString(mcpMode)}");
        }

        if (!string.IsNullOrWhiteSpace(effectiveCwd))
        {
            queryParts.Add($"cwd={Uri.EscapeDataString(effectiveCwd)}");
        }

        string requestUrl = $"{serverBaseUrl.TrimEnd('/')}{ServerConsts.ROUTE_MCP}";
        if (queryParts.Count > 0)
        {
            requestUrl = $"{requestUrl}?{string.Join("&", queryParts)}";
        }

        HttpRequestMessage req = new(HttpMethod.Post, requestUrl)
        {
            Content = new StringContent(requestJson, Encoding.UTF8, "application/json")
        };
        if (!string.IsNullOrWhiteSpace(sessionId) && IsSafeAsciiHeaderValue(sessionId.Trim()))
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.SESSION_HEADER_NAME, sessionId.Trim());
        }

        // 仅当值为严格可见 ASCII 时附带自定义 Header（兼容旧测试/中间代理）；
        // 非 ASCII（如中文工作区路径）通过上方 UTF-8 百分号编码 Query 参数安全传递，避免 SocketsHttpHandler 抛 InvalidOperationException。
        if (!string.IsNullOrWhiteSpace(repoId) && IsSafeAsciiHeaderValue(repoId))
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.REPO_HEADER_NAME, repoId);
        }

        if (taskId.HasValue && taskId.Value > 0)
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.TASK_HEADER_NAME, taskId.Value.ToString(CultureInfo.InvariantCulture));
        }

        if (!string.IsNullOrWhiteSpace(toolProfile) && IsSafeAsciiHeaderValue(toolProfile))
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.TOOL_PROFILE_HEADER_NAME, toolProfile);
        }

        if (!string.IsNullOrWhiteSpace(mcpMode) && IsSafeAsciiHeaderValue(mcpMode))
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.MCP_MODE_HEADER_NAME, mcpMode);
        }

        if (!string.IsNullOrWhiteSpace(effectiveCwd) && IsSafeAsciiHeaderValue(effectiveCwd))
        {
            req.Headers.TryAddWithoutValidation(McpSessionStore.CWD_HEADER_NAME, effectiveCwd);
        }

        return req;
    }

    internal static bool IsSafeAsciiHeaderValue(string value)
    {
        foreach (char c in value)
        {
            if (c < 0x20 || c > 0x7E)
            {
                return false;
            }
        }

        return true;
    }

    private static async Task DiscoverPrimaryRootAsync(
        TextWriter stdout,
        SemaphoreSlim stdoutLock,
        ConcurrentDictionary<string, TaskCompletionSource<JsonElement>> pendingClientRequests,
        McpBridgeSessionState sessionState,
        CancellationToken cancellationToken)
    {
        bool released = false;
        try
        {
            while (!cancellationToken.IsCancellationRequested)
            {
                long seq = sessionState.NextRootsRequestSeq();
                string requestId = $"{ROOTS_REQUEST_ID_PREFIX}{seq}-{Guid.NewGuid():N}";
                TaskCompletionSource<JsonElement> tcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
                pendingClientRequests[requestId] = tcs;

                try
                {
                    string rootsRequestJson = JsonSerializer.Serialize(new
                    {
                        jsonrpc = "2.0",
                        id = requestId,
                        method = "roots/list",
                        @params = new { }
                    });

                    await stdoutLock.WaitAsync(cancellationToken).ConfigureAwait(false);
                    try
                    {
                        await stdout.WriteLineAsync(rootsRequestJson.AsMemory(), cancellationToken).ConfigureAwait(false);
                    }
                    finally
                    {
                        stdoutLock.Release();
                    }

                    TimeSpan timeout = sessionState.RootsRequestTimeout > TimeSpan.Zero
                        ? sessionState.RootsRequestTimeout
                        : McpBridgeSessionState.DefaultRootsRequestTimeout;
                    using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                    timeoutCts.CancelAfter(timeout);

                    JsonElement responseRoot = await tcs.Task.WaitAsync(timeoutCts.Token).ConfigureAwait(false);
                    string? firstFileRoot = TryExtractFirstFileRootPath(responseRoot);
                    if (!string.IsNullOrWhiteSpace(firstFileRoot))
                    {
                        sessionState.SetResolvedRootCwd(firstFileRoot, seq);
                    }
                }
                catch
                {
                    // 客户端不支持、超时或返回错误时静默回退 Directory.GetCurrentDirectory()。
                }
                finally
                {
                    pendingClientRequests.TryRemove(requestId, out _);
                }

                if (sessionState.TryFinishOrContinueRootsDiscovery(cancellationToken.IsCancellationRequested))
                {
                    released = true;
                    return;
                }
            }
        }
        finally
        {
            if (!released)
            {
                sessionState.TryFinishOrContinueRootsDiscovery(cancelled: true);
            }
        }
    }

    internal static bool ClientDeclaresRootsCapability(string initializeRequestJson)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(initializeRequestJson);
            JsonElement root = doc.RootElement;
            if (root.ValueKind != JsonValueKind.Object ||
                !root.TryGetProperty("params", out JsonElement paramsEl) ||
                paramsEl.ValueKind != JsonValueKind.Object ||
                !paramsEl.TryGetProperty("capabilities", out JsonElement capsEl) ||
                capsEl.ValueKind != JsonValueKind.Object ||
                !capsEl.TryGetProperty("roots", out JsonElement rootsEl))
            {
                return false;
            }

            return rootsEl.ValueKind is JsonValueKind.Object or JsonValueKind.True;
        }
        catch
        {
            return false;
        }
    }

    internal static bool IsInitializedNotification(string requestJson)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(requestJson);
            return doc.RootElement.ValueKind == JsonValueKind.Object &&
                   doc.RootElement.TryGetProperty("method", out JsonElement methodEl) &&
                   methodEl.ValueKind == JsonValueKind.String &&
                   string.Equals(methodEl.GetString(), "notifications/initialized", StringComparison.Ordinal);
        }
        catch
        {
            return false;
        }
    }

    internal static bool IsRootsListChangedNotification(string requestJson)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(requestJson);
            return doc.RootElement.ValueKind == JsonValueKind.Object &&
                   doc.RootElement.TryGetProperty("method", out JsonElement methodEl) &&
                   methodEl.ValueKind == JsonValueKind.String &&
                   string.Equals(methodEl.GetString(), "notifications/roots/list_changed", StringComparison.Ordinal);
        }
        catch
        {
            return false;
        }
    }

    internal static string? TryExtractFirstFileRootPath(JsonElement responseRoot)
    {
        if (responseRoot.ValueKind != JsonValueKind.Object ||
            !responseRoot.TryGetProperty("result", out JsonElement resultEl) ||
            resultEl.ValueKind != JsonValueKind.Object ||
            !resultEl.TryGetProperty("roots", out JsonElement rootsEl) ||
            rootsEl.ValueKind != JsonValueKind.Array)
        {
            return null;
        }

        foreach (JsonElement rootEntry in rootsEl.EnumerateArray())
        {
            if (rootEntry.ValueKind != JsonValueKind.Object ||
                !rootEntry.TryGetProperty("uri", out JsonElement uriEl) ||
                uriEl.ValueKind != JsonValueKind.String)
            {
                continue;
            }

            string? normalized = TryNormalizeFileRootUri(uriEl.GetString());
            if (!string.IsNullOrWhiteSpace(normalized))
            {
                return normalized;
            }
        }

        return null;
    }

    public static string? TryNormalizeFileRootUri(string? rawUri)
    {
        if (string.IsNullOrWhiteSpace(rawUri))
        {
            return null;
        }

        if (!Uri.TryCreate(rawUri.Trim(), UriKind.Absolute, out Uri? parsed) || !parsed.IsFile)
        {
            return null;
        }

        try
        {
            string localPath;
            if (!string.IsNullOrWhiteSpace(parsed.Host) &&
                string.Equals(parsed.Host, "localhost", StringComparison.OrdinalIgnoreCase))
            {
                // RFC 8089: 仅空 host 或 localhost 表示本机路径，不把 file://localhost/D:/Repo 解析为 UNC，同时保留 127.0.0.1 UNC 语义。
                localPath = Uri.UnescapeDataString(parsed.AbsolutePath);
            }
            else
            {
                localPath = parsed.LocalPath;
            }

            if (OperatingSystem.IsWindows() &&
                localPath.Length >= 3 &&
                localPath[0] == '/' &&
                char.IsLetter(localPath[1]) &&
                localPath[2] == ':')
            {
                localPath = localPath[1..];
            }

            return Path.GetFullPath(localPath);
        }
        catch
        {
            return null;
        }
    }

    private static bool TryCompletePendingClientResponse(
        string line,
        ConcurrentDictionary<string, TaskCompletionSource<JsonElement>> pendingClientRequests,
        McpBridgeSessionState sessionState)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(line);
            JsonElement root = doc.RootElement;
            if (root.ValueKind != JsonValueKind.Object ||
                root.TryGetProperty("method", out _) ||
                !root.TryGetProperty("id", out JsonElement idEl))
            {
                return false;
            }

            string? idKey = idEl.ValueKind switch
            {
                JsonValueKind.String => idEl.GetString(),
                JsonValueKind.Number => idEl.GetRawText(),
                _ => null
            };
            if (string.IsNullOrWhiteSpace(idKey))
            {
                return false;
            }

            if (pendingClientRequests.TryRemove(idKey, out TaskCompletionSource<JsonElement>? tcs))
            {
                tcs.TrySetResult(root.Clone());
                return true;
            }

            // 超时后迟到的 roots/list 响应绝不转发给后端 /mcp，按单调序号拒绝旧响应覆盖新目录。
            if (idKey.StartsWith(ROOTS_REQUEST_ID_PREFIX, StringComparison.Ordinal))
            {
                string? lateRoot = TryExtractFirstFileRootPath(root);
                if (!string.IsNullOrWhiteSpace(lateRoot) && TryParseRootsRequestSeq(idKey, out long lateSeq))
                {
                    sessionState.SetResolvedRootCwd(lateRoot, lateSeq);
                }

                return true;
            }

            return false;
        }
        catch
        {
            return false;
        }
    }

    private static bool TryParseRootsRequestSeq(string requestId, out long seq)
    {
        seq = 0;
        if (!requestId.StartsWith(ROOTS_REQUEST_ID_PREFIX, StringComparison.Ordinal))
        {
            return false;
        }

        string rest = requestId[ROOTS_REQUEST_ID_PREFIX.Length..];
        int dashIdx = rest.IndexOf('-');
        if (dashIdx <= 0)
        {
            return false;
        }

        return long.TryParse(rest[..dashIdx], NumberStyles.None, CultureInfo.InvariantCulture, out seq);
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

    public static bool ShouldSkipAntigravityAutoHandshake(
        string? paseoAgentId = null,
        string? paseoWorkspaceId = null)
    {
        string? effectiveAgentId = paseoAgentId ?? Environment.GetEnvironmentVariable(AdapterConsts.ENV_PASEO_AGENT_ID);
        string? effectiveWorkspaceId = paseoWorkspaceId ?? Environment.GetEnvironmentVariable(AdapterConsts.ENV_PASEO_WORKSPACE_ID);
        return !string.IsNullOrWhiteSpace(effectiveAgentId) || !string.IsNullOrWhiteSpace(effectiveWorkspaceId);
    }

    public static async Task<bool> TrySyncAntigravityHandshakeAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        CancellationToken cancellationToken,
        string? paseoAgentIdOverride = null,
        string? paseoWorkspaceIdOverride = null)
    {
        // 防劫持守卫：运行在 Paseo 子会话（PASEO_AGENT_ID / PASEO_WORKSPACE_ID 非空）时禁止自动上报覆盖全局 Antigravity 连接。
        if (ShouldSkipAntigravityAutoHandshake(paseoAgentIdOverride, paseoWorkspaceIdOverride))
        {
            return true;
        }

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
