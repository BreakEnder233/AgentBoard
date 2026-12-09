namespace AgentBoard.Git.Models;

/// <summary>
/// 从仓库配置指定的 Affinity JSON 文件加载的通用映射节集合。
/// </summary>
public sealed class TestAffinityConfig
{
    public IReadOnlyDictionary<string, IReadOnlyDictionary<string, string[]>> AliasSections { get; init; } =
        new Dictionary<string, IReadOnlyDictionary<string, string[]>>(StringComparer.OrdinalIgnoreCase);

    public IReadOnlyDictionary<string, string[]> GetSection(string? sectionName)
    {
        if (string.IsNullOrWhiteSpace(sectionName))
        {
            return EmptySection;
        }

        return AliasSections.TryGetValue(sectionName.Trim(), out IReadOnlyDictionary<string, string[]>? section)
            ? section
            : EmptySection;
    }

    private static readonly IReadOnlyDictionary<string, string[]> EmptySection =
        new Dictionary<string, string[]>(StringComparer.OrdinalIgnoreCase);

    public static TestAffinityConfig Empty { get; } = new();
}
