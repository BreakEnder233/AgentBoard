using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

public sealed record WorkflowGovernanceBridgeOutcome(
    string? CandidateFingerprint = null,
    string? ResolvedVerdict = null,
    string? ResolvedArtifactPath = null,
    string? Notice = null);

/// <summary>
/// 工单交付与治理门禁统一服务：
/// 1) 将 CheckTaskVerifiedForSubmitAsync 下沉供 SubmitTaskDeliverableAsync 统一调用（MCP/HTTP/Workflow 共用同一门禁）；
/// 2) 启动 task_bound 工作流前的治理策略兼容性预检；
/// 3) 执行工作流步骤的 governanceBridge（SubmitPlan/UpdatePlan/RecordReview/RecordParentAudit），
///    自动更新 PlanDocPath/PlanSummary/ProposedScopes、RecordReview 与 RecordParentAuditRound。
/// </summary>
public sealed class TaskDeliveryGateService
{
    private readonly TaskBoardService _boardService;
    private readonly TaskGovernanceService? _governanceService;
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly TaskStorageService? _storageService;

    public TaskDeliveryGateService(
        TaskBoardService boardService,
        IVcsWorkspaceProvider vcsProvider,
        TaskGovernanceService? governanceService = null,
        TestExecutionQueueService? testQueueService = null,
        TaskStorageService? storageService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _governanceService = governanceService;
        _testQueueService = testQueueService;
        _storageService = storageService;
    }

    public async Task<SubmitTestVerificationCheckResult> CheckSubmitTestVerificationAsync(
        TaskItem task,
        bool skipTestCheck,
        CancellationToken cancellationToken)
    {
        if (skipTestCheck || _testQueueService is null || !_boardService.Config.RequireTestBeforeSubmit)
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        return await _testQueueService
            .CheckTaskVerifiedForSubmitAsync(task, cancellationToken)
            .ConfigureAwait(false);
    }

    public async Task EnsureSubmitTestVerificationAsync(
        TaskItem task,
        bool skipTestCheck,
        CancellationToken cancellationToken)
    {
        SubmitTestVerificationCheckResult check = await CheckSubmitTestVerificationAsync(task, skipTestCheck, cancellationToken)
            .ConfigureAwait(false);
        if (!check.IsAllowed)
        {
            string preset = string.IsNullOrWhiteSpace(check.RecommendedPreset)
                ? BoardCoreConsts.VERIFY_PRESET_DEFAULT
                : check.RecommendedPreset;
            throw new GovernanceGateException(
                "TEST_VERIFICATION_REQUIRED",
                task.Id,
                check.BlockReason ?? $"工单 #{task.Id} 当前代码树尚未通过托管测试验证，禁止提交交付。",
                candidateFingerprint: check.HeadTreeHash,
                suggestedActions: [$"board_run_tests(taskId={task.Id}, verifyPreset=\"{preset}\")"]);
        }
    }

    /// <summary>
    /// 启动 task_bound 工作流前的治理策略兼容性预检，提前暴露会导致交付必败的策略冲突。
    /// </summary>
    public IReadOnlyList<WorkflowDiagnostic> ValidateWorkflowGovernanceCompatibility(
        TaskDetailSnapshot detail,
        CompiledWorkflowGraph graph)
    {
        ArgumentNullException.ThrowIfNull(detail);
        ArgumentNullException.ThrowIfNull(graph);

        List<WorkflowDiagnostic> diagnostics = [];
        TaskItem task = detail.Task;
        bool hasCodeDeliver = graph.Steps.Any(s =>
            s.Kind == WorkflowStepKind.Deliver
            && s.DeliverMode is WorkflowDeliverMode.Auto or WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly);

        if (hasCodeDeliver)
        {
            if (_boardService.Config.ReviewPolicy == Enum_ReviewPolicy.Agent)
            {
                bool hasReviewBridge = graph.Steps.Any(s =>
                    s.Kind == WorkflowStepKind.Agent
                    && s.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit);
                if (!hasReviewBridge)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WORKFLOW_GOVERNANCE_REVIEW_BRIDGE_MISSING",
                        $"仓库评审策略为 Agent，但工作流 '{graph.WorkflowId}' 包含代码交付节点却缺少 governanceBridge=record_review/record_parent_audit 步骤。"));
                }
            }
            else if (_boardService.Config.ReviewPolicy == Enum_ReviewPolicy.RequiredHuman)
            {
                bool hasHumanApproval = graph.Steps.Any(s => s.Kind == WorkflowStepKind.Approval);
                if (!hasHumanApproval)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WORKFLOW_GOVERNANCE_HUMAN_REVIEW_REQUIRED",
                        $"仓库评审策略为 RequiredHuman，但工作流 '{graph.WorkflowId}' 包含代码交付节点却缺少人工审批（approval）节点。"));
                }
            }

            bool skipTestPreset = string.Equals(task.VerifyPreset, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase)
                || string.Equals(task.VerifyPreset, "docs-only", StringComparison.OrdinalIgnoreCase);
            if (_boardService.Config.RequireTestBeforeSubmit && !skipTestPreset)
            {
                bool hasTestQueueVerify = graph.Steps.Any(s =>
                    s.Kind == WorkflowStepKind.Verify && s.VerifyMode == WorkflowVerifyMode.TestQueue);
                if (!hasTestQueueVerify)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WORKFLOW_GOVERNANCE_TEST_VERIFY_MISSING",
                        $"仓库已开启 RequireTestBeforeSubmit，但工作流 '{graph.WorkflowId}' 包含代码交付节点却缺少 verify(mode: test_queue) 托管测试节点。"));
                }
            }

            if (_boardService.Config.ScopeEnforcement == Enum_ScopeEnforcementMode.RequireScope
                && task.AllowedScopes.Count == 0)
            {
                bool canDeclareAndApproveScopes =
                    graph.Steps.Any(s => s.Kind == WorkflowStepKind.Agent
                        && s.GovernanceBridge is WorkflowGovernanceBridge.SubmitPlan or WorkflowGovernanceBridge.UpdatePlan)
                    && graph.Steps.Any(s => s.Kind == WorkflowStepKind.Approval);
                if (!canDeclareAndApproveScopes)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WORKFLOW_GOVERNANCE_SCOPE_REQUIRED",
                        $"仓库已开启 RequireScope，工单 #{task.Id} 未声明 AllowedScopes 且工作流 '{graph.WorkflowId}' 缺少方案提交与审批授权节点。"));
                }
            }
        }

        if (_boardService.Config.RequireParentAuditRound
            && TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks)
            && graph.Steps.Any(s => s.Kind == WorkflowStepKind.Deliver))
        {
            bool hasParentAuditBridge = graph.Steps.Any(s =>
                s.Kind == WorkflowStepKind.Agent && s.GovernanceBridge == WorkflowGovernanceBridge.RecordParentAudit);
            if (!hasParentAuditBridge)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "WORKFLOW_GOVERNANCE_PARENT_AUDIT_MISSING",
                    $"仓库已开启 RequireParentAuditRound 且工单 #{task.Id} 存在有效子单，但工作流 '{graph.WorkflowId}' 缺少 governanceBridge=record_parent_audit 步骤。"));
            }
        }

        return diagnostics;
    }

    /// <summary>
    /// 在工作流 Agent 步骤完成时自动执行 governanceBridge（SubmitPlan/UpdatePlan/RecordReview/RecordParentAudit）。
    /// </summary>
    public async Task<WorkflowGovernanceBridgeOutcome> ApplyGovernanceBridgeAsync(
        TaskDetailSnapshot detail,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord execution,
        CompiledWorkflowStep step,
        ComposedWorkflowStepPrompt composedPrompt,
        WorkflowAdvanceRequest request,
        CancellationToken cancellationToken)
    {
        if (!WorkflowGuardEvaluator.IsGovernanceBridgeEnabled(step, composedPrompt.TemplateContext))
        {
            return new WorkflowGovernanceBridgeOutcome();
        }

        return step.GovernanceBridge switch
        {
            WorkflowGovernanceBridge.SubmitPlan or WorkflowGovernanceBridge.UpdatePlan =>
                ApplyPlanBridge(detail, step, composedPrompt, request),

            WorkflowGovernanceBridge.RecordReview =>
                await ApplyRecordReviewBridgeAsync(detail, run, execution, step, composedPrompt, request, cancellationToken)
                    .ConfigureAwait(false),

            WorkflowGovernanceBridge.RecordParentAudit =>
                await ApplyRecordParentAuditBridgeAsync(detail, run, execution, step, composedPrompt, request, cancellationToken)
                    .ConfigureAwait(false),

            _ => new WorkflowGovernanceBridgeOutcome()
        };
    }

    private WorkflowGovernanceBridgeOutcome ApplyPlanBridge(
        TaskDetailSnapshot detail,
        CompiledWorkflowStep step,
        ComposedWorkflowStepPrompt composedPrompt,
        WorkflowAdvanceRequest request)
    {
        TaskItem task = detail.Task;
        string? rawPlanPath = FirstNonEmpty(
            request.ArtifactPath,
            TryFindArtifactByRole(request.Artifacts, "plan"),
            composedPrompt.RenderedOutputs.FirstOrDefault(o => string.Equals(o.Role, "plan", StringComparison.OrdinalIgnoreCase))?.Path,
            composedPrompt.RenderedOutputs.FirstOrDefault()?.Path,
            task.PlanDocPath);

        string? normalizedPlanPath = null;
        if (!string.IsNullOrWhiteSpace(rawPlanPath))
        {
            normalizedPlanPath = _storageService?.TryNormalizeTaskStoragePath(task.Id, rawPlanPath) ?? rawPlanPath.Trim();
        }

        string? resolvedSummary = FirstNonEmpty(request.Summary, request.Output, task.PlanSummary);
        List<string>? proposedScopes = ParseProposedScopes(request.Fields);

        if (proposedScopes is null && (step.PreserveProposedScopes || step.GovernanceBridge == WorkflowGovernanceBridge.UpdatePlan))
        {
            IReadOnlyList<string>? existingFromGov = _governanceService?
                .GetGovernanceDetail(task.Id)
                .PlanVersions
                .OrderByDescending(v => v.Version)
                .FirstOrDefault()?
                .ProposedScopes;

            if (existingFromGov is { Count: > 0 })
            {
                proposedScopes = [.. existingFromGov];
            }
            else if (task.AllowedScopes.Count > 0)
            {
                proposedScopes = [.. task.AllowedScopes];
            }
        }

        _boardService.ExecuteWorkflowTaskTransaction(repo =>
        {
            TaskItem current = repo.GetTask(task.Id)
                ?? throw new KeyNotFoundException($"找不到工单 #{task.Id}。");
            DateTimeOffset now = DateTimeOffset.UtcNow;

            if (!string.IsNullOrWhiteSpace(normalizedPlanPath))
            {
                current.PlanDocPath = normalizedPlanPath;
            }

            if (!string.IsNullOrWhiteSpace(resolvedSummary))
            {
                current.PlanSummary = resolvedSummary;
            }

            current.UpdatedAtUtc = now;

            if (_governanceService is not null)
            {
                _governanceService.RecordPlanVersionUnderTransaction(
                    current,
                    current.PlanSummary ?? resolvedSummary ?? $"工作流步骤 '{step.Id}' 方案更新",
                    current.PlanDocPath,
                    proposedScopes,
                    request.SessionId ?? current.SessionId);
            }

            repo.UpdateTask(current);
            repo.AppendEvent(
                current.Id,
                Enum_EventKind.SystemNotice,
                $"工作流步骤 '{step.Id}' 已通过 governanceBridge({step.GovernanceBridge}) 同步方案元数据（版本 v{current.CurrentPlanVersion}）。",
                $"PlanDocPath={current.PlanDocPath ?? "-"}; ProposedScopes={proposedScopes?.Count ?? 0}");
        }, $"workflow_plan_bridged:{task.Id}");

        return new WorkflowGovernanceBridgeOutcome(
            ResolvedArtifactPath: normalizedPlanPath,
            Notice: $"已同步方案元数据（PlanDocPath={normalizedPlanPath ?? "-"}）。");
    }

    private async Task<WorkflowGovernanceBridgeOutcome> ApplyRecordReviewBridgeAsync(
        TaskDetailSnapshot detail,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord execution,
        CompiledWorkflowStep step,
        ComposedWorkflowStepPrompt composedPrompt,
        WorkflowAdvanceRequest request,
        CancellationToken cancellationToken)
    {
        TaskItem task = detail.Task;
        string? candidateFingerprint = await ResolveCandidateFingerprintAsync(task, request.CandidateFingerprint, cancellationToken)
            .ConfigureAwait(false);

        (string? reportRelPath, string? reportContent) = ResolveArtifactContent(
            run.StorageDirPath,
            FirstNonEmpty(
                request.ArtifactPath,
                TryFindArtifactByRole(request.Artifacts, "review"),
                composedPrompt.RenderedOutputs.FirstOrDefault(o => string.Equals(o.Role, "review", StringComparison.OrdinalIgnoreCase))?.Path,
                composedPrompt.RenderedOutputs.FirstOrDefault()?.Path));

        string? rawVerdict = FirstNonEmpty(
            request.Verdict,
            TryGetField(request.Fields, "verdict"),
            WorkflowGuardEvaluator.ExtractVerdict(reportContent, "verdict"),
            WorkflowGuardEvaluator.ExtractVerdict(request.Output, "verdict"),
            WorkflowGuardEvaluator.ExtractVerdict(request.Summary, "verdict"));

        Enum_ReviewVerdict reviewVerdict = ParseReviewVerdict(rawVerdict, request.Succeeded);
        List<string>? findings = ParseStringListField(request.Fields, "findings");

        if (_governanceService is not null && !string.IsNullOrWhiteSpace(candidateFingerprint))
        {
            string? normalizedReportPath = !string.IsNullOrWhiteSpace(reportRelPath)
                ? (_storageService?.TryNormalizeTaskStoragePath(task.Id, reportRelPath) ?? reportRelPath)
                : null;
            VcsCandidateSnapshot? candidateSnapshot = null;
            if (await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
            {
                try
                {
                    candidateSnapshot = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
                }
                catch
                {
                    // 仅用于附带候选文件清单，不影响评审结论落库。
                }
            }

            _governanceService.RecordReview(
                task.Id,
                reviewVerdict,
                baseRef: candidateSnapshot?.BaselineId ?? task.BaselineCommitHash,
                candidateFingerprint: candidateFingerprint,
                candidateFiles: candidateSnapshot?.Files,
                reportPath: normalizedReportPath,
                reportContent: null,
                findings: findings,
                reviewer: $"workflow:{step.Id}:{execution.ExecutionId}",
                reviewerRole: "agent");
        }

        return new WorkflowGovernanceBridgeOutcome(
            CandidateFingerprint: candidateFingerprint,
            ResolvedVerdict: rawVerdict ?? reviewVerdict.ToString(),
            ResolvedArtifactPath: reportRelPath,
            Notice: $"已桥接评审记录：{reviewVerdict}（fingerprint={candidateFingerprint ?? "-"}）。");
    }

    private async Task<WorkflowGovernanceBridgeOutcome> ApplyRecordParentAuditBridgeAsync(
        TaskDetailSnapshot detail,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord execution,
        CompiledWorkflowStep step,
        ComposedWorkflowStepPrompt composedPrompt,
        WorkflowAdvanceRequest request,
        CancellationToken cancellationToken)
    {
        TaskItem task = detail.Task;
        string? candidateFingerprint = await ResolveCandidateFingerprintAsync(task, request.CandidateFingerprint, cancellationToken)
            .ConfigureAwait(false);

        (string? reportRelPath, string? reportContent) = ResolveArtifactContent(
            run.StorageDirPath,
            FirstNonEmpty(
                request.ArtifactPath,
                TryFindArtifactByRole(request.Artifacts, "review"),
                composedPrompt.RenderedOutputs.FirstOrDefault()?.Path));

        string? rawVerdict = FirstNonEmpty(
            request.Verdict,
            TryGetField(request.Fields, "verdict"),
            WorkflowGuardEvaluator.ExtractVerdict(reportContent, "verdict"),
            WorkflowGuardEvaluator.ExtractVerdict(request.Output, "verdict"),
            WorkflowGuardEvaluator.ExtractVerdict(request.Summary, "verdict"));

        Enum_ReviewVerdict reviewVerdict = ParseReviewVerdict(rawVerdict, request.Succeeded);
        List<string>? findings = ParseStringListField(request.Fields, "findings");

        VcsCandidateSnapshot? activeSnap = null;
        string? activeWorktreeCommit = null;
        if (!string.IsNullOrWhiteSpace(task.WorktreePath) &&
            await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            try
            {
                activeSnap = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
                if (!string.IsNullOrWhiteSpace(activeSnap.CommitOrRevision))
                {
                    activeWorktreeCommit = activeSnap.CommitOrRevision;
                }
            }
            catch
            {
                // 忽略工作区 commit 抓取失败，继续回退到基线/子单提交哈希。
            }
        }

        string? normalizedReportPath = !string.IsNullOrWhiteSpace(reportRelPath)
            ? (_storageService?.TryNormalizeTaskStoragePath(task.Id, reportRelPath) ?? reportRelPath)
            : null;
        string auditorId = TryGetField(request.Fields, "auditorId")
            ?? $"wf-{run.RunId}-{execution.ExecutionId}";

        if (_governanceService is not null && TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks))
        {
            string? baselineCommit = await _vcsProvider.GetBaselineIdAsync(refreshRemote: false, cancellationToken).ConfigureAwait(false);
            string? latestSubtaskCommit = detail.Subtasks
                .Where(s => s.Status == Enum_TaskStatus.Done && !string.IsNullOrWhiteSpace(s.MergedCommitHash))
                .OrderBy(s => s.CompletedAtUtc ?? s.UpdatedAtUtc)
                .Select(s => s.MergedCommitHash)
                .LastOrDefault();
            string? auditedCommitHash = FirstNonEmpty(
                TryGetField(request.Fields, "auditedCommitHash"),
                activeWorktreeCommit,
                baselineCommit,
                latestSubtaskCommit);
            _governanceService.RecordParentAuditRound(
                task,
                detail.Subtasks,
                reviewVerdict,
                auditorId: auditorId,
                auditorRole: "independent_subagent",
                parentCandidateFingerprint: candidateFingerprint,
                summary: FirstNonEmpty(request.Summary, $"工作流父单独立审计步骤 '{step.Id}' 结论：{reviewVerdict}"),
                findings: findings,
                reportPath: normalizedReportPath,
                auditedCommitHash: auditedCommitHash);
        }

        if (_governanceService is not null &&
            activeSnap is not null &&
            !string.IsNullOrWhiteSpace(candidateFingerprint) &&
            _boardService.Config.ReviewPolicy != Enum_ReviewPolicy.None)
        {
            _governanceService.RecordReview(
                task.Id,
                reviewVerdict,
                baseRef: FirstNonEmpty(activeSnap.BaselineId, task.BaselineCommitHash),
                candidateFingerprint: candidateFingerprint,
                candidateFiles: activeSnap.Files,
                reportPath: normalizedReportPath,
                reportContent: null,
                findings: findings,
                reviewer: auditorId,
                reviewerRole: "independent_subagent");
        }

        return new WorkflowGovernanceBridgeOutcome(
            CandidateFingerprint: candidateFingerprint,
            ResolvedVerdict: rawVerdict ?? reviewVerdict.ToString(),
            ResolvedArtifactPath: reportRelPath,
            Notice: $"已桥接父单独立审计记录：{reviewVerdict}。");
    }

    private async Task<string?> ResolveCandidateFingerprintAsync(
        TaskItem task,
        string? explicitFingerprint,
        CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(explicitFingerprint))
        {
            return explicitFingerprint.Trim();
        }

        if (!await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            return null;
        }

        try
        {
            VcsCandidateSnapshot snap = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
            return string.IsNullOrWhiteSpace(snap.Fingerprint) ? null : snap.Fingerprint.Trim();
        }
        catch
        {
            return null;
        }
    }

    private static (string? RelPath, string? Content) ResolveArtifactContent(string? storageDir, string? relPath)
    {
        if (string.IsNullOrWhiteSpace(relPath))
        {
            return (null, null);
        }

        string trimmed = relPath.Trim();
        if (string.IsNullOrWhiteSpace(storageDir))
        {
            return (trimmed, null);
        }

        if (!WorkflowLibraryStore.TryResolveSandboxedPath(storageDir, trimmed, out string? fullPath, out string? pathErr)
            || fullPath is null)
        {
            throw new InvalidOperationException(
                $"[ARTIFACT_SANDBOX_VIOLATION] {pathErr ?? $"产物路径 '{trimmed}' 越出工单存储沙箱目录。"}");
        }

        if (!WorkflowLibraryStore.EnsureNoSymlinkEscape(storageDir, fullPath, out string? symlinkErr))
        {
            throw new InvalidOperationException(
                $"[ARTIFACT_SANDBOX_VIOLATION] {symlinkErr ?? $"产物路径 '{trimmed}' 包含指向存储目录外部的符号链接或目录联接。"}");
        }

        if (File.Exists(fullPath))
        {
            FileInfo fileInfo = new(fullPath);
            if (fileInfo.Length > WorkflowLimits.MaxCheckArtifactBytes)
            {
                throw new InvalidOperationException(
                    $"[ARTIFACT_TOO_LARGE] 产物文件 '{trimmed}' 大小（{fileInfo.Length} 字节）超过允许上限（{WorkflowLimits.MaxCheckArtifactBytes} 字节）。");
            }

            try
            {
                return (trimmed, File.ReadAllText(fullPath));
            }
            catch
            {
                return (trimmed, null);
            }
        }

        return (trimmed, null);
    }

    private static Enum_ReviewVerdict ParseReviewVerdict(string? rawVerdict, bool fallbackSucceeded)
    {
        if (string.IsNullOrWhiteSpace(rawVerdict))
        {
            return fallbackSucceeded ? Enum_ReviewVerdict.Passed : Enum_ReviewVerdict.NeedsChanges;
        }

        string normalized = rawVerdict.Trim().ToLowerInvariant();
        return normalized switch
        {
            "pass" or "passed" or "consensus" or "approved" or "ok" or "true" => Enum_ReviewVerdict.Passed,
            "blocked" => Enum_ReviewVerdict.Blocked,
            _ => Enum_ReviewVerdict.NeedsChanges
        };
    }

    private static List<string>? ParseProposedScopes(IReadOnlyDictionary<string, string>? fields)
    {
        return ParseStringListField(fields, "proposedScopes");
    }

    private static List<string>? ParseStringListField(IReadOnlyDictionary<string, string>? fields, string key)
    {
        string? raw = TryGetField(fields, key);
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        string trimmed = raw.Trim();
        if (trimmed.StartsWith('['))
        {
            try
            {
                List<string>? parsed = JsonSerializer.Deserialize<List<string>>(trimmed, BoardJsonOptions.McpCompact);
                if (parsed is not null)
                {
                    return parsed.Where(s => !string.IsNullOrWhiteSpace(s)).Select(s => s.Trim()).ToList();
                }
            }
            catch
            {
                // Fall back to delimiter split
            }
        }

        return trimmed
            .Split([',', ';', '\r', '\n'], StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .ToList();
    }

    private static string? TryGetField(IReadOnlyDictionary<string, string>? fields, string key)
    {
        if (fields is null)
        {
            return null;
        }

        foreach ((string k, string v) in fields)
        {
            if (string.Equals(k, key, StringComparison.OrdinalIgnoreCase) && !string.IsNullOrWhiteSpace(v))
            {
                return v.Trim();
            }
        }

        return null;
    }

    private static string? TryFindArtifactByRole(IReadOnlyDictionary<string, string>? artifacts, string role)
    {
        if (artifacts is null)
        {
            return null;
        }

        foreach ((string k, string v) in artifacts)
        {
            if (string.Equals(k, role, StringComparison.OrdinalIgnoreCase) && !string.IsNullOrWhiteSpace(v))
            {
                return v.Trim();
            }
        }

        return null;
    }

    private static string? FirstNonEmpty(params string?[] candidates)
    {
        foreach (string? c in candidates)
        {
            if (!string.IsNullOrWhiteSpace(c))
            {
                return c.Trim();
            }
        }

        return null;
    }
}
