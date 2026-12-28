using AgentBoard.Protocol;

namespace AgentBoard.Adapters.Constants;

public static class AdapterConsts
{
    public const string ADAPTER_ANTIGRAVITY = "antigravity";
    public const string ADAPTER_PASEO = "paseo";
    public const string ADAPTER_CLAUDE_CODE = "claude-code";
    public const string ADAPTER_CODEX = "codex";

    public const string PASEO_DEFAULT_PROVIDER = "antigravity";
    public const string PASEO_DEFAULT_MODEL_PRO = "gemini-4-neon";
    public const string PASEO_DEFAULT_MODEL_FLASH = "gemini-4-hydrogen";
    public const string PASEO_DEFAULT_MODEL_FLASH_LITE = "gemini-4-hydrogen";
    public const string PASEO_DEFAULT_MODE = "full-access";
    /// <summary>
    /// 保留的历史只读模式常量（仅用于向后兼容与负向断言）；当前 Paseo 全量会话统一使用
    /// <see cref="PASEO_DEFAULT_MODE"/>（<c>full-access</c>）启动，配合只读提示词约束与服务端 6-VCS 工作区树指纹强校验。
    /// </summary>
    public const string PASEO_READ_ONLY_MODE = "plan";
    public const string PASEO_TASK_LABEL_KEY = "agentboard_task";
    public const string PASEO_SOURCE_LABEL_KEY = "agentboard_source";
    public const string PASEO_SOURCE_LABEL_VALUE = "agentboard";
    public const string PASEO_MERGED_LABEL_KEY = "agentboard_merged";
    public const string PASEO_REPO_LABEL_KEY = "agentboard_repo";
    public const string PASEO_PROFILE_LABEL_KEY = "agentboard_profile";
    public const string PASEO_READ_ONLY_LABEL_KEY = "read_only";
    public const string PASEO_READ_ONLY_KIND_LABEL_KEY = "read_only_kind";
    public const string PASEO_DELEGATION_RUN_LABEL_KEY = "agentboard_wfd_run";
    public const string PASEO_DELEGATION_ROOT_LABEL_KEY = "agentboard_wfd_root";
    public const string PASEO_DELEGATION_DEPTH_LABEL_KEY = "agentboard_wfd_depth";
    public const string PASEO_DELEGATION_WORKSPACE_MARKER_PREFIX = "[WFD-ROOT:";

    public const string ENV_AGENTBOARD_REPO_ID = ProtocolConsts.ENV_REPO_ID;
    public const string ENV_AGENTBOARD_TASK_ID = ProtocolConsts.ENV_TASK_ID;
    public const string ENV_AGENTBOARD_SESSION_ID = ProtocolConsts.ENV_SESSION_ID;
    public const string ENV_AGENTBOARD_ROLE = ProtocolConsts.ENV_ROLE;
    public const string ENV_AGENTBOARD_TOOL_PROFILE = ProtocolConsts.ENV_TOOL_PROFILE;
    public const string ENV_AGENTBOARD_SERVER_URL = ProtocolConsts.ENV_SERVER_URL;
    public const string ENV_AGENTBOARD_WORKFLOW_RUN_ID = "AGENTBOARD_WORKFLOW_RUN_ID";
    public const string ENV_AGENTBOARD_ROOT_RUN_ID = "AGENTBOARD_ROOT_RUN_ID";
    public const string ENV_AGENTBOARD_PARENT_RUN_ID = "AGENTBOARD_PARENT_RUN_ID";
    public const string ENV_AGENTBOARD_DELEGATION_DEPTH = "AGENTBOARD_DELEGATION_DEPTH";

    public const string ERROR_ANTIGRAVITY_REPO_MISMATCH = "ANTIGRAVITY_REPO_MISMATCH";
    public const string TOOL_PROFILE_WORKER = ProtocolConsts.ROLE_WORKER;
    public const string ENV_ANTIGRAVITY_CONVERSATION_ID = ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID;
    public const string ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID = ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID;
    public const int PASEO_COMMAND_TIMEOUT_SECONDS = 30;
    public const int PASEO_DAEMON_PROBE_CACHE_SECONDS = 5;
    public const int PASEO_MODEL_CACHE_SECONDS = 60;
    public const int PASEO_CMD_PROMPT_SAFE_LENGTH = 2000;
    public const int CLI_WINDOWS_SAFE_COMMAND_LINE_LENGTH = 24_000;
    public const int CLI_POSIX_SAFE_PROMPT_UTF8_BYTES = 96 * 1024;

    public const string ENV_ANTIGRAVITY_LS_ADDRESS = ProtocolConsts.ENV_ANTIGRAVITY_LS_ADDRESS;
    public const string ENV_ANTIGRAVITY_CSRF_TOKEN = ProtocolConsts.ENV_ANTIGRAVITY_CSRF_TOKEN;
    public const string ENV_ANTIGRAVITY_PROJECT_ID = ProtocolConsts.ENV_ANTIGRAVITY_PROJECT_ID;
    public const string ENV_PASEO_AGENT_ID = ProtocolConsts.ENV_PASEO_AGENT_ID;
    public const string ENV_PASEO_WORKSPACE_ID = ProtocolConsts.ENV_PASEO_WORKSPACE_ID;
    public const string ENV_PASEO_AGENT_CWD = ProtocolConsts.ENV_PASEO_AGENT_CWD;

    public const string HEADER_CONNECT_PROTOCOL_VERSION = "Connect-Protocol-Version";
    public const string HEADER_CONNECT_PROTOCOL_VALUE = "1";
    public const string HEADER_ANTIGRAVITY_CSRF = "x-antigravity-csrf-token";

    public const string PATH_CREATE_CONVERSATION = "/product.v1.ConversationService/CreateConversation";
    public const string PATH_LIST_CONVERSATIONS = "/product.v1.ConversationService/ListConversations";
    public const string PATH_GET_CONVERSATION = "/product.v1.ConversationService/GetConversation";
    public const string PATH_UPDATE_CONVERSATION = "/product.v1.ConversationService/UpdateConversation";
    public const string PATH_SEND_CONVERSATION_MESSAGE = "/product.v1.ConversationService/SendMessage";
    public const int LIST_CONVERSATIONS_PAGE_SIZE = 100;
    public const int LIST_CONVERSATIONS_MAX_PAGES = 5;
    public const int LIST_SUBAGENTS_PAGE_SIZE = 50;

    public const string TAG_AGENT_BOARD = "agentboard";
    public const string TAG_PLAN_ONLY = "plan-only";
    public const string TAG_AUTO_IMPL = "auto-implement";
    public const string TAG_MANUAL_ASSIST = "manual-assist";
    public const string TAG_MERGED = "merged";
    public const string MERGED_TITLE_PREFIX = "[已合入] ";

    public const int HTTP_TIMEOUT_SECONDS = 30;

    public const string REMOTE_BRIDGE_STORE_FILE_NAME = "adapter-bridges.json";
    public const string REMOTE_BRIDGE_HTTP_CLIENT_NAME = "agentboard-remote-bridge";
    public const int REMOTE_BRIDGE_PROBE_TIMEOUT_SECONDS = 3;
    public const string REMOTE_BRIDGE_ADAPTER_NAME_PATTERN = "^[a-z0-9][a-z0-9-_]{1,47}$";
    public const string REMOTE_BRIDGE_PATH_HEALTH = "/health";
    public const string REMOTE_BRIDGE_PATH_SESSIONS = "/sessions";
    public const string REMOTE_BRIDGE_PATH_SESSION_USAGE_SUFFIX = "/usage";
    public const string REMOTE_BRIDGE_MODEL_SOURCE = "remote-bridge";

    public const string DISPLAY_NAME_ANTIGRAVITY = "Antigravity";
    public const string DISPLAY_NAME_PASEO = "Paseo";
    public const string DISPLAY_NAME_CLAUDE_CODE = "Claude Code";
    public const string DISPLAY_NAME_CODEX = "Codex";

    public const string PROMPT_FILE_READ_TOOL_ANTIGRAVITY = "read_file";
    public const string PROMPT_FILE_READ_TOOL_GENERIC = "文件读取工具";
}
