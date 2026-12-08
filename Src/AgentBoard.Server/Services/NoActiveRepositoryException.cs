namespace AgentBoard.Server.Services;

/// <summary>
/// 当服务端处于无仓库模式或请求的仓库不存在/不可用时抛出，由 HTTP/MCP 层转换为友好错误提示。
/// </summary>
public sealed class NoActiveRepositoryException : InvalidOperationException
{
    public NoActiveRepositoryException(string message)
        : base(message)
    {
    }
}
