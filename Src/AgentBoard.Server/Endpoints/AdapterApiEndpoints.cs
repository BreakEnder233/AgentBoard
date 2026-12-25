using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 通用运行环境适配器管理 HTTP 接口（列表、探活、连接配置、远程插件动态注册与模型刷新）。
/// </summary>
public static class AdapterApiEndpoints
{
    public static void MapAdapterApi(this WebApplication app)
    {
        app.MapGet(ServerConsts.ROUTE_ADAPTERS_ROOT, (HarnessAdapterRegistry adapterRegistry) =>
            ExecuteSafe(() =>
            {
                var adapters = adapterRegistry.GetAll().Select(adapter => BuildAdapterItemPayload(adapter, adapterRegistry)).ToList();
                return Results.Ok(new { adapters });
            }));

        app.MapPost(ServerConsts.ROUTE_ADAPTER_PROBE, async (
            string name,
            HarnessAdapterRegistry adapterRegistry,
            RemoteBridgeConnectionStore connectionStore,
            BoardChangeNotifier notifier,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                if (!adapterRegistry.TryResolve(name, out IHarnessAdapter? adapter) || adapter is null)
                {
                    return Results.NotFound(new { error = $"未注册名为 \"{name}\" 的运行环境适配器。" });
                }

                HarnessProbeResult result;
                if (adapter is IProbeableHarnessAdapter probeable)
                {
                    result = await probeable.ProbeAsync(clearOnFailure: true, cancellationToken).ConfigureAwait(false);
                }
                else
                {
                    result = new HarnessProbeResult
                    {
                        AdapterName = adapter.Name,
                        Connected = adapter.IsAvailable,
                        StatusSummary = adapter.StatusSummary,
                        Message = adapter.StatusSummary,
                        SyncedModelCount = adapter.GetBuiltInModels().Count
                    };
                }

                if (result.Connected && adapter is RemoteBridgeHarnessAdapter bridgeAdapter)
                {
                    connectionStore.Upsert(bridgeAdapter.GetRegistrationSnapshot());
                }

                notifier.NotifyChanged($"adapter_probe:{adapter.Name}");
                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapPost(ServerConsts.ROUTE_ADAPTER_CONNECT, async (
            string name,
            ConnectAdapterApiRequest request,
            HarnessAdapterRegistry adapterRegistry,
            BoardChangeNotifier notifier,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                if (!adapterRegistry.TryResolve(name, out IHarnessAdapter? adapter) || adapter is null)
                {
                    return Results.NotFound(new { error = $"未注册名为 \"{name}\" 的运行环境适配器。" });
                }

                if (adapter is not IConfigurableHarnessAdapter configurable)
                {
                    return Results.BadRequest(new { error = $"适配器 \"{adapter.Name}\" 不支持手动连接配置。" });
                }

                HarnessConnectionRequest connRequest = new()
                {
                    Address = !string.IsNullOrWhiteSpace(request.Address) ? request.Address : (request.LsAddress ?? string.Empty),
                    Token = !string.IsNullOrWhiteSpace(request.Token) ? request.Token : (request.CsrfToken ?? string.Empty),
                    ProjectId = request.ProjectId,
                    EnvironmentId = request.EnvironmentId,
                    Extra = request.Extra
                };

                HarnessProbeResult result = await configurable.ConnectAsync(connRequest, cancellationToken).ConfigureAwait(false);
                if (result.Connected)
                {
                    notifier.NotifyChanged($"adapter_connect:{adapter.Name}");
                }

                return Results.Ok(result);
            }).ConfigureAwait(false));

        app.MapPost(ServerConsts.ROUTE_ADAPTER_REGISTER, (
            string name,
            RegisterRemoteAdapterApiRequest request,
            HarnessAdapterRegistry adapterRegistry,
            RemoteBridgeConnectionStore connectionStore,
            IHttpClientFactory httpClientFactory,
            ILogger<RemoteBridgeHarnessAdapter> bridgeLogger,
            BoardChangeNotifier notifier) =>
            ExecuteSafe(() =>
            {
                string normalizedName = HarnessAdapterRegistry.ValidateDynamicAdapterName(name);
                if (adapterRegistry.IsBuiltIn(normalizedName))
                {
                    return Results.BadRequest(new { error = $"适配器名称 \"{normalizedName}\" 为内置保留名称，禁止通过动态注册覆盖。" });
                }

                RemoteBridgeRegistration registration = BuildRegistrationFromRequest(normalizedName, request);

                RemoteBridgeHarnessAdapter bridgeAdapter;
                if (adapterRegistry.TryResolve(normalizedName, out IHarnessAdapter? existing) &&
                    existing is RemoteBridgeHarnessAdapter existingBridge)
                {
                    existingBridge.UpdateRegistration(registration, markAvailable: true);
                    bridgeAdapter = existingBridge;
                }
                else
                {
                    bridgeAdapter = new RemoteBridgeHarnessAdapter(registration, httpClientFactory, initiallyAvailable: true, logger: bridgeLogger);
                    adapterRegistry.RegisterOrUpdateDynamic(bridgeAdapter);
                }

                RemoteBridgeRegistration snapshot = bridgeAdapter.GetRegistrationSnapshot();
                connectionStore.Upsert(snapshot);
                notifier.NotifyChanged($"adapter_registered:{normalizedName}");

                return Results.Ok(new
                {
                    registered = true,
                    adapterName = snapshot.AdapterName,
                    displayName = snapshot.DisplayName,
                    baseUrl = snapshot.BaseUrl,
                    isAvailable = bridgeAdapter.IsAvailable,
                    statusSummary = bridgeAdapter.StatusSummary,
                    modelCount = bridgeAdapter.GetBuiltInModels().Count,
                    pluginVersion = snapshot.PluginVersion,
                    pluginCodeHash = snapshot.PluginCodeHash,
                    pluginLoadedAt = snapshot.PluginLoadedAt,
                    pluginBuildTime = snapshot.PluginBuildTime
                });
            }));

        app.MapDelete(ServerConsts.ROUTE_ADAPTER_REGISTER, (
            string name,
            HarnessAdapterRegistry adapterRegistry,
            RemoteBridgeConnectionStore connectionStore,
            BoardChangeNotifier notifier) =>
            ExecuteSafe(() =>
            {
                if (adapterRegistry.IsBuiltIn(name))
                {
                    return Results.BadRequest(new { error = $"适配器 \"{name}\" 为内置适配器，禁止注销。" });
                }

                bool removedFromRegistry = adapterRegistry.RemoveDynamic(name);
                bool removedFromStore = connectionStore.Remove(name);
                bool removed = removedFromRegistry || removedFromStore;
                if (removed)
                {
                    notifier.NotifyChanged($"adapter_unregistered:{name}");
                }

                return Results.Ok(new { removed, adapterName = name });
            }));

        app.MapPost(ServerConsts.ROUTE_ADAPTER_MODELS_REFRESH, async (
            string name,
            HttpContext httpContext,
            HarnessAdapterRegistry adapterRegistry,
            RemoteBridgeConnectionStore connectionStore,
            BoardRepositoryManager repoManager,
            BoardChangeNotifier notifier,
            CancellationToken cancellationToken) =>
            await ExecuteSafeAsync(async () =>
            {
                if (!adapterRegistry.TryResolve(name, out IHarnessAdapter? adapter) || adapter is null)
                {
                    return Results.NotFound(new { error = $"未注册名为 \"{name}\" 的运行环境适配器。" });
                }

                if (adapter is IModelRefreshableHarnessAdapter refreshable)
                {
                    await refreshable.RefreshModelsAsync(cancellationToken).ConfigureAwait(false);
                    if (adapter is RemoteBridgeHarnessAdapter bridgeAdapter && bridgeAdapter.IsAvailable)
                    {
                        connectionStore.Upsert(bridgeAdapter.GetRegistrationSnapshot());
                    }
                    notifier.NotifyChanged($"adapter_models_refreshed:{adapter.Name}");
                }

                BoardRepositoryContext? ctx = RepoRequestResolver.ResolveOptional(httpContext, repoManager);
                IReadOnlyList<AdapterModelOption> models = ctx is not null
                    ? ctx.ModelCatalog.GetModelsForAdapter(adapter.Name)
                    : adapter.GetBuiltInModels();
                return Results.Ok(new { adapterName = adapter.Name, models });
            }).ConfigureAwait(false));
    }

    public static object BuildAdapterItemPayload(IHarnessAdapter adapter, HarnessAdapterRegistry registry)
    {
        HarnessCapabilities caps = adapter.Capabilities;
        return new
        {
            name = adapter.Name,
            displayName = string.IsNullOrWhiteSpace(caps.DisplayName) ? adapter.Name : caps.DisplayName,
            transportKind = caps.TransportKind.ToString(),
            isAvailable = adapter.IsAvailable,
            isBuiltIn = registry.IsBuiltIn(adapter.Name),
            statusSummary = adapter.StatusSummary,
            capabilities = new
            {
                supportsLiveProbe = caps.SupportsLiveProbe,
                supportsConnectionConfig = caps.SupportsConnectionConfig,
                supportsDynamicModelSync = caps.SupportsDynamicModelSync,
                supportsInterruptWithoutArchive = caps.SupportsInterruptWithoutArchive,
                supportsSessionResume = caps.SupportsSessionResume,
                supportsLiveSteering = caps.SupportsLiveSteering,
                steeringDegradationReason = caps.SteeringDegradationReason
            }
        };
    }

    public static RemoteBridgeRegistration BuildRegistrationFromRequest(
        string normalizedName,
        RegisterRemoteAdapterApiRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);
        string normalizedUrl = RemoteBridgeUrlValidator.NormalizeAndValidate(request.BaseUrl);
        (List<AdapterModelOption> models, Dictionary<string, string> tierModels) =
            MapSubmittedModelsAndTiers(normalizedName, request.Models, request.Tiers, request.TierModels);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        return new RemoteBridgeRegistration
        {
            AdapterName = normalizedName,
            DisplayName = string.IsNullOrWhiteSpace(request.DisplayName) ? normalizedName : request.DisplayName.Trim(),
            BaseUrl = normalizedUrl,
            AuthToken = string.IsNullOrWhiteSpace(request.AuthToken) ? null : request.AuthToken.Trim(),
            OpenHintTemplate = string.IsNullOrWhiteSpace(request.OpenHintTemplate) ? null : request.OpenHintTemplate.Trim(),
            Models = models,
            TierModels = tierModels,
            PluginVersion = NormalizeOptional(request.PluginVersion),
            PluginCodeHash = NormalizeOptional(request.PluginCodeHash),
            PluginLoadedAt = NormalizeOptional(request.PluginLoadedAt),
            PluginBuildTime = NormalizeOptional(request.PluginBuildTime),
            RegisteredAtUtc = now,
            LastSeenAtUtc = now
        };
    }

    private static string? NormalizeOptional(string? value)
        => string.IsNullOrWhiteSpace(value) ? null : value.Trim();

    internal static (List<AdapterModelOption> Models, Dictionary<string, string> TierModels) MapSubmittedModelsAndTiers(
        string adapterName,
        List<RegisterRemoteAdapterModelItem>? items,
        IReadOnlyDictionary<string, string>? tiers = null,
        IReadOnlyDictionary<string, string>? tierModels = null)
    {
        List<AdapterModelOption> result = [];
        Dictionary<string, string> mappedTiers = new(StringComparer.OrdinalIgnoreCase);

        if (items is not null)
        {
            int order = 0;
            foreach (RegisterRemoteAdapterModelItem item in items)
            {
                string? rawId = !string.IsNullOrWhiteSpace(item.ModelId) ? item.ModelId : item.Id;
                if (string.IsNullOrWhiteSpace(rawId))
                {
                    continue;
                }

                string id = rawId.Trim();
                result.Add(new AdapterModelOption
                {
                    AdapterName = adapterName,
                    ModelId = id,
                    DisplayName = string.IsNullOrWhiteSpace(item.DisplayName) ? id : item.DisplayName.Trim(),
                    Description = item.Description?.Trim() ?? string.Empty,
                    Source = AdapterConsts.REMOTE_BRIDGE_MODEL_SOURCE,
                    IsCustom = false,
                    SortOrder = item.SortOrder > 0 ? item.SortOrder : order++
                });

                string? rawTier = !string.IsNullOrWhiteSpace(item.Tier) ? item.Tier : item.ModelTier;
                if (!string.IsNullOrWhiteSpace(rawTier) &&
                    UserModelTiersConfig.TryNormalizeTierKey(rawTier, out string normalizedTier) &&
                    !mappedTiers.ContainsKey(normalizedTier))
                {
                    mappedTiers[normalizedTier] = id;
                }
            }
        }

        MergeTierMap(mappedTiers, tiers);
        MergeTierMap(mappedTiers, tierModels);
        return (result, mappedTiers);
    }

    private static void MergeTierMap(
        Dictionary<string, string> target,
        IReadOnlyDictionary<string, string>? source)
    {
        if (source is null)
        {
            return;
        }

        foreach ((string key, string value) in source)
        {
            if (UserModelTiersConfig.TryNormalizeTierKey(key, out string normalizedTier) && !string.IsNullOrWhiteSpace(value))
            {
                target[normalizedTier] = value.Trim();
            }
        }
    }

    public static IResult ExecuteSafe(Func<IResult> action)
    {
        try
        {
            return action();
        }
        catch (Exception ex) when (BoardExceptionClassifier.TryToRestResult(ex, BoardExceptionSurface.RestApi, out IResult result))
        {
            return result;
        }
    }

    public static async Task<IResult> ExecuteSafeAsync(Func<Task<IResult>> action)
    {
        try
        {
            return await action().ConfigureAwait(false);
        }
        catch (Exception ex) when (BoardExceptionClassifier.TryToRestResult(ex, BoardExceptionSurface.RestApi, out IResult result))
        {
            return result;
        }
    }
}
