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
    public string? Instruction { get; set; }
    public string? RepoId { get; set; }
    public string? RetryMode { get; set; }
    public string? WorkflowRetryMode { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class CliWorkflowDelegateRequest
{
    public string? Workflow { get; set; }
    public string? WorkflowId { get; set; }
    public string? RepoId { get; set; }
    public string? ParentRunId { get; set; }
    public Dictionary<string, string>? With { get; set; }
    public Dictionary<string, string>? Inputs { get; set; }
    public long? BudgetTokens { get; set; }
    public long? MaxTokens { get; set; }
    public decimal? BudgetCost { get; set; }
    public decimal? MaxCostUsd { get; set; }
    public string? DispatchMode { get; set; }
    public bool AllowDirtyInPlace { get; set; }
    public string? AdapterName { get; set; }
    public string? Model { get; set; }
    public string? SessionId { get; set; }
    public string? CreatorSessionId { get; set; }
    public string? CreatorAdapterName { get; set; }
    public int? TimeoutSeconds { get; set; }
}

public sealed class CliWorkflowDelegateCancelRequest
{
    public string? Reason { get; set; }
}

public sealed class CliWorkflowRetryStepRequest
{
    public string? StepId { get; set; }
    public string? Reason { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class CliWorkflowResolveApprovalRequest
{
    public bool Approved { get; set; }
    public string? Note { get; set; }
    public List<string>? ApprovedScopes { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class CliWorkflowSteerRequest
{
    public string Message { get; set; } = string.Empty;
    public bool Live { get; set; }
}

public sealed class CliOrchestratorTokenEntryDto
{
    public string Token { get; set; } = string.Empty;
    public string? RepoId { get; set; }
    public long? TaskId { get; set; }
    public string? RunId { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; }
}

public sealed class CliOrchestratorTokenStoreDto
{
    public Dictionary<string, List<CliOrchestratorTokenEntryDto>> BySession { get; set; } = new(StringComparer.OrdinalIgnoreCase);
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

/// <summary>
/// 轻量用户配置投影（仅含 ServerHost/ServerPort），供 CLI 启动寻址零反射反序列化，不耦合 Core UserBoardConfig。
/// </summary>
public sealed class UserConfigLiteDto
{
    public string? ServerHost { get; set; }
    public int? ServerPort { get; set; }
}

/// <summary>
/// 服务端主动重启/关闭短生命周期状态文件（lifecycle-state.json）共享 Wire DTO。
/// </summary>
public class LifecycleStateDto
{
    public string Action { get; set; } = string.Empty;
    public string Token { get; set; } = string.Empty;
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset ExpiresAtUtc { get; set; }
}

/// <summary>
/// 自动更新互斥锁文件（updates/updating.lock）共享 Wire DTO。
/// </summary>
public class UpdateLockDto
{
    public string Token { get; set; } = string.Empty;
    public DateTimeOffset StartedAtUtc { get; set; }
    public DateTimeOffset ExpiresAtUtc { get; set; }
    public string TargetVersion { get; set; } = string.Empty;
}

/// <summary>
/// Antigravity 握手请求共享 Wire DTO（服务端可扩展携带模型列表）。
/// </summary>
public class AntigravityHandshakeRequestDto
{
    public string LsAddress { get; set; } = string.Empty;
    public string CsrfToken { get; set; } = string.Empty;
    public string? ProjectId { get; set; }
    public string? EnvironmentId { get; set; }
}

/// <summary>
/// 系统状态响应（GET /api/system/status）共享 Wire DTO。
/// </summary>
public class SystemStatusLiteDto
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

[JsonSourceGenerationOptions(
    PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase,
    DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
    PropertyNameCaseInsensitive = true)]
[JsonSerializable(typeof(CliInvokeRequest))]
[JsonSerializable(typeof(CliRetryTaskRequest))]
[JsonSerializable(typeof(CliWorkflowDelegateRequest))]
[JsonSerializable(typeof(CliWorkflowDelegateCancelRequest))]
[JsonSerializable(typeof(CliWorkflowRetryStepRequest))]
[JsonSerializable(typeof(CliWorkflowResolveApprovalRequest))]
[JsonSerializable(typeof(CliWorkflowSteerRequest))]
[JsonSerializable(typeof(CliOrchestratorTokenEntryDto))]
[JsonSerializable(typeof(CliOrchestratorTokenStoreDto))]
[JsonSerializable(typeof(CliInvokeMeta))]
[JsonSerializable(typeof(CliErrorPayload))]
[JsonSerializable(typeof(CliInvokeResponse))]
[JsonSerializable(typeof(ServerHostDescriptor))]
[JsonSerializable(typeof(UserConfigLiteDto))]
[JsonSerializable(typeof(LifecycleStateDto))]
[JsonSerializable(typeof(UpdateLockDto))]
[JsonSerializable(typeof(AntigravityHandshakeRequestDto))]
[JsonSerializable(typeof(SystemStatusLiteDto))]
[JsonSerializable(typeof(CliCapabilitiesSchemaResponse))]
[JsonSerializable(typeof(CliCommandSchemaDescriptor))]
[JsonSerializable(typeof(CliClosedParameterSchema))]
[JsonSerializable(typeof(CliParameterPropertySchema))]
[JsonSerializable(typeof(CliErrorCodeDescriptor))]
public partial class CliProtocolJsonContext : JsonSerializerContext
{
}
