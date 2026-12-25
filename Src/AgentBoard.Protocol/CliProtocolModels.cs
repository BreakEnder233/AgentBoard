using System.Text.Json;
using System.Text.Json.Serialization;

namespace AgentBoard.Protocol;

public sealed class CliInvokeRequest
{
    public string Tool { get; set; } = string.Empty;
    public JsonElement? Args { get; set; }
    public string? RepoId { get; set; }
    public long? TaskId { get; set; }
    public long? IfRevision { get; set; }
    public string? IdempotencyKey { get; set; }
    public bool? Brief { get; set; }
}

public sealed class CliRetryTaskRequest
{
    public long FromTaskId { get; set; }
    public string Reason { get; set; } = string.Empty;
    public string? RepoId { get; set; }
    public string? RetryMode { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class CliInvokeMeta
{
    public string? Protocol { get; set; }
    public string? RepoId { get; set; }
    public long? BoundTaskId { get; set; }
    public long ElapsedMs { get; set; }
    public string? BootId { get; set; }
    public bool? StateChanged { get; set; }
    public bool? Replayed { get; set; }
    public long? RevisionBefore { get; set; }
    public long? RevisionAfter { get; set; }
    public bool? Verified { get; set; }
    public string? ReceiptId { get; set; }
}

public sealed class CliErrorPayload
{
    public string Code { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public JsonElement? Details { get; set; }
}

public sealed class CliInvokeResponse
{
    public bool Ok { get; set; }
    public string Tool { get; set; } = string.Empty;
    public JsonElement? Data { get; set; }
    public string? Text { get; set; }
    public CliInvokeMeta? Meta { get; set; }
    public CliErrorPayload? Error { get; set; }
}

/// <summary>
/// AOT 友好的服务端宿主描述符，供 CLI 自动发现与拉起守护进程复用。
/// </summary>
public sealed class ServerHostDescriptor
{
    public string ServerUrl { get; set; } = string.Empty;
    public string? UserHomeDirectory { get; set; }
    public string? ExecutablePath { get; set; }
    public string[] PrefixArguments { get; set; } = [];
    public string? InstallRootDirectory { get; set; }
    public string? InstallMode { get; set; }
    public string? BootId { get; set; }
}

[JsonSourceGenerationOptions(
    PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase,
    DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
    PropertyNameCaseInsensitive = true)]
[JsonSerializable(typeof(CliInvokeRequest))]
[JsonSerializable(typeof(CliRetryTaskRequest))]
[JsonSerializable(typeof(CliInvokeMeta))]
[JsonSerializable(typeof(CliErrorPayload))]
[JsonSerializable(typeof(CliInvokeResponse))]
[JsonSerializable(typeof(ServerHostDescriptor))]
[JsonSerializable(typeof(CliCapabilitiesSchemaResponse))]
[JsonSerializable(typeof(CliCommandSchemaDescriptor))]
[JsonSerializable(typeof(CliClosedParameterSchema))]
[JsonSerializable(typeof(CliParameterPropertySchema))]
[JsonSerializable(typeof(CliErrorCodeDescriptor))]
public partial class CliProtocolJsonContext : JsonSerializerContext
{
}
