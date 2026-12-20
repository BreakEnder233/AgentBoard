using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 系统状态查询与服务控制端点（重启 / 优雅关闭 / 全局休眠与恢复 AgentBoard）。
/// 仅允许本机回环地址调用控制端点。
/// </summary>
public static class SystemApiEndpoints
{
    public static void MapSystemApi(this WebApplication app)
    {
        app.MapGet("/api/system/status", (ServerLifecycleService lifecycleService) =>
            Results.Ok(lifecycleService.GetStatus()));

        app.MapGet("/api/system/hibernate-status", (HttpContext httpContext) =>
        {
            ISessionHibernateCoordinator? hibernateCoordinator = httpContext.RequestServices
                .GetService<ISessionHibernateCoordinator>();
            if (hibernateCoordinator is null)
            {
                return Results.Json(
                    new { error = "全局休眠编排器未初始化。" },
                    statusCode: StatusCodes.Status503ServiceUnavailable);
            }

            string scope = httpContext.Request.Query["scope"].FirstOrDefault() ?? "all";
            string? repoId = httpContext.Request.Query["repoId"].FirstOrDefault()
                ?? (string.Equals(scope.Trim(), "current", StringComparison.OrdinalIgnoreCase)
                    ? RepoRequestResolver.ExtractRepoSelector(httpContext)
                    : null);
            return Results.Ok(hibernateCoordinator.GetStatusSnapshot(scope, repoId));
        });

        app.MapPost("/api/system/hibernate", async (
            HttpContext httpContext,
            HibernateActionApiRequest? request,
            CancellationToken cancellationToken) =>
        {
            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            ISessionHibernateCoordinator? hibernateCoordinator = httpContext.RequestServices
                .GetService<ISessionHibernateCoordinator>();
            if (hibernateCoordinator is null)
            {
                return Results.Json(
                    new { error = "全局休眠编排器未初始化。" },
                    statusCode: StatusCodes.Status503ServiceUnavailable);
            }

            return await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string scope = string.IsNullOrWhiteSpace(request?.Scope) ? "all" : request!.Scope!.Trim();
                string? repoId = !string.IsNullOrWhiteSpace(request?.RepoId)
                    ? request!.RepoId
                    : (string.Equals(scope, "current", StringComparison.OrdinalIgnoreCase)
                        ? RepoRequestResolver.ExtractRepoSelector(httpContext)
                        : null);

                HibernateOperationReport report = await hibernateCoordinator
                    .SuspendAsync(
                        scope: scope,
                        repoId: repoId,
                        reason: request?.Reason,
                        triggeredBy: string.IsNullOrWhiteSpace(request?.TriggeredBy) ? "http_api" : request!.TriggeredBy,
                        drainMergeTimeoutSeconds: request?.DrainMergeTimeoutSeconds ?? 15,
                        cancellationToken: cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(report);
            }).ConfigureAwait(false);
        });

        app.MapPost("/api/system/resume", async (
            HttpContext httpContext,
            HibernateActionApiRequest? request,
            CancellationToken cancellationToken) =>
        {
            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            ISessionHibernateCoordinator? hibernateCoordinator = httpContext.RequestServices
                .GetService<ISessionHibernateCoordinator>();
            if (hibernateCoordinator is null)
            {
                return Results.Json(
                    new { error = "全局休眠编排器未初始化。" },
                    statusCode: StatusCodes.Status503ServiceUnavailable);
            }

            return await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                string scope = string.IsNullOrWhiteSpace(request?.Scope) ? "all" : request!.Scope!.Trim();
                string? repoId = !string.IsNullOrWhiteSpace(request?.RepoId)
                    ? request!.RepoId
                    : (string.Equals(scope, "current", StringComparison.OrdinalIgnoreCase)
                        ? RepoRequestResolver.ExtractRepoSelector(httpContext)
                        : null);

                ResumeOperationReport report = await hibernateCoordinator
                    .ResumeAsync(
                        scope: scope,
                        repoId: repoId,
                        reason: request?.Reason,
                        triggeredBy: string.IsNullOrWhiteSpace(request?.TriggeredBy) ? "http_api" : request!.TriggeredBy,
                        cancellationToken: cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(report);
            }).ConfigureAwait(false);
        });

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
