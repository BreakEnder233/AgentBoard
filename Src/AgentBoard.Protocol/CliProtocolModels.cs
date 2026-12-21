using System.Text.Json;
using System.Text.Json.Serialization;

namespace AgentBoard.Protocol;

public sealed class CliInvokeRequest
{
    public string Tool { get; set; } = string.Empty;
    public JsonElement? Args { get; set; }
    public string? RepoId { get; set; }
    public long? TaskId { get; set; }
}

public sealed class CliInvokeMeta
{
    public string? RepoId { get; set; }
    public long? BoundTaskId { get; set; }
    public long ElapsedMs { get; set; }
    public string? BootId { get; set; }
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
[JsonSerializable(typeof(CliInvokeMeta))]
[JsonSerializable(typeof(CliErrorPayload))]
[JsonSerializable(typeof(CliInvokeResponse))]
[JsonSerializable(typeof(ServerHostDescriptor))]
public partial class CliProtocolJsonContext : JsonSerializerContext
{
}
