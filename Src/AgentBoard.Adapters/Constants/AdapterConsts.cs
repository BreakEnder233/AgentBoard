namespace AgentBoard.Adapters.Constants;

public static class AdapterConsts
{
    public const string ADAPTER_ANTIGRAVITY = "antigravity";
    public const string ADAPTER_CLAUDE_CODE = "claude-code";
    public const string ADAPTER_CODEX = "codex";

    public const string ENV_ANTIGRAVITY_LS_ADDRESS = "ANTIGRAVITY_LS_ADDRESS";
    public const string ENV_ANTIGRAVITY_CSRF_TOKEN = "ANTIGRAVITY_CSRF_TOKEN";
    public const string ENV_ANTIGRAVITY_PROJECT_ID = "ANTIGRAVITY_PROJECT_ID";

    public const string HEADER_CONNECT_PROTOCOL_VERSION = "Connect-Protocol-Version";
    public const string HEADER_CONNECT_PROTOCOL_VALUE = "1";
    public const string HEADER_ANTIGRAVITY_CSRF = "x-antigravity-csrf-token";

    public const string PATH_CREATE_CONVERSATION = "/product.v1.ConversationService/CreateConversation";
    public const string PATH_LIST_CONVERSATIONS = "/product.v1.ConversationService/ListConversations";
    public const string PATH_GET_CONVERSATION = "/product.v1.ConversationService/GetConversation";
    public const string PATH_UPDATE_CONVERSATION = "/product.v1.ConversationService/UpdateConversation";
    public const int LIST_CONVERSATIONS_PAGE_SIZE = 100;
    public const int LIST_CONVERSATIONS_MAX_PAGES = 5;
    public const int LIST_SUBAGENTS_PAGE_SIZE = 50;

    public const string TAG_AGENT_BOARD = "agentboard";
    public const string TAG_PLAN_ONLY = "plan-only";
    public const string TAG_AUTO_IMPL = "auto-implement";
    public const string TAG_MERGED = "merged";
    public const string MERGED_TITLE_PREFIX = "[已合入] ";

    public const int HTTP_TIMEOUT_SECONDS = 30;
}
