namespace AgentBoard.Core.Extensions;

/// <summary>
/// 声明式受控扩展协议（agentboard.extensions/1）常量与安全白名单边界。
/// </summary>
public static class ExtensionProtocolConsts
{
    public const string PROTOCOL_VERSION = "agentboard.extensions/1";

    public const int MAX_SCHEMA_DEPTH = 5;
    public const int MAX_PARAMETER_COUNT = 48;
    public const int MIN_COMMANDS_PER_EXTENSION = 1;
    public const int MAX_COMMANDS_PER_EXTENSION = 16;
    public const int MAX_ENUM_ITEMS = 64;
    public static readonly TimeSpan PLAN_TTL = TimeSpan.FromMinutes(15);

    // 扩展类型白名单
    public const string KIND_READ_ONLY_ANALYZER = "read_only_analyzer";
    public const string KIND_CHECK_PRESET_BRIDGE = "check_preset_bridge";
    public const string KIND_REPORT_EXPORTER = "report_exporter";

    public static IReadOnlySet<string> AllowedKinds { get; } = new HashSet<string>(StringComparer.Ordinal)
    {
        KIND_READ_ONLY_ANALYZER,
        KIND_CHECK_PRESET_BRIDGE,
        KIND_REPORT_EXPORTER
    };

    // 权限白名单（最小权限原则；严禁声明任意 Shell/进程权限）
    public const string PERM_TASKS_READ = "tasks.read";
    public const string PERM_GOVERNANCE_READ = "governance.read";
    public const string PERM_KNOWLEDGE_READ = "knowledge.read";
    public const string PERM_CHECK_PRESET_INVOKE = "check_preset.invoke";
    public const string PERM_STORAGE_EXPORT = "storage.export";

    public static IReadOnlySet<string> AllowedPermissions { get; } = new HashSet<string>(StringComparer.Ordinal)
    {
        PERM_TASKS_READ,
        PERM_GOVERNANCE_READ,
        PERM_KNOWLEDGE_READ,
        PERM_CHECK_PRESET_INVOKE,
        PERM_STORAGE_EXPORT
    };

    // 内置纯 C# 处理器白名单
    public const string HANDLER_REPO_HEALTH_AUDIT = "builtin:repo-health-audit";
    public const string HANDLER_DELIVERY_MANIFEST = "builtin:delivery-manifest";
    public const string HANDLER_TASK_DELIVERY_SUMMARY = "builtin:task-delivery-summary";
    public const string HANDLER_CHECK_PRESET = "check_preset";
    public const string HANDLER_REPORT_EXPORT = "report_export";

    public static IReadOnlySet<string> AllowedHandlers { get; } = new HashSet<string>(StringComparer.Ordinal)
    {
        HANDLER_REPO_HEALTH_AUDIT,
        HANDLER_DELIVERY_MANIFEST,
        HANDLER_TASK_DELIVERY_SUMMARY,
        HANDLER_CHECK_PRESET,
        HANDLER_REPORT_EXPORT
    };

    // 严禁在清单或命令定义中出现任何尝试注入任意 Shell / 脚本 / 二进制执行的字段
    public static IReadOnlySet<string> ForbiddenManifestKeys { get; } = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
    {
        "shell",
        "shellCommand",
        "commandLine",
        "cmdline",
        "exec",
        "executable",
        "binary",
        "script",
        "installScript",
        "postInstall",
        "preInstall",
        "eval",
        "cmd",
        "bash",
        "powershell",
        "pwsh"
    };

    // 封闭 JSON Schema 禁用关键字（防止远程 $ref / ReDoS 正则 / 开放组合语义绕过静态分析）
    public static IReadOnlySet<string> ForbiddenSchemaKeywords { get; } = new HashSet<string>(StringComparer.Ordinal)
    {
        "$ref",
        "$dynamicRef",
        "$defs",
        "definitions",
        "pattern",
        "patternProperties",
        "oneOf",
        "anyOf",
        "allOf",
        "not",
        "if",
        "then",
        "else",
        "dependentSchemas",
        "dependentRequired",
        "additionalItems",
        "unevaluatedProperties",
        "unevaluatedItems"
    };

    public static IReadOnlySet<string> AllowedSchemaKeywords { get; } = new HashSet<string>(StringComparer.Ordinal)
    {
        "type",
        "title",
        "description",
        "properties",
        "required",
        "additionalProperties",
        "default",
        "enum",
        "minimum",
        "maximum",
        "minLength",
        "maxLength",
        "minItems",
        "maxItems",
        "items"
    };

    public static IReadOnlySet<string> AllowedSchemaTypes { get; } = new HashSet<string>(StringComparer.Ordinal)
    {
        "object",
        "string",
        "integer",
        "number",
        "boolean",
        "array"
    };

    // 标准作业状态机（四态推进 + 四终态）
    public const string STATUS_CHECKING = "checking";
    public const string STATUS_QUEUED = "queued";
    public const string STATUS_RUNNING = "running";
    public const string STATUS_PUBLISHING = "publishing";
    public const string STATUS_SUCCEEDED = "succeeded";
    public const string STATUS_VERIFICATION_FAILED = "verification_failed";
    public const string STATUS_FAILED = "failed";
    public const string STATUS_CANCELLED = "cancelled";

    // 错误码（与 AgentBoard.Protocol.CliErrorCodes 严格一致）
    public const string ERR_FORBIDDEN = "EXTENSION_FORBIDDEN";
    public const string ERR_INVALID_INPUT = "EXTENSION_INVALID_INPUT";
    public const string ERR_PLAN_EXPIRED = "EXTENSION_PLAN_EXPIRED";
    public const string ERR_IDEMPOTENCY_CONFLICT = "IDEMPOTENCY_KEY_CONFLICT";
    public const string ERR_STALE_REVISION = "STALE_REVISION";
    public const string ERR_NOT_FOUND = "NOT_FOUND";
}
