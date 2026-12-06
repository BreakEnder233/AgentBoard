namespace AgentBoard.Server.Endpoints.Requests;

/// <summary>
/// 强制快进本地主干分支的请求参数。
/// </summary>
public sealed class FastForwardMainApiRequest
{
    public bool CleanUntracked { get; set; }
}
