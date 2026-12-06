using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Antigravity;

public sealed class AntigravityConnectionStore
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = true
    };

    private readonly Lock _syncRoot = new();
    private readonly string? _persistenceFilePath;
    private AntigravityConnectionInfo _current;
    private List<AdapterModelOption> _syncedModels = [];

    public AntigravityConnectionStore()
        : this(null)
    {
    }

    public AntigravityConnectionStore(string? persistenceFilePath)
    {
        _persistenceFilePath = string.IsNullOrWhiteSpace(persistenceFilePath)
            ? null
            : Path.GetFullPath(persistenceFilePath);

        _current = CreateInitialInfo();
        LoadPersistedIfNeeded();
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
                LsAddress = NormalizeLsAddress(lsAddress),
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

            SavePersistedLocked();
        }
    }

    public bool ReloadFromEnvironmentOrStorage()
    {
        lock (_syncRoot)
        {
            AntigravityConnectionInfo envInfo = CreateInitialInfo();
            if (envInfo.IsConfigured)
            {
                _current = envInfo;
                SavePersistedLocked();
                return true;
            }

            return LoadPersistedLocked();
        }
    }

    public void Clear(bool deletePersistedFile = true)
    {
        lock (_syncRoot)
        {
            _current = new AntigravityConnectionInfo
            {
                LsAddress = string.Empty,
                CsrfToken = string.Empty,
                ProjectId = string.Empty,
                EnvironmentId = string.Empty,
                UpdatedAtUtc = DateTimeOffset.UtcNow
            };
            _syncedModels = [];

            if (deletePersistedFile && !string.IsNullOrWhiteSpace(_persistenceFilePath) && File.Exists(_persistenceFilePath))
            {
                try
                {
                    File.Delete(_persistenceFilePath);
                }
                catch
                {
                    // 忽略临时文件锁或权限异常，避免影响主流程。
                }
            }
        }
    }

    private static AntigravityConnectionInfo CreateInitialInfo()
    {
        string rawAddress = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_LS_ADDRESS) ?? string.Empty;
        string rawToken = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_CSRF_TOKEN) ?? string.Empty;
        string rawProject = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_PROJECT_ID) ?? string.Empty;

        return new AntigravityConnectionInfo
        {
            LsAddress = NormalizeLsAddress(rawAddress),
            CsrfToken = rawToken.Trim(),
            ProjectId = rawProject.Trim(),
            UpdatedAtUtc = DateTimeOffset.UtcNow
        };
    }

    private static string NormalizeLsAddress(string value)
    {
        return value.Trim()
            .Replace("http://", string.Empty, StringComparison.OrdinalIgnoreCase)
            .Replace("https://", string.Empty, StringComparison.OrdinalIgnoreCase)
            .TrimEnd('/');
    }

    private void LoadPersistedIfNeeded()
    {
        lock (_syncRoot)
        {
            if (!_current.IsConfigured)
            {
                LoadPersistedLocked();
            }
        }
    }

    private bool LoadPersistedLocked()
    {
        if (string.IsNullOrWhiteSpace(_persistenceFilePath) || !File.Exists(_persistenceFilePath))
        {
            return false;
        }

        try
        {
            string json = File.ReadAllText(_persistenceFilePath);
            PersistedAntigravityConnection? persisted = JsonSerializer.Deserialize<PersistedAntigravityConnection>(json, JsonOptions);
            if (persisted is null || string.IsNullOrWhiteSpace(persisted.LsAddress) || string.IsNullOrWhiteSpace(persisted.CsrfToken))
            {
                return false;
            }

            _current = new AntigravityConnectionInfo
            {
                LsAddress = NormalizeLsAddress(persisted.LsAddress),
                CsrfToken = persisted.CsrfToken.Trim(),
                ProjectId = persisted.ProjectId?.Trim() ?? string.Empty,
                EnvironmentId = persisted.EnvironmentId?.Trim() ?? string.Empty,
                UpdatedAtUtc = persisted.UpdatedAtUtc == default ? DateTimeOffset.UtcNow : persisted.UpdatedAtUtc
            };

            if (persisted.SyncedModels is { Count: > 0 })
            {
                _syncedModels = persisted.SyncedModels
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

            return true;
        }
        catch
        {
            return false;
        }
    }

    private void SavePersistedLocked()
    {
        if (string.IsNullOrWhiteSpace(_persistenceFilePath) || !_current.IsConfigured)
        {
            return;
        }

        try
        {
            string? dir = Path.GetDirectoryName(_persistenceFilePath);
            if (!string.IsNullOrWhiteSpace(dir))
            {
                Directory.CreateDirectory(dir);
            }

            PersistedAntigravityConnection payload = new()
            {
                LsAddress = _current.LsAddress,
                CsrfToken = _current.CsrfToken,
                ProjectId = _current.ProjectId ?? string.Empty,
                EnvironmentId = _current.EnvironmentId ?? string.Empty,
                UpdatedAtUtc = _current.UpdatedAtUtc,
                SyncedModels = _syncedModels
            };

            string json = JsonSerializer.Serialize(payload, JsonOptions);
            string tempPath = $"{_persistenceFilePath}.{Guid.NewGuid():N}.tmp";
            File.WriteAllText(tempPath, json);
            File.Move(tempPath, _persistenceFilePath, overwrite: true);
        }
        catch
        {
            // 持久化失败不影响内存连接状态。
        }
    }

    private sealed class PersistedAntigravityConnection
    {
        public string LsAddress { get; set; } = string.Empty;
        public string CsrfToken { get; set; } = string.Empty;
        public string ProjectId { get; set; } = string.Empty;
        public string EnvironmentId { get; set; } = string.Empty;
        public DateTimeOffset UpdatedAtUtc { get; set; }
        public List<AdapterModelOption> SyncedModels { get; set; } = [];
    }
}
