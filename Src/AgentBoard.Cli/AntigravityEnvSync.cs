using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

/// <summary>
/// Antigravity 官方环境变量静默顺带同步器：
/// - 仅读取官方 ANTIGRAVITY_LS_ADDRESS / ANTIGRAVITY_CSRF_TOKEN / ANTIGRAVITY_PROJECT_ID（严禁探测内部未文档化文件）；
/// - Paseo 防劫持守卫：PASEO_AGENT_ID 或 PASEO_WORKSPACE_ID 非空且未带 --force 时严禁自动覆盖同步；
/// - 使用 ~/.agentboard/.ag-env-sync.json 单向 SHA-256 哈希缓存（不明文存 token）+ 响应头 X-AgentBoard-Boot-Id 比对，稳态 0 额外 RTT。
/// </summary>
internal static class AntigravityEnvSync
{
    public static bool IsPaseoSessionActive()
    {
        string? paseoAgentId = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_PASEO_AGENT_ID);
        string? paseoWorkspaceId = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_PASEO_WORKSPACE_ID);
        return !string.IsNullOrWhiteSpace(paseoAgentId) || !string.IsNullOrWhiteSpace(paseoWorkspaceId);
    }

    public static (string? LsAddress, string? CsrfToken, string? ProjectId) ReadOfficialAntigravityEnv()
    {
        string? lsAddress = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ANTIGRAVITY_LS_ADDRESS)?.Trim();
        string? csrfToken = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ANTIGRAVITY_CSRF_TOKEN)?.Trim();
        string? projectId = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ANTIGRAVITY_PROJECT_ID)?.Trim();
        return (
            string.IsNullOrWhiteSpace(lsAddress) ? null : lsAddress,
            string.IsNullOrWhiteSpace(csrfToken) ? null : csrfToken,
            string.IsNullOrWhiteSpace(projectId) ? null : projectId);
    }

    public static string ComputeEnvHash(string lsAddress, string csrfToken, string? projectId)
    {
        string payload = $"{lsAddress}\n{csrfToken}\n{projectId ?? string.Empty}";
        byte[] hash = SHA256.HashData(Encoding.UTF8.GetBytes(payload));
        return Convert.ToHexString(hash).ToLowerInvariant();
    }

    /// <summary>
    /// 业务命令响应后的静默顺带同步（稳态缓存命中 0 额外 RTT，任何错误均静默忽略不中断主命令）。
    /// </summary>
    public static async Task TryPiggybackSyncAsync(
        HttpClient httpClient,
        ResolvedCliContext context,
        string? observedBootId,
        CancellationToken cancellationToken)
    {
        if (!context.SyncEnvEnabled)
        {
            return;
        }

        if (IsPaseoSessionActive())
        {
            return;
        }

        (string? lsAddress, string? csrfToken, string? projectId) = ReadOfficialAntigravityEnv();
        if (lsAddress is null || csrfToken is null)
        {
            return;
        }

        // antigravity-cli 的 default-cli-project 本地服务不支持 CreateConversation（会报 HTTP 404），
        // 顺带同步必须跳过，防止覆盖桌面版或制造“假活”连接。
        if (string.Equals(projectId, "default-cli-project", StringComparison.OrdinalIgnoreCase))
        {
            return;
        }

        string envHash = ComputeEnvHash(lsAddress, csrfToken, projectId);
        string normalizedServer = context.ServerBaseUrl.TrimEnd('/');
        AgEnvSyncCacheDto? cached = TryReadCache(context.UserHomeDirectory);

        bool cacheHit = cached is not null &&
            string.Equals(cached.EnvHash, envHash, StringComparison.OrdinalIgnoreCase) &&
            string.Equals(cached.ServerUrl?.TrimEnd('/'), normalizedServer, StringComparison.OrdinalIgnoreCase) &&
            (string.IsNullOrWhiteSpace(observedBootId) ||
             string.Equals(cached.BootId, observedBootId, StringComparison.Ordinal));

        if (cacheHit)
        {
            return;
        }

        try
        {
            using CancellationTokenSource quickCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            quickCts.CancelAfter(TimeSpan.FromMilliseconds(1500));
            (bool ok, string? respBootId) = await PostHandshakeAsync(
                httpClient,
                normalizedServer,
                lsAddress,
                csrfToken,
                projectId,
                quickCts.Token).ConfigureAwait(false);
            if (ok)
            {
                string? finalBootId = !string.IsNullOrWhiteSpace(respBootId) ? respBootId : observedBootId;
                TryWriteCache(context.UserHomeDirectory, new AgEnvSyncCacheDto
                {
                    EnvHash = envHash,
                    ServerUrl = normalizedServer,
                    BootId = finalBootId,
                    SyncedAtUtc = DateTimeOffset.UtcNow
                });
            }
        }
        catch
        {
            // 顺带同步失败静默忽略，不影响主业务命令退出码与输出
        }
    }

    /// <summary>
    /// 显式执行 agentboard sync-env [--quiet] [--force] [--auto-start] [--hook-mode]。
    /// </summary>
    public static async Task<(int ExitCode, SyncEnvResultDto Result)> RunExplicitSyncAsync(
        HttpClient httpClient,
        ResolvedCliContext context,
        bool force,
        bool autoStart,
        bool hookMode,
        CancellationToken cancellationToken)
    {
        using CancellationTokenSource linkedCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        if (hookMode)
        {
            // --hook-mode 硬超时 <= 1.5s，始终返回 {} 与退出码 0
            linkedCts.CancelAfter(TimeSpan.FromMilliseconds(1400));
        }

        CancellationToken ct = linkedCts.Token;
        string normalizedServer = context.ServerBaseUrl.TrimEnd('/');

        if (!force && IsPaseoSessionActive())
        {
            return (CliExitCodes.Success, new SyncEnvResultDto
            {
                Ok = true,
                Synced = false,
                Skipped = true,
                Status = "skipped_paseo_guard",
                Reason = "检测到 Paseo 会话环境变量（PASEO_AGENT_ID/PASEO_WORKSPACE_ID），为防劫持已跳过 Antigravity 自动同步（如需强制同步请加 --force）。",
                ServerUrl = normalizedServer
            });
        }

        (string? lsAddress, string? csrfToken, string? projectId) = ReadOfficialAntigravityEnv();
        if (lsAddress is null || csrfToken is null)
        {
            return (CliExitCodes.Success, new SyncEnvResultDto
            {
                Ok = true,
                Synced = false,
                Skipped = true,
                Status = "skipped_no_env",
                Reason = "当前环境未同时存在 ANTIGRAVITY_LS_ADDRESS 与 ANTIGRAVITY_CSRF_TOKEN。",
                ServerUrl = normalizedServer
            });
        }

        if (!force && string.Equals(projectId, "default-cli-project", StringComparison.OrdinalIgnoreCase))
        {
            return (CliExitCodes.Success, new SyncEnvResultDto
            {
                Ok = true,
                Synced = false,
                Skipped = true,
                Status = "skipped_cli_project",
                Reason = "检测到 antigravity-cli 的 default-cli-project（缺少 CreateConversation 接口），已跳过自动同步以防污染 Antigravity 桌面版连接（如需强制同步请传 --force）。",
                ServerUrl = normalizedServer
            });
        }

        string envHash = ComputeEnvHash(lsAddress, csrfToken, projectId);
        AgEnvSyncCacheDto? cached = TryReadCache(context.UserHomeDirectory);

        try
        {
            // 探测服务端存活与当前 BootId（hook-mode 下已由外层 1.4s CTS 约束超时）
            (bool alive, string? serverBootId) = await ProbeServerBootIdAsync(httpClient, normalizedServer, ct).ConfigureAwait(false);
            if (!alive && autoStart)
            {
                bool started = await ServerAutoStarter
                    .EnsureServerRunningAsync(httpClient, normalizedServer, context.UserHomeDirectory, ct)
                    .ConfigureAwait(false);
                if (started)
                {
                    (alive, serverBootId) = await ProbeServerBootIdAsync(httpClient, normalizedServer, ct).ConfigureAwait(false);
                }
            }

            if (!alive)
            {
                return (hookMode ? CliExitCodes.Success : CliExitCodes.ServerUnreachable, new SyncEnvResultDto
                {
                    Ok = false,
                    Synced = false,
                    Skipped = false,
                    Status = "server_unreachable",
                    Reason = $"无法连接 AgentBoard 服务端：{normalizedServer}",
                    ServerUrl = normalizedServer
                });
            }

            bool cacheHit = !force &&
                cached is not null &&
                string.Equals(cached.EnvHash, envHash, StringComparison.OrdinalIgnoreCase) &&
                string.Equals(cached.ServerUrl?.TrimEnd('/'), normalizedServer, StringComparison.OrdinalIgnoreCase) &&
                !string.IsNullOrWhiteSpace(serverBootId) &&
                string.Equals(cached.BootId, serverBootId, StringComparison.Ordinal);

            if (cacheHit)
            {
                return (CliExitCodes.Success, new SyncEnvResultDto
                {
                    Ok = true,
                    Synced = false,
                    Skipped = true,
                    Status = "cache_hit",
                    Reason = "Antigravity 环境指纹与服务端 BootId 均未变化，跳过重复同步。",
                    ServerUrl = normalizedServer,
                    BootId = serverBootId
                });
            }

            (bool ok, string? respBootId) = await PostHandshakeAsync(
                httpClient,
                normalizedServer,
                lsAddress,
                csrfToken,
                projectId,
                ct).ConfigureAwait(false);

            string? finalBootId = !string.IsNullOrWhiteSpace(respBootId) ? respBootId : serverBootId;
            if (!ok)
            {
                return (hookMode ? CliExitCodes.Success : CliExitCodes.ServerOrUnknownError, new SyncEnvResultDto
                {
                    Ok = false,
                    Synced = false,
                    Skipped = false,
                    Status = "handshake_failed",
                    Reason = "服务端拒绝或未完成 Antigravity 握手同步。",
                    ServerUrl = normalizedServer,
                    BootId = finalBootId
                });
            }

            TryWriteCache(context.UserHomeDirectory, new AgEnvSyncCacheDto
            {
                EnvHash = envHash,
                ServerUrl = normalizedServer,
                BootId = finalBootId,
                SyncedAtUtc = DateTimeOffset.UtcNow
            });

            return (CliExitCodes.Success, new SyncEnvResultDto
            {
                Ok = true,
                Synced = true,
                Skipped = false,
                Status = "synced",
                ServerUrl = normalizedServer,
                BootId = finalBootId
            });
        }
        catch (OperationCanceledException) when (hookMode)
        {
            return (CliExitCodes.Success, new SyncEnvResultDto
            {
                Ok = false,
                Synced = false,
                Skipped = true,
                Status = "hook_timeout",
                Reason = "hook-mode 达到 1.5s 硬超时上限已静默退出。",
                ServerUrl = normalizedServer
            });
        }
        catch (Exception ex)
        {
            return (hookMode ? CliExitCodes.Success : CliExitCodes.ServerUnreachable, new SyncEnvResultDto
            {
                Ok = false,
                Synced = false,
                Skipped = false,
                Status = "error",
                Reason = ex.Message,
                ServerUrl = normalizedServer
            });
        }
    }

    private static async Task<(bool Alive, string? BootId)> ProbeServerBootIdAsync(
        HttpClient httpClient,
        string normalizedServer,
        CancellationToken cancellationToken)
    {
        try
        {
            using CancellationTokenSource quickCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            quickCts.CancelAfter(TimeSpan.FromMilliseconds(1200));
            using HttpResponseMessage resp = await httpClient
                .GetAsync($"{normalizedServer}{ProtocolConsts.ROUTE_SYSTEM_STATUS}", quickCts.Token)
                .ConfigureAwait(false);
            if (!resp.IsSuccessStatusCode)
            {
                return (false, null);
            }

            string? headerBootId = TryReadBootIdHeader(resp);
            string body = await resp.Content.ReadAsStringAsync(quickCts.Token).ConfigureAwait(false);
            string? bodyBootId = null;
            if (!string.IsNullOrWhiteSpace(body))
            {
                try
                {
                    SystemStatusLiteDto? status = JsonSerializer.Deserialize(body, CliProtocolJsonContext.Default.SystemStatusLiteDto);
                    bodyBootId = status?.BootId;
                }
                catch
                {
                    // 忽略非预期字段
                }
            }

            return (true, !string.IsNullOrWhiteSpace(headerBootId) ? headerBootId : bodyBootId);
        }
        catch
        {
            return (false, null);
        }
    }

    private static async Task<(bool Ok, string? BootId)> PostHandshakeAsync(
        HttpClient httpClient,
        string normalizedServer,
        string lsAddress,
        string csrfToken,
        string? projectId,
        CancellationToken cancellationToken)
    {
        AntigravityHandshakeRequestDto payload = new()
        {
            LsAddress = lsAddress,
            CsrfToken = csrfToken,
            ProjectId = projectId
        };
        string json = CliJson.Serialize(payload, CliProtocolJsonContext.Default.AntigravityHandshakeRequestDto, pretty: false);
        using StringContent content = new(json, Encoding.UTF8, "application/json");
        using HttpResponseMessage resp = await httpClient
            .PostAsync($"{normalizedServer}{ProtocolConsts.ROUTE_ANTIGRAVITY_HANDSHAKE}", content, cancellationToken)
            .ConfigureAwait(false);
        return (resp.IsSuccessStatusCode, TryReadBootIdHeader(resp));
    }

    public static string? TryReadBootIdHeader(HttpResponseMessage response)
    {
        if (response.Headers.TryGetValues(ProtocolConsts.HEADER_BOOT_ID, out IEnumerable<string>? values))
        {
            string? first = values.FirstOrDefault();
            if (!string.IsNullOrWhiteSpace(first))
            {
                return first.Trim();
            }
        }

        return null;
    }

    internal static AgEnvSyncCacheDto? TryReadCache(string userHomeDirectory)
    {
        string path = Path.Combine(userHomeDirectory, ProtocolConsts.AG_ENV_SYNC_CACHE_FILE_NAME);
        if (!File.Exists(path))
        {
            return null;
        }

        try
        {
            string raw = File.ReadAllText(path, Encoding.UTF8);
            return JsonSerializer.Deserialize(raw, CliJsonContext.Default.AgEnvSyncCacheDto);
        }
        catch
        {
            return null;
        }
    }

    internal static void TryWriteCache(string userHomeDirectory, AgEnvSyncCacheDto cache)
    {
        try
        {
            Directory.CreateDirectory(userHomeDirectory);
            string path = Path.Combine(userHomeDirectory, ProtocolConsts.AG_ENV_SYNC_CACHE_FILE_NAME);
            string tempPath = $"{path}.{Guid.NewGuid():N}.tmp";
            string json = CliJson.Serialize(cache, CliJsonContext.Default.AgEnvSyncCacheDto, pretty: true);
            File.WriteAllText(tempPath, json, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            try
            {
                File.Move(tempPath, path, overwrite: true);
            }
            catch
            {
                try { File.Delete(tempPath); } catch { }
            }
        }
        catch
        {
            // 忽略缓存写盘失败
        }
    }
}
