using System.Text.Json;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// 处理 board_manage_workflows、board_workflow_run 与 board_workflow_approval 的 MCP 薄适配层；
/// 核心工作流应用编排已下沉至 <see cref="WorkflowApplicationService"/> 与 HTTP 端点同级复用。
/// </summary>
public sealed class BoardMcpWorkflowHandler
{
    public const string TaskBoundRunIdPrefix = WorkflowApplicationService.TaskBoundRunIdPrefix;

    private readonly WorkflowApplicationService _workflowApp;
    private readonly BoardRepositoryManager _repoManager;
    private readonly SessionLocalWorkflowService _sessionLocalService;
    private readonly ILogger _logger;

    public BoardMcpWorkflowHandler(
        BoardRepositoryManager repoManager,
        SessionLocalWorkflowService sessionLocalService,
        ILogger? logger = null)
        : this(new WorkflowApplicationService(repoManager, sessionLocalService, repoManager.DelegatedWorkflowService), logger)
    {
    }

    public BoardMcpWorkflowHandler(
        WorkflowApplicationService workflowApp,
        ILogger? logger = null)
    {
        _workflowApp = workflowApp ?? throw new ArgumentNullException(nameof(workflowApp));
        _repoManager = workflowApp.RepositoryManager;
        _sessionLocalService = workflowApp.SessionLocalService;
        _logger = logger ?? NullLogger.Instance;
    }

    public static bool ShouldSuppressStepToken(WorkflowRunRecord run, CompiledWorkflowStep? currentStep = null)
        => WorkflowApplicationService.ShouldSuppressStepToken(run, currentStep);

    public static object BuildSanitizedExecutionSummary(WorkflowStepExecutionRecord exec)
        => WorkflowApplicationService.BuildSanitizedExecutionSummary(exec);

    public async Task<object> HandleManageWorkflowsAsync(
        JsonElement args,
        string? repoSelector,
        CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        string action = (McpJsonArgReader.GetString(args, "action") ?? "list").Trim().ToLowerInvariant();
        BoardRepositoryContext? ctx = _workflowApp.ResolveOptionalOrThrowIfExplicitMissing(repoSelector);

        if (action == "save")
        {
            string workflowId = McpJsonArgReader.RequireString(args, "workflowId").Trim();
            string yamlContent = McpJsonArgReader.RequireString(args, "yamlContent");
            string? rawScope = McpJsonArgReader.GetString(args, "scope") ?? McpJsonArgReader.GetString(args, "layer");
            long? taskId = McpJsonArgReader.GetLong(args, "taskId");
            string? expectedSourceSha256 = McpJsonArgReader.GetString(args, "expectedSourceSha256");

            return await _workflowApp.SaveWorkflowAsync(
                workflowId,
                yamlContent,
                rawScope,
                taskId,
                repoSelector ?? ctx?.RepoId,
                rejectCommandVerify: true,
                cancellationToken,
                expectedSourceSha256).ConfigureAwait(false);
        }

        return action switch
        {
            "list" => _workflowApp.ListWorkflows(
                McpJsonArgReader.GetString(args, "layer"),
                McpJsonArgReader.GetString(args, "kind"),
                McpJsonArgReader.GetBool(args, "includeShadowed") ?? false,
                ctx),
            "get" => _workflowApp.GetWorkflowItem(
                McpJsonArgReader.RequireString(args, "workflowId").Trim(),
                ctx),
            "validate" => _workflowApp.ValidateWorkflow(
                McpJsonArgReader.GetString(args, "yamlContent"),
                McpJsonArgReader.GetString(args, "workflowId"),
                McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope"),
                ctx),
            "validate_recipe" => HandleValidateRecipe(args, ctx),
            "parse" => _workflowApp.ParseWorkflow(
                McpJsonArgReader.GetString(args, "yamlContent"),
                McpJsonArgReader.GetString(args, "workflowId"),
                McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope"),
                ctx),
            "serialize" => HandleSerializeWorkflow(args, ctx),
            "preview_graph" => _workflowApp.PreviewGraph(
                McpJsonArgReader.GetString(args, "yamlContent"),
                McpJsonArgReader.GetString(args, "workflowId"),
                McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope"),
                ctx),
            "export_trace" => _workflowApp.ExportTrace(
                McpJsonArgReader.GetLong(args, "taskId"),
                McpJsonArgReader.GetString(args, "runId"),
                McpJsonArgReader.GetInt(args, "budgetBytes"),
                repoSelector),
            "delete" => _workflowApp.DeleteWorkflow(
                McpJsonArgReader.RequireString(args, "workflowId").Trim(),
                McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope"),
                McpJsonArgReader.GetLong(args, "taskId"),
                repoSelector ?? ctx?.RepoId),
            "list_skills" => _workflowApp.ListSkills(
                McpJsonArgReader.GetString(args, "layer"),
                McpJsonArgReader.GetBool(args, "includeShadowed") ?? false,
                McpJsonArgReader.GetString(args, "tag"),
                ctx),
            "describe_schema" => _workflowApp.DescribeSchema(ctx),
            "simulate" => _workflowApp.SimulateWorkflow(
                McpJsonArgReader.GetString(args, "workflowId"),
                McpJsonArgReader.GetString(args, "yamlContent"),
                McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope"),
                McpJsonArgReader.GetString(args, "carrier"),
                McpJsonArgReader.GetStringDictionary(args, "inputs"),
                WorkflowApplicationService.ParseScriptedOutcomesFromJson(args, "scriptedOutcomes"),
                ctx),
            "analytics" => _workflowApp.GetAnalytics(
                McpJsonArgReader.GetString(args, "workflowId"),
                McpJsonArgReader.GetInt(args, "limit") ?? 50,
                McpJsonArgReader.GetString(args, "carrier"),
                repoSelector,
                McpJsonArgReader.GetString(args, "runId"),
                McpJsonArgReader.GetBool(args, "includeRounds") ?? false,
                McpJsonArgReader.GetBool(args, "includeLessonLifecycle") ?? false),
            "lesson_lifecycle" => _workflowApp.EvaluateLessonLifecycle(
                repoSelector,
                new RepoLessonLifecycleOptions
                {
                    MinDistinctTasksForPromotion = McpJsonArgReader.GetInt(args, "minDistinctTasks") ?? 3,
                    MinInjectionsForRetirementCheck = McpJsonArgReader.GetInt(args, "minInjections") ?? 5,
                    StaleUnusedDays = McpJsonArgReader.GetInt(args, "staleUnusedDays") ?? 30,
                    PersistStatusTransitions = McpJsonArgReader.GetBool(args, "persist") ?? false
                }),
            "mark_promoted" => HandleUpdateLessonLifecycle(args, repoSelector, LessonLifecycleStatuses.Promoted),
            "retire" => HandleUpdateLessonLifecycle(args, repoSelector, LessonLifecycleStatuses.Retired),
            "list_bricks" or "bricks" => _workflowApp.ListBricks(
                McpJsonArgReader.GetString(args, "layer"),
                McpJsonArgReader.GetString(args, "tag"),
                McpJsonArgReader.GetString(args, "phase"),
                McpJsonArgReader.GetString(args, "capability"),
                McpJsonArgReader.GetString(args, "carrier"),
                McpJsonArgReader.GetBool(args, "includeShadowed") ?? false,
                McpJsonArgReader.GetBool(args, "includeDisabled") ?? false,
                ctx),
            "get_brick" => _workflowApp.GetBrick(
                (McpJsonArgReader.GetString(args, "brickRef")
                    ?? McpJsonArgReader.GetString(args, "brick")
                    ?? McpJsonArgReader.RequireString(args, "workflowId")).Trim(),
                ctx),
            "submit_draft" => _workflowApp.SubmitDraft(
                McpJsonArgReader.GetString(args, "assetKind") ?? McpJsonArgReader.GetString(args, "kind"),
                McpJsonArgReader.RequireString(args, "bareId").Trim(),
                McpJsonArgReader.RequireString(args, "contentText"),
                McpJsonArgReader.GetLong(args, "sourceTaskId") ?? McpJsonArgReader.GetLong(args, "taskId"),
                McpJsonArgReader.GetString(args, "sourceRunId") ?? McpJsonArgReader.GetString(args, "runId"),
                repoSelector ?? ctx?.RepoId),
            "list_drafts" or "drafts" => _workflowApp.ListDrafts(
                McpJsonArgReader.GetString(args, "assetKind") ?? McpJsonArgReader.GetString(args, "kind"),
                McpJsonArgReader.GetString(args, "approvalStatus") ?? McpJsonArgReader.GetString(args, "status"),
                McpJsonArgReader.GetLong(args, "sourceTaskId") ?? McpJsonArgReader.GetLong(args, "taskId"),
                McpJsonArgReader.GetString(args, "sourceRunId") ?? McpJsonArgReader.GetString(args, "runId"),
                McpJsonArgReader.GetInt(args, "limit") ?? 100,
                McpJsonArgReader.GetInt(args, "offset") ?? 0,
                repoSelector ?? ctx?.RepoId),
            "get_draft" => _workflowApp.GetDraft(
                McpJsonArgReader.RequireString(args, "draftId").Trim(),
                repoSelector ?? ctx?.RepoId),
            _ => throw new ArgumentException($"不支持的工作流管理操作：{action}（支持 list / get / validate / parse / serialize / save / delete / preview_graph / export_trace / list_skills / describe_schema / simulate / analytics / lesson_lifecycle / mark_promoted / retire / list_bricks / get_brick / submit_draft / list_drafts / get_draft）。")
        };
    }

    public async Task<object> HandleWorkflowRunAsync(
        JsonElement args,
        string? repoSelector,
        CancellationToken cancellationToken,
        long? ambientIfRevision = null,
        string? ambientIdempotencyKey = null,
        OrchestratorCallerIdentity? caller = null)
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
                    if (carrier is "delegated" or "wfd")
                    {
                        return _workflowApp.ListDelegations(
                            McpJsonArgReader.GetString(args, "status"),
                            activeOnly,
                            McpJsonArgReader.GetString(args, "rootRunId"),
                            limit,
                            McpJsonArgReader.GetInt(args, "offset") ?? 0);
                    }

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
                            runs = taskRuns.Select(WorkflowApplicationService.BuildSanitizedRunSummary).ToList()
                        };
                    }

                    IReadOnlyList<WorkflowRunRecord> runs = _sessionLocalService.ListRuns(
                        status: null,
                        activeOnly: activeOnly,
                        limit: limit);
                    return new
                    {
                        carrierKind = WorkflowCarrierKind.SessionLocal,
                        runs = runs.Select(WorkflowApplicationService.BuildSanitizedRunSummary).ToList()
                    };
                }

                if (runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    SessionLocalWorkflowRunSnapshot snapshot = _sessionLocalService.GetRunSnapshotRequired(runId);
                    return WorkflowApplicationService.BuildSanitizedRunSnapshotPayload(snapshot);
                }

                if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    return await RouteTaskBoundAsync(action, runId, args, repoSelector, cancellationToken).ConfigureAwait(false);
                }

                if (runId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    return _workflowApp.GetDelegationSnapshot(runId);
                }

                throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}'、'{TaskBoundRunIdPrefix}' 或 '{DelegatedWorkflowService.DelegatedRunIdPrefix}' 开头。");
            }

            case "current_prompt":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                if (runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    SessionLocalWorkflowRunSnapshot snapshot = _sessionLocalService.GetRunSnapshotRequired(runId);
                    return WorkflowApplicationService.BuildSanitizedCurrentPromptPayload(snapshot);
                }

                if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    return await RouteTaskBoundAsync(action, runId, args, repoSelector, cancellationToken).ConfigureAwait(false);
                }

                if (runId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    return _workflowApp.GetDelegationCurrentPrompt(runId);
                }

                throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}'、'{TaskBoundRunIdPrefix}' 或 '{DelegatedWorkflowService.DelegatedRunIdPrefix}' 开头。");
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

                if (runId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    string stepToken = McpJsonArgReader.GetString(args, "stepToken") ?? string.Empty;
                    return await _workflowApp.AdvanceDelegationAsync(
                        runId,
                        new DelegatedWorkflowAdvanceRequest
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
                            Error = McpJsonArgReader.GetString(args, "error"),
                            SessionId = McpJsonArgReader.GetString(args, "sessionId"),
                            AdapterName = McpJsonArgReader.GetString(args, "adapterName"),
                            Model = McpJsonArgReader.GetString(args, "model"),
                            InputTokensDelta = McpJsonArgReader.GetLong(args, "inputTokensDelta") ?? 0,
                            OutputTokensDelta = McpJsonArgReader.GetLong(args, "outputTokensDelta") ?? 0,
                            CachedTokensDelta = McpJsonArgReader.GetLong(args, "cachedTokensDelta") ?? 0,
                            EstimatedCostUsdDelta = ReadDecimalOptional(args, "estimatedCostUsdDelta") ?? 0m
                        },
                        cancellationToken).ConfigureAwait(false);
                }

                throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}'、'{TaskBoundRunIdPrefix}' 或 '{DelegatedWorkflowService.DelegatedRunIdPrefix}' 开头。");
            }

            case "cancel":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
                {
                    throw new InvalidOperationException(
                        "[SESSION_LOCAL_ONLY] `agentboard wf cancel` 仅限 session_local（wfl_*）运行；取消工单工作流请使用 `agentboard task cancel`。");
                }

                if (runId.StartsWith(DelegatedWorkflowService.DelegatedRunIdPrefix, StringComparison.Ordinal))
                {
                    string? cancelReason = McpJsonArgReader.GetString(args, "reason");
                    return await _workflowApp
                        .CancelDelegationAsync(runId, cancelReason, cancellationToken)
                        .ConfigureAwait(false);
                }

                if (!runId.StartsWith(SessionLocalWorkflowService.SessionLocalRunIdPrefix, StringComparison.Ordinal))
                {
                    throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{DelegatedWorkflowService.DelegatedRunIdPrefix}' 开头。");
                }

                string? reason = McpJsonArgReader.GetString(args, "reason");
                SessionLocalWorkflowOperationResult cancelled = _sessionLocalService.CancelRun(runId, reason);
                if (!cancelled.Succeeded)
                {
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(cancelled.Diagnostics));
                }

                return WorkflowApplicationService.BuildSanitizedOperationPayload(cancelled);
            }

            case "splice":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                int expectedGraphVersion = McpJsonArgReader.GetInt(args, "ifGraphVersion")
                    ?? McpJsonArgReader.GetInt(args, "expectedGraphVersion")
                    ?? 0;
                long? expectedRevision = McpJsonArgReader.GetLong(args, "expectedTaskRevision")
                    ?? McpJsonArgReader.GetLong(args, "expectedRevision")
                    ?? McpJsonArgReader.GetLong(args, "ifRevision")
                    ?? ambientIfRevision
                    ?? BoardMcpToolDispatcher.CurrentAmbientExpectedRevision;
                string op = McpJsonArgReader.GetString(args, "op")
                    ?? McpJsonArgReader.GetString(args, "operation")
                    ?? string.Empty;
                string anchorStep = McpJsonArgReader.GetString(args, "anchorStepId")
                    ?? McpJsonArgReader.GetString(args, "anchorStep")
                    ?? string.Empty;
                string? anchorExit = McpJsonArgReader.GetString(args, "anchorExit")
                    ?? McpJsonArgReader.GetString(args, "exit");
                string? anchorBranch = McpJsonArgReader.GetString(args, "anchorBranch")
                    ?? McpJsonArgReader.GetString(args, "branch");
                string? brickRef = McpJsonArgReader.GetString(args, "brickRef")
                    ?? McpJsonArgReader.GetString(args, "brick");
                WorkflowDraftRef? draftRef = ReadDraftRef(args, "draftRef");
                string reason = McpJsonArgReader.GetString(args, "reason") ?? string.Empty;
                string key = McpJsonArgReader.GetString(args, "idempotencyKey")
                    ?? McpJsonArgReader.GetString(args, "key")
                    ?? ambientIdempotencyKey
                    ?? string.Empty;

                OrchestratorCallerIdentity? effectiveCaller = ShouldEnforceOrchestratorGuardForSplice(runId, repoSelector, caller)
                    ? caller
                    : null;

                return await _workflowApp.SpliceWorkflowRunAsync(
                    runId,
                    new WorkflowSpliceRequest
                    {
                        ExpectedGraphVersion = expectedGraphVersion,
                        ExpectedTaskRevision = expectedRevision,
                        Operation = op,
                        AnchorStepId = anchorStep,
                        AnchorExit = anchorExit,
                        AnchorBranch = anchorBranch,
                        BrickRef = brickRef,
                        DraftRef = draftRef,
                        With = ReadStringDictionary(args, "with"),
                        Exits = ReadStringDictionary(args, "exits"),
                        Reason = reason,
                        IdempotencyKey = key,
                        Actor = McpJsonArgReader.GetString(args, "actor") ?? "orchestrator"
                    },
                    repoSelector,
                    effectiveCaller,
                    cancellationToken).ConfigureAwait(false);
            }

            case "retry_step":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                string? stepId = McpJsonArgReader.GetString(args, "stepId");
                string? reason = McpJsonArgReader.GetString(args, "reason")
                    ?? McpJsonArgReader.GetString(args, "summary");
                long? expectedRevision = McpJsonArgReader.GetLong(args, "expectedTaskRevision")
                    ?? McpJsonArgReader.GetLong(args, "expectedRevision")
                    ?? McpJsonArgReader.GetLong(args, "ifRevision")
                    ?? ambientIfRevision
                    ?? BoardMcpToolDispatcher.CurrentAmbientExpectedRevision;

                return await _workflowApp.RetryStepAsync(
                    runId,
                    new WorkflowRetryStepRequest
                    {
                        StepId = stepId,
                        Reason = reason,
                        Caller = caller ?? new OrchestratorCallerIdentity(),
                        ExpectedTaskRevision = expectedRevision
                    },
                    repoSelector,
                    cancellationToken).ConfigureAwait(false);
            }

            case "resolve_approval":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                bool approved = McpJsonArgReader.GetBool(args, "approved")
                    ?? throw new ArgumentException("缺少必填布尔参数：approved");
                string? note = McpJsonArgReader.GetString(args, "note")
                    ?? McpJsonArgReader.GetString(args, "reason")
                    ?? McpJsonArgReader.GetString(args, "summary");
                IReadOnlyList<string>? approvedScopes = McpJsonArgReader.HasProperty(args, "approvedScopes")
                    ? McpJsonArgReader.GetStringList(args, "approvedScopes")
                    : null;
                long? expectedRevision = McpJsonArgReader.GetLong(args, "expectedTaskRevision")
                    ?? McpJsonArgReader.GetLong(args, "expectedRevision")
                    ?? McpJsonArgReader.GetLong(args, "ifRevision")
                    ?? ambientIfRevision
                    ?? BoardMcpToolDispatcher.CurrentAmbientExpectedRevision;

                return await _workflowApp.ResolveApprovalByOrchestratorAsync(
                    runId,
                    new WorkflowOrchestratorApprovalRequest
                    {
                        Approved = approved,
                        Note = note,
                        ApprovedScopes = approvedScopes,
                        Caller = caller ?? new OrchestratorCallerIdentity(),
                        ExpectedTaskRevision = expectedRevision
                    },
                    repoSelector,
                    cancellationToken).ConfigureAwait(false);
            }

            case "steer":
            {
                string runId = McpJsonArgReader.RequireString(args, "runId").Trim();
                string message = McpJsonArgReader.GetString(args, "summary")
                    ?? McpJsonArgReader.GetString(args, "output")
                    ?? McpJsonArgReader.GetString(args, "reason")
                    ?? McpJsonArgReader.GetString(args, "message")
                    ?? string.Empty;
                if (string.IsNullOrWhiteSpace(message))
                {
                    throw new ArgumentException("wf steer 必须提供非空补充说明（summary / output / message）。");
                }

                bool live = McpJsonArgReader.GetBool(args, "live") ?? false;
                return await _workflowApp.SteerDelegationAsync(
                    runId,
                    message,
                    live,
                    actor: null,
                    caller: caller,
                    cancellationToken: cancellationToken).ConfigureAwait(false);
            }

            default:
                throw new ArgumentException($"不支持的工作流运行操作：{action}（支持 start / status / current_prompt / advance / cancel / splice / retry_step / resolve_approval / steer）。");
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
        const string auditSource = "user:mcp_app";

        if (action is "approve_draft_trial" or "promote_draft" or "reject_draft")
        {
            string draftId = McpJsonArgReader.RequireString(args, "draftId").Trim();
            string actor = McpJsonArgReader.GetString(args, "approvedBy")
                ?? McpJsonArgReader.GetString(args, "rejectedBy")
                ?? "user";

            return action switch
            {
                "approve_draft_trial" => _workflowApp.ApproveDraftForTrial(
                    draftId,
                    McpJsonArgReader.RequireString(args, "expectedContentSha256").Trim(),
                    actor,
                    auditSource,
                    repoSelector),
                "promote_draft" => _workflowApp.PromoteDraft(
                    draftId,
                    McpJsonArgReader.RequireString(args, "expectedContentSha256").Trim(),
                    McpJsonArgReader.GetString(args, "targetLayer") ?? McpJsonArgReader.GetString(args, "layer"),
                    actor,
                    auditSource,
                    repoSelector),
                "reject_draft" => _workflowApp.RejectDraft(
                    draftId,
                    actor,
                    auditSource,
                    repoSelector),
                _ => throw new ArgumentException($"不支持的草稿审批操作：{action}")
            };
        }

        string runId = McpJsonArgReader.RequireString(args, "runId").Trim();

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
                    : WorkflowApplicationService.BuildPendingApprovalPayload(pending, auditSource);
            }

            if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
            {
                BoardRepositoryContext ctx = _workflowApp.ResolveTaskBoundContext(runId, repoSelector);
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
                    : WorkflowApplicationService.BuildPendingApprovalPayload(pending, ctx.RepoId, auditSource);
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
            Enum_ReworkCauseKind? reworkCauseKind = WorkflowApplicationService.ParseReworkCauseKindOptional(
                McpJsonArgReader.GetString(args, "reworkCauseKind"));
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
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(resolved.Diagnostics));
                }

                if (!approved && reworkCauseKind.HasValue && reworkCauseKind.Value != Enum_ReworkCauseKind.Unknown && !string.IsNullOrWhiteSpace(approvalExecutionId))
                {
                    SqliteWorkflowRunRepository localRepo = new(_sessionLocalService.DatabasePath);
                    localRepo.UpdateStepReworkCause(approvalExecutionId, reworkCauseKind.Value, Enum_CauseConfidence.Explicit, reworkCauseNote ?? note);
                    SessionLocalWorkflowRunSnapshot refreshed = _sessionLocalService.GetRunSnapshotRequired(runId);
                    resolved = resolved with { Executions = refreshed.Executions };
                }

                return WorkflowApplicationService.BuildSanitizedOperationPayload(resolved);
            }

            if (runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
            {
                BoardRepositoryContext ctx = _workflowApp.ResolveTaskBoundContext(runId, repoSelector);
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
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(resolved.Diagnostics));
                }

                if (!approved && reworkCauseKind.HasValue && reworkCauseKind.Value != Enum_ReworkCauseKind.Unknown && !string.IsNullOrWhiteSpace(approvalExecutionId))
                {
                    ctx.WorkflowRunRepository.UpdateStepReworkCause(approvalExecutionId, reworkCauseKind.Value, Enum_CauseConfidence.Explicit, reworkCauseNote ?? note);
                    resolved = resolved with { Executions = ctx.WorkflowRunRepository.GetStepExecutions(runId) };
                }

                return WorkflowApplicationService.BuildSanitizedTaskBoundOperationPayload(resolved, ctx.RepoId);
            }

            throw new ArgumentException($"无效的工作流运行 ID '{runId}'：须以 '{SessionLocalWorkflowService.SessionLocalRunIdPrefix}' 或 '{TaskBoundRunIdPrefix}' 开头。");
        }

        if (action == "resolve_escalation")
        {
            if (!runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
            {
                throw new ArgumentException($"仅 task_bound 工作流运行支持升级人工裁决（runId='{runId}'）。");
            }

            string decision = (McpJsonArgReader.GetString(args, "decision") ?? "approve").Trim();
            string? note = McpJsonArgReader.GetString(args, "note")
                ?? McpJsonArgReader.GetString(args, "reason");
            bool autoApprovePreDeliveryApproval = McpJsonArgReader.GetBool(args, "autoApprovePreDeliveryApproval") ?? true;
            long? expectedTaskRevision = McpJsonArgReader.GetLong(args, "expectedTaskRevision")
                ?? McpJsonArgReader.GetLong(args, "expectedRevision")
                ?? McpJsonArgReader.GetLong(args, "ifRevision")
                ?? BoardMcpToolDispatcher.CurrentAmbientExpectedRevision;

            BoardRepositoryContext ctx = _workflowApp.ResolveTaskBoundContext(runId, repoSelector);
            WorkflowTaskOperationResult resolved = await ctx.WorkflowCoordinator
                .ResolveEscalationAsync(
                    runId,
                    decision: decision,
                    note: note,
                    approvedBy: "user",
                    approvalSource: auditSource,
                    autoApprovePreDeliveryApproval: autoApprovePreDeliveryApproval,
                    cancellationToken: cancellationToken,
                    expectedTaskRevision: expectedTaskRevision)
                .ConfigureAwait(false);

            _logger.LogInformation(
                "WorkflowApprovalAudit action=resolve_escalation:{Decision} source={Source} sessionId={SessionId} client={ClientName} repoId={RepoId} runId={RunId} taskId={TaskId} succeeded={Succeeded}",
                decision,
                auditSource,
                session.SessionId,
                session.ClientName ?? "<unknown>",
                ctx.RepoId,
                runId,
                resolved.Run?.TaskId,
                resolved.Succeeded);

            if (!resolved.Succeeded)
            {
                throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(resolved.Diagnostics));
            }

            return WorkflowApplicationService.BuildSanitizedTaskBoundOperationPayload(resolved, ctx.RepoId);
        }

        throw new ArgumentException($"不支持的审批操作：{action}（支持 get / resolve / resolve_escalation）。");
    }

    private object HandleSerializeWorkflow(JsonElement args, BoardRepositoryContext? ctx)
    {
        if (!args.TryGetProperty("definition", out JsonElement definitionElement) || definitionElement.ValueKind != JsonValueKind.Object)
        {
            throw new ArgumentException("缺少必填对象参数：definition");
        }

        string? workflowId = McpJsonArgReader.GetString(args, "workflowId");
        string? rawLayer = McpJsonArgReader.GetString(args, "layer") ?? McpJsonArgReader.GetString(args, "scope");
        return _workflowApp.SerializeWorkflow(definitionElement, workflowId, rawLayer, ctx);
    }

    private object HandleUpdateLessonLifecycle(JsonElement args, string? repoSelector, string targetStatus)
    {
        long lessonId = McpJsonArgReader.RequireLong(args, "lessonId");
        string? promotedRef = McpJsonArgReader.GetString(args, "promotedTargetRef")
            ?? McpJsonArgReader.GetString(args, "promotedRef")
            ?? McpJsonArgReader.GetString(args, "targetRef");
        return _workflowApp.UpdateLessonLifecycle(lessonId, targetStatus, promotedRef, repoSelector);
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
        BoardRepositoryContext? ctx = _workflowApp.ResolveOptionalOrThrowIfExplicitMissing(repoSelector);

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
            throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(started.Diagnostics));
        }

        return WorkflowApplicationService.BuildSanitizedOperationPayload(started);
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
            throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(advanced.Diagnostics));
        }

        return WorkflowApplicationService.BuildSanitizedOperationPayload(advanced);
    }

    private async Task<object> RouteTaskBoundAsync(
        string action,
        string runId,
        JsonElement args,
        string? repoSelector,
        CancellationToken cancellationToken)
    {
        BoardRepositoryContext ctx = _workflowApp.ResolveTaskBoundContext(runId, repoSelector);
        switch (action)
        {
            case "status":
            {
                WorkflowTaskRunSnapshot snapshot = ctx.WorkflowCoordinator.GetRunSnapshot(runId)
                    ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
                return WorkflowApplicationService.BuildSanitizedTaskBoundRunSnapshotPayload(snapshot, ctx.RepoId);
            }

            case "current_prompt":
            {
                WorkflowTaskRunSnapshot snapshot = ctx.WorkflowCoordinator.GetRunSnapshot(runId)
                    ?? throw new KeyNotFoundException($"找不到 task_bound 工作流运行 '{runId}'。");
                return WorkflowApplicationService.BuildSanitizedTaskBoundCurrentPromptPayload(snapshot, ctx.RepoId);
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
                            ReworkCauseKind = WorkflowApplicationService.ParseReworkCauseKindOptional(
                                McpJsonArgReader.GetString(args, "reworkCauseKind")),
                            ReworkCauseNote = McpJsonArgReader.GetString(args, "reworkCauseNote")
                        },
                        McpJsonArgReader.GetString(args, "faultKind"),
                        cancellationToken)
                    .ConfigureAwait(false);

                if (!advanced.Succeeded)
                {
                    throw new InvalidOperationException(WorkflowApplicationService.FormatDiagnostics(advanced.Diagnostics));
                }

                return WorkflowApplicationService.BuildSanitizedTaskBoundOperationPayload(advanced, ctx.RepoId);
            }

            default:
                throw new ArgumentException($"不支持的 task_bound 工作流运行操作：{action}");
        }
    }

    private object HandleValidateRecipe(JsonElement args, BoardRepositoryContext? ctx)
    {
        string? recipeJson = McpJsonArgReader.GetString(args, "recipeJson");
        JsonElement? recipeElement = null;
        if (args.ValueKind == JsonValueKind.Object
            && args.TryGetProperty("recipe", out JsonElement rProp)
            && rProp.ValueKind == JsonValueKind.Object)
        {
            recipeElement = rProp;
        }

        JsonElement? batchElement = null;
        if (args.ValueKind == JsonValueKind.Object
            && args.TryGetProperty("batch", out JsonElement bProp)
            && bProp.ValueKind is JsonValueKind.Object or JsonValueKind.Array)
        {
            batchElement = bProp;
        }

        List<string>? allowedScopes = McpJsonArgReader.GetStringList(args, "allowedScopes");
        List<long>? tagIds = McpJsonArgReader.GetLongList(args, "tagIds");
        string? verifyPreset = McpJsonArgReader.GetString(args, "verifyPreset");
        bool allowUnapprovedDrafts = McpJsonArgReader.GetBool(args, "allowUnapprovedDrafts") ?? false;
        Dictionary<string, string>? inlineDrafts = ReadStringDictionary(args, "inlineDrafts");

        return _workflowApp.ValidateRecipe(
            recipeJson,
            recipeElement,
            batchElement,
            allowedScopes,
            tagIds,
            verifyPreset,
            allowUnapprovedDrafts,
            inlineDrafts,
            ctx);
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

    private static decimal? ReadDecimalOptional(JsonElement element, string propertyName)
    {
        if (element.ValueKind != JsonValueKind.Object || !element.TryGetProperty(propertyName, out JsonElement prop))
        {
            return null;
        }

        if (prop.ValueKind == JsonValueKind.Number && prop.TryGetDecimal(out decimal numberValue))
        {
            return numberValue;
        }

        if (prop.ValueKind == JsonValueKind.String
            && decimal.TryParse(
                prop.GetString(),
                System.Globalization.NumberStyles.Number,
                System.Globalization.CultureInfo.InvariantCulture,
                out decimal parsedValue))
        {
            return parsedValue;
        }

        return null;
    }

    private bool ShouldEnforceOrchestratorGuardForSplice(
        string runId,
        string? repoSelector,
        OrchestratorCallerIdentity? caller)
    {
        if (caller is null)
        {
            return false;
        }

        if (caller.IsTrustedUiChannel)
        {
            return true;
        }

        if (string.Equals(caller.CallerRole?.Trim(), ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase)
            || !string.IsNullOrWhiteSpace(caller.CallerSessionId)
            || !string.IsNullOrWhiteSpace(caller.OrchestratorToken))
        {
            return true;
        }

        if (!runId.StartsWith(TaskBoundRunIdPrefix, StringComparison.Ordinal))
        {
            return false;
        }

        try
        {
            BoardRepositoryContext ctx = _workflowApp.ResolveTaskBoundContext(runId, repoSelector);
            WorkflowRunRecord? run = ctx.WorkflowRunRepository.GetRun(runId);
            if (run is null || !run.TaskId.HasValue)
            {
                return false;
            }

            if (!string.IsNullOrWhiteSpace(run.CreatorSessionId))
            {
                return true;
            }

            TaskItem? targetTask = ctx.BoardService.GetTask(run.TaskId.Value);
            if (targetTask is null)
            {
                return false;
            }

            TaskItem? parentTask = targetTask.ParentTaskId.HasValue
                ? ctx.BoardService.GetTask(targetTask.ParentTaskId.Value)
                : null;

            if (!string.IsNullOrWhiteSpace(caller.CallerCwd))
            {
                if (OrchestratorAccessGuard.IsInsideIsolatedWorktree(caller.CallerCwd, targetTask.WorktreePath, ctx.Config.RepositoryRoot))
                {
                    return true;
                }

                foreach (TaskItem item in ctx.TaskRepository.GetAllTasks())
                {
                    if (item.Id == targetTask.Id || item.Id == parentTask?.Id)
                    {
                        continue;
                    }

                    if (OrchestratorAccessGuard.IsInsideIsolatedWorktree(caller.CallerCwd, item.WorktreePath, ctx.Config.RepositoryRoot))
                    {
                        return true;
                    }
                }
            }

            return BoardMcpGovernanceHandler.TaskOrParentHasOrchestratorBinding(targetTask, parentTask);
        }
        catch
        {
            return false;
        }
    }

    private static WorkflowDraftRef? ReadDraftRef(JsonElement element, string propertyName)
    {
        if (element.ValueKind != JsonValueKind.Object
            || !element.TryGetProperty(propertyName, out JsonElement prop)
            || prop.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        string draftId = McpJsonArgReader.GetString(prop, "draftId") ?? string.Empty;
        string sha256 = McpJsonArgReader.GetString(prop, "sha256") ?? string.Empty;
        return new WorkflowDraftRef(draftId, sha256);
    }
}
