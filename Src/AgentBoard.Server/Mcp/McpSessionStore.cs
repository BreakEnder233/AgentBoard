using System.Collections.Concurrent;
using System.Text.Json;
using AgentBoard.Protocol;

namespace AgentBoard.Server.Mcp;

public sealed record McpSessionState(
    string SessionId,
    bool SupportsMcpAppUi,
    string ProtocolVersion,
    string? ClientName,
    string? ClientVersion,
    DateTimeOffset CreatedAtUtc,
    DateTimeOffset LastAccessedAtUtc,
    string? DefaultRepoId = null,
    string? BoundAdapterSessionId = null,
    string? ClientCwd = null,
    string? ToolProfile = null,
    long? DefaultTaskId = null,
    string? RootAdapterSessionId = null,
    McpExposureMode? ExposureMode = null,
    string? BoundAdapterName = null);

public sealed record McpRequestContext(
    string? RepoId = null,
    string? AdapterSessionId = null,
    string? ClientCwd = null,
    string? ToolProfile = null,
    long? TaskId = null,
    string? RootAdapterSessionId = null,
    string? Role = null,
    McpExposureMode? ExposureMode = null,
    string? AdapterName = null,
    string? OrchestratorToken = null);

public sealed record McpJsonRpcHttpResult(
    int StatusCode,
    string? ResponseJson,
    string? SessionId = null,
    bool IsSessionExpired = false);

/// <summary>
/// MCP Streamable HTTP 会话表：
/// 维护 Mcp-Session-Id 的滑动过期生命周期（默认 24 小时），
/// 并在 initialize 握手阶段严格识别宿主是否具备 MCP App UI 能力（缺省 false）。
/// </summary>
public sealed class McpSessionStore
{
    public const string SESSION_HEADER_NAME = ProtocolConsts.HEADER_MCP_SESSION;
    public const string REPO_HEADER_NAME = ProtocolConsts.HEADER_REPO;
    public const string TASK_HEADER_NAME = ProtocolConsts.HEADER_TASK;
    public const string ADAPTER_SESSION_HEADER_NAME = ProtocolConsts.HEADER_SESSION;
    public const string ADAPTER_HEADER_NAME = ProtocolConsts.HEADER_ADAPTER;
    public const string ORCHESTRATOR_TOKEN_HEADER_NAME = ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN;
    public const string ROOT_SESSION_HEADER_NAME = ProtocolConsts.HEADER_ROOT_SESSION;
    public const string CWD_HEADER_NAME = ProtocolConsts.HEADER_CWD;
    public const string ROLE_HEADER_NAME = ProtocolConsts.HEADER_ROLE;
    public const string TOOL_PROFILE_HEADER_NAME = ProtocolConsts.HEADER_TOOL_PROFILE;
    public const string MCP_MODE_HEADER_NAME = ProtocolConsts.HEADER_MCP_MODE;
    public const string SESSION_EXPIRED_CODE = CliErrorCodes.SESSION_EXPIRED;
    public const string UNREGISTERED_WORKSPACE_REPO_CODE = CliErrorCodes.UNREGISTERED_WORKSPACE_REPO;
    public static readonly TimeSpan DefaultSlidingExpiration = TimeSpan.FromHours(24);

    private readonly ConcurrentDictionary<string, McpSessionEntry> _sessions = new(StringComparer.Ordinal);
    private readonly Func<DateTimeOffset> _clock;
    private readonly TimeSpan _slidingExpiration;

    private static readonly AsyncLocal<AmbientMcpHeaders> AmbientHeaders = new();

    public readonly record struct AmbientMcpHeaders(string? AdapterName, string? OrchestratorToken);

    public static AmbientMcpHeaders CurrentAmbientHeaders => AmbientHeaders.Value;

    public static IDisposable BeginAmbientHeaderScope(string? adapterName, string? orchestratorToken)
    {
        AmbientMcpHeaders previous = AmbientHeaders.Value;
        AmbientHeaders.Value = new AmbientMcpHeaders(
            string.IsNullOrWhiteSpace(adapterName) ? null : adapterName.Trim(),
            string.IsNullOrWhiteSpace(orchestratorToken) ? null : orchestratorToken.Trim());
        return new AmbientHeaderScope(previous);
    }

    private sealed class AmbientHeaderScope(AmbientMcpHeaders previous) : IDisposable
    {
        private bool _disposed;
        public void Dispose()
        {
            if (_disposed)
            {
                return;
            }
            _disposed = true;
            AmbientHeaders.Value = previous;
        }
    }

    public McpSessionStore(
        TimeSpan? slidingExpiration = null,
        Func<DateTimeOffset>? clock = null)
    {
        if (slidingExpiration.HasValue && slidingExpiration.Value <= TimeSpan.Zero)
        {
            throw new ArgumentOutOfRangeException(nameof(slidingExpiration), "滑动过期时间必须大于 0。");
        }

        _slidingExpiration = slidingExpiration ?? DefaultSlidingExpiration;
        _clock = clock ?? (() => DateTimeOffset.UtcNow);
    }

    public TimeSpan SlidingExpiration => _slidingExpiration;

    public int ActiveSessionCount
    {
        get
        {
            PruneExpired(_clock());
            return _sessions.Count;
        }
    }

    public McpSessionState CreateSession(
        bool supportsMcpAppUi,
        string protocolVersion,
        string? clientName = null,
        string? clientVersion = null,
        string? defaultRepoId = null,
        string? boundAdapterSessionId = null,
        string? clientCwd = null,
        string? toolProfile = null,
        long? defaultTaskId = null,
        string? rootAdapterSessionId = null,
        McpExposureMode? exposureMode = null,
        string? boundAdapterName = null)
    {
        DateTimeOffset now = _clock();
        PruneExpired(now);

        string sessionId = $"mcp_{Guid.NewGuid():N}";
        long? normalizedTaskId = defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null;
        McpSessionEntry entry = new(
            sessionId,
            supportsMcpAppUi,
            string.IsNullOrWhiteSpace(protocolVersion) ? "2025-03-26" : protocolVersion.Trim(),
            string.IsNullOrWhiteSpace(clientName) ? null : clientName.Trim(),
            string.IsNullOrWhiteSpace(clientVersion) ? null : clientVersion.Trim(),
            now,
            now,
            string.IsNullOrWhiteSpace(defaultRepoId) ? null : defaultRepoId.Trim(),
            string.IsNullOrWhiteSpace(boundAdapterSessionId) ? null : boundAdapterSessionId.Trim(),
            string.IsNullOrWhiteSpace(clientCwd) ? null : clientCwd.Trim(),
            string.IsNullOrWhiteSpace(toolProfile) ? null : toolProfile.Trim(),
            normalizedTaskId,
            string.IsNullOrWhiteSpace(rootAdapterSessionId) ? null : rootAdapterSessionId.Trim(),
            exposureMode,
            string.IsNullOrWhiteSpace(boundAdapterName) ? null : boundAdapterName.Trim());

        _sessions[sessionId] = entry;
        return entry.ToSnapshot();
    }

    public bool TryGetAndTouch(string? sessionId, out McpSessionState? session)
    {
        session = null;
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        string normalized = sessionId.Trim();
        if (!_sessions.TryGetValue(normalized, out McpSessionEntry? entry))
        {
            return false;
        }

        DateTimeOffset now = _clock();
        if (entry.TryTouchIfValid(now, _slidingExpiration, out McpSessionState? refreshed))
        {
            session = refreshed;
            return true;
        }

        _sessions.TryRemove(new KeyValuePair<string, McpSessionEntry>(normalized, entry));
        return false;
    }

    public bool RemoveSession(string? sessionId)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        return _sessions.TryRemove(sessionId.Trim(), out _);
    }

    public void Clear()
    {
        _sessions.Clear();
    }

    /// <summary>
    /// 从 initialize 请求的 params.capabilities 中识别宿主是否支持 MCP App UI 能力。
    /// 安全铁律：缺省一律为 false，严禁将普通 AI 客户端误判为具备 UI 审批能力。
    /// </summary>
    public static bool DetectSupportsMcpAppUi(JsonElement initializeRoot)
    {
        if (initializeRoot.ValueKind != JsonValueKind.Object ||
            !initializeRoot.TryGetProperty("params", out JsonElement paramsEl) ||
            paramsEl.ValueKind != JsonValueKind.Object ||
            !paramsEl.TryGetProperty("capabilities", out JsonElement capsEl) ||
            capsEl.ValueKind != JsonValueKind.Object)
        {
            return false;
        }

        if (capsEl.TryGetProperty("extensions", out JsonElement extEl) && extEl.ValueKind == JsonValueKind.Object)
        {
            if (IsUiExtensionEnabled(extEl, "io.modelcontextprotocol/ui") ||
                IsUiExtensionEnabled(extEl, "com.google.antigravity/ui"))
            {
                return true;
            }
        }

        if (capsEl.TryGetProperty("experimental", out JsonElement expEl) && expEl.ValueKind == JsonValueKind.Object)
        {
            if (IsUiExtensionEnabled(expEl, "io.modelcontextprotocol/ui") ||
                IsUiExtensionEnabled(expEl, "com.google.antigravity/ui") ||
                IsUiExtensionEnabled(expEl, "ui") ||
                IsUiExtensionEnabled(expEl, "mcpApps") ||
                IsUiExtensionEnabled(expEl, "mcpApp"))
            {
                return true;
            }
        }

        if (capsEl.TryGetProperty("ui", out JsonElement uiEl) && IsUiCapabilityValueEnabled(uiEl))
        {
            return true;
        }

        return false;
    }

    public static (string? Name, string? Version) ExtractClientInfo(JsonElement initializeRoot)
    {
        if (initializeRoot.ValueKind != JsonValueKind.Object ||
            !initializeRoot.TryGetProperty("params", out JsonElement paramsEl) ||
            paramsEl.ValueKind != JsonValueKind.Object ||
            !paramsEl.TryGetProperty("clientInfo", out JsonElement infoEl) ||
            infoEl.ValueKind != JsonValueKind.Object)
        {
            return (null, null);
        }

        string? name = infoEl.TryGetProperty("name", out JsonElement nEl) && nEl.ValueKind == JsonValueKind.String
            ? nEl.GetString()
            : null;
        string? version = infoEl.TryGetProperty("version", out JsonElement vEl) && vEl.ValueKind == JsonValueKind.String
            ? vEl.GetString()
            : null;
        return (name, version);
    }

    private static bool IsUiExtensionEnabled(JsonElement container, string key)
    {
        return container.TryGetProperty(key, out JsonElement value) && IsUiCapabilityValueEnabled(value);
    }

    private static bool IsUiCapabilityValueEnabled(JsonElement value)
    {
        if (value.ValueKind == JsonValueKind.True)
        {
            return true;
        }

        if (value.ValueKind != JsonValueKind.Object)
        {
            return false;
        }

        if (value.TryGetProperty("enabled", out JsonElement enabledEl) && enabledEl.ValueKind == JsonValueKind.False)
        {
            return false;
        }

        if (value.TryGetProperty("supported", out JsonElement supportedEl) && supportedEl.ValueKind == JsonValueKind.False)
        {
            return false;
        }

        if (value.TryGetProperty("mimeTypes", out JsonElement mimeTypesEl) && mimeTypesEl.ValueKind == JsonValueKind.Array)
        {
            bool hasAny = false;
            foreach (JsonElement mimeEl in mimeTypesEl.EnumerateArray())
            {
                hasAny = true;
                if (mimeEl.ValueKind == JsonValueKind.String)
                {
                    string mime = mimeEl.GetString() ?? string.Empty;
                    if (mime.Contains("mcp-app", StringComparison.OrdinalIgnoreCase) ||
                        mime.Contains("text/html", StringComparison.OrdinalIgnoreCase))
                    {
                        return true;
                    }
                }
            }

            return !hasAny;
        }

        return true;
    }

    private void PruneExpired(DateTimeOffset now)
    {
        foreach (KeyValuePair<string, McpSessionEntry> kv in _sessions)
        {
            if (kv.Value.IsExpired(now, _slidingExpiration))
            {
                _sessions.TryRemove(kv);
            }
        }
    }

    private sealed class McpSessionEntry
    {
        private readonly Lock _lock = new();
        private readonly string _sessionId;
        private readonly bool _supportsMcpAppUi;
        private readonly string _protocolVersion;
        private readonly string? _clientName;
        private readonly string? _clientVersion;
        private readonly DateTimeOffset _createdAtUtc;
        private readonly string? _defaultRepoId;
        private readonly string? _boundAdapterSessionId;
        private readonly string? _clientCwd;
        private readonly string? _toolProfile;
        private readonly long? _defaultTaskId;
        private readonly string? _rootAdapterSessionId;
        private readonly McpExposureMode? _exposureMode;
        private readonly string? _boundAdapterName;
        private DateTimeOffset _lastAccessedAtUtc;

        public McpSessionEntry(
            string sessionId,
            bool supportsMcpAppUi,
            string protocolVersion,
            string? clientName,
            string? clientVersion,
            DateTimeOffset createdAtUtc,
            DateTimeOffset lastAccessedAtUtc,
            string? defaultRepoId,
            string? boundAdapterSessionId,
            string? clientCwd,
            string? toolProfile,
            long? defaultTaskId,
            string? rootAdapterSessionId,
            McpExposureMode? exposureMode,
            string? boundAdapterName)
        {
            _sessionId = sessionId;
            _supportsMcpAppUi = supportsMcpAppUi;
            _protocolVersion = protocolVersion;
            _clientName = clientName;
            _clientVersion = clientVersion;
            _createdAtUtc = createdAtUtc;
            _lastAccessedAtUtc = lastAccessedAtUtc;
            _defaultRepoId = defaultRepoId;
            _boundAdapterSessionId = boundAdapterSessionId;
            _clientCwd = clientCwd;
            _toolProfile = toolProfile;
            _defaultTaskId = defaultTaskId;
            _rootAdapterSessionId = rootAdapterSessionId;
            _exposureMode = exposureMode;
            _boundAdapterName = boundAdapterName;
        }

        public bool IsExpired(DateTimeOffset now, TimeSpan slidingExpiration)
        {
            lock (_lock)
            {
                return now - _lastAccessedAtUtc > slidingExpiration;
            }
        }

        public bool TryTouchIfValid(DateTimeOffset now, TimeSpan slidingExpiration, out McpSessionState? state)
        {
            lock (_lock)
            {
                if (now - _lastAccessedAtUtc > slidingExpiration)
                {
                    state = null;
                    return false;
                }

                _lastAccessedAtUtc = now;
                state = new McpSessionState(
                    _sessionId,
                    _supportsMcpAppUi,
                    _protocolVersion,
                    _clientName,
                    _clientVersion,
                    _createdAtUtc,
                    _lastAccessedAtUtc,
                    _defaultRepoId,
                    _boundAdapterSessionId,
                    _clientCwd,
                    _toolProfile,
                    _defaultTaskId,
                    _rootAdapterSessionId,
                    _exposureMode,
                    _boundAdapterName);
                return true;
            }
        }

        public McpSessionState ToSnapshot()
        {
            lock (_lock)
            {
                return new McpSessionState(
                    _sessionId,
                    _supportsMcpAppUi,
                    _protocolVersion,
                    _clientName,
                    _clientVersion,
                    _createdAtUtc,
                    _lastAccessedAtUtc,
                    _defaultRepoId,
                    _boundAdapterSessionId,
                    _clientCwd,
                    _toolProfile,
                    _defaultTaskId,
                    _rootAdapterSessionId,
                    _exposureMode,
                    _boundAdapterName);
            }
        }
    }
}
