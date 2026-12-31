using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Endpoints;

namespace AgentBoard.Server.Services;

public sealed record AdapterModelsRefreshResult(
    string AdapterName,
    IReadOnlyList<AdapterModelOption> Models);

/// <summary>
/// 统一编排运行环境适配器的列表、探活、手动连接与模型刷新，
/// 供 HTTP API（<see cref="AdapterApiEndpoints"/>）与 MCP 工具（<see cref="Mcp.BoardMcpAdapterHandler"/>）共用，
/// 确保双端在 <see cref="RemoteBridgeConnectionStore.Upsert"/> 持久化与变更通知上语义一致。
/// </summary>
public sealed class AdapterManagementService
{
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly RemoteBridgeConnectionStore? _connectionStore;
    private readonly BoardChangeNotifier? _notifier;
    private readonly Lock _dynamicAdapterSync = new();

    public AdapterManagementService(
        HarnessAdapterRegistry adapterRegistry,
        RemoteBridgeConnectionStore? connectionStore = null,
        BoardChangeNotifier? notifier = null)
    {
        _adapterRegistry = adapterRegistry;
        _connectionStore = connectionStore;
        _notifier = notifier;
    }

    public IReadOnlyList<object> ListAdapters()
    {
        return _adapterRegistry
            .GetAll()
            .Select(adapter => AdapterApiEndpoints.BuildAdapterItemPayload(adapter, _adapterRegistry))
            .ToList();
    }

    public (RemoteBridgeHarnessAdapter Adapter, RemoteBridgeRegistration Snapshot) RegisterOrUpdateRemoteBridge(
        RemoteBridgeRegistration registration,
        IHttpClientFactory httpClientFactory,
        ILogger<RemoteBridgeHarnessAdapter>? bridgeLogger = null)
    {
        ArgumentNullException.ThrowIfNull(registration);
        ArgumentNullException.ThrowIfNull(httpClientFactory);

        string normalizedName = HarnessAdapterRegistry.ValidateDynamicAdapterName(registration.AdapterName);
        if (_adapterRegistry.IsBuiltIn(normalizedName))
        {
            throw new InvalidOperationException($"适配器名称 \"{normalizedName}\" 为内置保留名称，禁止通过动态注册覆盖。");
        }

        RemoteBridgeHarnessAdapter bridgeAdapter;
        RemoteBridgeRegistration snapshot;
        lock (_dynamicAdapterSync)
        {
            if (_adapterRegistry.TryResolve(normalizedName, out IHarnessAdapter? existing) &&
                existing is RemoteBridgeHarnessAdapter existingBridge)
            {
                existingBridge.UpdateRegistration(registration, markAvailable: true);
                bridgeAdapter = existingBridge;
            }
            else
            {
                bridgeAdapter = new RemoteBridgeHarnessAdapter(registration, httpClientFactory, initiallyAvailable: true, logger: bridgeLogger);
                _adapterRegistry.RegisterOrUpdateDynamic(bridgeAdapter);
            }

            snapshot = bridgeAdapter.GetRegistrationSnapshot();
            _connectionStore?.Upsert(snapshot);
        }

        _notifier?.NotifyChanged($"adapter_registered:{normalizedName}");
        return (bridgeAdapter, snapshot);
    }

    public bool UnregisterRemoteBridge(string adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return false;
        }

        string normalizedName = adapterName.Trim();
        if (_adapterRegistry.IsBuiltIn(normalizedName))
        {
            throw new InvalidOperationException($"适配器 \"{normalizedName}\" 为内置适配器，禁止注销。");
        }

        bool removed;
        lock (_dynamicAdapterSync)
        {
            bool removedFromRegistry = _adapterRegistry.RemoveDynamic(normalizedName);
            bool removedFromStore = _connectionStore?.Remove(normalizedName) ?? false;
            removed = removedFromRegistry || removedFromStore;
        }

        if (removed)
        {
            _notifier?.NotifyChanged($"adapter_unregistered:{normalizedName}");
        }

        return removed;
    }

    public async Task<HarnessProbeResult> ProbeAsync(string adapterName, CancellationToken cancellationToken)
    {
        IHarnessAdapter adapter = ResolveRequiredAdapter(adapterName);
        long bridgeGenBefore = adapter is RemoteBridgeHarnessAdapter bridgeBefore ? bridgeBefore.CurrentGeneration : 0;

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
            TryPersistRemoteBridgeIfStillCurrent(bridgeAdapter, bridgeGenBefore);
        }

        _notifier?.NotifyChanged($"adapter_probe:{adapter.Name}");
        return result;
    }

    public async Task<HarnessProbeResult> ConnectAsync(
        string adapterName,
        HarnessConnectionRequest request,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(request);
        IHarnessAdapter adapter = ResolveRequiredAdapter(adapterName);

        if (adapter is not IConfigurableHarnessAdapter configurable)
        {
            throw new InvalidOperationException($"适配器 \"{adapter.Name}\" 不支持手动连接配置。");
        }

        HarnessProbeResult result = await configurable.ConnectAsync(request, cancellationToken).ConfigureAwait(false);
        if (result.Connected)
        {
            _notifier?.NotifyChanged($"adapter_connect:{adapter.Name}");
        }

        return result;
    }

    public async Task<AdapterModelsRefreshResult> RefreshModelsAsync(
        string adapterName,
        ModelCatalogService? modelCatalog,
        CancellationToken cancellationToken)
    {
        IHarnessAdapter adapter = ResolveRequiredAdapter(adapterName);
        long bridgeGenBefore = adapter is RemoteBridgeHarnessAdapter bridgeBefore ? bridgeBefore.CurrentGeneration : 0;

        if (adapter is IModelRefreshableHarnessAdapter refreshable)
        {
            await refreshable.RefreshModelsAsync(cancellationToken).ConfigureAwait(false);
            if (adapter is RemoteBridgeHarnessAdapter bridgeAdapter && bridgeAdapter.IsAvailable)
            {
                TryPersistRemoteBridgeIfStillCurrent(bridgeAdapter, bridgeGenBefore);
            }

            _notifier?.NotifyChanged($"adapter_models_refreshed:{adapter.Name}");
        }

        IReadOnlyList<AdapterModelOption> models = modelCatalog is not null
            ? modelCatalog.GetModelsForAdapter(adapter.Name)
            : adapter.GetBuiltInModels();
        return new AdapterModelsRefreshResult(adapter.Name, models);
    }

    private void TryPersistRemoteBridgeIfStillCurrent(RemoteBridgeHarnessAdapter bridgeAdapter, long expectedGeneration)
    {
        if (_connectionStore is null)
        {
            return;
        }

        lock (_dynamicAdapterSync)
        {
            if (!_adapterRegistry.TryResolve(bridgeAdapter.Name, out IHarnessAdapter? current) ||
                !ReferenceEquals(current, bridgeAdapter))
            {
                // 适配器已在探活/刷新期间被注销或替换，禁止将其复活回写到持久化存储。
                return;
            }

            (RemoteBridgeRegistration snapshot, long currentGeneration) = bridgeAdapter.GetRegistrationSnapshotWithGeneration();
            if (currentGeneration != expectedGeneration || !bridgeAdapter.IsAvailable)
            {
                return;
            }

            _connectionStore.Upsert(snapshot);
        }
    }

    private IHarnessAdapter ResolveRequiredAdapter(string adapterName)
    {
        if (!_adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) || adapter is null)
        {
            throw new KeyNotFoundException($"未注册名为 \"{adapterName}\" 的运行环境适配器。");
        }

        return adapter;
    }
}
