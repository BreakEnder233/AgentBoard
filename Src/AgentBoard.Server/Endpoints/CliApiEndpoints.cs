using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Endpoints;

/// <summary>
/// agentboard CLI 统一工具调用入口（POST /api/cli/invoke）：
/// 仅放行本机回环；强制模型可见工具白名单（强拒 appOnly 工具）、角色只收窄绝不提权，
/// 并复用 MultiRepoMcpDispatcher.InvokeToolAsync 与 BoardRequestContextResolver 实现零重复逻辑。
/// </summary>
public static class CliApiEndpoints
{
    private static readonly JsonSerializerOptions ResponseJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        WriteIndented = false,
        Converters = { new JsonStringEnumConverter() }
    };

    private static readonly JsonSerializerOptions RequestJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    public static void MapCliApi(this WebApplication app)
    {
        app.MapPost(ServerConsts.ROUTE_CLI_INVOKE, async (
            HttpContext httpContext,
            MultiRepoMcpDispatcher dispatcher,
            CancellationToken cancellationToken) =>
        {
            UpdateService? updateService = httpContext.RequestServices.GetService<UpdateService>();
            string? bootId = updateService?.BootId;
            if (!string.IsNullOrWhiteSpace(bootId))
            {
                httpContext.Response.Headers[ProtocolConsts.HEADER_BOOT_ID] = bootId;
            }

            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: string.Empty,
                    code: CliErrorCodes.CLI_LOOPBACK_ONLY,
                    message: "仅允许本机回环地址调用 /api/cli/invoke 接口。");
            }

            CliInvokeRequest? request;
            try
            {
                using StreamReader reader = new(httpContext.Request.Body, Encoding.UTF8);
                string body = await reader.ReadToEndAsync(cancellationToken).ConfigureAwait(false);
                if (string.IsNullOrWhiteSpace(body))
                {
                    return BuildErrorResult(
                        StatusCodes.Status400BadRequest,
                        tool: string.Empty,
                        code: CliErrorCodes.INVALID_ARGUMENTS,
                        message: "CLI 请求体不能为空。");
                }

                request = JsonSerializer.Deserialize<CliInvokeRequest>(body, RequestJsonOptions);
            }
            catch (JsonException jex)
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: string.Empty,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: $"CLI 请求体 JSON 解析失败：{jex.Message}");
            }

            if (request is null || string.IsNullOrWhiteSpace(request.Tool))
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: string.Empty,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: "缺少必填字段 tool。");
            }

            string toolName = request.Tool.Trim();
            JsonElement argsElement = default;
            if (request.Args.HasValue &&
                request.Args.Value.ValueKind is not JsonValueKind.Null and not JsonValueKind.Undefined)
            {
                if (request.Args.Value.ValueKind != JsonValueKind.Object)
                {
                    return BuildErrorResult(
                        StatusCodes.Status400BadRequest,
                        tool: toolName,
                        code: CliErrorCodes.INVALID_ARGUMENTS,
                        message: "字段 args 必须为 JSON 对象。");
                }

                argsElement = request.Args.Value;
            }

            // 1. 强白名单：仅放行模型可见工具；appOnly 工具与未授权/未知工具一律 403 CLI_TOOL_FORBIDDEN。
            if (McpToolCatalog.IsAppOnlyTool(toolName) ||
                string.Equals(toolName, McpToolCatalog.UI_CALL_TOOL_NAME, StringComparison.Ordinal) ||
                !McpToolCatalog.IsModelVisibleTool(toolName))
            {
                string message = McpToolCatalog.IsAppOnlyTool(toolName) ||
                    string.Equals(toolName, McpToolCatalog.UI_CALL_TOOL_NAME, StringComparison.Ordinal)
                    ? $"工具 '{toolName}' 仅限人类看板 UI 渠道调用，CLI 禁止调用 app-only 工具。"
                    : $"工具 '{toolName}' 不在 CLI 允许调用的 {McpToolCatalog.GetModelVisibleToolNames().Count} 项模型可见工具白名单内。";
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolName,
                    code: CliErrorCodes.CLI_TOOL_FORBIDDEN,
                    message: message);
            }

            // 2. 角色只收窄绝不提权：同时收集 Header 与 Query 全部 role/profile 候选值，取最窄权限且任一非法即 403 拒绝。
            McpRequestContext reqCtx = BoardRequestContextResolver.ExtractRequestContext(httpContext.Request);
            List<string?> roleCandidates = [];
            foreach (string? v in httpContext.Request.Headers[ProtocolConsts.HEADER_ROLE]) { roleCandidates.Add(v); }
            foreach (string? v in httpContext.Request.Query[ProtocolConsts.QUERY_ROLE]) { roleCandidates.Add(v); }
            foreach (string? v in httpContext.Request.Headers[ProtocolConsts.HEADER_TOOL_PROFILE]) { roleCandidates.Add(v); }
            foreach (string? v in httpContext.Request.Query[ProtocolConsts.QUERY_PROFILE]) { roleCandidates.Add(v); }

            (string? effectiveRole, string? roleParseError) = ResolveNarrowestRole([.. roleCandidates]);
            if (!string.IsNullOrWhiteSpace(roleParseError))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolName,
                    code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: roleParseError);
            }

            string? roleDenial = ValidateRoleToolPermission(effectiveRole, toolName, argsElement);
            if (!string.IsNullOrWhiteSpace(roleDenial))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolName,
                    code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: roleDenial);
            }

            // 3. 汇聚至统一分发内核（自动施加 Cli 通道钳制：agent:cli、rejectCommandVerify=true 等）。
            ToolInvocationResult result = await dispatcher.InvokeToolAsync(
                toolName,
                argsElement,
                new ToolInvocationContext(
                    Channel: ToolInvocationChannel.Cli,
                    Session: null,
                    RequestContext: reqCtx,
                    ExplicitRepoId: string.IsNullOrWhiteSpace(request.RepoId) ? null : request.RepoId.Trim(),
                    ExplicitTaskId: request.TaskId is > 0 ? request.TaskId : null,
                    Role: effectiveRole),
                cancellationToken).ConfigureAwait(false);

            if (result.Ok)
            {
                object okBody = new
                {
                    ok = true,
                    tool = result.ToolName,
                    data = result.Data,
                    text = result.Text,
                    meta = new
                    {
                        repoId = result.ResolvedRepoId,
                        boundTaskId = result.BoundTaskId,
                        elapsedMs = result.ElapsedMs,
                        bootId
                    }
                };
                return Results.Text(
                    JsonSerializer.Serialize(okBody, ResponseJsonOptions),
                    "application/json",
                    Encoding.UTF8,
                    statusCode: StatusCodes.Status200OK);
            }

            int statusCode = result.SuggestedHttpStatusCode is >= 400 and < 600
                ? result.SuggestedHttpStatusCode
                : StatusCodes.Status500InternalServerError;
            return BuildErrorResult(
                statusCode,
                tool: result.ToolName,
                code: string.IsNullOrWhiteSpace(result.ErrorCode) ? CliErrorCodes.INTERNAL_ERROR : result.ErrorCode,
                message: string.IsNullOrWhiteSpace(result.ErrorMessage) ? result.Text : result.ErrorMessage,
                details: result.ErrorDetails);
        });
    }

    internal static (string? EffectiveRole, string? ErrorMessage) ResolveNarrowestRole(string? rawRole, string? rawProfile)
        => ResolveNarrowestRole([rawRole, rawProfile]);

    internal static (string? EffectiveRole, string? ErrorMessage) ResolveNarrowestRole(params string?[] candidates)
    {
        // rank 越小权限越窄（worker=1 < orchestrator=2 < unrestricted/ops=3）；同时提供多个来源时只取更窄权限，绝不提权。
        int effectiveRank = 3;
        foreach (string? raw in candidates)
        {
            int? rank = ParseRoleRank(raw, out string? err);
            if (err is not null)
            {
                return (null, err);
            }

            if (rank.HasValue && rank.Value < effectiveRank)
            {
                effectiveRank = rank.Value;
            }
        }

        return effectiveRank switch
        {
            1 => (ProtocolConsts.ROLE_WORKER, null),
            2 => (ProtocolConsts.ROLE_ORCHESTRATOR, null),
            _ => (null, null)
        };
    }

    private static int? ParseRoleRank(string? raw, out string? error)
    {
        error = null;
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        string normalized = raw.Trim().ToLowerInvariant();
        return normalized switch
        {
            ProtocolConsts.ROLE_WORKER => 1,
            ProtocolConsts.ROLE_ORCHESTRATOR => 2,
            ProtocolConsts.ROLE_OPS or "full" or "default" or "all" => 3,
            _ => RejectUnknownRole(normalized, out error)
        };
    }

    private static int? RejectUnknownRole(string normalized, out string? error)
    {
        error = $"不支持的角色或工具策略 '{normalized}'（支持 worker / orchestrator / ops）。";
        return null;
    }

    private static string? ValidateRoleToolPermission(string? effectiveRole, string toolName, JsonElement args)
    {
        if (string.Equals(effectiveRole, ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
        {
            if (!McpToolCatalog.IsWorkerTool(toolName))
            {
                return $"角色 'worker' 仅允许调用 {McpToolCatalog.GetWorkerProfileToolNames().Count} 项施工核心工具，已拒绝越权调用 '{toolName}'。";
            }

            if (string.Equals(toolName, "board_manage_governance", StringComparison.Ordinal))
            {
                string? action = McpJsonArgReader.GetString(args, "action")?.Trim().ToLowerInvariant();
                if (string.IsNullOrWhiteSpace(action) || !McpToolCatalog.WorkerAllowedGovernanceActions.Contains(action))
                {
                    return $"角色 'worker' 在 board_manage_governance 下仅允许 action=get|check_scope|request_expand|record_review，已拒绝 '{action ?? "<empty>"}'。";
                }
            }

            return null;
        }

        if (string.Equals(effectiveRole, ProtocolConsts.ROLE_ORCHESTRATOR, StringComparison.OrdinalIgnoreCase))
        {
            if (!McpToolCatalog.IsOrchestratorTool(toolName))
            {
                return $"角色 'orchestrator' 仅允许调用 {McpToolCatalog.GetOrchestratorToolNames().Count} 项编排/施工工具，已拒绝调用纯运维工具 '{toolName}'。";
            }
        }

        return null;
    }

    private static IResult BuildErrorResult(
        int statusCode,
        string tool,
        string code,
        string message,
        object? details = null)
    {
        object errBody = new
        {
            ok = false,
            tool,
            error = new
            {
                code,
                message,
                details
            }
        };
        return Results.Text(
            JsonSerializer.Serialize(errBody, ResponseJsonOptions),
            "application/json",
            Encoding.UTF8,
            statusCode: statusCode);
    }
}
