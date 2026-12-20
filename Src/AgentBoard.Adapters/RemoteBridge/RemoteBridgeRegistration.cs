using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.RemoteBridge;

/// <summary>
/// 远程插件桥接适配器的持久化注册记录。
/// </summary>
public sealed class RemoteBridgeRegistration
{
    public string AdapterName { get; init; } = string.Empty;
    public string DisplayName { get; init; } = string.Empty;
    public string BaseUrl { get; init; } = string.Empty;
    public string? AuthToken { get; init; }
    public string? OpenHintTemplate { get; init; }
    public List<AdapterModelOption> Models { get; init; } = [];
    public Dictionary<string, string>? TierModels { get; init; }
    public string? PluginVersion { get; init; }
    public string? PluginCodeHash { get; init; }
    public string? PluginLoadedAt { get; init; }
    public string? PluginBuildTime { get; init; }
    public DateTimeOffset RegisteredAtUtc { get; init; } = DateTimeOffset.UtcNow;
    public DateTimeOffset LastSeenAtUtc { get; init; } = DateTimeOffset.UtcNow;
}
