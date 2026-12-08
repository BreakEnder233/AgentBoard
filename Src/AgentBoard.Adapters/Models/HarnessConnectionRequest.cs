namespace AgentBoard.Adapters.Models;

/// <summary>
/// 统一的适配器连接配置请求模型。
/// </summary>
public sealed class HarnessConnectionRequest
{
    public string Address { get; init; } = string.Empty;
    public string Token { get; init; } = string.Empty;
    public string? ProjectId { get; init; }
    public string? EnvironmentId { get; init; }
    public IReadOnlyDictionary<string, string>? Extra { get; init; }
}
