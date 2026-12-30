using System.Text.Json;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// 传递给单仓 MCP 工具执行器的调用上下文（例如由会话或工作区反查得到的默认工单编号、调用通道与角色约束）。
/// </summary>
public readonly record struct McpToolCallContext(
    long? DefaultTaskId = null,
    ToolInvocationChannel Channel = ToolInvocationChannel.Mcp,
    string? Role = null,
    long? BoundTaskId = null,
    string? CallerSessionId = null,
    string? CallerAdapterName = null,
    string? CallerCwd = null,
    string? OrchestratorToken = null);

/// <summary>
/// 单仓 MCP 工具直连执行的强类型结果，避免 MultiRepoMcpDispatcher 与 BoardMcpToolDispatcher 之间重复 JSON 编解码。
/// </summary>
public sealed record McpToolExecutionResult(
    string TextContent,
    object? StructuredContent,
    bool IsError,
    string? ErrorCode = null,
    int? SuggestedHttpStatusCode = null)
{
    /// <summary>
    /// 转换为 MCP tools/call 标准协议响应对象，保持与既有 JSON-RPC 结构完全一致。
    /// </summary>
    public object ToProtocolResult()
    {
        if (StructuredContent is not null)
        {
            return new
            {
                content = new object[] { new { type = "text", text = TextContent } },
                structuredContent = StructuredContent,
                isError = IsError
            };
        }

        return new
        {
            content = new object[] { new { type = "text", text = TextContent } },
            isError = IsError
        };
    }
}

/// <summary>
/// 薄型单仓 MCP 工具直连执行器接口，供 MultiRepoMcpDispatcher 直接分发仓库级工具调用。
/// </summary>
public interface IRepoMcpToolExecutor
{
    Task<McpToolExecutionResult> ExecuteToolAsync(
        string toolName,
        JsonElement args,
        McpToolCallContext context,
        CancellationToken cancellationToken);
}
