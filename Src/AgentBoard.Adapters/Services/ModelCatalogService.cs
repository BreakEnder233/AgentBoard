using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;

namespace AgentBoard.Adapters.Services;

public sealed class ModelCatalogService
{
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly BoardProjectConfig _config;
    private readonly IAdapterModelRepository _modelRepository;
    private readonly BoardChangeNotifier _notifier;

    public ModelCatalogService(
        HarnessAdapterRegistry adapterRegistry,
        BoardProjectConfig config,
        IAdapterModelRepository modelRepository,
        BoardChangeNotifier notifier)
    {
        _adapterRegistry = adapterRegistry;
        _config = config;
        _modelRepository = modelRepository;
        _notifier = notifier;
    }

    public IReadOnlyList<AdapterModelOption> GetModelsForAdapter(string adapterName)
    {
        Dictionary<string, AdapterModelOption> byId = new(StringComparer.OrdinalIgnoreCase);

        try
        {
            IHarnessAdapter adapter = _adapterRegistry.Resolve(adapterName);
            foreach (AdapterModelOption builtIn in adapter.GetBuiltInModels())
            {
                byId[builtIn.ModelId] = builtIn;
            }
        }
        catch
        {
            // 未知适配器时退回配置与自定义模型表。
        }

        if (_config.AdapterModels.TryGetValue(adapterName, out List<ConfiguredModelOption>? configured))
        {
            int order = 100;
            foreach (ConfiguredModelOption item in configured)
            {
                if (string.IsNullOrWhiteSpace(item.Id))
                {
                    continue;
                }

                string id = item.Id.Trim();
                byId[id] = new AdapterModelOption
                {
                    AdapterName = adapterName,
                    ModelId = id,
                    DisplayName = string.IsNullOrWhiteSpace(item.DisplayName) ? id : item.DisplayName.Trim(),
                    Description = item.Description?.Trim() ?? string.Empty,
                    Source = "config",
                    IsCustom = false,
                    SortOrder = order++
                };
            }
        }

        foreach (AdapterModelOption custom in _modelRepository.GetCustomModels(adapterName))
        {
            byId[custom.ModelId] = custom;
        }

        return byId.Values
            .OrderBy(m => m.SortOrder)
            .ThenBy(m => m.ModelId, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public IReadOnlyDictionary<string, IReadOnlyList<AdapterModelOption>> GetAllModelsByAdapter()
    {
        Dictionary<string, IReadOnlyList<AdapterModelOption>> result = new(StringComparer.OrdinalIgnoreCase);
        foreach (IHarnessAdapter adapter in _adapterRegistry.GetAll())
        {
            result[adapter.Name] = GetModelsForAdapter(adapter.Name);
        }
        return result;
    }

    public AdapterModelOption SaveCustomModel(string adapterName, string modelId, string? displayName, string? description)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            throw new ArgumentException("运行环境名称不能为空。", nameof(adapterName));
        }

        if (string.IsNullOrWhiteSpace(modelId))
        {
            throw new ArgumentException("模型 ID 不能为空。", nameof(modelId));
        }

        AdapterModelOption option = new()
        {
            AdapterName = adapterName.Trim(),
            ModelId = modelId.Trim(),
            DisplayName = string.IsNullOrWhiteSpace(displayName) ? modelId.Trim() : displayName.Trim(),
            Description = description?.Trim() ?? string.Empty,
            Source = "custom",
            IsCustom = true,
            SortOrder = 200
        };

        _modelRepository.UpsertCustomModel(option);
        _notifier.NotifyChanged($"model_saved:{option.AdapterName}:{option.ModelId}");
        return option;
    }

    public bool DeleteCustomModel(string adapterName, string modelId)
    {
        bool removed = _modelRepository.DeleteCustomModel(adapterName, modelId);
        if (removed)
        {
            _notifier.NotifyChanged($"model_deleted:{adapterName}:{modelId}");
        }
        return removed;
    }
}
