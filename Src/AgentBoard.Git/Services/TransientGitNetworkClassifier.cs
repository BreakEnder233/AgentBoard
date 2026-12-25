using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// Git / SVN 远端推送、拉取与提交的瞬时网络错误分类器。
/// 严格区分瞬时网络抖动（超时、连接重置、DNS/TLS 故障、502/503/504 等）与确定性错误
/// （non-fast-forward、鉴权失败、权限不足、钩子拒绝、仓库不存在等）。
/// </summary>
public static class TransientGitNetworkClassifier
{
    private static readonly TimeSpan[] DefaultBackoffDelays =
    [
        TimeSpan.FromSeconds(2),
        TimeSpan.FromSeconds(5),
        TimeSpan.FromSeconds(10)
    ];

    private static readonly string[] PermanentFailureMarkers =
    [
        "non-fast-forward",
        "fetch first",
        "stale info",
        "permission denied (publickey)",
        "publickey",
        "authentication failed",
        "invalid username or password",
        "could not read username",
        "terminal prompts disabled",
        "repository not found",
        "does not appear to be a git repository",
        "returned error: 401",
        "returned error: 403",
        "returned error: 404",
        "http 401",
        "http 403",
        "http 404",
        "http status 401",
        "http status 403",
        "http status 404",
        "pre-receive hook declined",
        "protected branch hook declined",
        "gh006",
        "e170001", // SVN authentication failed
        "e175013", // SVN access forbidden
        "authorization failed",
        "access forbidden",
        "forbidden"
    ];

    private static readonly string[] TransientNetworkMarkers =
    [
        "connection timed out",
        "connection closed",
        "connection reset",
        "connection refused",
        "could not resolve host",
        "temporary failure in name resolution",
        "temporary failure",
        "transient network",
        "transient failure",
        "unable to access remote",
        "rpc failed",
        "ssl",
        "tls",
        "gnutls",
        "openssl",
        "schannel",
        "recv failure",
        "send failure",
        "failed to connect",
        "couldn't connect to server",
        "the remote end hung up unexpectedly",
        "remote hung up",
        "early eof",
        "unexpected eof",
        "unexpected disconnect",
        "transfer closed",
        "kex_exchange_identification",
        "ssh_exchange_identification",
        "banner exchange",
        "broken pipe",
        "network is unreachable",
        "no route to host",
        "operation timed out",
        "timed out",
        "http 502",
        "http 503",
        "http 504",
        "returned error: 502",
        "returned error: 503",
        "returned error: 504",
        "502 bad gateway",
        "503 service unavailable",
        "504 gateway timeout",
        "error: 502",
        "error: 503",
        "error: 504",
        "e175002", // SVN RA layer connection/network error
        "e170013", // SVN unable to connect to repository
        "e730060", // SVN Windows WSAETIMEDOUT
        "e730054", // SVN Windows WSAECONNRESET
        "e730061", // SVN Windows WSAECONNREFUSED
        "e120108", // SVN serf connection error
        "e120104", // SVN serf prematurely closed connection
        "e000104", // POSIX ECONNRESET in SVN
        "e000110"  // POSIX ETIMEDOUT in SVN
    ];

    public static bool IsTransientNetworkFailure(CommandExecutionResult? result)
    {
        if (result is null || result.Succeeded)
        {
            return false;
        }

        if (result.TimedOut)
        {
            return true;
        }

        return IsTransientNetworkFailure(result.CombinedOutput);
    }

    public static bool IsTransientNetworkFailure(string? output)
    {
        if (string.IsNullOrWhiteSpace(output))
        {
            return false;
        }

        string lower = output.ToLowerInvariant();
        foreach (string permanent in PermanentFailureMarkers)
        {
            if (lower.Contains(permanent, StringComparison.Ordinal))
            {
                return false;
            }
        }

        foreach (string marker in TransientNetworkMarkers)
        {
            if (lower.Contains(marker, StringComparison.Ordinal))
            {
                return true;
            }
        }

        return false;
    }

    public static TimeSpan ComputeBackoffDelay(int retryAttemptNumber)
    {
        int index = Math.Clamp(retryAttemptNumber - 1, 0, DefaultBackoffDelays.Length - 1);
        return DefaultBackoffDelays[index];
    }
}
