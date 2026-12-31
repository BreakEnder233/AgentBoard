using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Adapters.Antigravity;

public sealed class AntigravityConnectionStore
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = true
    };

    private readonly Lock _syncRoot = new();
    private readonly string? _persistenceFilePath;
    private readonly ILogger _logger;
    private AntigravityConnectionInfo _current;
    private List<AdapterModelOption> _syncedModels = [];
    private string _lastKnownProjectId = string.Empty;
    private string _lastKnownEnvironmentId = string.Empty;
    private long _generation;

    public AntigravityConnectionStore()
        : this(null, null)
    {
    }

    public AntigravityConnectionStore(string? persistenceFilePath, ILogger? logger = null)
    {
        _persistenceFilePath = string.IsNullOrWhiteSpace(persistenceFilePath)
            ? null
            : Path.GetFullPath(persistenceFilePath);
        _logger = logger ?? NullLogger<AntigravityConnectionStore>.Instance;

        _current = CreateInitialInfo();
        RecordLastKnownLocked(_current.ProjectId, _current.EnvironmentId);
        LoadPersistedIfNeeded();
    }

    public string LastKnownProjectId
    {
        get
        {
            lock (_syncRoot)
            {
                return _lastKnownProjectId;
            }
        }
    }

    public string LastKnownEnvironmentId
    {
        get
        {
            lock (_syncRoot)
            {
                return _lastKnownEnvironmentId;
            }
        }
    }

    public long CurrentGeneration
    {
        get
        {
            lock (_syncRoot)
            {
                return _generation;
            }
        }
    }

    public AntigravityConnectionInfo GetSnapshot()
    {
        lock (_syncRoot)
        {
            return CloneCurrentLocked();
        }
    }

    public (AntigravityConnectionInfo Snapshot, long Generation) GetSnapshotWithGeneration()
    {
        lock (_syncRoot)
        {
            return (CloneCurrentLocked(), _generation);
        }
    }

    private AntigravityConnectionInfo CloneCurrentLocked() => new()
    {
        LsAddress = _current.LsAddress,
        CsrfToken = _current.CsrfToken,
        ProjectId = _current.ProjectId,
        EnvironmentId = _current.EnvironmentId,
        UpdatedAtUtc = _current.UpdatedAtUtc
    };

    public IReadOnlyList<AdapterModelOption> GetSyncedModels()
    {
        lock (_syncRoot)
        {
            return _syncedModels.ToList();
        }
    }

    public bool Update(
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

        string normalizedAddress = NormalizeLsAddress(lsAddress);
        string normalizedToken = csrfToken.Trim();

        lock (_syncRoot)
        {
            string nextProjectId = FirstNonEmpty(projectId, _current.ProjectId, _lastKnownProjectId);
            string nextEnvironmentId = FirstNonEmpty(environmentId, _current.EnvironmentId, _lastKnownEnvironmentId);

            List<AdapterModelOption>? nextModels = null;
            if (syncedModels is not null && syncedModels.Count > 0)
            {
                nextModels = syncedModels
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

            bool connectionUnchanged =
                string.Equals(_current.LsAddress, normalizedAddress, StringComparison.Ordinal) &&
                string.Equals(_current.CsrfToken, normalizedToken, StringComparison.Ordinal) &&
                string.Equals(_current.ProjectId ?? string.Empty, nextProjectId, StringComparison.Ordinal) &&
                string.Equals(_current.EnvironmentId ?? string.Empty, nextEnvironmentId, StringComparison.Ordinal);

            bool modelsUnchanged = nextModels is null || AreModelsEqual(_syncedModels, nextModels);
            if (connectionUnchanged && modelsUnchanged)
            {
                return false;
            }

            _current = new AntigravityConnectionInfo
            {
                LsAddress = normalizedAddress,
                CsrfToken = normalizedToken,
                ProjectId = nextProjectId,
                EnvironmentId = nextEnvironmentId,
                UpdatedAtUtc = DateTimeOffset.UtcNow
            };
            _generation++;
            RecordLastKnownLocked(nextProjectId, nextEnvironmentId);

            if (nextModels is not null)
            {
                _syncedModels = nextModels;
            }

            SavePersistedLocked();
            return true;
        }
    }

    /// <summary>
    /// 代次 CAS 更新已同步模型列表：仅当连接代次未变更且仍处于已连接状态时生效，
    /// 防止过期模型刷新回写覆盖新建立的连接或已清理状态。
    /// </summary>
    public bool TryUpdateSyncedModelsIfGeneration(long expectedGeneration, IReadOnlyList<AdapterModelOption> syncedModels)
    {
        if (syncedModels is null || syncedModels.Count == 0)
        {
            return false;
        }

        List<AdapterModelOption> nextModels = syncedModels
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
        if (nextModels.Count == 0)
        {
            return false;
        }

        lock (_syncRoot)
        {
            if (_generation != expectedGeneration || !_current.IsConfigured)
            {
                return false;
            }

            if (AreModelsEqual(_syncedModels, nextModels))
            {
                return true;
            }

            _syncedModels = nextModels;
            SavePersistedLocked();
            return true;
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
                _generation++;
                RecordLastKnownLocked(_current.ProjectId, _current.EnvironmentId);
                SavePersistedLocked();
                return true;
            }

            return LoadPersistedLocked();
        }
    }

    /// <summary>
    /// 代次 CAS 清理连接：仅当当前代次仍等于探活发起时观测到的代次才执行清理，
    /// 防止过期探活失败误清并发新建立的连接。
    /// </summary>
    public bool TryClearIfGeneration(long expectedGeneration, bool deletePersistedFile = true, bool preserveLastKnownProject = true)
    {
        lock (_syncRoot)
        {
            if (_generation != expectedGeneration)
            {
                return false;
            }

            ClearCoreLocked(deletePersistedFile, preserveLastKnownProject);
            return true;
        }
    }

    public void Clear(bool deletePersistedFile = true, bool preserveLastKnownProject = true)
    {
        lock (_syncRoot)
        {
            ClearCoreLocked(deletePersistedFile, preserveLastKnownProject);
        }
    }

    private void ClearCoreLocked(bool deletePersistedFile, bool preserveLastKnownProject)
    {
        if (preserveLastKnownProject)
        {
            RecordLastKnownLocked(_current.ProjectId, _current.EnvironmentId);
        }
        else
        {
            _lastKnownProjectId = string.Empty;
            _lastKnownEnvironmentId = string.Empty;
        }

        _current = new AntigravityConnectionInfo
        {
            LsAddress = string.Empty,
            CsrfToken = string.Empty,
            ProjectId = string.Empty,
            EnvironmentId = string.Empty,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        };
        _syncedModels = [];
        _generation++;

        if (deletePersistedFile && !string.IsNullOrWhiteSpace(_persistenceFilePath) && File.Exists(_persistenceFilePath))
        {
            try
            {
                File.Delete(_persistenceFilePath);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "删除 Antigravity 持久化连接文件失败：{Path}", _persistenceFilePath);
            }
        }
    }

    private void RecordLastKnownLocked(string? projectId, string? environmentId)
    {
        if (!string.IsNullOrWhiteSpace(projectId))
        {
            _lastKnownProjectId = projectId.Trim();
        }

        if (!string.IsNullOrWhiteSpace(environmentId))
        {
            _lastKnownEnvironmentId = environmentId.Trim();
        }
    }

    private static string FirstNonEmpty(params string?[] candidates)
    {
        foreach (string? value in candidates)
        {
            if (!string.IsNullOrWhiteSpace(value))
            {
                return value.Trim();
            }
        }

        return string.Empty;
    }

    private static bool AreModelsEqual(List<AdapterModelOption> current, List<AdapterModelOption> candidate)
    {
        if (current.Count != candidate.Count)
        {
            return false;
        }

        for (int i = 0; i < current.Count; i++)
        {
            AdapterModelOption a = current[i];
            AdapterModelOption b = candidate[i];
            if (!string.Equals(a.ModelId, b.ModelId, StringComparison.Ordinal) ||
                !string.Equals(a.DisplayName, b.DisplayName, StringComparison.Ordinal) ||
                !string.Equals(a.Description, b.Description, StringComparison.Ordinal))
            {
                return false;
            }
        }

        return true;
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
            string? json = ReadAllTextSharedWithRetry(_persistenceFilePath);
            if (string.IsNullOrWhiteSpace(json))
            {
                return false;
            }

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
            _generation++;
            RecordLastKnownLocked(_current.ProjectId, _current.EnvironmentId);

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
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "加载 Antigravity 持久化连接文件失败：{Path}", _persistenceFilePath);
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
            try
            {
                File.WriteAllText(tempPath, json, Utf8NoBom);
                MoveFileOverwriteWithRetry(tempPath, _persistenceFilePath);
            }
            finally
            {
                if (File.Exists(tempPath))
                {
                    try
                    {
                        File.Delete(tempPath);
                    }
                    catch
                    {
                        // 忽略临时文件清理失败。
                    }
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "持久化 Antigravity 连接配置失败：{Path}", _persistenceFilePath);
        }
    }

    private static string? ReadAllTextSharedWithRetry(string path)
    {
        for (int attempt = 0; attempt < 5; attempt++)
        {
            try
            {
                using FileStream stream = new(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
                using StreamReader reader = new(stream, Encoding.UTF8);
                return reader.ReadToEnd();
            }
            catch (IOException) when (attempt < 4)
            {
                Thread.Sleep(15 * (attempt + 1));
            }
            catch (UnauthorizedAccessException) when (attempt < 4)
            {
                Thread.Sleep(15 * (attempt + 1));
            }
        }

        return null;
    }

    private static void MoveFileOverwriteWithRetry(string sourceTempPath, string destinationPath)
    {
        for (int attempt = 0; attempt < 5; attempt++)
        {
            try
            {
                File.Move(sourceTempPath, destinationPath, overwrite: true);
                return;
            }
            catch (IOException) when (attempt < 4)
            {
                Thread.Sleep(15 * (attempt + 1));
            }
            catch (UnauthorizedAccessException) when (attempt < 4)
            {
                Thread.Sleep(15 * (attempt + 1));
            }
        }

        File.Move(sourceTempPath, destinationPath, overwrite: true);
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
