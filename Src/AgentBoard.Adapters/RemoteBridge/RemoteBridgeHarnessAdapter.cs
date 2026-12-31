using System.Globalization;
using System.Net;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Helpers;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Adapters.RemoteBridge;

/// <summary>
/// 通用远程插件桥接适配器：通过标准本机 HTTP 协议对接外部宿主插件（如 DeepSeek Harness Desktop 插件）。
/// </summary>
public sealed class RemoteBridgeHarnessAdapter : IHarnessAdapter, IProbeableHarnessAdapter, IModelRefreshableHarnessAdapter
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    private readonly IHttpClientFactory _httpClientFactory;
    private readonly ILogger? _logger;
    private readonly Lock _stateLock = new();
    private RemoteBridgeRegistration _registration;
    private IReadOnlyList<AdapterModelOption> _cachedModels;
    private Dictionary<string, string> _cachedTierModels;
    private bool _isAvailable;
    private string _statusSummary;
    private bool _supportsLiveSteering = true;
    private string? _steeringDegradationReason;
    private long _generation;

    public RemoteBridgeHarnessAdapter(
        RemoteBridgeRegistration registration,
        IHttpClientFactory httpClientFactory,
        bool initiallyAvailable = false,
        ILogger? logger = null)
    {
        ArgumentNullException.ThrowIfNull(registration);
        ArgumentNullException.ThrowIfNull(httpClientFactory);

        string normalizedName = HarnessAdapterRegistry.ValidateDynamicAdapterName(registration.AdapterName);
        string normalizedUrl = RemoteBridgeUrlValidator.NormalizeAndValidate(registration.BaseUrl);

        _httpClientFactory = httpClientFactory;
        _logger = logger;
        _registration = new RemoteBridgeRegistration
        {
            AdapterName = normalizedName,
            DisplayName = string.IsNullOrWhiteSpace(registration.DisplayName) ? normalizedName : registration.DisplayName.Trim(),
            BaseUrl = normalizedUrl,
            AuthToken = string.IsNullOrWhiteSpace(registration.AuthToken) ? null : registration.AuthToken.Trim(),
            OpenHintTemplate = string.IsNullOrWhiteSpace(registration.OpenHintTemplate) ? null : registration.OpenHintTemplate.Trim(),
            Models = NormalizeModels(normalizedName, registration.Models),
            TierModels = NormalizeTierModels(registration.TierModels),
            PluginVersion = NormalizeOptional(registration.PluginVersion),
            PluginCodeHash = NormalizeOptional(registration.PluginCodeHash),
            PluginLoadedAt = NormalizeOptional(registration.PluginLoadedAt),
            PluginBuildTime = NormalizeOptional(registration.PluginBuildTime),
            RegisteredAtUtc = registration.RegisteredAtUtc == default ? DateTimeOffset.UtcNow : registration.RegisteredAtUtc,
            LastSeenAtUtc = registration.LastSeenAtUtc == default ? DateTimeOffset.UtcNow : registration.LastSeenAtUtc
        };
        _cachedModels = _registration.Models.ToList();
        _cachedTierModels = new Dictionary<string, string>(_registration.TierModels ?? new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase), StringComparer.OrdinalIgnoreCase);
        _isAvailable = initiallyAvailable;
        _statusSummary = initiallyAvailable
            ? FormatConnectedStatusSummary(_registration)
            : $"待检测远程插件连通性（{_registration.BaseUrl}）";
    }

    public string Name => _registration.AdapterName;

    public bool IsAvailable
    {
        get
        {
            lock (_stateLock)
            {
                return _isAvailable;
            }
        }
    }

    public string StatusSummary
    {
        get
        {
            lock (_stateLock)
            {
                return _statusSummary;
            }
        }
    }

    public HarnessCapabilities Capabilities
    {
        get
        {
            string displayName;
            bool supportsLiveSteering;
            string? steeringDegradationReason;
            lock (_stateLock)
            {
                displayName = _registration.DisplayName;
                supportsLiveSteering = _supportsLiveSteering;
                steeringDegradationReason = _steeringDegradationReason;
            }

            return new HarnessCapabilities
            {
                DisplayName = displayName,
                TransportKind = Enum_HarnessTransportKind.RemoteBridge,
                SupportsLiveProbe = true,
                SupportsConnectionConfig = false,
                SupportsDynamicModelSync = true,
                SupportsInterruptWithoutArchive = true,
                SupportsSessionResume = true,
                SupportsLiveSteering = supportsLiveSteering,
                SupportsAuthoritativeSessionLookup = true,
                SteeringDegradationReason = steeringDegradationReason,
                PromptProfile = HarnessPromptProfile.RemoteBridge
            };
        }
    }

    public long CurrentGeneration
    {
        get
        {
            lock (_stateLock)
            {
                return _generation;
            }
        }
    }

    public RemoteBridgeRegistration GetRegistrationSnapshot()
    {
        lock (_stateLock)
        {
            return BuildRegistrationSnapshotLocked();
        }
    }

    public (RemoteBridgeRegistration Snapshot, long Generation) GetRegistrationSnapshotWithGeneration()
    {
        lock (_stateLock)
        {
            return (BuildRegistrationSnapshotLocked(), _generation);
        }
    }

    private RemoteBridgeRegistration BuildRegistrationSnapshotLocked()
    {
        return new RemoteBridgeRegistration
        {
            AdapterName = _registration.AdapterName,
            DisplayName = _registration.DisplayName,
            BaseUrl = _registration.BaseUrl,
            AuthToken = _registration.AuthToken,
            OpenHintTemplate = _registration.OpenHintTemplate,
            Models = _cachedModels.ToList(),
            TierModels = new Dictionary<string, string>(_cachedTierModels, StringComparer.OrdinalIgnoreCase),
            PluginVersion = _registration.PluginVersion,
            PluginCodeHash = _registration.PluginCodeHash,
            PluginLoadedAt = _registration.PluginLoadedAt,
            PluginBuildTime = _registration.PluginBuildTime,
            RegisteredAtUtc = _registration.RegisteredAtUtc,
            LastSeenAtUtc = _registration.LastSeenAtUtc
        };
    }

    public void UpdateRegistration(RemoteBridgeRegistration registration, bool markAvailable = true)
    {
        ArgumentNullException.ThrowIfNull(registration);
        string normalizedUrl = RemoteBridgeUrlValidator.NormalizeAndValidate(registration.BaseUrl);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        lock (_stateLock)
        {
            List<AdapterModelOption> normalizedModels = NormalizeModels(_registration.AdapterName, registration.Models);
            Dictionary<string, string> normalizedTiers = NormalizeTierModels(registration.TierModels);
            _registration = new RemoteBridgeRegistration
            {
                AdapterName = _registration.AdapterName,
                DisplayName = string.IsNullOrWhiteSpace(registration.DisplayName) ? _registration.DisplayName : registration.DisplayName.Trim(),
                BaseUrl = normalizedUrl,
                AuthToken = string.IsNullOrWhiteSpace(registration.AuthToken) ? null : registration.AuthToken.Trim(),
                OpenHintTemplate = string.IsNullOrWhiteSpace(registration.OpenHintTemplate) ? null : registration.OpenHintTemplate.Trim(),
                Models = normalizedModels.Count > 0 ? normalizedModels : _cachedModels.ToList(),
                TierModels = normalizedTiers.Count > 0 ? normalizedTiers : new Dictionary<string, string>(_cachedTierModels, StringComparer.OrdinalIgnoreCase),
                PluginVersion = NormalizeOptional(registration.PluginVersion) ?? _registration.PluginVersion,
                PluginCodeHash = NormalizeOptional(registration.PluginCodeHash) ?? _registration.PluginCodeHash,
                PluginLoadedAt = NormalizeOptional(registration.PluginLoadedAt) ?? _registration.PluginLoadedAt,
                PluginBuildTime = NormalizeOptional(registration.PluginBuildTime) ?? _registration.PluginBuildTime,
                RegisteredAtUtc = _registration.RegisteredAtUtc,
                LastSeenAtUtc = now
            };

            if (normalizedModels.Count > 0)
            {
                _cachedModels = normalizedModels;
            }

            if (normalizedTiers.Count > 0)
            {
                _cachedTierModels = normalizedTiers;
            }

            _isAvailable = markAvailable;
            _statusSummary = markAvailable
                ? FormatConnectedStatusSummary(_registration)
                : $"待检测远程插件连通性（{_registration.BaseUrl}）";
            _generation++;
        }
    }

    public IReadOnlyList<AdapterModelOption> GetBuiltInModels()
    {
        lock (_stateLock)
        {
            return _cachedModels;
        }
    }

    public string ResolveUnconfiguredTierFallback(string tierKey, string fallbackModel)
    {
        if (!UserModelTiersConfig.TryNormalizeTierKey(tierKey, out string normalizedTier))
        {
            return fallbackModel;
        }

        lock (_stateLock)
        {
            if (_cachedTierModels.TryGetValue(normalizedTier, out string? mapped) && !string.IsNullOrWhiteSpace(mapped))
            {
                return mapped;
            }
        }

        return fallbackModel;
    }

    public async Task<HarnessProbeResult> ProbeAsync(bool clearOnFailure, CancellationToken cancellationToken)
    {
        (RemoteBridgeRegistration snapshot, long snapshotGeneration) = GetRegistrationSnapshotWithGeneration();
        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(TimeSpan.FromSeconds(AdapterConsts.REMOTE_BRIDGE_PROBE_TIMEOUT_SECONDS));

        try
        {
            using HttpRequestMessage request = CreateRequest(HttpMethod.Get, snapshot, AdapterConsts.REMOTE_BRIDGE_PATH_HEALTH);
            using HttpResponseMessage response = await CreateHttpClient().SendAsync(request, timeoutCts.Token).ConfigureAwait(false);
            string body = await response.Content.ReadAsStringAsync(timeoutCts.Token).ConfigureAwait(false);

            if (!response.IsSuccessStatusCode)
            {
                string failSummary = $"远程插件探活失败（HTTP {(int)response.StatusCode}，{snapshot.BaseUrl}）";
                _logger?.LogWarning("远程插件 {AdapterName} 探活失败（HTTP {StatusCode}，{BaseUrl}）。", Name, (int)response.StatusCode, snapshot.BaseUrl);
                MarkOfflineIfGeneration(snapshotGeneration, failSummary);
                return new HarnessProbeResult
                {
                    AdapterName = Name,
                    Connected = false,
                    StatusSummary = StatusSummary,
                    Message = string.IsNullOrWhiteSpace(body) ? failSummary : $"{failSummary}：{body}",
                    SyncedModelCount = GetBuiltInModels().Count,
                    Details = new Dictionary<string, string> { ["baseUrl"] = snapshot.BaseUrl }
                };
            }

            (List<AdapterModelOption>? parsedModels, Dictionary<string, string>? parsedTierModels) =
                TryParseModelsAndTiersFromJson(Name, body);
            string? remoteStatus = TryReadStringProperty(body, "statusSummary") ?? TryReadStringProperty(body, "message");
            string? remoteVersion = NormalizeOptional(TryReadStringProperty(body, "pluginVersion"));
            string? remoteCodeHash = NormalizeOptional(TryReadStringProperty(body, "pluginCodeHash"));
            string? remoteLoadedAt = NormalizeOptional(TryReadStringProperty(body, "pluginLoadedAt"));
            string? remoteBuildTime = NormalizeOptional(TryReadStringProperty(body, "pluginBuildTime"));
            (bool? remoteSupportsLiveSteering, string? remoteSteeringDegradationReason) = TryReadSteeringCapabilities(body);

            string okSummary;
            int modelCount;
            RemoteBridgeRegistration updatedSnapshot;
            lock (_stateLock)
            {
                // 代次 CAS 保护：若探活期间发生新注册/重连（_generation 推进），禁止过期探活回写覆盖新连接状态与模型表。
                if (_generation != snapshotGeneration)
                {
                    okSummary = _statusSummary;
                    modelCount = _cachedModels.Count;
                    updatedSnapshot = BuildRegistrationSnapshotLocked();
                }
                else
                {
                    if (parsedModels is not null)
                    {
                        _cachedModels = parsedModels;
                    }

                    if (parsedTierModels is not null)
                    {
                        _cachedTierModels = parsedTierModels;
                    }

                    if (remoteSupportsLiveSteering.HasValue)
                    {
                        _supportsLiveSteering = remoteSupportsLiveSteering.Value;
                        _steeringDegradationReason = remoteSupportsLiveSteering.Value
                            ? null
                            : (remoteSteeringDegradationReason ?? "远程桥接插件当前未声明支持运行中原地追发，补充指令已降级至下一步骤边界队列。");
                    }
                    else if (remoteSteeringDegradationReason is not null)
                    {
                        _steeringDegradationReason = remoteSteeringDegradationReason;
                    }

                    _isAvailable = true;
                    _registration = new RemoteBridgeRegistration
                    {
                        AdapterName = _registration.AdapterName,
                        DisplayName = _registration.DisplayName,
                        BaseUrl = _registration.BaseUrl,
                        AuthToken = _registration.AuthToken,
                        OpenHintTemplate = _registration.OpenHintTemplate,
                        Models = _cachedModels.ToList(),
                        TierModels = new Dictionary<string, string>(_cachedTierModels, StringComparer.OrdinalIgnoreCase),
                        PluginVersion = remoteVersion ?? _registration.PluginVersion,
                        PluginCodeHash = remoteCodeHash ?? _registration.PluginCodeHash,
                        PluginLoadedAt = remoteLoadedAt ?? _registration.PluginLoadedAt,
                        PluginBuildTime = remoteBuildTime ?? _registration.PluginBuildTime,
                        RegisteredAtUtc = _registration.RegisteredAtUtc,
                        LastSeenAtUtc = DateTimeOffset.UtcNow
                    };
                    okSummary = !string.IsNullOrWhiteSpace(remoteStatus)
                        ? remoteStatus
                        : FormatConnectedStatusSummary(_registration);
                    _statusSummary = okSummary;
                    modelCount = _cachedModels.Count;
                    updatedSnapshot = _registration;
                }
            }

            Dictionary<string, string> details = new() { ["baseUrl"] = updatedSnapshot.BaseUrl };
            if (!string.IsNullOrWhiteSpace(updatedSnapshot.PluginVersion))
            {
                details["pluginVersion"] = updatedSnapshot.PluginVersion;
            }
            if (!string.IsNullOrWhiteSpace(updatedSnapshot.PluginCodeHash))
            {
                details["pluginCodeHash"] = updatedSnapshot.PluginCodeHash;
            }
            if (!string.IsNullOrWhiteSpace(updatedSnapshot.PluginLoadedAt))
            {
                details["pluginLoadedAt"] = updatedSnapshot.PluginLoadedAt;
            }

            return new HarnessProbeResult
            {
                AdapterName = Name,
                Connected = true,
                StatusSummary = okSummary,
                Message = okSummary,
                SyncedModelCount = modelCount,
                Details = details
            };
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            string timeoutMsg = $"连接远程插件 {snapshot.BaseUrl} 超时（{AdapterConsts.REMOTE_BRIDGE_PROBE_TIMEOUT_SECONDS} 秒内未响应）。";
            _logger?.LogWarning("远程插件 {AdapterName} 探活超时（{BaseUrl}）。", Name, snapshot.BaseUrl);
            MarkOfflineIfGeneration(snapshotGeneration, timeoutMsg);
            return new HarnessProbeResult
            {
                AdapterName = Name,
                Connected = false,
                StatusSummary = StatusSummary,
                Message = timeoutMsg,
                SyncedModelCount = GetBuiltInModels().Count,
                Details = new Dictionary<string, string> { ["baseUrl"] = snapshot.BaseUrl }
            };
        }
        catch (Exception ex)
        {
            string errMsg = $"无法连接到远程插件 {snapshot.BaseUrl}：{ex.Message}";
            _logger?.LogWarning(ex, "远程插件 {AdapterName} 探活异常（{BaseUrl}）。", Name, snapshot.BaseUrl);
            MarkOfflineIfGeneration(snapshotGeneration, errMsg);
            return new HarnessProbeResult
            {
                AdapterName = Name,
                Connected = false,
                StatusSummary = StatusSummary,
                Message = errMsg,
                SyncedModelCount = GetBuiltInModels().Count,
                Details = new Dictionary<string, string> { ["baseUrl"] = snapshot.BaseUrl }
            };
        }
    }

    public async Task<IReadOnlyList<AdapterModelOption>> RefreshModelsAsync(CancellationToken cancellationToken)
    {
        _ = await ProbeAsync(clearOnFailure: false, cancellationToken).ConfigureAwait(false);
        return GetBuiltInModels();
    }

    public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
    {
        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        Dictionary<string, object?> payload = new()
        {
            ["ownerKind"] = request.OwnerKind.ToString(),
            ["repositoryId"] = request.EffectiveRepositoryId,
            ["toolProfile"] = request.ToolProfile,
            ["role"] = request.ToolProfile,
            ["serverUrl"] = HarnessEnvironmentHelper.ResolveAgentBoardServerUrl(request.ServerUrl),
            ["sessionTitle"] = request.SessionTitle,
            // 严禁在 C# 侧预加只读文本前缀，避免与远程桥接插件（如 dsh-bridge.js）叠加双重横幅。
            ["prompt"] = request.Prompt,
            ["model"] = request.EffectiveModel,
            ["executionMode"] = request.ExecutionMode.ToString(),
            ["worktreePath"] = request.EffectiveWorkingDirectory,
            ["readOnlyMode"] = request.ReadOnlyMode,
            ["readOnlyModeKind"] = request.ReadOnlyModeKind.ToString(),
            ["tags"] = request.Tags
        };

        if (request.IsDelegation)
        {
            DelegationLaunchContext delegation = request.RequireDelegationContext();
            string runId = delegation.RunId.Trim();
            string rootRunId = !string.IsNullOrWhiteSpace(delegation.RootRunId) ? delegation.RootRunId.Trim() : runId;
            payload["delegationRunId"] = runId;
            payload["rootRunId"] = rootRunId;
            if (!string.IsNullOrWhiteSpace(delegation.ParentRunId))
            {
                payload["parentRunId"] = delegation.ParentRunId.Trim();
            }
            payload["delegationDepth"] = delegation.DelegationDepth;
        }
        else
        {
            payload["taskId"] = request.RequireTask().Id;
        }

        using HttpRequestMessage httpRequest = CreateJsonRequest(HttpMethod.Post, snapshot, AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS, payload);
        using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, cancellationToken).ConfigureAwait(false);
        string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        if (!response.IsSuccessStatusCode)
        {
            throw new InvalidOperationException($"远程插件 {Name} 启动会话失败（HTTP {(int)response.StatusCode}）：{body}");
        }

        using JsonDocument doc = JsonDocument.Parse(string.IsNullOrWhiteSpace(body) ? "{}" : body);
        JsonElement root = doc.RootElement;
        string? sessionId = TryGetString(root, "sessionId") ?? TryGetString(root, "id");
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            throw new InvalidOperationException($"远程插件 {Name} 启动会话未返回有效的 sessionId。");
        }

        string sessionTitle = TryGetString(root, "sessionTitle") ?? request.SessionTitle;
        string? openHint = TryGetString(root, "openHint");
        return new AdapterLaunchResult
        {
            SessionId = sessionId.Trim(),
            SessionTitle = sessionTitle,
            OpenHint = string.IsNullOrWhiteSpace(openHint) ? BuildSessionOpenHint(sessionId.Trim()) : openHint.Trim()
        };
    }

    public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken) =>
        SendPromptInternalAsync(sessionId, prompt, liveSteering: false, cancellationToken);

    public Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default) =>
        SendPromptInternalAsync(sessionId, prompt, liveSteering: true, cancellationToken);

    private async Task<bool> SendPromptInternalAsync(
        string sessionId,
        string prompt,
        bool liveSteering,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(prompt))
        {
            return false;
        }

        string trimmedId = sessionId.Trim();
        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        string path = $"{AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS}/{Uri.EscapeDataString(trimmedId)}/messages";
        Dictionary<string, object?> payload = new()
        {
            ["prompt"] = prompt
        };
        if (liveSteering)
        {
            payload["liveSteering"] = true;
        }

        try
        {
            using HttpRequestMessage httpRequest = CreateJsonRequest(HttpMethod.Post, snapshot, path, payload);
            using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, cancellationToken).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                _logger?.LogWarning(
                    "向远程插件 {AdapterName} 会话 {SessionId} 发送指令失败（HTTP {StatusCode}，liveSteering={LiveSteering}）。",
                    Name,
                    trimmedId,
                    (int)response.StatusCode,
                    liveSteering);
                return false;
            }

            string responseBody = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(responseBody))
            {
                try
                {
                    using JsonDocument doc = JsonDocument.Parse(responseBody);
                    if (doc.RootElement.ValueKind == JsonValueKind.Object)
                    {
                        if (doc.RootElement.TryGetProperty("accepted", out JsonElement accEl) && accEl.ValueKind == JsonValueKind.False)
                        {
                            return false;
                        }
                        if (doc.RootElement.TryGetProperty("delivered", out JsonElement delEl) && delEl.ValueKind == JsonValueKind.False)
                        {
                            return false;
                        }
                    }
                }
                catch
                {
                    // 非 JSON 2xx 响应按兼容成功处理。
                }
            }

            return true;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(
                ex,
                "向远程插件 {AdapterName} 会话 {SessionId} 发送指令异常（liveSteering={LiveSteering}）。",
                Name,
                trimmedId,
                liveSteering);
            return false;
        }
    }

    public async Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Unknown,
                OpenHint = BuildSessionOpenHint(sessionId)
            };
        }

        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        string path = $"{AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS}/{Uri.EscapeDataString(sessionId.Trim())}";
        using HttpRequestMessage httpRequest = CreateRequest(HttpMethod.Get, snapshot, path);
        using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, cancellationToken).ConfigureAwait(false);

        if (response.StatusCode == HttpStatusCode.NotFound)
        {
            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.NotFound,
                OpenHint = BuildSessionOpenHint(sessionId)
            };
        }

        string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        if (!response.IsSuccessStatusCode)
        {
            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Unknown,
                Summary = $"HTTP {(int)response.StatusCode}",
                OpenHint = BuildSessionOpenHint(sessionId)
            };
        }

        using JsonDocument doc = JsonDocument.Parse(string.IsNullOrWhiteSpace(body) ? "{}" : body);
        JsonElement root = doc.RootElement;
        string? rawState = TryGetString(root, "runState") ?? TryGetString(root, "status") ?? TryGetString(root, "state");
        string? title = TryGetString(root, "title") ?? TryGetString(root, "sessionTitle");
        string? summary = TryGetString(root, "summary") ?? rawState;
        string? openHint = TryGetString(root, "openHint");
        DateTimeOffset? updateTimeUtc = TryParseTimestamp(
            TryGetString(root, "updateTimeUtc") ?? TryGetString(root, "updatedAt"));

        return new AdapterSessionStatus
        {
            RunState = MapRunState(rawState),
            Title = title,
            Summary = summary,
            OpenHint = string.IsNullOrWhiteSpace(openHint) ? BuildSessionOpenHint(sessionId) : openHint.Trim(),
            UpdateTimeUtc = updateTimeUtc
        };
    }

    public async Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string trimmedId = sessionId.Trim();
        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        string path = $"{AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS}/{Uri.EscapeDataString(trimmedId)}{AdapterConsts.REMOTE_BRIDGE_PATH_SESSION_USAGE_SUFFIX}";
        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(TimeSpan.FromSeconds(5));

        try
        {
            using HttpRequestMessage httpRequest = CreateRequest(HttpMethod.Get, snapshot, path);
            using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, timeoutCts.Token).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                _logger?.LogDebug(
                    "查询远程插件 {AdapterName} 会话 {SessionId} 用量失败（HTTP {StatusCode}）。",
                    Name,
                    trimmedId,
                    (int)response.StatusCode);
                return null;
            }

            string body = await response.Content.ReadAsStringAsync(timeoutCts.Token).ConfigureAwait(false);
            return AdapterUsageParser.TryParseFromJsonString(trimmedId, Name, body, "remote-bridge:usage");
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException ex)
        {
            _logger?.LogWarning(ex, "查询远程插件 {AdapterName} 会话 {SessionId} 用量超时（5s）。", Name, trimmedId);
            return null;
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "查询远程插件 {AdapterName} 会话 {SessionId} 用量异常。", Name, trimmedId);
            return null;
        }
    }

    public async Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        string path = $"{AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS}/{Uri.EscapeDataString(sessionId.Trim())}/cancel";
        try
        {
            using HttpRequestMessage httpRequest = CreateRequest(HttpMethod.Post, snapshot, path);
            using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, cancellationToken).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                _logger?.LogWarning("取消远程插件 {AdapterName} 会话 {SessionId} 失败（HTTP {StatusCode}）。", Name, sessionId.Trim(), (int)response.StatusCode);
            }
            return response.IsSuccessStatusCode;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "取消远程插件 {AdapterName} 会话 {SessionId} 异常。", Name, sessionId.Trim());
            return false;
        }
    }

    public async Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        string path = $"{AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS}/{Uri.EscapeDataString(sessionId.Trim())}/archive";
        try
        {
            using HttpRequestMessage httpRequest = CreateJsonRequest(HttpMethod.Post, snapshot, path, new { archived });
            using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, cancellationToken).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                _logger?.LogWarning("归档远程插件 {AdapterName} 会话 {SessionId}（archived={Archived}）失败（HTTP {StatusCode}）。", Name, sessionId.Trim(), archived, (int)response.StatusCode);
            }
            return response.IsSuccessStatusCode;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "归档远程插件 {AdapterName} 会话 {SessionId}（archived={Archived}）异常。", Name, sessionId.Trim(), archived);
            return false;
        }
    }

    public async Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken)
    {
        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        string path = $"{AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS}?taskId={taskId}";
        try
        {
            using HttpRequestMessage httpRequest = CreateRequest(HttpMethod.Get, snapshot, path);
            using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, cancellationToken).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                _logger?.LogWarning("查询远程插件 {AdapterName} 工单 #{TaskId} 会话列表失败（HTTP {StatusCode}）。", Name, taskId, (int)response.StatusCode);
                return [];
            }

            string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
            return ParseSessionIdList(body);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "查询远程插件 {AdapterName} 工单 #{TaskId} 会话列表异常。", Name, taskId);
            return [];
        }
    }

    public async Task<IReadOnlyList<string>> ListDelegationSessionIdsAsync(string delegationRunId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(delegationRunId))
        {
            return [];
        }

        string trimmedRunId = delegationRunId.Trim();
        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        string path = $"{AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS}?delegationRunId={Uri.EscapeDataString(trimmedRunId)}";
        try
        {
            using HttpRequestMessage httpRequest = CreateRequest(HttpMethod.Get, snapshot, path);
            using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, cancellationToken).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                _logger?.LogWarning("查询远程插件 {AdapterName} 委派 {RunId} 会话列表失败（HTTP {StatusCode}）。", Name, trimmedRunId, (int)response.StatusCode);
                return [];
            }

            string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
            return ParseSessionIdList(body);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "查询远程插件 {AdapterName} 委派 {RunId} 会话列表异常。", Name, trimmedRunId);
            return [];
        }
    }

    public async Task<bool> MarkSessionMergedAsync(
        string sessionId,
        long taskId,
        string? currentTitle,
        string mergedCommitHash,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        RemoteBridgeRegistration snapshot = GetRegistrationSnapshot();
        string path = $"{AdapterConsts.REMOTE_BRIDGE_PATH_SESSIONS}/{Uri.EscapeDataString(sessionId.Trim())}/merged";
        try
        {
            object payload = new { taskId, currentTitle, mergedCommitHash };
            using HttpRequestMessage httpRequest = CreateJsonRequest(HttpMethod.Post, snapshot, path, payload);
            using HttpResponseMessage response = await CreateHttpClient().SendAsync(httpRequest, cancellationToken).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                _logger?.LogWarning("标记远程插件 {AdapterName} 会话 {SessionId} 已合入失败（HTTP {StatusCode}）。", Name, sessionId.Trim(), (int)response.StatusCode);
            }
            return response.IsSuccessStatusCode;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "标记远程插件 {AdapterName} 会话 {SessionId} 已合入异常。", Name, sessionId.Trim());
            return false;
        }
    }

    public string BuildSessionOpenHint(string sessionId)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return string.Empty;
        }

        string? template;
        lock (_stateLock)
        {
            template = _registration.OpenHintTemplate;
        }

        if (!string.IsNullOrWhiteSpace(template))
        {
            return template.Replace("{sessionId}", sessionId.Trim(), StringComparison.Ordinal);
        }

        return $"{Name}://{sessionId.Trim()}";
    }

    private HttpClient CreateHttpClient()
    {
        return _httpClientFactory.CreateClient(AdapterConsts.REMOTE_BRIDGE_HTTP_CLIENT_NAME);
    }

    private static HttpRequestMessage CreateRequest(HttpMethod method, RemoteBridgeRegistration snapshot, string relativePath)
    {
        string url = $"{snapshot.BaseUrl}{relativePath}";
        HttpRequestMessage request = new(method, url);
        if (!string.IsNullOrWhiteSpace(snapshot.AuthToken))
        {
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", snapshot.AuthToken);
        }

        return request;
    }

    private static HttpRequestMessage CreateJsonRequest(HttpMethod method, RemoteBridgeRegistration snapshot, string relativePath, object payload)
    {
        HttpRequestMessage request = CreateRequest(method, snapshot, relativePath);
        string json = JsonSerializer.Serialize(payload, JsonOptions);
        request.Content = new StringContent(json, Encoding.UTF8, "application/json");
        return request;
    }

    private void MarkOfflineIfGeneration(long expectedGeneration, string summary)
    {
        lock (_stateLock)
        {
            if (_generation != expectedGeneration)
            {
                return;
            }

            _isAvailable = false;
            _statusSummary = summary;
        }
    }

    private static List<AdapterModelOption> NormalizeModels(string adapterName, IEnumerable<AdapterModelOption>? models)
    {
        List<AdapterModelOption> result = [];
        if (models is null)
        {
            return result;
        }

        int order = 0;
        foreach (AdapterModelOption item in models)
        {
            if (string.IsNullOrWhiteSpace(item.ModelId))
            {
                continue;
            }

            string id = item.ModelId.Trim();
            result.Add(new AdapterModelOption
            {
                AdapterName = adapterName,
                ModelId = id,
                DisplayName = string.IsNullOrWhiteSpace(item.DisplayName) ? id : item.DisplayName.Trim(),
                Description = item.Description?.Trim() ?? string.Empty,
                Source = string.IsNullOrWhiteSpace(item.Source) ? AdapterConsts.REMOTE_BRIDGE_MODEL_SOURCE : item.Source.Trim(),
                IsCustom = false,
                SortOrder = item.SortOrder > 0 ? item.SortOrder : order++
            });
        }

        return result;
    }

    private static Dictionary<string, string> NormalizeTierModels(IReadOnlyDictionary<string, string>? tierModels)
    {
        Dictionary<string, string> result = new(StringComparer.OrdinalIgnoreCase);
        if (tierModels is null)
        {
            return result;
        }

        foreach ((string key, string value) in tierModels)
        {
            if (UserModelTiersConfig.TryNormalizeTierKey(key, out string normalizedTier) && !string.IsNullOrWhiteSpace(value))
            {
                result[normalizedTier] = value.Trim();
            }
        }

        return result;
    }

    private static (List<AdapterModelOption>? Models, Dictionary<string, string>? TierModels) TryParseModelsAndTiersFromJson(
        string adapterName,
        string body)
    {
        if (string.IsNullOrWhiteSpace(body))
        {
            return (null, null);
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(body);
            if (doc.RootElement.ValueKind != JsonValueKind.Object)
            {
                return (null, null);
            }

            List<AdapterModelOption>? models = null;
            Dictionary<string, string>? tierModels = null;

            if (doc.RootElement.TryGetProperty("models", out JsonElement modelsEl) &&
                modelsEl.ValueKind == JsonValueKind.Array)
            {
                models = [];
                tierModels = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                int order = 0;
                foreach (JsonElement item in modelsEl.EnumerateArray())
                {
                    if (item.ValueKind == JsonValueKind.String)
                    {
                        string? rawId = item.GetString();
                        if (!string.IsNullOrWhiteSpace(rawId))
                        {
                            string id = rawId.Trim();
                            models.Add(new AdapterModelOption
                            {
                                AdapterName = adapterName,
                                ModelId = id,
                                DisplayName = id,
                                Description = string.Empty,
                                Source = AdapterConsts.REMOTE_BRIDGE_MODEL_SOURCE,
                                IsCustom = false,
                                SortOrder = order++
                            });
                        }
                        continue;
                    }

                    if (item.ValueKind != JsonValueKind.Object)
                    {
                        continue;
                    }

                    string? modelId = TryGetString(item, "modelId") ?? TryGetString(item, "id");
                    if (string.IsNullOrWhiteSpace(modelId))
                    {
                        continue;
                    }

                    string idTrimmed = modelId.Trim();
                    models.Add(new AdapterModelOption
                    {
                        AdapterName = adapterName,
                        ModelId = idTrimmed,
                        DisplayName = TryGetString(item, "displayName") ?? TryGetString(item, "name") ?? idTrimmed,
                        Description = TryGetString(item, "description") ?? string.Empty,
                        Source = AdapterConsts.REMOTE_BRIDGE_MODEL_SOURCE,
                        IsCustom = false,
                        SortOrder = order++
                    });

                    string? rawTier = TryGetString(item, "tier") ?? TryGetString(item, "modelTier");
                    if (!string.IsNullOrWhiteSpace(rawTier) &&
                        UserModelTiersConfig.TryNormalizeTierKey(rawTier, out string normalizedTier) &&
                        !tierModels.ContainsKey(normalizedTier))
                    {
                        tierModels[normalizedTier] = idTrimmed;
                    }
                }
            }

            if (doc.RootElement.TryGetProperty("tiers", out JsonElement tiersEl) &&
                tiersEl.ValueKind == JsonValueKind.Object)
            {
                tierModels ??= new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
                foreach (JsonProperty prop in tiersEl.EnumerateObject())
                {
                    if (prop.Value.ValueKind != JsonValueKind.String)
                    {
                        continue;
                    }

                    string? mappedModel = prop.Value.GetString();
                    if (!string.IsNullOrWhiteSpace(mappedModel) &&
                        UserModelTiersConfig.TryNormalizeTierKey(prop.Name, out string normalizedTier))
                    {
                        tierModels[normalizedTier] = mappedModel.Trim();
                    }
                }
            }

            return (models, tierModels);
        }
        catch
        {
            return (null, null);
        }
    }

    private static IReadOnlyList<string> ParseSessionIdList(string body)
    {
        List<string> ids = [];
        if (string.IsNullOrWhiteSpace(body))
        {
            return ids;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(body);
            JsonElement target = doc.RootElement;
            if (target.ValueKind == JsonValueKind.Object)
            {
                if (target.TryGetProperty("sessionIds", out JsonElement idsEl) && idsEl.ValueKind == JsonValueKind.Array)
                {
                    target = idsEl;
                }
                else if (target.TryGetProperty("sessions", out JsonElement sessionsEl) && sessionsEl.ValueKind == JsonValueKind.Array)
                {
                    target = sessionsEl;
                }
            }

            if (target.ValueKind != JsonValueKind.Array)
            {
                return ids;
            }

            foreach (JsonElement item in target.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.String)
                {
                    string? raw = item.GetString();
                    if (!string.IsNullOrWhiteSpace(raw))
                    {
                        ids.Add(raw.Trim());
                    }
                }
                else if (item.ValueKind == JsonValueKind.Object)
                {
                    string? id = TryGetString(item, "sessionId") ?? TryGetString(item, "id");
                    if (!string.IsNullOrWhiteSpace(id))
                    {
                        ids.Add(id.Trim());
                    }
                }
            }
        }
        catch
        {
            // 忽略非法 JSON。
        }

        return ids;
    }

    private static Enum_SessionRunState MapRunState(string? rawState)
    {
        if (string.IsNullOrWhiteSpace(rawState))
        {
            return Enum_SessionRunState.Unknown;
        }

        return rawState.Trim().ToLowerInvariant() switch
        {
            "idle" or "waiting" => Enum_SessionRunState.Idle,
            "running" or "active" or "working" => Enum_SessionRunState.Running,
            "cancelling" or "stopping" => Enum_SessionRunState.Cancelling,
            "exited" or "completed" or "done" or "failed" or "error" or "closed" or "archived" => Enum_SessionRunState.Exited,
            "notfound" or "not_found" => Enum_SessionRunState.NotFound,
            _ => Enum_SessionRunState.Unknown
        };
    }

    private static (bool? SupportsLiveSteering, string? DegradationReason) TryReadSteeringCapabilities(string body)
    {
        if (string.IsNullOrWhiteSpace(body))
        {
            return (null, null);
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(body);
            JsonElement root = doc.RootElement;
            if (root.ValueKind != JsonValueKind.Object)
            {
                return (null, null);
            }

            bool? supports = null;
            string? reason = null;

            if (root.TryGetProperty("capabilities", out JsonElement capsEl) && capsEl.ValueKind == JsonValueKind.Object)
            {
                if (capsEl.TryGetProperty("supportsLiveSteering", out JsonElement sEl) &&
                    (sEl.ValueKind == JsonValueKind.True || sEl.ValueKind == JsonValueKind.False))
                {
                    supports = sEl.GetBoolean();
                }
                reason = NormalizeOptional(TryGetString(capsEl, "steeringDegradationReason"));
            }

            if (!supports.HasValue &&
                root.TryGetProperty("supportsLiveSteering", out JsonElement topS) &&
                (topS.ValueKind == JsonValueKind.True || topS.ValueKind == JsonValueKind.False))
            {
                supports = topS.GetBoolean();
            }

            reason ??= NormalizeOptional(TryReadStringProperty(body, "steeringDegradationReason"));
            return (supports, reason);
        }
        catch
        {
            return (null, null);
        }
    }

    private static string? TryReadStringProperty(string body, string propertyName)
    {
        if (string.IsNullOrWhiteSpace(body))
        {
            return null;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(body);
            return doc.RootElement.ValueKind == JsonValueKind.Object
                ? TryGetString(doc.RootElement, propertyName)
                : null;
        }
        catch
        {
            return null;
        }
    }

    private static string? TryGetString(JsonElement element, string propertyName)
    {
        return element.TryGetProperty(propertyName, out JsonElement prop) && prop.ValueKind == JsonValueKind.String
            ? prop.GetString()
            : null;
    }

    private static string? NormalizeOptional(string? value)
        => string.IsNullOrWhiteSpace(value) ? null : value.Trim();

    private static string FormatConnectedStatusSummary(RemoteBridgeRegistration registration)
    {
        List<string> versionParts = [];
        if (!string.IsNullOrWhiteSpace(registration.PluginVersion))
        {
            versionParts.Add($"v{registration.PluginVersion}");
        }
        if (!string.IsNullOrWhiteSpace(registration.PluginCodeHash))
        {
            versionParts.Add($"#{registration.PluginCodeHash}");
        }

        string versionTag = versionParts.Count > 0 ? $"，{string.Join(" ", versionParts)}" : string.Empty;
        return $"已连接远程插件（{registration.BaseUrl}{versionTag}）";
    }

    private static DateTimeOffset? TryParseTimestamp(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        return DateTimeOffset.TryParse(
            raw,
            CultureInfo.InvariantCulture,
            DateTimeStyles.AssumeUniversal | DateTimeStyles.AdjustToUniversal,
            out DateTimeOffset parsed)
            ? parsed
            : null;
    }
}
