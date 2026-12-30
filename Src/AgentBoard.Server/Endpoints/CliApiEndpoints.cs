using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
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
        app.MapGet(ServerConsts.ROUTE_CLI_SCHEMA, (HttpContext httpContext) =>
        {
            UpdateService? updateService = httpContext.RequestServices.GetService<UpdateService>();
            string? bootId = updateService?.BootId;
            httpContext.Response.Headers[ProtocolConsts.HEADER_PROTOCOL] = ProtocolConsts.COLLAB_PROTOCOL_VERSION;
            if (!string.IsNullOrWhiteSpace(bootId))
            {
                httpContext.Response.Headers[ProtocolConsts.HEADER_BOOT_ID] = bootId;
            }

            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: "schema",
                    code: CliErrorCodes.CLI_LOOPBACK_ONLY,
                    message: "仅允许本机回环地址调用 /api/cli/schema 接口。");
            }

            string? topic = httpContext.Request.Query["topic"].FirstOrDefault();
            string? role = httpContext.Request.Query["role"].FirstOrDefault();
            string? rawExample = httpContext.Request.Query["example"].FirstOrDefault();
            bool includeExample = string.Equals(rawExample, "true", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rawExample, "1", StringComparison.Ordinal);

            try
            {
                CliCapabilitiesSchemaResponse schema = CliCapabilitiesCatalog.BuildSchema(topic, role, includeExample);
                return Results.Text(
                    JsonSerializer.Serialize(schema, CliProtocolJsonContext.Default.CliCapabilitiesSchemaResponse),
                    "application/json",
                    Encoding.UTF8,
                    statusCode: StatusCodes.Status200OK);
            }
            catch (ArgumentException ex)
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: "schema",
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: ex.Message);
            }
        });

        app.MapPost(ServerConsts.ROUTE_CLI_INVOKE, async (
            HttpContext httpContext,
            MultiRepoMcpDispatcher dispatcher,
            CancellationToken cancellationToken) =>
        {
            UpdateService? updateService = httpContext.RequestServices.GetService<UpdateService>();
            string? bootId = updateService?.BootId;
            httpContext.Response.Headers[ProtocolConsts.HEADER_PROTOCOL] = ProtocolConsts.COLLAB_PROTOCOL_VERSION;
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
            McpRequestContext reqCtx = ExtractEnrichedRequestContext(httpContext.Request);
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

            (string? denialCode, string? roleDenial) = ValidateRoleToolPermission(effectiveRole, toolName, argsElement);
            if (!string.IsNullOrWhiteSpace(roleDenial))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolName,
                    code: denialCode ?? CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: roleDenial);
            }

            // 2.5 解析 agentboard.collab/1 信封与头参数（If-Revision / Idempotency-Key / Brief）
            (long? effectiveIfRevision, string? ifRevErr) = ResolveIfRevision(httpContext, request.IfRevision);
            if (!string.IsNullOrWhiteSpace(ifRevErr))
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolName,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: ifRevErr);
            }

            (string? effectiveIdempotencyKey, string? keyErr) = ResolveIdempotencyKey(httpContext, request.IdempotencyKey);
            if (!string.IsNullOrWhiteSpace(keyErr))
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolName,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: keyErr);
            }

            bool effectiveBrief = ResolveBriefFlag(httpContext, request.Brief);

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
                    Role: effectiveRole,
                    IfRevision: effectiveIfRevision,
                    IdempotencyKey: effectiveIdempotencyKey,
                    Brief: effectiveBrief),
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
                        protocol = result.Protocol,
                        repoId = result.ResolvedRepoId,
                        boundTaskId = result.BoundTaskId,
                        elapsedMs = result.ElapsedMs,
                        bootId,
                        stateChanged = result.StateChanged,
                        replayed = result.Replayed,
                        revisionBefore = result.RevisionBefore,
                        revisionAfter = result.RevisionAfter,
                        verified = result.Verified,
                        receiptId = result.ReceiptId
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

        // 专用回环端点：POST /api/cli/tasks/{taskId:long}/retry
        // 保持 board_retry_task 为 appOnly，仅允许父单以非 worker 角色受控重试处于 Failed 状态的子工单。
        app.MapPost(ProtocolConsts.ROUTE_CLI_TASK_RETRY_TEMPLATE, async (
            long taskId,
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
        {
            const string toolLabel = "cli_task_retry";
            Stopwatch sw = Stopwatch.StartNew();
            UpdateService? updateService = httpContext.RequestServices.GetService<UpdateService>();
            string? bootId = updateService?.BootId;
            httpContext.Response.Headers[ProtocolConsts.HEADER_PROTOCOL] = ProtocolConsts.COLLAB_PROTOCOL_VERSION;
            if (!string.IsNullOrWhiteSpace(bootId))
            {
                httpContext.Response.Headers[ProtocolConsts.HEADER_BOOT_ID] = bootId;
            }

            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_LOOPBACK_ONLY,
                    message: "仅允许本机回环地址调用 /api/cli/tasks/{taskId}/retry 接口。");
            }

            // 角色只收窄绝不提权：同时收集 Header 与 Query 候选值，禁用 worker 与未知角色。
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
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: roleParseError);
            }

            if (string.Equals(effectiveRole, ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: "角色 'worker' 禁止调用 /api/cli/tasks/{taskId}/retry 重试子工单；仅允许父单编排/运维角色执行。");
            }

            if (taskId <= 0)
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: $"目标工单 ID 必须为正整数，实际收到：{taskId}");
            }

            CliRetryTaskRequest? request;
            try
            {
                using StreamReader reader = new(httpContext.Request.Body, Encoding.UTF8);
                string body = await reader.ReadToEndAsync(cancellationToken).ConfigureAwait(false);
                if (string.IsNullOrWhiteSpace(body))
                {
                    return BuildErrorResult(
                        StatusCodes.Status400BadRequest,
                        tool: toolLabel,
                        code: CliErrorCodes.INVALID_ARGUMENTS,
                        message: "重试请求体不能为空，须提供 fromTaskId 与 reason。");
                }

                request = JsonSerializer.Deserialize<CliRetryTaskRequest>(body, RequestJsonOptions);
            }
            catch (JsonException jex)
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: $"重试请求体 JSON 解析失败：{jex.Message}");
            }

            if (request is null || request.FromTaskId <= 0)
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: "缺少有效的父单编号 fromTaskId（必须为大于 0 的整数）。");
            }

            if (string.IsNullOrWhiteSpace(request.Reason))
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: "受控重试必须提供非空 reason 说明故障根因或重试理由。");
            }

            string? rawRetryMode = !string.IsNullOrWhiteSpace(request.RetryMode)
                ? request.RetryMode
                : request.WorkflowRetryMode;
            Enum_WorkflowRetryMode retryMode = Enum_WorkflowRetryMode.ResumeFailedStep;
            if (!string.IsNullOrWhiteSpace(rawRetryMode) &&
                !WorkflowRetryModeParser.TryParse(rawRetryMode, out retryMode))
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: $"不支持的 retryMode '{rawRetryMode}'（支持 ResumeFailedStep / resume_failed_step / RestartWorkflow / restart_workflow）。");
            }

            (long? effectiveIfRevision, string? ifRevErr) = ResolveIfRevision(httpContext, request.IfRevision);
            if (!string.IsNullOrWhiteSpace(ifRevErr))
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: ifRevErr);
            }

            if (request.FromTaskId == taskId)
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: $"不允许工单 #{taskId} 自批重试（fromTaskId 不得等于目标 taskId）。");
            }

            McpRequestContext reqCtx = BoardRequestContextResolver.ExtractRequestContext(httpContext.Request);
            RepoRoutingResolution routing = BoardRequestContextResolver.ResolveRepoRouting(
                repoManager,
                args: default,
                session: null,
                requestContext: reqCtx,
                requireRegisteredWorkspaceCwd: true,
                explicitRepoOverride: string.IsNullOrWhiteSpace(request.RepoId) ? null : request.RepoId.Trim());
            if (routing.HasError)
            {
                return BuildErrorResult(
                    StatusCodes.Status409Conflict,
                    tool: toolLabel,
                    code: routing.ErrorCode ?? CliErrorCodes.UNREGISTERED_WORKSPACE_REPO,
                    message: routing.ErrorMessage ?? "目标仓库路由失败。",
                    details: routing.ErrorPayload);
            }

            BoardRepositoryContext? ctx = repoManager.TryGetContext(routing.RepoSelector);
            if (ctx is null)
            {
                return BuildErrorResult(
                    StatusCodes.Status409Conflict,
                    tool: toolLabel,
                    code: CliErrorCodes.NO_ACTIVE_REPOSITORY,
                    message: string.IsNullOrWhiteSpace(routing.RepoSelector)
                        ? "当前未选择任何 Git 仓库，请先在看板中添加已有仓库或新建一个仓库。"
                        : $"找不到目标仓库 '{routing.RepoSelector}'（或该仓库目录不可用）。");
            }

            ParentChildRetryOutcome outcome = await ParentChildRetryService.ExecuteAsync(
                ctx,
                new ParentChildRetryRequest
                {
                    TaskId = taskId,
                    FromTaskId = request.FromTaskId,
                    Reason = request.Reason,
                    Instruction = request.Instruction,
                    RetryMode = retryMode,
                    ExpectedRevision = effectiveIfRevision,
                    AllowUiBypassParentCheck = false,
                    ActorChannelSource = ProtocolConsts.CHANNEL_APPROVAL_SOURCE_CLI,
                    RevisionOperationName = toolLabel,
                    IncludeReasonInEventDetail = true
                },
                cancellationToken).ConfigureAwait(false);

            if (!outcome.Succeeded || outcome.Result is null)
            {
                return BuildErrorResult(
                    outcome.ErrorHttpStatusCode,
                    tool: toolLabel,
                    code: outcome.ErrorCode ?? CliErrorCodes.INTERNAL_ERROR,
                    message: outcome.ErrorMessage ?? "父单受控重试失败。",
                    details: outcome.ErrorDetails);
            }

            ParentChildRetryResult retryResult = outcome.Result;
            sw.Stop();
            object data = new
            {
                taskId = retryResult.Task.Id,
                parentTaskId = retryResult.ParentTaskId,
                revision = retryResult.Task.Revision,
                status = retryResult.Task.Status.ToString(),
                dispatchMode = retryResult.Task.DispatchMode.ToString(),
                retryMode = retryResult.RetryMode.ToString(),
                parentArbitrationRetryCount = retryResult.ParentArbitrationRetryCount,
                maxParentArbitrationRetries = retryResult.MaxParentArbitrationRetries,
                instructionMessageId = retryResult.InstructionMessageId,
                reason = retryResult.Reason
            };
            object okBody = new
            {
                ok = true,
                tool = toolLabel,
                data,
                text = $"已由父单 #{request.FromTaskId} 受控重试失败子单 #{retryResult.Task.Id}（状态：{retryResult.Task.Status}，第 {retryResult.ParentArbitrationRetryCount}/{retryResult.MaxParentArbitrationRetries} 次）。",
                meta = new
                {
                    protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                    repoId = ctx.Config.RepositoryId,
                    boundTaskId = retryResult.Task.Id,
                    elapsedMs = sw.ElapsedMilliseconds,
                    bootId,
                    stateChanged = true,
                    revisionBefore = retryResult.RevisionBefore,
                    revisionAfter = retryResult.RevisionAfter
                }
            };
            return Results.Text(
                JsonSerializer.Serialize(okBody, ResponseJsonOptions),
                "application/json",
                Encoding.UTF8,
                statusCode: StatusCodes.Status200OK);
        });

        // 专用回环端点：POST /api/cli/workflows/delegations（agentboard wf delegate）
        app.MapPost(ProtocolConsts.ROUTE_CLI_WF_DELEGATIONS, async (
            HttpContext httpContext,
            BoardRepositoryManager repoManager,
            CancellationToken cancellationToken) =>
        {
            const string toolLabel = "cli_wf_delegate";
            Stopwatch sw = Stopwatch.StartNew();
            string? bootId = ApplyCliProtocolHeaders(httpContext);
            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_LOOPBACK_ONLY,
                    message: "仅允许本机回环地址调用 /api/cli/workflows/delegations 接口。");
            }

            (string? _, string? roleParseError) = ResolveRequestRole(httpContext);
            if (!string.IsNullOrWhiteSpace(roleParseError))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: roleParseError);
            }

            CliWorkflowDelegateRequest? request;
            try
            {
                using StreamReader reader = new(httpContext.Request.Body, Encoding.UTF8);
                string body = await reader.ReadToEndAsync(cancellationToken).ConfigureAwait(false);
                if (string.IsNullOrWhiteSpace(body))
                {
                    return BuildErrorResult(
                        StatusCodes.Status400BadRequest,
                        tool: toolLabel,
                        code: CliErrorCodes.INVALID_ARGUMENTS,
                        message: "wf delegate 请求体不能为空，须提供 workflow 参数。");
                }

                request = JsonSerializer.Deserialize<CliWorkflowDelegateRequest>(body, RequestJsonOptions);
            }
            catch (JsonException jex)
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: $"wf delegate 请求体 JSON 解析失败：{jex.Message}");
            }

            if (request is null)
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: "wf delegate 请求体无效。");
            }

            WorkflowApplicationService workflowApp = ResolveWorkflowApplicationService(httpContext);
            McpRequestContext reqCtx = ExtractEnrichedRequestContext(httpContext.Request);
            string? explicitRepo = string.IsNullOrWhiteSpace(request.RepoId) ? null : request.RepoId.Trim();
            RepoRoutingResolution routing = BoardRequestContextResolver.ResolveRepoRouting(
                repoManager,
                args: default,
                session: null,
                requestContext: reqCtx,
                requireRegisteredWorkspaceCwd: false,
                explicitRepoOverride: explicitRepo);
            if (routing.HasError)
            {
                return BuildErrorResult(
                    StatusCodes.Status409Conflict,
                    tool: toolLabel,
                    code: routing.ErrorCode ?? CliErrorCodes.UNREGISTERED_WORKSPACE_REPO,
                    message: routing.ErrorMessage ?? "目标仓库路由失败。",
                    details: routing.ErrorPayload);
            }

            try
            {
                DelegatedWorkflowStartRequest startReq = WorkflowApiEndpoints.BuildDelegatedStartRequest(
                    request,
                    reqCtx.AdapterSessionId,
                    reqCtx.AdapterName,
                    out string? issuedOrchestratorToken);
                object rawData = await workflowApp
                    .StartDelegationAsync(startReq, routing.RepoSelector, cancellationToken)
                    .ConfigureAwait(false);
                object data = WorkflowApiEndpoints.AttachOrchestratorTokenToPayload(rawData, issuedOrchestratorToken);
                sw.Stop();

                object okBody = new
                {
                    ok = true,
                    tool = toolLabel,
                    data,
                    text = "已启动只读委派工作流运行。",
                    meta = new
                    {
                        protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                        repoId = routing.RepoSelector,
                        elapsedMs = sw.ElapsedMilliseconds,
                        bootId,
                        stateChanged = true
                    }
                };
                return Results.Text(
                    JsonSerializer.Serialize(okBody, ResponseJsonOptions),
                    "application/json",
                    Encoding.UTF8,
                    statusCode: StatusCodes.Status200OK);
            }
            catch (Exception ex)
            {
                return MapDelegationExceptionToCliError(toolLabel, ex);
            }
        });

        // 专用回环端点：GET /api/cli/workflows/delegations（agentboard wf delegations）
        app.MapGet(ProtocolConsts.ROUTE_CLI_WF_DELEGATIONS, (HttpContext httpContext) =>
        {
            const string toolLabel = "cli_wf_delegations";
            Stopwatch sw = Stopwatch.StartNew();
            string? bootId = ApplyCliProtocolHeaders(httpContext);
            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_LOOPBACK_ONLY,
                    message: "仅允许本机回环地址调用 /api/cli/workflows/delegations 接口。");
            }

            (string? _, string? roleParseError) = ResolveRequestRole(httpContext);
            if (!string.IsNullOrWhiteSpace(roleParseError))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: roleParseError);
            }

            string? status = httpContext.Request.Query["status"].FirstOrDefault();
            string? rootRunId = httpContext.Request.Query["rootRunId"].FirstOrDefault();
            string? rawActive = httpContext.Request.Query["activeOnly"].FirstOrDefault();
            bool activeOnly = string.Equals(rawActive, "true", StringComparison.OrdinalIgnoreCase)
                || string.Equals(rawActive, "1", StringComparison.Ordinal);
            int limit = int.TryParse(httpContext.Request.Query["limit"].FirstOrDefault(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsedLimit)
                ? parsedLimit
                : 100;
            int offset = int.TryParse(httpContext.Request.Query["offset"].FirstOrDefault(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsedOffset)
                ? parsedOffset
                : 0;

            try
            {
                WorkflowApplicationService workflowApp = ResolveWorkflowApplicationService(httpContext);
                object data = workflowApp.ListDelegations(status, activeOnly, rootRunId, limit, offset);
                sw.Stop();
                object okBody = new
                {
                    ok = true,
                    tool = toolLabel,
                    data,
                    text = "已获取只读委派运行列表。",
                    meta = new
                    {
                        protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                        elapsedMs = sw.ElapsedMilliseconds,
                        bootId,
                        stateChanged = false
                    }
                };
                return Results.Text(
                    JsonSerializer.Serialize(okBody, ResponseJsonOptions),
                    "application/json",
                    Encoding.UTF8,
                    statusCode: StatusCodes.Status200OK);
            }
            catch (Exception ex)
            {
                return MapDelegationExceptionToCliError(toolLabel, ex);
            }
        });

        // 专用回环端点：POST /api/cli/workflows/delegations/{runId}/cancel（agentboard wf delegate-cancel）
        app.MapPost(ProtocolConsts.ROUTE_CLI_WF_DELEGATION_CANCEL_TEMPLATE, async (
            string runId,
            HttpContext httpContext,
            CancellationToken cancellationToken) =>
        {
            const string toolLabel = "cli_wf_delegate_cancel";
            Stopwatch sw = Stopwatch.StartNew();
            string? bootId = ApplyCliProtocolHeaders(httpContext);
            if (!UpdateApiEndpoints.IsLoopbackRequest(httpContext))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_LOOPBACK_ONLY,
                    message: "仅允许本机回环地址调用 /api/cli/workflows/delegations/{runId}/cancel 接口。");
            }

            (string? _, string? roleParseError) = ResolveRequestRole(httpContext);
            if (!string.IsNullOrWhiteSpace(roleParseError))
            {
                return BuildErrorResult(
                    StatusCodes.Status403Forbidden,
                    tool: toolLabel,
                    code: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                    message: roleParseError);
            }

            string? reason = null;
            try
            {
                using StreamReader reader = new(httpContext.Request.Body, Encoding.UTF8);
                string body = await reader.ReadToEndAsync(cancellationToken).ConfigureAwait(false);
                if (!string.IsNullOrWhiteSpace(body))
                {
                    CliWorkflowDelegateCancelRequest? cancelReq = JsonSerializer.Deserialize<CliWorkflowDelegateCancelRequest>(body, RequestJsonOptions);
                    reason = cancelReq?.Reason;
                }
            }
            catch (JsonException jex)
            {
                return BuildErrorResult(
                    StatusCodes.Status400BadRequest,
                    tool: toolLabel,
                    code: CliErrorCodes.INVALID_ARGUMENTS,
                    message: $"wf delegate-cancel 请求体 JSON 解析失败：{jex.Message}");
            }

            try
            {
                WorkflowApplicationService workflowApp = ResolveWorkflowApplicationService(httpContext);
                object data = await workflowApp
                    .CancelDelegationAsync(runId.Trim(), reason, cancellationToken)
                    .ConfigureAwait(false);
                sw.Stop();
                object okBody = new
                {
                    ok = true,
                    tool = toolLabel,
                    data,
                    text = $"已取消只读委派运行 {runId.Trim()} 及其活跃后代。",
                    meta = new
                    {
                        protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                        elapsedMs = sw.ElapsedMilliseconds,
                        bootId,
                        stateChanged = true
                    }
                };
                return Results.Text(
                    JsonSerializer.Serialize(okBody, ResponseJsonOptions),
                    "application/json",
                    Encoding.UTF8,
                    statusCode: StatusCodes.Status200OK);
            }
            catch (Exception ex)
            {
                return MapDelegationExceptionToCliError(toolLabel, ex);
            }
        });
    }

    private static string? ApplyCliProtocolHeaders(HttpContext httpContext)
    {
        UpdateService? updateService = httpContext.RequestServices.GetService<UpdateService>();
        string? bootId = updateService?.BootId;
        httpContext.Response.Headers[ProtocolConsts.HEADER_PROTOCOL] = ProtocolConsts.COLLAB_PROTOCOL_VERSION;
        if (!string.IsNullOrWhiteSpace(bootId))
        {
            httpContext.Response.Headers[ProtocolConsts.HEADER_BOOT_ID] = bootId;
        }

        return bootId;
    }

    private static (string? EffectiveRole, string? ErrorMessage) ResolveRequestRole(HttpContext httpContext)
    {
        List<string?> roleCandidates = [];
        foreach (string? v in httpContext.Request.Headers[ProtocolConsts.HEADER_ROLE]) { roleCandidates.Add(v); }
        foreach (string? v in httpContext.Request.Query[ProtocolConsts.QUERY_ROLE]) { roleCandidates.Add(v); }
        foreach (string? v in httpContext.Request.Headers[ProtocolConsts.HEADER_TOOL_PROFILE]) { roleCandidates.Add(v); }
        foreach (string? v in httpContext.Request.Query[ProtocolConsts.QUERY_PROFILE]) { roleCandidates.Add(v); }
        return ResolveNarrowestRole([.. roleCandidates]);
    }

    private static WorkflowApplicationService ResolveWorkflowApplicationService(HttpContext httpContext)
    {
        DelegatedWorkflowService? delegatedService = httpContext.RequestServices.GetService<DelegatedWorkflowService>();
        WorkflowApplicationService workflowApp = httpContext.RequestServices.GetService<WorkflowApplicationService>()
            ?? new WorkflowApplicationService(
                httpContext.RequestServices.GetRequiredService<BoardRepositoryManager>(),
                httpContext.RequestServices.GetRequiredService<SessionLocalWorkflowService>(),
                delegatedService);
        if (delegatedService is not null && workflowApp.DelegatedService is null)
        {
            workflowApp.AttachDelegatedWorkflowService(delegatedService);
        }

        return workflowApp;
    }

    private static IResult MapDelegationExceptionToCliError(string toolLabel, Exception ex)
    {
        return ex switch
        {
            GovernanceGateException gex => BuildErrorResult(
                string.Equals(gex.Code, CliErrorCodes.DRAFT_BRICK_UNAPPROVED, StringComparison.OrdinalIgnoreCase)
                    ? StatusCodes.Status403Forbidden
                    : StatusCodes.Status409Conflict,
                tool: toolLabel,
                code: string.IsNullOrWhiteSpace(gex.Code) ? CliErrorCodes.GOVERNANCE_GATE : gex.Code,
                message: gex.Message,
                details: gex.SuggestedActions is { Count: > 0 } ? new { suggestedActions = gex.SuggestedActions } : null),
            KeyNotFoundException kex => BuildErrorResult(
                StatusCodes.Status404NotFound,
                tool: toolLabel,
                code: CliErrorCodes.NOT_FOUND,
                message: kex.Message),
            ArgumentException aex => BuildErrorResult(
                StatusCodes.Status400BadRequest,
                tool: toolLabel,
                code: CliErrorCodes.INVALID_ARGUMENTS,
                message: aex.Message),
            InvalidOperationException iex => BuildErrorResult(
                StatusCodes.Status409Conflict,
                tool: toolLabel,
                code: CliErrorCodes.GOVERNANCE_GATE,
                message: iex.Message),
            _ => BuildErrorResult(
                StatusCodes.Status500InternalServerError,
                tool: toolLabel,
                code: CliErrorCodes.INTERNAL_ERROR,
                message: ex.Message)
        };
    }

    private static (long? Value, string? Error) ResolveIfRevision(HttpContext httpContext, long? bodyValue)
    {
        long? headerValue = null;
        string? rawHeader = httpContext.Request.Headers[ProtocolConsts.HEADER_IF_REVISION].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(rawHeader))
        {
            if (!long.TryParse(rawHeader.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsed) || parsed <= 0)
            {
                return (null, $"请求头 {ProtocolConsts.HEADER_IF_REVISION} 必须为正整数，实际收到：{rawHeader}");
            }
            headerValue = parsed;
        }

        if (bodyValue.HasValue && bodyValue.Value <= 0)
        {
            return (null, $"字段 ifRevision 必须为正整数，实际收到：{bodyValue.Value}");
        }

        if (headerValue.HasValue && bodyValue.HasValue && headerValue.Value != bodyValue.Value)
        {
            return (null, $"请求头 {ProtocolConsts.HEADER_IF_REVISION} ({headerValue.Value}) 与请求体 ifRevision ({bodyValue.Value}) 不一致。");
        }

        return (bodyValue ?? headerValue, null);
    }

    private static (string? Value, string? Error) ResolveIdempotencyKey(HttpContext httpContext, string? bodyValue)
    {
        string? headerValue = httpContext.Request.Headers[ProtocolConsts.HEADER_IDEMPOTENCY_KEY].FirstOrDefault()?.Trim();
        string? normalizedBody = string.IsNullOrWhiteSpace(bodyValue) ? null : bodyValue.Trim();
        if (string.IsNullOrWhiteSpace(headerValue))
        {
            headerValue = null;
        }

        if (headerValue is not null && normalizedBody is not null &&
            !string.Equals(headerValue, normalizedBody, StringComparison.Ordinal))
        {
            return (null, $"请求头 {ProtocolConsts.HEADER_IDEMPOTENCY_KEY} 与请求体 idempotencyKey 不一致。");
        }

        string? resolved = normalizedBody ?? headerValue;
        if (resolved is not null && !ProtocolConsts.IsValidIdempotencyKey(resolved))
        {
            return (null, $"幂等执行键 '{resolved}' 格式无效，须满足 {ProtocolConsts.IDEMPOTENCY_KEY_PATTERN}。");
        }

        return (resolved, null);
    }

    private static bool ResolveBriefFlag(HttpContext httpContext, bool? bodyValue)
    {
        if (bodyValue.HasValue)
        {
            return bodyValue.Value;
        }

        string? rawHeader = httpContext.Request.Headers[ProtocolConsts.HEADER_BRIEF].FirstOrDefault()?.Trim();
        return string.Equals(rawHeader, "true", StringComparison.OrdinalIgnoreCase)
            || string.Equals(rawHeader, "1", StringComparison.Ordinal);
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

    private static McpRequestContext ExtractEnrichedRequestContext(HttpRequest request)
    {
        McpRequestContext baseCtx = BoardRequestContextResolver.ExtractRequestContext(request);
        string? adapterName = BoardApiEndpoints.ExtractOptionalHeaderOrQuery(
            request,
            ProtocolConsts.HEADER_ADAPTER,
            ProtocolConsts.QUERY_ADAPTER);
        string? orchestratorToken = request.Headers[ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN].FirstOrDefault();
        if (string.IsNullOrWhiteSpace(orchestratorToken))
        {
            orchestratorToken = null;
        }
        else
        {
            orchestratorToken = orchestratorToken.Trim();
        }

        return baseCtx with
        {
            AdapterName = adapterName ?? baseCtx.AdapterName,
            OrchestratorToken = orchestratorToken ?? baseCtx.OrchestratorToken
        };
    }

    private static (string? ErrorCode, string? Message) ValidateRoleToolPermission(string? effectiveRole, string toolName, JsonElement args)
    {
        if (string.Equals(effectiveRole, ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
        {
            if (!McpToolCatalog.IsWorkerTool(toolName))
            {
                return (CliErrorCodes.CLI_ROLE_FORBIDDEN, $"角色 'worker' 仅允许调用 {McpToolCatalog.GetWorkerProfileToolNames().Count} 项施工核心工具，已拒绝越权调用 '{toolName}'。");
            }

            if (string.Equals(toolName, "board_manage_governance", StringComparison.Ordinal))
            {
                string? action = McpJsonArgReader.GetString(args, "action")?.Trim().ToLowerInvariant();
                if (string.IsNullOrWhiteSpace(action) || !McpToolCatalog.WorkerAllowedGovernanceActions.Contains(action))
                {
                    return (CliErrorCodes.CLI_ROLE_FORBIDDEN, $"角色 'worker' 在 board_manage_governance 下仅允许 action=get|check_scope|request_expand|record_review，已拒绝 '{action ?? "<empty>"}'。");
                }
            }

            if (string.Equals(toolName, "board_workflow_run", StringComparison.Ordinal))
            {
                string? action = McpJsonArgReader.GetString(args, "action")?.Trim().ToLowerInvariant();
                if (string.Equals(action, "splice", StringComparison.OrdinalIgnoreCase))
                {
                    return (CliErrorCodes.CLI_ROLE_FORBIDDEN, "角色 'worker' 禁止调用运行期热插桩（wf splice）；仅允许 orchestrator / ops 角色执行。");
                }

                if (action is "retry_step" or "resolve_approval" or "steer")
                {
                    return (CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN, $"角色 'worker' 禁止调用协调者流程控制动作 '{action}'；仅允许持有有效令牌的协调者或本机 UI 执行。");
                }
            }

            return (null, null);
        }

        if (string.Equals(effectiveRole, ProtocolConsts.ROLE_ORCHESTRATOR, StringComparison.OrdinalIgnoreCase))
        {
            if (!McpToolCatalog.IsOrchestratorTool(toolName))
            {
                return (CliErrorCodes.CLI_ROLE_FORBIDDEN, $"角色 'orchestrator' 仅允许调用 {McpToolCatalog.GetOrchestratorToolNames().Count} 项编排/施工工具，已拒绝调用纯运维工具 '{toolName}'。");
            }
        }

        return (null, null);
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
