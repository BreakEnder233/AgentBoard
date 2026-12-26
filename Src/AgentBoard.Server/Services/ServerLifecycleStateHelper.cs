using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Protocol;

namespace AgentBoard.Server.Services;

public sealed class ServerLifecycleStateInfo : LifecycleStateDto
{
    internal static ServerLifecycleStateInfo FromDto(LifecycleStateDto dto) => new()
    {
        Action = dto.Action,
        Token = dto.Token,
        StartedAtUtc = dto.StartedAtUtc,
        ExpiresAtUtc = dto.ExpiresAtUtc
    };
}

/// <summary>
/// 管理用户主动重启/关闭 AgentBoard 期间的短生命周期状态文件（&lt;UserHome&gt;/lifecycle-state.json），
/// 用于在重启切换期间让 MCP stdio 桥接避让等待，并在主动关闭后的短暂冷却窗内阻止并发轮询误拉起服务。
/// </summary>
public static class ServerLifecycleStateHelper
{
    public const string STATE_FILE_NAME = "lifecycle-state.json";
    public const string ACTION_RESTARTING = "Restarting";
    public const string ACTION_SHUTTING_DOWN = "ShuttingDown";

    public static string GetStateFilePath(string? userHomePath = null)
    {
        string userHome = UserBoardConfigStore.ResolveUserHomeDirectory(userHomePath);
        return Path.Combine(userHome, STATE_FILE_NAME);
    }

    public static bool TryReadActiveState(string? userHomePath, out ServerLifecycleStateInfo? stateInfo)
    {
        stateInfo = null;
        string statePath = GetStateFilePath(userHomePath);
        ServerLifecycleStateInfo? parsed = TryReadRaw(statePath);
        if (parsed is null ||
            string.IsNullOrWhiteSpace(parsed.Action) ||
            string.IsNullOrWhiteSpace(parsed.Token) ||
            parsed.ExpiresAtUtc <= DateTimeOffset.UtcNow)
        {
            return false;
        }

        stateInfo = parsed;
        return true;
    }

    public static ServerLifecycleStateInfo WriteState(string? userHomePath, string action, string token, TimeSpan ttl)
    {
        if (string.IsNullOrWhiteSpace(action))
        {
            throw new ArgumentException("生命周期状态动作不能为空。", nameof(action));
        }

        if (string.IsNullOrWhiteSpace(token))
        {
            throw new ArgumentException("生命周期状态 token 不能为空。", nameof(token));
        }

        if (ttl <= TimeSpan.Zero)
        {
            throw new ArgumentOutOfRangeException(nameof(ttl), "生命周期状态 TTL 必须大于 0。");
        }

        string statePath = GetStateFilePath(userHomePath);
        string? dir = Path.GetDirectoryName(statePath);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        ServerLifecycleStateInfo info = new()
        {
            Action = action.Trim(),
            Token = token.Trim(),
            StartedAtUtc = now,
            ExpiresAtUtc = now.Add(ttl)
        };

        string json = SerializeIndented(info);
        string tempPath = $"{statePath}.{Guid.NewGuid():N}.tmp";
        try
        {
            File.WriteAllText(tempPath, json, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            MoveWithRetry(tempPath, statePath);
        }
        finally
        {
            TryDeleteFileQuietly(tempPath);
        }

        return info;
    }

    public static bool ClearState(string? userHomePath, string? expectedToken = null)
    {
        string statePath = GetStateFilePath(userHomePath);
        if (!File.Exists(statePath))
        {
            return false;
        }

        if (!string.IsNullOrWhiteSpace(expectedToken))
        {
            ServerLifecycleStateInfo? existing = TryReadRaw(statePath);
            if (existing is null ||
                string.IsNullOrWhiteSpace(existing.Token) ||
                !FixedTimeTokensEqual(existing.Token, expectedToken.Trim()))
            {
                return false;
            }
        }

        try
        {
            File.Delete(statePath);
            return true;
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

    private static ServerLifecycleStateInfo? TryReadRaw(string statePath)
    {
        if (!File.Exists(statePath))
        {
            return null;
        }

        for (int attempt = 0; attempt < 3; attempt++)
        {
            try
            {
                string raw = File.ReadAllText(statePath, Encoding.UTF8);
                if (string.IsNullOrWhiteSpace(raw))
                {
                    return null;
                }

                LifecycleStateDto? dto = JsonSerializer.Deserialize(raw, CliProtocolJsonContext.Default.LifecycleStateDto);
                return dto is null ? null : ServerLifecycleStateInfo.FromDto(dto);
            }
            catch (IOException) when (attempt < 2)
            {
                Thread.Sleep(25);
            }
            catch
            {
                return null;
            }
        }

        return null;
    }

    private static string SerializeIndented(LifecycleStateDto dto)
    {
        using MemoryStream ms = new();
        using (Utf8JsonWriter writer = new(ms, new JsonWriterOptions { Indented = true }))
        {
            JsonSerializer.Serialize(writer, dto, CliProtocolJsonContext.Default.LifecycleStateDto);
        }

        return Encoding.UTF8.GetString(ms.ToArray());
    }

    private static bool FixedTimeTokensEqual(string a, string b)
    {
        byte[] left = Encoding.UTF8.GetBytes(a);
        byte[] right = Encoding.UTF8.GetBytes(b);
        return CryptographicOperations.FixedTimeEquals(left, right);
    }

    private static void MoveWithRetry(string sourcePath, string destinationPath)
    {
        for (int attempt = 0; attempt < 4; attempt++)
        {
            try
            {
                File.Move(sourcePath, destinationPath, overwrite: true);
                return;
            }
            catch (IOException) when (attempt < 3)
            {
                Thread.Sleep(30 * (attempt + 1));
            }
            catch (UnauthorizedAccessException) when (attempt < 3)
            {
                Thread.Sleep(30 * (attempt + 1));
            }
        }

        File.Move(sourcePath, destinationPath, overwrite: true);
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
            // 忽略临时文件清理失败。
        }
    }
}
