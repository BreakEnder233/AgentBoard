using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Antigravity;

public sealed class AntigravityConnectionStore
{
    private readonly Lock _syncRoot = new();
    private AntigravityConnectionInfo _current;
    private List<AdapterModelOption> _syncedModels = [];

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

    public IReadOnlyList<AdapterModelOption> GetSyncedModels()
    {
        lock (_syncRoot)
        {
            return _syncedModels.ToList();
        }
    }

    public void Update(
        string lsAddress,
        string csrfToken,
        string? projectId,
        string? environmentId = null,
        IReadOnlyList<AdapterModelOption>? syncedModels = null)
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

            if (syncedModels is not null && syncedModels.Count > 0)
            {
                _syncedModels = syncedModels
                    .Where(m => !string.IsNullOrWhiteSpace(m.ModelId))
                    .Select((m, idx) => new AdapterModelOption
                    {
                        AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
                        ModelId = m.ModelId.Trim(),
                        DisplayName = string.IsNullOrWhiteSpace(m.DisplayName) ? m.ModelId.Trim() : m.DisplayName.Trim(),
                        Description = m.Description?.Trim() ?? string.Empty,
                        Source = "antigravity-sync",
                        IsCustom = false,
                        SortOrder = idx
                    })
                    .ToList();
            }
        }
    }
}
