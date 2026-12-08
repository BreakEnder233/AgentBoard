using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Endpoints;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// 统一处理 MCP 工具中的适配器管理调用（通用 board_manage_adapter 与兼容旧版 board_manage_antigravity）。
/// </summary>
public sealed class BoardMcpAdapterHandler
{
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly ModelCatalogService? _modelCatalog;
    private readonly BoardChangeNotifier? _notifier;

    public BoardMcpAdapterHandler(
        HarnessAdapterRegistry adapterRegistry,
        ModelCatalogService? modelCatalog = null,
        BoardChangeNotifier? notifier = null)
    {
        _adapterRegistry = adapterRegistry;
        _modelCatalog = modelCatalog;
        _notifier = notifier;
    }

    public async Task<object> HandleManageAdapterAsync(JsonElement args, CancellationToken cancellationToken)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        if (action == "list")
        {
            var adapters = _adapterRegistry
                .GetAll()
                .Select(adapter => AdapterApiEndpoints.BuildAdapterItemPayload(adapter, _adapterRegistry))
                .ToList();
            return new { adapters };
        }

        string adapterName = McpJsonArgReader.RequireString(args, "adapterName").Trim();
        IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);

        switch (action)
        {
            case "probe":
            {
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

                _notifier?.NotifyChanged($"adapter_probe:{adapter.Name}");
                return result;
            }

            case "connect":
            {
                if (adapter is not IConfigurableHarnessAdapter configurable)
                {
                    throw new InvalidOperationException($"适配器 \"{adapter.Name}\" 不支持手动连接配置。");
                }

                string address = McpJsonArgReader.GetString(args, "address")
                    ?? McpJsonArgReader.GetString(args, "lsAddress")
                    ?? throw new ArgumentException("缺少必填参数：address（或 lsAddress）。");
                string token = McpJsonArgReader.GetString(args, "token")
                    ?? McpJsonArgReader.GetString(args, "csrfToken")
                    ?? throw new ArgumentException("缺少必填参数：token（或 csrfToken）。");
                string? projectId = McpJsonArgReader.GetString(args, "projectId");
                string? environmentId = McpJsonArgReader.GetString(args, "environmentId");

                HarnessProbeResult result = await configurable.ConnectAsync(
                    new HarnessConnectionRequest
                    {
                        Address = address,
                        Token = token,
                        ProjectId = projectId,
                        EnvironmentId = environmentId
                    },
                    cancellationToken).ConfigureAwait(false);

                if (result.Connected)
                {
                    _notifier?.NotifyChanged($"adapter_connect:{adapter.Name}");
                }

                return result;
            }

            case "refresh_models":
            {
                IReadOnlyList<AdapterModelOption> models;
                if (adapter is IModelRefreshableHarnessAdapter refreshable)
                {
                    await refreshable.RefreshModelsAsync(cancellationToken).ConfigureAwait(false);
                    _notifier?.NotifyChanged($"adapter_models_refreshed:{adapter.Name}");
                }

                models = _modelCatalog is not null
                    ? _modelCatalog.GetModelsForAdapter(adapter.Name)
                    : adapter.GetBuiltInModels();
                return new { adapterName = adapter.Name, models };
            }

            default:
                throw new ArgumentException($"不支持的适配器操作：{action}。支持：list / probe / connect / refresh_models。");
        }
    }

    public async Task<AntigravityProbeResult> HandleManageAntigravityAsync(JsonElement args, CancellationToken cancellationToken)
    {
        if (!_adapterRegistry.TryResolve(AdapterConsts.ADAPTER_ANTIGRAVITY, out IHarnessAdapter? resolved) ||
            resolved is not AntigravityHarnessAdapter antigravityAdapter)
        {
            throw new InvalidOperationException("未注册 Antigravity 适配器。");
        }

        string action = (McpJsonArgReader.GetString(args, "action") ?? "probe").Trim().ToLowerInvariant();
        if (action == "connect")
        {
            string lsAddress = McpJsonArgReader.RequireString(args, "lsAddress");
            string csrfToken = McpJsonArgReader.RequireString(args, "csrfToken");
            string? projectId = McpJsonArgReader.GetString(args, "projectId");
            string? environmentId = McpJsonArgReader.GetString(args, "environmentId");
            AntigravityProbeResult connectResult = await antigravityAdapter.ConnectAndProbeAsync(
                lsAddress,
                csrfToken,
                projectId,
                environmentId,
                cancellationToken).ConfigureAwait(false);
            if (connectResult.Connected)
            {
                _notifier?.NotifyChanged("antigravity_connect");
            }

            return connectResult;
        }

        AntigravityProbeResult probeResult = await antigravityAdapter
            .ProbeConnectionAsync(clearOnFailure: true, cancellationToken)
            .ConfigureAwait(false);
        _notifier?.NotifyChanged("antigravity_probe");
        return probeResult;
    }
}
