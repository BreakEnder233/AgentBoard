using System.Diagnostics;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Logging;

/// <summary>
/// 统一记录 HTTP 未捕获异常、5xx 错误、写操作失败与慢请求，方便事后排查问题。
/// </summary>
public sealed class BoardRequestAuditMiddleware
{
    private const long SLOW_REQUEST_THRESHOLD_MS = 2500;

    private readonly RequestDelegate _next;
    private readonly ILogger<BoardRequestAuditMiddleware> _logger;

    public BoardRequestAuditMiddleware(RequestDelegate next, ILogger<BoardRequestAuditMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        string path = context.Request.Path.Value ?? string.Empty;
        bool isSlowExempt = IsSlowRequestExemptPath(path);
        Stopwatch sw = Stopwatch.StartNew();

        try
        {
            await _next(context).ConfigureAwait(false);
            sw.Stop();

            int statusCode = context.Response.StatusCode;
            if (statusCode >= 500)
            {
                _logger.LogError(
                    "HTTP {Method} {Path} 返回 {StatusCode}（耗时 {ElapsedMs}ms）",
                    context.Request.Method,
                    path,
                    statusCode,
                    sw.ElapsedMilliseconds);
            }
            else if (statusCode >= 400 && !HttpMethods.IsGet(context.Request.Method))
            {
                _logger.LogWarning(
                    "HTTP {Method} {Path} 返回 {StatusCode}（耗时 {ElapsedMs}ms）",
                    context.Request.Method,
                    path,
                    statusCode,
                    sw.ElapsedMilliseconds);
            }
            else if (!isSlowExempt && sw.ElapsedMilliseconds >= SLOW_REQUEST_THRESHOLD_MS)
            {
                _logger.LogWarning(
                    "HTTP 慢请求：{Method} {Path} 返回 {StatusCode}（耗时 {ElapsedMs}ms）",
                    context.Request.Method,
                    path,
                    statusCode,
                    sw.ElapsedMilliseconds);
            }
        }
        catch (OperationCanceledException) when (context.RequestAborted.IsCancellationRequested)
        {
            // 客户端主动断开连接，不计为错误。
        }
        catch (Exception ex)
        {
            sw.Stop();
            _logger.LogError(
                ex,
                "HTTP 请求未捕获异常：{Method} {Path}（耗时 {ElapsedMs}ms）",
                context.Request.Method,
                path,
                sw.ElapsedMilliseconds);
            throw;
        }
    }

    public static bool IsSlowRequestExemptPath(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return false;
        }

        if (path.EndsWith("/events", StringComparison.OrdinalIgnoreCase) ||
            path.StartsWith("/mcp", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        // 豁免 /wait* 长轮询等待端点（如 /api/tests/{runId}/wait、/api/tasks/{id}/wait-merge 等），同时保留 /api/cli/invoke 的慢请求与错误审计。
        foreach (string segment in path.Split('/', StringSplitOptions.RemoveEmptyEntries))
        {
            if (segment.Equals("wait", StringComparison.OrdinalIgnoreCase) ||
                segment.StartsWith("wait-", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }
}
