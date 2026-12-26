using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Protocol;

namespace AgentBoard.Server.Services;

public sealed class UpdateLockInfo : UpdateLockDto
{
    internal static UpdateLockInfo FromDto(UpdateLockDto dto) => new()
    {
        Token = dto.Token,
        StartedAtUtc = dto.StartedAtUtc,
        ExpiresAtUtc = dto.ExpiresAtUtc,
        TargetVersion = dto.TargetVersion
    };
}

/// <summary>
/// 管理自动更新切换期间的互斥锁文件（&lt;UserHome&gt;/updates/updating.lock），
/// 用于避免更新替换过程中 MCP 桥接进程抢跑拉起旧版 daemon，并校验停机令牌。
/// </summary>
public static class UpdateLockHelper
{
    public const string LOCK_FILE_NAME = "updating.lock";

    public static string GetLockFilePath(string? userHomePath = null)
    {
        string userHome = UserBoardConfigStore.ResolveUserHomeDirectory(userHomePath);
        return Path.Combine(userHome, UserConfigConsts.UPDATES_SUBDIR, LOCK_FILE_NAME);
    }

    public static bool TryReadActiveLock(string? userHomePath, out UpdateLockInfo? lockInfo)
    {
        lockInfo = null;
        string lockPath = GetLockFilePath(userHomePath);
        UpdateLockInfo? parsed = TryReadLockFileRaw(lockPath);
        if (parsed is null ||
            string.IsNullOrWhiteSpace(parsed.Token) ||
            parsed.ExpiresAtUtc <= DateTimeOffset.UtcNow)
        {
            return false;
        }

        lockInfo = parsed;
        return true;
    }

    public static UpdateLockInfo WriteLock(string? userHomePath, string token, string targetVersion, TimeSpan ttl)
    {
        if (string.IsNullOrWhiteSpace(token))
        {
            throw new ArgumentException("更新锁 token 不能为空。", nameof(token));
        }

        if (ttl <= TimeSpan.Zero)
        {
            throw new ArgumentOutOfRangeException(nameof(ttl), "更新锁 TTL 必须大于 0。");
        }

        string lockPath = GetLockFilePath(userHomePath);
        string? lockDir = Path.GetDirectoryName(lockPath);
        if (!string.IsNullOrWhiteSpace(lockDir))
        {
            Directory.CreateDirectory(lockDir);
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        UpdateLockInfo info = new()
        {
            Token = token.Trim(),
            StartedAtUtc = now,
            ExpiresAtUtc = now.Add(ttl),
            TargetVersion = (targetVersion ?? string.Empty).Trim()
        };

        string json = SerializeIndented(info);
        string tempPath = $"{lockPath}.{Guid.NewGuid():N}.tmp";
        try
        {
            File.WriteAllText(tempPath, json, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            MoveWithRetry(tempPath, lockPath);
        }
        finally
        {
            TryDeleteFileQuietly(tempPath);
        }

        return info;
    }

    public static bool ReleaseLock(string? userHomePath, string? expectedToken = null)
    {
        string lockPath = GetLockFilePath(userHomePath);
        if (!File.Exists(lockPath))
        {
            return false;
        }

        if (!string.IsNullOrWhiteSpace(expectedToken))
        {
            UpdateLockInfo? existing = TryReadLockFileRaw(lockPath);
            if (existing is null ||
                string.IsNullOrWhiteSpace(existing.Token) ||
                !FixedTimeTokensEqual(existing.Token, expectedToken.Trim()))
            {
                return false;
            }
        }

        try
        {
            File.Delete(lockPath);
            return true;
        }
        catch (FileNotFoundException)
        {
            return false;
        }
        catch (DirectoryNotFoundException)
        {
            return false;
        }
        catch (IOException)
        {
            return false;
        }
        catch (UnauthorizedAccessException)
        {
            return false;
        }
    }

    public static bool ValidateShutdownToken(string? userHomePath, string? token)
    {
        if (string.IsNullOrWhiteSpace(token))
        {
            return false;
        }

        if (!TryReadActiveLock(userHomePath, out UpdateLockInfo? lockInfo) || lockInfo is null)
        {
            return false;
        }

        return FixedTimeTokensEqual(lockInfo.Token, token.Trim());
    }

    private static UpdateLockInfo? TryReadLockFileRaw(string lockPath)
    {
        if (!File.Exists(lockPath))
        {
            return null;
        }

        try
        {
            using FileStream stream = new(
                lockPath,
                FileMode.Open,
                FileAccess.Read,
                FileShare.ReadWrite | FileShare.Delete);
            using StreamReader reader = new(stream, Encoding.UTF8);
            string json = reader.ReadToEnd();
            if (string.IsNullOrWhiteSpace(json))
            {
                return null;
            }

            UpdateLockDto? dto = JsonSerializer.Deserialize(json, CliProtocolJsonContext.Default.UpdateLockDto);
            return dto is null ? null : UpdateLockInfo.FromDto(dto);
        }
        catch
        {
            return null;
        }
    }

    private static string SerializeIndented(UpdateLockDto dto)
    {
        using MemoryStream ms = new();
        using (Utf8JsonWriter writer = new(ms, new JsonWriterOptions { Indented = true }))
        {
            JsonSerializer.Serialize(writer, dto, CliProtocolJsonContext.Default.UpdateLockDto);
        }

        return Encoding.UTF8.GetString(ms.ToArray());
    }

    private static bool FixedTimeTokensEqual(string expected, string actual)
    {
        byte[] expectedBytes = Encoding.UTF8.GetBytes(expected);
        byte[] actualBytes = Encoding.UTF8.GetBytes(actual);
        return CryptographicOperations.FixedTimeEquals(expectedBytes, actualBytes);
    }

    private static void MoveWithRetry(string sourcePath, string destinationPath)
    {
        for (int attempt = 0; attempt < 3; attempt++)
        {
            try
            {
                File.Move(sourcePath, destinationPath, overwrite: true);
                return;
            }
            catch (IOException) when (attempt < 2)
            {
                Thread.Sleep(25);
            }
        }
    }

    private static void TryDeleteFileQuietly(string path)
    {
        try
        {
            if (File.Exists(path))
            {
                File.Delete(path);
            }
        }
        catch
        {
            // 清理临时文件失败不影响主流程。
        }
    }
}
