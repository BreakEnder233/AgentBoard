using System.Globalization;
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
        string? repoId = FirstNonEmpty(
            request.Query["repoId"].FirstOrDefault(),
            request.Query["repo"].FirstOrDefault(),
            request.Headers[McpSessionStore.REPO_HEADER_NAME].FirstOrDefault());

        string? adapterSessionId = FirstNonEmpty(
            request.Query["sessionId"].FirstOrDefault(),
            request.Headers[McpSessionStore.ADAPTER_SESSION_HEADER_NAME].FirstOrDefault());

        string? clientCwd = FirstNonEmpty(
            request.Query["cwd"].FirstOrDefault(),
            request.Headers[McpSessionStore.CWD_HEADER_NAME].FirstOrDefault());

        string? toolProfile = FirstNonEmpty(
            request.Query["profile"].FirstOrDefault(),
            request.Headers[McpSessionStore.TOOL_PROFILE_HEADER_NAME].FirstOrDefault());

        long? taskId = TryParsePositiveLong(request.Query["taskId"].FirstOrDefault())
            ?? TryParsePositiveLong(request.Headers[McpSessionStore.TASK_HEADER_NAME].FirstOrDefault());

        return new McpRequestContext(repoId, adapterSessionId, clientCwd, toolProfile, taskId);
    }

    private static long? TryParsePositiveLong(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        return long.TryParse(raw.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsed) && parsed > 0
            ? parsed
            : null;
    }

    private static string? FirstNonEmpty(params string?[] candidates)
    {
        foreach (string? value in candidates)
        {
            if (!string.IsNullOrWhiteSpace(value))
            {
                return value.Trim();
            }
        }

        return null;
    }
}
