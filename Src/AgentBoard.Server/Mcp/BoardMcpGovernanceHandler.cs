using System.Text.Json;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// 治理账本 MCP 工具处理器（处理 <c>board_manage_governance</c> 全部 11 项子操作），
/// 由 <see cref="BoardMcpToolDispatcher"/> 内部组合实例化以降低分发器复杂度。
/// </summary>
internal sealed class BoardMcpGovernanceHandler
{
    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly TaskMessageService? _messageService;
    private readonly IVcsWorkspaceProvider? _vcsProvider;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TaskReportExportService? _reportExportService;
    private readonly ParentIndependentAuditService? _parentAuditService;
    private readonly ParentEscalationCoordinator? _parentEscalationCoordinator;

    public BoardMcpGovernanceHandler(
        TaskBoardService boardService,
        TaskExecutionCoordinator coordinator,
        TaskMessageService? messageService,
        IVcsWorkspaceProvider? vcsProvider,
        TaskGovernanceService? governanceService,
        TaskReportExportService? reportExportService,
        ParentIndependentAuditService? parentAuditService,
        ParentEscalationCoordinator? parentEscalationCoordinator = null)
    {
        _boardService = boardService;
        _coordinator = coordinator;
        _messageService = messageService;
        _vcsProvider = vcsProvider;
        _governanceService = governanceService;
        _reportExportService = reportExportService;
        _parentAuditService = parentAuditService;
        _parentEscalationCoordinator = parentEscalationCoordinator;
    }

    public async Task<object> HandleManageGovernanceAsync(
        JsonElement args,
        CancellationToken cancellationToken,
        long? defaultTaskId = null,
        ToolInvocationChannel channel = ToolInvocationChannel.Mcp,
        McpToolCallContext callContext = default)
    {
        if (_governanceService is null)
        {
            throw new InvalidOperationException("当前仓库未启用治理账本服务。");
        }

        string agentChannelSource = channel == ToolInvocationChannel.Cli
            ? ProtocolConsts.CHANNEL_APPROVAL_SOURCE_CLI
            : ProtocolConsts.CHANNEL_APPROVAL_SOURCE_MCP;
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        string action = (McpJsonArgReader.GetString(args, "action") ?? "get").Trim().ToLowerInvariant();
        switch (action)
        {
            case "get":
                return _governanceService.GetGovernanceDetail(taskId);

            case "check_scope":
            {
                IReadOnlyList<string> paths = McpJsonArgReader.GetStringList(args, "paths");
                return _governanceService.CheckPathsPreview(taskId, paths);
            }

            case "request_expand":
            {
                IReadOnlyList<string> paths = McpJsonArgReader.GetStringList(args, "paths");
                string reason = McpJsonArgReader.GetString(args, "reason") ?? string.Empty;
                int? planVersion = McpJsonArgReader.GetInt(args, "planVersion");
                long? expectedRevision = BoardMcpToolDispatcher.ResolveExpectedRevision(args);
                var (revision, autoApproved, newlyAdded) = _governanceService.RequestExpandScope(
                    taskId,
                    paths,
                    reason,
                    planVersion,
                    expectedRevision: expectedRevision);
                TaskItem? t = _boardService.GetTaskDetail(taskId)?.Task;
                IReadOnlyList<string> pathsToHydrate = TaskGovernanceService.ResolvePathsToHydrateAfterExpand(
                    revision,
                    autoApproved,
                    newlyAdded);
                if (pathsToHydrate.Count > 0 && _vcsProvider is not null && t is not null)
                {
                    await _vcsProvider.HydrateExpandedScopesAsync(t, pathsToHydrate, cancellationToken).ConfigureAwait(false);
                }

                long? escalatedToParentTaskId = !autoApproved ? t?.ParentTaskId : null;
                string? nextStepHint = autoApproved
                    ? null
                    : escalatedToParentTaskId.HasValue
                        ? $"已自动通知父工单 #{escalatedToParentTaskId.Value} 的设计师会话评估此申请。请执行 `agentboard collab wait {taskId} --reason \"等待父单设计师裁决扩范围申请 #{revision.Id}\"` 释放并发槽并等待裁决回复，不要直接执行 `agentboard block` 标记失败。"
                        : "本工单无父单，扩范围申请已进入待人工审批状态，需等待人工在看板 UI 审批，请勿重复提交。";
                return new { autoApproved, newlyAddedPaths = newlyAdded, revision, escalatedToParentTaskId, nextStepHint };
            }

            case "approve_expand":
            {
                long? pendingId = McpJsonArgReader.GetLong(args, "pendingRevisionId");
                IReadOnlyList<string>? paths = McpJsonArgReader.HasProperty(args, "paths")
                    ? McpJsonArgReader.GetStringList(args, "paths")
                    : null;
                string? reason = McpJsonArgReader.GetString(args, "reason");
                string? approvalText = McpJsonArgReader.GetString(args, "approvalText");
                bool allowExcludedOverride = McpJsonArgReader.GetBool(args, "allowExcludedOverride") ?? false;
                long? explicitFromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId");
                long? fromTaskId = defaultTaskId.HasValue && defaultTaskId.Value == taskId
                    ? defaultTaskId.Value
                    : (explicitFromTaskId ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null));
                bool isHumanUiChannel = channel == ToolInvocationChannel.McpAppUi && !fromTaskId.HasValue;
                string approvalSource = fromTaskId.HasValue
                    ? $"agent:parent_task:{fromTaskId.Value}"
                    : isHumanUiChannel
                        ? TaskGovernanceService.USER_UI_APPROVAL_SOURCE
                        : agentChannelSource;
                string approvedBy = fromTaskId.HasValue
                    ? $"task:#{fromTaskId.Value}"
                    : isHumanUiChannel
                        ? "user"
                        : "agent";

                if (!isHumanUiChannel)
                {
                    TaskItem? targetTask = _boardService.GetTask(taskId);
                    if (targetTask is not null)
                    {
                        TaskItem? parentTask = targetTask.ParentTaskId.HasValue
                            ? _boardService.GetTask(targetTask.ParentTaskId.Value)
                            : null;
                        IReadOnlyList<TaskItem> allTasks = _boardService.Repository.GetAllTasks();
                        if (ShouldEnforceOrchestratorGuardForApproveExpand(
                            targetTask,
                            parentTask,
                            allTasks,
                            _boardService.Config.RepositoryRoot,
                            callContext))
                        {
                            OrchestratorCallerIdentity caller = new(
                                CallerSessionId: callContext.CallerSessionId,
                                CallerRole: callContext.Role,
                                CallerCwd: callContext.CallerCwd,
                                OrchestratorToken: callContext.OrchestratorToken,
                                IsTrustedUiChannel: false,
                                CallerAdapterName: callContext.CallerAdapterName);
                            OrchestratorIdentity identity = OrchestratorAccessGuard.AuthorizeOrchestratorAction(
                                targetTask,
                                parentTask,
                                caller,
                                allTasksInRepo: allTasks,
                                repositoryRoot: _boardService.Config.RepositoryRoot,
                                stepExecutions: null,
                                runTokenHash: null,
                                requireHumanApproval: false,
                                actionName: "gov approve-expand");
                            approvedBy = identity.Actor;
                            approvalSource = identity.ApprovalSource;
                            fromTaskId = explicitFromTaskId ?? identity.ParentTaskId ?? fromTaskId;
                        }
                    }
                }

                long? expectedRevision = BoardMcpToolDispatcher.ResolveExpectedRevision(args);
                bool suppressOfflineWake = _parentEscalationCoordinator is not null;
                var (revision, newlyAdded, notificationMessageId) = _governanceService.ApproveExpandScopeWithNotification(
                    taskId,
                    pendingId,
                    paths,
                    reason,
                    approvalText,
                    approvedBy,
                    approvalSource,
                    fromTaskId,
                    expectedRevision: expectedRevision,
                    allowExcludedOverride: allowExcludedOverride,
                    suppressOfflineWake: suppressOfflineWake);
                IReadOnlyList<string> pathsToHydrate = TaskGovernanceService.ResolvePathsToHydrateAfterExpand(
                    revision,
                    autoApproved: true,
                    newlyAdded);
                if (pathsToHydrate.Count > 0 && _vcsProvider is not null)
                {
                    TaskItem? t = _boardService.GetTaskDetail(taskId)?.Task;
                    if (t is not null)
                    {
                        await _vcsProvider.HydrateExpandedScopesAsync(t, pathsToHydrate, cancellationToken).ConfigureAwait(false);
                    }
                }

                bool workerWoken = false;
                if (_parentEscalationCoordinator is not null)
                {
                    workerWoken = await _parentEscalationCoordinator
                        .TryWakeWorkerAfterScopeApprovedAsync(taskId, revision, newlyAdded, notificationMessageId, cancellationToken)
                        .ConfigureAwait(false);
                }

                return new { revision, newlyAddedPaths = newlyAdded, workerWoken };
            }

            case "reject_expand":
            {
                long? pendingId = McpJsonArgReader.GetLong(args, "pendingRevisionId");
                string reason = McpJsonArgReader.GetString(args, "reason")
                    ?? McpJsonArgReader.GetString(args, "approvalText")
                    ?? string.Empty;
                long? explicitFromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId");
                long? fromTaskId = defaultTaskId.HasValue && defaultTaskId.Value == taskId
                    ? defaultTaskId.Value
                    : (explicitFromTaskId ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null));
                bool isHumanUiChannel = channel == ToolInvocationChannel.McpAppUi && !fromTaskId.HasValue;
                string rejectionSource = fromTaskId.HasValue
                    ? $"agent:parent_task:{fromTaskId.Value}"
                    : isHumanUiChannel
                        ? TaskGovernanceService.USER_UI_APPROVAL_SOURCE
                        : agentChannelSource;
                string rejectedBy = fromTaskId.HasValue
                    ? $"task:#{fromTaskId.Value}"
                    : isHumanUiChannel
                        ? "user"
                        : "agent";
                long? expectedRevision = BoardMcpToolDispatcher.ResolveExpectedRevision(args);
                TaskScopeRevision revision = _governanceService.RejectExpandScope(
                    taskId,
                    pendingId,
                    reason,
                    rejectedBy,
                    rejectionSource,
                    fromTaskId,
                    expectedRevision: expectedRevision);
                return new { revision };
            }

            case "record_review":
            {
                string rawVerdict = McpJsonArgReader.RequireString(args, "verdict");
                Enum_ReviewVerdict verdict = McpJsonArgReader.ParseEnum(rawVerdict, Enum_ReviewVerdict.None);
                string? baseRef = McpJsonArgReader.GetString(args, "baseRef");
                string? fingerprint = McpJsonArgReader.GetString(args, "candidateFingerprint")?.Trim();
                IReadOnlyDictionary<string, VcsFileEntry>? candidateFiles = null;
                if (_vcsProvider is not null)
                {
                    TaskItem t = _boardService.GetTaskDetail(taskId)?.Task
                        ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                    if (_boardService.Config.AutoStageInScopeChangesOnVerifyOrSubmit &&
                        _vcsProvider.Capabilities.SupportsAutoStageCommit &&
                        !string.IsNullOrWhiteSpace(t.WorktreePath) &&
                        Directory.Exists(t.WorktreePath))
                    {
                        IReadOnlyList<string> approvedExcludedExemptions = _governanceService.GetApprovedExcludedScopeExemptions(t.Id);
                        VcsPrepareCandidateResult prepResult = await _vcsProvider.PrepareCandidateAsync(
                            t,
                            commitSummary: null,
                            allowedScopes: t.AllowedScopes,
                            excludedScopes: t.ExcludedScopes,
                            approvedExcludedExemptions: approvedExcludedExemptions.Count > 0 ? approvedExcludedExemptions : null,
                            cancellationToken: cancellationToken).ConfigureAwait(false);
                        if (prepResult.AutoCommitted && !string.IsNullOrWhiteSpace(prepResult.Notice))
                        {
                            _boardService.AppendTaskNotice(taskId, prepResult.Notice);
                        }
                    }

                    VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(t, cancellationToken).ConfigureAwait(false);
                    string? snapCommit = snap.CommitOrRevision?.Trim();
                    bool matchesCommitHash = _vcsProvider.Capabilities.SupportsLocalCommit &&
                        !string.IsNullOrWhiteSpace(fingerprint) &&
                        !string.IsNullOrWhiteSpace(snapCommit) &&
                        (string.Equals(fingerprint, snapCommit, StringComparison.OrdinalIgnoreCase) ||
                         (fingerprint.Length >= 7 && snapCommit.StartsWith(fingerprint, StringComparison.OrdinalIgnoreCase)));
                    if (string.IsNullOrWhiteSpace(fingerprint) || matchesCommitHash)
                    {
                        fingerprint = snap.Fingerprint;
                    }
                    else if (!string.Equals(fingerprint, snap.Fingerprint, StringComparison.OrdinalIgnoreCase))
                    {
                        throw new ArgumentException($"candidateFingerprint ({fingerprint}) 与当前候选树指纹 ({snap.Fingerprint}) 及当前提交 ({snapCommit ?? "-"}) 均不匹配，请省略该参数由服务端自动绑定。");
                    }

                    candidateFiles = snap.Files;
                    if (string.IsNullOrWhiteSpace(baseRef))
                    {
                        baseRef = snap.BaselineId;
                    }
                }
                if (string.IsNullOrWhiteSpace(fingerprint))
                {
                    throw new ArgumentException("缺少 candidateFingerprint 且无法从工作区自动采集。");
                }
                IReadOnlyList<string>? findings = McpJsonArgReader.HasProperty(args, "findings")
                    ? McpJsonArgReader.GetStringList(args, "findings")
                    : null;
                string reviewer = (McpJsonArgReader.GetString(args, "reviewer") ?? "agent").Trim();
                if (string.IsNullOrWhiteSpace(reviewer))
                {
                    reviewer = "agent";
                }

                // 安全约束：严禁外部 CLI/MCP 调用方冒充服务端内部受信任评审人标识（防绕过独立 Diff 审查与 Stage 3 Policy）。
                if (TaskDeliveryGateService.IsReservedSystemReviewerIdentity(reviewer))
                {
                    throw new GovernanceGateException(
                        "REVIEWER_IDENTITY_RESERVED",
                        taskId,
                        $"安全门禁拦截：外部 record_review 禁止冒用保留系统评审人标识 '{reviewer}'（独立审查由服务端自动签发）。");
                }

                // 安全约束：CLI/MCP 通道始终钳制 reviewerRole 为 "agent"，人工与独立审阅由服务端/看板 UI 签发。
                string? reportContent = McpJsonArgReader.GetString(args, "reportContent")
                    ?? McpJsonArgReader.GetString(args, "summary");
                return _governanceService.RecordReview(
                    taskId,
                    verdict,
                    baseRef,
                    fingerprint,
                    candidateFiles,
                    McpJsonArgReader.GetString(args, "reportPath"),
                    reportContent,
                    findings,
                    reviewer,
                    reviewerRole: "agent");
            }

            case "record_parent_audit":
            {
                string rawVerdict = McpJsonArgReader.RequireString(args, "verdict");
                Enum_ReviewVerdict verdict = McpJsonArgReader.ParseEnum(rawVerdict, Enum_ReviewVerdict.None);
                string auditorId = McpJsonArgReader.GetString(args, "auditorId")
                    ?? McpJsonArgReader.GetString(args, "reviewer")
                    ?? string.Empty;
                if (string.IsNullOrWhiteSpace(auditorId))
                {
                    throw new ArgumentException("记录父单独立审计轮次必须提供唯一的独立审查子代理标识（auditorId）。");
                }

                TaskDetailSnapshot detail = _boardService.GetTaskDetail(taskId)
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");
                string? parentCandidateFingerprint = null;
                string? auditedCommitHash = McpJsonArgReader.GetString(args, "auditedCommitHash");
                if (!string.IsNullOrWhiteSpace(detail.Task.WorktreePath) && _vcsProvider is not null)
                {
                    VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(detail.Task, cancellationToken).ConfigureAwait(false);
                    if (!string.IsNullOrWhiteSpace(snap.Fingerprint))
                    {
                        parentCandidateFingerprint = snap.Fingerprint;
                    }
                    if (string.IsNullOrWhiteSpace(auditedCommitHash) && !string.IsNullOrWhiteSpace(snap.CommitOrRevision))
                    {
                        auditedCommitHash = snap.CommitOrRevision;
                    }
                }
                if (string.IsNullOrWhiteSpace(auditedCommitHash) && _vcsProvider is not null)
                {
                    auditedCommitHash = await _vcsProvider.GetBaselineIdAsync(refreshRemote: false, cancellationToken).ConfigureAwait(false);
                }
                if (string.IsNullOrWhiteSpace(auditedCommitHash))
                {
                    auditedCommitHash = detail.Subtasks
                        .Where(s => s.Status == Enum_TaskStatus.Done && !string.IsNullOrWhiteSpace(s.MergedCommitHash))
                        .OrderBy(s => s.CompletedAtUtc ?? s.UpdatedAtUtc)
                        .Select(s => s.MergedCommitHash)
                        .LastOrDefault();
                }

                string? summary = McpJsonArgReader.GetString(args, "summary");
                IReadOnlyList<string>? findings = McpJsonArgReader.HasProperty(args, "findings")
                    ? McpJsonArgReader.GetStringList(args, "findings")
                    : null;
                string? reportPath = McpJsonArgReader.GetString(args, "reportPath");
                string? reportContent = McpJsonArgReader.GetString(args, "reportContent");

                TaskParentAuditRound round = _governanceService.RecordParentAuditRound(
                    detail.Task,
                    detail.Subtasks,
                    verdict,
                    auditorId,
                    auditorRole: "independent_subagent",
                    parentCandidateFingerprint: parentCandidateFingerprint,
                    summary: summary,
                    findings: findings,
                    reportPath: reportPath,
                    reportContent: reportContent,
                    auditedCommitHash: auditedCommitHash);
                int maxRounds = Math.Max(1, _boardService.Config.MaxParentAuditRounds);
                bool auditRoundCapReached = round.RoundNumber >= maxRounds;
                bool autoConvergedAtCap = auditRoundCapReached &&
                    verdict == Enum_ReviewVerdict.NeedsChanges &&
                    round.Verdict == Enum_ReviewVerdict.Passed;
                bool escalatedToHuman = round.Verdict == Enum_ReviewVerdict.Blocked;
                bool supportsLocalCommit = _vcsProvider?.Capabilities.SupportsLocalCommit
                    ?? (_boardService.Config.VcsKind == Enum_VcsKind.Git);
                string incrementalDiffHint = supportsLocalCommit
                    ? (string.IsNullOrWhiteSpace(round.AuditedCommitHash)
                        ? "最新提交"
                        : $"git diff {round.AuditedCommitHash[..Math.Min(12, round.AuditedCommitHash.Length)]}..HEAD")
                    : $"相对上轮基线（{(string.IsNullOrWhiteSpace(round.AuditedCommitHash) ? "上轮快照" : round.AuditedCommitHash[..Math.Min(12, round.AuditedCommitHash.Length)])}）的增量改动（非 Git 模式无需 git 命令）";

                string nextStepHint = round.Verdict == Enum_ReviewVerdict.Passed
                    ? (autoConvergedAtCap
                        ? $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限且无真 [P0] 阻塞项，非 [P0] 建议已降级为 [Nit] 记入审计报告并自动收敛放行 Passed。现在可进行父单收尾（`agentboard complete` 或 `agentboard submit`）。"
                        : "独立审计已达成共识。现在可进行父单收尾（如按需编写 Walkthrough，并执行 `agentboard complete` 或 `agentboard submit` 关闭父单）。")
                    : escalatedToHuman
                        ? (auditRoundCapReached
                            ? $"第 {round.RoundNumber}/{maxRounds} 轮独立审计已达上限且存在未解真 [P0] 阻塞项（阻塞项={round.BlockingFindingsCount}），已自动暂停（Failed）并升级人工拍板，物理禁止进入第 {round.RoundNumber + 1} 轮无限循环。"
                            : $"第 {round.RoundNumber}/{maxRounds} 轮独立审计被标为 Blocked（阻塞项={round.BlockingFindingsCount}），已自动暂停（Failed）并升级人工拍板。")
                        : $"第 {round.RoundNumber}/{maxRounds} 轮审计未达成共识（{round.Verdict}，阻塞项={round.BlockingFindingsCount}）。请由父单修正阻塞问题（[收尾] 改代码跑全量测试请走 `agentboard test run --wait` 托管队列），修正后执行 `agentboard audit run {taskId}` 或派遣新的独立子代理仅针对增量改动（{incrementalDiffHint}）复审。";
                return new
                {
                    auditRound = round,
                    round.RoundNumber,
                    maxRounds,
                    verdict = round.Verdict.ToString(),
                    originalVerdict = verdict.ToString(),
                    consensusReached = round.Verdict == Enum_ReviewVerdict.Passed,
                    autoConvergedAtCap,
                    escalatedToHuman,
                    round.AggregateFingerprint,
                    round.ParentCandidateFingerprint,
                    round.AuditedCommitHash,
                    round.BlockingFindingsCount,
                    auditRoundCapReached,
                    nextStepHint
                };
            }

            case "run_parent_audit":
            {
                if (_parentAuditService is null)
                {
                    throw new InvalidOperationException("托管父单独立审计服务未启用，可降级为手工派遣独立子代理后调用 record_parent_audit。");
                }

                ParentIndependentAuditResult result = await _parentAuditService
                    .RunAuditRoundAsync(taskId, cancellationToken)
                    .ConfigureAwait(false);
                return new
                {
                    result.Succeeded,
                    auditRound = result.AuditRound,
                    result.RoundNumber,
                    result.MaxRounds,
                    verdict = result.Verdict.ToString(),
                    originalVerdict = result.OriginalVerdict.ToString(),
                    result.ConsensusReached,
                    result.AutoConvergedAtCap,
                    result.EscalatedToHuman,
                    result.FailureCode,
                    result.AuditorId,
                    result.SessionId,
                    result.BlockingFindingsCount,
                    result.Findings,
                    result.Summary,
                    result.ReportPath,
                    result.AuditedCommitHash,
                    result.AggregateFingerprint,
                    result.NextStepHint
                };
            }

            case "export_report":
            {
                if (_reportExportService is null)
                {
                    throw new InvalidOperationException("报告导出服务未启用。");
                }
                string? outputPath = McpJsonArgReader.GetString(args, "outputPath");
                bool writeSkeleton = McpJsonArgReader.GetBool(args, "writeWalkthroughSkeleton") ?? false;
                var (reportFile, walkthroughFile) = _reportExportService.ExportReport(taskId, outputPath, writeSkeleton);
                return new { reportFile, walkthroughSkeletonFile = walkthroughFile };
            }

            case "grant_scale_waiver":
            {
                string reason = McpJsonArgReader.RequireString(args, "reason");
                string? candidateFingerprint = McpJsonArgReader.GetString(args, "candidateFingerprint");
                int? maxAddedTestMethods = McpJsonArgReader.GetInt(args, "maxAddedTestMethods");
                int? maxAddedTestLines = McpJsonArgReader.GetInt(args, "maxAddedTestLines");
                int? maxTotalAddedTestFiles = McpJsonArgReader.GetInt(args, "maxTotalAddedTestFiles");
                bool allowUnbounded = McpJsonArgReader.GetBool(args, "allowUnbounded") ?? false;
                long? explicitFromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId");
                long? fromTaskId = defaultTaskId.HasValue && defaultTaskId.Value == taskId
                    ? defaultTaskId.Value
                    : (explicitFromTaskId ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null));
                string approvalSource = fromTaskId.HasValue ? $"agent:parent_task:{fromTaskId.Value}" : agentChannelSource;
                string grantedBy = fromTaskId.HasValue ? $"task:#{fromTaskId.Value}" : agentChannelSource;
                TaskScaleWaiver waiver = _governanceService.GrantScaleWaiver(
                    taskId,
                    reason,
                    grantedBy,
                    candidateFingerprint,
                    maxAddedTestMethods,
                    maxAddedTestLines,
                    maxTotalAddedTestFiles,
                    allowUnbounded,
                    approvalSource,
                    callerFromTaskId: fromTaskId);
                return new { waiver };
            }

            case "retry_child":
            {
                string? reason = McpJsonArgReader.GetString(args, "reason")
                    ?? McpJsonArgReader.GetString(args, "approvalText")
                    ?? McpJsonArgReader.GetString(args, "summary");
                string? instruction = McpJsonArgReader.GetString(args, "instruction")
                    ?? McpJsonArgReader.GetString(args, "summary")
                    ?? McpJsonArgReader.GetString(args, "approvalText");
                string? rawRetryMode = McpJsonArgReader.GetString(args, "retryMode")
                    ?? McpJsonArgReader.GetString(args, "workflowRetryMode");
                Enum_WorkflowRetryMode retryMode = WorkflowRetryModeParser.ParseOrDefault(rawRetryMode, "retryMode");
                long? explicitFromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId");
                long? fromTaskId = defaultTaskId.HasValue && defaultTaskId.Value == taskId
                    ? defaultTaskId.Value
                    : (explicitFromTaskId ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 ? defaultTaskId.Value : null));
                long? expectedRevision = BoardMcpToolDispatcher.ResolveExpectedRevision(args);

                ParentChildRetryOutcome outcome = await ParentChildRetryService.ExecuteAsync(
                    _boardService,
                    _coordinator,
                    _messageService,
                    new ParentChildRetryRequest
                    {
                        TaskId = taskId,
                        FromTaskId = fromTaskId,
                        Reason = reason,
                        Instruction = instruction,
                        RetryMode = retryMode,
                        ExpectedRevision = expectedRevision,
                        AllowUiBypassParentCheck = channel == ToolInvocationChannel.McpAppUi,
                        ActorChannelSource = agentChannelSource,
                        RevisionOperationName = "retry_child",
                        IncludeReasonInEventDetail = false
                    },
                    cancellationToken).ConfigureAwait(false);

                ParentChildRetryResult retryResult = outcome.EnsureSucceededOrThrow();
                return new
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
            }

            case "reopen_task":
            {
                if (channel != ToolInvocationChannel.McpAppUi &&
                    string.Equals(callContext.Role, ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
                {
                    throw new GovernanceGateException(
                        "CLI_ROLE_FORBIDDEN",
                        taskId,
                        "角色 'worker' 禁止执行 reopen_task 原单重开；仅允许父单编排会话、运维角色或人工 UI 执行。");
                }

                string? reason = McpJsonArgReader.GetString(args, "reason")
                    ?? McpJsonArgReader.GetString(args, "summary")
                    ?? McpJsonArgReader.GetString(args, "approvalText");
                bool resumePreviousSession = McpJsonArgReader.GetBool(args, "resumePreviousSession") ?? true;
                long? explicitFromTaskId = McpJsonArgReader.GetLong(args, "fromTaskId");
                long? fromTaskId = explicitFromTaskId ?? (defaultTaskId.HasValue && defaultTaskId.Value > 0 && defaultTaskId.Value != taskId ? defaultTaskId.Value : null);
                long? expectedRevision = BoardMcpToolDispatcher.ResolveExpectedRevision(args);

                TaskItem targetTask = _boardService.GetTaskDetail(taskId)?.Task
                    ?? throw new KeyNotFoundException($"找不到工单 #{taskId}。");

                if (channel != ToolInvocationChannel.McpAppUi)
                {
                    if (defaultTaskId.HasValue && defaultTaskId.Value == taskId)
                    {
                        throw new GovernanceGateException(
                            "GOVERNANCE_GATE",
                            taskId,
                            $"禁止工单 #{taskId} 自我调用 reopen_task；须由父单或外部编排/人工发起原单重开。");
                    }

                    if (fromTaskId.HasValue &&
                        targetTask.ParentTaskId.HasValue &&
                        fromTaskId.Value != targetTask.ParentTaskId.Value)
                    {
                        throw new GovernanceGateException(
                            "GOVERNANCE_GATE",
                            taskId,
                            $"工单 #{taskId} 归属父单 #{targetTask.ParentTaskId.Value}，禁止非归属工单 #{fromTaskId.Value} 执行原单重开。");
                    }
                }

                string actor = channel == ToolInvocationChannel.McpAppUi
                    ? "user:ui"
                    : (fromTaskId.HasValue ? $"parent:#{fromTaskId.Value} ({agentChannelSource})" : agentChannelSource);

                TaskItem reopened = await _coordinator.ReopenTaskAsync(
                    taskId,
                    reason: reason ?? string.Empty,
                    resumePreviousSession: resumePreviousSession,
                    fromTaskId: fromTaskId,
                    expectedRevision: expectedRevision,
                    actor: actor,
                    cancellationToken: cancellationToken).ConfigureAwait(false);

                return new
                {
                    taskId = reopened.Id,
                    parentTaskId = reopened.ParentTaskId,
                    revision = reopened.Revision,
                    status = reopened.Status.ToString(),
                    reopenCount = reopened.ReopenCount,
                    reopenReason = reopened.ReopenReason,
                    reopenResumeSessionId = reopened.ReopenResumeSessionId,
                    previousMergedCommits = reopened.PreviousMergedCommits
                };
            }

            default:
                throw new ArgumentException($"不支持的治理操作：{action}。");
        }
    }

    private static bool ShouldEnforceOrchestratorGuardForApproveExpand(
        TaskItem targetTask,
        TaskItem? parentTask,
        IReadOnlyList<TaskItem> allTasks,
        string? repositoryRoot,
        McpToolCallContext callContext)
    {
        if (string.Equals(callContext.Role?.Trim(), ProtocolConsts.ROLE_WORKER, StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        if (!string.IsNullOrWhiteSpace(callContext.CallerSessionId)
            || !string.IsNullOrWhiteSpace(callContext.OrchestratorToken))
        {
            return true;
        }

        if (!string.IsNullOrWhiteSpace(callContext.CallerCwd))
        {
            if (OrchestratorAccessGuard.IsInsideIsolatedWorktree(callContext.CallerCwd, targetTask.WorktreePath, repositoryRoot))
            {
                return true;
            }

            foreach (TaskItem item in allTasks)
            {
                if (item.Id == targetTask.Id || item.Id == parentTask?.Id)
                {
                    continue;
                }

                if (OrchestratorAccessGuard.IsInsideIsolatedWorktree(callContext.CallerCwd, item.WorktreePath, repositoryRoot))
                {
                    return true;
                }
            }
        }

        return TaskOrParentHasOrchestratorBinding(targetTask, parentTask);
    }

    internal static bool TaskOrParentHasOrchestratorBinding(TaskItem targetTask, TaskItem? parentTask)
    {
        if (!string.IsNullOrWhiteSpace(targetTask.CreatorSessionId))
        {
            return true;
        }

        if (parentTask is null)
        {
            return false;
        }

        if (!string.IsNullOrWhiteSpace(parentTask.SessionId)
            || !string.IsNullOrWhiteSpace(parentTask.CreatorSessionId))
        {
            return true;
        }

        if (parentTask.SessionRecords is { Count: > 0 })
        {
            foreach (TaskSessionRecord rec in parentTask.SessionRecords)
            {
                if (!string.IsNullOrWhiteSpace(rec.SessionId)
                    && OrchestratorAccessGuard.IsOrchestratorSessionRecordPurpose(rec.Purpose))
                {
                    return true;
                }
            }
        }

        return false;
    }
}
