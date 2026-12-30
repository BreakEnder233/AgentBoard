using System.Text.Json;
using AgentBoard.Core.Extensions;
using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Mcp;

namespace AgentBoard.Server.Services;

public enum BoardExceptionSurface
{
    McpOrCli,
    RestApi,
    ExtensionApi
}

public sealed record BoardClassifiedException(
    string Code,
    int HttpStatusCode,
    string Message,
    object? Payload,
    bool IsKnownException,
    long? BoundTaskId = null);

/// <summary>
/// Server 唯一异常分类器：统一映射既有 7 套领域异常与常见 BCL 异常到 HTTP 状态码、结构化错误码与响应载荷，
/// 供 REST API、Checkpoint API、Extension API、CLI API 与 MCP 分发器共同复用，杜绝跨通道漂移。
/// </summary>
public static class BoardExceptionClassifier
{
    public static BoardClassifiedException Classify(
        Exception ex,
        BoardExceptionSurface surface = BoardExceptionSurface.McpOrCli)
    {
        ArgumentNullException.ThrowIfNull(ex);

        return ex switch
        {
            StaleRevisionException srex => new BoardClassifiedException(
                Code: CliErrorCodes.STALE_REVISION,
                HttpStatusCode: StatusCodes.Status409Conflict,
                Message: srex.Message,
                Payload: srex.ToPayload(),
                IsKnownException: true,
                BoundTaskId: srex.TaskId),

            WorkspaceDivergedException wdex => new BoardClassifiedException(
                Code: CliErrorCodes.WORKSPACE_DIVERGED,
                HttpStatusCode: StatusCodes.Status409Conflict,
                Message: wdex.Message,
                Payload: wdex.ToPayload(),
                IsKnownException: true,
                BoundTaskId: wdex.TaskId),

            SteeringRejectedException steex => new BoardClassifiedException(
                Code: CliErrorCodes.STEERING_REJECTED,
                HttpStatusCode: StatusCodes.Status409Conflict,
                Message: steex.Message,
                Payload: steex.ToPayload(),
                IsKnownException: true,
                BoundTaskId: steex.TaskId),

            GovernanceGateException gex => new BoardClassifiedException(
                Code: string.IsNullOrWhiteSpace(gex.Code) ? CliErrorCodes.GOVERNANCE_GATE : gex.Code,
                HttpStatusCode: IsForbiddenGovernanceCode(gex.Code)
                    ? StatusCodes.Status403Forbidden
                    : StatusCodes.Status409Conflict,
                Message: gex.Message,
                Payload: gex.ToPayload(),
                IsKnownException: true,
                BoundTaskId: gex.TaskId > 0 ? gex.TaskId : null),

            ExtensionException eex => new BoardClassifiedException(
                Code: string.IsNullOrWhiteSpace(eex.Code) ? CliErrorCodes.EXTENSION_INVALID_INPUT : eex.Code,
                HttpStatusCode: eex.HttpStatusCode,
                Message: eex.Message,
                Payload: eex.ToPayload(),
                IsKnownException: true),

            WorkflowConflictException wex => new BoardClassifiedException(
                Code: CliErrorCodes.WORKFLOW_CONFLICT,
                HttpStatusCode: StatusCodes.Status409Conflict,
                Message: wex.Message,
                Payload: new
                {
                    code = CliErrorCodes.WORKFLOW_CONFLICT,
                    error = wex.Message,
                    expectedSourceSha256 = wex.ExpectedSourceSha256,
                    actualSourceSha256 = wex.ActualSourceSha256
                },
                IsKnownException: true),

            NoActiveRepositoryException narex => new BoardClassifiedException(
                Code: CliErrorCodes.NO_ACTIVE_REPOSITORY,
                HttpStatusCode: StatusCodes.Status409Conflict,
                Message: narex.Message,
                Payload: new
                {
                    error = narex.Message,
                    code = CliErrorCodes.NO_ACTIVE_REPOSITORY
                },
                IsKnownException: true),

            KeyNotFoundException => new BoardClassifiedException(
                Code: CliErrorCodes.NOT_FOUND,
                HttpStatusCode: StatusCodes.Status404NotFound,
                Message: ex.Message,
                Payload: null,
                IsKnownException: true),

            UnauthorizedAccessException when TryExtractExplicitForbiddenCode(ex.Message, out string explicitUnauthCode) =>
                new BoardClassifiedException(
                    Code: explicitUnauthCode,
                    HttpStatusCode: StatusCodes.Status403Forbidden,
                    Message: ex.Message,
                    Payload: null,
                    IsKnownException: true),

            UnauthorizedAccessException => new BoardClassifiedException(
                Code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                HttpStatusCode: StatusCodes.Status403Forbidden,
                Message: ex.Message,
                Payload: null,
                IsKnownException: true),

            InvalidOperationException when TryExtractExplicitForbiddenCode(ex.Message, out string explicitForbiddenCode) =>
                new BoardClassifiedException(
                    Code: explicitForbiddenCode,
                    HttpStatusCode: StatusCodes.Status403Forbidden,
                    Message: ex.Message,
                    Payload: null,
                    IsKnownException: true),

            DirectoryNotFoundException => new BoardClassifiedException(
                Code: surface == BoardExceptionSurface.ExtensionApi
                    ? CliErrorCodes.EXTENSION_INVALID_INPUT
                    : CliErrorCodes.INVALID_ARGUMENTS,
                HttpStatusCode: StatusCodes.Status400BadRequest,
                Message: ex.Message,
                Payload: null,
                IsKnownException: true),

            ArgumentException or FormatException or JsonException => new BoardClassifiedException(
                Code: surface == BoardExceptionSurface.ExtensionApi
                    ? CliErrorCodes.EXTENSION_INVALID_INPUT
                    : CliErrorCodes.INVALID_ARGUMENTS,
                HttpStatusCode: StatusCodes.Status400BadRequest,
                Message: ex.Message,
                Payload: null,
                IsKnownException: true),

            InvalidOperationException => surface switch
            {
                BoardExceptionSurface.ExtensionApi => new BoardClassifiedException(
                    Code: CliErrorCodes.EXTENSION_INVALID_INPUT,
                    HttpStatusCode: StatusCodes.Status400BadRequest,
                    Message: ex.Message,
                    Payload: null,
                    IsKnownException: true),
                BoardExceptionSurface.RestApi => new BoardClassifiedException(
                    Code: CliErrorCodes.INVALID_ARGUMENTS,
                    HttpStatusCode: StatusCodes.Status400BadRequest,
                    Message: ex.Message,
                    Payload: null,
                    IsKnownException: true),
                _ => new BoardClassifiedException(
                    Code: CliErrorCodes.GOVERNANCE_GATE,
                    HttpStatusCode: StatusCodes.Status409Conflict,
                    Message: ex.Message,
                    Payload: null,
                    IsKnownException: true)
            },

            _ => new BoardClassifiedException(
                Code: CliErrorCodes.INTERNAL_ERROR,
                HttpStatusCode: StatusCodes.Status500InternalServerError,
                Message: ex.Message,
                Payload: null,
                IsKnownException: false)
        };
    }

    public static bool TryToRestResult(
        Exception ex,
        BoardExceptionSurface surface,
        out IResult result)
    {
        BoardClassifiedException classified = Classify(ex, surface);
        if (!classified.IsKnownException)
        {
            result = null!;
            return false;
        }

        object body = classified.Payload ?? new
        {
            error = classified.Message,
            code = classified.Code
        };
        result = Results.Json(body, statusCode: classified.HttpStatusCode);
        return true;
    }

    private static bool IsForbiddenGovernanceCode(string? code)
    {
        if (string.IsNullOrWhiteSpace(code))
        {
            return false;
        }

        string normalized = code.Trim().ToUpperInvariant();
        return normalized is CliErrorCodes.DRAFT_BRICK_UNAPPROVED
            or CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN
            or CliErrorCodes.APPROVAL_REQUIRES_HUMAN
            or CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED
            or CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID
            or CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED;
    }

    private static readonly string[] ExplicitForbiddenCodes =
    [
        CliErrorCodes.HUMAN_ACTION_REQUIRED,
        CliErrorCodes.UI_CAPABILITY_REQUIRED,
        CliErrorCodes.APPROVAL_UI_CAPABILITY_REQUIRED,
        CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
        CliErrorCodes.APPROVAL_REQUIRES_HUMAN,
        CliErrorCodes.ORCHESTRATOR_SESSION_REQUIRED,
        CliErrorCodes.ORCHESTRATOR_TOKEN_INVALID,
        CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED
    ];

    private static bool TryExtractExplicitForbiddenCode(string? message, out string code)
    {
        code = string.Empty;
        if (string.IsNullOrWhiteSpace(message))
        {
            return false;
        }

        foreach (string candidate in ExplicitForbiddenCodes)
        {
            if (message.Contains($"[{candidate}]", StringComparison.Ordinal))
            {
                code = candidate;
                return true;
            }
        }

        return false;
    }
}
