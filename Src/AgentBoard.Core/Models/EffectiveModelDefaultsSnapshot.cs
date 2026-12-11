namespace AgentBoard.Core.Models;

/// <summary>
/// 记录某个仓库在配置变更前/后的有效默认执行环境与模型以及三级档位解析结果，
/// 用于在默认配置变更时自动同步仍使用默认项的未开始工单。
/// </summary>
public sealed class EffectiveModelDefaultsSnapshot
{
    public string DefaultAdapter { get; init; } = string.Empty;
    public string DefaultModel { get; init; } = string.Empty;
    public Dictionary<string, (string AdapterName, string Model)> TierResolutions { get; init; } =
        new(StringComparer.OrdinalIgnoreCase);
}
