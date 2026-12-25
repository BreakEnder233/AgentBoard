using System.Net;
using System.Net.Sockets;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 统一的多 Harness 会话拉起瞬时异常重试器（覆盖 Antigravity / Paseo / RemoteBridge / Claude Code / Codex）。
/// 仅对明确的瞬时异常（超时、网络抖动、5xx/429、Paseo ACP 初始化竞态等）执行有限退避重试；
/// 永久性配置/权限/治理错误立即快速失败，避免拖慢调度或掩盖真实故障。
/// </summary>
public static class HarnessLaunchRetryHelper
{
    private static readonly string[] PermanentErrorPatterns =
    [
        "未找到 paseo cli",
        "未安装或不在 path 中",
        "尚未连接到本地语言服务器",
        "不支持的适配器",
        "http 400",
        "http 401",
        "http 403",
        "http 404",
        "http 405",
        "http 409",
        "http 422",
        "unauthorized",
        "forbidden",
        "invalid_api_key",
        "invalid api key",
        "unknown provider",
        "unknown model",
        "model not found",
        "permission denied"
    ];

    private static readonly string[] TransientErrorPatterns =
    [
        // Paseo ACP / daemon 瞬时初始化竞态
        "agent_create_failed",
        "acp session",
        "does not expose model configuration",
        "outcomeunknown",
        "paseo daemon",
        "daemon",
        // Antigravity / RemoteBridge / CLI 通用瞬时故障
        "timeout",
        "timed out",
        "超时",
        "http 408",
        "http 429",
        "http 500",
        "http 502",
        "http 503",
        "http 504",
        "502 bad gateway",
        "503 service unavailable",
        "504 gateway timeout",
        "too many requests",
        "rate limit",
        "temporarily unavailable",
        "service unavailable",
        "overloaded",
        "try again",
        "econnrefused",
        "econnreset",
        "etimedout",
        "epipe",
        "etxtbsy",
        "connection refused",
        "connection reset",
        "broken pipe",
        "unexpected eof",
        "transient",
        "socket"
    ];

    public static bool IsTransientLaunchException(Exception ex)
    {
        ArgumentNullException.ThrowIfNull(ex);

        if (ex is OperationCanceledException
            or GovernanceGateException
            or ArgumentException
            or KeyNotFoundException
            or UnauthorizedAccessException
            or NotSupportedException)
        {
            return false;
        }

        if (ex is TimeoutException or SocketException or IOException)
        {
            return true;
        }

        if (ex is HttpRequestException httpEx)
        {
            if (httpEx.StatusCode is null)
            {
                return true;
            }

            return httpEx.StatusCode is HttpStatusCode.RequestTimeout or HttpStatusCode.TooManyRequests
                || (int)httpEx.StatusCode >= 500;
        }

        string combined = BuildCombinedMessageLower(ex);
        if (string.IsNullOrWhiteSpace(combined))
        {
            return false;
        }

        foreach (string permanent in PermanentErrorPatterns)
        {
            if (combined.Contains(permanent, StringComparison.Ordinal))
            {
                return false;
            }
        }

        foreach (string transient in TransientErrorPatterns)
        {
            if (combined.Contains(transient, StringComparison.Ordinal))
            {
                return true;
            }
        }

        return false;
    }

    public static async Task<AdapterLaunchResult> LaunchWithRetryAsync(
        IHarnessAdapter adapter,
        AdapterLaunchRequest request,
        int launchTimeoutSeconds,
        int maxRetries,
        int baseDelayMs,
        string? timeoutMessagePrefix = null,
        Action<int, int, TimeSpan, Exception>? onRetrying = null,
        Func<TimeSpan, CancellationToken, Task>? delayAsync = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(adapter);
        ArgumentNullException.ThrowIfNull(request);

        int effectiveMaxRetries = Math.Clamp(maxRetries, 0, BoardCoreConsts.MAX_DISPATCH_LAUNCH_MAX_RETRIES);
        int effectiveBaseDelayMs = Math.Clamp(baseDelayMs, 0, BoardCoreConsts.MAX_DISPATCH_LAUNCH_RETRY_BASE_DELAY_MS);
        Func<TimeSpan, CancellationToken, Task> effectiveDelay = delayAsync ?? Task.Delay;

        for (int attempt = 0; ; attempt++)
        {
            cancellationToken.ThrowIfCancellationRequested();
            try
            {
                if (launchTimeoutSeconds > 0)
                {
                    using CancellationTokenSource launchCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                    launchCts.CancelAfter(TimeSpan.FromSeconds(launchTimeoutSeconds));
                    try
                    {
                        return await adapter.LaunchSessionAsync(request, launchCts.Token).ConfigureAwait(false);
                    }
                    catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
                    {
                        string prefix = string.IsNullOrWhiteSpace(timeoutMessagePrefix)
                            ? $"调用 {adapter.Name} 拉起会话超时"
                            : timeoutMessagePrefix;
                        throw new TimeoutException($"{prefix}（超过 {launchTimeoutSeconds} 秒）。");
                    }
                }

                return await adapter.LaunchSessionAsync(request, cancellationToken).ConfigureAwait(false);
            }
            catch (Exception ex) when (!cancellationToken.IsCancellationRequested)
            {
                if (attempt < effectiveMaxRetries && IsTransientLaunchException(ex))
                {
                    int retryNumber = attempt + 1;
                    TimeSpan delay = TimeSpan.FromMilliseconds((long)effectiveBaseDelayMs * retryNumber);
                    onRetrying?.Invoke(retryNumber, effectiveMaxRetries, delay, ex);
                    if (delay > TimeSpan.Zero)
                    {
                        await effectiveDelay(delay, cancellationToken).ConfigureAwait(false);
                    }

                    continue;
                }

                throw;
            }
        }
    }

    private static string BuildCombinedMessageLower(Exception ex)
    {
        List<string> parts = [];
        for (Exception? cur = ex; cur is not null && parts.Count < 6; cur = cur.InnerException)
        {
            if (!string.IsNullOrWhiteSpace(cur.Message))
            {
                parts.Add(cur.Message);
            }
        }

        return parts.Count == 0 ? string.Empty : string.Join(" | ", parts).ToLowerInvariant();
    }
}
