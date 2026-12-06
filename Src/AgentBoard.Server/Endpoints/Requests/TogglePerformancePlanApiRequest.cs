namespace AgentBoard.Server.Endpoints.Requests;

/// <summary>
/// 开关性能计划总开关或单条规则的请求体。
/// </summary>
public sealed class TogglePerformancePlanApiRequest
{
    public bool Enabled { get; set; }
}
