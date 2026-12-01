using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;

namespace AgentBoard.Adapters.Antigravity;

public sealed class AntigravityConnectionStore
{
    private readonly Lock _syncRoot = new();
    private AntigravityConnectionInfo _current;

    public AntigravityConnectionStore()
    {
        _current = new AntigravityConnectionInfo
        {
            LsAddress = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_LS_ADDRESS) ?? string.Empty,
            CsrfToken = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_CSRF_TOKEN) ?? string.Empty,
            ProjectId = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_PROJECT_ID) ?? string.Empty,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        };
    }

    public AntigravityConnectionInfo GetSnapshot()
    {
        lock (_syncRoot)
        {
            return new AntigravityConnectionInfo
            {
                LsAddress = _current.LsAddress,
                CsrfToken = _current.CsrfToken,
                ProjectId = _current.ProjectId,
                EnvironmentId = _current.EnvironmentId,
                UpdatedAtUtc = _current.UpdatedAtUtc
            };
        }
    }

    public void Update(string lsAddress, string csrfToken, string? projectId, string? environmentId = null)
    {
        if (string.IsNullOrWhiteSpace(lsAddress))
        {
            throw new ArgumentException("Antigravity 服务地址不能为空。", nameof(lsAddress));
        }

        if (string.IsNullOrWhiteSpace(csrfToken))
        {
            throw new ArgumentException("Antigravity CSRF 令牌不能为空。", nameof(csrfToken));
        }

        lock (_syncRoot)
        {
            _current = new AntigravityConnectionInfo
            {
                LsAddress = lsAddress.Trim().Replace("http://", string.Empty, StringComparison.OrdinalIgnoreCase)
                    .Replace("https://", string.Empty, StringComparison.OrdinalIgnoreCase)
                    .TrimEnd('/'),
                CsrfToken = csrfToken.Trim(),
                ProjectId = string.IsNullOrWhiteSpace(projectId) ? _current.ProjectId : projectId.Trim(),
                EnvironmentId = string.IsNullOrWhiteSpace(environmentId) ? _current.EnvironmentId : environmentId.Trim(),
                UpdatedAtUtc = DateTimeOffset.UtcNow
            };
        }
    }
}
