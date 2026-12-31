using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Adapters.RemoteBridge;

/// <summary>
/// 线程安全持久化管理远程插件桥接注册信息（adapter-bridges.json）。
/// </summary>
public sealed class RemoteBridgeConnectionStore
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        WriteIndented = true
    };

    private readonly string _filePath;
    private readonly ILogger? _logger;
    private readonly Lock _syncLock = new();
    private readonly Dictionary<string, RemoteBridgeRegistration> _registrations = new(StringComparer.OrdinalIgnoreCase);

    public RemoteBridgeConnectionStore(string filePath, ILogger? logger = null)
    {
        _filePath = filePath;
        _logger = logger;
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
                string? json = ReadAllTextSharedWithRetry(_filePath);
                if (string.IsNullOrWhiteSpace(json))
                {
                    return;
                }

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
                        TierModels = NormalizeTierModels(item.TierModels),
                        PluginVersion = string.IsNullOrWhiteSpace(item.PluginVersion) ? null : item.PluginVersion.Trim(),
                        PluginCodeHash = string.IsNullOrWhiteSpace(item.PluginCodeHash) ? null : item.PluginCodeHash.Trim(),
                        PluginLoadedAt = string.IsNullOrWhiteSpace(item.PluginLoadedAt) ? null : item.PluginLoadedAt.Trim(),
                        PluginBuildTime = string.IsNullOrWhiteSpace(item.PluginBuildTime) ? null : item.PluginBuildTime.Trim(),
                        RegisteredAtUtc = item.RegisteredAtUtc == default ? DateTimeOffset.UtcNow : item.RegisteredAtUtc,
                        LastSeenAtUtc = item.LastSeenAtUtc == default ? DateTimeOffset.UtcNow : item.LastSeenAtUtc
                    };
                }
            }
            catch (Exception ex)
            {
                // 磁盘文件损坏时忽略并保持空表，不阻断服务启动。
                _logger?.LogWarning(ex, "读取远程桥接注册表失败（{FilePath}），已降级为空注册表。", _filePath);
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
            string tempPath = $"{_filePath}.{Guid.NewGuid():N}.tmp";
            try
            {
                File.WriteAllText(tempPath, json, Utf8NoBom);
                MoveFileOverwriteWithRetry(tempPath, _filePath);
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
                        // 忽略临时文件清理异常。
                    }
                }
            }
        }
        catch (Exception ex)
        {
            // 持久化失败不崩溃内存状态。
            _logger?.LogWarning(ex, "保存远程桥接注册表失败（{FilePath}），已保留内存状态。", _filePath);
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

    private static Dictionary<string, string> NormalizeTierModels(IReadOnlyDictionary<string, string>? tierModels)
    {
        Dictionary<string, string> result = new(StringComparer.OrdinalIgnoreCase);
        if (tierModels is null)
        {
            return result;
        }

        foreach ((string key, string value) in tierModels)
        {
            if (UserModelTiersConfig.TryNormalizeTierKey(key, out string normalizedTier) && !string.IsNullOrWhiteSpace(value))
            {
                result[normalizedTier] = value.Trim();
            }
        }

        return result;
    }
}
