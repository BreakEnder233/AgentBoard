using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using System.Text.Json.Serialization.Metadata;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

internal sealed class UserConfigLiteDto
{
    public string? ServerHost { get; set; }
    public int? ServerPort { get; set; }
}

internal sealed class LifecycleStateDto
{
    public string Action { get; set; } = string.Empty;
    public string Token { get; set; } = string.Empty;
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset ExpiresAtUtc { get; set; }
}

internal sealed class UpdateLockDto
{
    public string Token { get; set; } = string.Empty;
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset ExpiresAtUtc { get; set; }
    public string TargetVersion { get; set; } = string.Empty;
}

internal sealed class AgEnvSyncCacheDto
{
    public string EnvHash { get; set; } = string.Empty;
    public string ServerUrl { get; set; } = string.Empty;
    public string? BootId { get; set; }
    public DateTimeOffset SyncedAtUtc { get; set; }
}

internal sealed class AntigravityHandshakeRequestDto
{
    public string LsAddress { get; set; } = string.Empty;
    public string CsrfToken { get; set; } = string.Empty;
    public string? ProjectId { get; set; }
}

internal sealed class SystemStatusLiteDto
{
    public string? BootId { get; set; }
    public int Pid { get; set; }
    public DateTimeOffset? StartedAtUtc { get; set; }
    public string? Host { get; set; }
    public int Port { get; set; }
    public string? ServerUrl { get; set; }
    public bool IsDaemon { get; set; }
    public string? InstallMode { get; set; }
    public string? Version { get; set; }
    public int LoadedRepositoryCount { get; set; }
    public int RunningTaskCount { get; set; }
    public int ActiveMergeCount { get; set; }
    public int ActiveTestCount { get; set; }
    public bool IsUpdating { get; set; }
    public string? PendingAction { get; set; }
}

internal sealed class SyncEnvResultDto
{
    public bool Ok { get; set; }
    public bool Synced { get; set; }
    public bool Skipped { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? Reason { get; set; }
    public string? ServerUrl { get; set; }
    public string? BootId { get; set; }
}

internal sealed class VersionInfoDto
{
    public string Name { get; set; } = "agentboard";
    public string Version { get; set; } = string.Empty;
    public string Runtime { get; set; } = string.Empty;
}

[JsonSourceGenerationOptions(
    PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase,
    DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
    PropertyNameCaseInsensitive = true)]
[JsonSerializable(typeof(UserConfigLiteDto))]
[JsonSerializable(typeof(LifecycleStateDto))]
[JsonSerializable(typeof(UpdateLockDto))]
[JsonSerializable(typeof(AgEnvSyncCacheDto))]
[JsonSerializable(typeof(AntigravityHandshakeRequestDto))]
[JsonSerializable(typeof(SystemStatusLiteDto))]
[JsonSerializable(typeof(SyncEnvResultDto))]
[JsonSerializable(typeof(VersionInfoDto))]
[JsonSerializable(typeof(CliInvokeRequest))]
[JsonSerializable(typeof(CliInvokeResponse))]
[JsonSerializable(typeof(CliInvokeMeta))]
[JsonSerializable(typeof(CliErrorPayload))]
[JsonSerializable(typeof(ServerHostDescriptor))]
[JsonSerializable(typeof(JsonObject))]
[JsonSerializable(typeof(JsonArray))]
[JsonSerializable(typeof(JsonElement))]
internal partial class CliJsonContext : JsonSerializerContext
{
}

internal static class CliJson
{
    public static readonly JsonSerializerOptions Compact = CreateOptions(indented: false);
    public static readonly JsonSerializerOptions Pretty = CreateOptions(indented: true);

    private static JsonSerializerOptions CreateOptions(bool indented)
    {
        return new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            PropertyNameCaseInsensitive = true,
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
            Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
            WriteIndented = indented,
            TypeInfoResolver = JsonTypeInfoResolver.Combine(CliJsonContext.Default, CliProtocolJsonContext.Default)
        };
    }

    public static JsonSerializerOptions GetOptions(bool pretty) => pretty ? Pretty : Compact;

    public static string Serialize<T>(T value, JsonTypeInfo<T> typeInfo, bool pretty = false)
    {
        using MemoryStream ms = new();
        using (Utf8JsonWriter writer = new(ms, new JsonWriterOptions
        {
            Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
            Indented = pretty
        }))
        {
            JsonSerializer.Serialize(writer, value, typeInfo);
        }

        return Encoding.UTF8.GetString(ms.ToArray());
    }

    public static string SerializeNode(JsonNode? node, bool pretty = false)
    {
        using MemoryStream ms = new();
        using (Utf8JsonWriter writer = new(ms, new JsonWriterOptions
        {
            Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
            Indented = pretty
        }))
        {
            if (node is null)
            {
                writer.WriteNullValue();
            }
            else
            {
                node.WriteTo(writer);
            }
        }

        return Encoding.UTF8.GetString(ms.ToArray());
    }

    public static string SerializeElement(JsonElement element, bool pretty = false)
    {
        using MemoryStream ms = new();
        using (Utf8JsonWriter writer = new(ms, new JsonWriterOptions
        {
            Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
            Indented = pretty
        }))
        {
            element.WriteTo(writer);
        }

        return Encoding.UTF8.GetString(ms.ToArray());
    }

    public static JsonElement ToJsonElement(JsonObject obj)
    {
        string raw = SerializeNode(obj, pretty: false);
        using JsonDocument doc = JsonDocument.Parse(raw);
        return doc.RootElement.Clone();
    }
}
