using System.Diagnostics;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Extensions;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Protocol;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

public enum ToolInvocationChannel
{
    Mcp,
    McpAppUi,
    Cli
}

public sealed record ToolInvocationContext(
    ToolInvocationChannel Channel,
    McpSessionState? Session = null,
    McpRequestContext? RequestContext = null,
    string? ExplicitRepoId = null,
    long? ExplicitTaskId = null,
    string? Role = null,
    long? IfRevision = null,
    string? IdempotencyKey = null,
    bool Brief = false);

public sealed record ToolInvocationResult(
    bool Ok,
    string ToolName,
    object? Data,
    string Text,
    string? ResolvedRepoId,
    long? BoundTaskId,
    long ElapsedMs,
    string? ErrorCode = null,
    string? ErrorMessage = null,
    object? ErrorDetails = null,
    int SuggestedHttpStatusCode = StatusCodes.Status200OK,
    string Protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
    bool? StateChanged = null,
    bool? Replayed = null,
    long? RevisionBefore = null,
    long? RevisionAfter = null,
    bool? Verified = null,
    string? ReceiptId = null)
{
    public object ToMcpProtocolResult()
    {
        if (Ok)
        {
            return new
            {
                content = new object[]
                {
                    new { type = "text", text = Text }
                },
                structuredContent = Data,
                isError = false
            };
        }

        if (ErrorDetails is not null)
        {
            return new
            {
                content = new object[]
                {
                    new { type = "text", text = Text }
                },
                structuredContent = ErrorDetails,
                isError = true
            };
        }

        return new
        {
            content = new object[]
            {
                new { type = "text", text = Text }
            },
            isError = true
        };
    }
}

/// <summary>
/// 多仓库与无仓库模式兼容的顶层 MCP JSON-RPC 与 CLI 统一分发器：
/// 负责处理全局工具（仓库管理、用户配置、适配器、性能计划、空仓看板快照与 UI 资源），
/// 并将单仓工单工具精准路由到目标仓库对应的 BoardMcpToolDispatcher。
/// </summary>
public sealed class MultiRepoMcpDispatcher
{
    public static IReadOnlySet<string> SupportedToolNames { get; } = new HashSet<string>(StringComparer.Ordinal)
    {
        "board_manage_repositories",
        McpToolCatalog.OPEN_BOARD_TOOL_NAME,
        "board_get_snapshot",
        "board_manage_adapter",
        "board_manage_performance_plans",
        "board_manage_update",
        "board_manage_system",
        "board_list_models",
        "board_get_logs",
        "board_manage_workflows",
        "board_workflow_run",
        BoardMcpExtensionHandler.TOOL_NAME,
        McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME
    };

    internal static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = false,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly BoardRepositoryManager _repoManager;
    private readonly BoardMcpAdapterHandler _globalAdapterHandler;
    private readonly BoardMcpPerformanceHandler _globalPerformanceHandler;
    private readonly BoardMcpWorkflowHandler _workflowHandler;
    private readonly BoardMcpExtensionHandler _extensionHandler;
    private readonly McpSessionStore _sessionStore;
    private readonly UpdateService? _updateService;
    private readonly ServerLifecycleService? _lifecycleService;
    private readonly ISessionHibernateCoordinator? _hibernateCoordinator;
    private readonly McpExposureMode _defaultMcpMode;
    private readonly ILogger<MultiRepoMcpDispatcher> _logger;

    public MultiRepoMcpDispatcher(
        BoardRepositoryManager repoManager,
        ILogger<MultiRepoMcpDispatcher> logger,
        UpdateService? updateService = null,
        ServerLifecycleService? lifecycleService = null,
        SessionLocalWorkflowService? sessionLocalWorkflowService = null,
        McpSessionStore? sessionStore = null,
        ISessionHibernateCoordinator? hibernateCoordinator = null,
        McpExposureMode defaultMcpMode = McpExposureMode.Full,
        AdapterManagementService? adapterManagementService = null,
        BoardMcpWorkflowHandler? workflowHandler = null)
    {
        _repoManager = repoManager;
        _logger = logger;
        _updateService = updateService;
        _lifecycleService = lifecycleService;
        _hibernateCoordinator = hibernateCoordinator ?? repoManager.HibernateCoordinator;
        _sessionStore = sessionStore ?? new McpSessionStore();
        _defaultMcpMode = defaultMcpMode;
        _globalAdapterHandler = adapterManagementService is not null
            ? new BoardMcpAdapterHandler(adapterManagementService)
            : new BoardMcpAdapterHandler(
                repoManager.AdapterRegistry,
                modelCatalog: null,
                notifier: repoManager.Notifier);
        _globalPerformanceHandler = new BoardMcpPerformanceHandler(
            performancePlanService: repoManager.PerformancePlanService,
            coordinator: null);
        _workflowHandler = workflowHandler ?? new BoardMcpWorkflowHandler(
            new WorkflowApplicationService(
                repoManager,
                sessionLocalWorkflowService ?? repoManager.SessionLocalWorkflowService,
                repoManager.DelegatedWorkflowService),
            logger);
        _extensionHandler = new BoardMcpExtensionHandler(repoManager);
    }

    public McpSessionStore SessionStore => _sessionStore;

    public McpExposureMode DefaultMcpMode => _defaultMcpMode;

    public McpExposureMode ResolveEffectiveMcpMode(McpSessionState? session, McpRequestContext? requestContext)
    {
        return requestContext?.ExposureMode
            ?? session?.ExposureMode
            ?? _defaultMcpMode;
    }

    public bool CloseSession(string? sessionId) => _sessionStore.RemoveSession(sessionId);

    public async Task<string?> HandleJsonRpcAsync(string requestBody, CancellationToken cancellationToken)
    {
        return await HandleJsonRpcAsync(requestBody, sessionIdHeader: null, cancellationToken).ConfigureAwait(false);
    }

    public async Task<string?> HandleJsonRpcAsync(string requestBody, string? sessionIdHeader, CancellationToken cancellationToken)
    {
        McpJsonRpcHttpResult httpResult = await HandleHttpJsonRpcAsync(requestBody, sessionIdHeader, cancellationToken)
            .ConfigureAwait(false);
        return httpResult.ResponseJson;
    }

    public async Task<McpJsonRpcHttpResult> HandleHttpJsonRpcAsync(
        string requestBody,
        string? sessionIdHeader,
        CancellationToken cancellationToken)
    {
        return await HandleHttpJsonRpcAsync(
            requestBody,
            sessionIdHeader,
            requestContext: null,
            cancellationToken).ConfigureAwait(false);
    }

    public async Task<McpJsonRpcHttpResult> HandleHttpJsonRpcAsync(
        string requestBody,
        string? sessionIdHeader,
        McpRequestContext? requestContext,
        CancellationToken cancellationToken)
    {
        using JsonDocument doc = JsonDocument.Parse(requestBody);
        JsonElement root = doc.RootElement;

        bool hasId = root.TryGetProperty("id", out JsonElement idElement);
        object? id = hasId ? ExtractJsonValue(idElement) : null;
        string method = root.TryGetProperty("method", out JsonElement mEl) ? (mEl.GetString() ?? string.Empty) : string.Empty;

        McpSessionState? activeSession = null;
        if (string.Equals(method, "initialize", StringComparison.Ordinal))
        {
            (object initResult, McpSessionState createdSession) = HandleInitialize(root, requestContext);
            string initJson = JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id,
                result = initResult
            }, JsonOptions);
            return new McpJsonRpcHttpResult(
                StatusCodes.Status200OK,
                initJson,
                SessionId: createdSession.SessionId,
                IsSessionExpired: false);
        }

        if (!string.IsNullOrWhiteSpace(sessionIdHeader))
        {
            if (!_sessionStore.TryGetAndTouch(sessionIdHeader, out activeSession))
            {
                string expiredJson = JsonSerializer.Serialize(new
                {
                    jsonrpc = "2.0",
                    id,
                    error = new
                    {
                        code = -32001,
                        message = "[SESSION_EXPIRED] MCP 会话不存在或已过期，请重新执行 initialize。",
                        data = new
                        {
                            code = McpSessionStore.SESSION_EXPIRED_CODE
                        }
                    }
                }, JsonOptions);
                return new McpJsonRpcHttpResult(
                    StatusCodes.Status404NotFound,
                    expiredJson,
                    SessionId: null,
                    IsSessionExpired: true);
            }
        }

        if (!hasId && method.StartsWith("notifications/", StringComparison.Ordinal))
        {
            return new McpJsonRpcHttpResult(
                StatusCodes.Status202Accepted,
                ResponseJson: null,
                SessionId: activeSession?.SessionId,
                IsSessionExpired: false);
        }

        try
        {
            if (method is not (
                "ping" or
                "tools/list" or
                "resources/list" or
                "resources/read" or
                "resources/templates/list" or
                "prompts/list" or
                "tools/call"))
            {
                _logger.LogDebug("收到未知或未实现的 MCP 方法 {Method}，返回标准 JSON-RPC -32601。", method);
                string methodNotFoundJson = JsonSerializer.Serialize(new
                {
                    jsonrpc = "2.0",
                    id,
                    error = new
                    {
                        code = -32601,
                        message = $"Method not found: {method}"
                    }
                }, JsonOptions);
                return new McpJsonRpcHttpResult(
                    StatusCodes.Status200OK,
                    methodNotFoundJson,
                    SessionId: activeSession?.SessionId,
                    IsSessionExpired: false);
            }

            bool supportsMcpAppUi = activeSession?.SupportsMcpAppUi == true;
            string? effectiveToolProfile = FirstNonEmpty(requestContext?.ToolProfile, activeSession?.ToolProfile);
            McpExposureMode effectiveMcpMode = ResolveEffectiveMcpMode(activeSession, requestContext);
            object result = method switch
            {
                "ping" => new { },
                "tools/list" => new
                {
                    tools = McpToolCatalog.BuildToolDefinitions(
                        includeMcpAppOnlyApproval: supportsMcpAppUi,
                        toolProfile: effectiveToolProfile,
                        exposureMode: effectiveMcpMode)
                },
                "resources/list" => HandleResourcesList(),
                "resources/read" => HandleResourcesRead(root),
                "resources/templates/list" => new { resourceTemplates = Array.Empty<object>() },
                "prompts/list" => new { prompts = Array.Empty<object>() },
                "tools/call" => await HandleToolCallAsync(root, activeSession, requestContext, cancellationToken).ConfigureAwait(false),
                _ => throw new InvalidOperationException($"Unreachable MCP method: {method}")
            };

            string okJson = JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id,
                result
            }, JsonOptions);
            return new McpJsonRpcHttpResult(
                StatusCodes.Status200OK,
                okJson,
                SessionId: activeSession?.SessionId,
                IsSessionExpired: false);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "处理 MCP 方法 {Method} 时返回错误", method);
            string errJson = JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id,
                error = new
                {
                    code = -32603,
                    message = ex.Message
                }
            }, JsonOptions);
            return new McpJsonRpcHttpResult(
                StatusCodes.Status200OK,
                errJson,
                SessionId: activeSession?.SessionId,
                IsSessionExpired: false);
        }
    }

    private async Task<object> HandleToolCallAsync(
        JsonElement root,
        McpSessionState? session,
        McpRequestContext? requestContext,
        CancellationToken cancellationToken)
    {
        if (!root.TryGetProperty("params", out JsonElement paramsEl) ||
            !paramsEl.TryGetProperty("name", out JsonElement nameEl))
        {
            throw new ArgumentException("tools/call 缺少 params.name。");
        }

        string toolName = nameEl.GetString() ?? string.Empty;
        JsonElement args = paramsEl.TryGetProperty("arguments", out JsonElement argsEl) && argsEl.ValueKind == JsonValueKind.Object
            ? argsEl
            : default;

        McpExposureMode effectiveMode = ResolveEffectiveMcpMode(session, requestContext);

        // 极薄 UI-Only 代理通道：board_ui_call（在 UiOnly 与 Full 模式下均可用，供 McpAppUi 统一转发）。
        if (string.Equals(toolName, McpToolCatalog.UI_CALL_TOOL_NAME, StringComparison.Ordinal))
        {
            // 安全门禁 ②：强验会话具备 MCP App UI 能力，严禁普通 AI 会话调用 UI 代理工具。
            if (session?.SupportsMcpAppUi != true)
            {
                _logger.LogWarning(
                    "UiCallAuditDenied channel=mcp tool=board_ui_call sessionId={SessionId} client={ClientName} reason=SupportsMcpAppUi_false",
                    session?.SessionId ?? "<none>",
                    session?.ClientName ?? "<unknown>");
                string deniedMsg =
                    "board_ui_call 仅限具备 MCP App UI 能力的宿主会话调用，禁止 AI 直接调用看板 UI 代理通道。";
                return WrapStructuredToolError(
                    CliErrorCodes.UI_CAPABILITY_REQUIRED,
                    deniedMsg,
                    new
                    {
                        code = CliErrorCodes.UI_CAPABILITY_REQUIRED,
                        error = $"[{CliErrorCodes.UI_CAPABILITY_REQUIRED}] {deniedMsg}"
                    });
            }

            string innerTool = (McpJsonArgReader.GetString(args, "tool") ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(innerTool))
            {
                string missingMsg = "board_ui_call 缺少必填参数 tool。";
                return WrapStructuredToolError(
                    CliErrorCodes.INVALID_ARGUMENTS,
                    missingMsg,
                    new { code = CliErrorCodes.INVALID_ARGUMENTS, error = missingMsg });
            }

            // 安全门禁 ①：42 工具静态白名单（拒绝递归 board_ui_call、拒绝未知/非 UI 工具）。
            if (!McpToolCatalog.IsUiAllowedTool(innerTool))
            {
                _logger.LogWarning(
                    "UiCallAuditDenied channel=mcp_app tool=board_ui_call innerTool={InnerTool} sessionId={SessionId} reason=NotInUiWhitelist",
                    innerTool,
                    session.SessionId);
                string forbiddenMsg =
                    $"board_ui_call 拒绝调用未授权工具 '{innerTool}'（仅放行 {McpToolCatalog.UiAllowedToolNames.Count} 项看板 UI 静态白名单工具）。";
                return WrapStructuredToolError(
                    CliErrorCodes.UI_TOOL_FORBIDDEN,
                    forbiddenMsg,
                    new
                    {
                        code = CliErrorCodes.UI_TOOL_FORBIDDEN,
                        tool = innerTool,
                        error = $"[{CliErrorCodes.UI_TOOL_FORBIDDEN}] {forbiddenMsg}"
                    });
            }

            JsonElement innerArgs = args.ValueKind == JsonValueKind.Object &&
                args.TryGetProperty("args", out JsonElement innerArgsEl) &&
                innerArgsEl.ValueKind == JsonValueKind.Object
                    ? innerArgsEl
                    : default;
            string? outerRepoId = McpJsonArgReader.GetString(args, "repoId");

            ToolInvocationResult uiResult = await InvokeToolAsync(
                innerTool,
                innerArgs,
                new ToolInvocationContext(
                    Channel: ToolInvocationChannel.McpAppUi,
                    Session: session,
                    RequestContext: requestContext,
                    ExplicitRepoId: outerRepoId),
                cancellationToken).ConfigureAwait(false);
            return uiResult.ToMcpProtocolResult();
        }

        // 安全门禁 ④：UiOnly 模式下直调旧 board_* 工具一律拦截，引导改用 agentboard CLI。
        if (effectiveMode == McpExposureMode.UiOnly &&
            !string.Equals(toolName, McpToolCatalog.OPEN_BOARD_TOOL_NAME, StringComparison.Ordinal))
        {
            string uiOnlyMsg =
                $"当前 MCP 端点运行在极薄 UI-Only 模式，禁止直调旧工具 '{toolName}'；请改用 `agentboard` CLI（例如 `agentboard help`）执行工单与仓库操作。";
            return WrapStructuredToolError(
                CliErrorCodes.MCP_UI_ONLY_MODE,
                uiOnlyMsg,
                new
                {
                    code = CliErrorCodes.MCP_UI_ONLY_MODE,
                    tool = toolName,
                    error = $"[{CliErrorCodes.MCP_UI_ONLY_MODE}] {uiOnlyMsg}"
                });
        }

        string? mcpToolProfile = FirstNonEmpty(requestContext?.ToolProfile, session?.ToolProfile);
        string? mcpRole = string.Equals(mcpToolProfile, ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase)
            ? ProtocolConsts.ROLE_WORKER
            : null;
        ToolInvocationResult invocationResult = await InvokeToolAsync(
            toolName,
            args,
            new ToolInvocationContext(
                Channel: ToolInvocationChannel.Mcp,
                Session: session,
                RequestContext: requestContext,
                Role: mcpRole),
            cancellationToken).ConfigureAwait(false);
        return invocationResult.ToMcpProtocolResult();
    }

    /// <summary>
    /// 统一工具执行内核（SSOT）：供 /api/cli/invoke、/mcp (Full) 与 /mcp board_ui_call 共享全部路由、门禁与业务执行。
    /// 统一承载 agentboard.collab/1 乐观并发修订校验、幂等执行键台账、四态回执与 --brief 投影。
    /// </summary>
    public async Task<ToolInvocationResult> InvokeToolAsync(
        string toolName,
        JsonElement args,
        ToolInvocationContext context,
        CancellationToken cancellationToken)
    {
        Stopwatch totalSw = Stopwatch.StartNew();

        string? idempotencyKey = FirstNonEmpty(
            context.IdempotencyKey,
            McpJsonArgReader.GetString(args, "idempotencyKey"));
        if (!string.IsNullOrWhiteSpace(idempotencyKey) && !ProtocolConsts.IsValidIdempotencyKey(idempotencyKey))
        {
            string msg = $"幂等执行键 '{idempotencyKey}' 格式无效，须满足 {ProtocolConsts.IDEMPOTENCY_KEY_PATTERN}。";
            return new ToolInvocationResult(
                Ok: false,
                ToolName: toolName,
                Data: null,
                Text: msg,
                ResolvedRepoId: null,
                BoundTaskId: null,
                ElapsedMs: totalSw.ElapsedMilliseconds,
                ErrorCode: CliErrorCodes.INVALID_ARGUMENTS,
                ErrorMessage: msg,
                ErrorDetails: new
                {
                    code = CliErrorCodes.INVALID_ARGUMENTS,
                    idempotencyKey,
                    pattern = ProtocolConsts.IDEMPOTENCY_KEY_PATTERN
                },
                SuggestedHttpStatusCode: StatusCodes.Status400BadRequest);
        }

        if (context.IfRevision.HasValue && context.IfRevision.Value <= 0)
        {
            string msg = $"ifRevision 必须为正整数，实际收到：{context.IfRevision.Value}";
            return new ToolInvocationResult(
                Ok: false,
                ToolName: toolName,
                Data: null,
                Text: msg,
                ResolvedRepoId: null,
                BoundTaskId: null,
                ElapsedMs: totalSw.ElapsedMilliseconds,
                ErrorCode: CliErrorCodes.INVALID_ARGUMENTS,
                ErrorMessage: msg,
                SuggestedHttpStatusCode: StatusCodes.Status400BadRequest);
        }

        bool brief = context.Brief || (McpJsonArgReader.GetBool(args, "brief") ?? false);

        RepoRoutingResolution preRouting = BoardRequestContextResolver.ResolveRepoRouting(
            _repoManager,
            args,
            context.Session,
            context.RequestContext,
            requireRegisteredWorkspaceCwd: false,
            explicitRepoOverride: context.ExplicitRepoId);
        BoardRepositoryContext? preCtx = !string.IsNullOrWhiteSpace(preRouting.RepoSelector)
            ? _repoManager.TryGetContext(preRouting.RepoSelector)
            : _repoManager.TryGetContext(null);
        string? preRepoId = preCtx?.Config.RepositoryId;
        long? preTaskId = McpJsonArgReader.GetLong(args, "taskId")
            ?? context.ExplicitTaskId
            ?? (preCtx is not null
                ? BoardRequestContextResolver.ResolveBoundTaskId(
                    _repoManager,
                    args,
                    preCtx,
                    context.Session,
                    context.RequestContext,
                    explicitTaskIdOverride: context.ExplicitTaskId,
                    explicitRepoOverride: context.ExplicitRepoId)
                : null);

        long? revisionBefore = preCtx is not null && preTaskId is > 0
            ? TryGetPositiveTaskRevision(preCtx, preTaskId.Value)
            : null;

        bool isWorkflowSplice = string.Equals(toolName, "board_workflow_run", StringComparison.Ordinal)
            && string.Equals(McpJsonArgReader.GetString(args, "action")?.Trim(), "splice", StringComparison.OrdinalIgnoreCase);
        bool useOuterIdempotencyStore = !string.IsNullOrWhiteSpace(idempotencyKey)
            && !string.Equals(toolName, BoardMcpExtensionHandler.TOOL_NAME, StringComparison.Ordinal)
            && !isWorkflowSplice;
        CliIdempotencyStore? idempotencyStore = null;
        string? idempotencyRepoScope = null;
        string? requestSha256 = null;
        if (useOuterIdempotencyStore)
        {
            idempotencyStore = preCtx?.IdempotencyStore ?? _repoManager.GlobalIdempotencyStore;
            idempotencyRepoScope = CliIdempotencyStore.NormalizeRepoScope(preRepoId);
            requestSha256 = ComputeCanonicalInvocationDigest(
                toolName,
                idempotencyRepoScope,
                context.ExplicitTaskId,
                context.IfRevision,
                args);

            CliIdempotencyLookupResult lookup = idempotencyStore.Lookup(
                idempotencyRepoScope,
                toolName,
                idempotencyKey!,
                requestSha256);

            if (lookup.Status == CliIdempotencyLookupStatus.DigestConflict && lookup.Record is not null)
            {
                string conflictMsg = $"幂等执行键 '{idempotencyKey}' 已被用于不同参数的 '{toolName}' 请求，拒绝重复执行。";
                return new ToolInvocationResult(
                    Ok: false,
                    ToolName: toolName,
                    Data: null,
                    Text: conflictMsg,
                    ResolvedRepoId: preRepoId,
                    BoundTaskId: preTaskId,
                    ElapsedMs: totalSw.ElapsedMilliseconds,
                    ErrorCode: CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT,
                    ErrorMessage: conflictMsg,
                    ErrorDetails: new
                    {
                        code = CliErrorCodes.IDEMPOTENCY_KEY_CONFLICT,
                        idempotencyKey,
                        tool = toolName,
                        repoId = idempotencyRepoScope,
                        existingRequestSha256 = lookup.Record.RequestSha256,
                        incomingRequestSha256 = requestSha256,
                        retryable = false
                    },
                    SuggestedHttpStatusCode: StatusCodes.Status409Conflict);
            }

            if (lookup.Status == CliIdempotencyLookupStatus.ReplayHit && lookup.Record is not null)
            {
                JsonElement cachedData = ParseJsonElementOrNull(lookup.Record.ResponseDataJson);
                object? replayData = cachedData.ValueKind is JsonValueKind.Null or JsonValueKind.Undefined
                    ? null
                    : (brief ? CliBriefResponseProjector.Project(toolName, cachedData) : cachedData);
                string replayText = brief && replayData is JsonElement projEl
                    ? JsonSerializer.Serialize(projEl, JsonOptions)
                    : lookup.Record.ResponseText;
                return new ToolInvocationResult(
                    Ok: true,
                    ToolName: toolName,
                    Data: replayData,
                    Text: replayText,
                    ResolvedRepoId: string.Equals(lookup.Record.RepoId, CliIdempotencyStore.GLOBAL_REPO_SCOPE, StringComparison.Ordinal)
                        ? preRepoId
                        : lookup.Record.RepoId,
                    BoundTaskId: lookup.Record.BoundTaskId ?? preTaskId,
                    ElapsedMs: totalSw.ElapsedMilliseconds,
                    Protocol: ProtocolConsts.COLLAB_PROTOCOL_VERSION,
                    StateChanged: false,
                    Replayed: true,
                    RevisionBefore: lookup.Record.RevisionBefore,
                    RevisionAfter: lookup.Record.RevisionAfter,
                    Verified: lookup.Record.Verified,
                    ReceiptId: lookup.Record.ReceiptId);
            }
        }

        using IDisposable revisionScope = BoardMcpToolDispatcher.BeginExpectedRevisionScope(context.IfRevision);
        ToolInvocationResult coreResult = await InvokeToolCoreAsync(toolName, args, context, cancellationToken)
            .ConfigureAwait(false);

        if (!coreResult.Ok)
        {
            return coreResult with { Protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION };
        }

        string? resolvedRepoId = coreResult.ResolvedRepoId ?? preRepoId;
        BoardRepositoryContext? postCtx = !string.IsNullOrWhiteSpace(resolvedRepoId)
            ? _repoManager.TryGetContext(resolvedRepoId)
            : preCtx;
        long? effectiveTaskIdAfter = coreResult.BoundTaskId ?? preTaskId ?? TryExtractTaskIdFromData(coreResult.Data);
        long? revisionAfter = postCtx is not null && effectiveTaskIdAfter is > 0
            ? TryGetPositiveTaskRevision(postCtx, effectiveTaskIdAfter.Value)
            : null;

        bool? stateChanged = coreResult.StateChanged ?? DetermineStateChanged(toolName, args, revisionBefore, revisionAfter);
        bool? verified = coreResult.Verified ?? DetermineVerified(toolName, args, coreResult.Data);
        bool replayed = coreResult.Replayed ?? false;
        string receiptId = $"rcpt_{Guid.NewGuid():N}";

        if (idempotencyStore is not null &&
            !string.IsNullOrWhiteSpace(idempotencyKey) &&
            !string.IsNullOrWhiteSpace(requestSha256))
        {
            string fullDataJson = coreResult.Data is null
                ? "null"
                : JsonSerializer.Serialize(coreResult.Data, JsonOptions);
            idempotencyStore.Save(new CliIdempotencyRecord
            {
                RepoId = idempotencyRepoScope ?? CliIdempotencyStore.GLOBAL_REPO_SCOPE,
                Tool = toolName,
                IdempotencyKey = idempotencyKey,
                RequestSha256 = requestSha256,
                HttpStatusCode = StatusCodes.Status200OK,
                ResponseDataJson = fullDataJson,
                ResponseText = coreResult.Text,
                ReceiptId = receiptId,
                BoundTaskId = effectiveTaskIdAfter,
                RevisionBefore = revisionBefore,
                RevisionAfter = revisionAfter,
                Verified = verified,
                CreatedAtUtc = DateTimeOffset.UtcNow
            });
        }

        object? finalData = coreResult.Data;
        string finalText = coreResult.Text;
        if (brief && finalData is not null)
        {
            JsonElement rawEl = finalData is JsonElement existingEl
                ? existingEl
                : JsonSerializer.SerializeToElement(finalData, JsonOptions);
            JsonElement projected = CliBriefResponseProjector.Project(toolName, rawEl);
            finalData = projected;
            finalText = JsonSerializer.Serialize(projected, JsonOptions);
        }

        return coreResult with
        {
            Data = finalData,
            Text = finalText,
            ElapsedMs = totalSw.ElapsedMilliseconds,
            Protocol = ProtocolConsts.COLLAB_PROTOCOL_VERSION,
            StateChanged = stateChanged,
            Replayed = replayed,
            RevisionBefore = revisionBefore,
            RevisionAfter = revisionAfter,
            Verified = verified,
            ReceiptId = receiptId
        };
    }

    private async Task<ToolInvocationResult> InvokeToolCoreAsync(
        string toolName,
        JsonElement args,
        ToolInvocationContext context,
        CancellationToken cancellationToken)
    {
        Stopwatch sw = Stopwatch.StartNew();
        McpSessionState? session = context.Session;
        McpRequestContext? requestContext = context.RequestContext;
        string? explicitRepoId = context.ExplicitRepoId;
        long? explicitTaskId = context.ExplicitTaskId;

        using IDisposable? approvalScope = context.Channel == ToolInvocationChannel.Cli
            ? TaskGovernanceService.BeginAgentApprovalSourceScope(ProtocolConsts.CHANNEL_APPROVAL_SOURCE_CLI)
            : null;

        try
        {
            // 1. 仓库与用户配置管理工具（始终全局可用，包括无仓库模式与未登记工作区）。
            if (string.Equals(toolName, "board_manage_repositories", StringComparison.Ordinal))
            {
                object payload = await HandleManageRepositoriesAsync(args, cancellationToken).ConfigureAwait(false);
                return BuildSuccess(toolName, payload, resolvedRepoId: _repoManager.GetActiveRepositoryId(), boundTaskId: null, sw);
            }

            RepoRoutingResolution softRouting = BoardRequestContextResolver.ResolveRepoRouting(
                _repoManager,
                args,
                session,
                requestContext,
                requireRegisteredWorkspaceCwd: false,
                explicitRepoOverride: explicitRepoId);
            string? softRepoSelector = softRouting.RepoSelector;
            // Cli 与直连 Mcp 通道必须严格拦截未登记工作区 cwd 防止跨仓误操作；
            // McpAppUi（board_ui_call，已受 SupportsMcpAppUi 与 42 工具静态白名单门禁保护）操作当前 UI 展示的激活仓（与 open_agent_board / board_get_snapshot / Web UI 一致）。
            bool enforceRegisteredWorkspaceCwd = context.Channel != ToolInvocationChannel.McpAppUi;

            // 2. 看板入口与快照（无仓库模式也必须正常返回；若显式指定了不存在的 repoId 则明确报错）。
            if (string.Equals(toolName, McpToolCatalog.OPEN_BOARD_TOOL_NAME, StringComparison.Ordinal))
            {
                if (!string.IsNullOrWhiteSpace(softRepoSelector) && _repoManager.TryGetContext(softRepoSelector) is null)
                {
                    throw new NoActiveRepositoryException($"找不到指定仓库 '{softRepoSelector}'（或该仓库目录不可用）。");
                }

                object payload = _repoManager.BuildBoardPayload(filter: null, softRepoSelector);
                string summaryText = BuildOpenBoardSummaryText(softRepoSelector);
                string? resolvedRepo = _repoManager.TryGetContext(softRepoSelector)?.Config.RepositoryId
                    ?? _repoManager.GetActiveRepositoryId();
                return BuildSuccessWithText(toolName, payload, summaryText, resolvedRepo, boundTaskId: null, sw);
            }

            if (string.Equals(toolName, "board_get_snapshot", StringComparison.Ordinal))
            {
                if (!string.IsNullOrWhiteSpace(softRepoSelector) && _repoManager.TryGetContext(softRepoSelector) is null)
                {
                    throw new NoActiveRepositoryException($"找不到指定仓库 '{softRepoSelector}'（或该仓库目录不可用）。");
                }

                TaskFilterQuery filter = McpFilterArgParser.ParseOrDefault(args);
                object payload = _repoManager.BuildBoardPayload(filter, softRepoSelector);
                string? resolvedRepo = _repoManager.TryGetContext(softRepoSelector)?.Config.RepositoryId
                    ?? _repoManager.GetActiveRepositoryId();
                return BuildSuccess(toolName, payload, resolvedRepo, boundTaskId: null, sw);
            }

            // 3. 适配器管理与性能计划（无仓库模式下亦可全局操作）。
            if (string.Equals(toolName, "board_manage_adapter", StringComparison.Ordinal))
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(softRepoSelector);
                object payload = await _globalAdapterHandler
                    .HandleManageAdapterAsync(args, cancellationToken, ctx?.ModelCatalog)
                    .ConfigureAwait(false);
                return BuildSuccess(toolName, payload, ctx?.Config.RepositoryId, boundTaskId: null, sw);
            }

            if (string.Equals(toolName, "board_manage_performance_plans", StringComparison.Ordinal))
            {
                object payload = await _globalPerformanceHandler.HandleManagePerformancePlansAsync(args, cancellationToken).ConfigureAwait(false);
                return BuildSuccess(toolName, payload, resolvedRepoId: null, boundTaskId: null, sw);
            }

            if (string.Equals(toolName, "board_manage_update", StringComparison.Ordinal))
            {
                object payload = await HandleManageUpdateAsync(args, cancellationToken).ConfigureAwait(false);
                return BuildSuccess(toolName, payload, resolvedRepoId: null, boundTaskId: null, sw);
            }

            if (string.Equals(toolName, "board_manage_system", StringComparison.Ordinal))
            {
                object payload = await HandleManageSystemAsync(args, cancellationToken).ConfigureAwait(false);
                return BuildSuccess(toolName, payload, resolvedRepoId: null, boundTaskId: null, sw);
            }

            if (string.Equals(toolName, "board_list_models", StringComparison.Ordinal))
            {
                string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
                string? modelsRepoSelector = softRepoSelector;
                if (action is "save" or "delete")
                {
                    RepoRoutingResolution strictModelsRouting = BoardRequestContextResolver.ResolveRepoRouting(
                        _repoManager,
                        args,
                        session,
                        requestContext,
                        requireRegisteredWorkspaceCwd: enforceRegisteredWorkspaceCwd,
                        explicitRepoOverride: explicitRepoId);
                    if (strictModelsRouting.HasError)
                    {
                        return BuildRoutingError(toolName, strictModelsRouting, sw);
                    }

                    modelsRepoSelector = strictModelsRouting.RepoSelector;
                }

                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(modelsRepoSelector);
                if (ctx is null)
                {
                    if (action is "save" or "delete")
                    {
                        throw new NoActiveRepositoryException("当前未选择任何 Git 仓库，请先添加或切换仓库后再维护自定义模型。");
                    }

                    string? adapterName = McpJsonArgReader.GetString(args, "adapterName");
                    var allModels = BoardSnapshotPayloadBuilder.BuildGlobalModelsByAdapter(_repoManager.AdapterRegistry);
                    object payload = !string.IsNullOrWhiteSpace(adapterName)
                        ? new
                        {
                            adapterName = adapterName.Trim(),
                            models = allModels.TryGetValue(adapterName.Trim(), out var one) ? one : []
                        }
                        : new { modelsByAdapter = allModels };
                    return BuildSuccess(toolName, payload, resolvedRepoId: null, boundTaskId: null, sw);
                }
            }

            if (string.Equals(toolName, "board_get_logs", StringComparison.Ordinal))
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(softRepoSelector);
                if (ctx is null)
                {
                    return BuildSuccess(toolName, HandleGlobalLogs(args), resolvedRepoId: null, boundTaskId: null, sw);
                }
            }

            // 3.5 工作流库与运行态工具（零仓库模式下 global/session_local 可用；涉及 repo/task_worktree/task_bound 时防未登记 cwd 静默漂移）。
            if (string.Equals(toolName, "board_manage_workflows", StringComparison.Ordinal))
            {
                string? wfRepoSelector = softRepoSelector;
                if (RequiresRegisteredRepoForManageWorkflows(args))
                {
                    RepoRoutingResolution strictWfRouting = BoardRequestContextResolver.ResolveRepoRouting(
                        _repoManager,
                        args,
                        session,
                        requestContext,
                        requireRegisteredWorkspaceCwd: enforceRegisteredWorkspaceCwd,
                        explicitRepoOverride: explicitRepoId);
                    if (strictWfRouting.HasError)
                    {
                        return BuildRoutingError(toolName, strictWfRouting, sw);
                    }

                    wfRepoSelector = strictWfRouting.RepoSelector;
                }

                object payload = await _workflowHandler
                    .HandleManageWorkflowsAsync(args, wfRepoSelector, cancellationToken)
                    .ConfigureAwait(false);
                string? resolvedRepo = _repoManager.TryGetContext(wfRepoSelector)?.Config.RepositoryId;
                return BuildSuccess(toolName, payload, resolvedRepo, boundTaskId: null, sw);
            }

            if (string.Equals(toolName, "board_workflow_run", StringComparison.Ordinal))
            {
                string? runAction = McpJsonArgReader.GetString(args, "action")?.Trim().ToLowerInvariant();
                if (string.Equals(context.Role, ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
                {
                    if (string.Equals(runAction, "splice", StringComparison.OrdinalIgnoreCase))
                    {
                        sw.Stop();
                        const string forbiddenMsg = "角色 'worker' 禁止调用运行期热插桩（wf splice）；仅允许 orchestrator / ops 角色执行。";
                        return new ToolInvocationResult(
                            Ok: false,
                            ToolName: toolName,
                            Data: null,
                            Text: $"[{CliErrorCodes.CLI_ROLE_FORBIDDEN}] {forbiddenMsg}",
                            ResolvedRepoId: null,
                            BoundTaskId: null,
                            ElapsedMs: sw.ElapsedMilliseconds,
                            ErrorCode: CliErrorCodes.CLI_ROLE_FORBIDDEN,
                            ErrorMessage: forbiddenMsg,
                            ErrorDetails: new
                            {
                                code = CliErrorCodes.CLI_ROLE_FORBIDDEN,
                                tool = toolName,
                                action = "splice",
                                role = context.Role,
                                error = forbiddenMsg
                            },
                            SuggestedHttpStatusCode: StatusCodes.Status403Forbidden);
                    }

                    if (runAction is "retry_step" or "resolve_approval" or "steer")
                    {
                        sw.Stop();
                        string forbiddenMsg = $"角色 'worker' 禁止调用协调者流程控制动作 '{runAction}'；仅允许持有有效令牌的协调者或本机 UI 执行。";
                        return new ToolInvocationResult(
                            Ok: false,
                            ToolName: toolName,
                            Data: null,
                            Text: $"[{CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN}] {forbiddenMsg}",
                            ResolvedRepoId: null,
                            BoundTaskId: null,
                            ElapsedMs: sw.ElapsedMilliseconds,
                            ErrorCode: CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
                            ErrorMessage: forbiddenMsg,
                            ErrorDetails: new
                            {
                                code = CliErrorCodes.WORKER_FLOW_CONTROL_FORBIDDEN,
                                tool = toolName,
                                action = runAction,
                                role = context.Role,
                                error = forbiddenMsg
                            },
                            SuggestedHttpStatusCode: StatusCodes.Status403Forbidden);
                    }
                }

                string? runRepoSelector = softRepoSelector;
                if (RequiresRegisteredRepoForWorkflowRun(args))
                {
                    RepoRoutingResolution strictRunRouting = BoardRequestContextResolver.ResolveRepoRouting(
                        _repoManager,
                        args,
                        session,
                        requestContext,
                        requireRegisteredWorkspaceCwd: enforceRegisteredWorkspaceCwd,
                        explicitRepoOverride: explicitRepoId);
                    if (strictRunRouting.HasError)
                    {
                        return BuildRoutingError(toolName, strictRunRouting, sw);
                    }

                    runRepoSelector = strictRunRouting.RepoSelector;
                }

                OrchestratorCallerIdentity wfCaller = BuildOrchestratorCallerIdentity(context, session, requestContext);
                object payload = await _workflowHandler
                    .HandleWorkflowRunAsync(
                        args,
                        runRepoSelector,
                        cancellationToken,
                        ambientIfRevision: context.IfRevision,
                        ambientIdempotencyKey: context.IdempotencyKey,
                        caller: wfCaller)
                    .ConfigureAwait(false);
                string? resolvedRepo = _repoManager.TryGetContext(runRepoSelector)?.Config.RepositoryId;
                ToolInvocationResult wfRunSuccess = BuildSuccess(toolName, payload, resolvedRepo, boundTaskId: null, sw);
                if (string.Equals(McpJsonArgReader.GetString(args, "action")?.Trim(), "splice", StringComparison.OrdinalIgnoreCase))
                {
                    bool spliceReplayed = false;
                    try
                    {
                        JsonElement el = JsonSerializer.SerializeToElement(payload, JsonOptions);
                        if (el.ValueKind == JsonValueKind.Object
                            && el.TryGetProperty("replayed", out JsonElement repEl)
                            && repEl.ValueKind is JsonValueKind.True or JsonValueKind.False)
                        {
                            spliceReplayed = repEl.GetBoolean();
                        }
                    }
                    catch
                    {
                        // ignore
                    }

                    return wfRunSuccess with
                    {
                        StateChanged = !spliceReplayed,
                        Replayed = spliceReplayed
                    };
                }

                return wfRunSuccess;
            }

            if (string.Equals(toolName, BoardMcpExtensionHandler.TOOL_NAME, StringComparison.Ordinal))
            {
                string? extRepoSelector = softRepoSelector;
                if (BoardMcpExtensionHandler.RequiresRegisteredRepo(args))
                {
                    RepoRoutingResolution strictExtRouting = BoardRequestContextResolver.ResolveRepoRouting(
                        _repoManager,
                        args,
                        session,
                        requestContext,
                        requireRegisteredWorkspaceCwd: enforceRegisteredWorkspaceCwd,
                        explicitRepoOverride: explicitRepoId);
                    if (strictExtRouting.HasError)
                    {
                        return BuildRoutingError(toolName, strictExtRouting, sw);
                    }

                    extRepoSelector = strictExtRouting.RepoSelector;
                }

                ExtensionMcpExecutionOutcome outcome = await _extensionHandler
                    .HandleAsync(args, extRepoSelector, context, cancellationToken)
                    .ConfigureAwait(false);
                sw.Stop();
                return new ToolInvocationResult(
                    Ok: true,
                    ToolName: toolName,
                    Data: outcome.Payload,
                    Text: JsonSerializer.Serialize(outcome.Payload, JsonOptions),
                    ResolvedRepoId: outcome.ResolvedRepoId,
                    BoundTaskId: outcome.BoundTaskId,
                    ElapsedMs: sw.ElapsedMilliseconds,
                    StateChanged: outcome.StateChanged,
                    Replayed: outcome.Replayed,
                    Verified: outcome.Verified);
            }

            if (string.Equals(toolName, McpToolCatalog.WORKFLOW_APPROVAL_TOOL_NAME, StringComparison.Ordinal))
            {
                // 第二层强验：即便调用方绕过 tools/list 直接伪造调用，也必须在会话级强验 SupportsMcpAppUi == true 且禁止 CLI 通道。
                if (context.Channel == ToolInvocationChannel.Cli || session?.SupportsMcpAppUi != true)
                {
                    _logger.LogWarning(
                        "WorkflowApprovalAuditDenied channel={Channel} tool=board_workflow_approval sessionId={SessionId} client={ClientName} reason=SupportsMcpAppUi_false",
                        context.Channel == ToolInvocationChannel.Cli ? "cli" : "mcp_app",
                        session?.SessionId ?? "<none>",
                        session?.ClientName ?? "<unknown>");
                    string deniedMsg =
                        "[APPROVAL_UI_CAPABILITY_REQUIRED] board_workflow_approval 仅限具备 MCP App UI 能力的宿主会话调用，禁止 AI 直接调用审批工具。";
                    return new ToolInvocationResult(
                        Ok: false,
                        ToolName: toolName,
                        Data: null,
                        Text: deniedMsg,
                        ResolvedRepoId: null,
                        BoundTaskId: null,
                        ElapsedMs: sw.ElapsedMilliseconds,
                        ErrorCode: CliErrorCodes.APPROVAL_UI_CAPABILITY_REQUIRED,
                        ErrorMessage: deniedMsg,
                        ErrorDetails: null,
                        SuggestedHttpStatusCode: StatusCodes.Status403Forbidden);
                }

                object payload = await _workflowHandler
                    .HandleWorkflowApprovalAsync(args, softRepoSelector, session, cancellationToken)
                    .ConfigureAwait(false);
                string? resolvedRepo = _repoManager.TryGetContext(softRepoSelector)?.Config.RepositoryId;
                return BuildSuccess(toolName, payload, resolvedRepo, boundTaskId: null, sw);
            }

            // 4. 其余仓库级工具：按严格确定性优先级路由；若显式传入了未登记的项目 cwd 则明确返回 UNREGISTERED_WORKSPACE_REPO，绝不静默漂移至当前激活仓库。
            RepoRoutingResolution strictRouting = BoardRequestContextResolver.ResolveRepoRouting(
                _repoManager,
                args,
                session,
                requestContext,
                requireRegisteredWorkspaceCwd: enforceRegisteredWorkspaceCwd,
                explicitRepoOverride: explicitRepoId);
            if (strictRouting.HasError)
            {
                return BuildRoutingError(toolName, strictRouting, sw);
            }

            BoardRepositoryContext targetContext = _repoManager.ResolveRequiredContext(strictRouting.RepoSelector);
            long? boundTaskId = BoardRequestContextResolver.ResolveBoundTaskId(
                _repoManager,
                args,
                targetContext,
                session,
                requestContext,
                explicitTaskIdOverride: explicitTaskId,
                explicitRepoOverride: explicitRepoId);
            long? trustedBoundTaskId = ResolveTrustedBoundTaskId(
                args,
                targetContext,
                session,
                requestContext,
                explicitRepoId);
            IRepoMcpToolExecutor executor = targetContext.McpDispatcher;
            string? callerSessionId = FirstNonEmpty(requestContext?.AdapterSessionId, session?.BoundAdapterSessionId);
            string? callerAdapterName = FirstNonEmpty(
                requestContext?.AdapterName,
                session?.BoundAdapterName,
                McpSessionStore.CurrentAmbientHeaders.AdapterName);
            string? callerCwd = FirstNonEmpty(requestContext?.ClientCwd, session?.ClientCwd);
            string? orchestratorToken = FirstNonEmpty(
                requestContext?.OrchestratorToken,
                McpSessionStore.CurrentAmbientHeaders.OrchestratorToken);
            McpToolExecutionResult execResult = await executor
                .ExecuteToolAsync(
                    toolName,
                    args,
                    new McpToolCallContext(
                        boundTaskId,
                        context.Channel,
                        context.Role,
                        trustedBoundTaskId,
                        callerSessionId,
                        callerAdapterName,
                        callerCwd,
                        orchestratorToken),
                    cancellationToken)
                .ConfigureAwait(false);
            sw.Stop();

            if (!execResult.IsError)
            {
                return new ToolInvocationResult(
                    Ok: true,
                    ToolName: toolName,
                    Data: execResult.StructuredContent,
                    Text: execResult.TextContent,
                    ResolvedRepoId: targetContext.Config.RepositoryId,
                    BoundTaskId: boundTaskId,
                    ElapsedMs: sw.ElapsedMilliseconds);
            }

            (string errCode, int httpStatus) = ClassifyToolExecutionError(execResult);
            return new ToolInvocationResult(
                Ok: false,
                ToolName: toolName,
                Data: null,
                Text: execResult.TextContent,
                ResolvedRepoId: targetContext.Config.RepositoryId,
                BoundTaskId: boundTaskId,
                ElapsedMs: sw.ElapsedMilliseconds,
                ErrorCode: errCode,
                ErrorMessage: execResult.TextContent,
                ErrorDetails: execResult.StructuredContent,
                SuggestedHttpStatusCode: httpStatus);
        }
        catch (Exception ex)
        {
            sw.Stop();
            BoardClassifiedException classified = BoardExceptionClassifier.Classify(ex, BoardExceptionSurface.McpOrCli);
            string errText = ex is WorkflowConflictException || classified.Payload is null
                ? classified.Message
                : JsonSerializer.Serialize(classified.Payload, JsonOptions);
            return new ToolInvocationResult(
                Ok: false,
                ToolName: toolName,
                Data: null,
                Text: errText,
                ResolvedRepoId: null,
                BoundTaskId: classified.BoundTaskId,
                ElapsedMs: sw.ElapsedMilliseconds,
                ErrorCode: classified.Code,
                ErrorMessage: classified.Message,
                ErrorDetails: classified.Payload,
                SuggestedHttpStatusCode: classified.HttpStatusCode);
        }
    }

    private async Task<object> HandleManageUpdateAsync(JsonElement args, CancellationToken cancellationToken)
    {
        if (_updateService is null)
        {
            throw new InvalidOperationException("自动更新服务未初始化。");
        }

        string action = (McpJsonArgReader.GetString(args, "action") ?? "status").Trim().ToLowerInvariant();
        return action switch
        {
            "status" => _updateService.GetStatus(),
            "check" => await _updateService.CheckForUpdatesAsync(cancellationToken).ConfigureAwait(false),
            "apply" => _updateService.StartApplyUpdate(McpJsonArgReader.GetBool(args, "forceDuringMerge") ?? false),
            "cancel" => _updateService.CancelUpdate(),
            "dismiss_result" => _updateService.DismissLastResult(),
            _ => throw new ArgumentException($"不支持的自动更新操作：{action}（支持 status / check / apply / cancel / dismiss_result）。")
        };
    }

    private async Task<object> HandleManageSystemAsync(JsonElement args, CancellationToken cancellationToken)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "status").Trim().ToLowerInvariant();
        if (action is "hibernate_status" or "hibernate_all" or "hibernate" or "resume_all" or "resume")
        {
            ISessionHibernateCoordinator coordinator = _hibernateCoordinator
                ?? _repoManager.HibernateCoordinator
                ?? throw new InvalidOperationException("全局休眠编排器未初始化。");
            string scope = McpJsonArgReader.GetString(args, "scope") ?? "all";
            string? repoId = McpJsonArgReader.GetString(args, "repoId");
            string? reason = McpJsonArgReader.GetString(args, "reason");
            int drainMergeTimeoutSeconds = McpJsonArgReader.GetInt(args, "drainMergeTimeoutSeconds") ?? 15;

            return action switch
            {
                "hibernate_status" => coordinator.GetStatusSnapshot(scope, repoId),
                "hibernate_all" or "hibernate" => await coordinator
                    .SuspendAsync(scope, repoId, reason, triggeredBy: "mcp_ui", drainMergeTimeoutSeconds, cancellationToken)
                    .ConfigureAwait(false),
                "resume_all" or "resume" => await coordinator
                    .ResumeAsync(scope, repoId, reason, triggeredBy: "mcp_ui", cancellationToken)
                    .ConfigureAwait(false),
                _ => throw new ArgumentException($"不支持的休眠控制操作：{action}")
            };
        }

        if (_lifecycleService is null)
        {
            throw new InvalidOperationException("系统生命周期服务未初始化。");
        }

        return action switch
        {
            "status" => _lifecycleService.GetStatus(),
            "restart" => _lifecycleService.RequestRestart(),
            "shutdown" or "stop" => _lifecycleService.RequestShutdown(),
            _ => throw new ArgumentException($"不支持的系统控制操作：{action}（支持 status / restart / shutdown / hibernate_status / hibernate_all / resume_all）。")
        };
    }

    private async Task<object> HandleManageRepositoriesAsync(JsonElement args, CancellationToken cancellationToken)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        switch (action)
        {
            case "list":
                return new
                {
                    activeRepositoryId = _repoManager.GetActiveRepositoryId(),
                    repositories = _repoManager.ListRepositories(),
                    userConfig = _repoManager.BuildUserConfigPayload()
                };

            case "add":
            case "create":
            {
                string path = McpJsonArgReader.RequireString(args, "path");
                bool isCreate = action == "create";
                string? rawVcsKind = McpJsonArgReader.GetString(args, "vcsKind");
                Enum_VcsKind? vcsKind = !string.IsNullOrWhiteSpace(rawVcsKind) && Enum.TryParse(rawVcsKind, true, out Enum_VcsKind parsedVcs)
                    ? parsedVcs
                    : null;
                string? rawIsolationMode = McpJsonArgReader.GetString(args, "workspaceIsolationMode");
                Enum_WorkspaceIsolationMode? workspaceIsolationMode = !string.IsNullOrWhiteSpace(rawIsolationMode) && Enum.TryParse(rawIsolationMode, true, out Enum_WorkspaceIsolationMode parsedIso)
                    ? parsedIso
                    : null;
                string? rawScopeMode = McpJsonArgReader.GetString(args, "scopeEnforcement");
                Enum_ScopeEnforcementMode? scopeEnforcement = !string.IsNullOrWhiteSpace(rawScopeMode) && Enum.TryParse(rawScopeMode, true, out Enum_ScopeEnforcementMode parsedScope)
                    ? parsedScope
                    : null;
                string? rawReviewPolicy = McpJsonArgReader.GetString(args, "reviewPolicy");
                Enum_ReviewPolicy? reviewPolicy = !string.IsNullOrWhiteSpace(rawReviewPolicy) && Enum.TryParse(rawReviewPolicy, true, out Enum_ReviewPolicy parsedReview)
                    ? parsedReview
                    : null;
                string? rawDraftApprovalPolicy = McpJsonArgReader.GetString(args, "workflowDraftApprovalPolicy");
                Enum_WorkflowDraftApprovalPolicy? workflowDraftApprovalPolicy = !string.IsNullOrWhiteSpace(rawDraftApprovalPolicy) && Enum.TryParse(rawDraftApprovalPolicy, true, out Enum_WorkflowDraftApprovalPolicy parsedDraftPolicy)
                    ? parsedDraftPolicy
                    : null;
                bool? allowAgentSelfExpandScope = McpJsonArgReader.GetBool(args, "allowAgentSelfExpandScope");
                List<string>? defaultAllowedScopes = args.ValueKind == JsonValueKind.Object &&
                    args.TryGetProperty("defaultAllowedScopes", out JsonElement addScopesProp) &&
                    addScopesProp.ValueKind == JsonValueKind.Array
                        ? McpJsonArgReader.GetStringList(args, "defaultAllowedScopes")
                        : null;

                BoardRepositorySummary summary = await _repoManager.AddOrCreateRepositoryAsync(
                    path: path,
                    name: McpJsonArgReader.GetString(args, "name"),
                    baseBranch: McpJsonArgReader.GetString(args, "baseBranch"),
                    createDirectory: McpJsonArgReader.GetBool(args, "createDirectory") ?? isCreate,
                    initializeGit: McpJsonArgReader.GetBool(args, "initializeGit") ?? (isCreate && vcsKind is null or Enum_VcsKind.Git),
                    createInitialCommit: McpJsonArgReader.GetBool(args, "createInitialCommit") ?? true,
                    activate: McpJsonArgReader.GetBool(args, "activate") ?? true,
                    requireWalkthrough: McpJsonArgReader.GetBool(args, "requireWalkthrough"),
                    cancellationToken: cancellationToken,
                    vcsKind: vcsKind,
                    scopeEnforcement: scopeEnforcement,
                    reviewPolicy: reviewPolicy,
                    allowAgentSelfExpandScope: allowAgentSelfExpandScope,
                    defaultAllowedScopes: defaultAllowedScopes,
                    workspaceIsolationMode: workspaceIsolationMode,
                    defaultAdapter: McpJsonArgReader.GetString(args, "defaultAdapter"),
                    defaultModel: McpJsonArgReader.GetString(args, "defaultModel"),
                    requireParentAuditRound: McpJsonArgReader.GetBool(args, "requireParentAuditRound"),
                    workflowDraftApprovalPolicy: workflowDraftApprovalPolicy).ConfigureAwait(false);
                return new
                {
                    repository = summary,
                    activeRepositoryId = _repoManager.GetActiveRepositoryId(),
                    repositories = _repoManager.ListRepositories()
                };
            }

            case "update":
            {
                string repoId = McpJsonArgReader.RequireString(args, "repoId");
                string? rawVcsKind = McpJsonArgReader.GetString(args, "vcsKind");
                Enum_VcsKind? vcsKind = !string.IsNullOrWhiteSpace(rawVcsKind) && Enum.TryParse(rawVcsKind, true, out Enum_VcsKind parsedVcs)
                    ? parsedVcs
                    : null;
                string? rawIsolationMode = McpJsonArgReader.GetString(args, "workspaceIsolationMode");
                Enum_WorkspaceIsolationMode? workspaceIsolationMode = !string.IsNullOrWhiteSpace(rawIsolationMode) && Enum.TryParse(rawIsolationMode, true, out Enum_WorkspaceIsolationMode parsedIso)
                    ? parsedIso
                    : null;
                string? rawScopeMode = McpJsonArgReader.GetString(args, "scopeEnforcement");
                Enum_ScopeEnforcementMode? scopeEnforcement = !string.IsNullOrWhiteSpace(rawScopeMode) && Enum.TryParse(rawScopeMode, true, out Enum_ScopeEnforcementMode parsedScope)
                    ? parsedScope
                    : null;
                string? rawReviewPolicy = McpJsonArgReader.GetString(args, "reviewPolicy");
                Enum_ReviewPolicy? reviewPolicy = !string.IsNullOrWhiteSpace(rawReviewPolicy) && Enum.TryParse(rawReviewPolicy, true, out Enum_ReviewPolicy parsedReview)
                    ? parsedReview
                    : null;
                string? rawDraftApprovalPolicy = McpJsonArgReader.GetString(args, "workflowDraftApprovalPolicy");
                Enum_WorkflowDraftApprovalPolicy? workflowDraftApprovalPolicy = !string.IsNullOrWhiteSpace(rawDraftApprovalPolicy) && Enum.TryParse(rawDraftApprovalPolicy, true, out Enum_WorkflowDraftApprovalPolicy parsedDraftPolicy)
                    ? parsedDraftPolicy
                    : null;
                bool? allowAgentSelfExpandScope = McpJsonArgReader.GetBool(args, "allowAgentSelfExpandScope");
                List<string>? defaultAllowedScopes = args.ValueKind == JsonValueKind.Object &&
                    args.TryGetProperty("defaultAllowedScopes", out JsonElement updateScopesProp) &&
                    updateScopesProp.ValueKind == JsonValueKind.Array
                        ? McpJsonArgReader.GetStringList(args, "defaultAllowedScopes")
                        : null;

                (BoardRepositorySummary updated, int syncedTaskCount) = await _repoManager.UpdateRepositorySettingsWithSyncAsync(
                    repoId: repoId,
                    requireWalkthrough: McpJsonArgReader.GetBool(args, "requireWalkthrough"),
                    name: McpJsonArgReader.GetString(args, "name"),
                    baseBranch: McpJsonArgReader.GetString(args, "baseBranch"),
                    vcsKind: vcsKind,
                    scopeEnforcement: scopeEnforcement,
                    reviewPolicy: reviewPolicy,
                    allowAgentSelfExpandScope: allowAgentSelfExpandScope,
                    defaultAllowedScopes: defaultAllowedScopes,
                    cancellationToken: cancellationToken,
                    workspaceIsolationMode: workspaceIsolationMode,
                    defaultAdapter: McpJsonArgReader.GetString(args, "defaultAdapter"),
                    defaultModel: McpJsonArgReader.GetString(args, "defaultModel"),
                    requireParentAuditRound: McpJsonArgReader.GetBool(args, "requireParentAuditRound"),
                    workflowDraftApprovalPolicy: workflowDraftApprovalPolicy).ConfigureAwait(false);
                return new
                {
                    repository = updated,
                    syncedTaskCount,
                    activeRepositoryId = _repoManager.GetActiveRepositoryId(),
                    repositories = _repoManager.ListRepositories()
                };
            }

            case "switch":
            case "activate":
            {
                string repoId = McpJsonArgReader.RequireString(args, "repoId");
                BoardRepositorySummary active = _repoManager.SwitchActiveRepository(repoId);
                return new
                {
                    repository = active,
                    activeRepositoryId = _repoManager.GetActiveRepositoryId(),
                    repositories = _repoManager.ListRepositories()
                };
            }

            case "remove":
            {
                string repoId = McpJsonArgReader.RequireString(args, "repoId");
                bool force = McpJsonArgReader.GetBool(args, "force") ?? false;
                bool removed = await _repoManager.RemoveRepositoryAsync(repoId, force, cancellationToken).ConfigureAwait(false);
                return new
                {
                    removed,
                    repoId,
                    activeRepositoryId = _repoManager.GetActiveRepositoryId(),
                    repositories = _repoManager.ListRepositories()
                };
            }

            case "get_user_config":
                return _repoManager.BuildUserConfigPayload();

            case "update_user_config":
            {
                UserModelTiersPatch? modelTiersPatch = ParseModelTiersPatch(args);
                (_, int syncedTaskCount) = _repoManager.UpdateUserPreferencesWithSync(
                    defaultAdapter: McpJsonArgReader.GetString(args, "defaultAdapter"),
                    defaultModel: McpJsonArgReader.GetString(args, "defaultModel"),
                    defaultWorktreeRoot: McpJsonArgReader.GetString(args, "defaultWorktreeRoot"),
                    serverHost: McpJsonArgReader.GetString(args, "serverHost"),
                    serverPort: McpJsonArgReader.GetInt(args, "serverPort"),
                    modelTiers: modelTiersPatch,
                    updateFeedUrl: McpJsonArgReader.GetString(args, "updateFeedUrl"),
                    notifyOnHumanActionReady: McpJsonArgReader.GetBool(args, "notifyOnHumanActionReady"));
                return _repoManager.BuildUserConfigPayload(syncedTaskCount);
            }

            case "browse_fs":
            {
                string? path = McpJsonArgReader.GetString(args, "path");
                string? mode = McpJsonArgReader.GetString(args, "mode");
                bool includeHidden = McpJsonArgReader.GetBool(args, "includeHidden") ?? false;
                IEnumerable<string> quickRoots = _repoManager.ListRepositories().Select(r => r.Path);
                return FileSystemBrowseService.Browse(path, mode, includeHidden, quickRoots);
            }

            case "create_dir":
            {
                string parentPath = McpJsonArgReader.RequireString(args, "parentPath");
                string folderName = McpJsonArgReader.RequireString(args, "folderName");
                return FileSystemBrowseService.CreateDirectory(parentPath, folderName);
            }

            default:
                throw new ArgumentException($"不支持的仓库管理操作：{action}（支持 list / add / create / switch / remove / get_user_config / update_user_config / browse_fs / create_dir）。");
        }
    }

    private static UserModelTiersPatch? ParseModelTiersPatch(JsonElement args)
    {
        if (args.ValueKind != JsonValueKind.Object ||
            !args.TryGetProperty("modelTiers", out JsonElement tiersEl) ||
            tiersEl.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        UserModelTierConfig? pro = ParseTierEntry(tiersEl, "pro");
        UserModelTierConfig? flash = ParseTierEntry(tiersEl, "flash");
        UserModelTierConfig? lite = ParseTierEntry(tiersEl, "lite") ?? ParseTierEntry(tiersEl, "flash_lite");
        if (pro is null && flash is null && lite is null)
        {
            return null;
        }

        return new UserModelTiersPatch
        {
            Pro = pro,
            Flash = flash,
            Lite = lite
        };
    }

    private static UserModelTierConfig? ParseTierEntry(JsonElement parent, string key)
    {
        if (!parent.TryGetProperty(key, out JsonElement entryEl) || entryEl.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        return new UserModelTierConfig
        {
            AdapterName = McpJsonArgReader.GetString(entryEl, "adapterName") ?? string.Empty,
            Model = McpJsonArgReader.GetString(entryEl, "model") ?? string.Empty
        };
    }

    private (object Result, McpSessionState Session) HandleInitialize(
        JsonElement root,
        McpRequestContext? requestContext)
    {
        string protocolVersion = "2025-03-26";
        if (root.TryGetProperty("params", out JsonElement paramsEl) &&
            paramsEl.TryGetProperty("protocolVersion", out JsonElement pvEl) &&
            pvEl.ValueKind == JsonValueKind.String &&
            !string.IsNullOrWhiteSpace(pvEl.GetString()))
        {
            protocolVersion = pvEl.GetString()!;
        }

        bool supportsMcpAppUi = McpSessionStore.DetectSupportsMcpAppUi(root);
        (string? clientName, string? clientVersion) = McpSessionStore.ExtractClientInfo(root);
        McpSessionState session = _sessionStore.CreateSession(
            supportsMcpAppUi,
            protocolVersion,
            clientName,
            clientVersion,
            defaultRepoId: requestContext?.RepoId,
            boundAdapterSessionId: requestContext?.AdapterSessionId,
            clientCwd: requestContext?.ClientCwd,
            toolProfile: requestContext?.ToolProfile,
            defaultTaskId: requestContext?.TaskId,
            rootAdapterSessionId: requestContext?.RootAdapterSessionId,
            exposureMode: requestContext?.ExposureMode,
            boundAdapterName: FirstNonEmpty(
                requestContext?.AdapterName,
                McpSessionStore.CurrentAmbientHeaders.AdapterName));

        object result = new
        {
            protocolVersion,
            capabilities = new
            {
                tools = new { listChanged = false },
                resources = new { subscribe = false, listChanged = false }
            },
            serverInfo = new
            {
                name = ServerConsts.MCP_SERVER_NAME,
                version = ServerConsts.MCP_SERVER_VERSION
            }
        };

        return (result, session);
    }

    private string BuildOpenBoardSummaryText(string? repoSelector)
    {
        BoardRepositoryContext? target = _repoManager.TryGetContext(repoSelector);
        IReadOnlyList<BoardRepositorySummary> repositories = _repoManager.ListRepositories();
        if (target is null)
        {
            return $"已打开 AgentBoard 看板：当前未选择仓库（已配置 {repositories.Count} 个仓库）。";
        }

        BoardSnapshot snapshot = target.BoardService.GetBoardSnapshot();
        int total = snapshot.TotalTaskCount;
        int planReady = snapshot.Tasks.Count(t => t.Status == Enum_TaskStatus.PlanReady);
        int waiting = snapshot.Tasks.Count(t => t.Status == Enum_TaskStatus.Waiting);
        int done = snapshot.Tasks.Count(t => t.Status == Enum_TaskStatus.Done);
        int scheduleWarnings = snapshot.ScheduledTasks.Count(s => s.HasOverlapWarning);
        string warningNote = scheduleWarnings > 0 ? $"，⚠ 定时任务阻塞警告 {scheduleWarnings} 条" : string.Empty;
        return $"已打开 {snapshot.RepositoryName}（{snapshot.BaseBranch}）任务看板：共 {total} 条工单，运行槽 {snapshot.ActiveSlotCount}/{snapshot.MaxConcurrency}，等待协作 {waiting} 条，待批方案 {planReady} 条，已完成 {done} 条{warningNote}。";
    }

    private BoardRepositoryContext? ResolveOptionalOrThrowIfExplicitMissing(string? repoSelector)
    {
        if (string.IsNullOrWhiteSpace(repoSelector))
        {
            return _repoManager.GetActiveContext();
        }

        BoardRepositoryContext? ctx = _repoManager.TryGetContext(repoSelector);
        if (ctx is null)
        {
            throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
        }

        return ctx;
    }

    private object HandleGlobalLogs(JsonElement args)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "recent").Trim().ToLowerInvariant();
        BoardLogStore store = _repoManager.GlobalLogStore;
        switch (action)
        {
            case "files":
                return new
                {
                    logsDirectory = store.LogsRootPath.Replace('\\', '/'),
                    testLogsDirectory = store.TestLogsRootPath.Replace('\\', '/'),
                    files = store.ListLogFiles(McpJsonArgReader.GetString(args, "kind"))
                };

            case "read_file":
            {
                string file = McpJsonArgReader.RequireString(args, "file");
                string kind = McpJsonArgReader.GetString(args, "kind") ?? "server";
                int tailLines = McpJsonArgReader.GetInt(args, "tailLines") ?? Core.Constants.BoardCoreConsts.DEFAULT_LOG_TAIL_LINES;
                (BoardLogFileInfo fileInfo, string content, int totalLines, bool truncated) = store.ReadLogFileTail(kind, file, tailLines);
                return new { file = fileInfo, content, totalLines, truncated };
            }

            case "recent":
            default:
            {
                IReadOnlyList<BoardLogEntry> entries = store.QueryEntries(
                    minLevel: McpJsonArgReader.GetString(args, "level"),
                    category: McpJsonArgReader.GetString(args, "category"),
                    search: McpJsonArgReader.GetString(args, "search"),
                    taskId: McpJsonArgReader.GetLong(args, "taskId"),
                    limit: McpJsonArgReader.GetInt(args, "limit") ?? Core.Constants.BoardCoreConsts.DEFAULT_LOG_QUERY_LIMIT,
                    afterId: McpJsonArgReader.GetLong(args, "afterId"));
                return new
                {
                    logsDirectory = store.LogsRootPath.Replace('\\', '/'),
                    testLogsDirectory = store.TestLogsRootPath.Replace('\\', '/'),
                    count = entries.Count,
                    entries
                };
            }
        }
    }

    private static object HandleResourcesList()
    {
        return new
        {
            resources = McpToolCatalog.BuildResourceDefinitions()
        };
    }

    private object HandleResourcesRead(JsonElement root)
    {
        string uri = ServerConsts.MCP_APP_RESOURCE_URI;
        if (root.TryGetProperty("params", out JsonElement paramsEl) &&
            paramsEl.TryGetProperty("uri", out JsonElement uriEl) &&
            uriEl.ValueKind == JsonValueKind.String)
        {
            uri = uriEl.GetString() ?? uri;
        }

        if (!string.Equals(uri, ServerConsts.MCP_APP_RESOURCE_URI, StringComparison.OrdinalIgnoreCase))
        {
            throw new KeyNotFoundException($"未找到资源：{uri}");
        }

        return new
        {
            contents = new object[]
            {
                new
                {
                    uri = ServerConsts.MCP_APP_RESOURCE_URI,
                    mimeType = ServerConsts.MCP_APP_MIME_TYPE,
                    text = McpAppHtmlCache.Load(fallbackHtmlWhenMissing: true)
                }
            }
        };
    }

    private static ToolInvocationResult BuildSuccess(
        string toolName,
        object payload,
        string? resolvedRepoId,
        long? boundTaskId,
        Stopwatch sw)
    {
        string text = JsonSerializer.Serialize(payload, JsonOptions);
        return BuildSuccessWithText(toolName, payload, text, resolvedRepoId, boundTaskId, sw);
    }

    private static ToolInvocationResult BuildSuccessWithText(
        string toolName,
        object payload,
        string textContent,
        string? resolvedRepoId,
        long? boundTaskId,
        Stopwatch sw)
    {
        sw.Stop();
        return new ToolInvocationResult(
            Ok: true,
            ToolName: toolName,
            Data: payload,
            Text: textContent,
            ResolvedRepoId: resolvedRepoId,
            BoundTaskId: boundTaskId,
            ElapsedMs: sw.ElapsedMilliseconds);
    }

    private static ToolInvocationResult BuildRoutingError(
        string toolName,
        RepoRoutingResolution routing,
        Stopwatch sw)
    {
        sw.Stop();
        string code = routing.ErrorCode ?? CliErrorCodes.UNREGISTERED_WORKSPACE_REPO;
        string msg = routing.ErrorMessage ?? "未登记的工作区仓库。";
        return new ToolInvocationResult(
            Ok: false,
            ToolName: toolName,
            Data: null,
            Text: $"[{code}] {msg}",
            ResolvedRepoId: null,
            BoundTaskId: null,
            ElapsedMs: sw.ElapsedMilliseconds,
            ErrorCode: code,
            ErrorMessage: msg,
            ErrorDetails: routing.ErrorPayload,
            SuggestedHttpStatusCode: StatusCodes.Status409Conflict);
    }

    public static (string Code, int HttpStatus) ClassifyException(Exception ex)
    {
        BoardClassifiedException classified = BoardExceptionClassifier.Classify(ex, BoardExceptionSurface.McpOrCli);
        return (classified.Code, classified.HttpStatusCode);
    }

    private static (string Code, int HttpStatus) ClassifyToolExecutionError(McpToolExecutionResult execResult)
    {
        if (!string.IsNullOrWhiteSpace(execResult.ErrorCode) && execResult.SuggestedHttpStatusCode is >= 400 and < 600)
        {
            return (execResult.ErrorCode, execResult.SuggestedHttpStatusCode.Value);
        }

        if (execResult.StructuredContent is not null)
        {
            try
            {
                JsonElement el = JsonSerializer.SerializeToElement(execResult.StructuredContent, JsonOptions);
                if (el.ValueKind == JsonValueKind.Object &&
                    el.TryGetProperty("code", out JsonElement codeEl) &&
                    codeEl.ValueKind == JsonValueKind.String &&
                    !string.IsNullOrWhiteSpace(codeEl.GetString()))
                {
                    return (codeEl.GetString()!, StatusCodes.Status409Conflict);
                }
            }
            catch
            {
                // 忽略结构化错误码解析异常
            }
        }

        string text = execResult.TextContent ?? string.Empty;
        if (text.Contains($"[{CliErrorCodes.HUMAN_ACTION_REQUIRED}]", StringComparison.Ordinal))
        {
            return (CliErrorCodes.HUMAN_ACTION_REQUIRED, StatusCodes.Status403Forbidden);
        }

        if (text.Contains($"[{CliErrorCodes.UI_CAPABILITY_REQUIRED}]", StringComparison.Ordinal))
        {
            return (CliErrorCodes.UI_CAPABILITY_REQUIRED, StatusCodes.Status403Forbidden);
        }

        if (text.Contains("找不到", StringComparison.Ordinal) ||
            text.Contains("未找到", StringComparison.Ordinal) ||
            text.Contains("未知工具", StringComparison.Ordinal))
        {
            return (CliErrorCodes.NOT_FOUND, StatusCodes.Status404NotFound);
        }

        if (text.Contains("仅看板 UI", StringComparison.Ordinal) ||
            text.Contains("无权", StringComparison.Ordinal) ||
            text.Contains("禁止", StringComparison.Ordinal))
        {
            return (CliErrorCodes.CLI_ROLE_FORBIDDEN, StatusCodes.Status403Forbidden);
        }

        if (text.Contains("缺少", StringComparison.Ordinal) ||
            text.Contains("不能为空", StringComparison.Ordinal) ||
            text.Contains("无效", StringComparison.Ordinal) ||
            text.Contains("不支持的", StringComparison.Ordinal))
        {
            return (CliErrorCodes.INVALID_ARGUMENTS, StatusCodes.Status400BadRequest);
        }

        return (CliErrorCodes.GOVERNANCE_GATE, StatusCodes.Status409Conflict);
    }

    public static bool IsGenericNonProjectCwd(string? rawCwd, string? userHomeDirectory = null)
    {
        return BoardRequestContextResolver.IsGenericNonProjectCwd(rawCwd, userHomeDirectory);
    }

    private static bool RequiresRegisteredRepoForManageWorkflows(JsonElement args)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        string? scope = McpJsonArgReader.GetString(args, "scope")?.Trim().ToLowerInvariant();
        string? layer = McpJsonArgReader.GetString(args, "layer")?.Trim().ToLowerInvariant();
        string? carrier = McpJsonArgReader.GetString(args, "carrier")?.Trim().ToLowerInvariant();
        string? workflowId = McpJsonArgReader.GetString(args, "workflowId")?.Trim();
        string? brickRef = McpJsonArgReader.GetString(args, "brickRef")?.Trim();
        string? brick = McpJsonArgReader.GetString(args, "brick")?.Trim();
        string? runId = McpJsonArgReader.GetString(args, "runId")?.Trim();
        long? taskId = McpJsonArgReader.GetLong(args, "taskId");

        if (action == "analytics" && !string.IsNullOrWhiteSpace(runId))
        {
            return false;
        }

        if (action is "submit_draft" or "list_drafts" or "drafts" or "get_draft")
        {
            return true;
        }

        if (taskId.HasValue)
        {
            return true;
        }

        if (scope is "repo" or "task_worktree" || layer is "repo")
        {
            return true;
        }

        if (carrier is "task_bound" or "taskbound")
        {
            return true;
        }

        if ((!string.IsNullOrWhiteSpace(workflowId) && workflowId.StartsWith("repo:", StringComparison.OrdinalIgnoreCase))
            || (!string.IsNullOrWhiteSpace(brickRef) && brickRef.StartsWith("repo:", StringComparison.OrdinalIgnoreCase))
            || (!string.IsNullOrWhiteSpace(brick) && brick.StartsWith("repo:", StringComparison.OrdinalIgnoreCase)))
        {
            return true;
        }

        if (action == "analytics" &&
            (string.IsNullOrWhiteSpace(carrier) || carrier == "all"))
        {
            return true;
        }

        if (action == "simulate" && string.IsNullOrWhiteSpace(carrier))
        {
            return true;
        }

        if (action == "export_trace" &&
            !string.IsNullOrWhiteSpace(runId) &&
            runId.StartsWith("wft_", StringComparison.Ordinal))
        {
            return true;
        }

        return false;
    }

    private static bool RequiresRegisteredRepoForWorkflowRun(JsonElement args)
    {
        string? carrier = McpJsonArgReader.GetString(args, "carrier")?.Trim().ToLowerInvariant();
        if (carrier is "task_bound" or "taskbound")
        {
            return true;
        }

        string? runId = McpJsonArgReader.GetString(args, "runId")?.Trim();
        if (!string.IsNullOrWhiteSpace(runId) && runId.StartsWith("wft_", StringComparison.Ordinal))
        {
            return true;
        }

        string? workflowId = McpJsonArgReader.GetString(args, "workflowId")?.Trim();
        string? brickRef = McpJsonArgReader.GetString(args, "brickRef")?.Trim();
        string? brick = McpJsonArgReader.GetString(args, "brick")?.Trim();
        if ((!string.IsNullOrWhiteSpace(workflowId) && workflowId.StartsWith("repo:", StringComparison.OrdinalIgnoreCase))
            || (!string.IsNullOrWhiteSpace(brickRef) && brickRef.StartsWith("repo:", StringComparison.OrdinalIgnoreCase))
            || (!string.IsNullOrWhiteSpace(brick) && brick.StartsWith("repo:", StringComparison.OrdinalIgnoreCase)))
        {
            return true;
        }

        return false;
    }

    private long? ResolveTrustedBoundTaskId(
        JsonElement args,
        BoardRepositoryContext targetContext,
        McpSessionState? session,
        McpRequestContext? requestContext,
        string? explicitRepoId)
    {
        string? boundAdapterSessionId = FirstNonEmpty(requestContext?.AdapterSessionId, session?.BoundAdapterSessionId);
        string? clientCwd = FirstNonEmpty(requestContext?.ClientCwd, session?.ClientCwd);
        long? sessionOrCwdTaskId = targetContext.TryResolveTaskIdBySessionOrWorkspace(boundAdapterSessionId, clientCwd);
        if (sessionOrCwdTaskId is > 0)
        {
            return sessionOrCwdTaskId.Value;
        }

        long? resolved = BoardRequestContextResolver.ResolveBoundTaskId(
            _repoManager,
            args,
            targetContext,
            session,
            requestContext,
            explicitTaskIdOverride: null,
            explicitRepoOverride: explicitRepoId);
        if (resolved is > 0)
        {
            return resolved.Value;
        }

        if (requestContext?.TaskId is > 0)
        {
            string? headerRepo = FirstNonEmpty(requestContext.RepoId, session?.DefaultRepoId);
            if (string.IsNullOrWhiteSpace(headerRepo)
                || string.Equals(
                    _repoManager.TryGetContext(headerRepo)?.Config.RepositoryId ?? headerRepo,
                    targetContext.Config.RepositoryId,
                    StringComparison.OrdinalIgnoreCase))
            {
                return requestContext.TaskId.Value;
            }
        }

        return null;
    }

    private static OrchestratorCallerIdentity BuildOrchestratorCallerIdentity(
        ToolInvocationContext context,
        McpSessionState? session,
        McpRequestContext? requestContext)
    {
        return new OrchestratorCallerIdentity(
            CallerSessionId: FirstNonEmpty(requestContext?.AdapterSessionId, session?.BoundAdapterSessionId),
            CallerRole: context.Role,
            CallerCwd: FirstNonEmpty(requestContext?.ClientCwd, session?.ClientCwd),
            OrchestratorToken: FirstNonEmpty(
                requestContext?.OrchestratorToken,
                McpSessionStore.CurrentAmbientHeaders.OrchestratorToken),
            IsTrustedUiChannel: context.Channel == ToolInvocationChannel.McpAppUi,
            CallerAdapterName: FirstNonEmpty(
                requestContext?.AdapterName,
                session?.BoundAdapterName,
                McpSessionStore.CurrentAmbientHeaders.AdapterName));
    }

    private static string? FirstNonEmpty(params string?[] values)
    {
        foreach (string? value in values)
        {
            if (!string.IsNullOrWhiteSpace(value))
            {
                return value.Trim();
            }
        }

        return null;
    }

    private static object WrapStructuredToolError(string code, string errorMessage, object payload)
    {
        return new
        {
            content = new object[]
            {
                new { type = "text", text = $"[{code}] {errorMessage}" }
            },
            structuredContent = payload,
            isError = true
        };
    }

    private static long? TryGetPositiveTaskRevision(BoardRepositoryContext ctx, long taskId)
    {
        try
        {
            long rev = ctx.TaskRepository.GetTaskRevision(taskId);
            return rev > 0 ? rev : null;
        }
        catch
        {
            return null;
        }
    }

    private static string ComputeCanonicalInvocationDigest(
        string toolName,
        string repoScope,
        long? explicitTaskId,
        long? ifRevision,
        JsonElement args)
    {
        JsonObject envelope = new()
        {
            ["tool"] = toolName,
            ["repoId"] = repoScope
        };
        if (explicitTaskId.HasValue)
        {
            envelope["taskId"] = explicitTaskId.Value;
        }
        if (ifRevision.HasValue)
        {
            envelope["ifRevision"] = ifRevision.Value;
        }

        if (args.ValueKind == JsonValueKind.Object)
        {
            JsonObject cleanArgs = new();
            foreach (JsonProperty prop in args.EnumerateObject())
            {
                if (string.Equals(prop.Name, "idempotencyKey", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(prop.Name, "brief", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }
                cleanArgs[prop.Name] = JsonNode.Parse(prop.Value.GetRawText());
            }
            envelope["args"] = cleanArgs;
        }
        else
        {
            envelope["args"] = new JsonObject();
        }

        using JsonDocument doc = JsonDocument.Parse(envelope.ToJsonString());
        return CanonicalJsonHasher.ComputeCanonicalSha256(doc.RootElement);
    }

    private static JsonElement ParseJsonElementOrNull(string? rawJson)
    {
        if (string.IsNullOrWhiteSpace(rawJson))
        {
            return default;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(rawJson);
            return doc.RootElement.Clone();
        }
        catch
        {
            return default;
        }
    }

    private static long? TryExtractTaskIdFromData(object? data)
    {
        if (data is null)
        {
            return null;
        }

        try
        {
            JsonElement el = data is JsonElement existing
                ? existing
                : JsonSerializer.SerializeToElement(data, JsonOptions);
            if (el.ValueKind != JsonValueKind.Object)
            {
                return null;
            }

            if (el.TryGetProperty("id", out JsonElement idEl) && idEl.ValueKind == JsonValueKind.Number && idEl.TryGetInt64(out long id) && id > 0)
            {
                return id;
            }

            if (el.TryGetProperty("taskId", out JsonElement tidEl) && tidEl.ValueKind == JsonValueKind.Number && tidEl.TryGetInt64(out long tid) && tid > 0)
            {
                return tid;
            }
        }
        catch
        {
            // 忽略提取失败
        }

        return null;
    }

    private static bool? DetermineStateChanged(string toolName, JsonElement args, long? revisionBefore, long? revisionAfter)
    {
        if (IsReadOnlyInvocation(toolName, args))
        {
            return false;
        }

        if (revisionBefore.HasValue && revisionAfter.HasValue)
        {
            return revisionAfter.Value != revisionBefore.Value;
        }

        if (!revisionBefore.HasValue && revisionAfter.HasValue)
        {
            return true;
        }

        return toolName switch
        {
            "board_create_task" or "board_create_task_batch" or "board_update_task" or "board_publish_task"
                or "board_cancel_task" or "board_archive_task" or "board_submit_plan" or "board_approve_plan"
                or "board_start_implementation" or "board_submit_for_merge" or "board_complete_task"
                or "board_report_blocked" or "board_send_message" or "board_wait_tasks" or "board_force_wake"
                or "board_retry_task" or "board_requeue_task" or "board_start_task_now"
                or "board_update_runtime" or "board_workflow_approval" => true,
            "board_manage_governance" or "board_manage_attachments" or "board_manage_checkpoints"
                or "board_manage_workflows" or "board_workflow_run" or "board_search_knowledge"
                or "board_manage_tags" or "board_manage_schedules" or "board_manage_repositories"
                or "board_list_models" => true,
            _ => null
        };
    }

    private static bool IsReadOnlyInvocation(string toolName, JsonElement args)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? string.Empty).Trim().ToLowerInvariant();
        return toolName switch
        {
            "open_agent_board" or "board_get_snapshot" or "board_list_tasks" or "board_get_task"
                or "board_get_progress" or "board_get_timeline" or "board_get_logs"
                or "board_get_test_queue" or "board_inspect_task_commits" => true,
            "board_list_messages" => !(McpJsonArgReader.GetBool(args, "ackAll") ?? false),
            "board_list_models" => action is "" or "list",
            "board_manage_governance" => action is "" or "get" or "check_scope",
            "board_manage_attachments" => action is "" or "list" or "read_text" or "read_content" or "open_folder",
            "board_manage_checkpoints" => action is "" or "list" or "diff",
            "board_manage_workflows" => action is "" or "list" or "get" or "validate" or "parse" or "serialize"
                or "preview" or "preview_graph" or "trace" or "export_trace" or "skills" or "list_skills"
                or "describe_schema" or "simulate" or "analytics"
                or "list_bricks" or "bricks" or "get_brick" or "list_drafts" or "drafts" or "get_draft"
                || (action == "lesson_lifecycle" && !(McpJsonArgReader.GetBool(args, "persist") ?? false)),
            "board_workflow_run" => action is "" or "status" or "current_prompt",
            "board_workflow_approval" => action is "" or "get",
            "board_search_knowledge" => action is "" or "search" or "list" or "list_lessons",
            "board_manage_repositories" => action is "" or "list" or "get_user_config" or "browse_fs",
            "board_manage_tags" => action is "" or "list",
            "board_manage_schedules" => action is "" or "list",
            "board_manage_adapter" => action is "" or "list" or "probe",
            "board_manage_performance_plans" => action is "" or "list" or "get",
            "board_manage_update" => action is "" or "status" or "check",
            "board_manage_system" => action is "" or "status" or "hibernate_status",
            "board_manage_extensions" => action is "" or "find" or "list" or "info" or "describe" or "schema" or "job" or "jobs" or "verify",
            _ => false
        };
    }

    private static bool? DetermineVerified(string toolName, JsonElement args, object? data)
    {
        if (data is null)
        {
            return null;
        }

        try
        {
            JsonElement el = data is JsonElement existing
                ? existing
                : JsonSerializer.SerializeToElement(data, JsonOptions);
            if (el.ValueKind != JsonValueKind.Object)
            {
                return null;
            }

            if (string.Equals(toolName, "board_run_tests", StringComparison.Ordinal))
            {
                JsonElement runEl = el.TryGetProperty("run", out JsonElement nested) && nested.ValueKind == JsonValueKind.Object
                    ? nested
                    : el;
                if (runEl.TryGetProperty("status", out JsonElement statusEl) && statusEl.ValueKind == JsonValueKind.String)
                {
                    string status = statusEl.GetString() ?? string.Empty;
                    if (string.Equals(status, "Passed", StringComparison.OrdinalIgnoreCase))
                    {
                        return true;
                    }
                    if (string.Equals(status, "Failed", StringComparison.OrdinalIgnoreCase) ||
                        string.Equals(status, "Cancelled", StringComparison.OrdinalIgnoreCase))
                    {
                        return false;
                    }
                }
                return null;
            }

            if (string.Equals(toolName, "board_manage_governance", StringComparison.Ordinal))
            {
                string action = (McpJsonArgReader.GetString(args, "action") ?? string.Empty).Trim().ToLowerInvariant();
                if (action == "check_scope" &&
                    el.TryGetProperty("isViolation", out JsonElement violEl) &&
                    violEl.ValueKind is JsonValueKind.True or JsonValueKind.False)
                {
                    return !violEl.GetBoolean();
                }

                if (action is "record_review" or "record_parent_audit" &&
                    el.TryGetProperty("verdict", out JsonElement verdEl) &&
                    verdEl.ValueKind == JsonValueKind.String)
                {
                    return string.Equals(verdEl.GetString(), "Passed", StringComparison.OrdinalIgnoreCase);
                }

                return null;
            }

            if (string.Equals(toolName, "board_submit_for_merge", StringComparison.Ordinal))
            {
                if (el.TryGetProperty("blockedByUnreadMessages", out JsonElement blockedEl) &&
                    blockedEl.ValueKind == JsonValueKind.True)
                {
                    return false;
                }

                if (el.TryGetProperty("status", out JsonElement statusEl) &&
                    statusEl.ValueKind == JsonValueKind.String &&
                    string.Equals(statusEl.GetString(), "Done", StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }

                return null;
            }

            if (string.Equals(toolName, BoardMcpExtensionHandler.TOOL_NAME, StringComparison.Ordinal))
            {
                if (el.TryGetProperty("verified", out JsonElement verEl) &&
                    verEl.ValueKind is JsonValueKind.True or JsonValueKind.False)
                {
                    return verEl.GetBoolean();
                }
            }

            if (string.Equals(toolName, "board_manage_workflows", StringComparison.Ordinal))
            {
                string action = (McpJsonArgReader.GetString(args, "action") ?? string.Empty).Trim().ToLowerInvariant();
                if (action == "validate" &&
                    el.TryGetProperty("valid", out JsonElement validEl) &&
                    validEl.ValueKind is JsonValueKind.True or JsonValueKind.False)
                {
                    return validEl.GetBoolean();
                }
            }
        }
        catch
        {
            // 不从异常或 200 猜测核验结果
        }

        return null;
    }

    private static object? ExtractJsonValue(JsonElement element)
    {
        return element.ValueKind switch
        {
            JsonValueKind.String => element.GetString(),
            JsonValueKind.Number when element.TryGetInt64(out long l) => l,
            JsonValueKind.Number => element.GetDouble(),
            JsonValueKind.True => true,
            JsonValueKind.False => false,
            _ => null
        };
    }
}
