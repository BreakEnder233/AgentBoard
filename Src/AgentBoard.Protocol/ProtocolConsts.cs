using System.Security.Cryptography;
using System.Text;

namespace AgentBoard.Protocol;

/// <summary>
/// 跨 AgentBoard.Server 与 AgentBoard.Cli 共享的协议常量（零外部依赖、NativeAOT 友好）。
/// </summary>
public static class ProtocolConsts
{
    // 协作协议版本标识
    public const string COLLAB_PROTOCOL_VERSION = "agentboard.collab/1";
    public const string IDEMPOTENCY_KEY_PATTERN = "^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$";

    // HTTP 请求/响应头
    public const string HEADER_PROTOCOL = "X-AgentBoard-Protocol";
    public const string HEADER_IF_REVISION = "X-AgentBoard-If-Revision";
    public const string HEADER_IDEMPOTENCY_KEY = "X-AgentBoard-Idempotency-Key";
    public const string HEADER_BRIEF = "X-AgentBoard-Brief";
    public const string HEADER_REPO = "X-AgentBoard-Repo";
    public const string HEADER_TASK = "X-AgentBoard-Task";
    public const string HEADER_SESSION = "X-AgentBoard-Session";
    public const string HEADER_ROOT_SESSION = "X-AgentBoard-Root-Session";
    public const string HEADER_ADAPTER = "X-AgentBoard-Adapter";
    public const string HEADER_ORCHESTRATOR_TOKEN = "X-AgentBoard-Orchestrator-Token";
    public const string HEADER_UI_TOKEN = "X-AgentBoard-Ui-Token";
    public const string HEADER_CWD = "X-AgentBoard-Cwd";
    public const string HEADER_ROLE = "X-AgentBoard-Role";
    public const string HEADER_TOOL_PROFILE = "X-AgentBoard-Tool-Profile";
    public const string HEADER_MCP_MODE = "X-AgentBoard-Mcp-Mode";
    public const string HEADER_CLIENT = "X-AgentBoard-Client";
    public const string HEADER_BOOT_ID = "X-AgentBoard-Boot-Id";
    public const string HEADER_MCP_SESSION = "Mcp-Session-Id";

    // UTF-8 百分号编码 Query 参数名（承载含非 ASCII 路径等上下文）
    public const string QUERY_REPO = "repo";
    public const string QUERY_REPO_ID = "repoId";
    public const string QUERY_TASK_ID = "taskId";
    public const string QUERY_SESSION_ID = "sessionId";
    public const string QUERY_ROOT_SESSION_ID = "rootSessionId";
    public const string QUERY_ADAPTER = "adapter";
    public const string QUERY_CWD = "cwd";
    public const string QUERY_ROLE = "role";
    public const string QUERY_PROFILE = "profile";
    public const string QUERY_MCP_MODE = "mode";

    // 核心端点路径
    public const string ROUTE_CLI_INVOKE = "/api/cli/invoke";
    public const string ROUTE_CLI_SCHEMA = "/api/cli/schema";
    public const string ROUTE_CLI_TASKS_PREFIX = "/api/cli/tasks";
    public const string ROUTE_CLI_TASK_RETRY_TEMPLATE = "/api/cli/tasks/{taskId:long}/retry";
    public const string ROUTE_CLI_WF_DELEGATIONS = "/api/cli/workflows/delegations";
    public const string ROUTE_CLI_WF_DELEGATION_CANCEL_TEMPLATE = "/api/cli/workflows/delegations/{runId}/cancel";
    public const string ROUTE_WF_DELEGATIONS = "/api/workflows/delegations";
    public const string ROUTE_WF_RUNS_PREFIX = "/api/workflows/runs";
    public const string ROUTE_MCP = "/mcp";
    public const string ROUTE_SYSTEM_STATUS = "/api/system/status";
    public const string ROUTE_ATTACHMENTS = "/api/attachments";
    public const string ROUTE_ANTIGRAVITY_HANDSHAKE = "/api/adapters/antigravity/handshake";

    // 默认连接与用户目录文件契约
    public const string DEFAULT_HOST = "127.0.0.1";
    public const int DEFAULT_PORT = 18490;
    public const string USER_CONFIG_FILE_NAME = "user-config.json";
    public const string ORCHESTRATOR_TOKENS_FILE_NAME = "orchestrator-tokens.json";
    public const string UI_SESSION_COOKIE_NAME = "ab_ui_session";
    public const string ORCHESTRATOR_TOKEN_PREFIX = "abt_";
    public const string SERVER_HOST_FILE_NAME = "server-host.json";
    public const string LIFECYCLE_STATE_FILE_NAME = "lifecycle-state.json";
    public const string DAEMON_START_LOCK_FILE_NAME = ".daemon-start.lock";
    public const string AG_ENV_SYNC_CACHE_FILE_NAME = ".ag-env-sync.json";
    public const string UPDATES_SUBDIR = "updates";
    public const string UPDATING_LOCK_FILE_NAME = "updating.lock";
    public const string LIFECYCLE_ACTION_RESTARTING = "Restarting";
    public const string LIFECYCLE_ACTION_SHUTTING_DOWN = "ShuttingDown";

    // 环境变量常量
    public const string ENV_SERVER_URL = "AGENTBOARD_SERVER_URL";
    public const string ENV_SERVER_BIN = "AGENTBOARD_SERVER_BIN";
    public const string ENV_USER_HOME = "AGENTBOARD_USER_HOME";
    public const string ENV_HOME = "AGENTBOARD_HOME";
    public const string ENV_REPO_ID = "AGENTBOARD_REPO_ID";
    public const string ENV_TASK_ID = "AGENTBOARD_TASK_ID";
    public const string ENV_SESSION_ID = "AGENTBOARD_SESSION_ID";
    public const string ENV_AGENTBOARD_ADAPTER = "AGENTBOARD_ADAPTER";
    public const string ENV_ORCHESTRATOR_TOKEN = "AGENTBOARD_ORCHESTRATOR_TOKEN";
    public const string ENV_ROLE = "AGENTBOARD_ROLE";
    public const string ENV_TOOL_PROFILE = "AGENTBOARD_TOOL_PROFILE";
    public const string ENV_MCP_MODE = "AGENTBOARD_MCP_MODE";
    public const string ENV_PASEO_AGENT_ID = "PASEO_AGENT_ID";
    public const string ENV_PASEO_WORKSPACE_ID = "PASEO_WORKSPACE_ID";
    public const string ENV_PASEO_AGENT_CWD = "PASEO_AGENT_CWD";
    public const string ENV_ANTIGRAVITY_CONVERSATION_ID = "ANTIGRAVITY_CONVERSATION_ID";
    public const string ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID = "ANTIGRAVITY_ROOT_CONVERSATION_ID";
    public const string ENV_ANTIGRAVITY_LS_ADDRESS = "ANTIGRAVITY_LS_ADDRESS";
    public const string ENV_ANTIGRAVITY_CSRF_TOKEN = "ANTIGRAVITY_CSRF_TOKEN";
    public const string ENV_ANTIGRAVITY_PROJECT_ID = "ANTIGRAVITY_PROJECT_ID";

    // 角色 / Profile / MCP 暴露模式字面量
    public const string ROLE_WORKER = "worker";
    public const string ROLE_ORCHESTRATOR = "orchestrator";
    public const string ROLE_OPS = "ops";
    public const string MCP_MODE_UI_ONLY = "ui-only";
    public const string MCP_MODE_FULL = "full";

    // 通道审批来源标识
    public const string CHANNEL_APPROVAL_SOURCE_CLI = "agent:cli";
    public const string CHANNEL_APPROVAL_SOURCE_MCP = "agent:mcp";
    public const string CHANNEL_APPROVAL_SOURCE_USER_UI = "user:ui";

    /// <summary>
    /// 判断字符串是否仅包含 HTTP Header 允许的可见 ASCII 字符（0x20..0x7E）。
    /// 非 ASCII 值（如中文路径）须改走 UTF-8 百分号编码 Query 参数传输。
    /// </summary>
    public static bool IsSafeAsciiHeaderValue(string? value)
    {
        if (string.IsNullOrEmpty(value))
        {
            return false;
        }

        foreach (char c in value)
        {
            if (c < 0x20 || c > 0x7E)
            {
                return false;
            }
        }

        return true;
    }

    /// <summary>
    /// 校验幂等执行键是否符合统一格式约束：^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$。
    /// </summary>
    public static bool IsValidIdempotencyKey(string? key)
    {
        if (string.IsNullOrEmpty(key) || key.Length > 128)
        {
            return false;
        }

        char first = key[0];
        if (!IsAsciiAlphaNumOrUnderscore(first))
        {
            return false;
        }

        for (int i = 1; i < key.Length; i++)
        {
            char c = key[i];
            if (!IsAsciiAlphaNumOrUnderscore(c) && c != '.' && c != '-')
            {
                return false;
            }
        }

        return true;
    }

    private static bool IsAsciiAlphaNumOrUnderscore(char c)
    {
        return (c >= 'A' && c <= 'Z')
            || (c >= 'a' && c <= 'z')
            || (c >= '0' && c <= '9')
            || c == '_';
    }
}

/// <summary>
/// 协调者高熵能力令牌签发、SHA-256 哈希计算与恒定时间比对辅助（NativeAOT 友好、零外部依赖）。
/// </summary>
public static class OrchestratorTokenHelper
{
    private const int TokenRandomByteLength = 32;
    private const int Sha256ByteLength = 32;

    /// <summary>
    /// 使用 256-bit 加密随机数生成 Base64Url 编码的高熵能力令牌（格式 <c>abt_&lt;base64url&gt;</c>）。
    /// </summary>
    public static string GenerateToken()
    {
        byte[] randomBytes = RandomNumberGenerator.GetBytes(TokenRandomByteLength);
        string encoded = Convert.ToBase64String(randomBytes)
            .TrimEnd('=')
            .Replace('+', '-')
            .Replace('/', '_');
        return ProtocolConsts.ORCHESTRATOR_TOKEN_PREFIX + encoded;
    }

    /// <summary>
    /// 计算明文令牌对应的 SHA-256 小写十六进制哈希，仅该哈希允许落库持久化。
    /// </summary>
    public static string ComputeHashHex(string plaintextToken)
    {
        if (string.IsNullOrWhiteSpace(plaintextToken))
        {
            throw new ArgumentException("能力令牌不能为空。", nameof(plaintextToken));
        }

        byte[] utf8Bytes = Encoding.UTF8.GetBytes(plaintextToken.Trim());
        byte[] hashBytes = SHA256.HashData(utf8Bytes);
        return Convert.ToHexStringLower(hashBytes);
    }

    /// <summary>
    /// 计算可选明文令牌的 SHA-256 小写十六进制哈希；空白输入返回 null。
    /// </summary>
    public static string? ComputeHashHexOrNull(string? plaintextToken)
    {
        return string.IsNullOrWhiteSpace(plaintextToken)
            ? null
            : ComputeHashHex(plaintextToken);
    }

    /// <summary>
    /// 一键签发明文能力令牌及其 SHA-256 十六进制哈希。
    /// </summary>
    public static (string PlaintextToken, string TokenHash) IssueToken()
    {
        string plaintext = GenerateToken();
        return (plaintext, ComputeHashHex(plaintext));
    }

    /// <summary>
    /// 使用恒定时间比较（<see cref="CryptographicOperations.FixedTimeEquals"/>）校验明文令牌与存库 SHA-256 哈希是否匹配。
    /// </summary>
    public static bool VerifyToken(string? plaintextToken, string? expectedHashHex)
    {
        if (string.IsNullOrWhiteSpace(plaintextToken) || string.IsNullOrWhiteSpace(expectedHashHex))
        {
            return false;
        }

        string trimmedExpected = expectedHashHex.Trim();
        if (trimmedExpected.Length != Sha256ByteLength * 2)
        {
            return false;
        }

        byte[] expectedHashBytes;
        try
        {
            expectedHashBytes = Convert.FromHexString(trimmedExpected);
        }
        catch (FormatException)
        {
            return false;
        }

        if (expectedHashBytes.Length != Sha256ByteLength)
        {
            return false;
        }

        byte[] actualHashBytes = SHA256.HashData(Encoding.UTF8.GetBytes(plaintextToken.Trim()));
        return CryptographicOperations.FixedTimeEquals(actualHashBytes, expectedHashBytes);
    }
}
