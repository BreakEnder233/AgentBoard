namespace AgentBoard.Server.Endpoints.Requests;

/// <summary>
/// 通用适配器手动连接配置请求体（同时兼容通用 address/token 与 Antigravity 历史字段 lsAddress/csrfToken）。
/// </summary>
public sealed class ConnectAdapterApiRequest
{
    public string? Address { get; init; }
    public string? Token { get; init; }
    public string? LsAddress { get; init; }
    public string? CsrfToken { get; init; }
    public string? ProjectId { get; init; }
    public string? EnvironmentId { get; init; }
    public Dictionary<string, string>? Extra { get; init; }
}
