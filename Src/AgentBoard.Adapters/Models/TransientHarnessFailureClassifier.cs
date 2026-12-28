using System.ComponentModel;
using System.Globalization;
using System.Net;
using System.Net.Sockets;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Adapters.Models;

/// <summary>
/// 全 5 大 Harness（Antigravity、Paseo、RemoteBridge / dsh-agent-board、Claude Code、Codex）
/// 统一的瞬时派发错误分类器与短退避重试执行器。
/// </summary>
public static partial class TransientHarnessFailureClassifier
{
    private static readonly int[] DefaultBackoffDelaysMs = [2000, 5000, 10_000, 15_000, 20_000];

    private static readonly string[] CommonPermanentPatterns =
    [
        "未找到 paseo cli",
        "未安装或不在 path 中",
        "not installed",
        "command not found",
        "no such file or directory",
        "enoent",
        "尚未连接到本地语言服务器",
        "不支持的适配器",
        "unauthorized",
        "forbidden",
        "invalid_api_key",
        "invalid api key",
        "missing api key",
        "api key is required",
        "unknown provider",
        "unknown model",
        "model not found",
        "invalid model",
        "permission denied",
        "模型配置缺失",
        "未配置模型",
        "missing model configuration",
        "not configured"
    ];

    private static readonly string[] PaseoTransientPatterns =
    [
        "agent_create_failed",
        "acp session does not expose model configuration",
        "acp session",
        "outcomeunknown",
        "paseo daemon",
        "daemon",
        "timeout",
        "timed out",
        "超时",
        "econnrefused",
        "econnreset",
        "etimedout",
        "epipe",
        "connection refused",
        "connection reset",
        "connection closed",
        "broken pipe",
        "unexpected eof",
        "temporarily unavailable",
        "service unavailable",
        "try again",
        "transient",
        "socket"
    ];

    private static readonly string[] AntigravityTransientPatterns =
    [
        "timeout",
        "timed out",
        "超时",
        "too many requests",
        "rate limit",
        "bad gateway",
        "service unavailable",
        "gateway timeout",
        "temporarily unavailable",
        "overloaded",
        "try again",
        "econnrefused",
        "econnreset",
        "etimedout",
        "connection refused",
        "connection reset",
        "connection closed",
        "broken pipe",
        "unexpected eof",
        "transient",
        "socket"
    ];

    private static readonly string[] RemoteBridgeConnectFailurePatterns =
    [
        "econnrefused",
        "connection refused",
        "actively refused",
        "unable to connect",
        "could not connect",
        "connect failure",
        "name resolution",
        "no such host",
        "nodename nor servname",
        "host unreachable",
        "network is unreachable",
        "socket",
        "bad gateway",
        "service unavailable",
        "gateway timeout"
    ];

    private static readonly string[] CliTransientPatterns =
    [
        "broken pipe",
        "epipe",
        "etxtbsy",
        "eagain",
        "resource temporarily unavailable",
        "sharing violation",
        "econnrefused",
        "econnreset",
        "etimedout",
        "connection reset",
        "connection refused",
        "unexpected eof",
        "timeout",
        "timed out",
        "超时",
        "rate limit",
        "too many requests",
        "overloaded",
        "temporarily unavailable",
        "service unavailable",
        "bad gateway",
        "gateway timeout",
        "try again",
        "transient"
    ];

    public static bool IsTransient(Exception ex, IHarnessAdapter? adapter)
    {
        return IsTransient(ex, adapter?.Name, adapter?.Capabilities.TransportKind);
    }

    public static bool IsTransient(
        Exception ex,
        string? adapterName = null,
        Enum_HarnessTransportKind? transportKind = null)
    {
        ArgumentNullException.ThrowIfNull(ex);

        // 统一排除清单：停机/取消、治理门禁、结构化可降级异常、参数/索引/权限/不支持等确定性异常一律不重试。
        if (ex is OperationCanceledException
            or GovernanceGateException
            or AdapterLaunchDegradedException
            or KeyNotFoundException
            or ArgumentException
            or UnauthorizedAccessException
            or NotSupportedException)
        {
            return false;
        }

        string combined = BuildCombinedMessageLower(ex);
        bool isRemoteBridge = IsRemoteBridgeAdapter(adapterName, transportKind);
        bool isAntigravity = IsAntigravityAdapter(adapterName, transportKind);
        bool isPaseo = IsPaseoAdapter(adapterName);
        bool isCli = IsCliAdapter(adapterName);

        // 先检查确定性配置/安装缺失等永久错误（注意不要误伤 Paseo 的 "ACP session does not expose model configuration"）。
        if (HasPermanentMarker(combined))
        {
            return false;
        }

        // 解析显式或压平到异常消息中的 HTTP 状态码。
        int? statusCode = ExtractHttpStatusCode(ex, combined);
        if (statusCode.HasValue)
        {
            return ClassifyHttpStatusCode(statusCode.Value, isRemoteBridge, isAntigravity);
        }

        // RemoteBridge（dsh-agent-board）：仅重试连接建立失败与 HTTP 502/503/504，
        // 严禁在 POST /sessions 读超时上盲目重放造成远端双开会话。
        if (isRemoteBridge)
        {
            if (ex is TimeoutException)
            {
                return false;
            }

            if (ex is SocketException socketEx)
            {
                return socketEx.SocketErrorCode is SocketError.ConnectionRefused
                    or SocketError.HostUnreachable
                    or SocketError.NetworkUnreachable
                    or SocketError.HostNotFound
                    or SocketError.TryAgain
                    or SocketError.ConnectionReset
                    or SocketError.AddressNotAvailable;
            }

            if (ex is HttpRequestException httpEx)
            {
                if (httpEx.HttpRequestError is HttpRequestError.ConnectionError
                    or HttpRequestError.NameResolutionError
                    or HttpRequestError.ProxyTunnelError)
                {
                    return true;
                }

                if (ContainsAny(combined, ["timed out", "timeout", "超时", "response ended"]))
                {
                    return false;
                }

                return ContainsAny(combined, RemoteBridgeConnectFailurePatterns)
                    || HasInnerException<SocketException>(httpEx);
            }

            if (ContainsAny(combined, ["timed out", "timeout", "超时"]))
            {
                return false;
            }

            return ContainsAny(combined, RemoteBridgeConnectFailurePatterns);
        }

        // Antigravity：429/502/503/504（上方已处理）、HttpRequestException（无 4xx 状态码）、TimeoutException/SocketException/IOException。
        if (isAntigravity)
        {
            if (ex is TimeoutException or HttpRequestException or SocketException or IOException)
            {
                return true;
            }

            return ContainsAny(combined, AntigravityTransientPatterns);
        }

        // Paseo：AGENT_CREATE_FAILED、ACP session does not expose model configuration、daemon 瞬时断连/超时。
        if (isPaseo)
        {
            if (ex is TimeoutException or SocketException or IOException or HttpRequestException)
            {
                return true;
            }

            return ContainsAny(combined, PaseoTransientPatterns);
        }

        // Claude Code / Codex（CliHarnessAdapter）：进程启动与管道瞬时异常，排除文件未找到/拒绝访问。
        if (isCli)
        {
            if (ex is Win32Exception win32Ex)
            {
                return IsTransientWin32SpawnError(win32Ex.NativeErrorCode);
            }

            if (ex is IOException or TimeoutException or SocketException or HttpRequestException)
            {
                return true;
            }

            return ContainsAny(combined, CliTransientPatterns);
        }

        // 通用兜底（未知/自定义测试适配器）
        if (ex is Win32Exception genericWin32)
        {
            return IsTransientWin32SpawnError(genericWin32.NativeErrorCode);
        }

        if (ex is TimeoutException or SocketException or IOException or HttpRequestException)
        {
            return true;
        }

        return ContainsAny(combined, PaseoTransientPatterns)
            || ContainsAny(combined, AntigravityTransientPatterns)
            || ContainsAny(combined, CliTransientPatterns);
    }

    public static TimeSpan ComputeRetryDelay(int retryAttemptNumber, int baseDelayMs)
    {
        int clampedBaseMs = Math.Clamp(baseDelayMs, 0, BoardCoreConsts.MAX_DISPATCH_LAUNCH_RETRY_BASE_DELAY_MS);
        if (clampedBaseMs <= 0)
        {
            return TimeSpan.Zero;
        }

        int index = Math.Clamp(retryAttemptNumber - 1, 0, DefaultBackoffDelaysMs.Length - 1);
        if (clampedBaseMs == BoardCoreConsts.DEFAULT_DISPATCH_LAUNCH_RETRY_BASE_DELAY_MS)
        {
            return TimeSpan.FromMilliseconds(DefaultBackoffDelaysMs[index]);
        }

        double ratio = DefaultBackoffDelaysMs[index] / (double)BoardCoreConsts.DEFAULT_DISPATCH_LAUNCH_RETRY_BASE_DELAY_MS;
        long scaledMs = Math.Max(1, (long)Math.Round(clampedBaseMs * ratio));
        return TimeSpan.FromMilliseconds(scaledMs);
    }

    public static async Task<AdapterLaunchResult> LaunchWithRetryAsync(
        IHarnessAdapter adapter,
        AdapterLaunchRequest request,
        int launchTimeoutSeconds,
        int maxRetries,
        int baseDelayMs = BoardCoreConsts.DEFAULT_DISPATCH_LAUNCH_RETRY_BASE_DELAY_MS,
        string? timeoutMessagePrefix = null,
        Action<int, int, TimeSpan, Exception>? onRetrying = null,
        Func<TimeSpan, CancellationToken, Task>? delayAsync = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(adapter);
        ArgumentNullException.ThrowIfNull(request);

        int effectiveMaxRetries = Math.Clamp(maxRetries, 0, BoardCoreConsts.MAX_DISPATCH_LAUNCH_MAX_RETRIES);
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
                if (attempt < effectiveMaxRetries && IsTransient(ex, adapter))
                {
                    int retryNumber = attempt + 1;
                    TimeSpan delay = ComputeRetryDelay(retryNumber, baseDelayMs);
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

    private static bool ClassifyHttpStatusCode(int statusCode, bool isRemoteBridge, bool isAntigravity)
    {
        if (isRemoteBridge)
        {
            return statusCode is 502 or 503 or 504;
        }

        if (isAntigravity)
        {
            return statusCode is 429 or 502 or 503 or 504;
        }

        if (statusCode is >= 400 and <= 499)
        {
            return statusCode == 429;
        }

        return statusCode is 502 or 503 or 504;
    }

    private static int? ExtractHttpStatusCode(Exception ex, string combinedLower)
    {
        for (Exception? cur = ex; cur is not null; cur = cur.InnerException)
        {
            if (cur is HttpRequestException httpEx && httpEx.StatusCode.HasValue)
            {
                return (int)httpEx.StatusCode.Value;
            }
        }

        if (string.IsNullOrWhiteSpace(combinedLower))
        {
            return null;
        }

        Match match = HttpStatusCodeRegex().Match(combinedLower);
        if (match.Success &&
            int.TryParse(match.Groups["code"].Value, NumberStyles.None, CultureInfo.InvariantCulture, out int code) &&
            code is >= 400 and <= 599)
        {
            return code;
        }

        return null;
    }

    private static bool IsTransientWin32SpawnError(int nativeErrorCode)
    {
        // Windows: 2=FILE_NOT_FOUND, 3=PATH_NOT_FOUND, 5=ACCESS_DENIED, 193=BAD_EXE_FORMAT -> 永久错误
        if (nativeErrorCode is 2 or 3 or 5 or 193 or 267)
        {
            return false;
        }

        // 常见瞬时启动/资源/共享锁错误：Windows 32=SHARING_VIOLATION, 8=NOT_ENOUGH_MEMORY, 1455=COMMITMENT_LIMIT, 1816=NOT_ENOUGH_QUOTA;
        // POSIX: 11=EAGAIN, 26=ETXTBSY, 32=EPIPE
        return nativeErrorCode is 8 or 11 or 26 or 32 or 109 or 232 or 1455 or 1816;
    }

    private static bool HasPermanentMarker(string combinedLower)
    {
        if (string.IsNullOrWhiteSpace(combinedLower))
        {
            return false;
        }

        return ContainsAny(combinedLower, CommonPermanentPatterns);
    }

    private static bool IsRemoteBridgeAdapter(string? adapterName, Enum_HarnessTransportKind? transportKind)
    {
        if (transportKind == Enum_HarnessTransportKind.RemoteBridge)
        {
            return true;
        }

        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return false;
        }

        string trimmed = adapterName.Trim();
        return string.Equals(trimmed, "remote-bridge", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "dsh", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "dsh-agent-board", StringComparison.OrdinalIgnoreCase)
            || trimmed.StartsWith("dsh-", StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsAntigravityAdapter(string? adapterName, Enum_HarnessTransportKind? transportKind)
    {
        if (transportKind == Enum_HarnessTransportKind.NativeRpc)
        {
            return true;
        }

        return !string.IsNullOrWhiteSpace(adapterName) &&
            string.Equals(adapterName.Trim(), AdapterConsts.ADAPTER_ANTIGRAVITY, StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsPaseoAdapter(string? adapterName)
    {
        return !string.IsNullOrWhiteSpace(adapterName) &&
            string.Equals(adapterName.Trim(), AdapterConsts.ADAPTER_PASEO, StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsCliAdapter(string? adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return false;
        }

        string trimmed = adapterName.Trim();
        return string.Equals(trimmed, AdapterConsts.ADAPTER_CLAUDE_CODE, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, AdapterConsts.ADAPTER_CODEX, StringComparison.OrdinalIgnoreCase);
    }

    private static bool HasInnerException<TException>(Exception ex) where TException : Exception
    {
        for (Exception? cur = ex.InnerException; cur is not null; cur = cur.InnerException)
        {
            if (cur is TException)
            {
                return true;
            }
        }

        return false;
    }

    private static bool ContainsAny(string haystack, string[] needles)
    {
        if (string.IsNullOrWhiteSpace(haystack))
        {
            return false;
        }

        foreach (string needle in needles)
        {
            if (haystack.Contains(needle, StringComparison.Ordinal))
            {
                return true;
            }
        }

        return false;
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

    [GeneratedRegex(@"(?:http(?:\s+status)?(?:\s+code)?|status(?:\s+code)?)\s*[:=]?\s*(?<code>[45]\d{2})\b", RegexOptions.IgnoreCase)]
    private static partial Regex HttpStatusCodeRegex();
}
