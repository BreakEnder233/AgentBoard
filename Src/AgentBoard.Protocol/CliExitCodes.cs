namespace AgentBoard.Protocol;

/// <summary>
/// agentboard CLI 统一进程退出码契约。
/// </summary>
public static class CliExitCodes
{
    public const int Success = 0;
    public const int ServerOrUnknownError = 1;
    public const int InvalidArguments = 2;
    public const int NotFound = 3;
    public const int ConflictOrGovernanceGate = 4;
    public const int Forbidden = 5;
    public const int ServerUnreachable = 6;
    public const int Interrupted = 130;

    /// <summary>
    /// 按 HTTP 状态码与结构化错误码映射统一 CLI 退出码。
    /// </summary>
    public static int FromHttpStatusAndErrorCode(int statusCode, string? errorCode = null)
    {
        if (statusCode is >= 200 and < 300)
        {
            return Success;
        }

        if (!string.IsNullOrWhiteSpace(errorCode))
        {
            string code = errorCode.Trim().ToUpperInvariant();
            if (code is CliErrorCodes.CLI_TOOL_FORBIDDEN
                or CliErrorCodes.CLI_ROLE_FORBIDDEN
                or CliErrorCodes.CLI_LOOPBACK_ONLY
                or CliErrorCodes.UI_CAPABILITY_REQUIRED
                or CliErrorCodes.APPROVAL_UI_CAPABILITY_REQUIRED
                or CliErrorCodes.HUMAN_ACTION_REQUIRED
                or CliErrorCodes.UI_TOOL_FORBIDDEN
                or CliErrorCodes.EXTENSION_FORBIDDEN
                or CliErrorCodes.DRAFT_BRICK_UNAPPROVED
                or CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN
                or CliErrorCodes.APPROVAL_REQUIRES_HUMAN
                or CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED
                or CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID
                or CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED)
            {
                return Forbidden;
            }

            if (code is CliErrorCodes.UNREGISTERED_WORKSPACE_REPO
                or CliErrorCodes.NO_ACTIVE_REPOSITORY
                or CliErrorCodes.GOVERNANCE_GATE
                or CliErrorCodes.WORKFLOW_CONFLICT
                or CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN
                or CliErrorCodes.CONFLICT
                or CliErrorCodes.STALE_REVISION
                or CliErrorCodes.STALE_GRAPH_VERSION
                or CliErrorCodes.POLICY_REQUIRES_SPLICE
                or CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT
                or CliErrorCodes.WORKSPACE_DIVERGED
                or CliErrorCodes.STEERING_REJECTED
                or CliErrorCodes.EXTENSION_PLAN_EXPIRED
                or CliErrorCodes.INPLACE_WORKSPACE_BUSY
                or CliErrorCodes.DELEGATION_DEPTH_EXCEEDED
                or CliErrorCodes.DELEGATION_CONCURRENCY_LIMIT_REACHED
                or CliErrorCodes.DELEGATION_DEPTH1_SLOT_LIMIT_REACHED
                or CliErrorCodes.DELEGATION_BUDGET_EXCEEDED
                or CliErrorCodes.DELEGATED_ADAPTER_UNAVAILABLE)
            {
                return ConflictOrGovernanceGate;
            }

            if (code is CliErrorCodes.NOT_FOUND or CliErrorCodes.SESSION_EXPIRED)
            {
                return NotFound;
            }

            if (code is CliErrorCodes.INVALID_ARGUMENTS or CliErrorCodes.EXTENSION_INVALID_INPUT)
            {
                return InvalidArguments;
            }
        }

        return statusCode switch
        {
            400 or 422 => InvalidArguments,
            401 or 403 => Forbidden,
            404 => NotFound,
            409 or 412 => ConflictOrGovernanceGate,
            502 or 503 or 504 => ServerUnreachable,
            _ => ServerOrUnknownError
        };
    }
}

/// <summary>
/// 跨 CLI、服务端 /api/cli/invoke 与 UI-Only MCP 壳共享的结构化错误码常量。
/// </summary>
public static class CliErrorCodes
{
    public const string CLI_TOOL_FORBIDDEN = "CLI_TOOL_FORBIDDEN";
    public const string CLI_ROLE_FORBIDDEN = "CLI_ROLE_FORBIDDEN";
    public const string CLI_LOOPBACK_ONLY = "CLI_LOOPBACK_ONLY";
    public const string INVALID_ARGUMENTS = "INVALID_ARGUMENTS";
    public const string NOT_FOUND = "NOT_FOUND";
    public const string CONFLICT = "CONFLICT";
    public const string NO_ACTIVE_REPOSITORY = "NO_ACTIVE_REPOSITORY";
    public const string UNREGISTERED_WORKSPACE_REPO = "UNREGISTERED_WORKSPACE_REPO";
    public const string GOVERNANCE_GATE = "GOVERNANCE_GATE";
    public const string WORKFLOW_CONFLICT = "WORKFLOW_CONFLICT";
    public const string CHECKPOINT_ROLLBACK_FORBIDDEN = "CHECKPOINT_ROLLBACK_FORBIDDEN";
    public const string UI_CAPABILITY_REQUIRED = "UI_CAPABILITY_REQUIRED";
    public const string UI_TOOL_FORBIDDEN = "UI_TOOL_FORBIDDEN";
    public const string APPROVAL_UI_CAPABILITY_REQUIRED = "APPROVAL_UI_CAPABILITY_REQUIRED";
    public const string HUMAN_ACTION_REQUIRED = "HUMAN_ACTION_REQUIRED";
    public const string MCP_UI_ONLY_MODE = "MCP_UI_ONLY_MODE";
    public const string SESSION_EXPIRED = "SESSION_EXPIRED";
    public const string STALE_REVISION = "STALE_REVISION";
    public const string STALE_GRAPH_VERSION = "STALE_GRAPH_VERSION";
    public const string POLICY_REQUIRES_SPLICE = "POLICY_REQUIRES_SPLICE";
    public const string DRAFT_BRICK_UNAPPROVED = "DRAFT_BRICK_UNAPPROVED";
    public const string IDEMPOTENCY_KEY_CONFLICT = "IDEMPOTENCY_KEY_CONFLICT";
    public const string WORKSPACE_DIVERGED = "WORKSPACE_DIVERGED";
    public const string STEERING_REJECTED = "STEERING_REJECTED";
    public const string EXTENSION_FORBIDDEN = "EXTENSION_FORBIDDEN";
    public const string EXTENSION_INVALID_INPUT = "EXTENSION_INVALID_INPUT";
    public const string EXTENSION_PLAN_EXPIRED = "EXTENSION_PLAN_EXPIRED";
    public const string INPLACE_WORKSPACE_BUSY = "INPLACE_WORKSPACE_BUSY";
    public const string DELEGATION_DEPTH_EXCEEDED = "DELEGATION_DEPTH_EXCEEDED";
    public const string DELEGATION_CONCURRENCY_LIMIT_REACHED = "DELEGATION_CONCURRENCY_LIMIT_REACHED";
    public const string DELEGATION_DEPTH1_SLOT_LIMIT_REACHED = "DELEGATION_DEPTH1_SLOT_LIMIT_REACHED";
    public const string DELEGATION_BUDGET_EXCEEDED = "DELEGATION_BUDGET_EXCEEDED";
    public const string DELEGATED_ADAPTER_UNAVAILABLE = "DELEGATED_ADAPTER_UNAVAILABLE";
    public const string WORKER_FLOW_CONTROL_FORBIDDEN = "WORKER_FLOW_CONTROL_FORBIDDEN";
    public const string APPROVAL_REQUIRES_HUMAN = "APPROVAL_REQUIRES_HUMAN";
    public const string ORCHESTRATOR_SESSION_REQUIRED = "ORCHESTRATOR_SESSION_REQUIRED";
    public const string ORCHESTRATOR_TOKEN_INVALID = "ORCHESTRATOR_TOKEN_INVALID";
    public const string UI_OR_ORCHESTRATOR_AUTH_REQUIRED = "UI_OR_ORCHESTRATOR_AUTH_REQUIRED";
    public const string INTERNAL_ERROR = "INTERNAL_ERROR";
}
