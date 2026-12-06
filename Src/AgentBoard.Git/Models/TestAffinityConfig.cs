namespace AgentBoard.Git.Models;

/// <summary>
/// 从 Tools/Testing/TestAffinity.json 加载的目录亲和与 Server.Hosting 子域映射配置。
/// </summary>
public sealed class TestAffinityConfig
{
    public IReadOnlyDictionary<string, string[]> CoreSubdirAliases { get; init; } =
        new Dictionary<string, string[]>(StringComparer.OrdinalIgnoreCase);

    public IReadOnlyDictionary<string, string[]> ServerHostingSubdirAliases { get; init; } =
        new Dictionary<string, string[]>(StringComparer.OrdinalIgnoreCase);

    public static TestAffinityConfig Empty { get; } = new();
}
