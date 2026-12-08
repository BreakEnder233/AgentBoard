using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Paseo;

public sealed class PaseoModelResolver
{
    private readonly IPaseoCliRunner _cliRunner;
    private readonly object _cacheLock = new();
    private IReadOnlyList<AdapterModelOption> _cachedSyncedModels = [];
    private DateTimeOffset _lastSyncUtc = DateTimeOffset.MinValue;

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

    public IReadOnlyList<AdapterModelOption> GetBuiltInModels()
    {
        List<AdapterModelOption> models =
        [
            new AdapterModelOption
            {
                AdapterName = AdapterConsts.ADAPTER_PASEO,
                ModelId = "pro",
                DisplayName = "Pro（Paseo → Gemini 4 Neon）",
                Description = "兼容高阶档位别名，自动映射至 Paseo antigravity/gemini-4-neon",
                Source = "builtin",
                IsCustom = false,
                SortOrder = 0
            },
            new AdapterModelOption
            {
                AdapterName = AdapterConsts.ADAPTER_PASEO,
                ModelId = "flash",
                DisplayName = "Flash（Paseo → Gemini 4 Hydrogen）",
                Description = "兼容均衡档位别名，自动映射至 Paseo antigravity/gemini-4-hydrogen",
                Source = "builtin",
                IsCustom = false,
                SortOrder = 1
            },
            new AdapterModelOption
            {
                AdapterName = AdapterConsts.ADAPTER_PASEO,
                ModelId = "flash_lite",
                DisplayName = "Flash Lite（Paseo → Gemini 4 Hydrogen）",
                Description = "兼容轻量档位别名，自动映射至 Paseo antigravity/gemini-4-hydrogen",
                Source = "builtin",
                IsCustom = false,
                SortOrder = 2
            }
        ];

        IReadOnlyList<AdapterModelOption> synced = GetSyncedProviderModels();
        if (synced.Count > 0)
        {
            models.AddRange(synced);
        }
        else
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
                PaseoCliResult result = await _cliRunner
                    .RunAsync(
                        ["provider", "models", AdapterConsts.PASEO_DEFAULT_PROVIDER, "--json"],
                        workingDirectory: null,
                        cancellationToken)
                    .ConfigureAwait(false);

                if (result.IsSuccess && !string.IsNullOrWhiteSpace(result.StdOut))
                {
                    List<AdapterModelOption> parsed = ParseProviderModelsJson(result.StdOut);
                    lock (_cacheLock)
                    {
                        _cachedSyncedModels = parsed;
                        _lastSyncUtc = DateTimeOffset.UtcNow;
                    }
                }
                else
                {
                    lock (_cacheLock)
                    {
                        _lastSyncUtc = DateTimeOffset.UtcNow;
                    }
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

    private IReadOnlyList<AdapterModelOption> GetSyncedProviderModels()
    {
        if (!_cliRunner.IsCliInstalled)
        {
            return [];
        }

        lock (_cacheLock)
        {
            if ((DateTimeOffset.UtcNow - _lastSyncUtc).TotalSeconds < AdapterConsts.PASEO_MODEL_CACHE_SECONDS)
            {
                return _cachedSyncedModels;
            }
        }

        try
        {
            PaseoCliResult result = _cliRunner
                .RunAsync(
                    ["provider", "models", AdapterConsts.PASEO_DEFAULT_PROVIDER, "--json"],
                    workingDirectory: null,
                    CancellationToken.None)
                .GetAwaiter()
                .GetResult();

            if (!result.IsSuccess || string.IsNullOrWhiteSpace(result.StdOut))
            {
                lock (_cacheLock)
                {
                    _lastSyncUtc = DateTimeOffset.UtcNow;
                }
                return [];
            }

            List<AdapterModelOption> parsed = ParseProviderModelsJson(result.StdOut);
            lock (_cacheLock)
            {
                _cachedSyncedModels = parsed;
                _lastSyncUtc = DateTimeOffset.UtcNow;
            }
            return parsed;
        }
        catch
        {
            lock (_cacheLock)
            {
                _lastSyncUtc = DateTimeOffset.UtcNow;
            }
            return [];
        }
    }

    public static List<AdapterModelOption> ParseProviderModelsJson(string json)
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

            int order = 10;
            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                string? id = TryGetString(item, "id") ?? TryGetString(item, "modelId");
                if (string.IsNullOrWhiteSpace(id))
                {
                    continue;
                }

                string displayName = TryGetString(item, "name")
                    ?? TryGetString(item, "label")
                    ?? TryGetString(item, "model")
                    ?? id;
                string description = TryGetString(item, "description") ?? string.Empty;

                result.Add(new AdapterModelOption
                {
                    AdapterName = AdapterConsts.ADAPTER_PASEO,
                    ModelId = id.Trim(),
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
            "flash_lite" or "flash-lite" => AdapterConsts.PASEO_DEFAULT_MODEL_FLASH_LITE,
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
