using System.Globalization;
using System.Text;
using System.Text.Json;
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
    public string? AdapterName { get; set; }
    public string? OrchestratorToken { get; set; }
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
    public string? AdapterName { get; init; }
    public string? OrchestratorToken { get; init; }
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

        // 会话反查优先级：PASEO_AGENT_ID > AGENTBOARD_SESSION_ID > ANTIGRAVITY_CONVERSATION_ID > Claude Code / Codex / DeepSeek Harness
        string? sessionId = ResolveSessionId(Environment.GetEnvironmentVariable);

        string? rootSessionId = FirstNonEmpty(
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID));

        string? adapterName = DetectHarnessAdapterName(options.AdapterName);
        string? explicitOrchestratorToken = FirstNonEmpty(
            options.OrchestratorToken,
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ORCHESTRATOR_TOKEN));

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
            AdapterName = adapterName,
            OrchestratorToken = explicitOrchestratorToken,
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

    public static string? ResolveSessionId(Func<string, string?> getEnvironmentVariable)
    {
        ArgumentNullException.ThrowIfNull(getEnvironmentVariable);

        // 会话反查优先级：PASEO_AGENT_ID > AGENTBOARD_SESSION_ID > ANTIGRAVITY_CONVERSATION_ID > Claude Code / Codex / DeepSeek Harness
        return FirstNonEmpty(
            getEnvironmentVariable(ProtocolConsts.ENV_PASEO_AGENT_ID),
            getEnvironmentVariable(ProtocolConsts.ENV_SESSION_ID),
            getEnvironmentVariable(ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID),
            getEnvironmentVariable("CLAUDE_CODE_SESSION_ID"),
            getEnvironmentVariable("CODEX_THREAD_ID"),
            getEnvironmentVariable("DSH_SESSION_ID"),
            getEnvironmentVariable("DEEPSEEK_HARNESS_SESSION_ID"));
    }

    public static string? DetectHarnessAdapterName(string? explicitAdapterName = null)
    {
        string? explicitOrEnv = FirstNonEmpty(
            explicitAdapterName,
            Environment.GetEnvironmentVariable(ProtocolConsts.ENV_AGENTBOARD_ADAPTER));
        if (!string.IsNullOrWhiteSpace(explicitOrEnv))
        {
            return explicitOrEnv;
        }

        if (!string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable(ProtocolConsts.ENV_PASEO_AGENT_ID)))
        {
            return "Paseo";
        }

        if (!string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable(ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID)))
        {
            return "Antigravity";
        }

        if (!string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("CLAUDE_CODE"))
            || !string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("CLAUDECODE"))
            || !string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("CLAUDE_CODE_SESSION_ID")))
        {
            return "ClaudeCode";
        }

        if (!string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("CODEX_THREAD_ID"))
            || !string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("CODEX_SANDBOX"))
            || !string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("CODEX_CI")))
        {
            return "Codex";
        }

        if (!string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("DSH_SESSION_ID"))
            || !string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("DEEPSEEK_HARNESS_SESSION_ID"))
            || !string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("DEEPSEEK_HARNESS")))
        {
            return "DeepSeekHarness";
        }

        return null;
    }

    /// <summary>
    /// 判断当前 CLI 是否运行在施工子会话（worker 角色）或子单隔离工作区目录内；
    /// 处于此类上下文时严格禁止读取或写入 `~/.agentboard/orchestrator-tokens.json`。
    /// </summary>
    public bool IsWorkerOrIsolatedContext()
    {
        if (string.Equals(Role?.Trim(), ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase)
            || string.Equals(ToolProfile?.Trim(), ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        return IsIsolatedWorktreeDirectory(CurrentDirectory);
    }

    internal static bool IsIsolatedWorktreeDirectory(string? cwd)
    {
        if (string.IsNullOrWhiteSpace(cwd))
        {
            return false;
        }

        string normalized = cwd.Replace('\\', '/');
        string[] segments = normalized.Split('/', StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < segments.Length; i++)
        {
            string seg = segments[i];
            if (seg.StartsWith("snapshot-task-", StringComparison.OrdinalIgnoreCase)
                || seg.StartsWith("svn-task-", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }

            if ((string.Equals(seg, "worktrees", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(seg, ".worktrees", StringComparison.OrdinalIgnoreCase))
                && i + 1 < segments.Length)
            {
                string next = segments[i + 1];
                if (next.StartsWith("t-", StringComparison.OrdinalIgnoreCase)
                    || next.StartsWith("task-", StringComparison.OrdinalIgnoreCase)
                    || next.StartsWith("slot-", StringComparison.OrdinalIgnoreCase)
                    || next.StartsWith("snapshot-task-", StringComparison.OrdinalIgnoreCase)
                    || next.StartsWith("svn-task-", StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }
            }
        }

        return false;
    }

    public string GetOrchestratorTokenStorePath()
        => Path.Combine(UserHomeDirectory, ProtocolConsts.ORCHESTRATOR_TOKENS_FILE_NAME);

    public void SaveOrchestratorToken(
        string? token,
        string? repoId = null,
        long? taskId = null,
        string? runId = null)
    {
        if (string.IsNullOrWhiteSpace(token)
            || string.IsNullOrWhiteSpace(SessionId)
            || IsWorkerOrIsolatedContext())
        {
            return;
        }

        string sessionKey = SessionId.Trim();
        string trimmedToken = token.Trim();
        string storePath = GetOrchestratorTokenStorePath();

        try
        {
            string? dir = Path.GetDirectoryName(storePath);
            if (!string.IsNullOrWhiteSpace(dir))
            {
                Directory.CreateDirectory(dir);
            }

            CliOrchestratorTokenStoreDto store = LoadOrchestratorTokenStoreSafe(storePath);
            if (!store.BySession.TryGetValue(sessionKey, out List<CliOrchestratorTokenEntryDto>? bucket) || bucket is null)
            {
                bucket = [];
                store.BySession[sessionKey] = bucket;
            }

            bucket.RemoveAll(e =>
                string.Equals(e.Token, trimmedToken, StringComparison.Ordinal)
                || (taskId is > 0 && e.TaskId == taskId)
                || (!string.IsNullOrWhiteSpace(runId) && string.Equals(e.RunId, runId.Trim(), StringComparison.Ordinal)));

            bucket.Add(new CliOrchestratorTokenEntryDto
            {
                Token = trimmedToken,
                RepoId = string.IsNullOrWhiteSpace(repoId) ? RepoId : repoId.Trim(),
                TaskId = taskId is > 0 ? taskId : null,
                RunId = string.IsNullOrWhiteSpace(runId) ? null : runId.Trim(),
                UpdatedAtUtc = DateTimeOffset.UtcNow
            });

            // 限制单会话桶上限，防长期运行无限增长
            const int maxPerSession = 64;
            if (bucket.Count > maxPerSession)
            {
                bucket.RemoveRange(0, bucket.Count - maxPerSession);
            }

            string json = CliJson.Serialize(store, CliJsonContext.Default.CliOrchestratorTokenStoreDto, pretty: false);
            string tmpPath = $"{storePath}.{Guid.NewGuid():N}.tmp";
            File.WriteAllText(tmpPath, json, new UTF8Encoding(false));
            if (!OperatingSystem.IsWindows())
            {
                try
                {
                    File.SetUnixFileMode(tmpPath, UnixFileMode.UserRead | UnixFileMode.UserWrite);
                }
                catch
                {
                    // 忽略不支持权限设置的文件系统
                }
            }

            File.Move(tmpPath, storePath, overwrite: true);
        }
        catch
        {
            // 令牌缓存写入失败不阻断主命令输出
        }
    }

    public string? ResolveOrchestratorToken(
        string? explicitOverride = null,
        string? repoId = null,
        long? taskId = null,
        string? runId = null)
    {
        // 施工子会话与隔离工作区严禁读取本地协调者令牌库
        if (IsWorkerOrIsolatedContext())
        {
            return null;
        }

        string? direct = FirstNonEmpty(explicitOverride, OrchestratorToken);
        if (!string.IsNullOrWhiteSpace(direct))
        {
            return direct;
        }

        if (string.IsNullOrWhiteSpace(SessionId))
        {
            return null;
        }

        CliOrchestratorTokenStoreDto store = LoadOrchestratorTokenStoreSafe(GetOrchestratorTokenStorePath());
        if (!store.BySession.TryGetValue(SessionId.Trim(), out List<CliOrchestratorTokenEntryDto>? bucket)
            || bucket is null
            || bucket.Count == 0)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(runId))
        {
            CliOrchestratorTokenEntryDto? byRun = bucket
                .Where(e => !string.IsNullOrWhiteSpace(e.Token)
                    && string.Equals(e.RunId, runId.Trim(), StringComparison.Ordinal))
                .OrderByDescending(e => e.UpdatedAtUtc)
                .FirstOrDefault();
            if (byRun is not null)
            {
                return byRun.Token;
            }
        }

        if (taskId is > 0)
        {
            CliOrchestratorTokenEntryDto? byTask = bucket
                .Where(e => !string.IsNullOrWhiteSpace(e.Token) && e.TaskId == taskId.Value)
                .OrderByDescending(e => e.UpdatedAtUtc)
                .FirstOrDefault();
            if (byTask is not null)
            {
                return byTask.Token;
            }
        }

        string? effectiveRepo = FirstNonEmpty(repoId, RepoId);
        if (!string.IsNullOrWhiteSpace(effectiveRepo))
        {
            CliOrchestratorTokenEntryDto? byRepo = bucket
                .Where(e => !string.IsNullOrWhiteSpace(e.Token)
                    && string.Equals(e.RepoId, effectiveRepo, StringComparison.OrdinalIgnoreCase))
                .OrderByDescending(e => e.UpdatedAtUtc)
                .FirstOrDefault();
            if (byRepo is not null)
            {
                return byRepo.Token;
            }
        }

        return bucket
            .Where(e => !string.IsNullOrWhiteSpace(e.Token))
            .OrderByDescending(e => e.UpdatedAtUtc)
            .Select(e => e.Token)
            .FirstOrDefault();
    }

    private static CliOrchestratorTokenStoreDto LoadOrchestratorTokenStoreSafe(string storePath)
    {
        if (!File.Exists(storePath))
        {
            return new CliOrchestratorTokenStoreDto();
        }

        try
        {
            string raw = File.ReadAllText(storePath, Encoding.UTF8);
            CliOrchestratorTokenStoreDto? parsed = JsonSerializer.Deserialize(
                raw,
                CliJsonContext.Default.CliOrchestratorTokenStoreDto);
            if (parsed is not null)
            {
                parsed.BySession ??= new Dictionary<string, List<CliOrchestratorTokenEntryDto>>(StringComparer.OrdinalIgnoreCase);
                return parsed;
            }
        }
        catch
        {
            // 文件损坏时安全回退为空存储
        }

        return new CliOrchestratorTokenStoreDto();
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
        IEnumerable<KeyValuePair<string, string>>? extraQuery = null,
        string? orchestratorTokenOverride = null,
        string? runIdHint = null)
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
        AttachContextValue(ProtocolConsts.HEADER_ADAPTER, ProtocolConsts.QUERY_ADAPTER, AdapterName);
        AttachContextValue(ProtocolConsts.HEADER_CWD, ProtocolConsts.QUERY_CWD, CurrentDirectory);
        AttachContextValue(ProtocolConsts.HEADER_ROLE, ProtocolConsts.QUERY_ROLE, Role);
        AttachContextValue(ProtocolConsts.HEADER_TOOL_PROFILE, ProtocolConsts.QUERY_PROFILE, ToolProfile);

        string? effectiveOrchToken = ResolveOrchestratorToken(
            explicitOverride: orchestratorTokenOverride,
            repoId: effectiveRepo,
            taskId: effectiveTaskId,
            runId: runIdHint);
        if (!string.IsNullOrWhiteSpace(effectiveOrchToken) && ProtocolConsts.IsSafeAsciiHeaderValue(effectiveOrchToken))
        {
            asciiHeaders[ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN] = effectiveOrchToken.Trim();
        }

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
