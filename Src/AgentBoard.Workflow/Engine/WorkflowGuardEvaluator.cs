using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public sealed record WorkflowVerifiedTestEvidence(
    string VerifyPreset,
    string CandidateFingerprint,
    string? TestRunId = null);

public sealed record WorkflowCheckItemOutcome(
    WorkflowCheckKind Kind,
    bool Passed,
    string Summary,
    string? FailureCode = null,
    string? ResolvedArtifactPath = null,
    string? DiagnosticNote = null);

public sealed class WorkflowCheckEvaluationContext
{
    public required WorkflowTemplateContext TemplateContext { get; init; }
    public WorkflowCarrierKind CarrierKind { get; init; } = WorkflowCarrierKind.TaskBound;
    public string? StorageDirPath { get; init; }
    public string? WorkspaceDirPath { get; init; }
    public bool HasActiveWorkspace { get; init; }
    public string? ExplicitVerdict { get; init; }
    public bool CandidateIsClean { get; init; } = true;
    public IReadOnlyList<string>? DirtyFiles { get; init; }
    public bool? HasChanges { get; init; }
    public int? ChangedPathsCount { get; init; }
    public bool? ScopeIsCompliant { get; init; }
    public string? ScopeFailureSummary { get; init; }
    public string? CurrentCandidateFingerprint { get; init; }
    public string? VerifiedCandidateFingerprint { get; init; }
    public string? ReviewedCandidateFingerprint { get; init; }
    public IReadOnlyList<string>? RequiredOutputPaths { get; init; }
    public IReadOnlyDictionary<string, string>? StepFields { get; init; }
    public string? StepOutputText { get; init; }
    public string? DefaultArtifactPath { get; init; }
    public string? CurrentSessionId { get; init; }
    public string? ImplementationSessionId { get; init; }
    public string? ImplementationStepId { get; init; }
    public IReadOnlySet<string>? ImplementationSessionIds { get; init; }
    public IReadOnlyDictionary<string, string?>? StepSessionIds { get; init; }
    public IReadOnlyDictionary<string, string?>? StepCandidateFingerprints { get; init; }
    public IReadOnlyDictionary<string, string?>? StepAuditorIds { get; init; }
    public CompiledWorkflowGraph? Graph { get; init; }
    public IReadOnlySet<string>? CarriedForwardPassedBranchIds { get; init; }
    public string? ReviewerCandidateFingerprint { get; init; }
    public string? ReviewerAuditorId { get; init; }
    public IReadOnlySet<string>? PreviousAuditorIds { get; init; }
    public string? DefaultVerifyPreset { get; init; }
    public IReadOnlyList<WorkflowVerifiedTestEvidence>? VerifiedTestEvidences { get; init; }
    public Func<string?, string?, bool>? DoesVerifyPresetCover { get; init; }
    public Func<string, (bool Passed, string? VerifiedPreset, string? FailureCode, string Detail)>? TestPassedChecker { get; init; }
}

public sealed record WorkflowCheckResult(
    bool Passed,
    string Verdict,
    string Summary,
    string? ResolvedArtifactPath = null,
    string? FailureCode = null,
    IReadOnlyList<WorkflowCheckItemOutcome>? ItemResults = null);

public sealed record WorkflowCandidateIntegrityResult(
    bool Valid,
    string? FailureCode,
    string Summary);

public sealed record WorkflowP0FindingsAnalysis(
    int EffectiveP0Count,
    int? DeclaredP0Count,
    int ScannedP0Count,
    int ScannedNonP0Count,
    int? BlockingFindingsCount,
    bool IsExplicitBlockedVerdict,
    bool HasUnclassifiedBlocking,
    string Summary)
{
    public bool CanAutoConverge => !IsExplicitBlockedVerdict && EffectiveP0Count == 0 && !HasUnclassifiedBlocking;
}

/// <summary>
/// 工作流安全门禁与确定性守卫评估器：
/// - 载体兼容性校验（session_local 拦截 test_queue/merge_queue/branch_only/isolated）；
/// - verify(mode: command) 零插值与前后双采 Candidate 完整性强验；
/// - verify(mode: check) 确定性产物/裁决/表达式与候选指纹一致性检查。
/// </summary>
public static partial class WorkflowGuardEvaluator
{
    private static readonly string[] DefaultPassValues = ["pass", "passed", "consensus", "approved", "ok", "true"];
    private static readonly string[] DefaultFailValues = ["fail", "failed", "needs_changes", "rejected", "error", "false"];
    private static readonly string[] BlockingCountKeys =
    [
        "blockingFindingsCount",
        "blocking_findings_count",
        "blockingFindings",
        "blocking_findings",
        "blockingCount",
        "blocking_count"
    ];
    private static readonly HashSet<string> BlockingSeverities = new(StringComparer.OrdinalIgnoreCase)
    {
        "blocking",
        "blocker",
        "critical",
        "high",
        "error",
        "p0",
        "sev0",
        "sev1"
    };
    private static readonly TimeSpan CheckRegexTimeout = TimeSpan.FromMilliseconds(250);

    [GeneratedRegex(@"^\s*(?:<!--\s*)?(?:[-*+]\s+|>\s+|#{1,6}\s+)?(?:\*{1,2}|_{1,2}|`)?(?<key>[A-Za-z0-9_-]+)(?:\*{1,2}|_{1,2}|`)?\s*[:=]\s*(?:\*{1,2}|_{1,2})?\s*(?:\*{1,2}|_{1,2}|`|""|')?(?<val>[A-Za-z0-9_-]+)(?:\*{1,2}|_{1,2}|`|""|')?(?:\s*-->)?\s*$", RegexOptions.Compiled | RegexOptions.CultureInvariant)]
    private static partial Regex VerdictLineRegex();

    private static readonly string[] P0CountKeys =
    [
        "p0Findings",
        "p0_findings",
        "p0Count",
        "p0_count"
    ];

    private static readonly HashSet<string> P0Severities = new(StringComparer.OrdinalIgnoreCase)
    {
        "p0",
        "critical",
        "blocker",
        "sev0"
    };

    private static readonly HashSet<string> NonP0Severities = new(StringComparer.OrdinalIgnoreCase)
    {
        "p1",
        "p2",
        "p3",
        "nit",
        "info",
        "suggestion",
        "minor",
        "low",
        "medium",
        "warning"
    };

    [GeneratedRegex(@"^\s*(?:[-*+]|\d+[.)])\s+(?:(?:\*{1,2}|_{1,2}|`)\s*)?\[(?<sev>P0|Critical|Blocker|P1|P2|P3|Nit|Info|Suggestion)\](?:\s*(?:\*{1,2}|_{1,2}|`))?(?=\s|$|[:：\-—，,。.])", RegexOptions.Compiled | RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex SeverityListItemRegex();

    [GeneratedRegex(@"^\s*(?:(?:\*{1,2}|_{1,2}|`)\s*)?\[(?<sev>P0|Critical|Blocker|P1|P2|P3|Nit|Info|Suggestion)\](?:\s*(?:\*{1,2}|_{1,2}|`))?(?=\s|$|[:：\-—，,。.])", RegexOptions.Compiled | RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex SeveritySegmentPrefixRegex();

    public static bool IsGovernanceBridgeEnabled(CompiledWorkflowStep step, WorkflowTemplateContext context)
    {
        ArgumentNullException.ThrowIfNull(step);
        ArgumentNullException.ThrowIfNull(context);

        if (step.GovernanceBridge == WorkflowGovernanceBridge.None)
        {
            return false;
        }

        if (step.GovernanceBridgeEnabled is null)
        {
            return true;
        }

        string rendered = WorkflowTemplateRenderer.Render(step.GovernanceBridgeEnabled, context).Trim();
        return !string.IsNullOrEmpty(rendered)
            && !string.Equals(rendered, "false", StringComparison.OrdinalIgnoreCase)
            && !string.Equals(rendered, "0", StringComparison.Ordinal);
    }

    /// <summary>
    /// 检测 when 表达式是否引用了运行期轮次变量 {{run.round}}。
    /// 供静态策略与治理预检执行 Fail-Closed 判定：含 {{run.round}} 的写步骤保守纳入写节点集合，
    /// 含 {{run.round}} 的审批/评审/治理节点保守视为非恒激活。
    /// </summary>
    public static bool WhenDependsOnRunRound(string? when)
    {
        if (string.IsNullOrWhiteSpace(when) || !WorkflowTemplateRenderer.ContainsTemplateToken(when))
        {
            return false;
        }

        foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(when))
        {
            if (token.IsClosed && string.Equals(token.Expression, "run.round", StringComparison.Ordinal))
            {
                return true;
            }
        }

        return false;
    }

    /// <summary>
    /// 评估步骤的条件跳过表达式 `when`（仅限 agent、approval 步骤及并行分支/检查项，仅依赖 inputs.* 与只读整型 run.round）。
    /// 返回 true 表示应当执行该步骤；返回 false 表示满足跳过条件（自动无副作用跳过）。
    /// </summary>
    public static bool EvaluateWhenCondition(CompiledWorkflowStep step, WorkflowTemplateContext context)
    {
        ArgumentNullException.ThrowIfNull(step);
        ArgumentNullException.ThrowIfNull(context);

        if (string.IsNullOrWhiteSpace(step.When))
        {
            return true;
        }

        string rendered = WorkflowTemplateRenderer.Render(step.When, context).Trim();
        return EvaluateSafeBooleanExpression(rendered);
    }

    /// <summary>
    /// 基于运行态 frozen inputs（含子流程 with 逐层绑定）与当前轮次 run.round 评估步骤 `when` 条件（纯内存、零 I/O）。
    /// </summary>
    public static bool EvaluateWhenCondition(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step)
    {
        ArgumentNullException.ThrowIfNull(run);
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(step);

        if (string.IsNullOrWhiteSpace(step.When))
        {
            return true;
        }

        WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(
            graph,
            step,
            WorkflowPromptComposer.ResolveRootInputs(run, graph),
            Math.Max(1, run.CurrentRound));
        return EvaluateWhenCondition(step, ctx);
    }

    /// <summary>
    /// 在启动前预检阶段基于工单输入与工作流默认值评估步骤 `when` 条件（纯内存、零 I/O）。
    /// </summary>
    public static bool EvaluateWhenConditionFromInputs(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        IReadOnlyDictionary<string, string>? providedInputs)
    {
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(step);

        if (string.IsNullOrWhiteSpace(step.When))
        {
            return true;
        }

        WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(
            graph,
            step,
            WorkflowPromptComposer.ResolveRootInputs(graph, providedInputs));
        return EvaluateWhenCondition(step, ctx);
    }

    public static IReadOnlyList<WorkflowDiagnostic> ValidateCarrierCompatibility(
        CompiledWorkflowGraph graph,
        WorkflowCarrierKind carrier)
    {
        ArgumentNullException.ThrowIfNull(graph);
        List<WorkflowDiagnostic> diagnostics = [];

        if (carrier == WorkflowCarrierKind.Delegated)
        {
            ValidateDelegatedCarrierCompatibility(graph, diagnostics);
            return diagnostics;
        }

        if (carrier != WorkflowCarrierKind.SessionLocal)
        {
            return diagnostics;
        }

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.TestQueue)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_TEST_QUEUE_UNSUPPORTED",
                    $"session_local 模式不支持托管测试队列步骤 '{step.Id}'（verify.mode=test_queue），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.CheckPreset)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_CHECK_PRESET_UNSUPPORTED",
                    $"session_local 模式没有隔离工单工作区与主仓受信任环境，不支持 verify(mode: check_preset) 步骤 '{step.Id}'，请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Deliver
                && step.DeliverMode is WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_DELIVER_MODE_UNSUPPORTED",
                    $"session_local 模式不支持代码交付模式 '{step.DeliverMode}'（步骤 '{step.Id}'），请改用 deliver.mode=complete 或通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Publish)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_PUBLISH_UNSUPPORTED",
                    $"session_local 模式没有隔离工单工作区与 Git 任务分支，不支持 publish 步骤 '{step.Id}'（mode={step.PublishMode}），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Agent && step.Workspace == WorkflowWorkspaceMode.Isolated)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_ISOLATED_WORKSPACE_UNSUPPORTED",
                    $"session_local 模式不支持隔离工作区步骤 '{step.Id}'（workspace=isolated），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Agent
                && (step.Session == WorkflowSessionMode.Fresh
                    || (!string.IsNullOrWhiteSpace(step.SessionKey)
                        && (step.EvidenceKind == WorkflowEvidenceKind.Review
                            || step.SessionLocalFallback != WorkflowSessionLocalFallback.SameSession)))
                && step.SessionLocalFallback == WorkflowSessionLocalFallback.Error)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "SESSION_LOCAL_FRESH_SESSION_UNSUPPORTED",
                    $"步骤 '{step.Id}' 声明独立会话（session={step.Session}, sessionKey={step.SessionKey ?? "-"}）且 sessionLocalFallback=error，不允许在 session_local 模式降级运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Parallel)
            {
                foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
                {
                    if ((branch.Session == WorkflowSessionMode.Fresh
                            || (!string.IsNullOrWhiteSpace(branch.SessionKey)
                                && (branch.EvidenceKind == WorkflowEvidenceKind.Review
                                    || branch.SessionLocalFallback != WorkflowSessionLocalFallback.SameSession)))
                        && branch.SessionLocalFallback == WorkflowSessionLocalFallback.Error)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "SESSION_LOCAL_FRESH_SESSION_UNSUPPORTED",
                            $"parallel 分支 '{branch.CompiledBranchId}' 声明独立会话（session={branch.Session}, sessionKey={branch.SessionKey ?? "-"}）且 sessionLocalFallback=error，不允许在 session_local 模式降级运行。",
                            branch.CompiledBranchId));
                    }
                }
            }
        }

        return diagnostics;
    }

    private static void ValidateDelegatedCarrierCompatibility(
        CompiledWorkflowGraph graph,
        List<WorkflowDiagnostic> diagnostics)
    {
        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.TestQueue)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_TEST_QUEUE_UNSUPPORTED",
                    $"delegated 只读委派模式不支持托管测试队列步骤 '{step.Id}'（verify.mode=test_queue），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.Command)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_COMMAND_VERIFY_UNSUPPORTED",
                    $"delegated 只读委派模式不支持命令执行验证步骤 '{step.Id}'（verify.mode=command），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Verify && step.VerifyMode == WorkflowVerifyMode.CheckPreset)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_CHECK_PRESET_UNSUPPORTED",
                    $"delegated 只读委派模式不支持 verify(mode: check_preset) 步骤 '{step.Id}'，请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Deliver && step.DeliverMode != WorkflowDeliverMode.Complete)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_DELIVER_MODE_UNSUPPORTED",
                    $"delegated 只读委派模式不支持代码交付模式 '{step.DeliverMode}'（步骤 '{step.Id}'），仅允许 deliver.mode=complete。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Publish)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_PUBLISH_UNSUPPORTED",
                    $"delegated 只读委派模式不支持 publish 步骤 '{step.Id}'（mode={step.PublishMode}），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision
                && step.Workspace == WorkflowWorkspaceMode.Isolated)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_ISOLATED_WORKSPACE_UNSUPPORTED",
                    $"delegated 只读委派模式不支持隔离写工作区步骤 '{step.Id}'（workspace=isolated），请改为只读或通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision
                && step.EvidenceKind == WorkflowEvidenceKind.Code)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELEGATED_CODE_EVIDENCE_UNSUPPORTED",
                    $"delegated 只读委派模式不支持代码修改证据步骤 '{step.Id}'（evidenceKind=code），请通过 task_bound 工单运行。",
                    step.Id));
            }

            if (step.Kind == WorkflowStepKind.Parallel)
            {
                foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
                {
                    if (branch.Workspace == WorkflowWorkspaceMode.Isolated)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DELEGATED_ISOLATED_WORKSPACE_UNSUPPORTED",
                            $"delegated 只读委派模式不支持隔离写工作区并行分支 '{branch.CompiledBranchId}'（workspace=isolated）。",
                            branch.CompiledBranchId));
                    }

                    if (branch.EvidenceKind == WorkflowEvidenceKind.Code)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "DELEGATED_CODE_EVIDENCE_UNSUPPORTED",
                            $"delegated 只读委派模式不支持代码修改证据并行分支 '{branch.CompiledBranchId}'（evidenceKind=code）。",
                            branch.CompiledBranchId));
                    }
                }
            }
        }
    }

    public static IReadOnlyList<WorkflowDiagnostic> ValidateCommandStepSafety(CompiledWorkflowStep step)
    {
        ArgumentNullException.ThrowIfNull(step);
        List<WorkflowDiagnostic> diagnostics = [];

        if (step.Kind != WorkflowStepKind.Verify || step.VerifyMode != WorkflowVerifyMode.Command)
        {
            diagnostics.Add(new WorkflowDiagnostic("NOT_COMMAND_VERIFY", $"步骤 '{step.Id}' 不是 verify(mode: command) 步骤。", step.Id));
            return diagnostics;
        }

        bool hasCommand = !string.IsNullOrWhiteSpace(step.Command);
        bool hasExecutable = !string.IsNullOrWhiteSpace(step.Executable);
        if (!hasCommand && !hasExecutable)
        {
            diagnostics.Add(new WorkflowDiagnostic("VERIFY_COMMAND_EMPTY", $"步骤 '{step.Id}' 缺少静态 command 或 executable。", step.Id));
        }

        if (hasCommand && hasExecutable)
        {
            diagnostics.Add(new WorkflowDiagnostic("VERIFY_COMMAND_AMBIGUOUS", $"步骤 '{step.Id}' 不能同时设置 command 与 executable。", step.Id));
        }

        if (WorkflowTemplateRenderer.ContainsTemplateToken(step.Command)
            || WorkflowTemplateRenderer.ContainsTemplateToken(step.Executable)
            || WorkflowTemplateRenderer.ContainsTemplateToken(step.WorkingDirectory)
            || step.Args.Any(WorkflowTemplateRenderer.ContainsTemplateToken))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "VERIFY_COMMAND_INTERPOLATION_FORBIDDEN",
                $"步骤 '{step.Id}' 包含禁止的模板插值标记。",
                step.Id));
        }

        return diagnostics;
    }

    public static IReadOnlyList<WorkflowDiagnostic> ValidateCheckPresetConfigSafety(
        string stepId,
        string presetName,
        WorkflowCheckPresetConfig preset)
    {
        ArgumentNullException.ThrowIfNull(preset);
        List<WorkflowDiagnostic> diagnostics = [];

        bool hasCommand = !string.IsNullOrWhiteSpace(preset.Command);
        bool hasExecutable = !string.IsNullOrWhiteSpace(preset.Executable);
        if (!hasCommand && !hasExecutable)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "CHECK_PRESET_INVALID_CONFIG",
                $"主仓校验预设 '{presetName}' 缺少静态 command 或 executable。",
                stepId));
        }
        else if (hasCommand && hasExecutable)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "CHECK_PRESET_INVALID_CONFIG",
                $"主仓校验预设 '{presetName}' 不能同时设置 command 与 executable。",
                stepId));
        }

        if (hasCommand && preset.Args is { Count: > 0 })
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "CHECK_PRESET_INVALID_CONFIG",
                $"主仓校验预设 '{presetName}' 使用 command 时不应同时声明 args。",
                stepId));
        }

        if (WorkflowTemplateRenderer.ContainsTemplateToken(preset.Command)
            || WorkflowTemplateRenderer.ContainsTemplateToken(preset.Executable)
            || WorkflowTemplateRenderer.ContainsTemplateToken(preset.WorkingDirectory)
            || (preset.Args is not null && preset.Args.Any(WorkflowTemplateRenderer.ContainsTemplateToken)))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "CHECK_PRESET_INTERPOLATION_FORBIDDEN",
                $"主仓校验预设 '{presetName}' 包含禁止的模板插值标记。",
                stepId));
        }

        return diagnostics;
    }

    /// <summary>
    /// 校验 verify(mode: command) 执行前后的 Candidate 双采一致性：
    /// 强制 HasActiveWorkspaceAsync &amp;&amp; before.IsClean &amp;&amp; after.IsClean &amp;&amp; before.Fingerprint == after.Fingerprint。
    /// </summary>
    public static WorkflowCandidateIntegrityResult VerifyCommandCandidateIntegrity(
        bool hasActiveWorkspace,
        bool beforeIsClean,
        string? beforeFingerprint,
        bool afterIsClean,
        string? afterFingerprint)
    {
        if (!hasActiveWorkspace)
        {
            return new WorkflowCandidateIntegrityResult(false, "NO_ACTIVE_WORKSPACE", "当前工单没有活跃隔离工作区，拒绝执行 verify(mode: command)。");
        }

        if (!beforeIsClean)
        {
            return new WorkflowCandidateIntegrityResult(false, "WORKSPACE_DIRTY_BEFORE_COMMAND", "执行 verify(mode: command) 前工作区存在未提交改动。");
        }

        if (string.IsNullOrWhiteSpace(beforeFingerprint))
        {
            return new WorkflowCandidateIntegrityResult(false, "MISSING_BEFORE_FINGERPRINT", "执行 verify(mode: command) 前未能采集到有效 Candidate 指纹。");
        }

        if (!afterIsClean)
        {
            return new WorkflowCandidateIntegrityResult(false, "WORKSPACE_DIRTY_AFTER_COMMAND", "verify(mode: command) 执行后工作区产生了未提交脏改动。");
        }

        if (!string.Equals(beforeFingerprint, afterFingerprint, StringComparison.Ordinal))
        {
            return new WorkflowCandidateIntegrityResult(
                false,
                "CANDIDATE_FINGERPRINT_CHANGED",
                $"verify(mode: command) 执行前后 Candidate 指纹发生变化（before={beforeFingerprint}, after={afterFingerprint}）。");
        }

        return new WorkflowCandidateIntegrityResult(true, null, $"Candidate 完整性校验通过（fingerprint={afterFingerprint}）。");
    }

    public static WorkflowCheckResult EvaluateCheckStep(
        CompiledWorkflowStep step,
        WorkflowCheckEvaluationContext context)
    {
        ArgumentNullException.ThrowIfNull(step);
        ArgumentNullException.ThrowIfNull(context);

        if (step.Kind != WorkflowStepKind.Verify || step.VerifyMode != WorkflowVerifyMode.Check)
        {
            return new WorkflowCheckResult(false, "fail", $"步骤 '{step.Id}' 未配置有效的 verify(mode: check) 规则。", FailureCode: "INVALID_CHECK_STEP");
        }

        bool hasLegacyCheck = step.Check is not null
            && (!string.IsNullOrWhiteSpace(step.Check.ArtifactPath)
                || !string.IsNullOrWhiteSpace(step.Check.Expression)
                || !string.IsNullOrWhiteSpace(step.Check.VerdictField)
                || step.Check.RequireCleanCandidate
                || step.Check.RequireCandidateMatch);
        bool hasComposableChecks = step.Checks.Count > 0;

        if (!hasLegacyCheck && !hasComposableChecks)
        {
            return new WorkflowCheckResult(false, "fail", $"步骤 '{step.Id}' 未配置有效的 verify(mode: check) 规则。", FailureCode: "INVALID_CHECK_STEP");
        }

        if (hasLegacyCheck && !hasComposableChecks)
        {
            return EvaluateLegacyCheckSpec(step.Check!, context);
        }

        if (!hasLegacyCheck && hasComposableChecks)
        {
            return EvaluateCheckItems(step.Checks, step.CheckMatch, context);
        }

        // Both legacy `check:` and composable `checks[]` present: evaluate legacy + composable items together under CheckMatch
        WorkflowCheckResult legacyRes = EvaluateLegacyCheckSpec(step.Check!, context);
        List<WorkflowCheckItemOutcome> outcomes =
        [
            new WorkflowCheckItemOutcome(
                WorkflowCheckKind.Verdict,
                legacyRes.Passed,
                legacyRes.Summary,
                legacyRes.FailureCode,
                legacyRes.ResolvedArtifactPath)
        ];

        foreach (CompiledWorkflowCheckItem item in step.Checks)
        {
            outcomes.Add(EvaluateSingleCheckItem(item, context));
        }

        return CombineCheckOutcomes(outcomes, step.CheckMatch, legacyRes.Passed ? legacyRes.Verdict : null);
    }

    public static WorkflowCheckResult EvaluateExitConditions(
        CompiledWorkflowStep step,
        WorkflowCheckEvaluationContext context)
    {
        ArgumentNullException.ThrowIfNull(step);
        ArgumentNullException.ThrowIfNull(context);

        if (step.ExitConditions is null || step.ExitConditions.Checks.Count == 0)
        {
            return new WorkflowCheckResult(true, "pass", "未配置步骤退出门禁条件。");
        }

        return EvaluateCheckItems(step.ExitConditions.Checks, step.ExitConditions.Match, context);
    }

    public static WorkflowCheckResult EvaluateCheckItems(
        IReadOnlyList<CompiledWorkflowCheckItem> checks,
        WorkflowCheckMatchMode matchMode,
        WorkflowCheckEvaluationContext context)
    {
        ArgumentNullException.ThrowIfNull(checks);
        ArgumentNullException.ThrowIfNull(context);

        if (checks.Count == 0)
        {
            return new WorkflowCheckResult(false, "fail", "未配置任何检查项。", FailureCode: "EMPTY_CHECKS");
        }

        List<WorkflowCheckItemOutcome> outcomes = new(checks.Count);
        foreach (CompiledWorkflowCheckItem item in checks)
        {
            outcomes.Add(EvaluateSingleCheckItem(item, context));
        }

        return CombineCheckOutcomes(outcomes, matchMode, preferredVerdict: null);
    }

    private static WorkflowCheckResult CombineCheckOutcomes(
        List<WorkflowCheckItemOutcome> outcomes,
        WorkflowCheckMatchMode matchMode,
        string? preferredVerdict)
    {
        bool passed = matchMode == WorkflowCheckMatchMode.Any
            ? outcomes.Any(o => o.Passed)
            : outcomes.All(o => o.Passed);

        string? resolvedArtifact = outcomes.FirstOrDefault(o => !string.IsNullOrWhiteSpace(o.ResolvedArtifactPath))?.ResolvedArtifactPath;
        int passCount = outcomes.Count(o => o.Passed);

        if (passed)
        {
            List<string> notes = outcomes
                .Where(o => !string.IsNullOrWhiteSpace(o.DiagnosticNote))
                .Select(o => o.DiagnosticNote!)
                .ToList();
            string modeLabel = matchMode == WorkflowCheckMatchMode.Any ? "any" : "all";
            string baseMsg = $"确定性检查通过（match={modeLabel}，{passCount}/{outcomes.Count} 项满足）。";
            if (notes.Count > 0)
            {
                baseMsg += " 诊断：" + string.Join("；", notes);
            }

            return new WorkflowCheckResult(
                true,
                preferredVerdict ?? "pass",
                baseMsg,
                resolvedArtifact,
                FailureCode: null,
                ItemResults: outcomes);
        }

        List<WorkflowCheckItemOutcome> failedItems = outcomes.Where(o => !o.Passed).ToList();
        string? primaryCode = failedItems.FirstOrDefault(o => !string.IsNullOrWhiteSpace(o.FailureCode))?.FailureCode ?? "CHECK_FAILED";
        string details = string.Join("；", failedItems.Select(o => $"[{o.Kind}:{o.FailureCode ?? "FAIL"}] {o.Summary}"));
        string modeDesc = matchMode == WorkflowCheckMatchMode.Any ? "any（无一满足）" : "all";
        return new WorkflowCheckResult(
            false,
            "fail",
            $"确定性检查未通过（match={modeDesc}，{passCount}/{outcomes.Count} 项满足）：{details}",
            resolvedArtifact,
            FailureCode: primaryCode,
            ItemResults: outcomes);
    }

    private static WorkflowCheckItemOutcome EvaluateSingleCheckItem(
        CompiledWorkflowCheckItem item,
        WorkflowCheckEvaluationContext context)
    {
        if (!string.IsNullOrWhiteSpace(item.When))
        {
            string renderedWhen = WorkflowTemplateRenderer.Render(item.When, context.TemplateContext).Trim();
            if (!EvaluateSafeBooleanExpression(renderedWhen))
            {
                return new WorkflowCheckItemOutcome(
                    item.Kind,
                    true,
                    $"when=false，跳过检查项（{item.When}）。",
                    DiagnosticNote: "when=false，跳过检查项");
            }
        }

        return item.Kind switch
        {
            WorkflowCheckKind.ArtifactExists => EvaluateArtifactExistsCheck(item, context),
            WorkflowCheckKind.RequiredOutputs => EvaluateRequiredOutputsCheck(context),
            WorkflowCheckKind.Verdict => EvaluateVerdictCheck(item, context),
            WorkflowCheckKind.ReviewerIndependent => EvaluateReviewerIndependentCheck(item, context),
            WorkflowCheckKind.TestPassed => EvaluateTestPassedCheck(item, context),
            WorkflowCheckKind.WorkspaceClean => EvaluateWorkspaceCleanCheck(context),
            WorkflowCheckKind.HasChanges => EvaluateHasChangesCheck(context),
            WorkflowCheckKind.ScopeCompliant => EvaluateScopeCompliantCheck(context),
            WorkflowCheckKind.Expression => EvaluateExpressionCheck(item, context),
            _ => new WorkflowCheckItemOutcome(item.Kind, false, $"不支持的检查原语 '{item.Kind}'。", "UNSUPPORTED_CHECK_KIND")
        };
    }

    private static WorkflowCheckItemOutcome EvaluateArtifactExistsCheck(
        CompiledWorkflowCheckItem item,
        WorkflowCheckEvaluationContext context)
    {
        if (string.IsNullOrWhiteSpace(item.ArtifactPath))
        {
            return new WorkflowCheckItemOutcome(WorkflowCheckKind.ArtifactExists, false, "artifact_exists 缺少 artifactPath。", "ARTIFACT_PATH_EMPTY");
        }

        string renderedRelPath = WorkflowTemplateRenderer.Render(item.ArtifactPath, context.TemplateContext).Trim();
        if (string.IsNullOrWhiteSpace(renderedRelPath))
        {
            return new WorkflowCheckItemOutcome(WorkflowCheckKind.ArtifactExists, false, $"artifactPath '{item.ArtifactPath}' 渲染结果为空。", "ARTIFACT_PATH_EMPTY");
        }

        if (!TryResolveCheckArtifactPath(renderedRelPath, item.PathScope, context, out string? resolvedPath, out string? failureCode, out string? errorMsg)
            || resolvedPath is null)
        {
            return new WorkflowCheckItemOutcome(WorkflowCheckKind.ArtifactExists, false, errorMsg ?? $"产物 '{renderedRelPath}' 校验失败。", failureCode ?? "ARTIFACT_NOT_FOUND");
        }

        FileInfo fileInfo = new(resolvedPath);
        if (fileInfo.Length > WorkflowLimits.MaxCheckArtifactBytes)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ArtifactExists,
                false,
                $"产物文件 '{renderedRelPath}' 体积（{fileInfo.Length} 字节）超过 {WorkflowLimits.MaxCheckArtifactBytes} 字节上限。",
                "ARTIFACT_TOO_LARGE",
                resolvedPath);
        }

        if (item.MinBytes.HasValue && fileInfo.Length < item.MinBytes.Value)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ArtifactExists,
                false,
                $"产物文件 '{renderedRelPath}' 体积（{fileInfo.Length} 字节）小于最小要求 {item.MinBytes.Value} 字节。",
                "ARTIFACT_TOO_SMALL",
                resolvedPath);
        }

        if (item.MaxBytes.HasValue && fileInfo.Length > item.MaxBytes.Value)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ArtifactExists,
                false,
                $"产物文件 '{renderedRelPath}' 体积（{fileInfo.Length} 字节）超过最大允许 {item.MaxBytes.Value} 字节。",
                "ARTIFACT_EXCEEDS_MAX_BYTES",
                resolvedPath);
        }

        string content = File.ReadAllText(resolvedPath, Encoding.UTF8);
        if (item.NonEmpty && string.IsNullOrWhiteSpace(content))
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ArtifactExists,
                false,
                $"产物文件 '{renderedRelPath}' 内容为空。",
                "ARTIFACT_EMPTY",
                resolvedPath);
        }

        if (item.RequiredJsonKeys.Count > 0 || item.RequiredJsonArrayKeys.Count > 0)
        {
            try
            {
                using JsonDocument doc = JsonDocument.Parse(content);
                if (doc.RootElement.ValueKind != JsonValueKind.Object)
                {
                    return new WorkflowCheckItemOutcome(
                        WorkflowCheckKind.ArtifactExists,
                        false,
                        $"产物文件 '{renderedRelPath}' 顶层必须为 JSON Object（当前为 {doc.RootElement.ValueKind}）。",
                        "ARTIFACT_INVALID_JSON",
                        resolvedPath);
                }

                foreach (string reqKey in item.RequiredJsonKeys)
                {
                    if (!doc.RootElement.TryGetProperty(reqKey, out JsonElement prop))
                    {
                        return new WorkflowCheckItemOutcome(
                            WorkflowCheckKind.ArtifactExists,
                            false,
                            $"JSON 产物 '{renderedRelPath}' 缺少必填顶层键 '{reqKey}'。",
                            "ARTIFACT_JSON_KEY_MISSING_OR_EMPTY",
                            resolvedPath);
                    }

                    if (prop.ValueKind == JsonValueKind.Null
                        || prop.ValueKind == JsonValueKind.Undefined
                        || (prop.ValueKind == JsonValueKind.String && string.IsNullOrWhiteSpace(prop.GetString())))
                    {
                        return new WorkflowCheckItemOutcome(
                            WorkflowCheckKind.ArtifactExists,
                            false,
                            $"JSON 产物 '{renderedRelPath}' 的必填键 '{reqKey}' 不能为空或 null。",
                            "ARTIFACT_JSON_KEY_MISSING_OR_EMPTY",
                            resolvedPath);
                    }
                }

                foreach (string arrayKey in item.RequiredJsonArrayKeys)
                {
                    if (!doc.RootElement.TryGetProperty(arrayKey, out JsonElement arrayProp)
                        || arrayProp.ValueKind != JsonValueKind.Array)
                    {
                        return new WorkflowCheckItemOutcome(
                            WorkflowCheckKind.ArtifactExists,
                            false,
                            $"JSON 产物 '{renderedRelPath}' 的键 '{arrayKey}' 必须为 JSON Array。",
                            "ARTIFACT_JSON_KEY_INVALID_TYPE",
                            resolvedPath);
                    }
                }
            }
            catch (JsonException ex)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ArtifactExists,
                    false,
                    $"产物文件 '{renderedRelPath}' 不是合法 JSON：{ex.Message}",
                    "ARTIFACT_INVALID_JSON",
                    resolvedPath);
            }
        }

        if (!string.IsNullOrWhiteSpace(item.ContainsRegex))
        {
            try
            {
                Regex regex = new(item.ContainsRegex, RegexOptions.CultureInvariant | RegexOptions.Multiline, CheckRegexTimeout);
                if (!regex.IsMatch(content))
                {
                    return new WorkflowCheckItemOutcome(
                        WorkflowCheckKind.ArtifactExists,
                        false,
                        $"产物文件 '{renderedRelPath}' 未匹配必需正则 `{item.ContainsRegex}`。",
                        "ARTIFACT_REGEX_NOT_MATCHED",
                        resolvedPath);
                }
            }
            catch (RegexMatchTimeoutException)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ArtifactExists,
                    false,
                    $"产物文件 '{renderedRelPath}' 匹配 containsRegex 超时。",
                    "ARTIFACT_REGEX_TIMEOUT",
                    resolvedPath);
            }
            catch (ArgumentException ex)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ArtifactExists,
                    false,
                    $"containsRegex 正则非法：{ex.Message}",
                    "INVALID_CHECK_REGEX",
                    resolvedPath);
            }
        }

        if (!string.IsNullOrWhiteSpace(item.NotContainsRegex))
        {
            try
            {
                Regex regex = new(item.NotContainsRegex, RegexOptions.CultureInvariant | RegexOptions.Multiline, CheckRegexTimeout);
                if (regex.IsMatch(content))
                {
                    return new WorkflowCheckItemOutcome(
                        WorkflowCheckKind.ArtifactExists,
                        false,
                        $"产物文件 '{renderedRelPath}' 命中禁止正则 `{item.NotContainsRegex}`。",
                        "ARTIFACT_FORBIDDEN_REGEX_MATCHED",
                        resolvedPath);
                }
            }
            catch (RegexMatchTimeoutException)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ArtifactExists,
                    false,
                    $"产物文件 '{renderedRelPath}' 匹配 notContainsRegex 超时。",
                    "ARTIFACT_REGEX_TIMEOUT",
                    resolvedPath);
            }
            catch (ArgumentException ex)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ArtifactExists,
                    false,
                    $"notContainsRegex 正则非法：{ex.Message}",
                    "INVALID_CHECK_REGEX",
                    resolvedPath);
            }
        }

        return new WorkflowCheckItemOutcome(
            WorkflowCheckKind.ArtifactExists,
            true,
            $"产物文件 '{renderedRelPath}' 存在且满足校验要求（{fileInfo.Length} 字节）。",
            ResolvedArtifactPath: resolvedPath);
    }

    private static WorkflowCheckItemOutcome EvaluateRequiredOutputsCheck(WorkflowCheckEvaluationContext context)
    {
        IReadOnlyList<string> requiredPaths = context.RequiredOutputPaths ?? [];
        if (requiredPaths.Count == 0)
        {
            return new WorkflowCheckItemOutcome(WorkflowCheckKind.RequiredOutputs, true, "当前步骤未声明必填 outputs，检查通过。");
        }

        List<string> missingOrInvalid = [];
        string? firstResolved = null;
        string? firstFailureCode = null;

        foreach (string rawPath in requiredPaths)
        {
            string trimmed = rawPath.Trim();
            if (string.IsNullOrEmpty(trimmed))
            {
                continue;
            }

            if (!TryResolveCheckArtifactPath(trimmed, pathScope: "auto", context, out string? resolvedPath, out string? code, out string? err)
                || resolvedPath is null)
            {
                firstFailureCode ??= code ?? "REQUIRED_OUTPUTS_MISSING";
                missingOrInvalid.Add($"'{trimmed}'（{err ?? "不存在"}）");
                continue;
            }

            FileInfo info = new(resolvedPath);
            if (info.Length > WorkflowLimits.MaxCheckArtifactBytes)
            {
                firstFailureCode ??= "ARTIFACT_TOO_LARGE";
                missingOrInvalid.Add($"'{trimmed}'（体积超限）");
                continue;
            }

            string content = File.ReadAllText(resolvedPath, Encoding.UTF8);
            if (string.IsNullOrWhiteSpace(content))
            {
                firstFailureCode ??= "ARTIFACT_EMPTY";
                missingOrInvalid.Add($"'{trimmed}'（内容为空）");
                continue;
            }

            firstResolved ??= resolvedPath;
        }

        if (missingOrInvalid.Count > 0)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.RequiredOutputs,
                false,
                $"必填 outputs 缺失或为空：{string.Join("，", missingOrInvalid)}。",
                firstFailureCode == "ARTIFACT_SANDBOX_VIOLATION" ? "ARTIFACT_SANDBOX_VIOLATION" : "REQUIRED_OUTPUTS_MISSING",
                firstResolved);
        }

        return new WorkflowCheckItemOutcome(
            WorkflowCheckKind.RequiredOutputs,
            true,
            $"全部 {requiredPaths.Count} 个必填 outputs 均已落盘且非空。",
            ResolvedArtifactPath: firstResolved);
    }

    private static WorkflowCheckItemOutcome EvaluateVerdictCheck(
        CompiledWorkflowCheckItem item,
        WorkflowCheckEvaluationContext context)
    {
        string fieldName = string.IsNullOrWhiteSpace(item.VerdictField) ? "verdict" : item.VerdictField.Trim();
        string? resolvedArtifactPath = null;
        string? artifactContent = null;

        string? rawArtifactPath = !string.IsNullOrWhiteSpace(item.ArtifactPath)
            ? WorkflowTemplateRenderer.Render(item.ArtifactPath, context.TemplateContext).Trim()
            : context.DefaultArtifactPath;

        if (!string.IsNullOrWhiteSpace(rawArtifactPath))
        {
            if (TryResolveCheckArtifactPath(rawArtifactPath, item.PathScope, context, out string? fullPath, out string? code, out string? err)
                && fullPath is not null)
            {
                FileInfo info = new(fullPath);
                if (info.Length > WorkflowLimits.MaxCheckArtifactBytes)
                {
                    return new WorkflowCheckItemOutcome(
                        WorkflowCheckKind.Verdict,
                        false,
                        $"裁决产物文件 '{rawArtifactPath}' 超过大小上限。",
                        "ARTIFACT_TOO_LARGE",
                        fullPath);
                }

                resolvedArtifactPath = fullPath;
                artifactContent = File.ReadAllText(fullPath, Encoding.UTF8);
            }
            else if (!string.IsNullOrWhiteSpace(item.ArtifactPath))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.Verdict,
                    false,
                    err ?? $"裁决产物文件 '{rawArtifactPath}' 不存在或越界。",
                    code ?? "ARTIFACT_NOT_FOUND");
            }
        }

        string? fieldFromStepFields = TryGetDictionaryValueIgnoreCase(context.StepFields, fieldName);
        string? extracted = ExtractVerdict(artifactContent, fieldName)
            ?? fieldFromStepFields
            ?? ExtractVerdict(context.StepOutputText, fieldName)
            ?? context.ExplicitVerdict;

        if (string.IsNullOrWhiteSpace(extracted))
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.Verdict,
                false,
                $"未能从产物或步骤输出中提取裁决字段 '{fieldName}'。",
                "VERDICT_NOT_FOUND",
                resolvedArtifactPath);
        }

        string normalized = extracted.Trim().ToLowerInvariant();
        IReadOnlyList<string> passValues = item.PassValues.Count > 0 ? item.PassValues : DefaultPassValues;
        IReadOnlyList<string> failValues = item.FailValues.Count > 0 ? item.FailValues : DefaultFailValues;

        if (!passValues.Any(v => string.Equals(v, normalized, StringComparison.OrdinalIgnoreCase)))
        {
            bool isExplicitFail = failValues.Any(v => string.Equals(v, normalized, StringComparison.OrdinalIgnoreCase));
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.Verdict,
                false,
                isExplicitFail
                    ? $"裁决检查未通过：{fieldName}={extracted}。"
                    : $"裁决字段 '{fieldName}' 的值 '{extracted}' 不在允许的通过值列表中。",
                isExplicitFail ? "VERDICT_FAILED" : "VERDICT_UNRECOGNIZED",
                resolvedArtifactPath);
        }

        if (item.MaxBlockingFindings.HasValue)
        {
            int? blockingCount = ExtractBlockingFindingsCount(artifactContent ?? context.StepOutputText, context.StepFields);
            if (!blockingCount.HasValue)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.Verdict,
                    false,
                    $"配置了 maxBlockingFindings={item.MaxBlockingFindings.Value}，但未在产物或 fields 中找到结构化 blockingFindings / blockingFindingsCount / findings 字段。",
                    "BLOCKING_FINDINGS_MISSING",
                    resolvedArtifactPath);
            }

            if (blockingCount.Value > item.MaxBlockingFindings.Value)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.Verdict,
                    false,
                    $"阻塞级问题数（{blockingCount.Value}）超过允许上限 maxBlockingFindings={item.MaxBlockingFindings.Value}。",
                    "BLOCKING_FINDINGS_EXCEEDED",
                    resolvedArtifactPath);
            }

            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.Verdict,
                true,
                $"裁决检查通过：{fieldName}={extracted}，blockingFindings={blockingCount.Value} <= {item.MaxBlockingFindings.Value}。",
                ResolvedArtifactPath: resolvedArtifactPath);
        }

        return new WorkflowCheckItemOutcome(
            WorkflowCheckKind.Verdict,
            true,
            $"裁决检查通过：{fieldName}={extracted}。",
            ResolvedArtifactPath: resolvedArtifactPath);
    }

    private static bool ResolveEffectiveRequireCandidateMatch(
        CompiledWorkflowCheckItem item,
        WorkflowCheckEvaluationContext context)
    {
        if (!string.IsNullOrWhiteSpace(item.RequireCandidateMatchMode))
        {
            string rawMode = WorkflowTemplateRenderer.ContainsTemplateToken(item.RequireCandidateMatchMode)
                ? WorkflowTemplateRenderer.Render(item.RequireCandidateMatchMode, context.TemplateContext)
                : item.RequireCandidateMatchMode;
            string mode = rawMode.Trim().ToLowerInvariant();
            return mode switch
            {
                "true" => true,
                "false" => false,
                "auto" => context.HasActiveWorkspace || !string.IsNullOrWhiteSpace(context.CurrentCandidateFingerprint),
                _ => item.RequireCandidateMatch
            };
        }

        return item.RequireCandidateMatch;
    }

    private static WorkflowCheckItemOutcome EvaluateReviewerIndependentCheck(
        CompiledWorkflowCheckItem item,
        WorkflowCheckEvaluationContext context)
    {
        bool requireCandidateMatch = ResolveEffectiveRequireCandidateMatch(item, context);

        if (item.StepIds.Count > 0)
        {
            return EvaluateMultiReviewerIndependentCheck(item, context, requireCandidateMatch);
        }

        if (context.CarrierKind == WorkflowCarrierKind.SessionLocal)
        {
            string? auditorId = context.ReviewerAuditorId;
            if (string.IsNullOrWhiteSpace(auditorId))
            {
                auditorId = TryGetDictionaryValueIgnoreCase(context.StepFields, "auditorId")
                    ?? TryGetDictionaryValueIgnoreCase(context.StepFields, "auditor_id")
                    ?? ExtractVerdict(context.StepOutputText, "auditorId")
                    ?? ExtractVerdict(context.StepOutputText, "auditor_id");
            }

            if (string.IsNullOrWhiteSpace(auditorId))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    "session_local 单会话降级模式下，reviewer_independent 要求在 fields 或输出中声明独立 auditorId。",
                    "AUDITOR_ID_REQUIRED");
            }

            string trimmedAuditor = auditorId.Trim();
            if (string.Equals(trimmedAuditor, "self", StringComparison.OrdinalIgnoreCase)
                || (!string.IsNullOrWhiteSpace(context.CurrentSessionId)
                    && string.Equals(trimmedAuditor, context.CurrentSessionId, StringComparison.OrdinalIgnoreCase))
                || (!string.IsNullOrWhiteSpace(context.ImplementationSessionId)
                    && string.Equals(trimmedAuditor, context.ImplementationSessionId, StringComparison.OrdinalIgnoreCase)))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    $"session_local 降级校验失败：auditorId '{trimmedAuditor}' 不得复用当前会话 ID 或使用 'self'。",
                    "AUDITOR_ID_NOT_INDEPENDENT");
            }

            if (context.PreviousAuditorIds is not null && context.PreviousAuditorIds.Contains(trimmedAuditor))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    $"session_local 降级校验失败：auditorId '{trimmedAuditor}' 已在前序轮次中使用，请派遣全新独立子代理并提供新 auditorId。",
                    "AUDITOR_ID_REUSED");
            }

            string diagNote = $"session_local 单会话降级：已通过独立 auditorId='{trimmedAuditor}' 校验（非跨会话物理隔离，请确保由独立子代理执行）。";
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ReviewerIndependent,
                true,
                diagNote,
                DiagnosticNote: diagNote);
        }

        // TaskBound mode: enforce distinct SessionId from upstream implementation step + candidate fingerprint consistency
        if (string.IsNullOrWhiteSpace(context.CurrentSessionId))
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ReviewerIndependent,
                false,
                "无法获取审查步骤的 SessionId，无法证明审查会话独立性。",
                "REVIEWER_SESSION_MISSING");
        }

        string? implSessionId = context.ImplementationSessionId;
        string? implStepLabel = context.ImplementationStepId;
        if (!string.IsNullOrWhiteSpace(item.AgainstStepId))
        {
            implStepLabel = item.AgainstStepId;
            if (context.StepSessionIds is null
                || !context.StepSessionIds.TryGetValue(item.AgainstStepId, out implSessionId)
                || string.IsNullOrWhiteSpace(implSessionId))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    $"未找到指定上游实现步骤 '{item.AgainstStepId}' 的已完成会话 SessionId，无法验证审查独立性。",
                    "IMPLEMENTATION_SESSION_MISSING");
            }
        }

        if (!string.IsNullOrWhiteSpace(implSessionId)
            && string.Equals(context.CurrentSessionId.Trim(), implSessionId.Trim(), StringComparison.OrdinalIgnoreCase))
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ReviewerIndependent,
                false,
                $"审查会话（{context.CurrentSessionId}）与上游实现步骤 '{implStepLabel ?? "implementation"}' 复用了同一 SessionId，违反独立审查要求。",
                "REVIEWER_NOT_INDEPENDENT");
        }

        if (string.IsNullOrWhiteSpace(item.AgainstStepId)
            && context.ImplementationSessionIds is { Count: > 0 }
            && context.ImplementationSessionIds.Contains(context.CurrentSessionId.Trim()))
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ReviewerIndependent,
                false,
                $"审查会话（{context.CurrentSessionId}）与本运行中的代码/写入实现会话复用了同一 SessionId，违反独立审查要求。",
                "REVIEWER_NOT_INDEPENDENT");
        }

        if (requireCandidateMatch)
        {
            string? reviewerFp = context.ReviewerCandidateFingerprint ?? context.ReviewedCandidateFingerprint;
            if (string.IsNullOrWhiteSpace(context.CurrentCandidateFingerprint))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    "当前工作区缺少有效候选指纹（candidateFingerprint），无法校验审查指纹一致性。",
                    "CANDIDATE_FINGERPRINT_MISSING");
            }

            if (string.IsNullOrWhiteSpace(reviewerFp))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    "缺少审查步骤对应的候选指纹（candidateFingerprint），无法证明审查的是当前工作区代码。",
                    "REVIEW_FINGERPRINT_MISSING");
            }

            if (!string.Equals(reviewerFp.Trim(), context.CurrentCandidateFingerprint.Trim(), StringComparison.Ordinal))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    $"审查指纹（{reviewerFp}）与当前工作区候选指纹（{context.CurrentCandidateFingerprint}）不一致。",
                    "REVIEW_FINGERPRINT_MISMATCH");
            }
        }

        return new WorkflowCheckItemOutcome(
            WorkflowCheckKind.ReviewerIndependent,
            true,
            $"独立审查校验通过（reviewerSession={context.CurrentSessionId} != implSession={implSessionId ?? "-"}）。");
    }

    private static WorkflowCheckItemOutcome EvaluateMultiReviewerIndependentCheck(
        CompiledWorkflowCheckItem item,
        WorkflowCheckEvaluationContext context,
        bool requireCandidateMatch)
    {
        List<string> activeStepIds = [];
        foreach (string revStepId in item.StepIds)
        {
            if (context.Graph is not null)
            {
                CompiledWorkflowParallelBranch? branch = context.Graph.FindBranch(revStepId);
                if (branch is not null && !string.IsNullOrWhiteSpace(branch.When))
                {
                    string renderedBranchWhen = WorkflowTemplateRenderer.Render(branch.When, context.TemplateContext).Trim();
                    if (!EvaluateSafeBooleanExpression(renderedBranchWhen))
                    {
                        continue;
                    }
                }
                else
                {
                    CompiledWorkflowStep? revStep = context.Graph.FindStep(revStepId);
                    if (revStep is not null && !string.IsNullOrWhiteSpace(revStep.When))
                    {
                        string renderedStepWhen = WorkflowTemplateRenderer.Render(revStep.When, context.TemplateContext).Trim();
                        if (!EvaluateSafeBooleanExpression(renderedStepWhen))
                        {
                            continue;
                        }
                    }
                }
            }

            activeStepIds.Add(revStepId);
        }

        if (activeStepIds.Count == 0)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ReviewerIndependent,
                false,
                "所有评审分支均被 when 条件跳过，缺少至少 1 个活跃独立评审者。",
                "NO_ACTIVE_REVIEWER");
        }

        if (context.CarrierKind == WorkflowCarrierKind.SessionLocal)
        {
            HashSet<string> seenAuditors = new(StringComparer.OrdinalIgnoreCase);
            List<string> resolvedPairs = [];

            foreach (string revStepId in activeStepIds)
            {
                string? auditorId = null;
                if (context.StepAuditorIds is not null && context.StepAuditorIds.TryGetValue(revStepId, out string? explicitAud))
                {
                    auditorId = explicitAud;
                }
                if (string.IsNullOrWhiteSpace(auditorId) && context.TemplateContext.Steps.TryGetValue(revStepId, out WorkflowStepOutput? stepOut))
                {
                    auditorId = TryGetDictionaryValueIgnoreCase(stepOut.Fields, "auditorId")
                        ?? TryGetDictionaryValueIgnoreCase(stepOut.Fields, "auditor_id")
                        ?? ExtractVerdict(stepOut.Output, "auditorId")
                        ?? ExtractVerdict(stepOut.Output, "auditor_id");
                }

                if (string.IsNullOrWhiteSpace(auditorId))
                {
                    return new WorkflowCheckItemOutcome(
                        WorkflowCheckKind.ReviewerIndependent,
                        false,
                        $"session_local 模式下，审查步骤 '{revStepId}' 缺少独立 auditorId。",
                        "AUDITOR_ID_REQUIRED");
                }

                string trimmedAuditor = auditorId.Trim();
                if (string.Equals(trimmedAuditor, "self", StringComparison.OrdinalIgnoreCase)
                    || (!string.IsNullOrWhiteSpace(context.CurrentSessionId)
                        && string.Equals(trimmedAuditor, context.CurrentSessionId, StringComparison.OrdinalIgnoreCase))
                    || (!string.IsNullOrWhiteSpace(context.ImplementationSessionId)
                        && string.Equals(trimmedAuditor, context.ImplementationSessionId, StringComparison.OrdinalIgnoreCase)))
                {
                    return new WorkflowCheckItemOutcome(
                        WorkflowCheckKind.ReviewerIndependent,
                        false,
                        $"session_local 模式下，审查步骤 '{revStepId}' 的 auditorId '{trimmedAuditor}' 不独立。",
                        "AUDITOR_ID_NOT_INDEPENDENT");
                }

                if (item.RequireDistinctReviewers && !seenAuditors.Add(trimmedAuditor))
                {
                    return new WorkflowCheckItemOutcome(
                        WorkflowCheckKind.ReviewerIndependent,
                        false,
                        $"多独立评审校验失败：审查步骤 '{revStepId}' 与其他评审步骤复用了相同的 auditorId '{trimmedAuditor}'。",
                        "REVIEWERS_NOT_DISTINCT");
                }

                resolvedPairs.Add($"{revStepId}={trimmedAuditor}");
            }

            string diag = $"session_local 多评审校验通过（{string.Join(", ", resolvedPairs)}）。";
            return new WorkflowCheckItemOutcome(WorkflowCheckKind.ReviewerIndependent, true, diag, DiagnosticNote: diag);
        }

        // TaskBound multi-reviewer validation
        string? implSessionId = context.ImplementationSessionId;
        string? implStepLabel = context.ImplementationStepId;
        if (!string.IsNullOrWhiteSpace(item.AgainstStepId))
        {
            implStepLabel = item.AgainstStepId;
            if (context.StepSessionIds is null
                || !context.StepSessionIds.TryGetValue(item.AgainstStepId, out implSessionId)
                || string.IsNullOrWhiteSpace(implSessionId))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    $"未找到指定上游实现步骤 '{item.AgainstStepId}' 的已完成会话 SessionId，无法验证多审查独立性。",
                    "IMPLEMENTATION_SESSION_MISSING");
            }
        }

        if (requireCandidateMatch && string.IsNullOrWhiteSpace(context.CurrentCandidateFingerprint))
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ReviewerIndependent,
                false,
                "当前工作区缺少有效候选指纹（candidateFingerprint），无法校验多审查指纹一致性。",
                "CANDIDATE_FINGERPRINT_MISSING");
        }

        HashSet<string> seenReviewerSessions = new(StringComparer.OrdinalIgnoreCase);
        List<string> summaryParts = [];
        int carriedForwardCount = 0;
        int activeFreshMatchedCount = 0;

        foreach (string revStepId in activeStepIds)
        {
            string? revSessionId = null;
            if (context.StepSessionIds is not null)
            {
                context.StepSessionIds.TryGetValue(revStepId, out revSessionId);
            }
            if (string.IsNullOrWhiteSpace(revSessionId)
                && string.Equals(revStepId, context.TemplateContext.StepId, StringComparison.Ordinal))
            {
                revSessionId = context.CurrentSessionId;
            }

            if (string.IsNullOrWhiteSpace(revSessionId))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    $"无法获取审查步骤 '{revStepId}' 的 SessionId，无法证明审查独立性。",
                    "REVIEWER_SESSION_MISSING");
            }

            string trimmedRevSession = revSessionId.Trim();
            if ((!string.IsNullOrWhiteSpace(implSessionId)
                    && string.Equals(trimmedRevSession, implSessionId.Trim(), StringComparison.OrdinalIgnoreCase))
                || (string.IsNullOrWhiteSpace(item.AgainstStepId)
                    && context.ImplementationSessionIds is { Count: > 0 }
                    && context.ImplementationSessionIds.Contains(trimmedRevSession)))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    $"审查步骤 '{revStepId}' 的会话（{trimmedRevSession}）与上游实现步骤 '{implStepLabel ?? "implementation"}' 复用了同一 SessionId。",
                    "REVIEWER_NOT_INDEPENDENT");
            }

            if (item.RequireDistinctReviewers && !seenReviewerSessions.Add(trimmedRevSession))
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.ReviewerIndependent,
                    false,
                    $"多独立评审校验失败：审查步骤 '{revStepId}' 与其他评审步骤复用了同一会话（{trimmedRevSession}）。",
                    "REVIEWERS_NOT_DISTINCT");
            }

            bool isCarriedForward = context.CarriedForwardPassedBranchIds is not null
                && context.CarriedForwardPassedBranchIds.Contains(revStepId);

            if (requireCandidateMatch)
            {
                if (isCarriedForward)
                {
                    carriedForwardCount++;
                }
                else
                {
                    string? revFp = null;
                    if (context.StepCandidateFingerprints is not null
                        && context.StepCandidateFingerprints.TryGetValue(revStepId, out string? explicitFp))
                    {
                        revFp = explicitFp;
                    }
                    if (string.IsNullOrWhiteSpace(revFp)
                        && context.TemplateContext.Steps.TryGetValue(revStepId, out WorkflowStepOutput? stepOut))
                    {
                        revFp = stepOut.CandidateFingerprint;
                    }

                    if (string.IsNullOrWhiteSpace(revFp))
                    {
                        return new WorkflowCheckItemOutcome(
                            WorkflowCheckKind.ReviewerIndependent,
                            false,
                            $"审查步骤 '{revStepId}' 缺少候选指纹（candidateFingerprint），无法证明审查的是当前工作区代码。",
                            "REVIEW_FINGERPRINT_MISSING");
                    }

                    if (!string.Equals(revFp.Trim(), context.CurrentCandidateFingerprint!.Trim(), StringComparison.Ordinal))
                    {
                        return new WorkflowCheckItemOutcome(
                            WorkflowCheckKind.ReviewerIndependent,
                            false,
                            $"审查步骤 '{revStepId}' 的指纹（{revFp}）与当前工作区候选指纹（{context.CurrentCandidateFingerprint}）不一致。",
                            "REVIEW_FINGERPRINT_MISMATCH");
                    }

                    activeFreshMatchedCount++;
                }
            }

            summaryParts.Add(isCarriedForward ? $"{revStepId}:{trimmedRevSession}(carried)" : $"{revStepId}:{trimmedRevSession}");
        }

        if (requireCandidateMatch && carriedForwardCount > 0 && activeFreshMatchedCount == 0)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ReviewerIndependent,
                false,
                "全部活跃评审分支均来自前轮结转，缺少至少 1 个针对最新候选指纹执行的活跃独立评审分支。",
                "REVIEW_FINGERPRINT_MISMATCH");
        }

        return new WorkflowCheckItemOutcome(
            WorkflowCheckKind.ReviewerIndependent,
            true,
            $"多独立审查校验通过（{string.Join(", ", summaryParts)}；implSession={implSessionId ?? "-"}）。");
    }

    private static WorkflowCheckItemOutcome EvaluateTestPassedCheck(
        CompiledWorkflowCheckItem item,
        WorkflowCheckEvaluationContext context)
    {
        if (context.CarrierKind == WorkflowCarrierKind.SessionLocal)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.TestPassed,
                false,
                "session_local 模式不支持托管测试校验（test_passed），请通过 task_bound 工单运行。",
                "TEST_PASSED_UNSUPPORTED_IN_SESSION_LOCAL");
        }

        if (context.CarrierKind == WorkflowCarrierKind.Delegated)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.TestPassed,
                false,
                "delegated 只读委派模式不支持托管测试校验（test_passed），请通过 task_bound 工单运行。",
                "TEST_PASSED_UNSUPPORTED_IN_DELEGATED");
        }

        if (!context.HasActiveWorkspace)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.TestPassed,
                false,
                "当前工单没有活跃隔离工作区，无法验证托管测试通过记录。",
                "NO_ACTIVE_WORKSPACE");
        }

        if (!context.CandidateIsClean)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.TestPassed,
                false,
                "当前工作区存在未提交脏改动，托管测试通过状态已失效。",
                "CANDIDATE_DIRTY");
        }

        if (string.IsNullOrWhiteSpace(context.CurrentCandidateFingerprint))
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.TestPassed,
                false,
                "未能采集到当前工作区精确候选指纹，无法校验托管测试通过状态。",
                "CANDIDATE_FINGERPRINT_MISSING");
        }

        string renderedPreset = !string.IsNullOrWhiteSpace(item.VerifyPreset)
            ? WorkflowTemplateRenderer.Render(item.VerifyPreset, context.TemplateContext).Trim()
            : string.Empty;
        string requiredPreset = !string.IsNullOrWhiteSpace(renderedPreset)
            ? renderedPreset
            : (!string.IsNullOrWhiteSpace(context.DefaultVerifyPreset)
                ? context.DefaultVerifyPreset.Trim()
                : BoardCoreConsts.VERIFY_PRESET_DEFAULT);

        if (context.TestPassedChecker is not null)
        {
            (bool passed, string? verifiedPreset, string? failCode, string detail) = context.TestPassedChecker(requiredPreset);
            if (passed)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.TestPassed,
                    true,
                    string.IsNullOrWhiteSpace(detail)
                        ? $"当前候选指纹已通过覆盖 '{requiredPreset}' 的托管测试（verifiedPreset={verifiedPreset ?? requiredPreset}）。"
                        : detail);
            }

            // Fallback to explicit VerifiedTestEvidences if supplied
            if (TryMatchVerifiedTestEvidences(context, requiredPreset, out WorkflowVerifiedTestEvidence? fallbackMatch)
                && fallbackMatch is not null)
            {
                return new WorkflowCheckItemOutcome(
                    WorkflowCheckKind.TestPassed,
                    true,
                    $"当前候选指纹（{context.CurrentCandidateFingerprint[..Math.Min(12, context.CurrentCandidateFingerprint.Length)]}）已通过覆盖 '{requiredPreset}' 的托管测试（verifiedPreset={fallbackMatch.VerifyPreset}）。");
            }

            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.TestPassed,
                false,
                string.IsNullOrWhiteSpace(detail)
                    ? $"当前候选指纹尚未通过覆盖 '{requiredPreset}' 的托管测试。"
                    : detail,
                failCode ?? "TEST_NOT_PASSED");
        }

        if (TryMatchVerifiedTestEvidences(context, requiredPreset, out WorkflowVerifiedTestEvidence? matched)
            && matched is not null)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.TestPassed,
                true,
                $"当前候选指纹（{context.CurrentCandidateFingerprint[..Math.Min(12, context.CurrentCandidateFingerprint.Length)]}）已通过覆盖 '{requiredPreset}' 的托管测试（verifiedPreset={matched.VerifyPreset}）。");
        }

        return new WorkflowCheckItemOutcome(
            WorkflowCheckKind.TestPassed,
            false,
            $"当前候选指纹（{context.CurrentCandidateFingerprint[..Math.Min(12, context.CurrentCandidateFingerprint.Length)]}）尚未通过覆盖 '{requiredPreset}' 的托管测试。",
            "TEST_NOT_PASSED");
    }

    private static bool TryMatchVerifiedTestEvidences(
        WorkflowCheckEvaluationContext context,
        string requiredPreset,
        out WorkflowVerifiedTestEvidence? matched)
    {
        if (context.VerifiedTestEvidences is null || string.IsNullOrWhiteSpace(context.CurrentCandidateFingerprint))
        {
            matched = null;
            return false;
        }

        Func<string?, string?, bool> covers = context.DoesVerifyPresetCover
            ?? ((verified, required) => string.Equals(
                string.IsNullOrWhiteSpace(verified) ? BoardCoreConsts.VERIFY_PRESET_DEFAULT : verified.Trim(),
                string.IsNullOrWhiteSpace(required) ? BoardCoreConsts.VERIFY_PRESET_DEFAULT : required.Trim(),
                StringComparison.OrdinalIgnoreCase));

        foreach (WorkflowVerifiedTestEvidence ev in context.VerifiedTestEvidences)
        {
            if (string.Equals(ev.CandidateFingerprint, context.CurrentCandidateFingerprint, StringComparison.OrdinalIgnoreCase)
                && covers(ev.VerifyPreset, requiredPreset))
            {
                matched = ev;
                return true;
            }
        }

        matched = null;
        return false;
    }

    private static WorkflowCheckItemOutcome EvaluateWorkspaceCleanCheck(WorkflowCheckEvaluationContext context)
    {
        if (context.CarrierKind is WorkflowCarrierKind.SessionLocal or WorkflowCarrierKind.Delegated || !context.HasActiveWorkspace)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.WorkspaceClean,
                false,
                "当前没有活跃隔离工作区，无法执行 workspace_clean 检查。",
                "NO_ACTIVE_WORKSPACE");
        }

        if (!context.CandidateIsClean)
        {
            string dirtyHint = context.DirtyFiles is { Count: > 0 }
                ? $"（未提交文件：{string.Join("、", context.DirtyFiles.Take(8))}）"
                : string.Empty;
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.WorkspaceClean,
                false,
                $"工作区存在未提交脏改动{dirtyHint}。",
                "WORKSPACE_DIRTY");
        }

        return new WorkflowCheckItemOutcome(WorkflowCheckKind.WorkspaceClean, true, "工作区干净，无未提交脏改动。");
    }

    private static WorkflowCheckItemOutcome EvaluateHasChangesCheck(WorkflowCheckEvaluationContext context)
    {
        if (context.CarrierKind is WorkflowCarrierKind.SessionLocal or WorkflowCarrierKind.Delegated || !context.HasActiveWorkspace)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.HasChanges,
                false,
                "当前没有活跃隔离工作区，无法校验相对基线的改动（has_changes）。",
                "NO_ACTIVE_WORKSPACE");
        }

        bool hasChanges = context.HasChanges ?? ((context.ChangedPathsCount ?? 0) > 0 || !context.CandidateIsClean);
        if (!hasChanges)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.HasChanges,
                false,
                "相对基线不存在任何有效提交或文件改动。",
                "NO_CHANGES_DETECTED");
        }

        string countHint = context.ChangedPathsCount.HasValue ? $"（共 {context.ChangedPathsCount.Value} 个改动路径）" : string.Empty;
        return new WorkflowCheckItemOutcome(WorkflowCheckKind.HasChanges, true, $"相对基线存在有效改动{countHint}。");
    }

    private static WorkflowCheckItemOutcome EvaluateScopeCompliantCheck(WorkflowCheckEvaluationContext context)
    {
        if (context.CarrierKind == WorkflowCarrierKind.SessionLocal)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ScopeCompliant,
                false,
                "session_local 模式不支持工单修改范围校验（scope_compliant）。",
                "SCOPE_CHECK_UNSUPPORTED_IN_SESSION_LOCAL");
        }

        if (context.CarrierKind == WorkflowCarrierKind.Delegated)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ScopeCompliant,
                false,
                "delegated 只读委派模式不支持工单修改范围校验（scope_compliant）。",
                "SCOPE_CHECK_UNSUPPORTED_IN_DELEGATED");
        }

        if (!context.HasActiveWorkspace)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ScopeCompliant,
                false,
                "当前工单没有活跃隔离工作区，无法执行 scope_compliant 检查。",
                "NO_ACTIVE_WORKSPACE");
        }

        if (!context.ScopeIsCompliant.HasValue)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ScopeCompliant,
                false,
                "缺少范围治理评估结果，无法确认改动文件是否合规。",
                "SCOPE_EVALUATION_UNAVAILABLE");
        }

        if (!context.ScopeIsCompliant.Value)
        {
            return new WorkflowCheckItemOutcome(
                WorkflowCheckKind.ScopeCompliant,
                false,
                string.IsNullOrWhiteSpace(context.ScopeFailureSummary)
                    ? "改动文件超出工单 AllowedScopes 或触犯 ExcludedScopes。"
                    : context.ScopeFailureSummary,
                "SCOPE_VIOLATION");
        }

        return new WorkflowCheckItemOutcome(WorkflowCheckKind.ScopeCompliant, true, "改动文件严格满足工单 AllowedScopes 与 ExcludedScopes 约束。");
    }

    private static WorkflowCheckItemOutcome EvaluateExpressionCheck(
        CompiledWorkflowCheckItem item,
        WorkflowCheckEvaluationContext context)
    {
        if (string.IsNullOrWhiteSpace(item.Expression))
        {
            return new WorkflowCheckItemOutcome(WorkflowCheckKind.Expression, false, "expression 检查缺少表达式内容。", "EXPRESSION_EMPTY");
        }

        string renderedExpr = WorkflowTemplateRenderer.Render(item.Expression, context.TemplateContext).Trim();
        bool passed = EvaluateSafeBooleanExpression(renderedExpr);
        return passed
            ? new WorkflowCheckItemOutcome(WorkflowCheckKind.Expression, true, $"表达式检查通过：{renderedExpr}")
            : new WorkflowCheckItemOutcome(WorkflowCheckKind.Expression, false, $"表达式检查未通过：{renderedExpr}", "EXPRESSION_FALSE");
    }

    private static bool TryResolveCheckArtifactPath(
        string rawRelPath,
        string? pathScope,
        WorkflowCheckEvaluationContext context,
        out string? resolvedFullPath,
        out string? failureCode,
        out string? errorMessage)
    {
        resolvedFullPath = null;
        failureCode = null;
        errorMessage = null;

        string relPath = rawRelPath.Trim();
        string effectiveScope = string.IsNullOrWhiteSpace(pathScope) ? "auto" : pathScope.Trim().ToLowerInvariant();
        if (relPath.StartsWith("workspace:", StringComparison.OrdinalIgnoreCase))
        {
            effectiveScope = "workspace";
            relPath = relPath["workspace:".Length..].Trim();
        }
        else if (relPath.StartsWith("storage:", StringComparison.OrdinalIgnoreCase))
        {
            effectiveScope = "storage";
            relPath = relPath["storage:".Length..].Trim();
        }

        if (string.IsNullOrWhiteSpace(relPath))
        {
            failureCode = "ARTIFACT_PATH_EMPTY";
            errorMessage = "产物相对路径不能为空。";
            return false;
        }

        static bool TryCheckUnderRoot(
            string rootDir,
            string relativePath,
            out string? candidatePath,
            out bool sandboxViolation,
            out string? err)
        {
            candidatePath = null;
            sandboxViolation = false;
            err = null;

            if (!WorkflowLibraryStore.TryResolveSandboxedPath(rootDir, relativePath, out string? fullPath, out string? pathErr)
                || fullPath is null)
            {
                sandboxViolation = true;
                err = pathErr ?? $"产物路径 '{relativePath}' 越出允许沙箱目录。";
                return false;
            }

            if (!WorkflowLibraryStore.EnsureNoSymlinkEscape(rootDir, fullPath, out string? symlinkErr))
            {
                sandboxViolation = true;
                err = symlinkErr ?? $"产物路径 '{relativePath}' 包含越出沙箱目录的符号链接或目录联接。";
                return false;
            }

            candidatePath = fullPath;
            return File.Exists(fullPath);
        }

        if (effectiveScope == "storage")
        {
            if (string.IsNullOrWhiteSpace(context.StorageDirPath))
            {
                failureCode = "STORAGE_DIR_MISSING";
                errorMessage = $"未配置运行存储目录，无法读取产物 '{relPath}'。";
                return false;
            }

            if (TryCheckUnderRoot(context.StorageDirPath, relPath, out string? path, out bool violation, out string? err))
            {
                resolvedFullPath = path;
                return true;
            }

            failureCode = violation ? "ARTIFACT_SANDBOX_VIOLATION" : "ARTIFACT_NOT_FOUND";
            errorMessage = violation ? err : $"必需产物文件不存在（storage）：'{relPath}'。";
            return false;
        }

        if (effectiveScope == "workspace")
        {
            if (string.IsNullOrWhiteSpace(context.WorkspaceDirPath))
            {
                failureCode = "WORKSPACE_DIR_MISSING";
                errorMessage = $"当前运行没有活跃工作区，无法读取工作区文件 '{relPath}'。";
                return false;
            }

            if (TryCheckUnderRoot(context.WorkspaceDirPath, relPath, out string? path, out bool violation, out string? err))
            {
                resolvedFullPath = path;
                return true;
            }

            failureCode = violation ? "ARTIFACT_SANDBOX_VIOLATION" : "ARTIFACT_NOT_FOUND";
            errorMessage = violation ? err : $"必需工作区文件不存在（workspace）：'{relPath}'。";
            return false;
        }

        // auto: check storage first, then workspace (reject sandbox violation immediately on either root)
        bool hasAnyRoot = false;
        if (!string.IsNullOrWhiteSpace(context.StorageDirPath))
        {
            hasAnyRoot = true;
            if (TryCheckUnderRoot(context.StorageDirPath, relPath, out string? storagePath, out bool storageViolation, out string? storageErr))
            {
                resolvedFullPath = storagePath;
                return true;
            }

            if (storageViolation)
            {
                failureCode = "ARTIFACT_SANDBOX_VIOLATION";
                errorMessage = storageErr;
                return false;
            }
        }

        if (!string.IsNullOrWhiteSpace(context.WorkspaceDirPath))
        {
            hasAnyRoot = true;
            if (TryCheckUnderRoot(context.WorkspaceDirPath, relPath, out string? wsPath, out bool wsViolation, out string? wsErr))
            {
                resolvedFullPath = wsPath;
                return true;
            }

            if (wsViolation)
            {
                failureCode = "ARTIFACT_SANDBOX_VIOLATION";
                errorMessage = wsErr;
                return false;
            }
        }

        if (!hasAnyRoot)
        {
            failureCode = "STORAGE_DIR_MISSING";
            errorMessage = $"未配置运行存储目录或工作区，无法读取产物 '{relPath}'。";
            return false;
        }

        failureCode = "ARTIFACT_NOT_FOUND";
        errorMessage = $"必需产物文件不存在：'{relPath}'。";
        return false;
    }

    /// <summary>
    /// 加固版终轮 [P0] 阻塞发现分析器：
    /// 1. 先剥除 fenced code blocks（``` / ~~~）防示例代码误报；
    /// 2. 显式 Verdict: BLOCKED 强制拦截（effectiveP0 >= 1）；
    /// 3. 提取结构化 p0Findings / p0Count 声明计数；
    /// 4. 严格匹配 JSON findings 或 Markdown 列表/编号项起始的严重度标签（允许 ** / __ / ` 包裹及空格），排除叙述句与空标题；
    /// 5. Math.Max(declaredP0, scannedP0) 防造假；
    /// 6. 对存在阻塞项或非通过裁决但完全无标签的老式散文报告保守拦截（HasUnclassifiedBlocking = true）。
    /// </summary>
    public static WorkflowP0FindingsAnalysis AnalyzeP0Findings(
        string? content,
        IReadOnlyDictionary<string, string>? fields = null,
        string? explicitVerdict = null)
    {
        string? rawVerdict = ExtractVerdict(content, "verdict")
            ?? TryGetDictionaryValueIgnoreCase(fields, "verdict")
            ?? explicitVerdict;
        bool isBlocked = !string.IsNullOrWhiteSpace(rawVerdict)
            && string.Equals(rawVerdict.Trim(), "blocked", StringComparison.OrdinalIgnoreCase);
        bool isPassVerdict = !string.IsNullOrWhiteSpace(rawVerdict)
            && DefaultPassValues.Any(v => string.Equals(v, rawVerdict.Trim(), StringComparison.OrdinalIgnoreCase));

        string strippedContent = StripFencedCodeBlocks(content);
        int? blockingCount = ExtractBlockingFindingsCount(content, fields);
        int? declaredP0 = ExtractDeclaredP0Count(strippedContent, fields);

        int scannedP0 = 0;
        int scannedNonP0 = 0;
        bool parsedAsJson = false;

        if (!string.IsNullOrWhiteSpace(content))
        {
            string trimmed = content.Trim();
            if (trimmed.StartsWith('{') && trimmed.EndsWith('}'))
            {
                try
                {
                    using JsonDocument doc = JsonDocument.Parse(trimmed);
                    if (doc.RootElement.ValueKind == JsonValueKind.Object)
                    {
                        parsedAsJson = true;
                        ScanJsonObjectFindings(doc.RootElement, ref declaredP0, ref scannedP0, ref scannedNonP0);
                    }
                }
                catch (JsonException)
                {
                    parsedAsJson = false;
                }
            }
        }

        if (!parsedAsJson && !string.IsNullOrWhiteSpace(strippedContent))
        {
            using StringReader reader = new(strippedContent);
            string? line;
            while ((line = reader.ReadLine()) is not null)
            {
                Match m = SeverityListItemRegex().Match(line);
                if (!m.Success)
                {
                    continue;
                }

                string sev = m.Groups["sev"].Value;
                if (P0Severities.Contains(sev))
                {
                    scannedP0++;
                }
                else if (NonP0Severities.Contains(sev))
                {
                    scannedNonP0++;
                }
            }
        }

        int effectiveP0 = Math.Max(declaredP0 ?? 0, scannedP0);
        if (isBlocked && effectiveP0 == 0)
        {
            effectiveP0 = 1;
        }

        bool hasUnclassifiedBlocking =
            !declaredP0.HasValue
            && scannedP0 == 0
            && scannedNonP0 == 0
            && ((blockingCount is > 0) || (!isPassVerdict && !string.IsNullOrWhiteSpace(rawVerdict)));

        string summary = isBlocked
            ? $"裁决为 BLOCKED，强制拦截（effectiveP0={effectiveP0}）。"
            : effectiveP0 > 0
                ? $"检测到 {effectiveP0} 个 [P0]/阻塞级问题（declared={declaredP0?.ToString(CultureInfo.InvariantCulture) ?? "-"}, scannedP0={scannedP0}, scannedNonP0={scannedNonP0}），拒绝自动收敛。"
                : hasUnclassifiedBlocking
                    ? $"报告存在未标注严重度等级的阻塞/待改内容（blockingFindings={blockingCount?.ToString(CultureInfo.InvariantCulture) ?? "-"}, verdict={rawVerdict ?? "-"}），保守拦截交人工确认。"
                    : $"无 [P0] 阻塞项（declared={declaredP0?.ToString(CultureInfo.InvariantCulture) ?? "-"}, scannedP0={scannedP0}, scannedNonP0={scannedNonP0}），允许终轮降级收敛。";

        return new WorkflowP0FindingsAnalysis(
            EffectiveP0Count: effectiveP0,
            DeclaredP0Count: declaredP0,
            ScannedP0Count: scannedP0,
            ScannedNonP0Count: scannedNonP0,
            BlockingFindingsCount: blockingCount,
            IsExplicitBlockedVerdict: isBlocked,
            HasUnclassifiedBlocking: hasUnclassifiedBlocking,
            Summary: summary);
    }

    private static string StripFencedCodeBlocks(string? content)
    {
        if (string.IsNullOrEmpty(content))
        {
            return string.Empty;
        }

        StringBuilder sb = new(content.Length);
        bool inFence = false;
        char fenceChar = '\0';
        int fenceLen = 0;

        using StringReader reader = new(content);
        string? line;
        while ((line = reader.ReadLine()) is not null)
        {
            string trimmedStart = line.TrimStart();
            if (!inFence)
            {
                if (TryGetFenceMarker(trimmedStart, out char ch, out int len))
                {
                    inFence = true;
                    fenceChar = ch;
                    fenceLen = len;
                    continue;
                }

                sb.AppendLine(line);
            }
            else
            {
                if (TryGetFenceMarker(trimmedStart, out char closeCh, out int closeLen)
                    && closeCh == fenceChar
                    && closeLen >= fenceLen
                    && string.IsNullOrWhiteSpace(trimmedStart[closeLen..]))
                {
                    inFence = false;
                    fenceChar = '\0';
                    fenceLen = 0;
                }
            }
        }

        return sb.ToString();
    }

    private static bool TryGetFenceMarker(string trimmedStart, out char fenceChar, out int length)
    {
        fenceChar = '\0';
        length = 0;
        if (trimmedStart.Length < 3)
        {
            return false;
        }

        char first = trimmedStart[0];
        if (first is not ('`' or '~'))
        {
            return false;
        }

        int count = 0;
        while (count < trimmedStart.Length && trimmedStart[count] == first)
        {
            count++;
        }

        if (count < 3)
        {
            return false;
        }

        fenceChar = first;
        length = count;
        return true;
    }

    private static int? ExtractDeclaredP0Count(
        string strippedContent,
        IReadOnlyDictionary<string, string>? fields)
    {
        if (!string.IsNullOrWhiteSpace(strippedContent))
        {
            foreach (string key in P0CountKeys)
            {
                string? rawVal = ExtractVerdict(strippedContent, key);
                if (!string.IsNullOrWhiteSpace(rawVal)
                    && int.TryParse(rawVal.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed)
                    && parsed >= 0)
                {
                    return parsed;
                }
            }
        }

        if (fields is not null)
        {
            foreach (string key in P0CountKeys)
            {
                string? rawField = TryGetDictionaryValueIgnoreCase(fields, key);
                if (!string.IsNullOrWhiteSpace(rawField)
                    && int.TryParse(rawField.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed)
                    && parsed >= 0)
                {
                    return parsed;
                }
            }
        }

        return null;
    }

    private static void ScanJsonObjectFindings(
        JsonElement obj,
        ref int? declaredP0,
        ref int scannedP0,
        ref int scannedNonP0)
    {
        foreach (JsonProperty prop in obj.EnumerateObject())
        {
            if (P0CountKeys.Any(k => string.Equals(k, prop.Name, StringComparison.OrdinalIgnoreCase)))
            {
                if (prop.Value.ValueKind == JsonValueKind.Number && prop.Value.TryGetInt32(out int num) && num >= 0)
                {
                    declaredP0 = num;
                }
                else if (prop.Value.ValueKind == JsonValueKind.String
                    && int.TryParse(prop.Value.GetString(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed)
                    && parsed >= 0)
                {
                    declaredP0 = parsed;
                }
            }

            if ((string.Equals(prop.Name, "findings", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(prop.Name, "blockingFindings", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(prop.Name, "blocking_findings", StringComparison.OrdinalIgnoreCase))
                && prop.Value.ValueKind == JsonValueKind.Array)
            {
                foreach (JsonElement elem in prop.Value.EnumerateArray())
                {
                    if (elem.ValueKind == JsonValueKind.String)
                    {
                        ClassifyDelimitedFindingText(elem.GetString(), ref scannedP0, ref scannedNonP0);
                    }
                    else if (elem.ValueKind == JsonValueKind.Object)
                    {
                        ClassifyJsonFindingObject(elem, ref scannedP0, ref scannedNonP0);
                    }
                }
            }
        }
    }

    private static void ClassifyDelimitedFindingText(string? rawText, ref int scannedP0, ref int scannedNonP0)
    {
        if (string.IsNullOrWhiteSpace(rawText))
        {
            return;
        }

        string[] segments = rawText.Split(['\n', '\r', ';', '；'], StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        foreach (string seg in segments)
        {
            Match m = SeveritySegmentPrefixRegex().Match(seg);
            if (!m.Success)
            {
                continue;
            }

            string sev = m.Groups["sev"].Value;
            if (P0Severities.Contains(sev))
            {
                scannedP0++;
            }
            else if (NonP0Severities.Contains(sev))
            {
                scannedNonP0++;
            }
        }
    }

    private static void ClassifyJsonFindingObject(JsonElement elem, ref int scannedP0, ref int scannedNonP0)
    {
        string? severity = null;
        string? text = null;
        foreach (JsonProperty p in elem.EnumerateObject())
        {
            if ((string.Equals(p.Name, "severity", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(p.Name, "level", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(p.Name, "priority", StringComparison.OrdinalIgnoreCase))
                && p.Value.ValueKind == JsonValueKind.String)
            {
                severity = p.Value.GetString()?.Trim();
            }
            else if ((string.Equals(p.Name, "title", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(p.Name, "message", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(p.Name, "summary", StringComparison.OrdinalIgnoreCase)
                 || string.Equals(p.Name, "description", StringComparison.OrdinalIgnoreCase))
                && p.Value.ValueKind == JsonValueKind.String)
            {
                text ??= p.Value.GetString();
            }
        }

        if (!string.IsNullOrWhiteSpace(severity))
        {
            string norm = severity.Trim('[', ']', ' ');
            if (P0Severities.Contains(norm))
            {
                scannedP0++;
                return;
            }

            if (NonP0Severities.Contains(norm))
            {
                scannedNonP0++;
                return;
            }
        }

        ClassifyDelimitedFindingText(text, ref scannedP0, ref scannedNonP0);
    }

    public static int? ExtractBlockingFindingsCount(
        string? content,
        IReadOnlyDictionary<string, string>? fields = null)
    {
        if (!string.IsNullOrWhiteSpace(content))
        {
            string trimmed = content.Trim();
            if (trimmed.StartsWith('{') && trimmed.EndsWith('}'))
            {
                try
                {
                    using JsonDocument doc = JsonDocument.Parse(trimmed);
                    if (doc.RootElement.ValueKind == JsonValueKind.Object)
                    {
                        int? fromJson = TryExtractBlockingCountFromJsonObject(doc.RootElement);
                        if (fromJson.HasValue)
                        {
                            return fromJson.Value;
                        }
                    }
                }
                catch (JsonException)
                {
                    // Fall through to frontmatter / line-based parsing
                }
            }

            foreach (string key in BlockingCountKeys)
            {
                string? rawVal = ExtractVerdict(content, key);
                if (!string.IsNullOrWhiteSpace(rawVal)
                    && int.TryParse(rawVal.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed)
                    && parsed >= 0)
                {
                    return parsed;
                }
            }
        }

        if (fields is not null)
        {
            foreach (string key in BlockingCountKeys)
            {
                string? rawField = TryGetDictionaryValueIgnoreCase(fields, key);
                if (string.IsNullOrWhiteSpace(rawField))
                {
                    continue;
                }

                string trimmedField = rawField.Trim();
                if (int.TryParse(trimmedField, NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed) && parsed >= 0)
                {
                    return parsed;
                }

                if (trimmedField.StartsWith('['))
                {
                    try
                    {
                        using JsonDocument arrDoc = JsonDocument.Parse(trimmedField);
                        if (arrDoc.RootElement.ValueKind == JsonValueKind.Array)
                        {
                            return arrDoc.RootElement.GetArrayLength();
                        }
                    }
                    catch (JsonException)
                    {
                    }
                }
            }

            string? findingsField = TryGetDictionaryValueIgnoreCase(fields, "findings");
            if (!string.IsNullOrWhiteSpace(findingsField) && findingsField.TrimStart().StartsWith('['))
            {
                try
                {
                    using JsonDocument arrDoc = JsonDocument.Parse(findingsField.Trim());
                    if (arrDoc.RootElement.ValueKind == JsonValueKind.Array)
                    {
                        return CountBlockingItemsInFindingsArray(arrDoc.RootElement);
                    }
                }
                catch (JsonException)
                {
                }
            }
        }

        return null;
    }

    private static int? TryExtractBlockingCountFromJsonObject(JsonElement obj)
    {
        foreach (string key in BlockingCountKeys)
        {
            foreach (JsonProperty prop in obj.EnumerateObject())
            {
                if (!string.Equals(prop.Name, key, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                if (prop.Value.ValueKind == JsonValueKind.Number && prop.Value.TryGetInt32(out int num) && num >= 0)
                {
                    return num;
                }

                if (prop.Value.ValueKind == JsonValueKind.Array)
                {
                    return prop.Value.GetArrayLength();
                }

                if (prop.Value.ValueKind == JsonValueKind.String
                    && int.TryParse(prop.Value.GetString(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsed)
                    && parsed >= 0)
                {
                    return parsed;
                }
            }
        }

        foreach (JsonProperty prop in obj.EnumerateObject())
        {
            if (string.Equals(prop.Name, "findings", StringComparison.OrdinalIgnoreCase)
                && prop.Value.ValueKind == JsonValueKind.Array)
            {
                return CountBlockingItemsInFindingsArray(prop.Value);
            }
        }

        return null;
    }

    private static int CountBlockingItemsInFindingsArray(JsonElement arrayElement)
    {
        int count = 0;
        foreach (JsonElement elem in arrayElement.EnumerateArray())
        {
            if (elem.ValueKind != JsonValueKind.Object)
            {
                continue;
            }

            bool isBlocking = false;
            foreach (JsonProperty prop in elem.EnumerateObject())
            {
                if (string.Equals(prop.Name, "blocking", StringComparison.OrdinalIgnoreCase)
                    && prop.Value.ValueKind == JsonValueKind.True)
                {
                    isBlocking = true;
                    break;
                }

                if ((string.Equals(prop.Name, "severity", StringComparison.OrdinalIgnoreCase)
                     || string.Equals(prop.Name, "level", StringComparison.OrdinalIgnoreCase))
                    && prop.Value.ValueKind == JsonValueKind.String)
                {
                    string? sev = prop.Value.GetString();
                    if (!string.IsNullOrWhiteSpace(sev) && BlockingSeverities.Contains(sev.Trim()))
                    {
                        isBlocking = true;
                        break;
                    }
                }
            }

            if (isBlocking)
            {
                count++;
            }
        }

        return count;
    }

    private static string? TryGetDictionaryValueIgnoreCase(IReadOnlyDictionary<string, string>? dict, string key)
    {
        if (dict is null)
        {
            return null;
        }

        if (dict.TryGetValue(key, out string? exact) && !string.IsNullOrWhiteSpace(exact))
        {
            return exact;
        }

        foreach ((string k, string v) in dict)
        {
            if (string.Equals(k, key, StringComparison.OrdinalIgnoreCase) && !string.IsNullOrWhiteSpace(v))
            {
                return v;
            }
        }

        return null;
    }

    private static WorkflowCheckResult EvaluateLegacyCheckSpec(
        WorkflowCheckSpec spec,
        WorkflowCheckEvaluationContext context)
    {

        if (spec.RequireCleanCandidate && !context.CandidateIsClean)
        {
            return new WorkflowCheckResult(
                false,
                "fail",
                "工作区存在未提交变更（RequireCleanCandidate=true），检查未通过。",
                FailureCode: "CANDIDATE_DIRTY");
        }

        if (spec.RequireCandidateMatch)
        {
            if (string.IsNullOrWhiteSpace(context.CurrentCandidateFingerprint)
                || string.IsNullOrWhiteSpace(context.VerifiedCandidateFingerprint)
                || string.IsNullOrWhiteSpace(context.ReviewedCandidateFingerprint))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    "缺少已验证或已审查的候选指纹，无法证明 verifiedFingerprint == reviewedFingerprint == currentFingerprint。",
                    FailureCode: "CANDIDATE_FINGERPRINT_MISSING");
            }

            if (!string.Equals(context.VerifiedCandidateFingerprint, context.ReviewedCandidateFingerprint, StringComparison.Ordinal)
                || !string.Equals(context.ReviewedCandidateFingerprint, context.CurrentCandidateFingerprint, StringComparison.Ordinal))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"候选指纹不一致：verified={context.VerifiedCandidateFingerprint}, reviewed={context.ReviewedCandidateFingerprint}, current={context.CurrentCandidateFingerprint}。",
                    FailureCode: "CANDIDATE_FINGERPRINT_MISMATCH");
            }
        }

        string? resolvedArtifactPath = null;
        string? artifactContent = null;
        if (!string.IsNullOrWhiteSpace(spec.ArtifactPath))
        {
            string renderedRelPath = WorkflowTemplateRenderer.Render(spec.ArtifactPath, context.TemplateContext).Trim();
            if (string.IsNullOrWhiteSpace(renderedRelPath))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"检查规则的 artifactPath '{spec.ArtifactPath}' 渲染结果为空。",
                    FailureCode: "ARTIFACT_PATH_EMPTY");
            }

            if (string.IsNullOrWhiteSpace(context.StorageDirPath))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"未配置运行存储目录，无法读取产物 '{renderedRelPath}'。",
                    FailureCode: "STORAGE_DIR_MISSING");
            }

            if (!WorkflowLibraryStore.TryResolveSandboxedPath(context.StorageDirPath, renderedRelPath, out resolvedArtifactPath, out string? pathError)
                || resolvedArtifactPath is null)
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    pathError ?? $"产物路径 '{renderedRelPath}' 越出运行存储目录。",
                    FailureCode: "ARTIFACT_SANDBOX_VIOLATION");
            }

            if (!WorkflowLibraryStore.EnsureNoSymlinkEscape(context.StorageDirPath, resolvedArtifactPath, out string? symlinkError))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    symlinkError ?? $"产物路径 '{renderedRelPath}' 包含越出运行存储目录的符号链接或目录联接。",
                    FailureCode: "ARTIFACT_SANDBOX_VIOLATION");
            }

            if (!File.Exists(resolvedArtifactPath))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"必需产物文件不存在：'{renderedRelPath}'。",
                    resolvedArtifactPath,
                    FailureCode: "ARTIFACT_NOT_FOUND");
            }

            FileInfo artifactInfo = new(resolvedArtifactPath);
            if (artifactInfo.Length > WorkflowLimits.MaxCheckArtifactBytes)
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"产物文件 '{renderedRelPath}' 体积（{artifactInfo.Length} 字节）超过 {WorkflowLimits.MaxCheckArtifactBytes} 字节上限。",
                    resolvedArtifactPath,
                    FailureCode: "ARTIFACT_TOO_LARGE");
            }

            artifactContent = File.ReadAllText(resolvedArtifactPath, Encoding.UTF8);
            if (string.IsNullOrWhiteSpace(artifactContent))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"产物文件 '{renderedRelPath}' 内容为空。",
                    resolvedArtifactPath,
                    FailureCode: "ARTIFACT_EMPTY");
            }
        }

        string? verdictSummary = null;
        string resolvedVerdict = "pass";
        if (!string.IsNullOrWhiteSpace(spec.VerdictField))
        {
            string? extracted = ExtractVerdict(artifactContent, spec.VerdictField)
                ?? context.ExplicitVerdict;
            if (string.IsNullOrWhiteSpace(extracted))
            {
                return new WorkflowCheckResult(
                    false,
                    "fail",
                    $"未能从产物或步骤输出中提取裁决字段 '{spec.VerdictField}'。",
                    resolvedArtifactPath,
                    FailureCode: "VERDICT_NOT_FOUND");
            }

            string normalized = extracted.Trim().ToLowerInvariant();
            IReadOnlyList<string> passValues = spec.PassValues.Count > 0 ? spec.PassValues : DefaultPassValues;
            IReadOnlyList<string> failValues = spec.FailValues.Count > 0 ? spec.FailValues : DefaultFailValues;

            if (passValues.Any(v => string.Equals(v, normalized, StringComparison.OrdinalIgnoreCase)))
            {
                resolvedVerdict = normalized;
                verdictSummary = $"裁决检查通过：{spec.VerdictField}={extracted}";
            }
            else if (failValues.Any(v => string.Equals(v, normalized, StringComparison.OrdinalIgnoreCase)))
            {
                return new WorkflowCheckResult(
                    false,
                    normalized,
                    $"裁决检查未通过：{spec.VerdictField}={extracted}。",
                    resolvedArtifactPath,
                    FailureCode: "VERDICT_FAILED");
            }
            else
            {
                return new WorkflowCheckResult(
                    false,
                    normalized,
                    $"裁决字段 '{spec.VerdictField}' 的值 '{extracted}' 不在允许的通过值列表中。",
                    resolvedArtifactPath,
                    FailureCode: "VERDICT_UNRECOGNIZED");
            }
        }

        if (!string.IsNullOrWhiteSpace(spec.Expression))
        {
            string renderedExpr = WorkflowTemplateRenderer.Render(spec.Expression, context.TemplateContext).Trim();
            bool exprPassed = EvaluateSafeBooleanExpression(renderedExpr);
            if (!exprPassed)
            {
                string failMsg = verdictSummary is not null
                    ? $"{verdictSummary}，但表达式检查未通过：{renderedExpr}"
                    : $"表达式检查未通过：{renderedExpr}";
                return new WorkflowCheckResult(false, "fail", failMsg, resolvedArtifactPath, FailureCode: "EXPRESSION_FALSE");
            }

            string passMsg = verdictSummary is not null
                ? $"{verdictSummary}；表达式检查通过：{renderedExpr}"
                : $"表达式检查通过：{renderedExpr}";
            return new WorkflowCheckResult(true, resolvedVerdict, passMsg, resolvedArtifactPath);
        }

        if (verdictSummary is not null)
        {
            return new WorkflowCheckResult(true, resolvedVerdict, $"{verdictSummary}。", resolvedArtifactPath);
        }

        return new WorkflowCheckResult(true, "pass", "产物存在性检查通过。", resolvedArtifactPath);
    }

    public static string? ExtractVerdict(string? content, string fieldName)
    {
        if (string.IsNullOrWhiteSpace(content))
        {
            return null;
        }

        string trimmed = content.Trim();
        // 1. Try JSON object
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}'))
        {
            try
            {
                using JsonDocument doc = JsonDocument.Parse(trimmed);
                if (doc.RootElement.ValueKind == JsonValueKind.Object)
                {
                    foreach (JsonProperty prop in doc.RootElement.EnumerateObject())
                    {
                        if (string.Equals(prop.Name, fieldName, StringComparison.OrdinalIgnoreCase))
                        {
                            return prop.Value.ValueKind == JsonValueKind.String
                                ? prop.Value.GetString()
                                : prop.Value.ToString();
                        }
                    }
                }
            }
            catch (JsonException)
            {
                // Fall through to line-based markdown/YAML parsing
            }
        }

        // 2. Prioritize YAML frontmatter if present at top of document
        List<string> lines = [];
        using (StringReader reader = new(content))
        {
            string? rawLine;
            while ((rawLine = reader.ReadLine()) is not null)
            {
                lines.Add(rawLine);
            }
        }

        int firstNonEmpty = 0;
        while (firstNonEmpty < lines.Count && string.IsNullOrWhiteSpace(lines[firstNonEmpty]))
        {
            firstNonEmpty++;
        }

        int bodyStart = 0;
        if (firstNonEmpty < lines.Count && string.Equals(lines[firstNonEmpty].Trim(), "---", StringComparison.Ordinal))
        {
            for (int i = firstNonEmpty + 1; i < lines.Count; i++)
            {
                string fmTrim = lines[i].Trim();
                if (string.Equals(fmTrim, "---", StringComparison.Ordinal) || string.Equals(fmTrim, "...", StringComparison.Ordinal))
                {
                    bodyStart = i + 1;
                    break;
                }

                Match fmMatch = VerdictLineRegex().Match(lines[i]);
                if (fmMatch.Success && string.Equals(fmMatch.Groups["key"].Value, fieldName, StringComparison.OrdinalIgnoreCase))
                {
                    return fmMatch.Groups["val"].Value;
                }
            }
        }

        // 3. Scan body lines and return the LAST explicit verdict line (preferring lines outside fenced code blocks)
        string? lastOutsideFence = null;
        string? lastAny = null;
        bool inCodeFence = false;
        for (int i = bodyStart; i < lines.Count; i++)
        {
            string line = lines[i];
            string trimmedLine = line.TrimStart();
            if (trimmedLine.StartsWith("```", StringComparison.Ordinal) || trimmedLine.StartsWith("~~~", StringComparison.Ordinal))
            {
                inCodeFence = !inCodeFence;
                continue;
            }

            Match match = VerdictLineRegex().Match(line);
            if (match.Success && string.Equals(match.Groups["key"].Value, fieldName, StringComparison.OrdinalIgnoreCase))
            {
                string val = match.Groups["val"].Value;
                lastAny = val;
                if (!inCodeFence)
                {
                    lastOutsideFence = val;
                }
            }
        }

        return lastOutsideFence ?? lastAny;
    }

    public static bool EvaluateSafeBooleanExpression(string expression)
    {
        return EvaluateSafeBooleanExpressionCore(expression, depth: 0);
    }

    private static bool EvaluateSafeBooleanExpressionCore(string expression, int depth)
    {
        const int maxExpressionDepth = 64;
        if (depth > maxExpressionDepth || string.IsNullOrWhiteSpace(expression))
        {
            return false;
        }

        string trimmed = expression.Trim();
        if (!HasBalancedParentheses(trimmed))
        {
            return false;
        }

        while (HasEnclosingParentheses(trimmed))
        {
            trimmed = trimmed[1..^1].Trim();
            if (string.IsNullOrEmpty(trimmed))
            {
                return false;
            }
        }

        // Handle logical OR
        string[] orParts = SplitTopLevel(trimmed, "||");
        if (orParts.Length > 1)
        {
            return orParts.Any(p => EvaluateSafeBooleanExpressionCore(p, depth + 1));
        }

        // Handle logical AND
        string[] andParts = SplitTopLevel(trimmed, "&&");
        if (andParts.Length > 1)
        {
            return andParts.All(p => EvaluateSafeBooleanExpressionCore(p, depth + 1));
        }

        if (trimmed.StartsWith('!') && !trimmed.StartsWith("!=", StringComparison.Ordinal))
        {
            return !EvaluateSafeBooleanExpressionCore(trimmed[1..], depth + 1);
        }

        int neqIdx = IndexOfTopLevel(trimmed, "!=");
        if (neqIdx >= 0)
        {
            string left = Unquote(trimmed[..neqIdx].Trim());
            string right = Unquote(trimmed[(neqIdx + 2)..].Trim());
            return !string.Equals(left, right, StringComparison.OrdinalIgnoreCase);
        }

        int eqIdx = IndexOfTopLevel(trimmed, "==");
        if (eqIdx >= 0)
        {
            string left = Unquote(trimmed[..eqIdx].Trim());
            string right = Unquote(trimmed[(eqIdx + 2)..].Trim());
            return string.Equals(left, right, StringComparison.OrdinalIgnoreCase);
        }

        int lteIdx = IndexOfTopLevel(trimmed, "<=");
        if (lteIdx >= 0)
        {
            return TryCompareNumbers(trimmed[..lteIdx], trimmed[(lteIdx + 2)..], out int cmp) && cmp <= 0;
        }

        int gteIdx = IndexOfTopLevel(trimmed, ">=");
        if (gteIdx >= 0)
        {
            return TryCompareNumbers(trimmed[..gteIdx], trimmed[(gteIdx + 2)..], out int cmp) && cmp >= 0;
        }

        int ltIdx = IndexOfTopLevel(trimmed, "<");
        if (ltIdx >= 0)
        {
            return TryCompareNumbers(trimmed[..ltIdx], trimmed[(ltIdx + 1)..], out int cmp) && cmp < 0;
        }

        int gtIdx = IndexOfTopLevel(trimmed, ">");
        if (gtIdx >= 0)
        {
            return TryCompareNumbers(trimmed[..gtIdx], trimmed[(gtIdx + 1)..], out int cmp) && cmp > 0;
        }

        int containsIdx = IndexOfTopLevelKeyword(trimmed, "contains");
        if (containsIdx >= 0)
        {
            string left = Unquote(trimmed[..containsIdx].Trim());
            string right = Unquote(trimmed[(containsIdx + "contains".Length)..].Trim());
            return left.Contains(right, StringComparison.OrdinalIgnoreCase);
        }

        string single = Unquote(trimmed);
        if (string.Equals(single, "true", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        if (string.Equals(single, "false", StringComparison.OrdinalIgnoreCase)
            || string.Equals(single, "0", StringComparison.Ordinal))
        {
            return false;
        }

        return !string.IsNullOrWhiteSpace(single);
    }

    private static bool TryCompareNumbers(string leftRaw, string rightRaw, out int comparison)
    {
        string left = Unquote(leftRaw.Trim());
        string right = Unquote(rightRaw.Trim());
        if (decimal.TryParse(left, NumberStyles.Float, CultureInfo.InvariantCulture, out decimal lVal)
            && decimal.TryParse(right, NumberStyles.Float, CultureInfo.InvariantCulture, out decimal rVal))
        {
            comparison = lVal.CompareTo(rVal);
            return true;
        }

        comparison = 0;
        return false;
    }

    private static bool HasBalancedParentheses(string text)
    {
        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i < text.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
            }
            else if (ch == ')')
            {
                parenDepth--;
                if (parenDepth < 0)
                {
                    return false;
                }
            }
        }

        return parenDepth == 0 && quote == '\0';
    }

    private static bool HasEnclosingParentheses(string text)
    {
        if (text.Length < 2 || text[0] != '(' || text[^1] != ')')
        {
            return false;
        }

        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i < text.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
            }
            else if (ch == ')')
            {
                parenDepth--;
                if (parenDepth == 0 && i < text.Length - 1)
                {
                    return false;
                }
            }
        }

        return parenDepth == 0;
    }

    private static string[] SplitTopLevel(string text, string op)
    {
        List<string> parts = [];
        int start = 0;
        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i <= text.Length - op.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
                continue;
            }

            if (ch == ')')
            {
                if (parenDepth > 0)
                {
                    parenDepth--;
                }
                continue;
            }

            if (parenDepth == 0 && text.AsSpan(i, op.Length).SequenceEqual(op.AsSpan()))
            {
                parts.Add(text[start..i]);
                i += op.Length - 1;
                start = i + 1;
            }
        }

        parts.Add(text[start..]);
        return parts.ToArray();
    }

    private static int IndexOfTopLevel(string text, string op)
    {
        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i <= text.Length - op.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
                continue;
            }

            if (ch == ')')
            {
                if (parenDepth > 0)
                {
                    parenDepth--;
                }
                continue;
            }

            if (parenDepth == 0 && text.AsSpan(i, op.Length).SequenceEqual(op.AsSpan()))
            {
                return i;
            }
        }

        return -1;
    }

    private static int IndexOfTopLevelKeyword(string text, string keyword)
    {
        int parenDepth = 0;
        char quote = '\0';
        for (int i = 0; i <= text.Length - keyword.Length; i++)
        {
            char ch = text[i];
            if (quote != '\0')
            {
                if (ch == quote)
                {
                    quote = '\0';
                }
                continue;
            }

            if (ch is '\'' or '"')
            {
                quote = ch;
                continue;
            }

            if (ch == '(')
            {
                parenDepth++;
                continue;
            }

            if (ch == ')')
            {
                if (parenDepth > 0)
                {
                    parenDepth--;
                }
                continue;
            }

            if (parenDepth == 0
                && text.AsSpan(i, keyword.Length).Equals(keyword.AsSpan(), StringComparison.OrdinalIgnoreCase))
            {
                bool leftBoundary = i > 0 && char.IsWhiteSpace(text[i - 1]);
                int after = i + keyword.Length;
                bool rightBoundary = after < text.Length && char.IsWhiteSpace(text[after]);
                if (leftBoundary && rightBoundary)
                {
                    return i;
                }
            }
        }

        return -1;
    }

    private static string Unquote(string token)
    {
        if (token.Length >= 2
            && ((token[0] == '\'' && token[^1] == '\'') || (token[0] == '"' && token[^1] == '"')))
        {
            return token[1..^1];
        }

        return token;
    }
}
