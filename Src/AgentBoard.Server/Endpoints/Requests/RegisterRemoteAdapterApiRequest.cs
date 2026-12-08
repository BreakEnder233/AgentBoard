namespace AgentBoard.Server.Endpoints.Requests;

/// <summary>
/// 远程插件桥接适配器注册请求体。
/// </summary>
public sealed class RegisterRemoteAdapterApiRequest
{
    public string? DisplayName { get; init; }
    public string BaseUrl { get; init; } = string.Empty;
    public string? AuthToken { get; init; }
    public string? OpenHintTemplate { get; init; }
    public List<RegisterRemoteAdapterModelItem>? Models { get; init; }
}
