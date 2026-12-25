using AgentBoard.Protocol;

namespace AgentBoard.Server.Constants;

public static class ServerConsts
{
    public const string MCP_PROTOCOL_VERSION = "2024-11-05";
    public const string MCP_SERVER_NAME = "agent-board";
    public const string MCP_SERVER_VERSION = "0.1.0";
    public const string MCP_APP_RESOURCE_URI = "ui://agentboard/board.html";
    public const string MCP_APP_MIME_TYPE = "text/html;profile=mcp-app";
    public const string COLLAB_PROTOCOL_VERSION = ProtocolConsts.COLLAB_PROTOCOL_VERSION;
    public const string ROUTE_MCP = ProtocolConsts.ROUTE_MCP;
    public const string ROUTE_CLI_INVOKE = ProtocolConsts.ROUTE_CLI_INVOKE;
    public const string ROUTE_CLI_SCHEMA = ProtocolConsts.ROUTE_CLI_SCHEMA;
    public const string ROUTE_SSE_EVENTS = "/api/events";
    public const string ROUTE_ANTIGRAVITY_HANDSHAKE = "/api/adapters/antigravity/handshake";
    public const string ROUTE_ANTIGRAVITY_PROBE = "/api/adapters/antigravity/probe";
    public const string ROUTE_ANTIGRAVITY_CONNECT = "/api/adapters/antigravity/connect";
    public const string ROUTE_ADAPTERS_ROOT = "/api/adapters";
    public const string ROUTE_ADAPTER_PROBE = "/api/adapters/{name}/probe";
    public const string ROUTE_ADAPTER_CONNECT = "/api/adapters/{name}/connect";
    public const string ROUTE_ADAPTER_REGISTER = "/api/adapters/{name}/register";
    public const string ROUTE_ADAPTER_MODELS_REFRESH = "/api/adapters/{name}/models/refresh";
    public const int SCHEDULER_POLL_SECONDS = 3;
    public const int MERGE_QUEUE_POLL_SECONDS = 2;
    public const int EXTERNAL_SESSION_POLL_SECONDS = 8;
    public const int SESSION_ACTIVITY_REMOTE_POLL_SECONDS = 30;
    public const int SCHEDULED_TASK_POLL_SECONDS = 15;
    public const int PERFORMANCE_PLAN_POLL_SECONDS = 10;
}
