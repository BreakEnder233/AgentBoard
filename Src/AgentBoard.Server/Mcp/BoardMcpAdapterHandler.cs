using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Services;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// 统一处理 MCP 工具中的适配器管理调用（通用 <c>board_manage_adapter</c>），
/// 底层委托给 <see cref="AdapterManagementService"/> 与 HTTP 端点保持一致编排。
/// </summary>
public sealed class BoardMcpAdapterHandler
{
    private readonly AdapterManagementService _adapterManagement;
    private readonly ModelCatalogService? _modelCatalog;

    public BoardMcpAdapterHandler(
        HarnessAdapterRegistry adapterRegistry,
        ModelCatalogService? modelCatalog = null,
        BoardChangeNotifier? notifier = null,
        RemoteBridgeConnectionStore? connectionStore = null)
        : this(new AdapterManagementService(adapterRegistry, connectionStore, notifier), modelCatalog)
    {
    }

    public BoardMcpAdapterHandler(
        AdapterManagementService adapterManagement,
        ModelCatalogService? modelCatalog = null)
    {
        _adapterManagement = adapterManagement;
        _modelCatalog = modelCatalog;
    }

    public async Task<object> HandleManageAdapterAsync(
        JsonElement args,
        CancellationToken cancellationToken,
        ModelCatalogService? modelCatalogOverride = null)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        if (action == "list")
        {
            return new { adapters = _adapterManagement.ListAdapters() };
        }

        string adapterName = McpJsonArgReader.RequireString(args, "adapterName").Trim();
        switch (action)
        {
            case "probe":
                return await _adapterManagement.ProbeAsync(adapterName, cancellationToken).ConfigureAwait(false);

            case "connect":
            {
                string address = McpJsonArgReader.GetString(args, "address")
                    ?? McpJsonArgReader.GetString(args, "lsAddress")
                    ?? throw new ArgumentException("缺少必填参数：address（或 lsAddress）。");
                string token = McpJsonArgReader.GetString(args, "token")
                    ?? McpJsonArgReader.GetString(args, "csrfToken")
                    ?? throw new ArgumentException("缺少必填参数：token（或 csrfToken）。");
                string? projectId = McpJsonArgReader.GetString(args, "projectId");
                string? environmentId = McpJsonArgReader.GetString(args, "environmentId");

                return await _adapterManagement.ConnectAsync(
                    adapterName,
                    new HarnessConnectionRequest
                    {
                        Address = address,
                        Token = token,
                        ProjectId = projectId,
                        EnvironmentId = environmentId
                    },
                    cancellationToken).ConfigureAwait(false);
            }

            case "refresh_models":
            {
                AdapterModelsRefreshResult refreshed = await _adapterManagement
                    .RefreshModelsAsync(adapterName, modelCatalogOverride ?? _modelCatalog, cancellationToken)
                    .ConfigureAwait(false);
                return new { adapterName = refreshed.AdapterName, models = refreshed.Models };
            }

            default:
                throw new ArgumentException($"不支持的适配器操作：{action}。支持：list / probe / connect / refresh_models。");
        }
    }
}
