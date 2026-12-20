namespace AgentBoard.Server.Endpoints.Requests;

/// <summary>
/// 全局/单仓一键休眠与恢复 HTTP 控制请求体。
/// </summary>
public sealed class HibernateActionApiRequest
{
    public string? Scope { get; set; }
    public string? RepoId { get; set; }
    public string? Reason { get; set; }
    public string? TriggeredBy { get; set; }
    public int? DrainMergeTimeoutSeconds { get; set; }
}
