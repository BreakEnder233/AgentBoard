using System.Text.Json;
using System.Text.Json.Serialization;

namespace AgentBoard.Core.Extensions;

public enum ExtensionLayer
{
    Repo,
    Global,
    Builtin
}

public sealed class ExtensionManifest
{
    public string Protocol { get; set; } = ExtensionProtocolConsts.PROTOCOL_VERSION;
    public string Id { get; set; } = string.Empty;
    public string Version { get; set; } = "1.0.0";
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Kind { get; set; } = ExtensionProtocolConsts.KIND_READ_ONLY_ANALYZER;
    public List<string> Permissions { get; set; } = [];
    public List<ExtensionCommandSpec> Commands { get; set; } = [];
}

public sealed class ExtensionCommandSpec
{
    public string Name { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Handler { get; set; } = string.Empty;
    public string? CheckPreset { get; set; }
    public string? ReportFormat { get; set; }
    public bool RequiresTask { get; set; }
    public JsonElement InputSchema { get; set; }
}

public sealed class DiscoveredExtension
{
    public string Ref { get; init; } = string.Empty;
    public string Id { get; init; } = string.Empty;
    public ExtensionLayer Layer { get; init; }
    public string? SourcePath { get; init; }
    public string ManifestSha256 { get; init; } = string.Empty;
    public ExtensionManifest Manifest { get; init; } = new();
    public bool Shadowed { get; init; }
    public string? ShadowedByRef { get; init; }
}

public sealed class ExtensionDiscoveryIssue
{
    public ExtensionLayer Layer { get; init; }
    public string SourcePath { get; init; } = string.Empty;
    public string Code { get; init; } = ExtensionProtocolConsts.ERR_INVALID_INPUT;
    public string Message { get; init; } = string.Empty;
}

public sealed class ExtensionDiscoverySnapshot
{
    public IReadOnlyList<DiscoveredExtension> Active { get; init; } = [];
    public IReadOnlyList<DiscoveredExtension> All { get; init; } = [];
    public IReadOnlyList<ExtensionDiscoveryIssue> Issues { get; init; } = [];
}

public sealed class ExtensionPlanRequest
{
    public string ExtensionRef { get; set; } = string.Empty;
    public string Command { get; set; } = string.Empty;
    public JsonElement? Input { get; set; }
    public long? TaskId { get; set; }
    public long? IfRevision { get; set; }
}

public sealed class ExtensionPlanRecord
{
    public string Protocol { get; set; } = ExtensionProtocolConsts.PROTOCOL_VERSION;
    public string PlanId { get; set; } = string.Empty;
    public string Signature { get; set; } = string.Empty;
    public string RepoId { get; set; } = string.Empty;
    public string ExtensionRef { get; set; } = string.Empty;
    public string ExtensionId { get; set; } = string.Empty;
    public string ExtensionVersion { get; set; } = string.Empty;
    public string ExtensionKind { get; set; } = string.Empty;
    public string ManifestSha256 { get; set; } = string.Empty;
    public string Command { get; set; } = string.Empty;
    public List<string> Permissions { get; set; } = [];
    public JsonElement NormalizedInput { get; set; }
    public long? TaskId { get; set; }
    public long? IfRevision { get; set; }
    public long? TaskRevisionAtPlan { get; set; }
    public string PreviewSummary { get; set; } = string.Empty;
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset ExpiresAtUtc { get; set; }
}

public sealed class ExtensionRunRequest
{
    public string PlanId { get; set; } = string.Empty;
    public string Key { get; set; } = string.Empty;
}

public sealed class ExtensionArtifactDescriptor
{
    public string Path { get; set; } = string.Empty;
    public string RelativePath { get; set; } = string.Empty;
    public long Size { get; set; }
    public string Sha256 { get; set; } = string.Empty;
    public string ContentType { get; set; } = "application/json";
}

public sealed class ExtensionJobRecord
{
    public string Protocol { get; set; } = ExtensionProtocolConsts.PROTOCOL_VERSION;
    public string JobId { get; set; } = string.Empty;
    public string PlanId { get; set; } = string.Empty;
    public string PlanSignature { get; set; } = string.Empty;
    public string IdempotencyKey { get; set; } = string.Empty;
    public string RepoId { get; set; } = string.Empty;
    public string ExtensionRef { get; set; } = string.Empty;
    public string ExtensionId { get; set; } = string.Empty;
    public string Command { get; set; } = string.Empty;
    public long? TaskId { get; set; }
    public string Status { get; set; } = ExtensionProtocolConsts.STATUS_CHECKING;
    public List<string> StatusHistory { get; set; } = [];
    public bool Terminal { get; set; }
    public bool Passed { get; set; }
    public bool? StateChanged { get; set; }
    public bool Replayed { get; set; }
    public bool? Verified { get; set; }
    public string Summary { get; set; } = string.Empty;
    public JsonElement? Output { get; set; }
    public List<ExtensionArtifactDescriptor> Artifacts { get; set; } = [];
    public string? ErrorCode { get; set; }
    public string? ErrorMessage { get; set; }
    public DateTimeOffset CreatedAtUtc { get; set; }
    public DateTimeOffset? CompletedAtUtc { get; set; }
}

public sealed class ExtensionArtifactVerification
{
    public string Path { get; set; } = string.Empty;
    public string RelativePath { get; set; } = string.Empty;
    public bool Exists { get; set; }
    public long ExpectedSize { get; set; }
    public long? ActualSize { get; set; }
    public string ExpectedSha256 { get; set; } = string.Empty;
    public string? ActualSha256 { get; set; }
    public bool Verified { get; set; }
    public string? MismatchReason { get; set; }
}

public sealed class ExtensionVerifyResult
{
    public string Protocol { get; set; } = ExtensionProtocolConsts.PROTOCOL_VERSION;
    public string JobId { get; set; } = string.Empty;
    public string IdempotencyKey { get; set; } = string.Empty;
    public string ExtensionRef { get; set; } = string.Empty;
    public string Command { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public bool Verified { get; set; }
    public string Summary { get; set; } = string.Empty;
    public List<ExtensionArtifactVerification> Artifacts { get; set; } = [];
    public DateTimeOffset VerifiedAtUtc { get; set; }
}

public sealed class ExtensionException : Exception
{
    public ExtensionException(
        string code,
        string message,
        int httpStatusCode,
        object? details = null)
        : base(message)
    {
        Code = code;
        HttpStatusCode = httpStatusCode;
        Details = details;
    }

    public string Code { get; }
    public int HttpStatusCode { get; }
    public object? Details { get; }

    public object ToPayload() => new
    {
        code = Code,
        error = $"[{Code}] {Message}",
        message = Message,
        details = Details
    };

    public static ExtensionException Forbidden(string message, object? details = null) =>
        new(ExtensionProtocolConsts.ERR_FORBIDDEN, message, 403, details);

    public static ExtensionException InvalidInput(string message, object? details = null) =>
        new(ExtensionProtocolConsts.ERR_INVALID_INPUT, message, 400, details);

    public static ExtensionException PlanExpired(string message, object? details = null) =>
        new(ExtensionProtocolConsts.ERR_PLAN_EXPIRED, message, 409, details);

    public static ExtensionException KeyConflict(string message, object? details = null) =>
        new(ExtensionProtocolConsts.ERR_IDEMPOTENCY_CONFLICT, message, 409, details);

    public static ExtensionException StaleRevision(string message, object? details = null) =>
        new(ExtensionProtocolConsts.ERR_STALE_REVISION, message, 409, details);

    public static ExtensionException NotFound(string message, object? details = null) =>
        new(ExtensionProtocolConsts.ERR_NOT_FOUND, message, 404, details);
}
