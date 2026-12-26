using System.Globalization;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

internal sealed class CliUsageException : Exception
{
    public CliUsageException(string message) : base(message) { }
}

internal sealed class CliUnreachableException : Exception
{
    public CliUnreachableException(string message, Exception? inner = null) : base(message, inner) { }
}

internal sealed class CliTimeoutException : Exception
{
    public CliTimeoutException(string message, Exception? inner = null) : base(message, inner) { }
}

internal sealed class CliRuntimeOptions
{
    public string? Repo { get; set; }
    public long? TaskId { get; set; }
    public string? ServerUrl { get; set; }
    public string? UserHome { get; set; }
    public string? Role { get; set; }
    public string? ToolProfile { get; set; }
    public string? InputPath { get; set; }
    public long? IfRevision { get; set; }
    public string? IdempotencyKey { get; set; }
    public bool Brief { get; set; }
    public bool Pretty { get; set; }
    public bool TextOutput { get; set; }
    public bool NoAutoStart { get; set; }
    public bool NoSyncEnv { get; set; }
    public bool HelpRequested { get; set; }
    public bool VersionRequested { get; set; }
}

internal sealed class ResolvedCliContext
{
    public required string ServerBaseUrl { get; init; }
    public required string UserHomeDirectory { get; init; }
    public string? RepoId { get; init; }
    public long? TaskId { get; init; }
    public string? Role { get; init; }
    public string? ToolProfile { get; init; }
    public string? SessionId { get; init; }
    public string? RootSessionId { get; init; }
    public string? CurrentDirectory { get; init; }
    public bool AutoStartEnabled { get; init; }
    public bool SyncEnvEnabled { get; init; }
    public long? IfRevision { get; init; }
    public string? IdempotencyKey { get; init; }
    public bool Brief { get; init; }
    public bool Pretty { get; init; }
    public bool TextOutput { get; init; }

    public static ResolvedCliContext Resolve(CliRuntimeOptions options)
    {
        string userHome = ResolveUserHomeDirectory(options.UserHome);
        string serverUrl = ResolveServerBaseUrl(options.ServerUrl, userHome);

        string? repo = FirstNonEmpty(
            options.Repo,
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_REPO_ID));

        long? taskId = options.TaskId ?? TryParsePositiveLong(
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_TASK_ID));

        // 角色/策略只收窄绝不提权：同时存在环境变量与命令行参数时取最窄权限；
        // 若任一来源为未知策略值，保留未知值交给服务端返回 403 CLI_ROLE_FORBIDDEN。
        string? role = ResolveNarrowestRoleConstraint(
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ROLE),
            options.Role);

        string? toolProfile = ResolveNarrowestRoleConstraint(
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_TOOL_PROFILE),
            options.ToolProfile);

        // 会话反查优先级：AGENTBOARD_SESSION_ID > PASEO_AGENT_ID > ANTIGRAVITY_CONVERSATION_ID
        string? sessionId = FirstNonEmpty(
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_SESSION_ID),
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_PASEO_AGENT_ID),
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID));

        string? rootSessionId = FirstNonEmpty(
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID));

        string? cwd = null;
        try
        {
            cwd = Directory.GetCurrentDirectory();
        }
        catch
        {
            // 忽略极端情况下获取 cwd 失败
        }

        return new ResolvedCliContext
        {
            ServerBaseUrl = serverUrl.TrimEnd('/'),
            UserHomeDirectory = userHome,
            RepoId = repo,
            TaskId = taskId,
            Role = role,
            ToolProfile = toolProfile,
            SessionId = sessionId,
            RootSessionId = rootSessionId,
            CurrentDirectory = cwd,
            AutoStartEnabled = !options.NoAutoStart,
            SyncEnvEnabled = !options.NoSyncEnv,
            IfRevision = options.IfRevision,
            IdempotencyKey = options.IdempotencyKey,
            Brief = options.Brief,
            Pretty = options.Pretty,
            TextOutput = options.TextOutput
        };
    }

    public static string ResolveUserHomeDirectory(string? explicitUserHome)
    {
        string? candidate = FirstNonEmpty(
            explicitUserHome,
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_USER_HOME),
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_HOME));

        if (!string.IsNullOrWhiteSpace(candidate))
        {
            return Path.GetFullPath(candidate.Trim());
        }

        string profile = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        if (string.IsNullOrWhiteSpace(profile))
        {
            profile = AppContext.BaseDirectory;
        }

        return Path.Combine(profile, ".agentboard");
    }

    public static string ResolveServerBaseUrl(string? explicitServerUrl, string userHome)
    {
        string? fromArgOrEnv = FirstNonEmpty(
            explicitServerUrl,
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_SERVER_URL));
        if (!string.IsNullOrWhiteSpace(fromArgOrEnv))
        {
            return NormalizeServerUrl(fromArgOrEnv);
        }

        string userConfigPath = Path.Combine(userHome, ProtocolConsts.USER_CONFIG_FILE_NAME);
        if (File.Exists(userConfigPath))
        {
            try
            {
                string raw = File.ReadAllText(userConfigPath);
                UserConfigLiteDto? cfg = System.Text.Json.JsonSerializer.Deserialize(raw, CliProtocolJsonContext.Default.UserConfigLiteDto);
                if (cfg is not null && (!string.IsNullOrWhiteSpace(cfg.ServerHost) || cfg.ServerPort is > 0))
                {
                    string host = string.IsNullOrWhiteSpace(cfg.ServerHost) ? ProtocolConsts.DEFAULT_HOST : cfg.ServerHost.Trim();
                    int port = cfg.ServerPort is > 0 and <= 65535 ? cfg.ServerPort.Value : ProtocolConsts.DEFAULT_PORT;
                    return $"http://{host}:{port}";
                }
            }
            catch
            {
                // 配置文件损坏时继续按回退链解析
            }
        }

        string hostDescriptorPath = Path.Combine(userHome, ProtocolConsts.SERVER_HOST_FILE_NAME);
        if (File.Exists(hostDescriptorPath))
        {
            try
            {
                string raw = File.ReadAllText(hostDescriptorPath);
                ServerHostDescriptor? desc = System.Text.Json.JsonSerializer.Deserialize(raw, CliProtocolJsonContext.Default.ServerHostDescriptor);
                if (desc is not null && !string.IsNullOrWhiteSpace(desc.ServerUrl))
                {
                    return NormalizeServerUrl(desc.ServerUrl);
                }
            }
            catch
            {
                // 忽略格式异常
            }
        }

        return $"http://{ProtocolConsts.DEFAULT_HOST}:{ProtocolConsts.DEFAULT_PORT}";
    }

    private static string NormalizeServerUrl(string raw)
    {
        string trimmed = raw.Trim().TrimEnd('/');
        if (!trimmed.Contains("://", StringComparison.Ordinal))
        {
            trimmed = $"http://{trimmed}";
        }

        return trimmed;
    }

    /// <summary>
    /// 构造带上下文透传参数的请求 URL 与安全 ASCII HTTP Header：
    /// 纯可见 ASCII 值写入 Header，含中文路径等非 ASCII 值强制走 UTF-8 百分号编码 Query 参数。
    /// </summary>
    public HttpRequestMessage BuildContextRequest(
        HttpMethod method,
        string relativePath,
        string? repoOverride = null,
        long? taskIdOverride = null,
        IEnumerable<KeyValuePair<string, string>>? extraQuery = null)
    {
        List<string> queryPairs = [];
        if (extraQuery is not null)
        {
            foreach (KeyValuePair<string, string> kv in extraQuery)
            {
                if (!string.IsNullOrWhiteSpace(kv.Key) && kv.Value is not null)
                {
                    queryPairs.Add($"{Uri.EscapeDataString(kv.Key)}={Uri.EscapeDataString(kv.Value)}");
                }
            }
        }

        Dictionary<string, string> asciiHeaders = new(StringComparer.OrdinalIgnoreCase)
        {
            [ProtocolConsts.HEADER_CLIENT] = $"agentboard-cli/{CliVersionInfo.GetVersion()}",
            [ProtocolConsts.HEADER_PROTOCOL] = ProtocolConsts.COLLAB_PROTOCOL_VERSION
        };

        if (IfRevision.HasValue)
        {
            asciiHeaders[ProtocolConsts.HEADER_IF_REVISION] = IfRevision.Value.ToString(CultureInfo.InvariantCulture);
        }

        if (!string.IsNullOrWhiteSpace(IdempotencyKey) && ProtocolConsts.IsSafeAsciiHeaderValue(IdempotencyKey))
        {
            asciiHeaders[ProtocolConsts.HEADER_IDEMPOTENCY_KEY] = IdempotencyKey.Trim();
        }

        if (Brief)
        {
            asciiHeaders[ProtocolConsts.HEADER_BRIEF] = "true";
        }

        void AttachContextValue(string headerName, string queryName, string? value)
        {
            if (string.IsNullOrWhiteSpace(value))
            {
                return;
            }

            string trimmed = value.Trim();
            if (ProtocolConsts.IsSafeAsciiHeaderValue(trimmed))
            {
                asciiHeaders[headerName] = trimmed;
            }
            else
            {
                queryPairs.Add($"{queryName}={Uri.EscapeDataString(trimmed)}");
            }
        }

        string? effectiveRepo = FirstNonEmpty(repoOverride, RepoId);
        long? effectiveTaskId = taskIdOverride is > 0 ? taskIdOverride : TaskId;

        AttachContextValue(ProtocolConsts.HEADER_REPO, ProtocolConsts.QUERY_REPO, effectiveRepo);
        if (effectiveTaskId is > 0)
        {
            AttachContextValue(
                ProtocolConsts.HEADER_TASK,
                ProtocolConsts.QUERY_TASK_ID,
                effectiveTaskId.Value.ToString(CultureInfo.InvariantCulture));
        }

        AttachContextValue(ProtocolConsts.HEADER_SESSION, ProtocolConsts.QUERY_SESSION_ID, SessionId);
        AttachContextValue(ProtocolConsts.HEADER_ROOT_SESSION, ProtocolConsts.QUERY_ROOT_SESSION_ID, RootSessionId);
        AttachContextValue(ProtocolConsts.HEADER_CWD, ProtocolConsts.QUERY_CWD, CurrentDirectory);
        AttachContextValue(ProtocolConsts.HEADER_ROLE, ProtocolConsts.QUERY_ROLE, Role);
        AttachContextValue(ProtocolConsts.HEADER_TOOL_PROFILE, ProtocolConsts.QUERY_PROFILE, ToolProfile);

        string url = $"{ServerBaseUrl}{(relativePath.StartsWith('/') ? relativePath : "/" + relativePath)}";
        if (queryPairs.Count > 0)
        {
            string sep = url.Contains('?', StringComparison.Ordinal) ? "&" : "?";
            url = $"{url}{sep}{string.Join('&', queryPairs)}";
        }

        HttpRequestMessage req = new(method, url);
        foreach (KeyValuePair<string, string> header in asciiHeaders)
        {
            req.Headers.TryAddWithoutValidation(header.Key, header.Value);
        }

        return req;
    }

    public static string? ResolveNarrowestRoleConstraint(params string?[] candidates)
    {
        string? chosen = null;
        int chosenRank = int.MaxValue;
        foreach (string? raw in candidates)
        {
            if (string.IsNullOrWhiteSpace(raw))
            {
                continue;
            }

            string trimmed = raw.Trim();
            int rank = trimmed.ToLowerInvariant() switch
            {
                ProtocolConsts.ROLE_WORKER => 1,
                ProtocolConsts.ROLE_ORCHESTRATOR => 2,
                ProtocolConsts.ROLE_OPS or "full" or "default" or "all" => 3,
                _ => 0
            };
            // rank=0 表示未知非法策略，直接返回让服务端 fail-closed 403 拒绝，禁止被其他来源覆盖绕过。
            if (rank == 0)
            {
                return trimmed;
            }

            if (rank < chosenRank)
            {
                chosenRank = rank;
                chosen = trimmed;
            }
        }

        return chosen;
    }

    public static string? FirstNonEmpty(params string?[] candidates)
    {
        foreach (string? item in candidates)
        {
            if (!string.IsNullOrWhiteSpace(item))
            {
                return item.Trim();
            }
        }

        return null;
    }

    public static long? TryParsePositiveLong(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        return long.TryParse(raw.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long val) && val > 0
            ? val
            : null;
    }
}

internal static class CliVersionInfo
{
    public static string GetVersion()
    {
        System.Reflection.Assembly asm = typeof(CliVersionInfo).Assembly;
        object[] attrs = asm.GetCustomAttributes(typeof(System.Reflection.AssemblyInformationalVersionAttribute), false);
        if (attrs.Length > 0 && attrs[0] is System.Reflection.AssemblyInformationalVersionAttribute info &&
            !string.IsNullOrWhiteSpace(info.InformationalVersion))
        {
            return info.InformationalVersion;
        }

        return asm.GetName().Version?.ToString() ?? "0.7.0";
    }
}
