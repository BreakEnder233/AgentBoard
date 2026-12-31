using System.Globalization;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Helpers;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Adapters.Antigravity;

public sealed class AntigravityHarnessAdapter : IHarnessAdapter, IProbeableHarnessAdapter, IConfigurableHarnessAdapter, IModelRefreshableHarnessAdapter
{
    private readonly AntigravityConnectionStore _connectionStore;
    private readonly HttpClient _httpClient;
    private readonly Func<CancellationToken, Task<IReadOnlyList<AdapterModelOption>>>? _modelDiscoverer;
    private readonly ILogger _logger;
    private readonly Lock _modelsLock = new();
    private IReadOnlyList<AdapterModelOption> _cachedCliModels = [];
    private long _modelRefreshSeq;
    private long _latestAppliedModelRefreshSeq;
    private long _connectRequestSeq;
    private long _latestAppliedConnectSeq;

    public AntigravityHarnessAdapter(
        AntigravityConnectionStore connectionStore,
        HttpClient httpClient,
        Func<CancellationToken, Task<IReadOnlyList<AdapterModelOption>>>? modelDiscoverer = null,
        ILogger? logger = null)
    {
        _connectionStore = connectionStore;
        _httpClient = httpClient;
        _modelDiscoverer = modelDiscoverer;
        _logger = logger ?? NullLogger<AntigravityHarnessAdapter>.Instance;
    }

    public string Name => AdapterConsts.ADAPTER_ANTIGRAVITY;

    public HarnessCapabilities Capabilities { get; } = new()
    {
        DisplayName = AdapterConsts.DISPLAY_NAME_ANTIGRAVITY,
        TransportKind = Enum_HarnessTransportKind.NativeRpc,
        SupportsLiveProbe = true,
        SupportsConnectionConfig = true,
        SupportsDynamicModelSync = true,
        SupportsInterruptWithoutArchive = false,
        SupportsSessionResume = false,
        SupportsLiveSteering = true,
        SupportsAuthoritativeSessionLookup = true,
        SteeringDegradationReason = null,
        PromptProfile = HarnessPromptProfile.Antigravity
    };

    public bool IsAvailable => _connectionStore.GetSnapshot().IsConfigured;

    public string ResolveUnconfiguredTierFallback(string tierKey, string fallbackModel)
    {
        if (string.IsNullOrWhiteSpace(tierKey))
        {
            return fallbackModel;
        }

        return tierKey.Trim().ToLowerInvariant() switch
        {
            "pro" => "pro",
            "flash" => "flash",
            "lite" or "flash_lite" or "flash-lite" => "flash_lite",
            _ => fallbackModel
        };
    }

    public IReadOnlyList<AdapterModelOption> GetBuiltInModels()
    {
        IReadOnlyList<AdapterModelOption> cliModels;
        lock (_modelsLock)
        {
            cliModels = _cachedCliModels;
        }

        IReadOnlyList<AdapterModelOption> storeSynced = _connectionStore.GetSyncedModels();
        bool hasSyncedRealModels = cliModels.Count > 0 || storeSynced.Count > 0;
        int aliasBaseOrder = hasSyncedRealModels ? 100 : 0;

        Dictionary<string, AdapterModelOption> byId = new(StringComparer.OrdinalIgnoreCase);

        foreach (AdapterModelOption item in cliModels)
        {
            byId[item.ModelId] = item;
        }

        foreach (AdapterModelOption item in storeSynced)
        {
            if (!byId.ContainsKey(item.ModelId))
            {
                byId[item.ModelId] = item;
            }
        }

        AdapterModelOption[] builtInTiers =
        [
            new AdapterModelOption
            {
                AdapterName = Name,
                ModelId = "pro",
                DisplayName = "Pro（主力高阶档位）",
                Description = "Antigravity 官方高阶推理与复杂编码档位",
                Source = "builtin",
                IsCustom = false,
                SortOrder = aliasBaseOrder
            },
            new AdapterModelOption
            {
                AdapterName = Name,
                ModelId = "flash",
                DisplayName = "Flash（均衡高速档位）",
                Description = "Antigravity 官方快速响应与常规开发档位",
                Source = "builtin",
                IsCustom = false,
                SortOrder = aliasBaseOrder + 1
            },
            new AdapterModelOption
            {
                AdapterName = Name,
                ModelId = "flash_lite",
                DisplayName = "Flash Lite（轻量极速档位）",
                Description = "Antigravity 官方轻量检查与批量简单任务档位",
                Source = "builtin",
                IsCustom = false,
                SortOrder = aliasBaseOrder + 2
            }
        ];

        foreach (AdapterModelOption tier in builtInTiers)
        {
            if (!byId.ContainsKey(tier.ModelId))
            {
                byId[tier.ModelId] = tier;
            }
        }

        return byId.Values
            .OrderBy(m => m.SortOrder)
            .ThenBy(m => m.ModelId, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public async Task<IReadOnlyList<AdapterModelOption>> RefreshModelsAsync(CancellationToken cancellationToken)
    {
        if (_modelDiscoverer is not null)
        {
            long refreshSeq = Interlocked.Increment(ref _modelRefreshSeq);
            long storeGenerationBefore = _connectionStore.CurrentGeneration;
            try
            {
                IReadOnlyList<AdapterModelOption> discovered = await _modelDiscoverer(cancellationToken).ConfigureAwait(false);
                if (discovered.Count > 0)
                {
                    bool appliedCache = false;
                    lock (_modelsLock)
                    {
                        if (refreshSeq >= _latestAppliedModelRefreshSeq)
                        {
                            _latestAppliedModelRefreshSeq = refreshSeq;
                            _cachedCliModels = discovered.ToList();
                            appliedCache = true;
                        }
                    }

                    if (appliedCache)
                    {
                        _connectionStore.TryUpdateSyncedModelsIfGeneration(storeGenerationBefore, discovered);
                    }
                }
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "刷新 Antigravity 模型列表失败，继续保留现有缓存与内置档位。");
            }
        }

        return GetBuiltInModels();
    }

    public string StatusSummary
    {
        get
        {
            AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
            if (!info.IsConfigured)
            {
                return "未连接（请在 Antigravity 中启用插件或上报连接信息）";
            }

            string projectPart = string.IsNullOrWhiteSpace(info.ProjectId) ? "默认项目" : info.ProjectId;
            return $"已连接 {info.LsAddress}（项目：{projectPart}）";
        }
    }

    public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured)
        {
            throw new InvalidOperationException("Antigravity 适配器尚未连接到本地语言服务器。");
        }

        List<string> effectiveTags = request.Tags
            .Where(static t => !string.IsNullOrWhiteSpace(t))
            .Select(static t => t.Trim())
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        if (request.IsDelegation)
        {
            DelegationLaunchContext delegation = request.RequireDelegationContext();
            if (!TryValidateDelegationProjectMatch(info, request, out string mismatchReason))
            {
                _logger.LogWarning(
                    "Antigravity Delegation 启动前跨仓一致性校验未通过（{ErrorCode}）：{Reason}",
                    AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH,
                    mismatchReason);
                throw new AdapterLaunchDegradedException(
                    AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH,
                    Name,
                    mismatchReason,
                    new Dictionary<string, string>(StringComparer.Ordinal)
                    {
                        ["lsProjectId"] = info.ProjectId ?? string.Empty,
                        ["targetWorkingDirectory"] = request.EffectiveWorkingDirectory ?? string.Empty,
                        ["repoId"] = request.EffectiveRepositoryId ?? string.Empty,
                        ["delegationRunId"] = delegation.RunId
                    });
            }

            string effectiveRootRunId = !string.IsNullOrWhiteSpace(delegation.RootRunId)
                ? delegation.RootRunId.Trim()
                : delegation.RunId.Trim();
            AddTagIfMissing(effectiveTags, AdapterConsts.TAG_AGENT_BOARD);
            AddTagIfMissing(effectiveTags, $"wfd-{delegation.RunId.Trim()}");
            AddTagIfMissing(effectiveTags, $"wfd-root-{effectiveRootRunId}");
            AddTagIfMissing(effectiveTags, $"wfd-depth-{delegation.DelegationDepth.ToString(CultureInfo.InvariantCulture)}");
        }

        // Safe downgrade: Antigravity Language Server CreateConversation RPC 暂不提供进程级只读沙箱参数，
        // 只读模式附加显式只读约束（幂等防重），并由服务端在审查结束/提交前强校验工作区树指纹。
        string effectivePrompt = ReadOnlyPromptPrefixHelper.ApplyIfNeeded(request.Prompt, request.ReadOnlyModeKind);

        Dictionary<string, object?> payload = new()
        {
            ["title"] = request.SessionTitle,
            ["model"] = NormalizeAntigravityModelForLaunch(request.EffectiveModel),
            ["tags"] = effectiveTags,
            ["prompt"] = new[]
            {
                new Dictionary<string, string> { ["text"] = effectivePrompt }
            }
        };

        if (!string.IsNullOrWhiteSpace(info.ProjectId))
        {
            payload["projectId"] = info.ProjectId;
            if (!string.IsNullOrWhiteSpace(info.EnvironmentId))
            {
                payload["environmentId"] = info.EnvironmentId;
            }
        }

        using JsonDocument responseDoc = await PostConnectAsync(info, AdapterConsts.PATH_CREATE_CONVERSATION, payload, cancellationToken).ConfigureAwait(false);
        string? conversationId = null;
        if (responseDoc.RootElement.TryGetProperty("conversation", out JsonElement convEl) &&
            convEl.TryGetProperty("id", out JsonElement idEl))
        {
            conversationId = idEl.GetString();
        }

        if (string.IsNullOrWhiteSpace(conversationId))
        {
            throw new InvalidOperationException("Antigravity CreateConversation 未返回有效的 conversation.id。");
        }

        return new AdapterLaunchResult
        {
            SessionId = conversationId,
            SessionTitle = request.SessionTitle,
            OpenHint = BuildSessionOpenHint(conversationId)
        };
    }

    public async Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured || string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(prompt))
        {
            return false;
        }

        Dictionary<string, object?> payload = new()
        {
            ["conversationId"] = sessionId.Trim(),
            ["prompt"] = new[]
            {
                new Dictionary<string, string> { ["text"] = prompt }
            }
        };

        try
        {
            (System.Net.HttpStatusCode statusCode, _) = await PostConnectRawAsync(
                info,
                AdapterConsts.PATH_SEND_CONVERSATION_MESSAGE,
                payload,
                cancellationToken).ConfigureAwait(false);
            return (int)statusCode >= 200 && (int)statusCode < 300;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "向 Antigravity 会话 {SessionId} 追加消息失败。", sessionId);
            return false;
        }
    }

    public async Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured || string.IsNullOrWhiteSpace(sessionId))
        {
            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Unknown,
                OpenHint = BuildSessionOpenHint(sessionId)
            };
        }

        Dictionary<string, object?> payload = new()
        {
            ["conversationId"] = sessionId
        };

        (System.Net.HttpStatusCode statusCode, string rawBody) = await PostConnectRawAsync(info, AdapterConsts.PATH_GET_CONVERSATION, payload, cancellationToken).ConfigureAwait(false);
        if (IsSessionNotFoundResponse(statusCode, rawBody))
        {
            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.NotFound,
                OpenHint = BuildSessionOpenHint(sessionId)
            };
        }

        if ((int)statusCode < 200 || (int)statusCode >= 300)
        {
            throw new InvalidOperationException($"调用 Antigravity 接口失败（HTTP {(int)statusCode}）：{rawBody}");
        }

        using JsonDocument responseDoc = JsonDocument.Parse(string.IsNullOrWhiteSpace(rawBody) ? "{}" : rawBody);
        JsonElement root = responseDoc.RootElement;
        if (root.TryGetProperty("conversation", out JsonElement wrapped))
        {
            root = wrapped;
        }

        Enum_SessionRunState runState = Enum_SessionRunState.Unknown;
        string? title = null;
        string? summary = null;
        DateTimeOffset? updateTimeUtc = null;
        if (root.TryGetProperty("annotations", out JsonElement annotationsEl) &&
            annotationsEl.TryGetProperty("title", out JsonElement titleEl))
        {
            title = titleEl.GetString();
        }

        if (root.TryGetProperty("state", out JsonElement stateEl))
        {
            if (stateEl.TryGetProperty("runState", out JsonElement runStateEl))
            {
                runState = ParseRunState(runStateEl.GetString());
            }

            if (stateEl.TryGetProperty("summary", out JsonElement summaryEl))
            {
                summary = summaryEl.GetString();
            }

            if (stateEl.TryGetProperty("updateTime", out JsonElement updateTimeEl))
            {
                updateTimeUtc = TryParseUpdateTimeUtc(updateTimeEl.GetString());
            }
        }

        return new AdapterSessionStatus
        {
            RunState = runState,
            Title = string.IsNullOrWhiteSpace(title) ? summary : title,
            Summary = summary,
            OpenHint = BuildSessionOpenHint(sessionId),
            UpdateTimeUtc = updateTimeUtc
        };
    }

    public async Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured || string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        try
        {
            Dictionary<string, object?> payload = new() { ["conversationId"] = sessionId.Trim() };
            (System.Net.HttpStatusCode statusCode, string rawBody) = await PostConnectRawAsync(
                info,
                AdapterConsts.PATH_GET_CONVERSATION,
                payload,
                cancellationToken).ConfigureAwait(false);
            if ((int)statusCode < 200 || (int)statusCode >= 300 || string.IsNullOrWhiteSpace(rawBody))
            {
                return null;
            }

            using JsonDocument responseDoc = JsonDocument.Parse(rawBody);
            return TryParseUsageFromConversationJson(sessionId.Trim(), Name, responseDoc.RootElement);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "查询 Antigravity 会话 {SessionId} 用量失败。", sessionId);
            return null;
        }
    }

    internal static AdapterSessionUsage? TryParseUsageFromConversationJson(string sessionId, string adapterName, JsonElement root)
    {
        JsonElement target = root.ValueKind == JsonValueKind.Object && root.TryGetProperty("conversation", out JsonElement wrapped)
            ? wrapped
            : root;
        return AdapterUsageParser.TryParseFromJsonElement(sessionId, adapterName, target, "antigravity:get_conversation");
    }

    public async Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured || string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        Dictionary<string, object?> payload = new()
        {
            ["conversationId"] = sessionId,
            ["annotations"] = new Dictionary<string, object?>
            {
                ["archived"] = true,
                ["tags"] = new[] { AdapterConsts.TAG_AGENT_BOARD, "cancelled" }
            }
        };

        try
        {
            using JsonDocument _ = await PostConnectAsync(info, AdapterConsts.PATH_UPDATE_CONVERSATION, payload, cancellationToken).ConfigureAwait(false);
            return true;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "取消 Antigravity 会话 {SessionId} 失败。", sessionId);
            return false;
        }
    }

    public async Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured || string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        Dictionary<string, object?> payload = new()
        {
            ["conversationId"] = sessionId,
            ["annotations"] = new Dictionary<string, object?>
            {
                ["archived"] = archived
            }
        };

        try
        {
            using JsonDocument _ = await PostConnectAsync(info, AdapterConsts.PATH_UPDATE_CONVERSATION, payload, cancellationToken).ConfigureAwait(false);
            return true;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "归档 Antigravity 会话 {SessionId}（archived={Archived}）失败。", sessionId, archived);
            return false;
        }
    }

    public async Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken)
    {
        if (taskId <= 0)
        {
            return [];
        }

        return await ListSessionsByTagsAsync(
            [AdapterConsts.TAG_AGENT_BOARD, $"task-{taskId}"],
            $"工单 #{taskId}",
            cancellationToken).ConfigureAwait(false);
    }

    public async Task<IReadOnlyList<string>> ListDelegationSessionIdsAsync(string delegationRunId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(delegationRunId))
        {
            return [];
        }

        string trimmed = delegationRunId.Trim();
        return await ListSessionsByTagsAsync(
            [AdapterConsts.TAG_AGENT_BOARD, $"wfd-{trimmed}"],
            $"委派 {trimmed}",
            cancellationToken).ConfigureAwait(false);
    }

    private async Task<IReadOnlyList<string>> ListSessionsByTagsAsync(
        string[] tags,
        string scopeLabel,
        CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured)
        {
            return [];
        }

        List<string> results = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        string? pageToken = null;

        try
        {
            for (int page = 0; page < AdapterConsts.LIST_CONVERSATIONS_MAX_PAGES; page++)
            {
                Dictionary<string, object?> payload = new()
                {
                    ["pageSize"] = AdapterConsts.LIST_CONVERSATIONS_PAGE_SIZE,
                    ["tags"] = tags,
                    ["includeArchived"] = true
                };

                if (!string.IsNullOrWhiteSpace(info.ProjectId))
                {
                    payload["projectId"] = info.ProjectId;
                }

                if (!string.IsNullOrWhiteSpace(pageToken))
                {
                    payload["pageToken"] = pageToken;
                }

                using JsonDocument responseDoc = await PostConnectAsync(info, AdapterConsts.PATH_LIST_CONVERSATIONS, payload, cancellationToken).ConfigureAwait(false);
                JsonElement root = responseDoc.RootElement;
                if (root.TryGetProperty("conversations", out JsonElement convsEl) && convsEl.ValueKind == JsonValueKind.Array)
                {
                    foreach (JsonElement convEl in convsEl.EnumerateArray())
                    {
                        if (convEl.TryGetProperty("id", out JsonElement idEl))
                        {
                            string? id = idEl.GetString()?.Trim();
                            if (!string.IsNullOrWhiteSpace(id) && seen.Add(id))
                            {
                                results.Add(id);
                            }
                        }
                    }
                }

                pageToken = root.TryGetProperty("nextPageToken", out JsonElement nextEl) && nextEl.ValueKind == JsonValueKind.String
                    ? nextEl.GetString()
                    : null;
                if (string.IsNullOrWhiteSpace(pageToken))
                {
                    break;
                }
            }
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "枚举 {ScopeLabel} 的 Antigravity 会话列表中断，已返回部分结果（{Count} 条）。", scopeLabel, results.Count);
            return results;
        }

        return results;
    }

    public async Task<AdapterSubagentActivity?> GetSubagentActivityAsync(string parentSessionId, CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured || string.IsNullOrWhiteSpace(parentSessionId))
        {
            return null;
        }

        Dictionary<string, object?> payload = new()
        {
            ["parentConversationId"] = parentSessionId,
            ["pageSize"] = AdapterConsts.LIST_SUBAGENTS_PAGE_SIZE,
            ["includeArchived"] = false
        };

        if (!string.IsNullOrWhiteSpace(info.ProjectId))
        {
            payload["projectId"] = info.ProjectId;
        }

        try
        {
            using JsonDocument responseDoc = await PostConnectAsync(info, AdapterConsts.PATH_LIST_CONVERSATIONS, payload, cancellationToken).ConfigureAwait(false);
            JsonElement root = responseDoc.RootElement;
            int totalCount = 0;
            int runningCount = 0;
            DateTimeOffset? latestUpdateTimeUtc = null;

            if (root.TryGetProperty("conversations", out JsonElement convsEl) && convsEl.ValueKind == JsonValueKind.Array)
            {
                foreach (JsonElement convEl in convsEl.EnumerateArray())
                {
                    totalCount++;
                    if (!convEl.TryGetProperty("state", out JsonElement stateEl))
                    {
                        continue;
                    }

                    if (stateEl.TryGetProperty("runState", out JsonElement runStateEl) &&
                        ParseRunState(runStateEl.GetString()) == Enum_SessionRunState.Running)
                    {
                        runningCount++;
                    }

                    if (stateEl.TryGetProperty("updateTime", out JsonElement updateTimeEl))
                    {
                        DateTimeOffset? parsed = TryParseUpdateTimeUtc(updateTimeEl.GetString());
                        if (parsed.HasValue && (!latestUpdateTimeUtc.HasValue || parsed.Value > latestUpdateTimeUtc.Value))
                        {
                            latestUpdateTimeUtc = parsed.Value;
                        }
                    }
                }
            }

            return new AdapterSubagentActivity
            {
                TotalCount = totalCount,
                RunningCount = runningCount,
                LatestUpdateTimeUtc = latestUpdateTimeUtc
            };
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "查询 Antigravity 父会话 {SessionId} 子代理活跃度失败。", parentSessionId);
            return null;
        }
    }

    public async Task<bool> MarkSessionMergedAsync(
        string sessionId,
        long taskId,
        string? currentTitle,
        string mergedCommitHash,
        CancellationToken cancellationToken)
    {
        AntigravityConnectionInfo info = _connectionStore.GetSnapshot();
        if (!info.IsConfigured || string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        Dictionary<string, object?> annotations = new()
        {
            ["tags"] = new[] { AdapterConsts.TAG_AGENT_BOARD, $"task-{taskId}", AdapterConsts.TAG_MERGED }
        };

        if (!string.IsNullOrWhiteSpace(currentTitle))
        {
            string trimmed = currentTitle.Trim();
            annotations["title"] = trimmed.StartsWith(AdapterConsts.MERGED_TITLE_PREFIX, StringComparison.Ordinal)
                ? trimmed
                : $"{AdapterConsts.MERGED_TITLE_PREFIX}{trimmed}";
        }

        Dictionary<string, object?> payload = new()
        {
            ["conversationId"] = sessionId,
            ["annotations"] = annotations
        };

        try
        {
            using JsonDocument _ = await PostConnectAsync(info, AdapterConsts.PATH_UPDATE_CONVERSATION, payload, cancellationToken).ConfigureAwait(false);
            return true;
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "标记 Antigravity 会话 {SessionId} 已合入（工单 #{TaskId}）失败。", sessionId, taskId);
            return false;
        }
    }

    public string BuildSessionOpenHint(string sessionId)
    {
        return string.IsNullOrWhiteSpace(sessionId) ? string.Empty : $"conversation://{sessionId}";
    }

    public async Task<AntigravityProbeResult> ProbeConnectionAsync(
        bool clearOnFailure = true,
        CancellationToken cancellationToken = default)
    {
        (AntigravityConnectionInfo info, long snapshotGeneration) = _connectionStore.GetSnapshotWithGeneration();
        if (!info.IsConfigured)
        {
            _connectionStore.ReloadFromEnvironmentOrStorage();
            (info, snapshotGeneration) = _connectionStore.GetSnapshotWithGeneration();
        }

        if (!info.IsConfigured)
        {
            return new AntigravityProbeResult
            {
                Connected = false,
                StatusSummary = StatusSummary,
                Message = "当前未保存 Antigravity 连接信息。Antigravity GUI 用户请点“手动连接”复制对话指令发给任意 Antigravity 对话执行，或手动填入连接参数。"
            };
        }

        (bool ok, string detail) = await CheckConnectivityAsync(info, cancellationToken).ConfigureAwait(false);
        if (ok)
        {
            return new AntigravityProbeResult
            {
                Connected = true,
                LsAddress = info.LsAddress,
                ProjectId = info.ProjectId,
                StatusSummary = StatusSummary,
                Message = $"已连接 Antigravity（{info.LsAddress}）"
            };
        }

        bool cleared = false;
        if (clearOnFailure)
        {
            // 代次 CAS 保护：仅当期间无新连接写入时才清理失效连接，杜绝过期探活抹掉并发新连接。
            cleared = _connectionStore.TryClearIfGeneration(snapshotGeneration, deletePersistedFile: true);
        }

        AntigravityConnectionInfo latest = _connectionStore.GetSnapshot();
        return new AntigravityProbeResult
        {
            Connected = false,
            LsAddress = cleared ? string.Empty : latest.LsAddress,
            ProjectId = cleared ? string.Empty : latest.ProjectId,
            StatusSummary = StatusSummary,
            Message = detail
        };
    }

    public async Task<AntigravityProbeResult> ConnectAndProbeAsync(
        string lsAddress,
        string csrfToken,
        string? projectId = null,
        string? environmentId = null,
        CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(lsAddress) || string.IsNullOrWhiteSpace(csrfToken))
        {
            return new AntigravityProbeResult
            {
                Connected = false,
                StatusSummary = StatusSummary,
                Message = "服务地址（LsAddress）与 CSRF 令牌不能为空。"
            };
        }

        long connectSeq = Interlocked.Increment(ref _connectRequestSeq);
        AntigravityConnectionInfo candidate = new()
        {
            LsAddress = lsAddress.Trim()
                .Replace("http://", string.Empty, StringComparison.OrdinalIgnoreCase)
                .Replace("https://", string.Empty, StringComparison.OrdinalIgnoreCase)
                .TrimEnd('/'),
            CsrfToken = csrfToken.Trim(),
            ProjectId = projectId?.Trim() ?? string.Empty,
            EnvironmentId = environmentId?.Trim() ?? string.Empty,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        };

        (bool ok, string detail) = await CheckConnectivityAsync(candidate, cancellationToken).ConfigureAwait(false);
        if (!ok)
        {
            return new AntigravityProbeResult
            {
                Connected = false,
                StatusSummary = StatusSummary,
                Message = detail
            };
        }

        bool shouldApply;
        lock (_modelsLock)
        {
            if (connectSeq >= _latestAppliedConnectSeq)
            {
                _latestAppliedConnectSeq = connectSeq;
                shouldApply = true;
            }
            else
            {
                shouldApply = false;
            }
        }

        if (shouldApply)
        {
            _connectionStore.Update(candidate.LsAddress, candidate.CsrfToken, candidate.ProjectId, candidate.EnvironmentId);
        }

        AntigravityConnectionInfo effective = shouldApply ? candidate : _connectionStore.GetSnapshot();
        return new AntigravityProbeResult
        {
            Connected = true,
            LsAddress = effective.LsAddress,
            ProjectId = effective.ProjectId,
            StatusSummary = StatusSummary,
            Message = $"已成功连接 Antigravity（{effective.LsAddress}）"
        };
    }

    public async Task<HarnessProbeResult> ProbeAsync(bool clearOnFailure, CancellationToken cancellationToken)
    {
        AntigravityProbeResult result = await ProbeConnectionAsync(clearOnFailure, cancellationToken).ConfigureAwait(false);
        return ToHarnessProbeResult(result);
    }

    public async Task<HarnessProbeResult> ConnectAsync(HarnessConnectionRequest request, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(request);
        AntigravityProbeResult result = await ConnectAndProbeAsync(
            request.Address,
            request.Token,
            request.ProjectId,
            request.EnvironmentId,
            cancellationToken).ConfigureAwait(false);
        return ToHarnessProbeResult(result);
    }

    private HarnessProbeResult ToHarnessProbeResult(AntigravityProbeResult result)
    {
        Dictionary<string, string> details = new()
        {
            ["lsAddress"] = result.LsAddress,
            ["projectId"] = result.ProjectId
        };

        return new HarnessProbeResult
        {
            AdapterName = Name,
            Connected = result.Connected,
            StatusSummary = result.StatusSummary,
            Message = result.Message,
            SyncedModelCount = _connectionStore.GetSyncedModels().Count,
            Details = details
        };
    }

    private async Task<(bool Ok, string Message)> CheckConnectivityAsync(
        AntigravityConnectionInfo info,
        CancellationToken cancellationToken)
    {
        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(TimeSpan.FromSeconds(3));

        try
        {
            Dictionary<string, object?> payload = new()
            {
                ["pageSize"] = 1,
                ["includeArchived"] = true
            };
            if (!string.IsNullOrWhiteSpace(info.ProjectId))
            {
                payload["projectId"] = info.ProjectId;
            }

            (System.Net.HttpStatusCode statusCode, string body) = await PostConnectRawAsync(
                info,
                AdapterConsts.PATH_LIST_CONVERSATIONS,
                payload,
                timeoutCts.Token).ConfigureAwait(false);

            if ((int)statusCode >= 200 && (int)statusCode < 300)
            {
                return (true, "OK");
            }

            return (false, $"Antigravity 返回 HTTP {(int)statusCode}：{(string.IsNullOrWhiteSpace(body) ? "鉴权失败或接口不可用" : body)}");
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            return (false, $"连接 {info.LsAddress} 超时（3 秒内未响应），请确认 Antigravity 是否正在运行或端口已变更。");
        }
        catch (Exception ex)
        {
            return (false, $"无法连接到 {info.LsAddress}：{ex.Message}");
        }
    }

    private async Task<JsonDocument> PostConnectAsync(
        AntigravityConnectionInfo info,
        string path,
        object payload,
        CancellationToken cancellationToken)
    {
        (System.Net.HttpStatusCode statusCode, string body) = await PostConnectRawAsync(info, path, payload, cancellationToken).ConfigureAwait(false);
        if ((int)statusCode < 200 || (int)statusCode >= 300)
        {
            if (statusCode == System.Net.HttpStatusCode.NotFound &&
                string.Equals(path, AdapterConsts.PATH_CREATE_CONVERSATION, StringComparison.Ordinal))
            {
                throw new InvalidOperationException(
                    $"调用 Antigravity CreateConversation 接口失败（HTTP 404，地址：{info.LsAddress}，项目：{info.ProjectId ?? "未指定"}）：当前连接的端点不支持创建新会话（疑似误连到 antigravity-cli 的 default-cli-project 本地服务而非 Antigravity 桌面版）。请通过 `agentboard adapter list` 自检并切换至在线适配器（如 paseo）或重新连接桌面版。原始响应：{body}");
            }

            throw new InvalidOperationException($"调用 Antigravity 接口失败（HTTP {(int)statusCode}）：{body}");
        }

        return JsonDocument.Parse(string.IsNullOrWhiteSpace(body) ? "{}" : body);
    }

    private async Task<(System.Net.HttpStatusCode StatusCode, string Body)> PostConnectRawAsync(
        AntigravityConnectionInfo info,
        string path,
        object payload,
        CancellationToken cancellationToken)
    {
        string url = $"http://{info.LsAddress}{path}";
        string json = JsonSerializer.Serialize(payload);

        using HttpRequestMessage message = new(HttpMethod.Post, url)
        {
            Content = new StringContent(json, Encoding.UTF8, "application/json")
        };
        message.Headers.Add(AdapterConsts.HEADER_CONNECT_PROTOCOL_VERSION, AdapterConsts.HEADER_CONNECT_PROTOCOL_VALUE);
        message.Headers.Add(AdapterConsts.HEADER_ANTIGRAVITY_CSRF, info.CsrfToken);

        using HttpResponseMessage response = await _httpClient.SendAsync(message, cancellationToken).ConfigureAwait(false);
        string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        return (response.StatusCode, body);
    }

    private static bool IsSessionNotFoundResponse(System.Net.HttpStatusCode statusCode, string body)
    {
        if (statusCode == System.Net.HttpStatusCode.NotFound)
        {
            return true;
        }

        if (string.IsNullOrWhiteSpace(body))
        {
            return false;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(body);
            if (doc.RootElement.ValueKind == JsonValueKind.Object &&
                doc.RootElement.TryGetProperty("code", out JsonElement codeEl) &&
                string.Equals(codeEl.GetString(), "not_found", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }
        catch
        {
            // 非 JSON 错误体按文本兜底判断。
        }

        return body.Contains("not_found", StringComparison.OrdinalIgnoreCase) &&
               body.Contains("conversation", StringComparison.OrdinalIgnoreCase);
    }

    private static DateTimeOffset? TryParseUpdateTimeUtc(string? rawTimestamp)
    {
        if (string.IsNullOrWhiteSpace(rawTimestamp))
        {
            return null;
        }

        return DateTimeOffset.TryParse(
            rawTimestamp,
            CultureInfo.InvariantCulture,
            DateTimeStyles.AssumeUniversal | DateTimeStyles.AdjustToUniversal,
            out DateTimeOffset parsed)
            ? parsed
            : null;
    }

    private static string NormalizeAntigravityModelForLaunch(string? requestedModel)
    {
        if (string.IsNullOrWhiteSpace(requestedModel))
        {
            return "pro";
        }

        string trimmed = requestedModel.Trim();
        return trimmed.ToLowerInvariant() switch
        {
            "lite" or "flash-lite" => "flash_lite",
            _ => trimmed
        };
    }

    private static Enum_SessionRunState ParseRunState(string? rawState)
    {
        return rawState switch
        {
            "RUN_STATE_IDLE" => Enum_SessionRunState.Idle,
            "RUN_STATE_RUNNING" => Enum_SessionRunState.Running,
            "RUN_STATE_CANCELLING" => Enum_SessionRunState.Cancelling,
            _ => Enum_SessionRunState.Unknown
        };
    }

    internal static bool TryValidateDelegationProjectMatch(
        AntigravityConnectionInfo info,
        AdapterLaunchRequest request,
        out string mismatchReason)
    {
        mismatchReason = string.Empty;
        string projectId = info.ProjectId?.Trim() ?? string.Empty;
        string? targetWorkingDir = request.EffectiveWorkingDirectory;
        string? repoRoot = !string.IsNullOrWhiteSpace(request.RepositoryRoot) ? request.RepositoryRoot.Trim() : null;
        string? repoId = request.EffectiveRepositoryId;

        if (string.IsNullOrWhiteSpace(projectId))
        {
            mismatchReason =
                $"Antigravity 活跃语言服务器未上报 ProjectId，无法确认与目标只读委派工作目录 '{targetWorkingDir ?? "(unknown)"}' 属于同一仓库（{AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH}）。严禁在未知或跨仓上下文盲启。";
            return false;
        }

        if (string.IsNullOrWhiteSpace(targetWorkingDir))
        {
            if (string.IsNullOrWhiteSpace(repoId))
            {
                mismatchReason =
                    $"目标委派未提供 WorkingDirectory 与 RepoId，无法校验与 Antigravity 语言服务器 ProjectId='{projectId}' 的一致性（{AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH}）。严禁盲启。";
                return false;
            }

            if (string.Equals(projectId, repoId, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }

            mismatchReason =
                $"Antigravity 活跃语言服务器 ProjectId='{projectId}' 与目标委派仓库 RepoId='{repoId}' 不一致（{AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH}）。";
            return false;
        }

        string normalizedTarget = NormalizePathForCompare(targetWorkingDir);

        // 1) ProjectId 本身为文件系统路径或 file:// URI：严格比对规范化路径（相等或为其子目录）
        if (TryResolveProjectIdAsPath(projectId, out string? projectPath) && !string.IsNullOrWhiteSpace(projectPath))
        {
            if (IsSameOrSubPath(normalizedTarget, projectPath))
            {
                return true;
            }

            mismatchReason =
                $"Antigravity 活跃语言服务器绑定的项目路径 '{projectPath}' 与目标委派工作目录 '{normalizedTarget}' 不一致（{AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH}），严禁在错仓盲启。";
            return false;
        }

        // 2) 目标目录位于 repoRoot 之外（例如 InPlaceBackup 写忙创建的共享 detached ro-worktree）：
        // Antigravity CreateConversation RPC 不支持切换 cwd 到仓外目录，无法与当前绑定项目保持隔离一致。
        if (!string.IsNullOrWhiteSpace(repoRoot))
        {
            string normalizedRepoRoot = NormalizePathForCompare(repoRoot);
            if (!IsSameOrSubPath(normalizedTarget, normalizedRepoRoot))
            {
                mismatchReason =
                    $"目标委派工作目录 '{normalizedTarget}' 位于主仓 '{normalizedRepoRoot}' 之外（如共享只读 ro-worktree），而 Antigravity 语言服务器固定绑定于项目 '{projectId}'，无法切换工作目录（{AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH}）。";
                return false;
            }
        }

        // 3) 非路径型 ProjectId：支持与编码路径 slug、RepoId 或目标目录名匹配
        if (MatchesEncodedPathSlug(projectId, normalizedTarget))
        {
            return true;
        }

        if (!string.IsNullOrWhiteSpace(repoId) &&
            string.Equals(projectId, repoId, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        string targetLeafName = Path.GetFileName(normalizedTarget);
        if (!string.IsNullOrWhiteSpace(targetLeafName) &&
            string.Equals(projectId, targetLeafName, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        mismatchReason =
            $"Antigravity 活跃语言服务器 ProjectId='{projectId}' 与目标委派工作目录 '{normalizedTarget}'（RepoId='{repoId ?? "-"}'）不匹配（{AdapterConsts.ERROR_ANTIGRAVITY_REPO_MISMATCH}），严禁跨仓盲启。";
        return false;
    }

    private static bool TryResolveProjectIdAsPath(string projectId, out string? normalizedPath)
    {
        normalizedPath = null;
        if (string.IsNullOrWhiteSpace(projectId))
        {
            return false;
        }

        if (projectId.StartsWith("file://", StringComparison.OrdinalIgnoreCase) &&
            Uri.TryCreate(projectId, UriKind.Absolute, out Uri? uri) &&
            uri.IsFile &&
            !string.IsNullOrWhiteSpace(uri.LocalPath))
        {
            normalizedPath = NormalizePathForCompare(uri.LocalPath);
            return true;
        }

        if (Path.IsPathRooted(projectId) ||
            projectId.Contains('\\', StringComparison.Ordinal) ||
            projectId.Contains('/', StringComparison.Ordinal))
        {
            normalizedPath = NormalizePathForCompare(projectId);
            return true;
        }

        return false;
    }

    private static bool MatchesEncodedPathSlug(string projectId, string normalizedTargetPath)
    {
        string normalizedSlug = NormalizePathSlug(projectId);
        string targetSlug = NormalizePathSlug(normalizedTargetPath);
        if (string.IsNullOrEmpty(normalizedSlug) || string.IsNullOrEmpty(targetSlug))
        {
            return false;
        }

        return string.Equals(normalizedSlug, targetSlug, StringComparison.OrdinalIgnoreCase);
    }

    private static string NormalizePathSlug(string raw)
    {
        string cleaned = raw.Trim();
        if (cleaned.StartsWith("file_", StringComparison.OrdinalIgnoreCase))
        {
            cleaned = cleaned["file_".Length..];
        }

        cleaned = cleaned.Replace("_3a_", "_", StringComparison.OrdinalIgnoreCase);
        StringBuilder sb = new(cleaned.Length);
        bool prevSep = false;
        foreach (char ch in cleaned)
        {
            if (char.IsLetterOrDigit(ch))
            {
                sb.Append(char.ToLowerInvariant(ch));
                prevSep = false;
            }
            else if (!prevSep && sb.Length > 0)
            {
                sb.Append('_');
                prevSep = true;
            }
        }

        return sb.ToString().Trim('_');
    }

    private static bool IsSameOrSubPath(string candidatePath, string basePath)
    {
        StringComparison cmp = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;
        if (string.Equals(candidatePath, basePath, cmp))
        {
            return true;
        }

        string prefix = basePath.EndsWith(Path.DirectorySeparatorChar)
            ? basePath
            : basePath + Path.DirectorySeparatorChar;
        return candidatePath.StartsWith(prefix, cmp);
    }

    private static string NormalizePathForCompare(string path)
    {
        try
        {
            return Path.GetFullPath(path.Trim()).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        }
        catch
        {
            return path.Trim().TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        }
    }

    private static void AddTagIfMissing(List<string> tags, string tag)
    {
        if (!string.IsNullOrWhiteSpace(tag) &&
            !tags.Any(t => string.Equals(t, tag, StringComparison.OrdinalIgnoreCase)))
        {
            tags.Add(tag);
        }
    }
}
