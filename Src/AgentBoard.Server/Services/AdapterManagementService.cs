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

    public async Task<HarnessProbeResult> ProbeAsync(string adapterName, CancellationToken cancellationToken)
    {
        IHarnessAdapter adapter = ResolveRequiredAdapter(adapterName);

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
            _connectionStore?.Upsert(bridgeAdapter.GetRegistrationSnapshot());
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

        if (adapter is IModelRefreshableHarnessAdapter refreshable)
        {
            await refreshable.RefreshModelsAsync(cancellationToken).ConfigureAwait(false);
            if (adapter is RemoteBridgeHarnessAdapter bridgeAdapter && bridgeAdapter.IsAvailable)
            {
                _connectionStore?.Upsert(bridgeAdapter.GetRegistrationSnapshot());
            }

            _notifier?.NotifyChanged($"adapter_models_refreshed:{adapter.Name}");
        }

        IReadOnlyList<AdapterModelOption> models = modelCatalog is not null
            ? modelCatalog.GetModelsForAdapter(adapter.Name)
            : adapter.GetBuiltInModels();
        return new AdapterModelsRefreshResult(adapter.Name, models);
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
