using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Constants;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// 多仓库与无仓库模式兼容的顶层 MCP JSON-RPC 分发器：
/// 负责处理全局工具（仓库管理、用户配置、适配器、性能计划、空仓看板快照与 UI 资源），
/// 并将单仓工单工具精准路由到目标仓库对应的 BoardMcpToolDispatcher。
/// </summary>
public sealed class MultiRepoMcpDispatcher
{
    private const string ENV_APP_HTML_PATH = "AGENTBOARD_APP_HTML";
    private const string DEFAULT_APP_HTML_RELATIVE = "wwwroot/mcp-app.html";

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        WriteIndented = false,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly BoardRepositoryManager _repoManager;
    private readonly BoardMcpAdapterHandler _globalAdapterHandler;
    private readonly BoardMcpPerformanceHandler _globalPerformanceHandler;
    private readonly BoardMcpWorkflowHandler _workflowHandler;
    private readonly McpSessionStore _sessionStore;
    private readonly UpdateService? _updateService;
    private readonly ServerLifecycleService? _lifecycleService;
    private readonly ISessionHibernateCoordinator? _hibernateCoordinator;
    private readonly ILogger<MultiRepoMcpDispatcher> _logger;
    private readonly Lock _htmlCacheLock = new();
    private string? _cachedHtmlPath;
    private DateTime _cachedHtmlWriteUtc;
    private string? _cachedHtmlContent;

    public MultiRepoMcpDispatcher(
        BoardRepositoryManager repoManager,
        ILogger<MultiRepoMcpDispatcher> logger,
        UpdateService? updateService = null,
        ServerLifecycleService? lifecycleService = null,
        SessionLocalWorkflowService? sessionLocalWorkflowService = null,
        ITaskBoundWorkflowRunRouter? taskBoundWorkflowRunRouter = null,
        McpSessionStore? sessionStore = null,
        ISessionHibernateCoordinator? hibernateCoordinator = null)
    {
        _repoManager = repoManager;
        _logger = logger;
        _updateService = updateService;
        _lifecycleService = lifecycleService;
        _hibernateCoordinator = hibernateCoordinator ?? repoManager.HibernateCoordinator;
        _sessionStore = sessionStore ?? new McpSessionStore();
        _globalAdapterHandler = new BoardMcpAdapterHandler(
            repoManager.AdapterRegistry,
            modelCatalog: null,
            notifier: repoManager.Notifier);
        _globalPerformanceHandler = new BoardMcpPerformanceHandler(
            performancePlanService: repoManager.PerformancePlanService,
            coordinator: null);
        _workflowHandler = new BoardMcpWorkflowHandler(
            repoManager,
            sessionLocalWorkflowService ?? repoManager.SessionLocalWorkflowService,
            taskBoundWorkflowRunRouter,
            logger);
    }

    public McpSessionStore SessionStore => _sessionStore;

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
            bool supportsMcpAppUi = activeSession?.SupportsMcpAppUi == true;
            string? effectiveToolProfile = FirstNonEmpty(requestContext?.ToolProfile, activeSession?.ToolProfile);
            object result = method switch
            {
                "ping" => new { },
                "tools/list" => new
                {
                    tools = McpToolCatalog.BuildToolDefinitions(
                        includeMcpAppOnlyApproval: supportsMcpAppUi,
                        toolProfile: effectiveToolProfile)
                },
                "resources/list" => HandleResourcesList(),
                "resources/read" => HandleResourcesRead(root),
                "tools/call" => await HandleToolCallAsync(root, activeSession, requestContext, cancellationToken).ConfigureAwait(false),
                _ => throw new NotSupportedException($"不支持的 MCP 方法：{method}")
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

        try
        {
            // 1. 仓库与用户配置管理工具（始终全局可用，包括无仓库模式与未登记工作区）。
            if (string.Equals(toolName, "board_manage_repositories", StringComparison.Ordinal))
            {
                object payload = await HandleManageRepositoriesAsync(args, cancellationToken).ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            (string? softRepoSelector, _) = ResolveRepoRouting(args, session, requestContext, requireRegisteredWorkspaceCwd: false);

            // 2. 看板入口与快照（无仓库模式也必须正常返回；若显式指定了不存在的 repoId 则明确报错）。
            if (string.Equals(toolName, "open_agent_board", StringComparison.Ordinal))
            {
                if (!string.IsNullOrWhiteSpace(softRepoSelector) && _repoManager.TryGetContext(softRepoSelector) is null)
                {
                    throw new NoActiveRepositoryException($"找不到指定仓库 '{softRepoSelector}'（或该仓库目录不可用）。");
                }

                object payload = _repoManager.BuildBoardPayload(filter: null, softRepoSelector);
                string summaryText = BuildOpenBoardSummaryText(softRepoSelector);
                return WrapToolSuccessWithText(payload, summaryText);
            }

            if (string.Equals(toolName, "board_get_snapshot", StringComparison.Ordinal))
            {
                if (!string.IsNullOrWhiteSpace(softRepoSelector) && _repoManager.TryGetContext(softRepoSelector) is null)
                {
                    throw new NoActiveRepositoryException($"找不到指定仓库 '{softRepoSelector}'（或该仓库目录不可用）。");
                }

                TaskFilterQuery? filter = ParseMcpFilter(args);
                object payload = _repoManager.BuildBoardPayload(filter, softRepoSelector);
                return WrapToolSuccess(payload);
            }

            // 3. 适配器管理与性能计划（无仓库模式下亦可全局操作）。
            if (string.Equals(toolName, "board_manage_adapter", StringComparison.Ordinal))
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(softRepoSelector);
                BoardMcpAdapterHandler handler = ctx?.AdapterHandler ?? _globalAdapterHandler;
                object payload = await handler.HandleManageAdapterAsync(args, cancellationToken).ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            if (string.Equals(toolName, "board_manage_antigravity", StringComparison.Ordinal))
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(softRepoSelector);
                BoardMcpAdapterHandler handler = ctx?.AdapterHandler ?? _globalAdapterHandler;
                object payload = await handler.HandleManageAntigravityAsync(args, cancellationToken).ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            if (string.Equals(toolName, "board_manage_performance_plans", StringComparison.Ordinal))
            {
                object payload = await _globalPerformanceHandler.HandleManagePerformancePlansAsync(args, cancellationToken).ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            if (string.Equals(toolName, "board_manage_update", StringComparison.Ordinal))
            {
                object payload = await HandleManageUpdateAsync(args, cancellationToken).ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            if (string.Equals(toolName, "board_manage_system", StringComparison.Ordinal))
            {
                object payload = await HandleManageSystemAsync(args, cancellationToken).ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            if (string.Equals(toolName, "board_list_models", StringComparison.Ordinal))
            {
                string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
                string? modelsRepoSelector = softRepoSelector;
                if (action is "save" or "delete")
                {
                    (string? strictModelsRepo, object? modelsRoutingError) = ResolveRepoRouting(
                        args,
                        session,
                        requestContext,
                        requireRegisteredWorkspaceCwd: true);
                    if (modelsRoutingError is not null)
                    {
                        return modelsRoutingError;
                    }

                    modelsRepoSelector = strictModelsRepo;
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
                    return WrapToolSuccess(payload);
                }
            }

            if (string.Equals(toolName, "board_get_logs", StringComparison.Ordinal))
            {
                BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(softRepoSelector);
                if (ctx is null)
                {
                    return WrapToolSuccess(HandleGlobalLogs(args));
                }
            }

            // 3.5 工作流库与运行态工具（零仓库模式下 global/session_local 可用；涉及 repo/task_worktree/task_bound 时防未登记 cwd 静默漂移）。
            if (string.Equals(toolName, "board_manage_workflows", StringComparison.Ordinal))
            {
                string? wfRepoSelector = softRepoSelector;
                if (RequiresRegisteredRepoForManageWorkflows(args))
                {
                    (string? strictWfRepo, object? wfRoutingError) = ResolveRepoRouting(
                        args,
                        session,
                        requestContext,
                        requireRegisteredWorkspaceCwd: true);
                    if (wfRoutingError is not null)
                    {
                        return wfRoutingError;
                    }

                    wfRepoSelector = strictWfRepo;
                }

                object payload = await _workflowHandler
                    .HandleManageWorkflowsAsync(args, wfRepoSelector, cancellationToken)
                    .ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            if (string.Equals(toolName, "board_workflow_run", StringComparison.Ordinal))
            {
                string? runRepoSelector = softRepoSelector;
                if (RequiresRegisteredRepoForWorkflowRun(args))
                {
                    (string? strictRunRepo, object? runRoutingError) = ResolveRepoRouting(
                        args,
                        session,
                        requestContext,
                        requireRegisteredWorkspaceCwd: true);
                    if (runRoutingError is not null)
                    {
                        return runRoutingError;
                    }

                    runRepoSelector = strictRunRepo;
                }

                object payload = await _workflowHandler
                    .HandleWorkflowRunAsync(args, runRepoSelector, cancellationToken)
                    .ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            if (string.Equals(toolName, "board_workflow_approval", StringComparison.Ordinal))
            {
                // 第二层强验：即便调用方绕过 tools/list 直接伪造 tools/call，也必须在会话级强验 SupportsMcpAppUi == true。
                if (session?.SupportsMcpAppUi != true)
                {
                    _logger.LogWarning(
                        "WorkflowApprovalAuditDenied channel=mcp_app tool=board_workflow_approval sessionId={SessionId} client={ClientName} reason=SupportsMcpAppUi_false",
                        session?.SessionId ?? "<none>",
                        session?.ClientName ?? "<unknown>");
                    return WrapToolError(
                        "[APPROVAL_UI_CAPABILITY_REQUIRED] board_workflow_approval 仅限具备 MCP App UI 能力的宿主会话调用，禁止 AI 直接调用审批工具。");
                }

                object payload = await _workflowHandler
                    .HandleWorkflowApprovalAsync(args, softRepoSelector, session, cancellationToken)
                    .ConfigureAwait(false);
                return WrapToolSuccess(payload);
            }

            // 4. 其余仓库级工具：按严格确定性优先级路由；若显式传入了未登记的项目 cwd 则明确返回 UNREGISTERED_WORKSPACE_REPO，绝不静默漂移至当前激活仓库。
            (string? strictRepoSelector, object? routingError) = ResolveRepoRouting(
                args,
                session,
                requestContext,
                requireRegisteredWorkspaceCwd: true);
            if (routingError is not null)
            {
                return routingError;
            }

            BoardRepositoryContext targetContext = _repoManager.ResolveRequiredContext(strictRepoSelector);
            long? boundTaskId = ResolveBoundTaskId(args, targetContext, session, requestContext);
            string? delegatedJson = await targetContext.McpDispatcher
                .HandleJsonRpcAsync(root.GetRawText(), cancellationToken, boundTaskId)
                .ConfigureAwait(false);

            if (string.IsNullOrWhiteSpace(delegatedJson))
            {
                return WrapToolSuccess(new { ok = true });
            }

            using JsonDocument delegatedDoc = JsonDocument.Parse(delegatedJson);
            if (delegatedDoc.RootElement.TryGetProperty("result", out JsonElement delegatedResult))
            {
                return JsonSerializer.Deserialize<JsonElement>(delegatedResult.GetRawText());
            }

            if (delegatedDoc.RootElement.TryGetProperty("error", out JsonElement delegatedError))
            {
                string errMsg = delegatedError.TryGetProperty("message", out JsonElement msgEl)
                    ? (msgEl.GetString() ?? "工具执行失败")
                    : "工具执行失败";
                return WrapToolError(errMsg);
            }

            return WrapToolSuccess(new { ok = true });
        }
        catch (Exception ex)
        {
            return WrapToolError(ex.Message);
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
                    requireParentAuditRound: McpJsonArgReader.GetBool(args, "requireParentAuditRound")).ConfigureAwait(false);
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
                    requireParentAuditRound: McpJsonArgReader.GetBool(args, "requireParentAuditRound")).ConfigureAwait(false);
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
                    updateFeedUrl: McpJsonArgReader.GetString(args, "updateFeedUrl"));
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

    private static string? ExtractRepoSelector(JsonElement args)
    {
        if (args.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        return McpJsonArgReader.GetString(args, "repoId")
            ?? McpJsonArgReader.GetString(args, "repo")
            ?? McpJsonArgReader.GetString(args, "repositoryPath")
            ?? McpJsonArgReader.GetString(args, "worktreePath");
    }

    private static TaskFilterQuery ParseMcpFilter(JsonElement args)
    {
        TaskFilterQuery filter = new();
        if (args.ValueKind != JsonValueKind.Object)
        {
            return filter;
        }

        filter.ActiveOnly = McpJsonArgReader.GetBool(args, "activeOnly") ?? false;
        filter.FilterTerminalOnly = McpJsonArgReader.GetBool(args, "filterTerminalOnly") ?? true;
        filter.IncludeChildTags = McpJsonArgReader.GetBool(args, "includeChildTags") ?? true;
        filter.IncludeArchived = McpJsonArgReader.GetBool(args, "includeArchived") ?? false;
        filter.ArchivedOnly = McpJsonArgReader.GetBool(args, "archivedOnly") ?? false;
        filter.SearchText = McpJsonArgReader.GetString(args, "search");
        filter.ParentTaskId = McpJsonArgReader.GetLong(args, "parentTaskId");
        filter.Limit = McpJsonArgReader.GetInt(args, "limit");
        filter.Offset = McpJsonArgReader.GetInt(args, "offset");

        string? rawStatus = McpJsonArgReader.GetString(args, "status");
        if (!string.IsNullOrWhiteSpace(rawStatus) && Enum.TryParse(rawStatus, ignoreCase: true, out Enum_TaskStatus parsedStatus))
        {
            filter.Status = parsedStatus;
        }

        string? fromRaw = McpJsonArgReader.GetString(args, "fromUtc");
        if (!string.IsNullOrWhiteSpace(fromRaw) && DateTimeOffset.TryParse(fromRaw, out DateTimeOffset fromUtc))
        {
            filter.FromUtc = fromUtc;
        }

        string? toRaw = McpJsonArgReader.GetString(args, "toUtc");
        if (!string.IsNullOrWhiteSpace(toRaw) && DateTimeOffset.TryParse(toRaw, out DateTimeOffset toUtc))
        {
            filter.ToUtc = toUtc;
        }

        List<long> tagIds = McpJsonArgReader.GetLongList(args, "tagIds");
        if (tagIds.Count > 0)
        {
            filter.TagIds = tagIds;
        }

        return filter;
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
            defaultTaskId: requestContext?.TaskId);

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
                    text = LoadMcpAppHtml()
                }
            }
        };
    }

    private string LoadMcpAppHtml()
    {
        string path = ResolveMcpAppHtmlPath();
        if (!File.Exists(path))
        {
            return "<!doctype html><html lang='zh-CN'><body style='background:#0f172a;color:#e2e8f0;font-family:sans-serif;padding:24px'><h3>未找到 mcp-app.html</h3><p>请先运行 Install.ps1 或在 McpAppUi 目录执行 npm run build。</p></body></html>";
        }

        DateTime writeUtc = File.GetLastWriteTimeUtc(path);
        lock (_htmlCacheLock)
        {
            if (string.Equals(_cachedHtmlPath, path, StringComparison.OrdinalIgnoreCase) &&
                _cachedHtmlWriteUtc == writeUtc &&
                _cachedHtmlContent is not null)
            {
                return _cachedHtmlContent;
            }

            _cachedHtmlContent = File.ReadAllText(path);
            _cachedHtmlPath = path;
            _cachedHtmlWriteUtc = writeUtc;
            return _cachedHtmlContent;
        }
    }

    private static string ResolveMcpAppHtmlPath()
    {
        string? envPath = Environment.GetEnvironmentVariable(ENV_APP_HTML_PATH);
        if (!string.IsNullOrWhiteSpace(envPath) && File.Exists(envPath))
        {
            return Path.GetFullPath(envPath);
        }

        string outputCandidate = Path.Combine(AppContext.BaseDirectory, DEFAULT_APP_HTML_RELATIVE);
        if (File.Exists(outputCandidate))
        {
            return outputCandidate;
        }

        return Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), DEFAULT_APP_HTML_RELATIVE));
    }

    private static object WrapToolSuccess(object payload)
    {
        string json = JsonSerializer.Serialize(payload, JsonOptions);
        return WrapToolSuccessWithText(payload, json);
    }

    private static object WrapToolSuccessWithText(object payload, string textContent)
    {
        return new
        {
            content = new object[]
            {
                new { type = "text", text = textContent }
            },
            structuredContent = payload,
            isError = false
        };
    }

    private (string? RepoSelector, object? RoutingError) ResolveRepoRouting(
        JsonElement args,
        McpSessionState? session,
        McpRequestContext? requestContext,
        bool requireRegisteredWorkspaceCwd)
    {
        // 1. 显式工具参数 repoId（最高优先级）。
        string? explicitArgRepo = ExtractRepoSelector(args);
        if (!string.IsNullOrWhiteSpace(explicitArgRepo))
        {
            return (explicitArgRepo, null);
        }

        // 2. 请求级 Query/Header 或会话级默认 repoId 绑定。
        string? boundRepo = FirstNonEmpty(requestContext?.RepoId, session?.DefaultRepoId);
        if (!string.IsNullOrWhiteSpace(boundRepo))
        {
            return (boundRepo, null);
        }

        // 3. 请求级 Query/Header 或会话级绑定的适配器会话 ID 反查仓库。
        string? boundAdapterSessionId = FirstNonEmpty(requestContext?.AdapterSessionId, session?.BoundAdapterSessionId);
        if (!string.IsNullOrWhiteSpace(boundAdapterSessionId))
        {
            string? repoBySession = _repoManager.TryResolveRepoIdBySessionId(boundAdapterSessionId);
            if (!string.IsNullOrWhiteSpace(repoBySession))
            {
                return (repoBySession, null);
            }
        }

        // 4. 请求级 Query/Header 或会话级工作区 cwd 最长前缀反查仓库。
        string? clientCwd = FirstNonEmpty(requestContext?.ClientCwd, session?.ClientCwd);
        if (!string.IsNullOrWhiteSpace(clientCwd))
        {
            string? repoByCwd = _repoManager.TryResolveRepoIdByWorkspacePath(clientCwd);
            if (!string.IsNullOrWhiteSpace(repoByCwd))
            {
                return (repoByCwd, null);
            }

            if (requireRegisteredWorkspaceCwd && !IsGenericNonProjectCwd(clientCwd, _repoManager.UserConfigStore.UserHomeDirectory))
            {
                string message =
                    $"当前工作目录 '{clientCwd}' 未登记到 AgentBoard，已拦截防止误操作其他激活仓库。请显式传入 repoId，或先调用 board_manage_repositories(action=\"add\", path=\"{clientCwd}\") 登记该仓库。";
                return (null, WrapStructuredToolError(
                    McpSessionStore.UNREGISTERED_WORKSPACE_REPO_CODE,
                    message,
                    new
                    {
                        code = McpSessionStore.UNREGISTERED_WORKSPACE_REPO_CODE,
                        cwd = clientCwd,
                        message,
                        suggestedActions = new[]
                        {
                            $"board_manage_repositories(action=\"add\", path=\"{clientCwd}\")",
                            "在工具参数中显式传入目标仓库 repoId"
                        }
                    }));
            }
        }

        // 5. 无任何有效绑定或项目 cwd 时回退到 ActiveRepositoryId（保持既有行为兼容）。
        return (null, null);
    }

    private static bool RequiresRegisteredRepoForManageWorkflows(JsonElement args)
    {
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        string? scope = McpJsonArgReader.GetString(args, "scope")?.Trim().ToLowerInvariant();
        string? layer = McpJsonArgReader.GetString(args, "layer")?.Trim().ToLowerInvariant();
        string? carrier = McpJsonArgReader.GetString(args, "carrier")?.Trim().ToLowerInvariant();
        string? workflowId = McpJsonArgReader.GetString(args, "workflowId")?.Trim();
        string? runId = McpJsonArgReader.GetString(args, "runId")?.Trim();
        long? taskId = McpJsonArgReader.GetLong(args, "taskId");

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

        if (!string.IsNullOrWhiteSpace(workflowId) &&
            workflowId.StartsWith("repo:", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        // analytics 省略 carrier 或传 "all"，以及 simulate 省略 carrier 时，若存在激活仓库都会默认绑定激活仓库，未登记 cwd 下必须拦截防跨仓漂移。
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
        if (!string.IsNullOrWhiteSpace(workflowId) &&
            workflowId.StartsWith("repo:", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        return false;
    }

    private long? ResolveBoundTaskId(
        JsonElement args,
        BoardRepositoryContext targetContext,
        McpSessionState? session,
        McpRequestContext? requestContext)
    {
        string targetRepoId = targetContext.Config.RepositoryId;
        string? explicitArgRepo = ExtractRepoSelector(args);
        string? boundAdapterSessionId = FirstNonEmpty(requestContext?.AdapterSessionId, session?.BoundAdapterSessionId);
        string? clientCwd = FirstNonEmpty(requestContext?.ClientCwd, session?.ClientCwd);

        string? ResolveRepoIdOrNull(string? repoSelector)
        {
            if (string.IsNullOrWhiteSpace(repoSelector))
            {
                return null;
            }

            return _repoManager.TryGetContext(repoSelector)?.Config.RepositoryId ?? repoSelector.Trim();
        }

        string? requestRepoId = ResolveRepoIdOrNull(requestContext?.RepoId);
        string? sessionRepoId = ResolveRepoIdOrNull(session?.DefaultRepoId);
        string? inferredRepoId = !string.IsNullOrWhiteSpace(boundAdapterSessionId)
            ? _repoManager.TryResolveRepoIdBySessionId(boundAdapterSessionId)
            : null;
        if (string.IsNullOrWhiteSpace(inferredRepoId) && !string.IsNullOrWhiteSpace(clientCwd))
        {
            inferredRepoId = _repoManager.TryResolveRepoIdByWorkspacePath(clientCwd);
        }

        // 防跨仓串单：单次请求显式绑定 TaskId 仅当其归属仓库与 targetContext 一致（且显式 args.repoId 覆盖时必须有同仓归属确认）才可采用。
        if (requestContext?.TaskId is > 0)
        {
            string? requestOwnerRepoId = FirstNonEmpty(requestRepoId, sessionRepoId, inferredRepoId);
            if (!string.IsNullOrWhiteSpace(requestOwnerRepoId))
            {
                return string.Equals(requestOwnerRepoId, targetRepoId, StringComparison.OrdinalIgnoreCase)
                    ? requestContext.TaskId.Value
                    : null;
            }

            return string.IsNullOrWhiteSpace(explicitArgRepo) ? requestContext.TaskId.Value : null;
        }

        // 防跨仓串单：会话级 DefaultTaskId 仅当会话自身归属仓库（不可被单次跨仓 X-AgentBoard-Repo 或 args.repoId 伪装）与 targetContext 一致时才可采用。
        if (session?.DefaultTaskId is > 0)
        {
            string? sessionOwnerRepoId = FirstNonEmpty(sessionRepoId, inferredRepoId);
            if (!string.IsNullOrWhiteSpace(sessionOwnerRepoId))
            {
                return string.Equals(sessionOwnerRepoId, targetRepoId, StringComparison.OrdinalIgnoreCase)
                    ? session.DefaultTaskId.Value
                    : null;
            }

            return string.IsNullOrWhiteSpace(explicitArgRepo) && string.IsNullOrWhiteSpace(requestRepoId)
                ? session.DefaultTaskId.Value
                : null;
        }

        // Antigravity / DeepSeek 回退：仅在会话/cwd 未指向其他仓库时，在目标仓库内反查绑定任务。
        string? effectiveOwnerRepoId = FirstNonEmpty(requestRepoId, sessionRepoId, inferredRepoId);
        if (!string.IsNullOrWhiteSpace(effectiveOwnerRepoId) &&
            !string.Equals(effectiveOwnerRepoId, targetRepoId, StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        return targetContext.TryResolveTaskIdBySessionOrWorkspace(boundAdapterSessionId, clientCwd);
    }

    public static bool IsGenericNonProjectCwd(string? rawCwd, string? userHomeDirectory = null)
    {
        if (string.IsNullOrWhiteSpace(rawCwd))
        {
            return true;
        }

        string normalized;
        try
        {
            string trimmed = rawCwd.Trim();
            if (!Path.IsPathFullyQualified(trimmed) ||
                trimmed.Contains("://", StringComparison.Ordinal))
            {
                return true;
            }

            normalized = UserBoardConfigStore.NormalizeRepositoryPath(trimmed);
        }
        catch
        {
            return true;
        }

        // 排除文件系统根目录（如 C:\、D:\、/）
        string? pathRoot = Path.GetPathRoot(normalized);
        if (!string.IsNullOrWhiteSpace(pathRoot) && UserBoardConfigStore.PathsEqual(normalized, pathRoot))
        {
            return true;
        }

        // 排除用户主目录、系统目录、常见 IDE/应用默认启动目录、服务端目录或临时目录根本身（不排除其下的具体项目子目录）
        string?[] genericDirs =
        [
            Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
            Environment.GetEnvironmentVariable("HOME"),
            Environment.GetFolderPath(Environment.SpecialFolder.Windows),
            Environment.GetFolderPath(Environment.SpecialFolder.System),
            Environment.GetFolderPath(Environment.SpecialFolder.SystemX86),
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
            Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),
            Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),
            AppContext.BaseDirectory,
            userHomeDirectory,
            Path.GetTempPath()
        ];

        foreach (string? dir in genericDirs)
        {
            if (string.IsNullOrWhiteSpace(dir))
            {
                continue;
            }

            try
            {
                string normalizedGeneric = UserBoardConfigStore.NormalizeRepositoryPath(dir);
                if (UserBoardConfigStore.PathsEqual(normalized, normalizedGeneric))
                {
                    return true;
                }
            }
            catch
            {
                // 忽略异常环境路径
            }
        }

        return false;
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

    private static object WrapToolError(string errorMessage)
    {
        return new
        {
            content = new object[]
            {
                new { type = "text", text = errorMessage }
            },
            isError = true
        };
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
