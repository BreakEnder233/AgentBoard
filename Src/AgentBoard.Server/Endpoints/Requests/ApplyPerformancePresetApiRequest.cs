namespace AgentBoard.Server.Endpoints.Requests;

/// <summary>
/// 手动应用性能预设的请求体。
/// </summary>
public sealed class ApplyPerformancePresetApiRequest
{
    public bool Notify { get; set; }
}
