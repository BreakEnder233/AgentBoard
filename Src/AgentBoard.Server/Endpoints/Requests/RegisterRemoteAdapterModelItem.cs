namespace AgentBoard.Server.Endpoints.Requests;

/// <summary>
/// 远程插件注册时上报的单个可用模型描述。
/// </summary>
public sealed class RegisterRemoteAdapterModelItem
{
    public string? ModelId { get; init; }
    public string? Id { get; init; }
    public string? DisplayName { get; init; }
    public string? Description { get; init; }
    public string? Tier { get; init; }
    public string? ModelTier { get; init; }
    public int SortOrder { get; init; }
}
