using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 系统状态查询与服务控制端点（重启 / 优雅关闭 AgentBoard）。
/// 仅允许本机回环地址调用控制端点。
/// </summary>
public static class SystemApiEndpoints
{
    public static void MapSystemApi(this WebApplication app)
    {
        app.MapGet("/api/system/status", (ServerLifecycleService lifecycleService) =>
            Results.Ok(lifecycleService.GetStatus()));

        app.MapPost("/api/system/restart", (
            HttpContext httpContext,
            ServerLifecycleService lifecycleService) =>
        {
            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            try
            {
                SystemControlResult result = lifecycleService.RequestRestart();
                return Results.Accepted(value: result);
            }
            catch (InvalidOperationException ex)
            {
                return Results.Conflict(new { error = ex.Message });
            }
        });

        app.MapPost("/api/system/stop", (
            HttpContext httpContext,
            ServerLifecycleService lifecycleService) =>
        {
            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            try
            {
                SystemControlResult result = lifecycleService.RequestShutdown();
                return Results.Accepted(value: result);
            }
            catch (InvalidOperationException ex)
            {
                return Results.Conflict(new { error = ex.Message });
            }
        });
    }

    private static IResult BuildForbiddenLoopbackResult()
    {
        return Results.Json(
            new { error = "仅允许本机回环地址调用系统控制接口。" },
            statusCode: StatusCodes.Status403Forbidden);
    }
}
