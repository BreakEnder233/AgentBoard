using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Services;

public sealed record DeliveryQualityGuardsEvaluationOutcome(
    IReadOnlyList<string> AdvisoryWarnings,
    TestDiffGuardResult? TestDiffGuardResult = null,
    CodeComplexityEvaluationResult? CodeComplexityResult = null);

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
    private readonly RepoKnowledgeService? _knowledgeService;
    private volatile IWorkflowRunRepository? _workflowRunRepository;
    private volatile IWorkflowGraphResolver? _graphResolver;
    private volatile TagService? _tagService;

    public TaskDeliveryGateService(
        TaskBoardService boardService,
        IVcsWorkspaceProvider vcsProvider,
        TaskGovernanceService? governanceService = null,
        TestExecutionQueueService? testQueueService = null,
        TaskStorageService? storageService = null,
        RepoKnowledgeService? knowledgeService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _governanceService = governanceService;
        _testQueueService = testQueueService;
        _storageService = storageService;
        _knowledgeService = knowledgeService;
    }

    public void AttachWorkflowPolicyRuntime(
        IWorkflowRunRepository? workflowRunRepository,
        IWorkflowGraphResolver? graphResolver,
        TagService? tagService = null)
    {
        _workflowRunRepository = workflowRunRepository;
        _graphResolver = graphResolver;
        if (tagService is not null)
        {
            _tagService = tagService;
        }
    }

    public Task<SubmitTestVerificationCheckResult> CheckSubmitTestVerificationAsync(
        TaskItem task,
        bool skipTestCheck,
        CancellationToken cancellationToken)
        => CheckSubmitTestVerificationAsync(task, task.AutoMerge, skipTestCheck, cancellationToken);

    public async Task<SubmitTestVerificationCheckResult> CheckSubmitTestVerificationAsync(
        TaskItem task,
        bool effectiveAutoMerge,
        bool skipTestCheck,
        CancellationToken cancellationToken)
    {
        if (_testQueueService is null || !_boardService.Config.RequireTestBeforeSubmit)
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        // 仅允许非自动合入（分支交付 / 非 Git 隔离保留交付）在显式 skipTestCheck=true 时跳过测试校验；
        // AutoMerge=true 严禁绕过 RequireTestBeforeSubmit。
        if (skipTestCheck && !effectiveAutoMerge)
        {
            return new SubmitTestVerificationCheckResult(IsAllowed: true);
        }

        return await _testQueueService
            .CheckTaskVerifiedForSubmitAsync(task, cancellationToken)
            .ConfigureAwait(false);
    }

    public Task EnsureSubmitTestVerificationAsync(
        TaskItem task,
        bool skipTestCheck,
        CancellationToken cancellationToken)
        => EnsureSubmitTestVerificationAsync(task, task.AutoMerge, skipTestCheck, cancellationToken);

    public async Task EnsureSubmitTestVerificationAsync(
        TaskItem task,
        bool effectiveAutoMerge,
        bool skipTestCheck,
        CancellationToken cancellationToken)
    {
        if (_testQueueService is null || !_boardService.Config.RequireTestBeforeSubmit)
        {
            return;
        }

        if (skipTestCheck && !effectiveAutoMerge)
        {
            _boardService.AppendTaskNotice(
                task.Id,
                $"[VerificationSkipped] 工单 #{task.Id} 以非自动合入交付模式（AutoMerge=false）显式跳过交卷前托管测试校验（skipTestCheck=true）。",
                "VerificationSkipped=true; AutoMerge=false");
            return;
        }

        SubmitTestVerificationCheckResult check = await _testQueueService
            .CheckTaskVerifiedForSubmitAsync(task, cancellationToken)
            .ConfigureAwait(false);
        if (!check.IsAllowed)
        {
            string preset = string.IsNullOrWhiteSpace(check.RecommendedPreset)
                ? BoardCoreConsts.VERIFY_PRESET_DEFAULT
                : check.RecommendedPreset;
            string reason = check.BlockReason
                ?? $"工单 #{task.Id} 当前代码树尚未通过托管测试验证，禁止提交交付。";
            if (skipTestCheck && effectiveAutoMerge)
            {
                reason = $"{reason}（AutoMerge=true 严禁通过 skipTestCheck=true 绕过 RequireTestBeforeSubmit 门禁。）";
            }

            throw new GovernanceGateException(
                "TEST_VERIFICATION_REQUIRED",
                task.Id,
                reason,
                candidateFingerprint: check.HeadTreeHash,
                suggestedActions: [$"agentboard test run {task.Id} --preset \"{preset}\" --wait"]);
        }
    }

    /// <summary>
    /// VCS 中立的证据驱动测试自愈防作弊门禁：
    /// 对经 policy:evidence_backed_test_repair 放行且本次实际改动的测试文件，通过基线/候选字节对比拦截删测、加 Skip、恒真断言与超限重写。
    /// </summary>
    public async Task EnsureEvidenceBackedTestRepairsValidAsync(
        TaskItem task,
        IReadOnlyCollection<string> changedPaths,
        CancellationToken cancellationToken,
        string? candidateFingerprint = null,
        string? candidateWorkspacePathOverride = null,
        string? baselineRefOverride = null)
    {
        if (_governanceService is null || changedPaths is null || changedPaths.Count == 0)
        {
            return;
        }

        IReadOnlyList<string> approvedRepairPaths = _governanceService.GetEvidenceBackedTestRepairApprovedPaths(task.Id);
        if (approvedRepairPaths.Count == 0)
        {
            return;
        }

        HashSet<string> changedSet = new(StringComparer.OrdinalIgnoreCase);
        foreach (string raw in changedPaths)
        {
            string norm = ScopePathMatcher.NormalizePath(raw, allowTrailingSlash: false);
            if (!string.IsNullOrEmpty(norm))
            {
                changedSet.Add(norm);
            }
        }

        List<string> repairedChangedFiles = approvedRepairPaths
            .Where(changedSet.Contains)
            .ToList();
        if (repairedChangedFiles.Count == 0)
        {
            return;
        }

        BoardConfigHotReloader.TryRefreshMainConfigInPlace(_boardService.Config);
        int maxChangedLines = _boardService.Config.EvidenceBackedTestRepairMaxChangedLinesPerFile > 0
            ? _boardService.Config.EvidenceBackedTestRepairMaxChangedLinesPerFile
            : TestRepairAntiCheatGuard.DEFAULT_MAX_CHANGED_LINES;

        TaskItem candidateTask = !string.IsNullOrWhiteSpace(candidateWorkspacePathOverride)
            ? new TaskItem
            {
                Id = task.Id,
                Title = task.Title,
                WorktreePath = candidateWorkspacePathOverride,
                BranchName = task.BranchName,
                BaselineCommitHash = !string.IsNullOrWhiteSpace(baselineRefOverride) ? baselineRefOverride : task.BaselineCommitHash,
                BaseBranchOverride = task.BaseBranchOverride
            }
            : task;

        List<string> violations = [];
        foreach (string relPath in repairedChangedFiles)
        {
            byte[]? baselineBytes;
            try
            {
                baselineBytes = await _vcsProvider
                    .ExportBaselineBytesAsync(task, relPath, baselineRefOverride, cancellationToken)
                    .ConfigureAwait(false);
            }
            catch (InvalidOperationException ex)
            {
                violations.Add($"{relPath}: {ex.Message}");
                continue;
            }

            byte[]? candidateBytes = await _vcsProvider
                .ExportBytesAsync(candidateTask, relPath, cancellationToken)
                .ConfigureAwait(false);

            string? baselineText = baselineBytes is null ? null : Encoding.UTF8.GetString(baselineBytes);
            string? candidateText = candidateBytes is null ? null : Encoding.UTF8.GetString(candidateBytes);

            TestRepairAntiCheatResult guardResult = TestRepairAntiCheatGuard.Evaluate(
                relPath,
                baselineText,
                candidateText,
                maxChangedLines);
            if (!guardResult.Passed)
            {
                violations.Add(guardResult.Reason ?? $"{relPath}: {guardResult.ViolationCode}");
            }
        }

        if (violations.Count > 0)
        {
            throw new GovernanceGateException(
                "TEST_REPAIR_ANTI_CHEAT_VIOLATION",
                task.Id,
                $"证据驱动测试自愈防作弊门禁拦截：{string.Join("；", violations)}",
                candidateFingerprint: candidateFingerprint,
                suggestedActions:
                [
                    "严禁通过删除测试方法、新增 Skip/Ignore、恒真断言或重写大段测试绕过失败用例",
                    "请恢复测试完整性，仅对受业务变更影响的预期/基线常量做最小精确更新后重新运行托管测试并交卷"
                ]);
        }
    }

    /// <summary>
    /// 判断指定 approval 节点是否为“交付前人工审批”（位于代码实现/验证之后、直达代码交付且其 onApprove 路径不再经过新的代码编写步骤），
    /// 以区别于位于实现之前的“方案审批”（如 approve_plan -> implement）。
    /// </summary>
    public static bool IsPreDeliveryHumanApprovalStep(
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep approvalStep)
    {
        ArgumentNullException.ThrowIfNull(graph);
        ArgumentNullException.ThrowIfNull(approvalStep);

        if (approvalStep.Kind != WorkflowStepKind.Approval || string.IsNullOrWhiteSpace(approvalStep.OnApprove))
        {
            return false;
        }

        Dictionary<string, CompiledWorkflowStep> stepMap = graph.Steps.ToDictionary(s => s.Id, StringComparer.Ordinal);
        static bool IsCodeDeliverStep(CompiledWorkflowStep s) =>
            s.Kind == WorkflowStepKind.Deliver
            && s.DeliverMode is WorkflowDeliverMode.Auto or WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly;
        static bool IsCodeWritingStep(CompiledWorkflowStep s) =>
            s.Kind == WorkflowStepKind.Agent
            && (s.Workspace == WorkflowWorkspaceMode.Isolated || s.EvidenceKind == WorkflowEvidenceKind.Code);
        static bool IsCodeProducingOrVerifyStep(CompiledWorkflowStep s) =>
            IsCodeWritingStep(s)
            || (s.Kind == WorkflowStepKind.Verify
                && s.VerifyMode is WorkflowVerifyMode.TestQueue or WorkflowVerifyMode.Command or WorkflowVerifyMode.CheckPreset)
            || s.Kind == WorkflowStepKind.Publish;

        // 1) 从 onApprove 出发，必须存在不经过新代码编写步骤即到达代码交付 deliver 的路径（排除实现前的方案审批）。
        bool reachesCodeDeliverWithoutCodeWrite = false;
        HashSet<string> forwardVisited = new(StringComparer.Ordinal);
        Queue<string> forwardQueue = new();
        if (stepMap.TryGetValue(approvalStep.OnApprove, out CompiledWorkflowStep? approveStart)
            && !IsCodeWritingStep(approveStart))
        {
            forwardVisited.Add(approveStart.Id);
            forwardQueue.Enqueue(approveStart.Id);
        }

        while (forwardQueue.Count > 0)
        {
            CompiledWorkflowStep cur = stepMap[forwardQueue.Dequeue()];
            if (IsCodeDeliverStep(cur))
            {
                reachesCodeDeliverWithoutCodeWrite = true;
                break;
            }

            foreach (CompiledWorkflowEdge edge in cur.OutgoingEdges)
            {
                if (edge.IsLoopEdge || edge.Kind is WorkflowEdgeKind.OnReject or WorkflowEdgeKind.OnFail or WorkflowEdgeKind.OnMergeFail)
                {
                    continue;
                }

                if (!stepMap.TryGetValue(edge.ToStepId, out CompiledWorkflowStep? next))
                {
                    continue;
                }

                if (IsCodeWritingStep(next))
                {
                    continue;
                }

                if (forwardVisited.Add(next.Id))
                {
                    forwardQueue.Enqueue(next.Id);
                }
            }
        }

        if (!reachesCodeDeliverWithoutCodeWrite)
        {
            return false;
        }

        // 2) 若工作流包含代码编写/验证/发布节点，该审批节点必须能由其中至少一个节点到达（确保其位于实现/验证之后）。
        List<CompiledWorkflowStep> codeProducers = graph.Steps.Where(IsCodeProducingOrVerifyStep).ToList();
        if (codeProducers.Count == 0)
        {
            return true;
        }

        HashSet<string> reachedFromCode = new(StringComparer.Ordinal);
        Queue<string> q = new();
        foreach (CompiledWorkflowStep producer in codeProducers)
        {
            if (reachedFromCode.Add(producer.Id))
            {
                q.Enqueue(producer.Id);
            }
        }

        while (q.Count > 0)
        {
            CompiledWorkflowStep cur = stepMap[q.Dequeue()];
            foreach (CompiledWorkflowEdge edge in cur.OutgoingEdges)
            {
                if (string.Equals(edge.ToStepId, approvalStep.Id, StringComparison.Ordinal))
                {
                    return true;
                }

                if (stepMap.ContainsKey(edge.ToStepId) && reachedFromCode.Add(edge.ToStepId))
                {
                    q.Enqueue(edge.ToStepId);
                }
            }
        }

        return false;
    }

    /// <summary>
    /// 启动 task_bound 工作流前的治理策略与 VCS 能力兼容性预检，提前暴露会导致交付必败的策略/分支能力冲突。
    /// </summary>
    public IReadOnlyList<WorkflowDiagnostic> ValidateWorkflowGovernanceCompatibility(
        TaskDetailSnapshot detail,
        CompiledWorkflowGraph graph)
    {
        ArgumentNullException.ThrowIfNull(detail);
        ArgumentNullException.ThrowIfNull(graph);

        List<WorkflowDiagnostic> diagnostics = [];
        TaskItem task = detail.Task;
        VcsCapabilities capabilities = _vcsProvider.Capabilities;

        Dictionary<string, string> effectiveInputs = task.WorkflowInputs is { Count: > 0 }
            ? new Dictionary<string, string>(task.WorkflowInputs, StringComparer.Ordinal)
            : new Dictionary<string, string>(StringComparer.Ordinal);
        if (graph.Inputs.ContainsKey("verifyPreset")
            && !effectiveInputs.ContainsKey("verifyPreset")
            && !string.IsNullOrWhiteSpace(task.VerifyPreset))
        {
            effectiveInputs["verifyPreset"] = task.VerifyPreset.Trim();
        }

        // Fail-Closed：凡依赖 {{run.round}} 的条件节点（如 "{{run.round}} == 1"）在静态治理预检期保守视为非恒激活，
        // 严禁利用仅首轮激活的 approval / record_review / record_parent_audit / submit_plan 绕过强制治理约束。
        bool IsStepActiveForInputs(CompiledWorkflowStep s) =>
            !WorkflowGuardEvaluator.WhenDependsOnRunRound(s.When)
            && WorkflowGuardEvaluator.EvaluateWhenConditionFromInputs(graph, s, effectiveInputs);

        bool IsParallelBranchActiveForInputs(CompiledWorkflowStep parallelStep, CompiledWorkflowParallelBranch branch) =>
            IsStepActiveForInputs(parallelStep)
            && (string.IsNullOrWhiteSpace(branch.When)
                || (!WorkflowGuardEvaluator.WhenDependsOnRunRound(branch.When)
                    && WorkflowGuardEvaluator.EvaluateWhenConditionFromInputs(
                        graph,
                        branch.ToSyntheticAgentStep(parallelStep.Next),
                        effectiveInputs)));

        // 1) VCS 分支与多分支能力预检
        if (!string.IsNullOrWhiteSpace(task.BaseBranchOverride) && !capabilities.SupportsBranch)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                $"当前仓库 VCS（{capabilities.VcsKind}）不支持自定义工单基线分支 BaseBranchOverride='{task.BaseBranchOverride}'。"));
        }

        string taskForkBranch = string.IsNullOrWhiteSpace(task.BaseBranchOverride)
            ? _boardService.Config.BaseBranch
            : task.BaseBranchOverride.Trim();

        foreach (CompiledWorkflowStep step in graph.Steps)
        {
            if (step.Kind == WorkflowStepKind.Publish)
            {
                if (step.PublishMode == WorkflowPublishMode.PushBranch)
                {
                    if (!capabilities.SupportsRemoteBranchPush)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                            $"当前仓库 VCS（{capabilities.VcsKind} / {capabilities.EffectiveIsolationMode}）不支持 publish(mode: push_branch) 远端分支推送（步骤 '{step.Id}'）。",
                            step.Id));
                    }
                }
                else if (step.PublishMode == WorkflowPublishMode.MergeBranch)
                {
                    if (!capabilities.SupportsMultiBranchMerge)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                            $"当前仓库 VCS（{capabilities.VcsKind} / {capabilities.EffectiveIsolationMode}）不支持 publish(mode: merge_branch) 多分支前向合入（仅 Git Worktree 隔离模式支持，InPlaceBackup/SVN/Directory 不可用，步骤 '{step.Id}'）。",
                            step.Id));
                    }

                    string? renderedTarget = WorkflowPromptComposer.RenderTargetBranchFromInputs(graph, step, effectiveInputs);
                    string? refErr = null;
                    if (string.IsNullOrWhiteSpace(renderedTarget)
                        || !VcsBranchRefValidator.IsValidBranchName(renderedTarget, out refErr))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "INVALID_TARGET_BRANCH",
                            $"publish(mode: merge_branch) 步骤 '{step.Id}' 的 targetBranch '{renderedTarget}' 非法：{refErr ?? "不能为空"}",
                            step.Id));
                    }
                }
            }
            else if (step.Kind == WorkflowStepKind.Deliver)
            {
                string? renderedTarget = WorkflowPromptComposer.RenderTargetBranchFromInputs(graph, step, effectiveInputs);
                if (!string.IsNullOrWhiteSpace(renderedTarget))
                {
                    if (!VcsBranchRefValidator.IsValidBranchName(renderedTarget, out string? refErr))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "INVALID_TARGET_BRANCH",
                            $"deliver 步骤 '{step.Id}' 的 targetBranch '{renderedTarget}' 非法：{refErr}",
                            step.Id));
                    }
                    else if (!capabilities.SupportsBranch)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                            $"当前仓库 VCS（{capabilities.VcsKind}）不支持 deliver.targetBranch='{renderedTarget}'（步骤 '{step.Id}'）。",
                            step.Id));
                    }
                    else if (!string.Equals(renderedTarget, taskForkBranch, StringComparison.Ordinal)
                        && !capabilities.SupportsMultiBranchMerge)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                            $"当前仓库 VCS（{capabilities.VcsKind} / {capabilities.EffectiveIsolationMode}）不支持跨分支交付到 targetBranch='{renderedTarget}'（源基线 '{taskForkBranch}'，步骤 '{step.Id}'）。",
                            step.Id));
                    }
                }

                if (step.PushBranch && !capabilities.SupportsRemoteBranchPush)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WORKFLOW_VCS_BRANCH_UNSUPPORTED",
                        $"当前仓库 VCS（{capabilities.VcsKind}）不支持 deliver.pushBranch=true 远端分支推送（步骤 '{step.Id}'）。",
                        step.Id));
                }
            }
        }

        // 2) 治理策略兼容性预检
        bool hasCodeDeliver = graph.Steps.Any(s =>
            s.Kind == WorkflowStepKind.Deliver
            && s.DeliverMode is WorkflowDeliverMode.Auto or WorkflowDeliverMode.MergeQueue or WorkflowDeliverMode.BranchOnly);

        if (hasCodeDeliver)
        {
            if (_boardService.Config.ReviewPolicy == Enum_ReviewPolicy.Agent)
            {
                bool hasReviewBridge = graph.Steps.Any(s =>
                    (s.Kind == WorkflowStepKind.Agent
                     && s.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit
                     && IsStepActiveForInputs(s))
                    || (s.Kind == WorkflowStepKind.Parallel
                        && s.ParallelBranches.Any(b =>
                            b.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit
                            && IsParallelBranchActiveForInputs(s, b))));
                if (!hasReviewBridge)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WORKFLOW_GOVERNANCE_REVIEW_BRIDGE_MISSING",
                        $"仓库评审策略为 Agent，但工作流 '{graph.WorkflowId}' 包含代码交付节点却缺少激活的 governanceBridge=record_review/record_parent_audit 步骤。"));
                }
            }
            else if (_boardService.Config.ReviewPolicy == Enum_ReviewPolicy.RequiredHuman)
            {
                bool hasPreDeliveryHumanApproval = graph.Steps.Any(s =>
                    s.Kind == WorkflowStepKind.Approval
                    && IsStepActiveForInputs(s)
                    && IsPreDeliveryHumanApprovalStep(graph, s));
                if (!hasPreDeliveryHumanApproval)
                {
                    bool hasPlanOnlyApproval = graph.Steps.Any(s =>
                        s.Kind == WorkflowStepKind.Approval && IsStepActiveForInputs(s));
                    string msg = hasPlanOnlyApproval
                        ? $"仓库评审策略为 RequiredHuman，工作流 '{graph.WorkflowId}' 虽包含方案审批节点，但缺少位于编码实现与验证之后的交付前人工审批（approval）节点。"
                        : $"仓库评审策略为 RequiredHuman，但工作流 '{graph.WorkflowId}' 包含代码交付节点却缺少交付前人工审批（approval）节点。";
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WORKFLOW_GOVERNANCE_HUMAN_REVIEW_REQUIRED",
                        msg));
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
                        && s.GovernanceBridge is WorkflowGovernanceBridge.SubmitPlan or WorkflowGovernanceBridge.UpdatePlan
                        && IsStepActiveForInputs(s))
                    && graph.Steps.Any(s => s.Kind == WorkflowStepKind.Approval
                        && IsStepActiveForInputs(s)
                        && !IsPreDeliveryHumanApprovalStep(graph, s));
                if (!canDeclareAndApproveScopes)
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "WORKFLOW_GOVERNANCE_SCOPE_REQUIRED",
                        $"仓库已开启 RequireScope，工单 #{task.Id} 未声明 AllowedScopes 且工作流 '{graph.WorkflowId}' 缺少激活的实现前方案提交与审批授权节点。"));
                }
            }
        }

        if (_boardService.Config.RequireParentAuditRound
            && TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks)
            && graph.Steps.Any(s => s.Kind == WorkflowStepKind.Deliver))
        {
            bool hasParentAuditBridge = graph.Steps.Any(s =>
                (s.Kind == WorkflowStepKind.Agent
                 && s.GovernanceBridge == WorkflowGovernanceBridge.RecordParentAudit
                 && IsStepActiveForInputs(s))
                || (s.Kind == WorkflowStepKind.Parallel
                    && s.ParallelBranches.Any(b =>
                        b.GovernanceBridge == WorkflowGovernanceBridge.RecordParentAudit
                        && IsParallelBranchActiveForInputs(s, b))));
            if (!hasParentAuditBridge)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "WORKFLOW_GOVERNANCE_PARENT_AUDIT_MISSING",
                    $"仓库已开启 RequireParentAuditRound 且工单 #{task.Id} 存在有效子单，但工作流 '{graph.WorkflowId}' 缺少激活的 governanceBridge=record_parent_audit 步骤。"));
            }
        }

        // 3) L4 WorkflowPolicyEvaluator 治理不变量校验
        if (_boardService.Config.WorkflowPolicies is { Count: > 0 })
        {
            List<string> tagNames = detail.Tags is { Count: > 0 }
                ? detail.Tags.Select(t => t.Name).Where(n => !string.IsNullOrWhiteSpace(n)).ToList()
                : ResolveTagNames(task.TagIds);
            WorkflowPolicyContext policyCtx = new()
            {
                Config = _boardService.Config,
                Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                AllowedScopes = task.AllowedScopes,
                TaskTags = tagNames,
                WorkflowInputs = effectiveInputs,
                TaskVerifyPreset = task.VerifyPreset,
                ExecutionMode = task.ExecutionMode,
                DefaultModel = task.Model
            };
            WorkflowPolicyEvaluationResult policyEval = WorkflowPolicyEvaluator.EvaluateGraph(graph, policyCtx);
            if (!policyEval.Passed)
            {
                diagnostics.AddRange(policyEval.ToDiagnostics());
            }
        }

        return diagnostics;
    }

    /// <summary>
    /// Stage 1 / Stage 2 Fail-Closed Policy 校验入口（供 TaskBoardService CreateTask / CreateTaskBatch / UpdateTask / BatchUpdateTasks 调用）：
    /// - 空/宽泛 AllowedScopes 或 WarnOnly 下按最坏并集激活命中策略（excludeDocsOnlyAtDelivery 建单期不豁免）；
    /// - 同步校验静态 WorkflowId、Dynamic Recipe 与 AutoImplement（forbidAutoImplementDowngrade 直接拦截，否则强求 RequireTestBeforeSubmit + IndependentDiffReview）；
    /// - 运行中/已冻结工单改标签触发新增 Policy 未被当前图满足时返回 409 POLICY_REQUIRES_SPLICE。
    /// </summary>
    public void ValidateTaskPolicyForCreateOrUpdate(TaskPolicyValidationContext context)
    {
        ArgumentNullException.ThrowIfNull(context);
        if (_boardService.Config.WorkflowPolicies is not { Count: > 0 })
        {
            return;
        }

        TaskItem task = context.CandidateTask;
        if (task.ExecutionMode is Enum_ExecutionMode.PlanOnly or Enum_ExecutionMode.Manual or Enum_ExecutionMode.ExternalSession)
        {
            return;
        }

        WorkflowPolicyEvaluationStage stage = context.IsScopeOrTagExpansionOnActiveTask
            ? WorkflowPolicyEvaluationStage.ScopeOrTagExpansion
            : WorkflowPolicyEvaluationStage.CreateOrUpdate;

        WorkflowPolicyContext policyCtx = new()
        {
            Config = _boardService.Config,
            Stage = stage,
            AllowedScopes = task.AllowedScopes,
            TaskTags = context.ResolvedTagNames,
            WorkflowInputs = task.WorkflowInputs,
            TaskVerifyPreset = task.VerifyPreset,
            ExecutionMode = task.ExecutionMode,
            DefaultModel = task.Model
        };

        EffectiveWorkflowPolicy effectivePolicy = WorkflowPolicyEvaluator.ResolveEffectivePolicy(policyCtx);
        if (!effectivePolicy.HasActivePolicies)
        {
            return;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.AutoImplement)
        {
            WorkflowPolicyEvaluationResult autoRes = WorkflowPolicyEvaluator.EvaluateAutoImplement(policyCtx, effectivePolicy);
            if (!autoRes.Passed)
            {
                ThrowPolicyViolationException(task, autoRes, requireSpliceCode: context.IsScopeOrTagExpansionOnActiveTask);
            }

            return;
        }

        CompiledWorkflowGraph? graph = ResolveGraphForPolicyCheck(task, context.IncomingCompiledRecipe);
        if (graph is null)
        {
            string code = context.IsScopeOrTagExpansionOnActiveTask ? "POLICY_REQUIRES_SPLICE" : "POLICY_WORKFLOW_UNRESOLVABLE";
            throw new GovernanceGateException(
                code,
                task.Id,
                $"策略校验失败（Fail-Closed）：工单 #{task.Id} 命中了 {effectivePolicy.MatchedRules.Count} 条治理策略，但无法解析其工作流图（WorkflowId='{task.WorkflowId ?? "-"}'）。",
                suggestedActions: ["请指定有效的静态 WorkflowId 或通过校验的 Dynamic Recipe"]);
        }

        WorkflowPolicyContext effectiveGraphPolicyCtx = new()
        {
            Config = policyCtx.Config,
            Stage = policyCtx.Stage,
            AllowedScopes = policyCtx.AllowedScopes,
            ChangedPaths = policyCtx.ChangedPaths,
            TaskTags = policyCtx.TaskTags,
            WorkflowInputs = WorkflowCoordinator.BuildEffectiveTaskWorkflowInputs(graph, task),
            TaskVerifyPreset = policyCtx.TaskVerifyPreset,
            ExecutionMode = policyCtx.ExecutionMode,
            DefaultModel = policyCtx.DefaultModel
        };

        WorkflowPolicyEvaluationResult eval = WorkflowPolicyEvaluator.EvaluateGraph(graph, effectiveGraphPolicyCtx, effectivePolicy);
        if (!eval.Passed)
        {
            ThrowPolicyViolationException(task, eval, requireSpliceCode: context.IsScopeOrTagExpansionOnActiveTask);
        }
    }

    /// <summary>
    /// Stage 2 Fail-Closed Policy 校验入口（供 TaskGovernanceService.RequestExpandScope / ApproveExpandScope 调用）：
    /// 扩范围触发新增 Policy 且当前冻结图/模式未满足时，阻断扩权并返回结构化 409 POLICY_REQUIRES_SPLICE（附缺失能力清单）。
    /// </summary>
    public void ValidateScopeExpansionPolicy(ScopeExpansionPolicyValidationContext context)
    {
        ArgumentNullException.ThrowIfNull(context);
        if (_boardService.Config.WorkflowPolicies is not { Count: > 0 })
        {
            return;
        }

        TaskItem task = context.Task;
        if (task.ExecutionMode is Enum_ExecutionMode.PlanOnly or Enum_ExecutionMode.Manual or Enum_ExecutionMode.ExternalSession)
        {
            return;
        }

        List<string> tagNames = ResolveTagNames(task.TagIds);
        WorkflowPolicyContext policyCtx = new()
        {
            Config = _boardService.Config,
            Stage = WorkflowPolicyEvaluationStage.ScopeOrTagExpansion,
            AllowedScopes = context.ProposedCumulativeAllowedScopes,
            TaskTags = tagNames,
            WorkflowInputs = task.WorkflowInputs,
            TaskVerifyPreset = task.VerifyPreset,
            ExecutionMode = task.ExecutionMode,
            DefaultModel = task.Model
        };

        EffectiveWorkflowPolicy effectivePolicy = WorkflowPolicyEvaluator.ResolveEffectivePolicy(policyCtx);
        if (!effectivePolicy.HasActivePolicies)
        {
            return;
        }

        if (task.ExecutionMode == Enum_ExecutionMode.AutoImplement)
        {
            WorkflowPolicyEvaluationResult autoRes = WorkflowPolicyEvaluator.EvaluateAutoImplement(policyCtx, effectivePolicy);
            if (!autoRes.Passed)
            {
                ThrowPolicyViolationException(
                    task,
                    autoRes,
                    requireSpliceCode: true,
                    requestedPaths: context.NewlyRequestedPaths);
            }

            return;
        }

        CompiledWorkflowGraph? graph = ResolveGraphForPolicyCheck(task, incomingRecipe: null);
        if (graph is null)
        {
            string missingList = effectivePolicy.RequiredCapabilities.Count > 0
                ? string.Join(", ", effectivePolicy.RequiredCapabilities.OrderBy(c => c, StringComparer.OrdinalIgnoreCase))
                : "(unknown)";
            throw new GovernanceGateException(
                "POLICY_REQUIRES_SPLICE",
                task.Id,
                $"扩大修改范围触发新增治理策略，但无法加载工单 #{task.Id} 当前冻结工作流图，已阻断扩权（缺失能力清单：[{missingList}]）。",
                outOfScopeFiles: context.NewlyRequestedPaths,
                suggestedActions: [$"缺失能力清单: {missingList}", "请先为工单配置或热插桩满足策略能力的 Verified Brick 后再申请扩范围"]);
        }

        WorkflowPolicyContext effectiveGraphPolicyCtx = new()
        {
            Config = policyCtx.Config,
            Stage = policyCtx.Stage,
            AllowedScopes = policyCtx.AllowedScopes,
            ChangedPaths = policyCtx.ChangedPaths,
            TaskTags = policyCtx.TaskTags,
            WorkflowInputs = WorkflowCoordinator.BuildEffectiveTaskWorkflowInputs(graph, task),
            TaskVerifyPreset = policyCtx.TaskVerifyPreset,
            ExecutionMode = policyCtx.ExecutionMode,
            DefaultModel = policyCtx.DefaultModel
        };

        WorkflowPolicyEvaluationResult eval = WorkflowPolicyEvaluator.EvaluateGraph(graph, effectiveGraphPolicyCtx, effectivePolicy);
        if (!eval.Passed)
        {
            ThrowPolicyViolationException(
                task,
                eval,
                requireSpliceCode: true,
                requestedPaths: context.NewlyRequestedPaths);
        }
    }

    /// <summary>
    /// Stage 3 交付/合入前 Fail-Closed 终验：
    /// 1) 基于 6-VCS 真实 changedPaths 重新评估命中策略（此时生效 excludeDocsOnlyAtDelivery）；
    /// 2) 命中 enforceNewTestAntiCheat 时，对全量已改既有测试调用 EvaluateExistingTestModification，对新建测试资产调用 EvaluateNewTestAsset；
    /// 3) 核验对应最终 CandidateFingerprint 的真实已通过步骤账本（Workflow 步骤执行记录或 AutoImplement 测试+独立评审证据）。
    /// </summary>
    public async Task EnsureWorkflowPolicyComplianceForDeliveryAsync(
        TaskDetailSnapshot detail,
        IReadOnlyCollection<string> changedPaths,
        string? candidateFingerprint,
        CancellationToken cancellationToken,
        string? candidateWorkspacePathOverride = null,
        string? baselineRefOverride = null,
        WorkflowRunRecord? activeRunOverride = null,
        CompiledWorkflowGraph? activeGraphOverride = null,
        bool deferAutoImplementVerificationLedger = false,
        bool mergeVerificationPassedInPipeline = false,
        bool deferAutoImplementIndependentReview = false)
    {
        ArgumentNullException.ThrowIfNull(detail);
        if (_boardService.Config.WorkflowPolicies is not { Count: > 0 })
        {
            return;
        }

        TaskItem task = detail.Task;
        if (task.ExecutionMode is Enum_ExecutionMode.PlanOnly or Enum_ExecutionMode.Manual or Enum_ExecutionMode.ExternalSession)
        {
            return;
        }

        List<string> normalizedChanged = (changedPaths ?? [])
            .Select(p => ScopePathMatcher.NormalizePath(p, allowTrailingSlash: false))
            .Where(p => !string.IsNullOrEmpty(p))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        List<string> tagNames = detail.Tags is { Count: > 0 }
            ? detail.Tags.Select(t => t.Name).Where(n => !string.IsNullOrWhiteSpace(n)).ToList()
            : ResolveTagNames(task.TagIds);

        WorkflowPolicyContext deliveryCtx = new()
        {
            Config = _boardService.Config,
            Stage = WorkflowPolicyEvaluationStage.Delivery,
            AllowedScopes = task.AllowedScopes,
            ChangedPaths = normalizedChanged,
            TaskTags = tagNames,
            WorkflowInputs = task.WorkflowInputs,
            TaskVerifyPreset = task.VerifyPreset,
            ExecutionMode = task.ExecutionMode,
            DefaultModel = task.Model
        };

        EffectiveWorkflowPolicy effectivePolicy = WorkflowPolicyEvaluator.ResolveEffectivePolicy(deliveryCtx);
        if (!effectivePolicy.HasActivePolicies)
        {
            return;
        }

        // 1) enforceNewTestAntiCheat：策略开启时覆盖全量已改旧测（EvaluateExistingTestModification）与新建测试资产（EvaluateNewTestAsset）
        if (effectivePolicy.EnforceNewTestAntiCheat && normalizedChanged.Count > 0)
        {
            await EnsurePolicyTestAntiCheatValidAsync(
                task,
                normalizedChanged,
                cancellationToken,
                candidateFingerprint,
                candidateWorkspacePathOverride,
                baselineRefOverride).ConfigureAwait(false);
        }

        // 2) 真实已通过步骤账本终验（绑定最终 CandidateFingerprint）
        WorkflowDeliveryLedgerContext ledgerContext;
        if (task.ExecutionMode == Enum_ExecutionMode.AutoImplement)
        {
            if (deferAutoImplementVerificationLedger)
            {
                // 异步合入队列模式下，测试与独立 Diff 审查将在 ProcessMergeAsync 串行/并行完成后再执行 Stage 3 账本终验；
                // 此处仅保留上述 enforceNewTestAntiCheat 即时拦截，避免在独立审查尚未启动前误阻交卷。
                return;
            }

            bool hasPassedTest = mergeVerificationPassedInPipeline
                && !IsSkipOrDocsOnlyVerifyPreset(task.VerifyPreset);
            if (!hasPassedTest && _testQueueService is not null)
            {
                SubmitTestVerificationCheckResult testCheck = await _testQueueService
                    .CheckTaskVerifiedForSubmitAsync(task, cancellationToken)
                    .ConfigureAwait(false);
                hasPassedTest = testCheck.IsAllowed;
            }

            bool hasPassedIndependentReview = deferAutoImplementIndependentReview;
            if (!hasPassedIndependentReview && _governanceService is not null && !string.IsNullOrWhiteSpace(candidateFingerprint))
            {
                TaskReviewRecord? latestReview = _governanceService.GetGovernanceDetail(task.Id).LatestReview;
                if (latestReview is not null
                    && string.Equals(latestReview.CandidateFingerprint?.Trim(), candidateFingerprint.Trim(), StringComparison.OrdinalIgnoreCase)
                    && IsIndependentReviewRecord(latestReview))
                {
                    hasPassedIndependentReview = true;
                }
            }

            ledgerContext = new WorkflowDeliveryLedgerContext
            {
                FinalCandidateFingerprint = candidateFingerprint,
                HasPassedManagedTestForCandidate = hasPassedTest,
                HasPassedIndependentReviewForCandidate = hasPassedIndependentReview
            };
        }
        else
        {
            WorkflowRunRecord? run = activeRunOverride
                ?? (!string.IsNullOrWhiteSpace(task.WorkflowRunId)
                    ? _workflowRunRepository?.GetRun(task.WorkflowRunId)
                    : _workflowRunRepository?.GetActiveRunByTaskId(task.Id));
            CompiledWorkflowGraph? graph = activeGraphOverride
                ?? (run is not null
                    ? WorkflowRuntimeEngine.DeserializeCompiledGraph(run)
                    : ResolveGraphForPolicyCheck(task, incomingRecipe: null));
            IReadOnlyList<WorkflowStepExecutionRecord> executions = run is not null && _workflowRunRepository is not null
                ? _workflowRunRepository.GetStepExecutions(run.RunId)
                : [];

            ledgerContext = new WorkflowDeliveryLedgerContext
            {
                Graph = graph,
                Run = run,
                StepExecutions = executions,
                FinalCandidateFingerprint = candidateFingerprint
            };
        }

        WorkflowPolicyEvaluationResult deliveryResult = WorkflowPolicyEvaluator.EvaluateDeliveryLedger(deliveryCtx, ledgerContext);
        if (!deliveryResult.Passed)
        {
            string missingList = deliveryResult.MissingCapabilities.Count > 0
                ? string.Join(", ", deliveryResult.MissingCapabilities)
                : "-";
            string details = string.Join("；", deliveryResult.Violations.Select(v => $"[{v.Code}] {v.Message}"));
            throw new GovernanceGateException(
                "POLICY_DELIVERY_VIOLATION",
                task.Id,
                $"Stage 3 交付期治理策略终验拦截（缺失能力：[{missingList}]）：{details}",
                candidateFingerprint: candidateFingerprint,
                suggestedActions: BuildPolicySuggestedActions(task, deliveryResult, requireSpliceCode: false));
        }
    }

    public static bool IsIndependentReviewRecord(TaskReviewRecord review)
        => TaskGovernanceService.IsIndependentReviewRecord(review);

    public static bool IsReservedSystemReviewerIdentity(string reviewer)
    {
        if (string.IsNullOrWhiteSpace(reviewer))
        {
            return false;
        }

        string trimmed = reviewer.Trim();
        return string.Equals(trimmed, "independent-diff-reviewer", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "agent-submit-inline", StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "agent:self-inline", StringComparison.OrdinalIgnoreCase)
            || trimmed.StartsWith("workflow:", StringComparison.OrdinalIgnoreCase);
    }

    private static bool IsSkipOrDocsOnlyVerifyPreset(string? verifyPreset)
    {
        if (string.IsNullOrWhiteSpace(verifyPreset))
        {
            return false;
        }

        string trimmed = verifyPreset.Trim();
        return string.Equals(trimmed, BoardCoreConsts.VERIFY_PRESET_SKIP, StringComparison.OrdinalIgnoreCase)
            || string.Equals(trimmed, "docs-only", StringComparison.OrdinalIgnoreCase);
    }

    private async Task EnsurePolicyTestAntiCheatValidAsync(
        TaskItem task,
        IReadOnlyList<string> normalizedChangedPaths,
        CancellationToken cancellationToken,
        string? candidateFingerprint,
        string? candidateWorkspacePathOverride,
        string? baselineRefOverride)
    {
        List<string> testPatterns = [];
        if (_boardService.Config.VerifyScalePolicy?.TestPathPatterns is { Count: > 0 } scalePatterns)
        {
            testPatterns.AddRange(scalePatterns);
        }
        if (_boardService.Config.GuardedTestAutoExpandPatterns is { Count: > 0 } guardPatterns)
        {
            testPatterns.AddRange(guardPatterns);
        }

        List<string> changedTestFiles = normalizedChangedPaths
            .Where(path => TestAssetClassifier.IsPureTestSourceFile(
                path,
                testProjectRoots: [],
                extraTestPatterns: testPatterns,
                repoRoot: _boardService.Config.RepositoryRoot,
                worktreePath: candidateWorkspacePathOverride ?? task.WorktreePath))
            .ToList();
        if (changedTestFiles.Count == 0)
        {
            return;
        }

        int maxChangedLines = _boardService.Config.EvidenceBackedTestRepairMaxChangedLinesPerFile > 0
            ? _boardService.Config.EvidenceBackedTestRepairMaxChangedLinesPerFile
            : TestRepairAntiCheatGuard.DEFAULT_MAX_CHANGED_LINES;
        VerifyScalePolicyConfig? scalePolicy = _boardService.Config.VerifyScalePolicy;

        TaskItem candidateTask = !string.IsNullOrWhiteSpace(candidateWorkspacePathOverride)
            ? new TaskItem
            {
                Id = task.Id,
                Title = task.Title,
                WorktreePath = candidateWorkspacePathOverride,
                BranchName = task.BranchName,
                BaselineCommitHash = !string.IsNullOrWhiteSpace(baselineRefOverride) ? baselineRefOverride : task.BaselineCommitHash,
                BaseBranchOverride = task.BaseBranchOverride
            }
            : task;

        List<string> violations = [];
        foreach (string relPath in changedTestFiles)
        {
            byte[]? baselineBytes;
            try
            {
                baselineBytes = await _vcsProvider
                    .ExportBaselineBytesAsync(task, relPath, baselineRefOverride, cancellationToken)
                    .ConfigureAwait(false);
            }
            catch (InvalidOperationException ex)
            {
                violations.Add($"{relPath}: {ex.Message}");
                continue;
            }

            byte[]? candidateBytes = await _vcsProvider
                .ExportBytesAsync(candidateTask, relPath, cancellationToken)
                .ConfigureAwait(false);

            string? baselineText = baselineBytes is null ? null : Encoding.UTF8.GetString(baselineBytes);
            string? candidateText = candidateBytes is null ? null : Encoding.UTF8.GetString(candidateBytes);

            TestRepairAntiCheatResult guardResult = baselineText is null
                ? TestRepairAntiCheatGuard.EvaluateNewTestAsset(relPath, candidateText, scalePolicy)
                : TestRepairAntiCheatGuard.EvaluateExistingTestModification(relPath, baselineText, candidateText, maxChangedLines);
            if (!guardResult.Passed)
            {
                violations.Add(guardResult.Reason ?? $"{relPath}: {guardResult.ViolationCode}");
            }
        }

        if (violations.Count > 0)
        {
            throw new GovernanceGateException(
                "POLICY_TEST_ANTI_CHEAT_VIOLATION",
                task.Id,
                $"策略测试防作弊门禁拦截（enforceNewTestAntiCheat=true）：{string.Join("；", violations)}",
                candidateFingerprint: candidateFingerprint,
                suggestedActions:
                [
                    "严禁删除/跳过既有测试或提交空壳/恒真断言测试资产",
                    "请补齐有效测试方法与真实断言后重新运行托管测试再交付"
                ]);
        }
    }

    private CompiledWorkflowGraph? ResolveGraphForPolicyCheck(
        TaskItem task,
        CompiledTaskWorkflowRecipe? incomingRecipe)
    {
        if (incomingRecipe is not null && !string.IsNullOrWhiteSpace(incomingRecipe.CompiledGraphJson))
        {
            try
            {
                return JsonSerializer.Deserialize<CompiledWorkflowGraph>(incomingRecipe.CompiledGraphJson, BoardJsonOptions.McpCompact);
            }
            catch
            {
                return null;
            }
        }

        if (!string.IsNullOrWhiteSpace(task.WorkflowRunId) && _workflowRunRepository is not null)
        {
            WorkflowRunRecord? activeRun = _workflowRunRepository.GetRun(task.WorkflowRunId);
            if (activeRun is not null && !string.IsNullOrWhiteSpace(activeRun.CompiledGraphJson))
            {
                try
                {
                    return WorkflowRuntimeEngine.DeserializeCompiledGraph(activeRun);
                }
                catch
                {
                    return null;
                }
            }
        }

        if (_graphResolver is not null)
        {
            WorkflowGraphResolveResult resolved = _graphResolver.ResolveForTask(task);
            if (resolved.Succeeded && resolved.Graph is not null)
            {
                return resolved.Graph;
            }
        }

        return null;
    }

    private List<string> ResolveTagNames(IReadOnlyCollection<long> tagIds)
    {
        if (_tagService is null || tagIds is null || tagIds.Count == 0)
        {
            return [];
        }

        Dictionary<long, string> tagMap = _tagService.GetAllTags()
            .Where(t => !string.IsNullOrWhiteSpace(t.Name))
            .ToDictionary(t => t.Id, t => t.Name.Trim());
        List<string> names = [];
        foreach (long id in tagIds)
        {
            if (tagMap.TryGetValue(id, out string? name))
            {
                names.Add(name);
            }
        }

        return names;
    }

    private static void ThrowPolicyViolationException(
        TaskItem task,
        WorkflowPolicyEvaluationResult eval,
        bool requireSpliceCode,
        IReadOnlyList<string>? requestedPaths = null)
    {
        string primaryCode = requireSpliceCode
            ? "POLICY_REQUIRES_SPLICE"
            : (eval.Violations.FirstOrDefault()?.Code ?? "POLICY_VIOLATION");
        string missingSummary = eval.MissingCapabilities.Count > 0
            ? $"缺失能力清单：[{string.Join(", ", eval.MissingCapabilities)}]。"
            : string.Empty;
        string violationDetails = string.Join("；", eval.Violations.Select(v => $"[{v.Code}] {v.Message}"));
        string prefix = requireSpliceCode
            ? $"扩范围或变更标签触发新增治理策略，工单 #{task.Id} 当前冻结图/模式不满足策略要求（409 POLICY_REQUIRES_SPLICE）。"
            : $"工单 #{task.Id} 未通过工作流治理策略不变量校验。";

        throw new GovernanceGateException(
            primaryCode,
            task.Id,
            $"{prefix}{missingSummary}{violationDetails}",
            outOfScopeFiles: requestedPaths,
            suggestedActions: BuildPolicySuggestedActions(task, eval, requireSpliceCode));
    }

    private static List<string> BuildPolicySuggestedActions(
        TaskItem task,
        WorkflowPolicyEvaluationResult eval,
        bool requireSpliceCode)
    {
        List<string> actions = [];
        if (eval.MissingCapabilities.Count > 0)
        {
            actions.Add($"缺失能力清单: {string.Join(", ", eval.MissingCapabilities)}");
        }

        if (requireSpliceCode)
        {
            string runHint = string.IsNullOrWhiteSpace(task.WorkflowRunId) ? "<runId>" : task.WorkflowRunId;
            actions.Add($"请先通过 `agentboard wf splice {runHint} --op insert_before --anchor-step deliver --brick <verifiedBrickRef>` 单调补插缺失能力后再重试扩权。");
        }
        else
        {
            actions.Add("请选用包含缺失能力的受信任 Workflow / Dynamic Recipe（如 builtin:dual-code-verify-review-loop）后重试。");
        }

        return actions;
    }

    /// <summary>
    /// 在工作流 Agent 步骤完成时自动执行 governanceBridge（SubmitPlan/UpdatePlan/RecordReview/RecordParentAudit/RecordLesson）。
    /// </summary>
    public async Task<WorkflowGovernanceBridgeOutcome> ApplyGovernanceBridgeAsync(
        TaskDetailSnapshot detail,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord execution,
        CompiledWorkflowStep step,
        ComposedWorkflowStepPrompt composedPrompt,
        WorkflowAdvanceRequest request,
        CancellationToken cancellationToken,
        RepoKnowledgeService? knowledgeService = null)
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

            WorkflowGovernanceBridge.RecordLesson =>
                ApplyRecordLessonBridge(detail, run, execution, step, composedPrompt, request, knowledgeService ?? _knowledgeService),

            _ => new WorkflowGovernanceBridgeOutcome()
        };
    }

    private WorkflowGovernanceBridgeOutcome ApplyRecordLessonBridge(
        TaskDetailSnapshot detail,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord execution,
        CompiledWorkflowStep step,
        ComposedWorkflowStepPrompt composedPrompt,
        WorkflowAdvanceRequest request,
        RepoKnowledgeService? knowledgeService)
    {
        TaskItem task = detail.Task;
        (string? lessonRelPath, string? lessonArtifactContent) = ResolveArtifactContent(
            run.StorageDirPath,
            FirstNonEmpty(
                request.ArtifactPath,
                TryFindArtifactByRole(request.Artifacts, "lesson"),
                composedPrompt.RenderedOutputs.FirstOrDefault(o => string.Equals(o.Role, "lesson", StringComparison.OrdinalIgnoreCase))?.Path,
                composedPrompt.RenderedOutputs.FirstOrDefault()?.Path));

        if (knowledgeService is null)
        {
            return new WorkflowGovernanceBridgeOutcome(
                ResolvedArtifactPath: lessonRelPath,
                Notice: "未配置仓库经验库（RepoKnowledgeService），已跳过 record_lesson 桥接。");
        }

        string defaultCategory = FirstNonEmpty(TryGetField(request.Fields, "category"), "workflow")!;
        string workflowBare = run.WorkflowId.Contains(':') ? run.WorkflowId[(run.WorkflowId.IndexOf(':') + 1)..] : run.WorkflowId;
        List<string> baseTags = [];
        List<string>? fieldTags = ParseStringListField(request.Fields, "tags");
        if (fieldTags is { Count: > 0 })
        {
            baseTags.AddRange(fieldTags);
        }
        if (!string.IsNullOrWhiteSpace(workflowBare))
        {
            baseTags.Add($"workflow:{workflowBare}");
        }
        string createdBy = $"workflow:{step.Id}:{execution.ExecutionId}";

        // 1) 优先检测 JSON 数组批量教训（fields.lessons 或 JSON 数组产物或 { "lessons": [...] }）
        string? rawLessonsBatch = FirstNonEmpty(
            TryGetField(request.Fields, "lessons"),
            lessonArtifactContent);
        List<RecordRepoLessonRequest>? batchRequests = TryExtractLessonBatchRequests(
            rawLessonsBatch,
            defaultCategory,
            baseTags,
            task.Id,
            createdBy);
        if (batchRequests is { Count: > 0 })
        {
            RecordRepoLessonsBatchResult batchResult = knowledgeService.RecordLessonsBatch(batchRequests);
            return new WorkflowGovernanceBridgeOutcome(
                ResolvedArtifactPath: lessonRelPath,
                Notice: $"已批量去重沉淀仓库教训共 {batchResult.Lessons.Count} 条（新增 {batchResult.InsertedCount}，更新 {batchResult.UpdatedCount}）。");
        }

        // 2) 单条教训同样走 RecordLessonsBatch 实现按 (Category, Title, SourceTaskId) 去重 upsert
        (string? parsedTitle, string? parsedCategory, List<string> parsedTags, string? parsedBody) =
            ExtractLessonFromArtifact(lessonArtifactContent);

        string? content = FirstNonEmpty(
            TryGetField(request.Fields, "content"),
            TryGetField(request.Fields, "lessonContent"),
            parsedBody,
            request.Output,
            request.Summary);

        if (string.IsNullOrWhiteSpace(content))
        {
            return new WorkflowGovernanceBridgeOutcome(
                ResolvedArtifactPath: lessonRelPath,
                Notice: $"步骤 '{step.Id}' 未提供有效教训内容，已跳过 record_lesson 沉淀。");
        }

        string title = FirstNonEmpty(
            TryGetField(request.Fields, "title"),
            TryGetField(request.Fields, "lessonTitle"),
            parsedTitle,
            $"[{run.WorkflowName}] {task.Title} - {step.Title ?? step.LocalStepId}")!;

        string category = FirstNonEmpty(
            TryGetField(request.Fields, "category"),
            parsedCategory,
            "workflow")!;

        List<string> tags = [.. baseTags, .. parsedTags];
        RecordRepoLessonsBatchResult singleResult = knowledgeService.RecordLessonsBatch(
        [
            new RecordRepoLessonRequest
            {
                Title = title,
                Content = content,
                Category = category,
                SourceTaskId = task.Id,
                Tags = tags.Distinct(StringComparer.OrdinalIgnoreCase).ToList(),
                CreatedBy = createdBy
            }
        ]);

        RepoLesson recorded = singleResult.Lessons[0];
        string actionVerb = singleResult.UpdatedCount > 0 ? "更新" : "沉淀";
        return new WorkflowGovernanceBridgeOutcome(
            ResolvedArtifactPath: lessonRelPath,
            Notice: $"已桥接{actionVerb}仓库教训 #{recorded.Id}：{recorded.Title}（category={recorded.Category}）。");
    }

    private static List<RecordRepoLessonRequest>? TryExtractLessonBatchRequests(
        string? rawContent,
        string defaultCategory,
        IReadOnlyList<string> baseTags,
        long sourceTaskId,
        string createdBy)
    {
        if (string.IsNullOrWhiteSpace(rawContent))
        {
            return null;
        }

        string trimmed = rawContent.TrimStart('\uFEFF').Trim();
        if (!((trimmed.StartsWith('[') && trimmed.EndsWith(']'))
              || (trimmed.StartsWith('{') && trimmed.EndsWith('}'))))
        {
            return null;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(trimmed);
            JsonElement root = doc.RootElement;
            JsonElement arrayEl;
            if (root.ValueKind == JsonValueKind.Array)
            {
                arrayEl = root;
            }
            else if (root.ValueKind == JsonValueKind.Object
                && root.TryGetProperty("lessons", out JsonElement nested)
                && nested.ValueKind == JsonValueKind.Array)
            {
                arrayEl = nested;
            }
            else
            {
                return null;
            }

            List<RecordRepoLessonRequest> requests = [];
            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (requests.Count >= RepoKnowledgeService.MaxBatchLessonCount)
                {
                    break;
                }

                if (item.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                string? itemTitle = item.TryGetProperty("title", out JsonElement tEl) && tEl.ValueKind == JsonValueKind.String
                    ? tEl.GetString()?.Trim()
                    : null;
                string? itemContent = item.TryGetProperty("content", out JsonElement cEl) && cEl.ValueKind == JsonValueKind.String
                    ? cEl.GetString()?.Trim()
                    : null;
                if (string.IsNullOrWhiteSpace(itemTitle) || string.IsNullOrWhiteSpace(itemContent))
                {
                    continue;
                }

                string itemCategory = item.TryGetProperty("category", out JsonElement catEl)
                    && catEl.ValueKind == JsonValueKind.String
                    && !string.IsNullOrWhiteSpace(catEl.GetString())
                    ? catEl.GetString()!.Trim()
                    : defaultCategory;

                List<string> itemTags = [.. baseTags];
                if (item.TryGetProperty("tags", out JsonElement tagsEl) && tagsEl.ValueKind == JsonValueKind.Array)
                {
                    foreach (JsonElement tagEl in tagsEl.EnumerateArray())
                    {
                        if (tagEl.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(tagEl.GetString()))
                        {
                            itemTags.Add(tagEl.GetString()!.Trim());
                        }
                    }
                }

                requests.Add(new RecordRepoLessonRequest
                {
                    Title = itemTitle,
                    Content = itemContent,
                    Category = itemCategory,
                    SourceTaskId = sourceTaskId,
                    Tags = itemTags.Distinct(StringComparer.OrdinalIgnoreCase).ToList(),
                    CreatedBy = createdBy
                });
            }

            return requests.Count > 0 ? requests : null;
        }
        catch
        {
            return null;
        }
    }

    /// <summary>
    /// 仅解析并行审查分支的指纹/裁决/产物路径而不提前写入治理评审表，待并行 join 完成后做合取回写。
    /// </summary>
    public async Task<WorkflowGovernanceBridgeOutcome> ResolveParallelBranchReviewOutcomeAsync(
        TaskDetailSnapshot detail,
        WorkflowRunRecord run,
        CompiledWorkflowStep syntheticBranchStep,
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
        return new WorkflowGovernanceBridgeOutcome(
            CandidateFingerprint: candidateFingerprint,
            ResolvedVerdict: rawVerdict ?? reviewVerdict.ToString(),
            ResolvedArtifactPath: reportRelPath,
            Notice: $"并行分支 '{syntheticBranchStep.Id}' 评审结论已暂存（{reviewVerdict}），待全部并行分支汇合后合取写入治理评审记录。");
    }

    /// <summary>
    /// 在 <c>kind: parallel</c> 汇合点按合取语义回写治理评审记录（全部参与的 <c>record_review</c> 分支均通过才写入 <c>Passed</c>）。
    /// </summary>
    public async Task<WorkflowGovernanceBridgeOutcome> ApplyParallelJoinReviewBridgeAsync(
        TaskDetailSnapshot detail,
        WorkflowRunRecord run,
        CompiledWorkflowStep parallelStep,
        string parentExecutionId,
        IReadOnlyList<(CompiledWorkflowParallelBranch Branch, WorkflowStepExecutionRecord Execution)> reviewBranches,
        CancellationToken cancellationToken)
    {
        if (_governanceService is null || reviewBranches.Count == 0)
        {
            return new WorkflowGovernanceBridgeOutcome();
        }

        TaskItem task = detail.Task;
        bool hasRecordParentAudit = reviewBranches.Any(b => b.Branch.GovernanceBridge == WorkflowGovernanceBridge.RecordParentAudit);
        bool hasRecordReview = reviewBranches.Any(b => b.Branch.GovernanceBridge == WorkflowGovernanceBridge.RecordReview);

        bool anyBlocked = false;
        bool allPassed = true;
        List<string> aggregatedFindings = [];
        List<string> reportPaths = [];
        string? candidateFingerprint = null;

        foreach ((CompiledWorkflowParallelBranch branch, WorkflowStepExecutionRecord exec) in reviewBranches)
        {
            if (string.IsNullOrWhiteSpace(candidateFingerprint) && !string.IsNullOrWhiteSpace(exec.CandidateFingerprint))
            {
                candidateFingerprint = exec.CandidateFingerprint.Trim();
            }

            if (!string.IsNullOrWhiteSpace(exec.Output?.ArtifactPath))
            {
                string? normalizedPath = _storageService?.TryNormalizeTaskStoragePath(task.Id, exec.Output.ArtifactPath)
                    ?? exec.Output.ArtifactPath.Trim();
                if (!string.IsNullOrWhiteSpace(normalizedPath))
                {
                    reportPaths.Add(normalizedPath);
                }
            }

            List<string>? branchFindings = ParseStringListField(exec.Output?.Fields, "findings");
            if (branchFindings is { Count: > 0 })
            {
                foreach (string f in branchFindings)
                {
                    aggregatedFindings.Add($"[{branch.BranchId}] {f}");
                }
            }

            if (exec.Status != WorkflowStepExecutionStatus.Completed)
            {
                allPassed = false;
                continue;
            }

            Enum_ReviewVerdict branchVerdict = ParseReviewVerdict(exec.Verdict, fallbackSucceeded: true);
            if (branchVerdict == Enum_ReviewVerdict.Blocked)
            {
                anyBlocked = true;
                allPassed = false;
            }
            else if (branchVerdict != Enum_ReviewVerdict.Passed)
            {
                allPassed = false;
            }
        }

        Enum_ReviewVerdict conjunctiveVerdict = anyBlocked
            ? Enum_ReviewVerdict.Blocked
            : (allPassed ? Enum_ReviewVerdict.Passed : Enum_ReviewVerdict.NeedsChanges);

        candidateFingerprint ??= await ResolveCandidateFingerprintAsync(task, null, cancellationToken).ConfigureAwait(false);

        VcsCandidateSnapshot? candidateSnapshot = null;
        if (await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            try
            {
                candidateSnapshot = await _vcsProvider.CaptureCandidateAsync(task, cancellationToken).ConfigureAwait(false);
                candidateFingerprint ??= string.IsNullOrWhiteSpace(candidateSnapshot.Fingerprint) ? null : candidateSnapshot.Fingerprint.Trim();
            }
            catch
            {
                // 仅用于附带候选文件清单，不影响评审结论落库。
            }
        }

        string? primaryReportPath = reportPaths.FirstOrDefault();
        string reviewerId = $"workflow:{parallelStep.Id}:{parentExecutionId}";

        if (hasRecordParentAudit && TaskGovernanceService.HasEffectiveSubtasks(detail.Subtasks))
        {
            string? baselineCommit = await _vcsProvider.GetBaselineIdAsync(refreshRemote: false, cancellationToken).ConfigureAwait(false);
            string? latestSubtaskCommit = detail.Subtasks
                .Where(s => s.Status == Enum_TaskStatus.Done && !string.IsNullOrWhiteSpace(s.MergedCommitHash))
                .OrderBy(s => s.CompletedAtUtc ?? s.UpdatedAtUtc)
                .Select(s => s.MergedCommitHash)
                .LastOrDefault();
            string? auditedCommitHash = FirstNonEmpty(
                candidateSnapshot?.CommitOrRevision,
                baselineCommit,
                latestSubtaskCommit);

            _governanceService.RecordParentAuditRound(
                task,
                detail.Subtasks,
                conjunctiveVerdict,
                auditorId: reviewerId,
                auditorRole: "independent_subagent",
                parentCandidateFingerprint: candidateFingerprint,
                summary: $"并行父单独立审计 '{parallelStep.Id}' 合取结论：{conjunctiveVerdict}（{string.Join(", ", reviewBranches.Select(b => $"{b.Branch.BranchId}={b.Execution.Verdict ?? b.Execution.Status.ToString()}"))}）",
                findings: aggregatedFindings.Count > 0 ? aggregatedFindings : null,
                reportPath: primaryReportPath,
                auditedCommitHash: auditedCommitHash);
        }

        if ((hasRecordReview || (hasRecordParentAudit && candidateSnapshot is not null && _boardService.Config.ReviewPolicy != Enum_ReviewPolicy.None))
            && !string.IsNullOrWhiteSpace(candidateFingerprint))
        {
            _governanceService.RecordReview(
                task.Id,
                conjunctiveVerdict,
                baseRef: FirstNonEmpty(candidateSnapshot?.BaselineId, task.BaselineCommitHash),
                candidateFingerprint: candidateFingerprint,
                candidateFiles: candidateSnapshot?.Files,
                reportPath: primaryReportPath,
                reportContent: null,
                findings: aggregatedFindings.Count > 0 ? aggregatedFindings : null,
                reviewer: reviewerId,
                reviewerRole: "workflow_reviewer");
        }

        return new WorkflowGovernanceBridgeOutcome(
            CandidateFingerprint: candidateFingerprint,
            ResolvedVerdict: conjunctiveVerdict.ToString(),
            ResolvedArtifactPath: primaryReportPath,
            Notice: $"并行汇合已按合取语义写入评审记录：{conjunctiveVerdict}（分支数={reviewBranches.Count}，fingerprint={candidateFingerprint ?? "-"}）。");
    }

    private static (string? Title, string? Category, List<string> Tags, string? Body) ExtractLessonFromArtifact(string? rawContent)
    {
        if (string.IsNullOrWhiteSpace(rawContent))
        {
            return (null, null, [], null);
        }

        string trimmed = rawContent.TrimStart('\uFEFF').Trim();
        string? title = null;
        string? category = null;
        List<string> tags = [];
        string body = trimmed;

        // Parse simple JSON lesson artifact if provided
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}'))
        {
            try
            {
                using JsonDocument doc = JsonDocument.Parse(trimmed);
                JsonElement root = doc.RootElement;
                if (root.ValueKind == JsonValueKind.Object)
                {
                    if (root.TryGetProperty("title", out JsonElement tEl) && tEl.ValueKind == JsonValueKind.String)
                        title = tEl.GetString()?.Trim();
                    if (root.TryGetProperty("category", out JsonElement cEl) && cEl.ValueKind == JsonValueKind.String)
                        category = cEl.GetString()?.Trim();
                    if (root.TryGetProperty("content", out JsonElement bEl) && bEl.ValueKind == JsonValueKind.String)
                        body = bEl.GetString()?.Trim() ?? body;
                    if (root.TryGetProperty("tags", out JsonElement tagsEl) && tagsEl.ValueKind == JsonValueKind.Array)
                    {
                        foreach (JsonElement item in tagsEl.EnumerateArray())
                        {
                            if (item.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(item.GetString()))
                            {
                                tags.Add(item.GetString()!.Trim());
                            }
                        }
                    }

                    return (title, category, tags, body);
                }
            }
            catch
            {
                // fallback to markdown parsing
            }
        }

        // Extract first markdown H1 heading as title if present
        using StringReader reader = new(trimmed);
        string? firstLine = reader.ReadLine();
        if (firstLine is not null && firstLine.StartsWith("# ", StringComparison.Ordinal))
        {
            title = firstLine[2..].Trim();
            string rest = reader.ReadToEnd().Trim();
            if (!string.IsNullOrWhiteSpace(rest))
            {
                body = rest;
            }
        }

        return (title, category, tags, body);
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
                reviewerRole: "workflow_reviewer");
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

    internal async Task<string?> ResolveCandidateFingerprintAsync(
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

    /// <summary>
    /// 交卷期统一编排测试体量护栏（<see cref="TestDiffGuardEvaluator"/>）与生产代码复杂度护栏（<see cref="CodeComplexityGuardEvaluator"/>）。
    /// Strict 模式违规抛出 <see cref="GovernanceGateException"/>；Advisory 模式违规写任务通知、结构化日志并收集至告警列表而不阻断交付；
    /// 当存在基线不可用被跳过的文件时，无论 Strict/Advisory 均强制写入 Warning 级 SystemNotice 并透出告警。
    /// </summary>
    public async Task<DeliveryQualityGuardsEvaluationOutcome> EvaluateDeliveryQualityGuardsAsync(
        TaskDetailSnapshot detail,
        VcsCandidateSnapshot candidate,
        IReadOnlyDictionary<string, VcsFileEntry> filesToEvaluate,
        IProcessRunner processRunner,
        ILogger? logger,
        CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(detail);
        ArgumentNullException.ThrowIfNull(candidate);
        ArgumentNullException.ThrowIfNull(filesToEvaluate);
        ArgumentNullException.ThrowIfNull(processRunner);

        if (filesToEvaluate.Count == 0)
        {
            return new DeliveryQualityGuardsEvaluationOutcome([]);
        }

        List<string> advisoryWarnings = [];
        VerifyScalePolicyConfig scalePolicy = _boardService.Config.VerifyScalePolicy ?? new VerifyScalePolicyConfig();
        TestDiffGuardResult? scaleGuardResult = null;
        if (scalePolicy.Enabled &&
            (!string.IsNullOrWhiteSpace(detail.Task.WorktreePath) || !_vcsProvider.Capabilities.SupportsLocalCommit))
        {
            TaskScaleWaiver? activeWaiver = _governanceService?.GetActiveScaleWaiver(detail.Task.Id, candidate.Fingerprint);
            scaleGuardResult = await TestDiffGuardEvaluator.EvaluateAsync(
                detail.Task.WorktreePath ?? string.Empty,
                candidate.BaselineId,
                filesToEvaluate,
                scalePolicy,
                activeWaiver,
                processRunner,
                supportsGitDiff: _vcsProvider.Capabilities.SupportsLocalCommit,
                vcsProvider: _vcsProvider,
                task: detail.Task,
                cancellationToken: cancellationToken).ConfigureAwait(false);

            if (!scaleGuardResult.Passed)
            {
                string summaryText = $"测试体量/规范门禁未通过：{string.Join("；", scaleGuardResult.Violations)}";
                if (scaleGuardResult.ShouldBlock)
                {
                    List<string> suggestions = detail.Task.ParentTaskId.HasValue
                        ? [$"agentboard msg send {detail.Task.ParentTaskId.Value} --from-task-id {detail.Task.Id} --kind Question -m \"申请测试体量豁免：{string.Join("；", scaleGuardResult.Violations)}\""]
                        : [$"请通过 CLI（agentboard gov grant-scale-waiver {detail.Task.Id}）或 REST（POST /api/tasks/{detail.Task.Id}/governance/grant-scale-waiver）授予定量豁免，或精简/拆分新增测试规模。"];
                    throw new GovernanceGateException(
                        "TEST_SCALE_POLICY_VIOLATION",
                        detail.Task.Id,
                        summaryText,
                        candidateFingerprint: candidate.Fingerprint,
                        suggestedActions: suggestions);
                }

                string notice = $"[ScalePolicyWarning] {summaryText}";
                _boardService.AppendTaskNotice(detail.Task.Id, notice, detail: "Warning");
                logger?.LogWarning(
                    "工单 #{TaskId} 测试体量/规范护栏触发 Advisory 告警（不阻断交付）：{Summary}",
                    detail.Task.Id,
                    summaryText);
                advisoryWarnings.Add(notice);
            }
        }

        CodeComplexityPolicyConfig complexityPolicy = _boardService.Config.CodeComplexityPolicy ?? new CodeComplexityPolicyConfig();
        CodeComplexityEvaluationResult? complexityResult = null;
        if (complexityPolicy.Enabled)
        {
            // 显式传 baselineRefOverride: null，使 Git 模式统一按 git merge-base 解析任务分叉基线，
            // 与 CaptureCandidateAsync 的三点 diff 保持一致，避免上游主分支推进后并行分支误报。
            complexityResult = await CodeComplexityGuardEvaluator.EvaluateAsync(
                filesToEvaluate,
                complexityPolicy,
                _vcsProvider,
                detail.Task,
                baselineRefOverride: null,
                extraTestPathPatterns: scalePolicy.TestPathPatterns,
                cancellationToken: cancellationToken).ConfigureAwait(false);

            if (complexityResult.SkippedBaselineUnavailableFiles.Count > 0)
            {
                string skippedPreview = string.Join("、", complexityResult.SkippedBaselineUnavailableFiles.Take(8));
                if (complexityResult.SkippedBaselineUnavailableFiles.Count > 8)
                {
                    skippedPreview += $" 等共 {complexityResult.SkippedBaselineUnavailableFiles.Count} 个文件";
                }

                string skippedNotice = $"[CodeComplexityWarning] Warning: {complexityResult.SkippedBaselineUnavailableFiles.Count} 个文件基线不可用，已跳过复杂度增量校验：{skippedPreview}";
                _boardService.AppendTaskNotice(detail.Task.Id, skippedNotice, detail: "Warning");
                logger?.LogWarning(
                    "工单 #{TaskId} 生产代码复杂度护栏跳过 {SkippedCount} 个基线不可用文件：{Files}",
                    detail.Task.Id,
                    complexityResult.SkippedBaselineUnavailableFiles.Count,
                    skippedPreview);
                advisoryWarnings.Add(skippedNotice);
            }

            if (complexityResult.ExemptionWarnings.Count > 0)
            {
                string exemptionPreview = string.Join("；", complexityResult.ExemptionWarnings.Take(5));
                if (complexityResult.ExemptionWarnings.Count > 5)
                {
                    exemptionPreview += $" 等共 {complexityResult.ExemptionWarnings.Count} 处";
                }

                string exemptionNotice = $"[CodeComplexityWarning] 复杂度豁免标注告警：{exemptionPreview}";
                _boardService.AppendTaskNotice(detail.Task.Id, exemptionNotice, detail: "Warning");
                logger?.LogWarning(
                    "工单 #{TaskId} 生产代码复杂度豁免标注告警：{Summary}",
                    detail.Task.Id,
                    exemptionPreview);
                advisoryWarnings.Add(exemptionNotice);
            }

            if (!complexityResult.Passed)
            {
                string violationsPreview = string.Join("；", complexityResult.Violations.Take(5).Select(FormatCodeComplexityViolation));
                if (complexityResult.Violations.Count > 5)
                {
                    violationsPreview += $" 等共 {complexityResult.Violations.Count} 处";
                }

                string summaryText = $"生产代码复杂度门禁未通过（共 {complexityResult.Violations.Count} 处）：{violationsPreview}";
                if (complexityResult.ShouldBlock)
                {
                    List<string> suggestions =
                    [
                        "请拆分高圈复杂度/深嵌套方法或精简构造函数参数后重新测试并提交；若确有正当架构理由，请添加带理由的复杂度豁免标记。"
                    ];
                    throw new GovernanceGateException(
                        "CODE_COMPLEXITY_VIOLATION",
                        detail.Task.Id,
                        summaryText,
                        candidateFingerprint: candidate.Fingerprint,
                        suggestedActions: suggestions);
                }

                string notice = $"[CodeComplexityAdvisory] {summaryText}";
                _boardService.AppendTaskNotice(detail.Task.Id, notice, detail: "Warning");
                logger?.LogWarning(
                    "工单 #{TaskId} 生产代码复杂度护栏触发 Advisory 告警（不阻断交付）：{Summary}",
                    detail.Task.Id,
                    summaryText);
                advisoryWarnings.Add(notice);
            }
        }

        return new DeliveryQualityGuardsEvaluationOutcome(
            AdvisoryWarnings: advisoryWarnings,
            TestDiffGuardResult: scaleGuardResult,
            CodeComplexityResult: complexityResult);
    }

    private static string FormatCodeComplexityViolation(CodeComplexityViolation violation)
    {
        if (!string.IsNullOrWhiteSpace(violation.Message))
        {
            return violation.Message;
        }

        return $"{violation.FilePath}:{violation.LineNumber} {violation.MemberName} {violation.Metric}={violation.ActualValue}（阈值 {violation.Threshold}）";
    }
}
