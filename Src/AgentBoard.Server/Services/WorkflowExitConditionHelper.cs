using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

/// <summary>
/// 退出门禁单次拒绝/超限升级状态转换结果。
/// </summary>
public sealed record WorkflowExitRejectionOutcome(
    int RejectionCount,
    bool Escalated,
    string? EscalationMessage);

/// <summary>
/// 工作流步骤执行历史扫描聚合结果（供 <see cref="WorkflowCoordinator"/> 与
/// <see cref="SessionLocalWorkflowService"/> 共用）。
/// </summary>
public sealed record WorkflowExecutionHistoryScan(
    WorkflowStepExecutionRecord? LatestCompleted,
    WorkflowStepExecutionRecord? LatestCompletedReview,
    WorkflowStepExecutionRecord? LatestCompletedImpl,
    Dictionary<string, string?> StepSessionIds,
    HashSet<string> PreviousAuditorIds,
    List<WorkflowStepExecutionRecord> CompletedVerifyTestQueueExecs,
    Dictionary<string, string?>? StepCandidateFingerprints = null,
    Dictionary<string, string?>? StepAuditorIds = null,
    HashSet<string>? ImplementationSessionIds = null);

/// <summary>
/// 从当前 advance 请求或历史最近完成步骤中统一提取的提交证据。
/// </summary>
public sealed record WorkflowSubmissionInputs(
    IReadOnlyDictionary<string, string>? Fields,
    string? OutputText,
    string? DefaultArtifactPath,
    string? ExplicitVerdict,
    string? AuditorId);

/// <summary>
/// 无状态工作流退出条件与 Check 历史扫描助手：
/// 统一收敛 <c>task_bound</c>（<see cref="WorkflowCoordinator"/>）与
/// <c>session_local</c>（<see cref="SessionLocalWorkflowService"/>）中完全同源的
/// 退出条件拒绝/超限升级状态转移、诊断码构造、执行历史扫描、必交产物渲染与证据提取逻辑，
/// 消除双载体漂移。
/// </summary>
public static class WorkflowExitConditionHelper
{
    /// <summary>
    /// 原地累加 <see cref="WorkflowStepExecutionRecord.AdvanceRejectionCount"/>，
    /// 并在达到 <paramref name="maxRejections"/> 上限时统一将执行记录与运行记录推入 <c>Escalated</c> 终态。
    /// 调用方须在各自事务锁内调用并负责持久化更新。
    /// </summary>
    public static WorkflowExitRejectionOutcome ApplyRejection(
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        string stepId,
        int maxRejections,
        string failureSummary,
        DateTimeOffset now)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(exec);

        exec.AdvanceRejectionCount++;
        int currentRejections = exec.AdvanceRejectionCount;

        if (currentRejections >= maxRejections)
        {
            string escalationMsg = $"步骤 '{stepId}' 退出门禁连续未通过达到上限（{currentRejections}/{maxRejections}），已自动升级人工处理：{failureSummary}";
            exec.Status = WorkflowStepExecutionStatus.Failed;
            exec.Verdict = "escalated";
            exec.NextStepId = WorkflowTargets.Escalate;
            exec.TransitionEdgeKind = "ExitConditionEscalated";
            exec.Error = escalationMsg;
            exec.EndedAtUtc = now;

            run.Status = WorkflowRunStatus.Escalated;
            run.CurrentStepId = null;
            run.CurrentExecutionId = null;
            run.CurrentStepToken = null;
            run.ApprovalNonce = null;
            run.LastError = escalationMsg;
            run.OutcomeSummary = escalationMsg;
            run.CompletedAtUtc = now;
            run.UpdatedAtUtc = now;

            return new WorkflowExitRejectionOutcome(currentRejections, Escalated: true, escalationMsg);
        }

        exec.Error = failureSummary;
        run.LastError = failureSummary;
        run.UpdatedAtUtc = now;

        return new WorkflowExitRejectionOutcome(currentRejections, Escalated: false, EscalationMessage: null);
    }

    /// <summary>
    /// 统一生成 <c>EXIT_CONDITION_FAILED</c> / <c>EXIT_CONDITION_ESCALATED</c> 诊断清单。
    /// </summary>
    public static IReadOnlyList<WorkflowDiagnostic> BuildRejectionDiagnostics(
        string stepId,
        int rejectionCount,
        int maxRejections,
        bool escalated,
        string? escalationMessage,
        string failureSummary)
    {
        if (escalated)
        {
            string escMsg = string.IsNullOrWhiteSpace(escalationMessage)
                ? $"步骤 '{stepId}' 退出门禁连续未通过达到上限（{rejectionCount}/{maxRejections}），已自动升级人工处理：{failureSummary}"
                : escalationMessage;
            return
            [
                new WorkflowDiagnostic("EXIT_CONDITION_ESCALATED", escMsg, stepId),
                new WorkflowDiagnostic("EXIT_CONDITION_FAILED", failureSummary, stepId)
            ];
        }

        int remaining = Math.Max(0, maxRejections - rejectionCount);
        return
        [
            new WorkflowDiagnostic(
                "EXIT_CONDITION_FAILED",
                $"步骤 '{stepId}' 退出门禁未通过（第 {rejectionCount}/{maxRejections} 次拒绝，剩余 {remaining} 次机会；当前 StepToken 保持不变，请补齐后重新 advance）：{failureSummary}",
                stepId)
        ];
    }

    /// <summary>
    /// 扫描已完成的步骤执行历史（排除当前执行中的 <paramref name="currentExecutionId"/>），
    /// 聚合最近完成步骤、审查步骤、实现步骤、各步骤会话 ID、前序审计员 ID 与已通过 test_queue 验证记录。
    /// </summary>
    public static WorkflowExecutionHistoryScan ScanExecutionHistory(
        IReadOnlyList<WorkflowStepExecutionRecord> executions,
        CompiledWorkflowGraph graph,
        string currentExecutionId,
        string currentStepId)
    {
        ArgumentNullException.ThrowIfNull(executions);
        ArgumentNullException.ThrowIfNull(graph);

        WorkflowStepExecutionRecord? latestCompleted = null;
        WorkflowStepExecutionRecord? latestCompletedReview = null;
        WorkflowStepExecutionRecord? latestCompletedImpl = null;
        WorkflowStepExecutionRecord? latestNonReviewFallback = null;
        HashSet<string> implementationSessionIds = new(StringComparer.OrdinalIgnoreCase);
        Dictionary<string, string?> stepSessionIds = new(StringComparer.Ordinal);
        Dictionary<string, string?> stepCandidateFingerprints = new(StringComparer.Ordinal);
        Dictionary<string, string?> stepAuditorIds = new(StringComparer.Ordinal);
        HashSet<string> previousAuditorIds = new(StringComparer.OrdinalIgnoreCase);
        List<WorkflowStepExecutionRecord> completedVerifyTestQueueExecs = [];

        for (int i = 0; i < executions.Count; i++)
        {
            WorkflowStepExecutionRecord ex = executions[i];
            if (ex.Status != WorkflowStepExecutionStatus.Completed
                || string.Equals(ex.ExecutionId, currentExecutionId, StringComparison.Ordinal))
            {
                continue;
            }

            latestCompleted = ex;
            if (!string.IsNullOrWhiteSpace(ex.SessionId))
            {
                stepSessionIds[ex.StepId] = ex.SessionId;
            }

            if (!string.IsNullOrWhiteSpace(ex.CandidateFingerprint))
            {
                stepCandidateFingerprints[ex.StepId] = ex.CandidateFingerprint;
            }

            string? prevAuditor = ExtractAuditorIdFromFields(ex.Output?.Fields);
            if (!string.IsNullOrWhiteSpace(prevAuditor))
            {
                previousAuditorIds.Add(prevAuditor);
                stepAuditorIds[ex.StepId] = prevAuditor;
            }

            CompiledWorkflowStep? exStep = graph.FindStep(ex.StepId);
            if (exStep is null)
            {
                CompiledWorkflowParallelBranch? exBranch = graph.FindBranch(ex.StepId);
                if (exBranch is not null)
                {
                    bool isBranchReview = exBranch.EvidenceKind == WorkflowEvidenceKind.Review
                        || exBranch.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit;
                    if (isBranchReview)
                    {
                        latestCompletedReview = ex;
                    }
                }
                continue;
            }

            if (exStep.Kind == WorkflowStepKind.Verify
                && exStep.VerifyMode == WorkflowVerifyMode.TestQueue
                && string.Equals(ex.Verdict, "pass", StringComparison.OrdinalIgnoreCase)
                && !string.IsNullOrWhiteSpace(ex.CandidateFingerprint))
            {
                completedVerifyTestQueueExecs.Add(ex);
            }

            if (exStep.Kind == WorkflowStepKind.Agent)
            {
                bool isReviewStep = exStep.EvidenceKind == WorkflowEvidenceKind.Review
                    || exStep.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit;
                if (isReviewStep)
                {
                    latestCompletedReview = ex;
                }
                else
                {
                    bool isWritableImpl = exStep.EvidenceKind == WorkflowEvidenceKind.Code
                        || exStep.Workspace == WorkflowWorkspaceMode.Isolated;
                    if (isWritableImpl)
                    {
                        latestCompletedImpl = ex;
                        if (!string.IsNullOrWhiteSpace(ex.SessionId))
                        {
                            implementationSessionIds.Add(ex.SessionId.Trim());
                        }
                    }
                    else if (!string.Equals(exStep.Id, currentStepId, StringComparison.Ordinal))
                    {
                        // 仅当整条运行历史无任何写入/代码实现步（如纯方案/只读文档流）时，回退至最近的非审查作者步，
                        // 严禁用只读辅助步（如 upload_visual_proof / benchmark_atomic）覆写已存在的写码实现会话！
                        latestNonReviewFallback = ex;
                    }
                }
            }
        }

        WorkflowStepExecutionRecord? effectiveImpl = latestCompletedImpl ?? latestNonReviewFallback;
        if (implementationSessionIds.Count == 0 && !string.IsNullOrWhiteSpace(effectiveImpl?.SessionId))
        {
            implementationSessionIds.Add(effectiveImpl.SessionId.Trim());
        }

        return new WorkflowExecutionHistoryScan(
            latestCompleted,
            latestCompletedReview,
            effectiveImpl,
            stepSessionIds,
            previousAuditorIds,
            completedVerifyTestQueueExecs,
            stepCandidateFingerprints,
            stepAuditorIds,
            implementationSessionIds);
    }

    /// <summary>
    /// 统一解析退出门禁或后续 <c>verify(check)</c> 所需的必交产物路径清单。
    /// </summary>
    public static IReadOnlyList<string> ResolveRequiredOutputPaths(
        CompiledWorkflowGraph graph,
        WorkflowStepExecutionRecord? latestCompleted,
        ComposedWorkflowStepPrompt? composedForExit,
        Func<CompiledWorkflowStep, WorkflowTemplateContext> buildTemplateContext)
    {
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(buildTemplateContext);

        if (composedForExit is not null)
        {
            return composedForExit.RenderedOutputs
                .Where(o => o.Required)
                .Select(o => o.Path)
                .ToList();
        }

        if (latestCompleted is not null)
        {
            CompiledWorkflowStep? prevStep = graph.FindStep(latestCompleted.StepId)
                ?? graph.FindBranch(latestCompleted.StepId)?.ToSyntheticAgentStep();
            if (prevStep is { Outputs.Count: > 0 })
            {
                WorkflowTemplateContext prevCtx = buildTemplateContext(prevStep);
                return prevStep.Outputs
                    .Where(o => o.Required)
                    .Select(o => WorkflowTemplateRenderer.Render(o.Path, prevCtx))
                    .ToList();
            }
        }

        return [];
    }

    /// <summary>
    /// 统一从当前 advance 请求或前序最近完成步骤提取字段、输出文本、默认产物路径、显式裁决与审计员 ID。
    /// </summary>
    public static WorkflowSubmissionInputs ExtractSubmissionInputs(
        bool isExitMode,
        IReadOnlyDictionary<string, string>? requestFields,
        string? requestOutput,
        string? requestSummary,
        string? requestArtifactPath,
        string? requestVerdict,
        string? explicitVerdictHint,
        string? fallbackVerdict,
        WorkflowStepExecutionRecord? latestCompleted,
        ComposedWorkflowStepPrompt? composedForExit)
    {
        IReadOnlyDictionary<string, string>? fields = isExitMode
            ? requestFields
            : latestCompleted?.Output?.Fields;
        string? outputText = isExitMode
            ? (requestOutput ?? requestSummary)
            : (latestCompleted?.Output?.Output ?? latestCompleted?.Output?.Summary);
        string? defaultArtifactPath = isExitMode
            ? (requestArtifactPath ?? composedForExit?.RenderedOutputs.FirstOrDefault()?.Path)
            : latestCompleted?.Output?.ArtifactPath;
        string? explicitVerdict = explicitVerdictHint ?? (isExitMode ? requestVerdict : fallbackVerdict);
        string? auditorId = ExtractAuditorIdFromFields(fields);

        return new WorkflowSubmissionInputs(fields, outputText, defaultArtifactPath, explicitVerdict, auditorId);
    }

    /// <summary>
    /// 从步骤字段中提取独立的 <c>auditorId</c> / <c>auditor_id</c>。
    /// </summary>
    public static string? ExtractAuditorIdFromFields(IReadOnlyDictionary<string, string>? fields)
    {
        if (fields is null)
        {
            return null;
        }

        foreach ((string k, string v) in fields)
        {
            if ((string.Equals(k, "auditorId", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(k, "auditor_id", StringComparison.OrdinalIgnoreCase))
                && !string.IsNullOrWhiteSpace(v))
            {
                return v.Trim();
            }
        }

        return null;
    }
}
