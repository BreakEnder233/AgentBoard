using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Server.Mcp;

public sealed class WorkflowConflictException : InvalidOperationException
{
    public string ExpectedSourceSha256 { get; }
    public string ActualSourceSha256 { get; }

    public WorkflowConflictException(string expectedSourceSha256, string actualSourceSha256, string message)
        : base($"[WORKFLOW_CONFLICT] {message}")
    {
        ExpectedSourceSha256 = expectedSourceSha256;
        ActualSourceSha256 = actualSourceSha256;
    }
}

/// <summary>
/// 处理 board_manage_workflows 与 board_workflow_run 两个全局/多仓兼容 MCP 工具。
/// </summary>
public sealed class BoardMcpWorkflowHandler
{
    public const string TaskBoundRunIdPrefix = "wft_";

    private static readonly JsonSerializerOptions DefinitionJsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        Converters = { new FlexibleSnakeCaseEnumConverterFactory() }
    };

    private readonly BoardRepositoryManager _repoManager;
    private readonly SessionLocalWorkflowService _sessionLocalService;
    private readonly ILogger _logger;

    public BoardMcpWorkflowHandler(
        BoardRepositoryManager repoManager,
        SessionLocalWorkflowService sessionLocalService,
        ILogger? logger = null)
    {
        _repoManager = repoManager ?? throw new ArgumentNullException(nameof(repoManager));
        _sessionLocalService = sessionLocalService ?? throw new ArgumentNullException(nameof(sessionLocalService));
        _logger = logger ?? NullLogger.Instance;
    }

    public async Task<object> HandleManageWorkflowsAsync(
        JsonElement args,
        string? repoSelector,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);

        if (action == "save")
        {
            return await HandleSaveWorkflowAsync(args, repoSelector, ctx, rejectCommandVerify: true, cancellationToken)
                .ConfigureAwait(false);
        }

        object result = action switch
        {
            "list" => HandleListWorkflows(args, ctx),
            "get" => HandleGetWorkflow(args, ctx),
            "validate" => HandleValidateWorkflow(args, ctx),
            "parse" => HandleParseWorkflow(args, ctx),
            "serialize" => HandleSerializeWorkflow(args, ctx),
            "preview_graph" => HandlePreviewGraph(args, ctx),
            "export_trace" => HandleExportTrace(args, repoSelector),
            "delete" => HandleDeleteWorkflow(args, repoSelector, ctx),
            "list_skills" => HandleListSkills(args, ctx),
            "describe_schema" => DescribeSchemaInternal(ctx),
            "simulate" => HandleSimulateWorkflow(args, ctx),
            "analytics" => HandleAnalytics(args, repoSelector),
            "lesson_lifecycle" => HandleLessonLifecycle(args, repoSelector),
            "mark_promoted" => HandleUpdateLessonLifecycle(args, repoSelector, LessonLifecycleStatuses.Promoted),
            "retire" => HandleUpdateLessonLifecycle(args, repoSelector, LessonLifecycleStatuses.Retired),
            _ => throw new ArgumentException($"不支持的工作流管理操作：{action}（支持 list / get / validate / parse / serialize / save / delete / preview_graph / export_trace / list_skills / describe_schema / simulate / analytics / lesson_lifecycle / mark_promoted / retire）。")
        };

        return result;
    }

    public async Task<object> HandleWorkflowRunAsync(
        JsonElement args,
        string? repoSelector,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string action = (McpJsonArgReader.GetString(args, "action") ?? "status").Trim().ToLowerInvariant();

        switch (action)
        {
            case "start":
                return HandleStartSessionLocalRun(args, repoSelector);

            case "status":
            {
                string? runId = McpJsonArgReader.GetString(args, "runId")?.Trim();
                if (string.IsNullOrWhiteSpace(runId))
                {
                    bool activeOnly = McpJsonArgReader.GetBool(args, "activeOnly") ?? false;
                    int limit = McpJsonArgReader.GetInt(args, "limit") ?? 50;
                    string? carrier = McpJsonArgReader.GetString(args, "carrier")?.Trim().ToLowerInvariant();
                    if (carrier is "task_bound" or "taskbound")
                    {
                        BoardRepositoryContext targetCtx = _repoManager.ResolveRequiredContext(repoSelector);
                        IReadOnlyList<WorkflowRunRecord> taskRuns = targetCtx.WorkflowCoordinator.ListRuns(
                            status: null,
                            activeOnly: activeOnly,
                            limit: limit);
                        return new
                        {
                            carrierKind = WorkflowCarrierKind.TaskBound,
                            repoId = targetCtx.RepoId,
                            runs = taskRuns.Select(BuildSanitizedRunSummary).ToList()
                        };
                    }

                    IReadOnlyList<WorkflowRunRecord> runs = _sessionLocalService.ListRuns(
                        status: null,
                        activeOnly: activeOnly,
                        limit: limit);
                    return new
                    {
                        carrierKind = WorkflowCarrierKind.SessionLocal,
                        runs = runs.Select(BuildSanitizedRunSummary).ToList()
                    };
                }

                if (runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    SessionLocalWorkflowRunSnapshot snapshot = _sessionLocalService.GetRunSnapshotRequired(runId);
                    return BuildSanitizedRunSnapshotPayload(snapshot);
                }

                if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    return await RouteTaskBoundAsync(action, runId, args, repoSelector, cancellationToken).ConfigureAwait(false);
                }

                throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
            }

            case "current_prompt":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                if (runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    SessionLocalWorkflowRunSnapshot snapshot = _sessionLocalService.GetRunSnapshotRequired(runId);
                    return BuildSanitizedCurrentPromptPayload(snapshot);
                }

                if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    return await RouteTaskBoundAsync(action, runId, args, repoSelector, cancellationToken).ConfigureAwait(false);
                }

                throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
            }

            case "advance":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                if (runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    return HandleAdvanceSessionLocalRun(runId, args);
                }

                if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    return await RouteTaskBoundAsync(action, runId, args, repoSelector, cancellationToken).ConfigureAwait(false);
                }

                throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
            }

            case "cancel":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    throw new InvalidOperationException(
                        "[SESSION_LOCAL_ONLY] `agentboard wf cancel` 仅限 session_local（wfl_*）运行；取消工单工作流请使用 `agentboard task cancel`。");
                }

                if (!runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 开头。");
                }

                string? reason = McpJsonArgReader.GetString(args, "reason");
                SessionLocalWorkflowOperationResult cancelled = _sessionLocalService.CancelRun(runId, reason);
                if (!cancelled.Succeeded)
                {
                    throw new InvalidOperationException(FormatDiagnostics(cancelled.Diagnostics));
                }

                return BuildSanitizedOperationPayload(cancelled);
            }

            default:
                throw new ArgumentException($"不支持的工作流运行操作：{action}（支持 start / status / current_prompt / advance / cancel）。");
        }
    }

    /// <summary>
    /// 处理合并后的 app-only 审批工具 board_workflow_approval(action: "get" | "resolve")。
    /// 调用前须经双层 SupportsMcpAppUi 强验，此方法内部再次做防御性断言并写入审计日志。
    /// </summary>
    public async Task<object> HandleWorkflowApprovalAsync(
        JsonElement args,
        string? repoSelector,
        McpSessionState? session,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (session is null || !session.SupportsMcpAppUi)
        {
            _logger.LogWarning(
                "WorkflowApprovalAuditDenied channel=mcp_app sessionId={SessionId} client={ClientName} reason=SupportsMcpAppUi_false",
                session?.SessionId ?? "<none>",
                session?.ClientName ?? "<unknown>");
            throw new InvalidOperationException(
                "[APPROVAL_UI_CAPABILITY_REQUIRED] board_workflow_approval 仅限具备 MCP App UI 能力的宿主会话调用，禁止 AI 直接调用审批工具。");
        }

        string action = (McpJsonArgReader.GetString(args, "action") ?? "get").Trim().ToLowerInvariant();
        string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
        const string auditSource = "user:mcp_app";

        if (action == "get")
        {
            if (runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
            {
                SessionLocalPendingApproval? pending = _sessionLocalService.GetPendingApproval(runId);
                _logger.LogInformation(
                    "WorkflowApprovalAudit action=issue_nonce source={Source} sessionId={SessionId} client={ClientName} runId={RunId} waitingApproval={WaitingApproval} stepId={StepId}",
                    auditSource,
                    session.SessionId,
                    session.ClientName ?? "<unknown>",
                    runId,
                    pending is not null,
                    pending?.StepId ?? string.Empty);

                return pending is null
                    ? new { runId, waitingApproval = false, auditSource }
                    : BuildPendingApprovalPayload(pending, auditSource);
            }

            if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
            {
                BoardRepositoryContext ctx = ResolveTaskBoundContext(runId, repoSelector);
                WorkflowPendingApprovalSnapshot? pending = ctx.WorkflowCoordinator.GetPendingApproval(runId);
                _logger.LogInformation(
                    "WorkflowApprovalAudit action=issue_nonce source={Source} sessionId={SessionId} client={ClientName} repoId={RepoId} runId={RunId} taskId={TaskId} waitingApproval={WaitingApproval} stepId={StepId}",
                    auditSource,
                    session.SessionId,
                    session.ClientName ?? "<unknown>",
                    ctx.RepoId,
                    runId,
                    pending?.TaskId,
                    pending is not null,
                    pending?.StepId ?? string.Empty);

                return pending is null
                    ? new { runId, repoId = ctx.RepoId, waitingApproval = false, auditSource }
                    : BuildPendingApprovalPayload(pending, ctx.RepoId, auditSource);
            }

            throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
        }

        if (action == "resolve")
        {
            bool approved = McpJsonArgReader.GetBool(args, "approved")
                ?? throw new ArgumentException("缺少必填布尔参数：approved");
            string approvalNonce = McpJsonArgReader.RequireString(args, "approvalNonce").Trim();
            string? note = McpJsonArgReader.GetString(args, "note");
            IReadOnlyList<string>? approvedScopes = McpJsonArgReader.HasProperty(args, "approvedScopes")
                ? McpJsonArgReader.GetStringList(args, "approvedScopes")
                : null;
            long? expectedTaskRevision = McpJsonArgReader.GetLong(args, "expectedTaskRevision")
                ?? McpJsonArgReader.GetLong(args, "expectedRevision")
                ?? McpJsonArgReader.GetLong(args, "ifRevision")
                ?? BoardMcpToolDispatcher.CurrentAmbientExpectedRevision;
            Enum_ReworkCauseKind? reworkCauseKind = ParseReworkCauseKindOptional(McpJsonArgReader.GetString(args, "reworkCauseKind"));
            string? reworkCauseNote = McpJsonArgReader.GetString(args, "reworkCauseNote");

            if (runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
            {
                string? approvalExecutionId = _sessionLocalService.GetRunSnapshot(runId)?.Run.CurrentExecutionId;
                SessionLocalWorkflowOperationResult resolved = _sessionLocalService.ResolveApproval(
                    runId,
                    approved,
                    approvalNonce,
                    note);

                _logger.LogInformation(
                    "WorkflowApprovalAudit action=resolve_approval source={Source} sessionId={SessionId} client={ClientName} runId={RunId} approved={Approved} succeeded={Succeeded}",
                    auditSource,
                    session.SessionId,
                    session.ClientName ?? "<unknown>",
                    runId,
                    approved,
                    resolved.Succeeded);

                if (!resolved.Succeeded)
                {
                    throw new InvalidOperationException(FormatDiagnostics(resolved.Diagnostics));
                }

                if (!approved && reworkCauseKind.HasValue && reworkCauseKind.Value != Enum_ReworkCauseKind.Unknown && !string.IsNullOrWhiteSpace(approvalExecutionId))
                {
                    SqliteWorkflowRunRepository localRepo = new(_sessionLocalService.DatabasePath);
                    localRepo.UpdateStepReworkCause(approvalExecutionId, reworkCauseKind.Value, Enum_CauseConfidence.Explicit, reworkCauseNote ?? note);
                    SessionLocalWorkflowRunSnapshot refreshed = _sessionLocalService.GetRunSnapshotRequired(runId);
                    resolved = resolved with { Executions = refreshed.Executions };
                }

                return BuildSanitizedOperationPayload(resolved);
            }

            if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
            {
                BoardRepositoryContext ctx = ResolveTaskBoundContext(runId, repoSelector);
                string? approvalExecutionId = ctx.WorkflowRunRepository.GetRun(runId)?.CurrentExecutionId;
                WorkflowTaskOperationResult resolved = await ctx.WorkflowCoordinator
                    .ResolveApprovalAsync(
                        runId,
                        approved,
                        approvalNonce,
                        note,
                        approvedScopes,
                        approvedBy: "user",
                        approvalSource: auditSource,
                        cancellationToken: cancellationToken,
                        expectedTaskRevision: expectedTaskRevision)
                    .ConfigureAwait(false);

                _logger.LogInformation(
                    "WorkflowApprovalAudit action=resolve_approval source={Source} sessionId={SessionId} client={ClientName} repoId={RepoId} runId={RunId} taskId={TaskId} approved={Approved} succeeded={Succeeded}",
                    auditSource,
                    session.SessionId,
                    session.ClientName ?? "<unknown>",
                    ctx.RepoId,
                    runId,
                    resolved.Run?.TaskId,
                    approved,
                    resolved.Succeeded);

                if (!resolved.Succeeded)
                {
                    throw new InvalidOperationException(FormatDiagnostics(resolved.Diagnostics));
                }

                if (!approved && reworkCauseKind.HasValue && reworkCauseKind.Value != Enum_ReworkCauseKind.Unknown && !string.IsNullOrWhiteSpace(approvalExecutionId))
                {
                    ctx.WorkflowRunRepository.UpdateStepReworkCause(approvalExecutionId, reworkCauseKind.Value, Enum_CauseConfidence.Explicit, reworkCauseNote ?? note);
                    resolved = resolved with { Executions = ctx.WorkflowRunRepository.GetStepExecutions(runId) };
                }

                return BuildSanitizedTaskBoundOperationPayload(resolved, ctx.RepoId);
            }

            throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
        }

        throw new ArgumentException($"不支持的审批操作：{action}（支持 get / resolve）。");
    }

    internal async Task<object> SaveWorkflowInternalAsync(
        string workflowId,
        string yamlContent,
        string? rawScope,
        long? taskId,
        string? repoSelector,
        bool rejectCommandVerify,
        CancellationToken cancellationToken = default,
        string? expectedSourceSha256 = null)
    {
        if (string.IsNullOrWhiteSpace(workflowId))
        {
            throw new ArgumentException("缺少必填字符串参数：workflowId");
        }

        if (string.IsNullOrWhiteSpace(yamlContent))
        {
            throw new ArgumentException("缺少必填字符串参数：yamlContent");
        }

        if (!WorkflowLibraryStore.TryParseWorkflowRef(
                workflowId,
                out WorkflowSourceLayer? explicitLayer,
                out string bareId,
                out string? parseError))
        {
            throw new ArgumentException(parseError ?? $"无效的工作流 ID：{workflowId}");
        }

        if (explicitLayer == WorkflowSourceLayer.Builtin)
        {
            throw new InvalidOperationException("[BUILTIN_READ_ONLY] builtin:* 为只读内置工作流，严禁修改或覆盖。");
        }

        WorkflowSaveScope scope = ParseSaveScope(rawScope, explicitLayer);

        // V4 铁律：只要传入 taskId（无论是否 InPlaceBackup）一律拒绝 scope="repo"！
        if (taskId.HasValue && scope == WorkflowSaveScope.Repo)
        {
            throw new InvalidOperationException(
                "[TASK_REPO_SAVE_FORBIDDEN] 传入 taskId 时严禁使用 scope=\"repo\" 直接写入主仓库，请改用 scope=\"task_worktree\" 写入工单隔离工作区，或使用 scope=\"global\"。");
        }

        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        string? worktreeRoot = null;

        if (scope == WorkflowSaveScope.Repo)
        {
            ctx ??= _repoManager.ResolveRequiredContext(repoSelector);
        }
        else if (scope == WorkflowSaveScope.TaskWorktree)
        {
            if (!taskId.HasValue)
            {
                throw new ArgumentException("scope=\"task_worktree\" 必须提供 taskId。");
            }

            ctx ??= _repoManager.ResolveRequiredContext(repoSelector);
            TaskDetailSnapshot detail = ctx.BoardService.GetTaskDetail(taskId.Value)
                ?? throw new KeyNotFoundException($"找不到工单 #{taskId.Value}。");

            if (detail.Task.Status is Enum_TaskStatus.Done or Enum_TaskStatus.Cancelled)
            {
                throw new InvalidOperationException($"[WORKSPACE_NOT_ACTIVE] 工单 #{taskId.Value} 已终结（{detail.Task.Status}），不存在活跃工作区。");
            }

            if (string.IsNullOrWhiteSpace(detail.Task.WorktreePath) || !Directory.Exists(detail.Task.WorktreePath))
            {
                throw new InvalidOperationException($"[WORKSPACE_NOT_ACTIVE] 工单 #{taskId.Value} 尚未创建或不存在活跃隔离工作区（Worktree），无法写入 scope=\"task_worktree\"。");
            }

            if (ctx.VcsProvider.Capabilities.UsesInPlaceWorkspace
                && ctx.BoardService.HasActiveInPlaceWorkspaceHolder(taskId.Value, out long holderTaskId))
            {
                throw new InvalidOperationException(
                    $"[WORKSPACE_NOT_ACTIVE] 当前原地工作区正被工单 #{holderTaskId} 持有，工单 #{taskId.Value} 没有活跃工作区写入权限。");
            }

            bool hasActiveWorkspace = await ctx.VcsProvider
                .HasActiveWorkspaceAsync(detail.Task, cancellationToken)
                .ConfigureAwait(false);
            if (!hasActiveWorkspace)
            {
                throw new InvalidOperationException(
                    $"[WORKSPACE_NOT_ACTIVE] 工单 #{taskId.Value} 当前未持有有效活跃隔离工作区，无法写入 scope=\"task_worktree\"。");
            }

            string targetRelativePath = $"{WorkflowLibraryStore.RepoRelativeWorkflowsDir}/{bareId}.yaml";
            ScopeEvaluationResult scopeCheck = ctx.GovernanceService.CheckPathsPreview(taskId.Value, [targetRelativePath]);
            if (scopeCheck.IsViolation)
            {
                throw new InvalidOperationException(
                    $"[SCOPE_VIOLATION] 目标路径 '{targetRelativePath}' 超出工单 #{taskId.Value} 批准修改范围（AllowedScopes）或命中黑名单（ExcludedScopes），请先执行 `agentboard scope expand {taskId.Value} --paths \"...\"` 申请扩范围。");
            }

            worktreeRoot = detail.Task.WorktreePath;
        }

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (!string.IsNullOrWhiteSpace(expectedSourceSha256))
        {
            WorkflowSourceLayer targetLayer = scope == WorkflowSaveScope.Global
                ? WorkflowSourceLayer.Global
                : WorkflowSourceLayer.Repo;
            if (explicitLayer.HasValue && explicitLayer.Value != targetLayer)
            {
                throw new InvalidOperationException(
                    $"[SCOPE_PREFIX_MISMATCH] 显式前缀 '{explicitLayer.Value}' 与保存范围 '{scope}' 不匹配。");
            }

            string? targetRoot = scope switch
            {
                WorkflowSaveScope.Global => library.GlobalWorkflowsRoot,
                WorkflowSaveScope.Repo => library.RepoWorkflowsRoot,
                WorkflowSaveScope.TaskWorktree => string.IsNullOrWhiteSpace(worktreeRoot)
                    ? null
                    : Path.Combine(Path.GetFullPath(worktreeRoot), ".agentboard", "workflows"),
                _ => null
            };

            WorkflowCompileResult precheck = library.ValidateYaml(yamlContent, bareId, targetLayer, targetRoot);
            if (!precheck.Succeeded || precheck.Graph is null)
            {
                throw new InvalidOperationException(FormatDiagnostics(precheck.Diagnostics));
            }

            if (rejectCommandVerify && precheck.Graph.HasCommandVerify)
            {
                throw new InvalidOperationException(
                    "[COMMAND_VERIFY_SAVE_FORBIDDEN] 当前保存策略禁止写入包含 verify(mode: command) 的工作流定义。");
            }

            WorkflowLibraryStore checkStore = scope == WorkflowSaveScope.TaskWorktree
                ? new WorkflowLibraryStore(library.GlobalWorkflowsRoot, worktreeRoot)
                : library;
            string targetRef = $"{(targetLayer == WorkflowSourceLayer.Global ? "global" : "repo")}:{bareId}";
            if (checkStore.TryGet(targetRef, out WorkflowSourceDocument? existingDoc, out _)
                && existingDoc is not null)
            {
                string expected = expectedSourceSha256.Trim();
                if (!string.Equals(existingDoc.SourceSha256, expected, StringComparison.OrdinalIgnoreCase))
                {
                    throw new WorkflowConflictException(
                        expected,
                        existingDoc.SourceSha256,
                        $"工作流 '{targetRef}' 已被并发修改（当前 SHA-256：{existingDoc.SourceSha256}，预期：{expected}），请刷新后重试。");
                }
            }
        }

        WorkflowSaveResult saveResult = library.Save(
            workflowId,
            yamlContent,
            scope,
            new WorkflowSaveOptions
            {
                RejectCommandVerify = rejectCommandVerify,
                WorktreeRoot = worktreeRoot
            });

        if (!saveResult.Succeeded || saveResult.Document is null)
        {
            throw new InvalidOperationException(FormatDiagnostics(saveResult.Diagnostics));
        }

        _repoManager.Notifier.NotifyChanged($"workflow_saved:{saveResult.Document.CanonicalRef}");

        return new
        {
            saved = true,
            scope,
            canonicalRef = saveResult.Document.CanonicalRef,
            bareId = saveResult.Document.BareId,
            layer = saveResult.Document.Layer,
            filePath = saveResult.Document.FilePath,
            sourceSha256 = saveResult.Document.SourceSha256,
            hasCommandVerify = saveResult.CompiledGraph?.HasCommandVerify ?? false,
            hasCheckPresetVerify = saveResult.CompiledGraph?.HasCheckPresetVerify ?? false,
            diagnostics = saveResult.Diagnostics
        };
    }

    internal object DeleteWorkflowInternal(
        string workflowId,
        string? rawLayer,
        long? taskId,
        string? repoSelector)
    {
        if (string.IsNullOrWhiteSpace(workflowId))
        {
            throw new ArgumentException("缺少必填字符串参数：workflowId");
        }

        if (!WorkflowLibraryStore.TryParseWorkflowRef(
                workflowId,
                out WorkflowSourceLayer? explicitLayer,
                out _,
                out string? parseError))
        {
            throw new ArgumentException(parseError ?? $"无效的工作流 ID：{workflowId}");
        }

        WorkflowSourceLayer targetLayer = ParseSourceLayerOptional(rawLayer)
            ?? explicitLayer
            ?? WorkflowSourceLayer.Global;

        if (targetLayer == WorkflowSourceLayer.Builtin || explicitLayer == WorkflowSourceLayer.Builtin)
        {
            throw new InvalidOperationException("[BUILTIN_READ_ONLY] builtin:* 为只读内置工作流，严禁删除。");
        }

        if (taskId.HasValue && targetLayer == WorkflowSourceLayer.Repo)
        {
            throw new InvalidOperationException("[TASK_REPO_DELETE_FORBIDDEN] 传入 taskId 时严禁删除主仓库工作流定义。");
        }

        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        if (targetLayer == WorkflowSourceLayer.Repo)
        {
            ctx ??= _repoManager.ResolveRequiredContext(repoSelector);
        }

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (!library.Delete(workflowId, targetLayer, out string? error))
        {
            throw new InvalidOperationException(error ?? $"删除工作流 '{workflowId}' 失败。");
        }

        _repoManager.Notifier.NotifyChanged($"workflow_deleted:{workflowId}");
        return new
        {
            deleted = true,
            workflowId,
            layer = targetLayer
        };
    }

    private object HandleListWorkflows(JsonElement args, BoardRepositoryContext? ctx)
    {
        WorkflowSourceLayer? layerFilter = ParseSourceLayerOptional(McpJsonArgReader.GetString(args, "layer"));
        WorkflowKind? kindFilter = ParseWorkflowKindOptional(McpJsonArgReader.GetString(args, "kind"));
        bool includeShadowed = McpJsonArgReader.GetBool(args, "includeShadowed") ?? false;

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        IReadOnlyList<WorkflowLibrarySummary> items = library.List(layerFilter, kindFilter, includeShadowed);

        return new
        {
            repoId = ctx?.RepoId,
            hasRepoLibrary = ctx is not null,
            globalWorkflowsRoot = library.GlobalWorkflowsRoot,
            repoWorkflowsRoot = library.RepoWorkflowsRoot,
            workflows = items
        };
    }

    private object HandleGetWorkflow(JsonElement args, BoardRepositoryContext? ctx)
    {
        string workflowId = McpJsonArgReader.RequireString(args, "workflowId").Trim();
        return GetWorkflowItemInternal(workflowId, ctx);
    }

    internal object GetWorkflowItemInternal(string workflowRef, string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return GetWorkflowItemInternal(workflowRef, ctx);
    }

    internal object GetWorkflowItemInternal(string workflowRef, BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        if (!library.TryGet(workflowRef, out WorkflowSourceDocument? doc, out string? error) || doc is null)
        {
            throw new KeyNotFoundException(error ?? $"未找到工作流 '{workflowRef}'。");
        }

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(doc.YamlContent);
        WorkflowCompileResult compiled = library.LoadAndCompile(doc.CanonicalRef);
        bool hasComments = WorkflowYamlSerializer.HasYamlComments(doc.YamlContent);
        WorkflowGraphPreview? preview = compiled.Graph?.BuildPreview();
        (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) = EvaluateSessionLocalDiagnostics(compiled);

        return new
        {
            canonicalRef = doc.CanonicalRef,
            bareId = doc.BareId,
            layer = doc.Layer,
            isReadOnly = doc.IsReadOnly,
            sourceSha256 = doc.SourceSha256,
            filePath = doc.FilePath,
            yamlContent = doc.YamlContent,
            definition = parsed.Succeeded ? parsed.Definition : null,
            hasComments,
            valid = compiled.Succeeded,
            hasCommandVerify = compiled.Graph?.HasCommandVerify ?? HasCommandVerifyInDefinition(parsed.Definition),
            hasCheckPresetVerify = compiled.Graph?.HasCheckPresetVerify ?? HasCheckPresetVerifyInDefinition(parsed.Definition),
            sessionLocalCompatible,
            sessionLocalDiagnostics,
            diagnostics = compiled.Diagnostics,
            preview
        };
    }

    private object HandleParseWorkflow(JsonElement args, BoardRepositoryContext? ctx)
    {
        string? yamlContent = McpJsonArgReader.GetString(args, "yamlContent");
        string? workflowId = McpJsonArgReader.GetString(args, "workflowId");
        string? rawLayer = McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope");
        return ParseWorkflowInternal(yamlContent, workflowId, rawLayer, ctx);
    }

    internal object ParseWorkflowInternal(
        string? yamlContent,
        string? workflowId,
        string? rawLayer,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return ParseWorkflowInternal(yamlContent, workflowId, rawLayer, ctx);
    }

    internal object ParseWorkflowInternal(
        string? yamlContent,
        string? workflowId,
        string? rawLayer,
        BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        string effectiveYaml = yamlContent ?? string.Empty;
        bool hasComments = WorkflowYamlSerializer.HasYamlComments(effectiveYaml);
        WorkflowParseResult parsed = WorkflowYamlParser.Parse(effectiveYaml);

        WorkflowCompileResult compileResult;
        if (!parsed.Succeeded)
        {
            compileResult = new WorkflowCompileResult(
                false,
                null,
                parsed.Error is not null
                    ? [parsed.Error]
                    : [new WorkflowDiagnostic("YAML_PARSE_ERROR", "工作流 YAML 解析失败。")]);
        }
        else if (!TryResolveValidationTarget(
            workflowId,
            rawLayer,
            fallbackBareId: WorkflowLimits.IsValidBareWorkflowId(parsed.Definition?.Id) ? parsed.Definition!.Id : "inline",
            out string bareId,
            out WorkflowSourceLayer targetLayer,
            out WorkflowDiagnostic? idError))
        {
            compileResult = new WorkflowCompileResult(false, null, [idError!]);
        }
        else
        {
            compileResult = library.ValidateYaml(effectiveYaml, bareId, targetLayer);
        }

        (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) = EvaluateSessionLocalDiagnostics(compileResult);
        return new
        {
            valid = compileResult.Succeeded,
            definition = parsed.Succeeded ? parsed.Definition : null,
            hasComments,
            hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? HasCommandVerifyInDefinition(parsed.Definition),
            hasCheckPresetVerify = compileResult.Graph?.HasCheckPresetVerify ?? HasCheckPresetVerifyInDefinition(parsed.Definition),
            sessionLocalCompatible,
            diagnostics = compileResult.Diagnostics,
            sessionLocalDiagnostics,
            preview = compileResult.Graph?.BuildPreview()
        };
    }

    private object HandleSerializeWorkflow(JsonElement args, BoardRepositoryContext? ctx)
    {
        if (!args.TryGetProperty("definition", out JsonElement definitionElement) || definitionElement.ValueKind != JsonValueKind.Object)
        {
            throw new ArgumentException("缺少必填对象参数：definition");
        }

        string? workflowId = McpJsonArgReader.GetString(args, "workflowId");
        string? rawLayer = McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope");
        return SerializeWorkflowInternal(definitionElement, workflowId, rawLayer, ctx);
    }

    internal object SerializeWorkflowInternal(
        JsonElement definitionElement,
        string? workflowId,
        string? rawLayer,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return SerializeWorkflowInternal(definitionElement, workflowId, rawLayer, ctx);
    }

    internal object SerializeWorkflowInternal(
        JsonElement definitionElement,
        string? workflowId,
        string? rawLayer,
        BoardRepositoryContext? ctx)
    {
        WorkflowDefinition definition = ParseWorkflowDefinitionFromJson(definitionElement);
        string yamlContent = WorkflowYamlSerializer.Serialize(definition);

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        WorkflowCompileResult compileResult = TryResolveValidationTarget(
            workflowId,
            rawLayer,
            fallbackBareId: WorkflowLimits.IsValidBareWorkflowId(definition.Id) ? definition.Id.Trim() : "inline",
            out string bareId,
            out WorkflowSourceLayer targetLayer,
            out WorkflowDiagnostic? idError)
            ? library.ValidateYaml(yamlContent, bareId, targetLayer)
            : new WorkflowCompileResult(false, null, [idError!]);

        (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) = EvaluateSessionLocalDiagnostics(compileResult);
        return new
        {
            valid = compileResult.Succeeded,
            yamlContent,
            hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? HasCommandVerifyInDefinition(definition),
            hasCheckPresetVerify = compileResult.Graph?.HasCheckPresetVerify ?? HasCheckPresetVerifyInDefinition(definition),
            sessionLocalCompatible,
            diagnostics = compileResult.Diagnostics,
            sessionLocalDiagnostics,
            preview = compileResult.Graph?.BuildPreview()
        };
    }

    private object HandleValidateWorkflow(JsonElement args, BoardRepositoryContext? ctx)
    {
        WorkflowCompileResult compileResult = CompileFromArgs(args, ctx);
        (List<WorkflowDiagnostic> sessionLocalDiagnostics, bool sessionLocalCompatible) = EvaluateSessionLocalDiagnostics(compileResult);

        return new
        {
            valid = compileResult.Succeeded,
            hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? false,
            hasCheckPresetVerify = compileResult.Graph?.HasCheckPresetVerify ?? false,
            sessionLocalCompatible,
            diagnostics = compileResult.Diagnostics,
            sessionLocalDiagnostics,
            preview = compileResult.Graph?.BuildPreview()
        };
    }

    internal static (List<WorkflowDiagnostic> Diagnostics, bool Compatible) EvaluateSessionLocalDiagnostics(WorkflowCompileResult compileResult)
    {
        List<WorkflowDiagnostic> sessionLocalDiagnostics = [];
        if (compileResult.Succeeded && compileResult.Graph is not null)
        {
            if (compileResult.Graph.HasCommandVerify)
            {
                sessionLocalDiagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_COMMAND_VERIFY_UNSUPPORTED",
                    "包含 verify(mode: command) 的工作流不支持在 session_local 模式运行。"));
            }

            if (compileResult.Graph.HasParallel)
            {
                sessionLocalDiagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_PARALLEL_DEGRADED",
                    "包含 kind: parallel 步骤的工作流在 session_local 模式下将降级为同会话多 Token 串行分支推进（无法跨会话并发）。",
                    IsWarning: true));
            }

            sessionLocalDiagnostics.AddRange(
                WorkflowGuardEvaluator.ValidateCarrierCompatibility(compileResult.Graph, WorkflowCarrierKind.SessionLocal));
        }

        bool sessionLocalCompatible = compileResult.Succeeded
            && compileResult.Graph is not null
            && !sessionLocalDiagnostics.Any(d => !d.IsWarning);

        return (sessionLocalDiagnostics, sessionLocalCompatible);
    }

    private static bool TryResolveValidationTarget(
        string? workflowId,
        string? rawLayer,
        string fallbackBareId,
        out string bareId,
        out WorkflowSourceLayer targetLayer,
        out WorkflowDiagnostic? errorDiagnostic)
    {
        bareId = fallbackBareId;
        targetLayer = ParseSourceLayerOptional(rawLayer) ?? WorkflowSourceLayer.Global;
        errorDiagnostic = null;

        if (string.IsNullOrWhiteSpace(workflowId))
        {
            return true;
        }

        if (!WorkflowLibraryStore.TryParseWorkflowRef(
                workflowId,
                out WorkflowSourceLayer? explicitLayer,
                out string parsedBareId,
                out string? parseError))
        {
            errorDiagnostic = new WorkflowDiagnostic("INVALID_WORKFLOW_ID", parseError ?? "无效的工作流 ID。");
            return false;
        }

        bareId = parsedBareId;
        if (explicitLayer.HasValue)
        {
            targetLayer = explicitLayer.Value;
        }

        return true;
    }

    private static bool HasCommandVerifyInDefinition(WorkflowDefinition? definition)
    {
        return definition?.Steps.Any(s =>
            s.Kind == WorkflowStepKind.Verify
            && (s.VerifyMode == WorkflowVerifyMode.Command
                || string.Equals(s.Mode?.Trim(), "command", StringComparison.OrdinalIgnoreCase))) ?? false;
    }

    private static bool HasCheckPresetVerifyInDefinition(WorkflowDefinition? definition)
    {
        return definition?.Steps.Any(s =>
            s.Kind == WorkflowStepKind.Verify
            && (s.VerifyMode == WorkflowVerifyMode.CheckPreset
                || string.Equals(s.Mode?.Trim(), "check_preset", StringComparison.OrdinalIgnoreCase)
                || string.Equals(s.Mode?.Trim(), "checkpreset", StringComparison.OrdinalIgnoreCase))) ?? false;
    }

    private object HandlePreviewGraph(JsonElement args, BoardRepositoryContext? ctx)
    {
        WorkflowCompileResult compileResult = CompileFromArgs(args, ctx);
        WorkflowGraphPreview? preview = compileResult.Graph?.BuildPreview();
        return new
        {
            valid = compileResult.Succeeded,
            hasCommandVerify = compileResult.Graph?.HasCommandVerify ?? false,
            hasCheckPresetVerify = compileResult.Graph?.HasCheckPresetVerify ?? false,
            diagnostics = compileResult.Diagnostics,
            mermaid = preview?.Mermaid,
            graph = preview
        };
    }

    private object HandleListSkills(JsonElement args, BoardRepositoryContext? ctx)
    {
        string? rawLayer = McpJsonArgReader.GetString(args, "layer");
        bool includeShadowed = McpJsonArgReader.GetBool(args, "includeShadowed") ?? false;
        string? tag = McpJsonArgReader.GetString(args, "tag");
        return ListSkillsInternal(rawLayer, includeShadowed, tag, ctx);
    }

    internal object ListSkillsInternal(
        string? rawLayer,
        bool includeShadowed,
        string? tag,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return ListSkillsInternal(rawLayer, includeShadowed, tag, ctx);
    }

    internal object ListSkillsInternal(
        string? rawLayer,
        bool includeShadowed,
        string? tag,
        BoardRepositoryContext? ctx)
    {
        WorkflowSkillLayer? layerFilter = ParseSkillLayerOptional(rawLayer);
        WorkflowSkillStore skillStore = _sessionLocalService.CreateSkillStore(ctx?.Config.RepositoryRoot);
        IReadOnlyList<WorkflowSkillSummary> skills = skillStore.List(layerFilter, includeShadowed, tag);
        return new
        {
            repoId = ctx?.RepoId,
            hasRepoLibrary = ctx is not null,
            globalSkillsRoot = skillStore.GlobalSkillsRoot,
            repoSkillsRoot = skillStore.RepoSkillsRoot,
            skills
        };
    }

    internal WorkflowSchemaDescription DescribeSchemaInternal(string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return DescribeSchemaInternal(ctx);
    }

    internal WorkflowSchemaDescription DescribeSchemaInternal(BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        AgentBoard.Core.Configuration.UserModelTiersConfig tiersConfig = ctx?.Config.UserModelTiers
            ?? _repoManager.UserConfigStore.Load().ModelTiers;
        Dictionary<string, WorkflowSchemaModelTier> tiers = new(StringComparer.Ordinal)
        {
            ["lite"] = new WorkflowSchemaModelTier(
                string.IsNullOrWhiteSpace(tiersConfig.Lite.AdapterName) ? null : tiersConfig.Lite.AdapterName,
                string.IsNullOrWhiteSpace(tiersConfig.Lite.Model) ? null : tiersConfig.Lite.Model),
            ["flash"] = new WorkflowSchemaModelTier(
                string.IsNullOrWhiteSpace(tiersConfig.Flash.AdapterName) ? null : tiersConfig.Flash.AdapterName,
                string.IsNullOrWhiteSpace(tiersConfig.Flash.Model) ? null : tiersConfig.Flash.Model),
            ["pro"] = new WorkflowSchemaModelTier(
                string.IsNullOrWhiteSpace(tiersConfig.Pro.AdapterName) ? null : tiersConfig.Pro.AdapterName,
                string.IsNullOrWhiteSpace(tiersConfig.Pro.Model) ? null : tiersConfig.Pro.Model)
        };

        List<string> availableAdapters = _repoManager.AdapterRegistry
            .GetAll()
            .Where(a => a.IsAvailable)
            .Select(a => a.Name)
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .OrderBy(n => n, StringComparer.OrdinalIgnoreCase)
            .ToList();

        List<string> verifyPresets = [];
        List<WorkflowSchemaCheckPreset> checkPresets = [];
        if (ctx is not null)
        {
            verifyPresets = ctx.Config.VerifyPresets.Keys
                .OrderBy(k => k, StringComparer.OrdinalIgnoreCase)
                .ToList();
            if (!verifyPresets.Contains("default", StringComparer.OrdinalIgnoreCase)
                && ctx.Config.VerifyCommands.Count > 0)
            {
                verifyPresets.Insert(0, "default");
            }

            checkPresets = ctx.Config.CheckPresets
                .OrderBy(kv => kv.Key, StringComparer.OrdinalIgnoreCase)
                .Select(kv => new WorkflowSchemaCheckPreset(
                    kv.Key,
                    string.IsNullOrWhiteSpace(kv.Value.Description) ? null : kv.Value.Description.Trim(),
                    kv.Value.TimeoutSeconds))
                .ToList();
        }

        return WorkflowSchemaDescriber.Describe(new WorkflowSchemaContext
        {
            Library = library,
            SkillStore = library.SkillStore,
            RepoId = ctx?.RepoId,
            ModelTiers = tiers,
            AvailableAdapters = availableAdapters,
            VerifyPresets = verifyPresets,
            CheckPresets = checkPresets
        });
    }

    private object HandleSimulateWorkflow(JsonElement args, BoardRepositoryContext? ctx)
    {
        string? workflowId = McpJsonArgReader.GetString(args, "workflowId");
        string? yamlContent = McpJsonArgReader.GetString(args, "yamlContent");
        string? rawLayer = McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope");
        string? rawCarrier = McpJsonArgReader.GetString(args, "carrier");
        Dictionary<string, string>? inputs = McpJsonArgReader.GetStringDictionary(args, "inputs");
        Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? scripted =
            ParseScriptedOutcomesFromJson(args, "scriptedOutcomes");

        return SimulateWorkflowInternal(workflowId, yamlContent, rawLayer, rawCarrier, inputs, scripted, ctx);
    }

    internal WorkflowSimulationResult SimulateWorkflowInternal(
        string? workflowId,
        string? yamlContent,
        string? rawLayer,
        string? rawCarrier,
        IReadOnlyDictionary<string, string>? inputs,
        IReadOnlyDictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? scriptedOutcomes,
        string? repoSelector)
    {
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return SimulateWorkflowInternal(workflowId, yamlContent, rawLayer, rawCarrier, inputs, scriptedOutcomes, ctx);
    }

    internal WorkflowSimulationResult SimulateWorkflowInternal(
        string? workflowId,
        string? yamlContent,
        string? rawLayer,
        string? rawCarrier,
        IReadOnlyDictionary<string, string>? inputs,
        IReadOnlyDictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? scriptedOutcomes,
        BoardRepositoryContext? ctx)
    {
        WorkflowCarrierKind carrier = ParseCarrierKindOptional(rawCarrier)
            ?? (ctx is not null ? WorkflowCarrierKind.TaskBound : WorkflowCarrierKind.SessionLocal);

        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        WorkflowCompileResult compileResult;
        if (!string.IsNullOrWhiteSpace(yamlContent))
        {
            string bareId = "inline";
            WorkflowSourceLayer targetLayer = ParseSourceLayerOptional(rawLayer) ?? WorkflowSourceLayer.Global;
            if (!string.IsNullOrWhiteSpace(workflowId))
            {
                if (!WorkflowLibraryStore.TryParseWorkflowRef(
                        workflowId,
                        out WorkflowSourceLayer? explicitLayer,
                        out string parsedBareId,
                        out string? parseError))
                {
                    return new WorkflowSimulationResult(
                        Succeeded: false,
                        WorkflowId: workflowId,
                        WorkflowName: workflowId,
                        CarrierKind: carrier,
                        FinalStatus: null,
                        OutcomeSummary: null,
                        TotalStepsExecuted: 0,
                        MaxTotalStepsTriggered: false,
                        LoopTriggers: [],
                        Steps: [],
                        ResolvedRouting: [],
                        GovernancePrecheck: [],
                        Diagnostics: [new WorkflowDiagnostic("INVALID_WORKFLOW_ID", parseError ?? "无效的工作流 ID。")]);
                }

                bareId = parsedBareId;
                if (explicitLayer.HasValue)
                {
                    targetLayer = explicitLayer.Value;
                }
            }

            compileResult = library.ValidateYaml(yamlContent, bareId, targetLayer);
        }
        else if (!string.IsNullOrWhiteSpace(workflowId))
        {
            compileResult = library.LoadAndCompile(workflowId.Trim());
        }
        else
        {
            throw new ArgumentException("simulate 需要提供 workflowId 或 yamlContent。");
        }

        if (!compileResult.Succeeded || compileResult.Graph is null)
        {
            return new WorkflowSimulationResult(
                Succeeded: false,
                WorkflowId: workflowId ?? "inline",
                WorkflowName: workflowId ?? "inline",
                CarrierKind: carrier,
                FinalStatus: null,
                OutcomeSummary: null,
                TotalStepsExecuted: 0,
                MaxTotalStepsTriggered: false,
                LoopTriggers: [],
                Steps: [],
                ResolvedRouting: [],
                GovernancePrecheck: [],
                Diagnostics: compileResult.Diagnostics);
        }

        CompiledWorkflowGraph graph = compileResult.Graph;
        Func<CompiledWorkflowStep, string?, string?, WorkflowSimulatedRouting>? routingResolver = ctx is not null
            ? (step, adapter, model) => ctx.WorkflowCoordinator.ResolveSimulatedRouting(step, adapter, model)
            : null;
        IReadOnlyList<WorkflowDiagnostic>? extraPrecheck = ctx is not null && carrier == WorkflowCarrierKind.TaskBound
            ? ctx.WorkflowCoordinator.BuildSimulationGovernancePrecheck(graph, inputs)
            : null;

        return WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = carrier,
            Inputs = inputs,
            ScriptedOutcomes = scriptedOutcomes,
            StepRoutingResolver = routingResolver,
            AdditionalGovernancePrecheck = extraPrecheck,
            SkillResolver = library.SkillStore
        });
    }

    private object HandleAnalytics(JsonElement args, string? repoSelector)
    {
        string? workflowId = McpJsonArgReader.GetString(args, "workflowId");
        string? runId = McpJsonArgReader.GetString(args, "runId");
        int limit = McpJsonArgReader.GetInt(args, "limit") ?? 50;
        string? carrier = McpJsonArgReader.GetString(args, "carrier");
        bool includeRounds = McpJsonArgReader.GetBool(args, "includeRounds") ?? false;
        bool includeLessonLifecycle = McpJsonArgReader.GetBool(args, "includeLessonLifecycle") ?? false;
        return GetAnalyticsInternal(workflowId, limit, carrier, repoSelector, runId, includeRounds, includeLessonLifecycle);
    }

    private object HandleLessonLifecycle(JsonElement args, string? repoSelector)
    {
        bool persist = McpJsonArgReader.GetBool(args, "persist") ?? false;
        int? minDistinctTasks = McpJsonArgReader.GetInt(args, "minDistinctTasks");
        int? minInjections = McpJsonArgReader.GetInt(args, "minInjections");
        int? staleUnusedDays = McpJsonArgReader.GetInt(args, "staleUnusedDays");
        return EvaluateLessonLifecycleInternal(
            repoSelector,
            new RepoLessonLifecycleOptions
            {
                MinDistinctTasksForPromotion = minDistinctTasks ?? 3,
                MinInjectionsForRetirementCheck = minInjections ?? 5,
                StaleUnusedDays = staleUnusedDays ?? 30,
                PersistStatusTransitions = persist
            });
    }

    private object HandleUpdateLessonLifecycle(JsonElement args, string? repoSelector, string targetStatus)
    {
        long lessonId = McpJsonArgReader.RequireLong(args, "lessonId");
        string? promotedRef = McpJsonArgReader.GetString(args, "promotedTargetRef")
            ?? McpJsonArgReader.GetString(args, "promotedRef")
            ?? McpJsonArgReader.GetString(args, "targetRef");
        return UpdateLessonLifecycleInternal(lessonId, targetStatus, promotedRef, repoSelector);
    }

    internal object EvaluateLessonLifecycleInternal(
        string? repoSelector,
        RepoLessonLifecycleOptions? options = null)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        RepoLessonLifecycleReport report = ctx.KnowledgeService.EvaluateLessonLifecycle(options);
        return new
        {
            repoId = ctx.RepoId,
            report
        };
    }

    internal object UpdateLessonLifecycleInternal(
        long lessonId,
        string status,
        string? promotedRef,
        string? repoSelector)
    {
        BoardRepositoryContext ctx = _repoManager.ResolveRequiredContext(repoSelector);
        RepoLessonUsageStats stats = ctx.KnowledgeService.UpdateLessonLifecycle(lessonId, status, promotedRef);
        return new
        {
            repoId = ctx.RepoId,
            updated = true,
            stats
        };
    }

    internal WorkflowAnalyticsResult GetAnalyticsInternal(
        string? workflowId,
        int limit,
        string? carrier,
        string? repoSelector,
        string? runId = null,
        bool includeRounds = false,
        bool includeLessonLifecycle = false)
    {
        string? normalizedRunId = string.IsNullOrWhiteSpace(runId) ? null : runId.Trim();
        if (normalizedRunId is not null)
        {
            return GetSingleRunAnalyticsInternal(normalizedRunId, workflowId, carrier, repoSelector, includeRounds, includeLessonLifecycle);
        }

        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
        return GetAnalyticsInternal(workflowId, limit, carrier, ctx, includeRounds, includeLessonLifecycle);
    }

    internal WorkflowAnalyticsResult GetAnalyticsInternal(
        string? workflowId,
        int limit,
        string? carrier,
        BoardRepositoryContext? ctx,
        bool includeRounds = false,
        bool includeLessonLifecycle = false)
    {
        int clampedLimit = Math.Clamp(limit <= 0 ? 50 : limit, 1, 500);
        string normalizedCarrier = (carrier ?? "all").Trim().ToLowerInvariant();
        bool includeTaskBound = normalizedCarrier is "all" or "task_bound" or "taskbound";
        bool includeSessionLocal = normalizedCarrier is "all" or "session_local" or "sessionlocal";
        if (!includeTaskBound && !includeSessionLocal)
        {
            throw new ArgumentException($"无效的 carrier 参数：{carrier}（允许值：all / task_bound / session_local）。");
        }

        List<WorkflowRunAnalyticsInput> combined = [];
        string? normalizedFilter = string.IsNullOrWhiteSpace(workflowId) ? null : workflowId.Trim();

        if (includeTaskBound && ctx is not null)
        {
            int fetchLimit = normalizedFilter is null ? clampedLimit : Math.Min(1000, clampedLimit * 4);
            IReadOnlyList<WorkflowRunRecord> taskRuns = ctx.WorkflowCoordinator.ListRuns(
                status: null,
                activeOnly: false,
                limit: fetchLimit,
                offset: 0);
            foreach (WorkflowRunRecord run in taskRuns)
            {
                if (normalizedFilter is not null
                    && !WorkflowAnalyticsAggregator.MatchesWorkflowFilter(run.WorkflowId, normalizedFilter))
                {
                    continue;
                }

                IReadOnlyList<WorkflowStepExecutionRecord> executions = ctx.WorkflowRunRepository.GetStepExecutions(run.RunId);
                combined.Add(new WorkflowRunAnalyticsInput(run, executions));
            }
        }

        if (includeSessionLocal)
        {
            combined.AddRange(_sessionLocalService.CollectAnalyticsInputs(normalizedFilter, clampedLimit));
        }

        List<WorkflowRunAnalyticsInput> ordered = combined
            .OrderByDescending(i => i.Run.CreatedAtUtc)
            .Take(clampedLimit)
            .ToList();

        WorkflowAnalyticsResult aggregated = WorkflowAnalyticsAggregator.Aggregate(
            ordered,
            workflowIdFilter: normalizedFilter,
            runIdFilter: null,
            includeRounds: includeRounds);

        if (includeLessonLifecycle && ctx is not null)
        {
            RepoLessonLifecycleReport lifecycle = ctx.KnowledgeService.EvaluateLessonLifecycle(
                new RepoLessonLifecycleOptions { PersistStatusTransitions = false });
            return aggregated with { LessonLifecycle = lifecycle };
        }

        return aggregated;
    }

    private WorkflowAnalyticsResult GetSingleRunAnalyticsInternal(
        string normalizedRunId,
        string? workflowId,
        string? carrier,
        string? repoSelector,
        bool includeRounds,
        bool includeLessonLifecycle)
    {
        string normalizedCarrier = (carrier ?? "all").Trim().ToLowerInvariant();
        bool includeTaskBound = normalizedCarrier is "all" or "task_bound" or "taskbound";
        bool includeSessionLocal = normalizedCarrier is "all" or "session_local" or "sessionlocal";
        if (!includeTaskBound && !includeSessionLocal)
        {
            throw new ArgumentException($"无效的 carrier 参数：{carrier}（允许值：all / task_bound / session_local）。");
        }

        string? normalizedFilter = string.IsNullOrWhiteSpace(workflowId) ? null : workflowId.Trim();
        List<WorkflowRunAnalyticsInput> inputs = [];
        BoardRepositoryContext? resolvedRepoCtx = null;

        if (normalizedRunId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
        {
            if (includeSessionLocal)
            {
                SessionLocalWorkflowRunSnapshot snapshot = _sessionLocalService.GetRunSnapshotRequired(normalizedRunId);
                inputs.Add(new WorkflowRunAnalyticsInput(snapshot.Run, snapshot.Executions));
            }
        }
        else if (normalizedRunId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
        {
            if (includeTaskBound)
            {
                resolvedRepoCtx = ResolveTaskBoundContext(normalizedRunId, repoSelector);
                WorkflowRunRecord run = resolvedRepoCtx.WorkflowRunRepository.GetRun(normalizedRunId)
                    ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{normalizedRunId}'。");
                IReadOnlyList<WorkflowStepExecutionRecord> executions = resolvedRepoCtx.WorkflowRunRepository.GetStepExecutions(normalizedRunId);
                inputs.Add(new WorkflowRunAnalyticsInput(run, executions));
            }
        }
        else
        {
            throw new ArgumentException($"无效的工作流运行 ID '{normalizedRunId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
        }

        WorkflowAnalyticsResult aggregated = WorkflowAnalyticsAggregator.Aggregate(
            inputs,
            workflowIdFilter: normalizedFilter,
            runIdFilter: normalizedRunId,
            includeRounds: includeRounds);

        if (includeLessonLifecycle)
        {
            resolvedRepoCtx ??= ResolveOptionalOrThrowIfExplicitMissing(repoSelector);
            if (resolvedRepoCtx is not null)
            {
                RepoLessonLifecycleReport lifecycle = resolvedRepoCtx.KnowledgeService.EvaluateLessonLifecycle(
                    new RepoLessonLifecycleOptions { PersistStatusTransitions = false });
                return aggregated with { LessonLifecycle = lifecycle };
            }
        }

        return aggregated;
    }

    internal static Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? ParseScriptedOutcomesFromJson(
        JsonElement container,
        string propertyName)
    {
        if (container.ValueKind != JsonValueKind.Object || !container.TryGetProperty(propertyName, out JsonElement prop))
        {
            return null;
        }

        return ParseScriptedOutcomesElement(prop);
    }

    internal static Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>? ParseScriptedOutcomesElement(JsonElement prop)
    {
        if (prop.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>> map = new(StringComparer.Ordinal);
        foreach (JsonProperty entry in prop.EnumerateObject())
        {
            List<WorkflowScriptedOutcome> outcomes = [];
            if (entry.Value.ValueKind == JsonValueKind.Array)
            {
                foreach (JsonElement elem in entry.Value.EnumerateArray())
                {
                    WorkflowScriptedOutcome? parsed = ParseSingleScriptedOutcome(elem);
                    if (parsed is not null)
                    {
                        outcomes.Add(parsed);
                    }
                }
            }
            else
            {
                WorkflowScriptedOutcome? parsed = ParseSingleScriptedOutcome(entry.Value);
                if (parsed is not null)
                {
                    outcomes.Add(parsed);
                }
            }

            if (outcomes.Count > 0)
            {
                map[entry.Name] = outcomes;
            }
        }

        return map;
    }

    private static WorkflowScriptedOutcome? ParseSingleScriptedOutcome(JsonElement elem)
    {
        if (elem.ValueKind == JsonValueKind.String)
        {
            string val = elem.GetString()?.Trim() ?? string.Empty;
            if (string.IsNullOrEmpty(val))
            {
                return null;
            }

            string lower = val.ToLowerInvariant();
            bool? succeeded = lower switch
            {
                "pass" or "passed" or "ok" or "approve" or "approved" or "true" => true,
                "fail" or "failed" or "error" or "reject" or "rejected" or "false" => false,
                _ => null
            };
            bool? approved = lower switch
            {
                "approve" or "approved" => true,
                "reject" or "rejected" => false,
                _ => null
            };
            return new WorkflowScriptedOutcome
            {
                Succeeded = succeeded,
                Approved = approved,
                Verdict = val
            };
        }

        if (elem.ValueKind == JsonValueKind.True || elem.ValueKind == JsonValueKind.False)
        {
            bool b = elem.GetBoolean();
            return new WorkflowScriptedOutcome { Succeeded = b, Approved = b, Verdict = b ? "pass" : "fail" };
        }

        if (elem.ValueKind == JsonValueKind.Object)
        {
            return new WorkflowScriptedOutcome
            {
                Succeeded = McpJsonArgReader.GetBool(elem, "succeeded"),
                Approved = McpJsonArgReader.GetBool(elem, "approved"),
                BranchName = McpJsonArgReader.GetString(elem, "branchName") ?? McpJsonArgReader.GetString(elem, "branch"),
                Verdict = McpJsonArgReader.GetString(elem, "verdict"),
                Summary = McpJsonArgReader.GetString(elem, "summary"),
                Error = McpJsonArgReader.GetString(elem, "error")
            };
        }

        return null;
    }

    private static WorkflowSkillLayer? ParseSkillLayerOptional(string? rawLayer)
    {
        if (string.IsNullOrWhiteSpace(rawLayer))
        {
            return null;
        }

        return rawLayer.Trim().ToLowerInvariant() switch
        {
            "repo" => WorkflowSkillLayer.Repo,
            "global" => WorkflowSkillLayer.Global,
            "user" => WorkflowSkillLayer.User,
            "builtin" => WorkflowSkillLayer.Builtin,
            _ => throw new ArgumentException($"无效的 Skill 层级：{rawLayer}（支持 repo / global / user / builtin）。")
        };
    }

    private static WorkflowCarrierKind? ParseCarrierKindOptional(string? rawCarrier)
    {
        if (string.IsNullOrWhiteSpace(rawCarrier))
        {
            return null;
        }

        return rawCarrier.Trim().ToLowerInvariant() switch
        {
            "session_local" or "sessionlocal" => WorkflowCarrierKind.SessionLocal,
            "task_bound" or "taskbound" => WorkflowCarrierKind.TaskBound,
            _ => throw new ArgumentException($"无效的 carrier 参数：{rawCarrier}（支持 session_local / task_bound）。")
        };
    }

    private object HandleExportTrace(JsonElement args, string? repoSelector)
    {
        long? taskId = McpJsonArgReader.GetLong(args, "taskId");
        string? runId = McpJsonArgReader.GetString(args, "runId");
        int? budgetBytes = McpJsonArgReader.GetInt(args, "budgetBytes");
        return ExportTraceInternal(taskId, runId, budgetBytes, repoSelector);
    }

    internal WorkflowTraceResult ExportTraceInternal(
        long? taskId,
        string? runId,
        int? budgetBytes,
        string? repoSelector)
    {
        string? normalizedRunId = string.IsNullOrWhiteSpace(runId) ? null : runId.Trim();
        if (!taskId.HasValue && normalizedRunId is null)
        {
            throw new ArgumentException("export_trace 需要提供 taskId 或 runId。");
        }

        int resolvedBudget = budgetBytes ?? WorkflowTraceExporter.DefaultBudgetBytes;

        if (normalizedRunId is not null)
        {
            if (normalizedRunId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
            {
                if (taskId.HasValue)
                {
                    throw new ArgumentException($"session_local 运行 '{normalizedRunId}' 不绑定工单，不能同时指定 taskId=#{taskId.Value}。");
                }

                SessionLocalWorkflowRunSnapshot snapshot = _sessionLocalService.GetRunSnapshotRequired(normalizedRunId);
                return WorkflowTraceExporter.Export(new WorkflowTraceExportInput
                {
                    RepoId = snapshot.Run.RepoId,
                    WorkflowRun = snapshot.Run,
                    StepExecutions = snapshot.Executions,
                    BudgetBytes = resolvedBudget
                });
            }

            if (normalizedRunId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
            {
                BoardRepositoryContext runCtx = ResolveTaskBoundContext(normalizedRunId, repoSelector);
                WorkflowTaskRunSnapshot snapshot = runCtx.WorkflowCoordinator.GetRunSnapshot(normalizedRunId)
                    ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{normalizedRunId}'。");

                if (taskId.HasValue && snapshot.Run.TaskId != taskId.Value)
                {
                    throw new ArgumentException($"工作流运行 '{normalizedRunId}' 属于工单 #{snapshot.Run.TaskId}，与指定的 taskId=#{taskId.Value} 不一致。");
                }

                long? resolvedTaskId = taskId ?? snapshot.Run.TaskId;
                TaskDetailSnapshot? detail = resolvedTaskId.HasValue ? runCtx.BoardService.GetTaskDetail(resolvedTaskId.Value) : null;
                TaskGovernanceDetail? gov = resolvedTaskId.HasValue && detail is not null
                    ? runCtx.GovernanceService.GetGovernanceDetail(resolvedTaskId.Value)
                    : null;
                IReadOnlyList<TestRunSpan> testSpans = resolvedTaskId.HasValue
                    ? runCtx.TimelineRepository.GetAllTestRunSpans().Where(s => s.TaskId == resolvedTaskId.Value).ToList()
                    : [];

                return WorkflowTraceExporter.Export(new WorkflowTraceExportInput
                {
                    RepoId = runCtx.RepoId,
                    TaskDetail = detail,
                    Governance = gov,
                    TestRunSpans = testSpans,
                    WorkflowRun = snapshot.Run,
                    StepExecutions = snapshot.Executions,
                    BudgetBytes = resolvedBudget
                });
            }

            throw new ArgumentException($"无效的工作流运行 ID '{normalizedRunId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
        }

        BoardRepositoryContext taskCtx = _repoManager.ResolveRequiredContext(repoSelector);
        TaskDetailSnapshot taskDetail = taskCtx.BoardService.GetTaskDetail(taskId!.Value)
            ?? throw new KeyNotFoundException($"找不到工单 #{taskId.Value}。");
        TaskGovernanceDetail taskGov = taskCtx.GovernanceService.GetGovernanceDetail(taskId.Value);
        IReadOnlyList<TestRunSpan> taskTestSpans = taskCtx.TimelineRepository
            .GetAllTestRunSpans()
            .Where(s => s.TaskId == taskId.Value)
            .ToList();

        WorkflowRunRecord? linkedRun = !string.IsNullOrWhiteSpace(taskDetail.Task.WorkflowRunId)
            ? taskCtx.WorkflowRunRepository.GetRun(taskDetail.Task.WorkflowRunId)
            : taskCtx.WorkflowRunRepository.GetLatestRunByTaskId(taskId.Value);
        IReadOnlyList<WorkflowStepExecutionRecord> stepExecutions = linkedRun is not null
            ? taskCtx.WorkflowRunRepository.GetStepExecutions(linkedRun.RunId)
            : [];

        return WorkflowTraceExporter.Export(new WorkflowTraceExportInput
        {
            RepoId = taskCtx.RepoId,
            TaskDetail = taskDetail,
            Governance = taskGov,
            TestRunSpans = taskTestSpans,
            WorkflowRun = linkedRun,
            StepExecutions = stepExecutions,
            BudgetBytes = resolvedBudget
        });
    }

    private Task<object> HandleSaveWorkflowAsync(
        JsonElement args,
        string? repoSelector,
        BoardRepositoryContext? ctx,
        bool rejectCommandVerify,
        CancellationToken cancellationToken)
    {
        string workflowId = McpJsonArgReader.RequireString(args, "workflowId").Trim();
        string yamlContent = McpJsonArgReader.RequireString(args, "yamlContent");
        string? rawScope = McpJsonArgReader.GetString(args, "scope") ?? McpJsonArgReader.GetString(args, "layer");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId");
        string? expectedSourceSha256 = McpJsonArgReader.GetString(args, "expectedSourceSha256");

        return SaveWorkflowInternalAsync(
            workflowId,
            yamlContent,
            rawScope,
            taskId,
            repoSelector ?? ctx?.RepoId,
            rejectCommandVerify,
            cancellationToken,
            expectedSourceSha256);
    }

    private object HandleDeleteWorkflow(JsonElement args, string? repoSelector, BoardRepositoryContext? ctx)
    {
        string workflowId = McpJsonArgReader.RequireString(args, "workflowId").Trim();
        string? rawLayer = McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope");
        long? taskId = McpJsonArgReader.GetLong(args, "taskId");

        return DeleteWorkflowInternal(workflowId, rawLayer, taskId, repoSelector ?? ctx?.RepoId);
    }

    private object HandleStartSessionLocalRun(JsonElement args, string? repoSelector)
    {
        if (McpJsonArgReader.GetLong(args, "taskId").HasValue)
        {
            throw new InvalidOperationException(
                "[SESSION_LOCAL_ONLY] `agentboard wf start` 仅支持轻量 session_local 运行（禁止绑定 taskId）；如需启动工单工作流，请使用 `agentboard task create`。");
        }

        string? carrierRaw = McpJsonArgReader.GetString(args, "carrier") ?? McpJsonArgReader.GetString(args, "carrierKind");
        if (!string.IsNullOrWhiteSpace(carrierRaw)
            && !string.Equals(carrierRaw.Trim(), "session_local", StringComparison.OrdinalIgnoreCase)
            && !string.Equals(carrierRaw.Trim(), "SessionLocal", StringComparison.OrdinalIgnoreCase))
        {
            throw new InvalidOperationException(
                $"[SESSION_LOCAL_ONLY] `agentboard wf start` 仅支持 session_local 载体，不支持 '{carrierRaw}'。");
        }

        string workflowId = McpJsonArgReader.RequireString(args, "workflowId").Trim();
        BoardRepositoryContext? ctx = ResolveOptionalOrThrowIfExplicitMissing(repoSelector);

        SessionLocalWorkflowOperationResult started = _sessionLocalService.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = workflowId,
            RepoId = ctx?.RepoId,
            RepoRoot = ctx?.Config.RepositoryRoot,
            Inputs = ReadStringDictionary(args, "inputs"),
            SessionId = McpJsonArgReader.GetString(args, "sessionId"),
            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
            Model = McpJsonArgReader.GetString(args, "model")
        });

        if (!started.Succeeded)
        {
            throw new InvalidOperationException(FormatDiagnostics(started.Diagnostics));
        }

        return BuildSanitizedOperationPayload(started);
    }

    private object HandleAdvanceSessionLocalRun(string runId, JsonElement args)
    {
        string stepToken = McpJsonArgReader.GetString(args, "stepToken") ?? string.Empty;
        SessionLocalWorkflowOperationResult advanced = _sessionLocalService.AdvanceFromAgent(
            runId,
            new SessionLocalWorkflowAdvanceRequest
            {
                StepToken = stepToken,
                ExpectedStepId = McpJsonArgReader.GetString(args, "stepId"),
                Succeeded = McpJsonArgReader.GetBool(args, "succeeded") ?? true,
                BranchName = McpJsonArgReader.GetString(args, "branchName"),
                Verdict = McpJsonArgReader.GetString(args, "verdict"),
                Summary = McpJsonArgReader.GetString(args, "summary"),
                Output = McpJsonArgReader.GetString(args, "output"),
                ArtifactPath = McpJsonArgReader.GetString(args, "artifactPath"),
                Artifacts = ReadStringDictionary(args, "artifacts"),
                Fields = ReadStringDictionary(args, "fields"),
                SessionId = McpJsonArgReader.GetString(args, "sessionId"),
                AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
                Model = McpJsonArgReader.GetString(args, "model"),
                Error = McpJsonArgReader.GetString(args, "error")
            });

        if (!advanced.Succeeded)
        {
            throw new InvalidOperationException(FormatDiagnostics(advanced.Diagnostics));
        }

        return BuildSanitizedOperationPayload(advanced);
    }

    private async Task<object> RouteTaskBoundAsync(
        string action,
        string runId,
        JsonElement args,
        string? repoSelector,
        CancellationToken cancellationToken)
    {
        BoardRepositoryContext ctx = ResolveTaskBoundContext(runId, repoSelector);
        switch (action)
        {
            case "status":
            {
                WorkflowTaskRunSnapshot snapshot = ctx.WorkflowCoordinator.GetRunSnapshot(runId)
                    ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
                return BuildSanitizedTaskBoundRunSnapshotPayload(snapshot, ctx.RepoId);
            }

            case "current_prompt":
            {
                WorkflowTaskRunSnapshot snapshot = ctx.WorkflowCoordinator.GetRunSnapshot(runId)
                    ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
                return BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, ctx.RepoId);
            }

            case "advance":
            {
                string stepToken = McpJsonArgReader.GetString(args, "stepToken") ?? string.Empty;
                WorkflowTaskOperationResult advanced = await ctx.WorkflowCoordinator
                    .AdvanceFromAgentAsync(
                        runId,
                        new WorkflowAdvanceRequest
                        {
                            StepToken = stepToken,
                            ExpectedStepId = McpJsonArgReader.GetString(args, "stepId"),
                            Succeeded = McpJsonArgReader.GetBool(args, "succeeded") ?? true,
                            BranchName = McpJsonArgReader.GetString(args, "branchName"),
                            Verdict = McpJsonArgReader.GetString(args, "verdict"),
                            Summary = McpJsonArgReader.GetString(args, "summary"),
                            Output = McpJsonArgReader.GetString(args, "output"),
                            ArtifactPath = McpJsonArgReader.GetString(args, "artifactPath"),
                            Artifacts = ReadStringDictionary(args, "artifacts"),
                            Fields = ReadStringDictionary(args, "fields"),
                            SessionId = McpJsonArgReader.GetString(args, "sessionId"),
                            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
                            Model = McpJsonArgReader.GetString(args, "model"),
                            Error = McpJsonArgReader.GetString(args, "error"),
                            ReworkCauseKind = ParseReworkCauseKindOptional(McpJsonArgReader.GetString(args, "reworkCauseKind")),
                            ReworkCauseNote = McpJsonArgReader.GetString(args, "reworkCauseNote")
                        },
                        cancellationToken)
                    .ConfigureAwait(false);

                if (!advanced.Succeeded)
                {
                    throw new InvalidOperationException(FormatDiagnostics(advanced.Diagnostics));
                }

                return BuildSanitizedTaskBoundOperationPayload(advanced, ctx.RepoId);
            }

            default:
                throw new ArgumentException($"不支持的 task_bound 工作流运行操作：{action}");
        }
    }

    internal BoardRepositoryContext ResolveTaskBoundContext(string runId, string? repoSelector)
    {
        if (!string.IsNullOrWhiteSpace(repoSelector))
        {
            BoardRepositoryContext explicitCtx = _repoManager.TryGetContext(repoSelector)
                ?? throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
            if (explicitCtx.WorkflowRunRepository.GetRun(runId) is null)
            {
                throw new KeyNotFoundException($"在指定仓库 '{explicitCtx.RepoId}' 中找不到 task_bound 工作流运行 '{runId}'。");
            }

            return explicitCtx;
        }

        BoardRepositoryContext? ownerCtx = _repoManager.FindContextOwningWorkflowRun(runId);
        if (ownerCtx is null)
        {
            throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'（已跨全部仓库反查）。");
        }

        return ownerCtx;
    }

    private WorkflowCompileResult CompileFromArgs(JsonElement args, BoardRepositoryContext? ctx)
    {
        WorkflowLibraryStore library = _sessionLocalService.CreateLibraryStore(ctx?.Config.RepositoryRoot);
        string? yamlContent = McpJsonArgReader.GetString(args, "yamlContent");
        string? workflowId = McpJsonArgReader.GetString(args, "workflowId")?.Trim();

        if (!string.IsNullOrWhiteSpace(yamlContent))
        {
            string bareId = "inline";
            WorkflowSourceLayer targetLayer = ParseSourceLayerOptional(
                McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope"))
                ?? WorkflowSourceLayer.Global;

            if (!string.IsNullOrWhiteSpace(workflowId))
            {
                if (!WorkflowLibraryStore.TryParseWorkflowRef(workflowId, out WorkflowSourceLayer? explicitLayer, out string parsedBareId, out string? parseError))
                {
                    return new WorkflowCompileResult(false, null, [new WorkflowDiagnostic("INVALID_WORKFLOW_ID", parseError ?? "无效的工作流 ID。")]);
                }

                bareId = parsedBareId;
                if (explicitLayer.HasValue)
                {
                    targetLayer = explicitLayer.Value;
                }
            }

            return library.ValidateYaml(yamlContent, bareId, targetLayer);
        }

        if (!string.IsNullOrWhiteSpace(workflowId))
        {
            return library.LoadAndCompile(workflowId);
        }

        throw new ArgumentException("需要提供 yamlContent 或 workflowId。");
    }

    private BoardRepositoryContext? ResolveOptionalOrThrowIfExplicitMissing(string? repoSelector)
    {
        if (!string.IsNullOrWhiteSpace(repoSelector))
        {
            return _repoManager.TryGetContext(repoSelector)
                ?? throw new NoActiveRepositoryException($"找不到指定仓库 '{repoSelector}'（或该仓库目录不可用）。");
        }

        return _repoManager.TryGetContext(null);
    }

    public static bool ShouldSuppressStepToken(WorkflowRunRecord run, CompiledWorkflowStep? currentStep = null)
    {
        if (run.IsTerminal
            || run.Status is WorkflowRunStatus.WaitingApproval or WorkflowRunStatus.WaitingVerify or WorkflowRunStatus.WaitingMerge)
        {
            return true;
        }

        CompiledWorkflowStep? resolvedStep = currentStep;
        if (resolvedStep is null && !string.IsNullOrWhiteSpace(run.CurrentStepId) && !string.IsNullOrWhiteSpace(run.CompiledGraphJson))
        {
            try
            {
                CompiledWorkflowGraph graph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
                resolvedStep = graph.FindStep(run.CurrentStepId);
            }
            catch
            {
                // Ignore deserialization error for summary sanitization; treat non-AI conservatively only when known.
            }
        }

        if (resolvedStep is not null
            && resolvedStep.Kind is WorkflowStepKind.Approval or WorkflowStepKind.Verify or WorkflowStepKind.Deliver or WorkflowStepKind.Publish or WorkflowStepKind.Parallel)
        {
            return true;
        }

        return false;
    }

    internal static object BuildSanitizedRunSummary(WorkflowRunRecord run) => BuildSanitizedRunSummary(run, currentStep: null);

    internal static object BuildSanitizedRunSummary(WorkflowRunRecord run, CompiledWorkflowStep? currentStep)
    {
        bool waitingApproval = run.Status == WorkflowRunStatus.WaitingApproval;
        bool suppressToken = ShouldSuppressStepToken(run, currentStep);
        return new
        {
            runId = run.RunId,
            carrierKind = run.CarrierKind,
            taskId = run.TaskId,
            repoId = run.RepoId,
            workflowId = run.WorkflowId,
            workflowName = run.WorkflowName,
            workflowSourceSha256 = run.WorkflowSourceSha256,
            status = run.Status,
            isTerminal = run.IsTerminal,
            waitingApproval,
            currentStepId = run.CurrentStepId,
            currentExecutionId = run.CurrentExecutionId,
            activeSubflowDomainId = run.ActiveSubflowDomainId,
            currentStepToken = suppressToken ? null : run.CurrentStepToken,
            totalStepsExecuted = run.TotalStepsExecuted,
            stepGlobalAttempts = run.StepGlobalAttempts,
            loopDomainIterations = run.LoopDomainIterations,
            storageDirPath = run.StorageDirPath,
            outcomeSummary = run.OutcomeSummary,
            lastError = run.LastError,
            createdAtUtc = run.CreatedAtUtc,
            updatedAtUtc = run.UpdatedAtUtc,
            completedAtUtc = run.CompletedAtUtc
        };
    }

    public static object BuildSanitizedExecutionSummary(WorkflowStepExecutionRecord exec)
    {
        return new
        {
            executionId = exec.ExecutionId,
            sequence = exec.Sequence,
            stepId = exec.StepId,
            stepKind = exec.StepKind,
            subflowInstanceId = exec.SubflowInstanceId,
            subflowDomainId = exec.SubflowDomainId,
            globalAttempt = exec.GlobalAttempt,
            loopIteration = exec.LoopIteration,
            status = exec.Status,
            adapterName = exec.AdapterName,
            model = exec.Model,
            verdict = exec.Verdict,
            nextStepId = exec.NextStepId,
            transitionEdgeKind = exec.TransitionEdgeKind,
            summary = exec.Output?.Summary,
            artifactPath = exec.Output?.ArtifactPath,
            advanceRejectionCount = exec.AdvanceRejectionCount,
            reworkCauseKind = exec.ReworkCauseKind,
            reworkCauseConfidence = exec.ReworkCauseConfidence,
            reworkCauseNote = exec.ReworkCauseNote,
            error = exec.Error,
            inputTokens = exec.InputTokens,
            outputTokens = exec.OutputTokens,
            cachedTokens = exec.CachedTokens,
            estimatedCostUsd = exec.EstimatedCostUsd,
            startedAtUtc = exec.StartedAtUtc,
            endedAtUtc = exec.EndedAtUtc
        };
    }

    internal static object BuildSanitizedCurrentPromptPayload(SessionLocalWorkflowRunSnapshot snapshot)
    {
        WorkflowRunRecord run = snapshot.Run;
        bool waitingApproval = run.Status == WorkflowRunStatus.WaitingApproval;
        CompiledWorkflowStep? currentStep = !run.IsTerminal && !string.IsNullOrWhiteSpace(run.CurrentStepId)
            ? snapshot.Graph.FindStep(run.CurrentStepId)
            : null;
        bool suppressToken = ShouldSuppressStepToken(run, currentStep);
        ComposedWorkflowStepPrompt? prompt = snapshot.CurrentPrompt;

        return new
        {
            runId = run.RunId,
            workflowId = run.WorkflowId,
            workflowName = run.WorkflowName,
            status = run.Status,
            isTerminal = run.IsTerminal,
            waitingApproval,
            storageDirPath = run.StorageDirPath,
            stepId = currentStep?.Id,
            stepTitle = prompt?.StepTitle,
            stepKind = currentStep?.Kind,
            globalAttempt = prompt?.GlobalAttempt,
            loopIteration = prompt?.LoopIteration,
            stepToken = suppressToken ? null : run.CurrentStepToken,
            effectiveSessionMode = prompt?.EffectiveSessionMode,
            appliedSessionLocalFallback = prompt?.AppliedSessionLocalFallback,
            prompt = prompt?.RenderedPrompt,
            fullPrompt = waitingApproval
                ? "当前步骤正在等待人工审批（Approval），AI 不可直接推进；请等待用户在看板或 HTTP 审批接口完成审批。"
                : suppressToken && currentStep?.Kind != WorkflowStepKind.Parallel
                    ? $"当前步骤（{currentStep?.Kind}）由服务端托管执行，AI 不可直接推进。"
                    : prompt?.FullPrompt,
            outputs = prompt?.RenderedOutputs,
            artifactPaths = prompt?.RenderedArtifactPaths,
            branches = currentStep?.Kind == WorkflowStepKind.Decision
                ? currentStep.Branches.Select(b => new
                {
                    name = b.Name,
                    target = b.Target,
                    role = b.Role,
                    countsTowardLoop = b.EffectiveCountsTowardLoop,
                    description = b.Description
                }).ToList()
                : null,
            outcomeSummary = run.OutcomeSummary,
            lastError = run.LastError
        };
    }

    internal static object BuildSanitizedRunSnapshotPayload(SessionLocalWorkflowRunSnapshot snapshot)
    {
        return new
        {
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedCurrentPromptPayload(snapshot),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList()
        };
    }

    internal static object BuildHttpRunDetailPayload(
        SessionLocalWorkflowRunSnapshot snapshot,
        SessionLocalPendingApproval? pendingApproval,
        string auditSource = "user:http_api")
    {
        return new
        {
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedCurrentPromptPayload(snapshot),
            pendingApproval = pendingApproval is null ? null : BuildPendingApprovalPayload(pendingApproval, auditSource),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList()
        };
    }

    internal static object BuildSanitizedTaskBoundCurrentPromptPayload(WorkflowTaskRunSnapshot snapshot, string? repoId = null)
    {
        WorkflowRunRecord run = snapshot.Run;
        bool waitingApproval = run.Status == WorkflowRunStatus.WaitingApproval;
        CompiledWorkflowStep? currentStep = !run.IsTerminal && !string.IsNullOrWhiteSpace(run.CurrentStepId)
            ? snapshot.Graph.FindStep(run.CurrentStepId)
            : null;
        bool suppressToken = ShouldSuppressStepToken(run, currentStep);
        ComposedWorkflowStepPrompt? prompt = snapshot.CurrentPrompt;

        return new
        {
            runId = run.RunId,
            taskId = run.TaskId,
            repoId = repoId ?? run.RepoId,
            workflowId = run.WorkflowId,
            workflowName = run.WorkflowName,
            status = run.Status,
            isTerminal = run.IsTerminal,
            waitingApproval,
            storageDirPath = run.StorageDirPath,
            stepId = currentStep?.Id,
            stepTitle = prompt?.StepTitle,
            stepKind = currentStep?.Kind,
            globalAttempt = prompt?.GlobalAttempt,
            loopIteration = prompt?.LoopIteration,
            stepToken = suppressToken ? null : run.CurrentStepToken,
            effectiveSessionMode = prompt?.EffectiveSessionMode,
            prompt = prompt?.RenderedPrompt,
            fullPrompt = waitingApproval
                ? "当前步骤正在等待人工审批（Approval），AI 不可直接推进；请等待用户在看板或 HTTP 审批接口完成审批。"
                : suppressToken
                    ? $"当前步骤（{currentStep?.Kind}）由服务端托管执行，AI 不可直接推进。"
                    : prompt?.FullPrompt,
            outputs = prompt?.RenderedOutputs,
            artifactPaths = prompt?.RenderedArtifactPaths,
            branches = currentStep?.Kind == WorkflowStepKind.Decision
                ? currentStep.Branches.Select(b => new
                {
                    name = b.Name,
                    target = b.Target,
                    role = b.Role,
                    countsTowardLoop = b.EffectiveCountsTowardLoop,
                    description = b.Description
                }).ToList()
                : null,
            outcomeSummary = run.OutcomeSummary,
            lastError = run.LastError
        };
    }

    internal static object BuildSanitizedTaskBoundRunSnapshotPayload(WorkflowTaskRunSnapshot snapshot, string? repoId = null)
    {
        return new
        {
            repoId = repoId ?? snapshot.Run.RepoId,
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, repoId),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList()
        };
    }

    internal static object BuildHttpTaskBoundRunDetailPayload(
        WorkflowTaskRunSnapshot snapshot,
        WorkflowPendingApprovalSnapshot? pendingApproval,
        string? repoId = null,
        string auditSource = "user:http_api")
    {
        return new
        {
            repoId = repoId ?? snapshot.Run.RepoId,
            run = BuildSanitizedRunSummary(snapshot.Run),
            maxTotalSteps = snapshot.Graph.MaxTotalSteps,
            currentPrompt = snapshot.Run.IsTerminal ? null : BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, repoId),
            pendingApproval = pendingApproval is null ? null : BuildPendingApprovalPayload(pendingApproval, repoId ?? snapshot.Run.RepoId, auditSource),
            executions = snapshot.Executions.Select(BuildSanitizedExecutionSummary).ToList()
        };
    }

    internal static object BuildSanitizedTaskBoundOperationPayload(WorkflowTaskOperationResult result, string? repoId = null)
    {
        if (result.Run is null || result.Graph is null)
        {
            return new
            {
                succeeded = result.Succeeded,
                bouncedToQueuedForInPlace = result.BouncedToQueuedForInPlace,
                diagnostics = result.Diagnostics
            };
        }

        WorkflowTaskRunSnapshot snapshot = new(
            result.Run,
            result.Graph,
            result.Executions,
            result.CurrentPrompt);

        return new
        {
            succeeded = result.Succeeded,
            repoId = repoId ?? result.Run.RepoId,
            bouncedToQueuedForInPlace = result.BouncedToQueuedForInPlace,
            run = BuildSanitizedRunSummary(result.Run),
            maxTotalSteps = result.Graph.MaxTotalSteps,
            currentPrompt = result.Run.IsTerminal ? null : BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, repoId),
            executions = result.Executions.Select(BuildSanitizedExecutionSummary).ToList(),
            diagnostics = result.Diagnostics
        };
    }

    internal static object BuildPendingApprovalPayload(SessionLocalPendingApproval pending, string auditSource)
    {
        return new
        {
            runId = pending.RunId,
            carrierKind = WorkflowCarrierKind.SessionLocal,
            waitingApproval = true,
            workflowId = pending.WorkflowId,
            workflowName = pending.WorkflowName,
            stepId = pending.StepId,
            stepTitle = pending.StepTitle,
            prompt = pending.Prompt,
            artifactPaths = pending.ArtifactPaths,
            storageDirPath = pending.StorageDirPath,
            requireNoteOnReject = pending.RequireNoteOnReject,
            approvalNonce = pending.ApprovalNonce,
            auditSource,
            createdAtUtc = pending.CreatedAtUtc,
            updatedAtUtc = pending.UpdatedAtUtc
        };
    }

    internal static object BuildPendingApprovalPayload(WorkflowPendingApprovalSnapshot pending, string? repoId, string auditSource)
    {
        return new
        {
            runId = pending.RunId,
            carrierKind = WorkflowCarrierKind.TaskBound,
            taskId = pending.TaskId,
            taskRevision = pending.TaskRevision,
            repoId,
            waitingApproval = true,
            workflowId = pending.WorkflowId,
            workflowName = pending.WorkflowName,
            stepId = pending.StepId,
            stepTitle = pending.StepTitle,
            prompt = pending.Prompt,
            artifactPaths = pending.ArtifactPaths,
            storageDirPath = pending.StorageDirPath,
            requireNoteOnReject = pending.RequireNoteOnReject,
            approvalNonce = pending.ApprovalNonce,
            auditSource,
            createdAtUtc = pending.CreatedAtUtc,
            updatedAtUtc = pending.UpdatedAtUtc
        };
    }

    internal static object BuildSanitizedOperationPayload(SessionLocalWorkflowOperationResult result)
    {
        if (result.Run is null || result.Graph is null)
        {
            return new
            {
                succeeded = result.Succeeded,
                diagnostics = result.Diagnostics
            };
        }

        SessionLocalWorkflowRunSnapshot snapshot = new(
            result.Run,
            result.Graph,
            result.Executions,
            result.CurrentPrompt);

        return new
        {
            succeeded = result.Succeeded,
            run = BuildSanitizedRunSummary(result.Run),
            maxTotalSteps = result.Graph.MaxTotalSteps,
            currentPrompt = result.Run.IsTerminal ? null : BuildSanitizedCurrentPromptPayload(snapshot),
            autoAdvancedSteps = result.AutoAdvancedExecutions.Select(BuildSanitizedExecutionSummary).ToList(),
            executions = result.Executions.Select(BuildSanitizedExecutionSummary).ToList(),
            diagnostics = result.Diagnostics
        };
    }

    internal static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        if (diagnostics.Count == 0)
        {
            return "工作流操作失败。";
        }

        return string.Join("；", diagnostics.Select(d => $"[{d.Code}] {d.Message}"));
    }

    private static WorkflowSaveScope ParseSaveScope(string? rawScope, WorkflowSourceLayer? explicitLayer)
    {
        if (string.IsNullOrWhiteSpace(rawScope))
        {
            return explicitLayer == WorkflowSourceLayer.Repo
                ? WorkflowSaveScope.Repo
                : WorkflowSaveScope.Global;
        }

        return rawScope.Trim().ToLowerInvariant() switch
        {
            "global" => WorkflowSaveScope.Global,
            "repo" => WorkflowSaveScope.Repo,
            "task_worktree" or "taskworktree" or "worktree" => WorkflowSaveScope.TaskWorktree,
            _ => throw new ArgumentException($"不支持的保存范围 '{rawScope}'（支持 global / repo / task_worktree）。")
        };
    }

    private static WorkflowSourceLayer? ParseSourceLayerOptional(string? rawLayer)
    {
        if (string.IsNullOrWhiteSpace(rawLayer))
        {
            return null;
        }

        return rawLayer.Trim().ToLowerInvariant() switch
        {
            "builtin" => WorkflowSourceLayer.Builtin,
            "global" => WorkflowSourceLayer.Global,
            "repo" => WorkflowSourceLayer.Repo,
            _ => throw new ArgumentException($"不支持的工作流层级 '{rawLayer}'（支持 builtin / global / repo）。")
        };
    }

    private static WorkflowKind? ParseWorkflowKindOptional(string? rawKind)
    {
        if (string.IsNullOrWhiteSpace(rawKind))
        {
            return null;
        }

        return rawKind.Trim().ToLowerInvariant() switch
        {
            "workflow" => WorkflowKind.Workflow,
            "subflow" => WorkflowKind.Subflow,
            _ => throw new ArgumentException($"不支持的工作流类型 '{rawKind}'（支持 workflow / subflow）。")
        };
    }

    internal static Enum_ReworkCauseKind? ParseReworkCauseKindOptional(string? rawCause)
    {
        if (string.IsNullOrWhiteSpace(rawCause))
        {
            return null;
        }

        if (!WorkflowRuntimeEngine.TryParseReworkCauseKind(rawCause, out Enum_ReworkCauseKind parsed))
        {
            throw new ArgumentException(
                $"无效的返工因果归因标签 '{rawCause}'（允许值：Unknown / ToolOrEnvError / StaleConflict / PolicyOrScopeViolation / CodeOrTestDefect / HumanIntentOrAestheticChange）。");
        }

        return parsed;
    }

    private static Dictionary<string, string>? ReadStringDictionary(JsonElement element, string propertyName)
    {
        if (element.ValueKind != JsonValueKind.Object
            || !element.TryGetProperty(propertyName, out JsonElement prop)
            || prop.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        Dictionary<string, string> dict = new(StringComparer.Ordinal);
        foreach (JsonProperty entry in prop.EnumerateObject())
        {
            dict[entry.Name] = entry.Value.ValueKind switch
            {
                JsonValueKind.String => entry.Value.GetString() ?? string.Empty,
                JsonValueKind.Null or JsonValueKind.Undefined => string.Empty,
                JsonValueKind.True => "true",
                JsonValueKind.False => "false",
                _ => entry.Value.GetRawText()
            };
        }

        return dict;
    }

    internal static WorkflowDefinition ParseWorkflowDefinitionFromJson(JsonElement element)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            throw new ArgumentException("definition 必须是有效的 JSON 对象。");
        }

        WorkflowDefinition? definition;
        try
        {
            definition = element.Deserialize<WorkflowDefinition>(DefinitionJsonOptions);
        }
        catch (JsonException ex)
        {
            throw new ArgumentException($"definition JSON 反序列化失败：{ex.Message}", ex);
        }

        if (definition is null)
        {
            throw new ArgumentException("definition 不能为空。");
        }

        definition.Inputs ??= new Dictionary<string, WorkflowInputSpec>(StringComparer.Ordinal);
        definition.Exits ??= [];
        definition.Steps ??= [];
        if (definition.Defaults is not null)
        {
            definition.Defaults.Skills ??= [];
        }

        foreach (WorkflowStepDefinition step in definition.Steps)
        {
            step.Skills ??= [];
            step.Outputs ??= [];
            step.ArtifactPaths ??= [];
            step.Args ??= [];
            step.Checks ??= [];
            step.Branches ??= [];
            step.ParallelBranches ??= [];
            foreach (WorkflowParallelBranchDefinition parallelBranch in step.ParallelBranches)
            {
                parallelBranch.Skills ??= [];
                parallelBranch.Outputs ??= [];
            }
            step.With ??= new Dictionary<string, string>(StringComparer.Ordinal);
            step.Exits ??= new Dictionary<string, string>(StringComparer.Ordinal);
            if (step.Check is not null)
            {
                step.Check.PassValues ??= [];
                step.Check.FailValues ??= [];
                step.Check.Checks ??= [];
            }

            if (step.ExitConditions is not null)
            {
                step.ExitConditions.Checks ??= [];
            }
        }

        return definition;
    }

    private sealed class FlexibleSnakeCaseEnumConverterFactory : JsonConverterFactory
    {
        public override bool CanConvert(Type typeToConvert)
        {
            Type effective = Nullable.GetUnderlyingType(typeToConvert) ?? typeToConvert;
            return effective.IsEnum;
        }

        public override JsonConverter CreateConverter(Type typeToConvert, JsonSerializerOptions options)
        {
            Type? underlying = Nullable.GetUnderlyingType(typeToConvert);
            Type enumType = underlying ?? typeToConvert;
            Type converterType = underlying is not null
                ? typeof(NullableFlexibleEnumConverter<>).MakeGenericType(enumType)
                : typeof(FlexibleEnumConverter<>).MakeGenericType(enumType);
            return (JsonConverter)Activator.CreateInstance(converterType)!;
        }

        private static TEnum ParseEnum<TEnum>(ref Utf8JsonReader reader) where TEnum : struct, Enum
        {
            if (reader.TokenType == JsonTokenType.Number && reader.TryGetInt32(out int numVal) && Enum.IsDefined(typeof(TEnum), numVal))
            {
                return (TEnum)Enum.ToObject(typeof(TEnum), numVal);
            }

            if (reader.TokenType != JsonTokenType.String)
            {
                throw new JsonException($"枚举 {typeof(TEnum).Name} 需要字符串值。");
            }

            string raw = reader.GetString()?.Trim() ?? string.Empty;
            string compact = raw.Replace("_", string.Empty, StringComparison.Ordinal)
                .Replace("-", string.Empty, StringComparison.Ordinal);
            if (Enum.TryParse(compact, ignoreCase: true, out TEnum parsed))
            {
                return parsed;
            }

            throw new JsonException($"无效的 {typeof(TEnum).Name} 枚举值 '{raw}'。");
        }

        private sealed class FlexibleEnumConverter<TEnum> : JsonConverter<TEnum> where TEnum : struct, Enum
        {
            public override TEnum Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
                => ParseEnum<TEnum>(ref reader);

            public override void Write(Utf8JsonWriter writer, TEnum value, JsonSerializerOptions options)
                => writer.WriteStringValue(value.ToString());
        }

        private sealed class NullableFlexibleEnumConverter<TEnum> : JsonConverter<TEnum?> where TEnum : struct, Enum
        {
            public override TEnum? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
            {
                if (reader.TokenType == JsonTokenType.Null)
                {
                    return null;
                }

                if (reader.TokenType == JsonTokenType.String && string.IsNullOrWhiteSpace(reader.GetString()))
                {
                    return null;
                }

                return ParseEnum<TEnum>(ref reader);
            }

            public override void Write(Utf8JsonWriter writer, TEnum? value, JsonSerializerOptions options)
            {
                if (value.HasValue)
                {
                    writer.WriteStringValue(value.Value.ToString());
                }
                else
                {
                    writer.WriteNullValue();
                }
            }
        }
    }
}
