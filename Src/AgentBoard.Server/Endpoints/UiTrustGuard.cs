using System.Net;
using System.Security.Cryptography;
using System.Text;
using AgentBoard.Protocol;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// 本机 Web UI 信任守卫：
/// 1. 服务端启动时在内存生成进程级 256-bit 随机密钥，派生配对的 <c>ab_ui_session</c>（<c>HttpOnly; SameSite=Strict</c>）与 <c>X-AgentBoard-Ui-Token</c>；
/// 2. 浏览器同源加载看板首页（<c>GET /</c> 或 <c>/index.html</c>）时签发 <c>HttpOnly; SameSite=Strict</c> Cookie，并在同源拉取 <c>/api/board</c> / <c>/api/ui/session</c> 时下发配对 UI Token；
/// 3. 对 4 个高危裸 HTTP 端点强制 Loopback +（有效 UI 信任通道 OR 有效协调者能力令牌），无凭证裸 <c>curl</c> 一律 <c>403 UI_OR_ORCHESTRATOR_AUTH_REQUIRED</c>。
/// </summary>
public sealed class UiTrustGuard
{
    private readonly byte[] _secretKey;
    private readonly byte[] _sessionCookieBytes;
    private readonly byte[] _uiTokenBytes;

    public UiTrustGuard()
    {
        _secretKey = RandomNumberGenerator.GetBytes(32);
        byte[] cookieRandom = RandomNumberGenerator.GetBytes(32);
        SessionCookieValue = ToBase64Url(cookieRandom);
        _sessionCookieBytes = Encoding.UTF8.GetBytes(SessionCookieValue);

        byte[] tokenMac = HMACSHA256.HashData(
            _secretKey,
            Encoding.UTF8.GetBytes($"agentboard-ui-token:{SessionCookieValue}"));
        UiToken = ToBase64Url(tokenMac);
        _uiTokenBytes = Encoding.UTF8.GetBytes(UiToken);
    }

    public string SessionCookieValue { get; }

    public string UiToken { get; }

    public bool HasValidSessionCookie(HttpContext httpContext)
    {
        ArgumentNullException.ThrowIfNull(httpContext);
        if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
        {
            return false;
        }

        if (!PassesSameOriginHeaderChecks(httpContext))
        {
            return false;
        }

        if (!httpContext.Request.Cookies.TryGetValue(ProtocolConsts.UI_SESSION_COOKIE_NAME, out string? cookieVal)
            || string.IsNullOrWhiteSpace(cookieVal))
        {
            return false;
        }

        return FixedTimeEqualsUtf8(cookieVal.Trim(), _sessionCookieBytes);
    }

    public bool IsTrustedUiRequest(HttpContext httpContext)
    {
        if (!HasValidSessionCookie(httpContext))
        {
            return false;
        }

        string? headerToken = httpContext.Request.Headers[ProtocolConsts.HEADER_UI_TOKEN].FirstOrDefault();
        if (string.IsNullOrWhiteSpace(headerToken))
        {
            return false;
        }

        return FixedTimeEqualsUtf8(headerToken.Trim(), _uiTokenBytes);
    }

    public void IssueUiSessionCookie(HttpContext httpContext)
    {
        ArgumentNullException.ThrowIfNull(httpContext);
        httpContext.Response.Cookies.Append(
            ProtocolConsts.UI_SESSION_COOKIE_NAME,
            SessionCookieValue,
            new CookieOptions
            {
                HttpOnly = true,
                SameSite = SameSiteMode.Strict,
                Path = "/",
                IsEssential = true
            });
        httpContext.Response.Headers[ProtocolConsts.HEADER_UI_TOKEN] = UiToken;
    }

    public void AttachUiTokenHeaderIfAuthenticated(HttpContext httpContext)
    {
        ArgumentNullException.ThrowIfNull(httpContext);
        if (HasValidSessionCookie(httpContext))
        {
            httpContext.Response.Headers[ProtocolConsts.HEADER_UI_TOKEN] = UiToken;
        }
    }

    public void AttachTrustedUiCredentials(HttpRequestMessage request, string? origin = null)
    {
        ArgumentNullException.ThrowIfNull(request);
        request.Headers.TryAddWithoutValidation("Cookie", $"{ProtocolConsts.UI_SESSION_COOKIE_NAME}={SessionCookieValue}");
        request.Headers.TryAddWithoutValidation(ProtocolConsts.HEADER_UI_TOKEN, UiToken);
        request.Headers.TryAddWithoutValidation("Sec-Fetch-Site", "same-origin");
        if (!string.IsNullOrWhiteSpace(origin))
        {
            request.Headers.TryAddWithoutValidation("Origin", origin.Trim());
        }
    }

    /// <summary>
    /// 统一解析 4 个高危 HTTP 端点的调用方身份：
    /// 1) 强制 Loopback；
    /// 2) 路径 B：本机受信任 Web UI（同源校验 + HttpOnly ab_ui_session Cookie + X-AgentBoard-Ui-Token）→ IsTrustedUiChannel = true；
    /// 3) 路径 A：携带协调者凭据（X-AgentBoard-Session 或 X-AgentBoard-Orchestrator-Token）→ 交由 OrchestratorAccessGuard 二次强验；
    /// 4) 两者皆无（裸 curl 直连）→ 返回 403 UI_OR_ORCHESTRATOR_AUTH_REQUIRED。
    /// </summary>
    public static bool TryResolveHighRiskHttpCaller(
        HttpContext httpContext,
        out OrchestratorCallerIdentity? caller,
        out IResult? forbiddenResult)
    {
        ArgumentNullException.ThrowIfNull(httpContext);
        caller = null;
        forbiddenResult = null;

        if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
        {
            forbiddenResult = BuildAuthRequiredForbiddenResult(
                "仅允许本机回环地址调用高危工作流/治理控制端点。");
            return false;
        }

        UiTrustGuard? guard = httpContext.RequestServices.GetService<UiTrustGuard>();
        if (guard is not null && guard.IsTrustedUiRequest(httpContext))
        {
            caller = new OrchestratorCallerIdentity(
                CallerSessionId: "ui",
                IsTrustedUiChannel: true);
            return true;
        }

        string? sessionId = FirstNonEmpty(
            httpContext.Request.Headers[ProtocolConsts.HEADER_SESSION].FirstOrDefault(),
            httpContext.Request.Query[ProtocolConsts.QUERY_SESSION_ID].FirstOrDefault());
        string? orchestratorToken = FirstNonEmpty(
            httpContext.Request.Headers[ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN].FirstOrDefault());

        if (string.IsNullOrWhiteSpace(sessionId) && string.IsNullOrWhiteSpace(orchestratorToken))
        {
            forbiddenResult = BuildAuthRequiredForbiddenResult(
                "该高危控制端点仅允许本机受信任 Web UI（Cookie + UI Token）或持有有效能力令牌的协调者调用，已拒绝无凭证裸 HTTP 访问。");
            return false;
        }

        caller = BuildNonUiCallerIdentity(httpContext.Request, sessionId, orchestratorToken);
        return true;
    }

    public static OrchestratorCallerIdentity? ExtractOptionalCallerIdentity(HttpContext httpContext)
    {
        ArgumentNullException.ThrowIfNull(httpContext);
        UiTrustGuard? guard = httpContext.RequestServices.GetService<UiTrustGuard>();
        if (guard is not null && guard.IsTrustedUiRequest(httpContext))
        {
            return new OrchestratorCallerIdentity(
                CallerSessionId: "ui",
                IsTrustedUiChannel: true);
        }

        string? sessionId = FirstNonEmpty(
            httpContext.Request.Headers[ProtocolConsts.HEADER_SESSION].FirstOrDefault(),
            httpContext.Request.Query[ProtocolConsts.QUERY_SESSION_ID].FirstOrDefault());
        string? orchestratorToken = FirstNonEmpty(
            httpContext.Request.Headers[ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN].FirstOrDefault());
        string? role = FirstNonEmpty(
            httpContext.Request.Headers[ProtocolConsts.HEADER_ROLE].FirstOrDefault(),
            httpContext.Request.Query[ProtocolConsts.QUERY_ROLE].FirstOrDefault(),
            httpContext.Request.Headers[ProtocolConsts.HEADER_TOOL_PROFILE].FirstOrDefault(),
            httpContext.Request.Query[ProtocolConsts.QUERY_PROFILE].FirstOrDefault());
        string? cwd = FirstNonEmpty(
            httpContext.Request.Headers[ProtocolConsts.HEADER_CWD].FirstOrDefault(),
            httpContext.Request.Query[ProtocolConsts.QUERY_CWD].FirstOrDefault());
        string? adapterName = FirstNonEmpty(
            httpContext.Request.Headers[ProtocolConsts.HEADER_ADAPTER].FirstOrDefault(),
            httpContext.Request.Query[ProtocolConsts.QUERY_ADAPTER].FirstOrDefault());

        if (string.IsNullOrWhiteSpace(sessionId)
            && string.IsNullOrWhiteSpace(orchestratorToken)
            && string.IsNullOrWhiteSpace(role)
            && string.IsNullOrWhiteSpace(cwd)
            && string.IsNullOrWhiteSpace(adapterName))
        {
            return null;
        }

        return new OrchestratorCallerIdentity(
            CallerSessionId: sessionId,
            CallerRole: role,
            CallerCwd: cwd,
            OrchestratorToken: orchestratorToken,
            IsTrustedUiChannel: false,
            CallerAdapterName: adapterName);
    }

    internal static bool IsTrustedDocumentNavigation(HttpContext httpContext)
    {
        string? fetchSite = httpContext.Request.Headers["Sec-Fetch-Site"].FirstOrDefault()?.Trim();
        if (!string.IsNullOrWhiteSpace(fetchSite)
            && !string.Equals(fetchSite, "none", StringComparison.OrdinalIgnoreCase)
            && !string.Equals(fetchSite, "same-origin", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string? fetchDest = httpContext.Request.Headers["Sec-Fetch-Dest"].FirstOrDefault()?.Trim();
        if (!string.IsNullOrWhiteSpace(fetchDest)
            && !string.Equals(fetchDest, "document", StringComparison.OrdinalIgnoreCase)
            && !string.Equals(fetchDest, "iframe", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        return true;
    }

    private static bool PassesSameOriginHeaderChecks(HttpContext httpContext)
    {
        string? fetchSite = httpContext.Request.Headers["Sec-Fetch-Site"].FirstOrDefault()?.Trim();
        if (!string.IsNullOrWhiteSpace(fetchSite)
            && !string.Equals(fetchSite, "same-origin", StringComparison.OrdinalIgnoreCase)
            && !string.Equals(fetchSite, "none", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        string? origin = httpContext.Request.Headers.Origin.FirstOrDefault()?.Trim();
        if (!string.IsNullOrWhiteSpace(origin))
        {
            if (!Uri.TryCreate(origin, UriKind.Absolute, out Uri? originUri))
            {
                return false;
            }

            if (!IsLoopbackHost(originUri.Host))
            {
                return false;
            }

            HostString reqHost = httpContext.Request.Host;
            if (reqHost.HasValue)
            {
                if (!string.Equals(originUri.Host, reqHost.Host, StringComparison.OrdinalIgnoreCase))
                {
                    // 允许 127.0.0.1 与 localhost 间均为本机回环时校验端口一致
                    if (!IsLoopbackHost(reqHost.Host))
                    {
                        return false;
                    }
                }

                if (reqHost.Port.HasValue && originUri.Port != reqHost.Port.Value)
                {
                    return false;
                }
            }
        }

        return true;
    }

    private static bool IsLoopbackHost(string? host)
    {
        if (string.IsNullOrWhiteSpace(host))
        {
            return false;
        }

        if (string.Equals(host, "localhost", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        return IPAddress.TryParse(host, out IPAddress? ip) && IPAddress.IsLoopback(ip);
    }

    private static OrchestratorCallerIdentity BuildNonUiCallerIdentity(
        HttpRequest request,
        string? sessionId,
        string? orchestratorToken)
    {
        string? role = FirstNonEmpty(
            request.Headers[ProtocolConsts.HEADER_ROLE].FirstOrDefault(),
            request.Query[ProtocolConsts.QUERY_ROLE].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_TOOL_PROFILE].FirstOrDefault(),
            request.Query[ProtocolConsts.QUERY_PROFILE].FirstOrDefault());
        string? cwd = FirstNonEmpty(
            request.Headers[ProtocolConsts.HEADER_CWD].FirstOrDefault(),
            request.Query[ProtocolConsts.QUERY_CWD].FirstOrDefault());
        string? adapterName = FirstNonEmpty(
            request.Headers[ProtocolConsts.HEADER_ADAPTER].FirstOrDefault(),
            request.Query[ProtocolConsts.QUERY_ADAPTER].FirstOrDefault());

        return new OrchestratorCallerIdentity(
            CallerSessionId: sessionId,
            CallerRole: role,
            CallerCwd: cwd,
            OrchestratorToken: orchestratorToken,
            IsTrustedUiChannel: false,
            CallerAdapterName: adapterName);
    }

    internal static IResult BuildAuthRequiredForbiddenResult(string detail)
    {
        string message = $"[{CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED}] {detail}";
        return Results.Json(
            new
            {
                code = CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED,
                error = message
            },
            statusCode: StatusCodes.Status403Forbidden);
    }

    private static bool FixedTimeEqualsUtf8(string candidate, byte[] expectedUtf8)
    {
        byte[] actual = Encoding.UTF8.GetBytes(candidate);
        return actual.Length == expectedUtf8.Length
            && CryptographicOperations.FixedTimeEquals(actual, expectedUtf8);
    }

    private static string ToBase64Url(byte[] bytes)
    {
        return Convert.ToBase64String(bytes)
            .TrimEnd('=')
            .Replace('+', '-')
            .Replace('/', '_');
    }

    private static string? FirstNonEmpty(params string?[] candidates)
    {
        foreach (string? item in candidates)
        {
            if (!string.IsNullOrWhiteSpace(item))
            {
                return item.Trim();
            }
        }

        return null;
    }
}

public static class UiTrustMiddlewareExtensions
{
    /// <summary>
    /// 注册本机 UI 信任会话引导中间件。
    /// </summary>
    public static void UseUiTrustBootstrap(this WebApplication app)
    {
        app.Use(async (httpContext, next) =>
        {
            UiTrustGuard? guard = httpContext.RequestServices.GetService<UiTrustGuard>();
            if (guard is not null && HttpMethods.IsGet(httpContext.Request.Method) && UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                PathString path = httpContext.Request.Path;
                if ((path == "/" || path.Equals("/index.html", StringComparison.OrdinalIgnoreCase))
                    && UiTrustGuard.IsTrustedDocumentNavigation(httpContext))
                {
                    guard.IssueUiSessionCookie(httpContext);
                }
                else if (path.Equals("/api/board", StringComparison.OrdinalIgnoreCase))
                {
                    guard.AttachUiTokenHeaderIfAuthenticated(httpContext);
                }
            }

            await next(httpContext).ConfigureAwait(false);
        });
    }

    /// <summary>
    /// 映射同源 UI 信任令牌交换端点（需已持有 <c>GET /</c> 下发的 <c>HttpOnly ab_ui_session</c> Cookie）。
    /// </summary>
    public static void MapUiTrustApi(this WebApplication app)
    {
        app.MapGet("/api/ui/session", (HttpContext httpContext) =>
        {
            UiTrustGuard? guard = httpContext.RequestServices.GetService<UiTrustGuard>();
            if (guard is null || !guard.HasValidSessionCookie(httpContext))
            {
                return UiTrustGuard.BuildAuthRequiredForbiddenResult(
                    "缺少有效的本机 UI 会话 Cookie，请从同源浏览器看板页面加载。");
            }

            httpContext.Response.Headers[ProtocolConsts.HEADER_UI_TOKEN] = guard.UiToken;
            return Results.Ok(new
            {
                ok = true,
                uiToken = guard.UiToken
            });
        });
    }
}
