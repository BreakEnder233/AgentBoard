using System.Text;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Mcp;

public static class McpHttpEndpoints
{
    public static void MapMcpEndpoints(this WebApplication app)
    {
        app.MapPost(ServerConsts.ROUTE_MCP, async (
            HttpContext httpContext,
            MultiRepoMcpDispatcher dispatcher,
            CancellationToken cancellationToken) =>
        {
            using StreamReader reader = new(httpContext.Request.Body, Encoding.UTF8);
            string body = await reader.ReadToEndAsync(cancellationToken).ConfigureAwait(false);
            if (string.IsNullOrWhiteSpace(body))
            {
                return Results.BadRequest(new { error = "MCP 请求体不能为空。" });
            }

            string? responseJson = await dispatcher.HandleJsonRpcAsync(body, cancellationToken).ConfigureAwait(false);
            if (responseJson is null)
            {
                return Results.StatusCode(StatusCodes.Status202Accepted);
            }

            return Results.Text(responseJson, "application/json", Encoding.UTF8);
        });
    }
}
