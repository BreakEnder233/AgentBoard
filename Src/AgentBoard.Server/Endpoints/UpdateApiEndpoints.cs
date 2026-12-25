using System.Net;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 自动更新状态查询、检查、应用、取消、结果清理以及受停机令牌保护的优雅停机 HTTP 端点。
/// </summary>
public static class UpdateApiEndpoints
{
    private static readonly JsonSerializerOptions RequestJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    public static void MapUpdateApi(this WebApplication app)
    {
        app.MapGet("/api/update/status", (UpdateService updateService) =>
            Results.Ok(updateService.GetStatus()));

        app.MapPost("/api/update/check", async (
            HttpContext httpContext,
            UpdateService updateService,
            CancellationToken cancellationToken) =>
        {
            if (!IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            return await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                UpdateStatusPayload status = await updateService
                    .CheckForUpdatesAsync(cancellationToken)
                    .ConfigureAwait(false);
                return Results.Ok(status);
            }).ConfigureAwait(false);
        });

        app.MapPost("/api/update/apply", async (
            HttpContext httpContext,
            UpdateService updateService,
            CancellationToken cancellationToken) =>
        {
            if (!IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            return await BoardApiEndpoints.ExecuteSafeAsync(async () =>
            {
                ApplyUpdateApiRequest request = await ReadOptionalApplyRequestAsync(httpContext, cancellationToken)
                    .ConfigureAwait(false);
                UpdateStatusPayload status = updateService.StartApplyUpdate(request.ForceDuringMerge);
                return Results.Ok(status);
            }).ConfigureAwait(false);
        });

        app.MapPost("/api/update/cancel", (
            HttpContext httpContext,
            UpdateService updateService) =>
        {
            if (!IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            return BoardApiEndpoints.ExecuteSafe(() =>
                Results.Ok(updateService.CancelUpdate()));
        });

        app.MapPost("/api/update/dismiss-result", (
            HttpContext httpContext,
            UpdateService updateService) =>
        {
            if (!IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            return BoardApiEndpoints.ExecuteSafe(() =>
                Results.Ok(updateService.DismissLastResult()));
        });

        app.MapPost("/api/system/shutdown", (
            HttpContext httpContext,
            UserBoardConfigStore userConfigStore,
            IHostApplicationLifetime lifetime,
            ILoggerFactory loggerFactory) =>
        {
            if (!IsLoopbackRequest(httpContext))
            {
                return BuildForbiddenLoopbackResult();
            }

            string? token = httpContext.Request.Headers[UpdateService.SHUTDOWN_TOKEN_HEADER].FirstOrDefault();
            if (!UpdateLockHelper.ValidateShutdownToken(userConfigStore.UserHomeDirectory, token))
            {
                return Results.Json(
                    new { error = "无效或已过期的更新停机令牌。" },
                    statusCode: StatusCodes.Status403Forbidden);
            }

            ILogger logger = loggerFactory.CreateLogger("AgentBoard.Server.Endpoints.UpdateApiEndpoints");
            _ = Task.Run(async () =>
            {
                try
                {
                    await Task.Delay(150).ConfigureAwait(false);
                    lifetime.StopApplication();
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "触发更新延迟优雅停机（/api/system/shutdown）时发生异常。");
                }
            }, CancellationToken.None);

            return Results.Accepted(value: new { accepted = true });
        });
    }

    internal static bool IsLoopbackRequest(HttpContext httpContext)
    {
        IPAddress? remoteIp = httpContext.Connection.RemoteIpAddress;
        return remoteIp is null || IPAddress.IsLoopback(remoteIp);
    }

    private static IResult BuildForbiddenLoopbackResult()
    {
        return Results.Json(
            new { error = "仅允许本机回环地址调用更新控制接口。" },
            statusCode: StatusCodes.Status403Forbidden);
    }

    private static async Task<ApplyUpdateApiRequest> ReadOptionalApplyRequestAsync(
        HttpContext httpContext,
        CancellationToken cancellationToken)
    {
        if (httpContext.Request.ContentLength is 0)
        {
            return new ApplyUpdateApiRequest();
        }

        using StreamReader reader = new(httpContext.Request.Body);
        string raw = await reader.ReadToEndAsync(cancellationToken).ConfigureAwait(false);
        if (string.IsNullOrWhiteSpace(raw))
        {
            return new ApplyUpdateApiRequest();
        }

        return JsonSerializer.Deserialize<ApplyUpdateApiRequest>(raw, RequestJsonOptions)
            ?? new ApplyUpdateApiRequest();
    }
}
