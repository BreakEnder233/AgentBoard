namespace AgentBoard.Server.Endpoints.Requests;

/// <summary>
/// 载入推荐性能计划模板的请求体。
/// </summary>
public sealed class ApplyPerformanceTemplateApiRequest
{
    public bool ReplaceExisting { get; set; }
}
