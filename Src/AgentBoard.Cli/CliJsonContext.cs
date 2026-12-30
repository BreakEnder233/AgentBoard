using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using System.Text.Json.Serialization.Metadata;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

internal sealed class AgEnvSyncCacheDto
{
    public string EnvHash { get; set; } = string.Empty;
    public string ServerUrl { get; set; } = string.Empty;
    public string? BootId { get; set; }
    public DateTimeOffset SyncedAtUtc { get; set; }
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
[JsonSerializable(typeof(AgEnvSyncCacheDto))]
[JsonSerializable(typeof(SyncEnvResultDto))]
[JsonSerializable(typeof(VersionInfoDto))]
[JsonSerializable(typeof(CliInvokeRequest))]
[JsonSerializable(typeof(CliRetryTaskRequest))]
[JsonSerializable(typeof(CliWorkflowDelegateRequest))]
[JsonSerializable(typeof(CliWorkflowDelegateCancelRequest))]
[JsonSerializable(typeof(CliWorkflowRetryStepRequest))]
[JsonSerializable(typeof(CliWorkflowResolveApprovalRequest))]
[JsonSerializable(typeof(CliWorkflowSteerRequest))]
[JsonSerializable(typeof(CliOrchestratorTokenEntryDto))]
[JsonSerializable(typeof(CliOrchestratorTokenStoreDto))]
[JsonSerializable(typeof(CliInvokeResponse))]
[JsonSerializable(typeof(CliInvokeMeta))]
[JsonSerializable(typeof(CliErrorPayload))]
[JsonSerializable(typeof(ServerHostDescriptor))]
[JsonSerializable(typeof(CliCapabilitiesSchemaResponse))]
[JsonSerializable(typeof(CliCommandSchemaDescriptor))]
[JsonSerializable(typeof(CliClosedParameterSchema))]
[JsonSerializable(typeof(CliParameterPropertySchema))]
[JsonSerializable(typeof(CliErrorCodeDescriptor))]
[JsonSerializable(typeof(JsonObject))]
[JsonSerializable(typeof(JsonArray))]
[JsonSerializable(typeof(JsonElement))]
internal partial class CliJsonContext : JsonSerializerContext
{
}

internal static class CliJson
{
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
