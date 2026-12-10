using System.Text.Json;

namespace AgentBoard.Adapters.RemoteBridge;

/// <summary>
/// 线程安全持久化管理远程插件桥接注册信息（adapter-bridges.json）。
/// </summary>
public sealed class RemoteBridgeConnectionStore
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        WriteIndented = true
    };

    private readonly string _filePath;
    private readonly Lock _syncLock = new();
    private readonly Dictionary<string, RemoteBridgeRegistration> _registrations = new(StringComparer.OrdinalIgnoreCase);

    public RemoteBridgeConnectionStore(string filePath)
    {
        _filePath = filePath;
        LoadFromDisk();
    }

    public IReadOnlyList<RemoteBridgeRegistration> GetAll()
    {
        lock (_syncLock)
        {
            return _registrations.Values
                .OrderBy(item => item.AdapterName, StringComparer.OrdinalIgnoreCase)
                .ToList();
        }
    }

    public bool TryGet(string adapterName, out RemoteBridgeRegistration? registration)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            registration = null;
            return false;
        }

        lock (_syncLock)
        {
            return _registrations.TryGetValue(adapterName.Trim(), out registration);
        }
    }

    public void Upsert(RemoteBridgeRegistration registration)
    {
        ArgumentNullException.ThrowIfNull(registration);
        lock (_syncLock)
        {
            _registrations[registration.AdapterName] = registration;
            SaveToDiskLocked();
        }
    }

    public bool Remove(string adapterName)
    {
        if (string.IsNullOrWhiteSpace(adapterName))
        {
            return false;
        }

        lock (_syncLock)
        {
            bool removed = _registrations.Remove(adapterName.Trim());
            if (removed)
            {
                SaveToDiskLocked();
            }

            return removed;
        }
    }

    private void LoadFromDisk()
    {
        lock (_syncLock)
        {
            _registrations.Clear();
            if (!File.Exists(_filePath))
            {
                return;
            }

            try
            {
                string json = File.ReadAllText(_filePath);
                List<RemoteBridgeRegistration>? loaded = JsonSerializer.Deserialize<List<RemoteBridgeRegistration>>(json, JsonOptions);
                if (loaded is null)
                {
                    return;
                }

                foreach (RemoteBridgeRegistration item in loaded)
                {
                    if (string.IsNullOrWhiteSpace(item.AdapterName) || string.IsNullOrWhiteSpace(item.BaseUrl))
                    {
                        continue;
                    }

                    if (!RemoteBridgeUrlValidator.TryNormalizeAndValidate(item.BaseUrl, out string normalizedUrl, out _))
                    {
                        continue;
                    }

                    _registrations[item.AdapterName.Trim()] = new RemoteBridgeRegistration
                    {
                        AdapterName = item.AdapterName.Trim(),
                        DisplayName = string.IsNullOrWhiteSpace(item.DisplayName) ? item.AdapterName.Trim() : item.DisplayName.Trim(),
                        BaseUrl = normalizedUrl,
                        AuthToken = string.IsNullOrWhiteSpace(item.AuthToken) ? null : item.AuthToken.Trim(),
                        OpenHintTemplate = string.IsNullOrWhiteSpace(item.OpenHintTemplate) ? null : item.OpenHintTemplate.Trim(),
                        Models = item.Models ?? [],
                        PluginVersion = string.IsNullOrWhiteSpace(item.PluginVersion) ? null : item.PluginVersion.Trim(),
                        PluginCodeHash = string.IsNullOrWhiteSpace(item.PluginCodeHash) ? null : item.PluginCodeHash.Trim(),
                        PluginLoadedAt = string.IsNullOrWhiteSpace(item.PluginLoadedAt) ? null : item.PluginLoadedAt.Trim(),
                        PluginBuildTime = string.IsNullOrWhiteSpace(item.PluginBuildTime) ? null : item.PluginBuildTime.Trim(),
                        RegisteredAtUtc = item.RegisteredAtUtc == default ? DateTimeOffset.UtcNow : item.RegisteredAtUtc,
                        LastSeenAtUtc = item.LastSeenAtUtc == default ? DateTimeOffset.UtcNow : item.LastSeenAtUtc
                    };
                }
            }
            catch
            {
                // 磁盘文件损坏时忽略并保持空表，不阻断服务启动。
            }
        }
    }

    private void SaveToDiskLocked()
    {
        try
        {
            string? dir = Path.GetDirectoryName(_filePath);
            if (!string.IsNullOrWhiteSpace(dir))
            {
                Directory.CreateDirectory(dir);
            }

            List<RemoteBridgeRegistration> ordered = _registrations.Values
                .OrderBy(item => item.AdapterName, StringComparer.OrdinalIgnoreCase)
                .ToList();
            string json = JsonSerializer.Serialize(ordered, JsonOptions);
            File.WriteAllText(_filePath, json);
        }
        catch
        {
            // 持久化失败不崩溃内存状态。
        }
    }
}
