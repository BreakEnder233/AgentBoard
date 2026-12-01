using AgentBoard.Adapters.Abstractions;

namespace AgentBoard.Adapters.Abstractions;

public sealed class HarnessAdapterRegistry
{
    private readonly Dictionary<string, IHarnessAdapter> _adapters = new(StringComparer.OrdinalIgnoreCase);

    public HarnessAdapterRegistry(IEnumerable<IHarnessAdapter> adapters)
    {
        foreach (IHarnessAdapter adapter in adapters)
        {
            _adapters[adapter.Name] = adapter;
        }
    }

    public IHarnessAdapter Resolve(string adapterName)
    {
        if (_adapters.TryGetValue(adapterName, out IHarnessAdapter? adapter))
        {
            return adapter;
        }

        throw new KeyNotFoundException($"未注册名为 \"{adapterName}\" 的运行环境适配器。可用适配器：{string.Join(", ", _adapters.Keys)}");
    }

    public IReadOnlyList<IHarnessAdapter> GetAll()
    {
        return _adapters.Values.OrderBy(item => item.Name, StringComparer.OrdinalIgnoreCase).ToList();
    }
}
