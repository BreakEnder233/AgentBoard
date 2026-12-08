using System.Collections.Concurrent;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Constants;

namespace AgentBoard.Adapters.Abstractions;

public sealed class HarnessAdapterRegistry
{
    private static readonly Regex AdapterNameRegex = new(
        AdapterConsts.REMOTE_BRIDGE_ADAPTER_NAME_PATTERN,
        RegexOptions.Compiled | RegexOptions.CultureInvariant);

    private readonly HashSet<string> _builtInAdapterNames = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<string, IHarnessAdapter> _adapters = new(StringComparer.OrdinalIgnoreCase);

    public HarnessAdapterRegistry(IEnumerable<IHarnessAdapter> adapters)
    {
        foreach (IHarnessAdapter adapter in adapters)
        {
            _adapters[adapter.Name] = adapter;
            _builtInAdapterNames.Add(adapter.Name);
        }
    }

    public bool IsBuiltIn(string adapterName)
    {
        return !string.IsNullOrWhiteSpace(adapterName) && _builtInAdapterNames.Contains(adapterName.Trim());
    }

    public bool TryResolve(string adapterName, out IHarnessAdapter? adapter)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            adapter = null;
            return false;
        }

        return _adapters.TryGetValue(adapterName.Trim(), out adapter);
    }

    public IHarnessAdapter Resolve(string adapterName)
    {
        if (TryResolve(adapterName, out IHarnessAdapter? adapter) && adapter is not null)
        {
            return adapter;
        }

        throw new KeyNotFoundException($"未注册名为 \"{adapterName}\" 的运行环境适配器。可用适配器：{string.Join(", ", _adapters.Keys.OrderBy(static k => k, StringComparer.OrdinalIgnoreCase))}");
    }

    public void RegisterOrUpdateDynamic(IHarnessAdapter adapter)
    {
        ArgumentNullException.ThrowIfNull(adapter);
        string normalizedName = ValidateDynamicAdapterName(adapter.Name);
        if (_builtInAdapterNames.Contains(normalizedName))
        {
            throw new InvalidOperationException($"适配器名称 \"{normalizedName}\" 为内置保留名称，禁止通过动态注册覆盖。");
        }

        _adapters[normalizedName] = adapter;
    }

    public bool RemoveDynamic(string adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return false;
        }

        string normalizedName = adapterName.Trim();
        if (_builtInAdapterNames.Contains(normalizedName))
        {
            throw new InvalidOperationException($"适配器 \"{normalizedName}\" 为内置适配器，禁止移除。");
        }

        return _adapters.TryRemove(normalizedName, out _);
    }

    public static string ValidateDynamicAdapterName(string? adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            throw new ArgumentException("适配器名称不能为空。", nameof(adapterName));
        }

        string trimmed = adapterName.Trim();
        if (!AdapterNameRegex.IsMatch(trimmed))
        {
            throw new ArgumentException(
                $"适配器名称 \"{trimmed}\" 不合法：仅允许小写字母、数字、连字符和下划线，长度 2-48 且须以小写字母或数字开头。",
                nameof(adapterName));
        }

        return trimmed;
    }

    public IReadOnlyList<IHarnessAdapter> GetAll()
    {
        return _adapters.Values.OrderBy(item => item.Name, StringComparer.OrdinalIgnoreCase).ToList();
    }
}
