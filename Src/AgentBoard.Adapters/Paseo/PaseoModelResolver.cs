using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Paseo;

public sealed class PaseoModelResolver
{
    private readonly IPaseoCliRunner _cliRunner;
    private readonly object _cacheLock = new();
    private IReadOnlyList<AdapterModelOption> _cachedSyncedModels = [];
    private bool _cachedHasAntigravityProvider;
    private DateTimeOffset _lastSyncUtc = DateTimeOffset.MinValue;
    private bool _syncInFlight;

    public PaseoModelResolver(IPaseoCliRunner cliRunner)
    {
        _cliRunner = cliRunner;
    }

    public static (string Provider, string Model) ResolveProviderAndModel(string? requestedModel)
    {
        if (string.IsNullOrWhiteSpace(requestedModel))
        {
            return (AdapterConsts.PASEO_DEFAULT_PROVIDER, AdapterConsts.PASEO_DEFAULT_MODEL_PRO);
        }

        string trimmed = requestedModel.Trim();
        int slashIndex = trimmed.IndexOf('/');
        if (slashIndex > 0 && slashIndex < trimmed.Length - 1)
        {
            string provider = trimmed[..slashIndex].Trim();
            string modelPart = trimmed[(slashIndex + 1)..].Trim();
            return (provider, MapAliasIfNeeded(provider, modelPart));
        }

        return (AdapterConsts.PASEO_DEFAULT_PROVIDER, MapAliasIfNeeded(AdapterConsts.PASEO_DEFAULT_PROVIDER, trimmed));
    }

    public (string Provider, string Model) ResolveProviderAndModelForLaunch(string? requestedModel)
    {
        if (!string.IsNullOrWhiteSpace(requestedModel))
        {
            string trimmed = requestedModel.Trim();
            if (!string.Equals(trimmed, "auto", StringComparison.OrdinalIgnoreCase))
            {
                if (trimmed.Contains('/', StringComparison.Ordinal))
                {
                    return ResolveProviderAndModel(trimmed);
                }

                // 仅复用已有缓存检查精确匹配，避免每次 LaunchSession 额外多跑一次 CLI 子进程。
                IReadOnlyList<AdapterModelOption> cached;
                lock (_cacheLock)
                {
                    cached = _cachedSyncedModels;
                }

                AdapterModelOption? exactMatch = cached.FirstOrDefault(m =>
                    string.Equals(m.ModelId, trimmed, StringComparison.OrdinalIgnoreCase));
                if (exactMatch is not null)
                {
                    return ResolveProviderAndModel(exactMatch.ModelId);
                }

                return ResolveProviderAndModel(trimmed);
            }
        }

        IReadOnlyList<AdapterModelOption> available = GetSyncedProviderModels();
        if (available.Count > 0)
        {
            return ResolveProviderAndModel(available[0].ModelId);
        }

        return ResolveProviderAndModel(requestedModel);
    }

    /// <summary>
    /// 当用户未配置 pro/flash/lite 档位映射时，仅在当前有效 Provider 为 antigravity 时映射为
    /// pro / flash / flash_lite；若当前有效 Provider 为非 Antigravity（如 claude / codex / openai），
    /// 必须安全回退 fallbackModel，严禁静默跨 Provider 跳回 Antigravity。
    /// </summary>
    public string ResolveUnconfiguredTierFallback(string tierKey, string fallbackModel)
    {
        if (string.IsNullOrWhiteSpace(tierKey))
        {
            return fallbackModel;
        }

        if (!IsEffectiveProviderAntigravity(fallbackModel))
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

    private bool IsEffectiveProviderAntigravity(string? fallbackModel)
    {
        string trimmedFallback = fallbackModel?.Trim() ?? string.Empty;
        bool hasConcreteFallback = !string.IsNullOrEmpty(trimmedFallback)
            && !string.Equals(trimmedFallback, "auto", StringComparison.OrdinalIgnoreCase);

        if (hasConcreteFallback)
        {
            int slashIndex = trimmedFallback.IndexOf('/');
            if (slashIndex > 0)
            {
                string explicitProvider = trimmedFallback[..slashIndex].Trim();
                return string.Equals(explicitProvider, AdapterConsts.PASEO_DEFAULT_PROVIDER, StringComparison.OrdinalIgnoreCase);
            }
        }

        IReadOnlyList<AdapterModelOption> synced = GetSyncedProviderModels();
        bool hasAntigravity;
        lock (_cacheLock)
        {
            hasAntigravity = _cachedHasAntigravityProvider;
        }

        if (synced.Count == 0)
        {
            return true;
        }

        if (hasConcreteFallback)
        {
            AdapterModelOption? matched = synced.FirstOrDefault(m =>
                string.Equals(m.ModelId, trimmedFallback, StringComparison.OrdinalIgnoreCase)
                || m.ModelId.EndsWith($"/{trimmedFallback}", StringComparison.OrdinalIgnoreCase));
            if (matched is not null)
            {
                string matchedProvider = ResolveProviderAndModel(matched.ModelId).Provider;
                return string.Equals(matchedProvider, AdapterConsts.PASEO_DEFAULT_PROVIDER, StringComparison.OrdinalIgnoreCase);
            }

            return hasAntigravity;
        }

        if (!hasAntigravity)
        {
            return false;
        }

        string defaultSyncedProvider = ResolveProviderAndModel(synced[0].ModelId).Provider;
        return string.Equals(defaultSyncedProvider, AdapterConsts.PASEO_DEFAULT_PROVIDER, StringComparison.OrdinalIgnoreCase);
    }

    public IReadOnlyList<AdapterModelOption> GetBuiltInModels()
    {
        IReadOnlyList<AdapterModelOption> synced = GetSyncedProviderModels();
        List<AdapterModelOption> models = [];

        // 若已从本机 Paseo 同步到真实 Provider 模型，优先展示真实模型，不再强行把 antigravity/gemini 置顶给非 Antigravity 用户。
        if (synced.Count > 0)
        {
            models.AddRange(synced);
        }

        bool hasAntigravityProvider;
        lock (_cacheLock)
        {
            hasAntigravityProvider = synced.Count == 0 || _cachedHasAntigravityProvider;
        }
        if (hasAntigravityProvider)
        {
            models.AddRange(
            [
                new AdapterModelOption
                {
                    AdapterName = AdapterConsts.ADAPTER_PASEO,
                    ModelId = "pro",
                    DisplayName = "Pro（高阶档位别名）",
                    Description = "兼容高阶档位别名（Paseo Antigravity 映射）",
                    Source = "builtin",
                    IsCustom = false,
                    SortOrder = synced.Count > 0 ? 100 : 0
                },
                new AdapterModelOption
                {
                    AdapterName = AdapterConsts.ADAPTER_PASEO,
                    ModelId = "flash",
                    DisplayName = "Flash（均衡档位别名）",
                    Description = "兼容均衡档位别名（Paseo Antigravity 映射）",
                    Source = "builtin",
                    IsCustom = false,
                    SortOrder = synced.Count > 0 ? 101 : 1
                },
                new AdapterModelOption
                {
                    AdapterName = AdapterConsts.ADAPTER_PASEO,
                    ModelId = "flash_lite",
                    DisplayName = "Flash Lite（轻量档位别名）",
                    Description = "兼容轻量档位别名（Paseo Antigravity 映射）",
                    Source = "builtin",
                    IsCustom = false,
                    SortOrder = synced.Count > 0 ? 102 : 2
                }
            ]);
        }

        if (synced.Count == 0)
        {
            models.AddRange(BuildFallbackProviderModels());
        }

        return models;
    }

    public async Task<IReadOnlyList<AdapterModelOption>> ForceRefreshModelsAsync(CancellationToken cancellationToken)
    {
        if (_cliRunner.IsCliInstalled)
        {
            try
            {
                (List<AdapterModelOption> parsed, bool hasAntigravity) = await SyncAllProvidersAsync(cancellationToken).ConfigureAwait(false);
                lock (_cacheLock)
                {
                    if (parsed.Count > 0)
                    {
                        _cachedSyncedModels = parsed;
                        _cachedHasAntigravityProvider = hasAntigravity;
                    }
                    _lastSyncUtc = DateTimeOffset.UtcNow;
                }
            }
            catch
            {
                lock (_cacheLock)
                {
                    _lastSyncUtc = DateTimeOffset.UtcNow;
                }
            }
        }

        return GetBuiltInModels();
    }

    internal IReadOnlyList<AdapterModelOption> GetSyncedProviderModels()
    {
        if (!_cliRunner.IsCliInstalled)
        {
            return [];
        }

        IReadOnlyList<AdapterModelOption> snapshot;
        bool shouldStartRefresh = false;
        lock (_cacheLock)
        {
            snapshot = _cachedSyncedModels;
            bool isFresh = (DateTimeOffset.UtcNow - _lastSyncUtc).TotalSeconds < AdapterConsts.PASEO_MODEL_CACHE_SECONDS;
            if (!isFresh && !_syncInFlight)
            {
                _syncInFlight = true;
                shouldStartRefresh = true;
            }
        }

        if (shouldStartRefresh)
        {
            _ = Task.Run(RefreshProviderModelsInBackgroundAsync);
        }

        return snapshot;
    }

    private async Task RefreshProviderModelsInBackgroundAsync()
    {
        try
        {
            (List<AdapterModelOption> parsed, bool hasAntigravity) = await SyncAllProvidersAsync(CancellationToken.None)
                .ConfigureAwait(false);
            lock (_cacheLock)
            {
                if (parsed.Count > 0 || _cachedSyncedModels.Count == 0)
                {
                    _cachedSyncedModels = parsed;
                    _cachedHasAntigravityProvider = hasAntigravity;
                }
                _lastSyncUtc = DateTimeOffset.UtcNow;
            }
        }
        catch
        {
            lock (_cacheLock)
            {
                _lastSyncUtc = DateTimeOffset.UtcNow;
            }
        }
        finally
        {
            lock (_cacheLock)
            {
                _syncInFlight = false;
            }
        }
    }

    private async Task<(List<AdapterModelOption> Models, bool HasAntigravityProvider)> SyncAllProvidersAsync(CancellationToken cancellationToken)
    {
        List<string> providerIds = await DiscoverConfiguredProvidersAsync(cancellationToken).ConfigureAwait(false);
        if (providerIds.Count == 0)
        {
            providerIds.Add(AdapterConsts.PASEO_DEFAULT_PROVIDER);
        }

        List<AdapterModelOption> aggregated = [];
        HashSet<string> seenIds = new(StringComparer.OrdinalIgnoreCase);
        bool hasAntigravityProvider = false;
        int order = 10;

        foreach (string providerId in providerIds)
        {
            PaseoCliResult result = await _cliRunner
                .RunAsync(
                    ["provider", "models", providerId, "--json"],
                    workingDirectory: null,
                    cancellationToken)
                .ConfigureAwait(false);

            if (!result.IsSuccess || string.IsNullOrWhiteSpace(result.StdOut))
            {
                continue;
            }

            List<AdapterModelOption> parsed = ParseProviderModelsJson(result.StdOut, providerId, ref order);
            if (parsed.Count > 0 && string.Equals(providerId, AdapterConsts.PASEO_DEFAULT_PROVIDER, StringComparison.OrdinalIgnoreCase))
            {
                hasAntigravityProvider = true;
            }

            foreach (AdapterModelOption option in parsed)
            {
                if (seenIds.Add(option.ModelId))
                {
                    aggregated.Add(option);
                }
            }
        }

        return (aggregated, hasAntigravityProvider);
    }

    private async Task<List<string>> DiscoverConfiguredProvidersAsync(CancellationToken cancellationToken)
    {
        List<string> providers = [];
        try
        {
            PaseoCliResult result = await _cliRunner
                .RunAsync(["provider", "ls", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!result.IsSuccess || string.IsNullOrWhiteSpace(result.StdOut))
            {
                return providers;
            }

            using JsonDocument doc = JsonDocument.Parse(result.StdOut);
            JsonElement arr = doc.RootElement;
            if (arr.ValueKind == JsonValueKind.Object && arr.TryGetProperty("providers", out JsonElement nested))
            {
                arr = nested;
            }

            if (arr.ValueKind != JsonValueKind.Array)
            {
                return providers;
            }

            foreach (JsonElement item in arr.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.String)
                {
                    string? raw = item.GetString();
                    if (!string.IsNullOrWhiteSpace(raw))
                    {
                        providers.Add(raw.Trim());
                    }
                    continue;
                }

                if (item.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                if (item.TryGetProperty("available", out JsonElement availEl) && availEl.ValueKind == JsonValueKind.False)
                {
                    continue;
                }

                string? statusStr = TryGetString(item, "status");
                if (!string.IsNullOrWhiteSpace(statusStr) &&
                    !string.Equals(statusStr.Trim(), "available", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                if (item.TryGetProperty("enabled", out JsonElement enabledEl))
                {
                    if (enabledEl.ValueKind == JsonValueKind.False ||
                        (enabledEl.ValueKind == JsonValueKind.String &&
                         string.Equals(enabledEl.GetString()?.Trim(), "disabled", StringComparison.OrdinalIgnoreCase)))
                    {
                        continue;
                    }
                }

                string? id = TryGetString(item, "id") ?? TryGetString(item, "provider") ?? TryGetString(item, "name");
                if (!string.IsNullOrWhiteSpace(id))
                {
                    providers.Add(id.Trim());
                }
            }
        }
        catch
        {
            // 探测 provider 列表失败时回退默认单 provider 同步。
        }

        return providers.Distinct(StringComparer.OrdinalIgnoreCase).ToList();
    }

    public static List<AdapterModelOption> ParseProviderModelsJson(string json)
    {
        int order = 10;
        return ParseProviderModelsJson(json, providerId: null, ref order);
    }

    private static List<AdapterModelOption> ParseProviderModelsJson(string json, string? providerId, ref int order)
    {
        List<AdapterModelOption> result = [];
        try
        {
            using JsonDocument doc = JsonDocument.Parse(json);
            JsonElement arrayEl = doc.RootElement;
            if (arrayEl.ValueKind == JsonValueKind.Object &&
                arrayEl.TryGetProperty("models", out JsonElement nested))
            {
                arrayEl = nested;
            }

            if (arrayEl.ValueKind != JsonValueKind.Array)
            {
                return result;
            }

            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                string? rawId = TryGetString(item, "id") ?? TryGetString(item, "modelId");
                if (string.IsNullOrWhiteSpace(rawId))
                {
                    continue;
                }

                string trimmedId = rawId.Trim();
                string normalizedId = !string.IsNullOrWhiteSpace(providerId) &&
                    !trimmedId.Contains('/', StringComparison.Ordinal) &&
                    !string.Equals(providerId, AdapterConsts.PASEO_DEFAULT_PROVIDER, StringComparison.OrdinalIgnoreCase)
                    ? $"{providerId}/{trimmedId}"
                    : trimmedId;

                string displayName = TryGetString(item, "name")
                    ?? TryGetString(item, "label")
                    ?? TryGetString(item, "model")
                    ?? normalizedId;
                if (!string.IsNullOrWhiteSpace(providerId) &&
                    !string.Equals(providerId, AdapterConsts.PASEO_DEFAULT_PROVIDER, StringComparison.OrdinalIgnoreCase) &&
                    !displayName.Contains(providerId, StringComparison.OrdinalIgnoreCase))
                {
                    displayName = $"{displayName} ({providerId})";
                }

                string description = TryGetString(item, "description") ?? string.Empty;
                if (string.IsNullOrWhiteSpace(description))
                {
                    string? thinkingOptions = TryGetString(item, "thinkingOptions");
                    if (!string.IsNullOrWhiteSpace(thinkingOptions) &&
                        !string.Equals(thinkingOptions.Trim(), "none", StringComparison.OrdinalIgnoreCase))
                    {
                        description = $"思考档位：{thinkingOptions.Trim()}";
                    }
                }

                result.Add(new AdapterModelOption
                {
                    AdapterName = AdapterConsts.ADAPTER_PASEO,
                    ModelId = normalizedId,
                    DisplayName = displayName.Trim(),
                    Description = description.Trim(),
                    Source = "paseo",
                    IsCustom = false,
                    SortOrder = order++
                });
            }
        }
        catch
        {
            // 忽略解析异常，回退默认列表。
        }

        return result;
    }

    private static string MapAliasIfNeeded(string provider, string model)
    {
        if (!string.Equals(provider, AdapterConsts.PASEO_DEFAULT_PROVIDER, StringComparison.OrdinalIgnoreCase))
        {
            return model;
        }

        return model.ToLowerInvariant() switch
        {
            "pro" => AdapterConsts.PASEO_DEFAULT_MODEL_PRO,
            "flash" => AdapterConsts.PASEO_DEFAULT_MODEL_FLASH,
            "lite" or "flash_lite" or "flash-lite" => AdapterConsts.PASEO_DEFAULT_MODEL_FLASH_LITE,
            _ => model
        };
    }

    private static IReadOnlyList<AdapterModelOption> BuildFallbackProviderModels() =>
    [
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            ModelId = AdapterConsts.PASEO_DEFAULT_MODEL_PRO,
            DisplayName = "Gemini 4 Neon",
            Description = "Paseo Antigravity 默认高阶模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 10
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            ModelId = "gemini-4-carbon",
            DisplayName = "Gemini 4 Carbon",
            Description = "Paseo Antigravity 备选模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 11
        },
        new AdapterModelOption
        {
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            ModelId = AdapterConsts.PASEO_DEFAULT_MODEL_FLASH_LITE,
            DisplayName = "Gemini 4 Hydrogen",
            Description = "Paseo Antigravity 默认轻量模型",
            Source = "builtin",
            IsCustom = false,
            SortOrder = 12
        }
    ];

    private static string? TryGetString(JsonElement element, string propertyName)
    {
        return element.TryGetProperty(propertyName, out JsonElement value) && value.ValueKind == JsonValueKind.String
            ? value.GetString()
            : null;
    }
}
