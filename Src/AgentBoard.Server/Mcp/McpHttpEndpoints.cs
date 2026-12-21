using System.Text;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Endpoints;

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

            string? sessionIdHeader = httpContext.Request.Headers[McpSessionStore.SESSION_HEADER_NAME].FirstOrDefault();
            McpRequestContext requestContext = ExtractRequestContext(httpContext.Request);
            McpJsonRpcHttpResult result = await dispatcher
                .HandleHttpJsonRpcAsync(body, sessionIdHeader, requestContext, cancellationToken)
                .ConfigureAwait(false);

            if (!string.IsNullOrWhiteSpace(result.SessionId))
            {
                httpContext.Response.Headers[McpSessionStore.SESSION_HEADER_NAME] = result.SessionId;
            }

            if (result.StatusCode == StatusCodes.Status202Accepted && result.ResponseJson is null)
            {
                return Results.StatusCode(StatusCodes.Status202Accepted);
            }

            return Results.Text(
                result.ResponseJson ?? "{}",
                "application/json",
                Encoding.UTF8,
                statusCode: result.StatusCode);
        });

        app.MapDelete(ServerConsts.ROUTE_MCP, (
            HttpContext httpContext,
            MultiRepoMcpDispatcher dispatcher) =>
        {
            string? sessionIdHeader = httpContext.Request.Headers[McpSessionStore.SESSION_HEADER_NAME].FirstOrDefault();
            if (string.IsNullOrWhiteSpace(sessionIdHeader))
            {
                return Results.BadRequest(new { error = $"缺少 {McpSessionStore.SESSION_HEADER_NAME} 请求头。" });
            }

            if (!dispatcher.CloseSession(sessionIdHeader))
            {
                return Results.Json(
                    new
                    {
                        code = McpSessionStore.SESSION_EXPIRED_CODE,
                        error = "[SESSION_EXPIRED] MCP 会话不存在或已过期。"
                    },
                    statusCode: StatusCodes.Status404NotFound);
            }

            return Results.NoContent();
        });
    }

    public static McpRequestContext ExtractRequestContext(HttpRequest request)
    {
        return BoardRequestContextResolver.ExtractRequestContext(request);
    }
}
