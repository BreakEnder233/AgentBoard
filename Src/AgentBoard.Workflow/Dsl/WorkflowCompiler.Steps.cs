using System.Globalization;

namespace AgentBoard.Workflow.Dsl;

public sealed partial class WorkflowCompiler
{
    private readonly record struct StepLoopBoundsCompilation(
        bool HasBoundedLoopConfig,
        int? ResolvedMaxIterations,
        string? ValidatedMaxIterationsTemplate,
        string? ResolvedOnMaxIterations,
        bool OnMaxCrossesExit,
        string? OnMaxExitName);

    private readonly record struct StepModeCompilation(
        WorkflowVerifyMode? VerifyMode,
        WorkflowDeliverMode? DeliverMode,
        WorkflowPublishMode? PublishMode);

    private readonly record struct StepBranchFieldsCompilation(
        string? TargetBranch,
        string? RemoteBranch);

    private readonly record struct StepCheckCompilation(
        WorkflowCheckSpec? RewrittenCheck,
        WorkflowCheckMatchMode CheckMatch,
        List<CompiledWorkflowCheckItem> Checks);

    private string? ResolveStepPromptContent(
        WorkflowSourceDocument document,
        string? inlinePrompt,
        string? promptFile,
        string ownerId,
        string ownerLabel,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        string? rawPrompt = inlinePrompt;
        if (!string.IsNullOrWhiteSpace(promptFile))
        {
            if (_sourceResolver is null)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PROMPT_FILE_RESOLVER_MISSING",
                    $"{ownerLabel} '{ownerId}' 引用了 promptFile '{promptFile}'，但未配置解析器。",
                    ownerId));
            }
            else
            {
                WorkflowPromptFileResult promptResult = _sourceResolver.ResolvePromptFile(document, promptFile);
                if (!promptResult.Succeeded || promptResult.Content is null)
                {
                    diagnostics.Add(promptResult.Error ?? new WorkflowDiagnostic(
                        "PROMPT_FILE_ERROR",
                        $"无法加载 promptFile '{promptFile}'。",
                        ownerId));
                }
                else
                {
                    hashParts[$"prompt:{document.CanonicalRef}:{promptFile}"] = promptResult.Sha256 ?? ComputeSha256(promptResult.Content);
                    rawPrompt = string.IsNullOrWhiteSpace(rawPrompt)
                        ? promptResult.Content
                        : $"{promptResult.Content}\n\n{rawPrompt}";
                }
            }
        }

        return rawPrompt;
    }

    private static StepLoopBoundsCompilation CompileStepLoopBounds(
        WorkflowStepDefinition step,
        WorkflowDefinition def,
        string compiledId,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        bool hasBoundedLoopConfig = false;
        int? resolvedMaxIterations = step.MaxIterations;
        string? validatedTemplate = null;
        string? resolvedOnMaxIterations = null;
        bool onMaxCrossesExit = false;
        string? onMaxExitName = null;

        bool hasTemplate = !string.IsNullOrWhiteSpace(step.MaxIterationsTemplate);
        if (hasTemplate)
        {
            string trimmed = step.MaxIterationsTemplate!.Trim();
            if (WorkflowTemplateRenderer.ContainsTemplateToken(trimmed))
            {
                int beforeErrorCount = diagnostics.Count(d => !d.IsWarning);
                validatedTemplate = ValidateInputsOnlyTemplate(
                    trimmed,
                    def,
                    "maxIterations",
                    "INVALID_MAX_ITERATIONS_TEMPLATE",
                    "INVALID_MAX_ITERATIONS_TEMPLATE",
                    compiledId,
                    diagnostics);
                bool templateValid = diagnostics.Count(d => !d.IsWarning) == beforeErrorCount;

                if (string.IsNullOrWhiteSpace(step.OnMaxIterations))
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "MISSING_ON_MAX_ITERATIONS",
                        $"步骤 '{compiledId}' 声明了 maxIterations='{trimmed}'，必须同时声明合法的 onMaxIterations 目标。",
                        compiledId));
                }
                else
                {
                    (resolvedOnMaxIterations, onMaxCrossesExit, onMaxExitName) = resolveTarget(step.OnMaxIterations, compiledId);
                    if (templateValid && !string.IsNullOrWhiteSpace(resolvedOnMaxIterations))
                    {
                        hasBoundedLoopConfig = true;
                    }
                }
            }
            else if (int.TryParse(trimmed, NumberStyles.Integer, CultureInfo.InvariantCulture, out int parsedStatic))
            {
                resolvedMaxIterations = parsedStatic;
                hasTemplate = false;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_MAX_ITERATIONS",
                    $"步骤 '{compiledId}' 的 maxIterations 值 '{step.MaxIterationsTemplate}' 无效（须为 {WorkflowLimits.MinMaxIterations}..{WorkflowLimits.MaxMaxIterations} 整数或 '{{{{inputs.*}}}}' 模板）。",
                    compiledId));
            }
        }

        if (!hasTemplate && resolvedMaxIterations.HasValue)
        {
            if (resolvedMaxIterations.Value < WorkflowLimits.MinMaxIterations || resolvedMaxIterations.Value > WorkflowLimits.MaxMaxIterations)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_MAX_ITERATIONS",
                    $"步骤 '{compiledId}' 的 maxIterations 必须在 {WorkflowLimits.MinMaxIterations}..{WorkflowLimits.MaxMaxIterations} 之间，当前值：{resolvedMaxIterations.Value}。",
                    compiledId));
            }

            if (string.IsNullOrWhiteSpace(step.OnMaxIterations))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "MISSING_ON_MAX_ITERATIONS",
                    $"步骤 '{compiledId}' 声明了 maxIterations={resolvedMaxIterations.Value}，必须同时声明合法的 onMaxIterations 目标。",
                    compiledId));
            }
            else
            {
                (resolvedOnMaxIterations, onMaxCrossesExit, onMaxExitName) = resolveTarget(step.OnMaxIterations, compiledId);
                if (!string.IsNullOrWhiteSpace(resolvedOnMaxIterations))
                {
                    hasBoundedLoopConfig = resolvedMaxIterations.Value is >= WorkflowLimits.MinMaxIterations and <= WorkflowLimits.MaxMaxIterations;
                }
            }
        }
        else if (!hasTemplate && !resolvedMaxIterations.HasValue && !string.IsNullOrWhiteSpace(step.OnMaxIterations))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "ORPHAN_ON_MAX_ITERATIONS",
                $"步骤 '{compiledId}' 声明了 onMaxIterations 但未声明 maxIterations。",
                compiledId));
        }

        return new StepLoopBoundsCompilation(
            hasBoundedLoopConfig,
            resolvedMaxIterations,
            validatedTemplate,
            resolvedOnMaxIterations,
            onMaxCrossesExit,
            onMaxExitName);
    }

    private static StepModeCompilation ParseStepMode(
        WorkflowStepDefinition step,
        string compiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        WorkflowVerifyMode? verifyMode = step.VerifyMode;
        WorkflowDeliverMode? deliverMode = step.DeliverMode;
        WorkflowPublishMode? publishMode = step.PublishMode;

        if (!string.IsNullOrWhiteSpace(step.Mode))
        {
            if (step.Kind == WorkflowStepKind.Verify)
            {
                if (TryParseVerifyMode(step.Mode, out WorkflowVerifyMode parsedVerify))
                {
                    verifyMode = parsedVerify;
                }
                else
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_VERIFY_MODE",
                        $"verify 步骤 '{compiledId}' 的 mode '{step.Mode}' 无效，允许值：test_queue, command, check, check_preset。",
                        compiledId));
                }
            }
            else if (step.Kind == WorkflowStepKind.Deliver)
            {
                if (TryParseDeliverMode(step.Mode, out WorkflowDeliverMode parsedDeliver))
                {
                    deliverMode = parsedDeliver;
                }
                else
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_DELIVER_MODE",
                        $"deliver 步骤 '{compiledId}' 的 mode '{step.Mode}' 无效，允许值：auto, merge_queue, branch_only, complete。",
                        compiledId));
                }
            }
            else if (step.Kind == WorkflowStepKind.Publish)
            {
                if (TryParsePublishMode(step.Mode, out WorkflowPublishMode parsedPublish))
                {
                    publishMode = parsedPublish;
                }
                else
                {
                    diagnostics.Add(new WorkflowDiagnostic(
                        "INVALID_PUBLISH_MODE",
                        $"publish 步骤 '{compiledId}' 的 mode '{step.Mode}' 无效，允许值：push_branch, merge_branch。",
                        compiledId));
                }
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNEXPECTED_MODE_FIELD",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 mode 字段。",
                    compiledId));
            }
        }

        if (!string.IsNullOrWhiteSpace(step.ApprovalMode) && step.Kind != WorkflowStepKind.Approval)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "UNEXPECTED_APPROVAL_MODE_FIELD",
                $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 approvalMode 字段（仅 approval 步骤支持）。",
                compiledId));
        }

        return new StepModeCompilation(verifyMode, deliverMode, publishMode);
    }

    internal static bool TryParseApprovalMode(string? value, out WorkflowApprovalMode mode)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            mode = WorkflowApprovalMode.RequiredHuman;
            return false;
        }

        switch (value.Trim().ToLowerInvariant().Replace('-', '_'))
        {
            case "required_human":
            case "requiredhuman":
                mode = WorkflowApprovalMode.RequiredHuman;
                return true;
            case "orchestrator_or_human":
            case "orchestratororhuman":
                mode = WorkflowApprovalMode.OrchestratorOrHuman;
                return true;
            default:
                mode = WorkflowApprovalMode.RequiredHuman;
                return false;
        }
    }

    private static string? ValidateStepWhen(
        WorkflowStepDefinition step,
        WorkflowDefinition def,
        string compiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (step.When is null)
        {
            return null;
        }

        if (step.Kind is not (WorkflowStepKind.Agent or WorkflowStepKind.Approval))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "WHEN_STEP_KIND_FORBIDDEN",
                $"步骤 '{compiledId}'（类型 {step.Kind}）严禁声明 when 条件跳过（仅允许 agent 与 approval 步骤，严禁绕过 verify/deliver/publish 门禁）。",
                compiledId));
            return null;
        }

        if (string.IsNullOrWhiteSpace(step.When))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_WHEN_EXPRESSION",
                $"步骤 '{compiledId}' 的 when 条件表达式不能为空白。",
                compiledId));
            return null;
        }

        bool isGovernanceOrReviewStep = step.Kind == WorkflowStepKind.Approval
            || step.EvidenceKind == WorkflowEvidenceKind.Review
            || step.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit;
        return ValidateWhenTemplate(
            step.When.Trim(),
            def,
            compiledId,
            diagnostics,
            allowRunRound: !isGovernanceOrReviewStep);
    }

    private static StepBranchFieldsCompilation ValidateStepBranchFields(
        WorkflowStepDefinition step,
        WorkflowDefinition def,
        string compiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        string? validatedTargetBranch = null;
        if (step.TargetBranch is not null)
        {
            if (step.Kind is not (WorkflowStepKind.Deliver or WorkflowStepKind.Publish))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNEXPECTED_TARGET_BRANCH_FIELD",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 targetBranch 字段（仅 deliver 与 publish 支持）。",
                    compiledId));
            }
            else
            {
                validatedTargetBranch = ValidateBranchTemplate(step.TargetBranch, def, "targetBranch", allowTaskVariables: false, compiledId, diagnostics);
            }
        }

        string? validatedRemoteBranch = null;
        if (step.RemoteBranch is not null)
        {
            if (step.Kind is not (WorkflowStepKind.Deliver or WorkflowStepKind.Publish))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "UNEXPECTED_REMOTE_BRANCH_FIELD",
                    $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 remoteBranch 字段（仅 deliver 与 publish 支持）。",
                    compiledId));
            }
            else
            {
                validatedRemoteBranch = ValidateBranchTemplate(step.RemoteBranch, def, "remoteBranch", allowTaskVariables: true, compiledId, diagnostics);
            }
        }

        if (step.PushBranch.HasValue && step.Kind != WorkflowStepKind.Deliver)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "UNEXPECTED_PUSH_BRANCH_FIELD",
                $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 pushBranch 字段（仅 deliver 支持）。",
                compiledId));
        }

        return new StepBranchFieldsCompilation(validatedTargetBranch, validatedRemoteBranch);
    }

    private static StepCheckCompilation CompileStepChecks(
        WorkflowStepDefinition step,
        WorkflowDefinition def,
        string? instancePrefix,
        HashSet<string> localStepIds,
        string compiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        WorkflowCheckSpec? rewrittenCheck = null;
        if (step.Check is not null)
        {
            rewrittenCheck = new WorkflowCheckSpec
            {
                ArtifactPath = step.Check.ArtifactPath is not null
                    ? ValidateAndRewriteTemplate(step.Check.ArtifactPath, def, instancePrefix, localStepIds, compiledId, diagnostics)
                    : null,
                VerdictField = step.Check.VerdictField,
                PassValues = [.. (step.Check.PassValues ?? [])],
                FailValues = [.. (step.Check.FailValues ?? [])],
                Expression = step.Check.Expression is not null
                    ? ValidateAndRewriteTemplate(step.Check.Expression, def, instancePrefix, localStepIds, compiledId, diagnostics)
                    : null,
                RequireCleanCandidate = step.Check.RequireCleanCandidate,
                RequireCandidateMatch = step.Check.RequireCandidateMatch
            };
        }

        string? rawCheckMatch = !string.IsNullOrWhiteSpace(step.Match) ? step.Match : step.Check?.Match;
        WorkflowCheckMatchMode compiledCheckMatch = ParseCheckMatchMode(rawCheckMatch, compiledId, "match", diagnostics);
        List<WorkflowCheckItemSpec> combinedRawChecks = [];
        if (step.Checks is { Count: > 0 })
        {
            combinedRawChecks.AddRange(step.Checks);
        }
        if (step.Check?.Checks is { Count: > 0 })
        {
            combinedRawChecks.AddRange(step.Check.Checks);
        }

        List<CompiledWorkflowCheckItem> compiledChecks = CompileCheckItems(
            combinedRawChecks,
            def,
            instancePrefix,
            localStepIds,
            compiledId,
            "checks",
            diagnostics);

        return new StepCheckCompilation(rewrittenCheck, compiledCheckMatch, compiledChecks);
    }

    private static CompiledWorkflowExitConditions? CompileStepExitConditions(
        WorkflowStepDefinition step,
        WorkflowDefinition def,
        string? instancePrefix,
        HashSet<string> localStepIds,
        string compiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (step.ExitConditions is null)
        {
            return null;
        }

        if (step.Kind != WorkflowStepKind.Agent)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "EXIT_CONDITIONS_ONLY_FOR_AGENT",
                $"步骤 '{compiledId}'（类型 {step.Kind}）不支持 exitConditions（仅 agent 步骤支持退出门禁条件）。",
                compiledId));
            return null;
        }

        WorkflowCheckMatchMode exitMatch = ParseCheckMatchMode(step.ExitConditions.Match, compiledId, "exitConditions.match", diagnostics);
        int maxRejections = step.ExitConditions.MaxRejections ?? WorkflowLimits.DefaultMaxExitConditionRejections;
        if (maxRejections < WorkflowLimits.MinMaxExitConditionRejections || maxRejections > WorkflowLimits.MaxMaxExitConditionRejections)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_MAX_REJECTIONS",
                $"步骤 '{compiledId}' 的 exitConditions.maxRejections 必须在 {WorkflowLimits.MinMaxExitConditionRejections}..{WorkflowLimits.MaxMaxExitConditionRejections} 之间，当前值：{maxRejections}。",
                compiledId));
        }

        List<CompiledWorkflowCheckItem> exitChecks = CompileCheckItems(
            step.ExitConditions.Checks ?? [],
            def,
            instancePrefix,
            localStepIds,
            compiledId,
            "exitConditions.checks",
            diagnostics);

        if (exitChecks.Count == 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "EXIT_CONDITIONS_EMPTY_CHECKS",
                $"步骤 '{compiledId}' 声明了 exitConditions，必须至少包含一条 check 规则。",
                compiledId));
        }

        return new CompiledWorkflowExitConditions
        {
            Match = exitMatch,
            MaxRejections = maxRejections,
            Checks = exitChecks
        };
    }

    private static void WireAgentStepEdges(
        WorkflowDefinition def,
        WorkflowStepDefinition step,
        CompiledWorkflowStep compiled,
        string compiledId,
        string? instancePrefix,
        string? validatedWhen,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (!string.IsNullOrWhiteSpace(step.OnPass) || !string.IsNullOrWhiteSpace(step.OnFail)
            || !string.IsNullOrWhiteSpace(step.OnApprove) || !string.IsNullOrWhiteSpace(step.OnReject)
            || !string.IsNullOrWhiteSpace(step.OnMergeFail) || step.Branches.Count > 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "AGENT_BRANCHES_FORBIDDEN",
                $"agent 步骤 '{compiledId}' 不允许声明分支（仅允许单向 next）。",
                compiledId));
        }

        if (string.IsNullOrWhiteSpace(step.Next))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "AGENT_NEXT_REQUIRED",
                $"agent 步骤 '{compiledId}' 不能作为终结节点，必须声明单向 next。",
                compiledId));
            return;
        }

        (string? nextTarget, bool crossesExit, string? exitName) = resolveTarget(step.Next, compiledId);
        if (string.IsNullOrWhiteSpace(nextTarget))
        {
            return;
        }

        if (step.StartsNewRound)
        {
            if (def.Kind == WorkflowKind.Subflow || !string.IsNullOrEmpty(instancePrefix))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "STARTS_NEW_ROUND_SUBFLOW_FORBIDDEN",
                    $"子流程中的 agent 步骤 '{compiledId}' 禁止声明 startsNewRound（仅顶层 workflow 允许）。",
                    compiledId));
            }
            else if (WorkflowTargets.IsBuiltinTerminal(nextTarget) || nextTarget.StartsWith("$exit:", StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "STARTS_NEW_ROUND_TERMINAL_FORBIDDEN",
                    $"agent 步骤 '{compiledId}' 声明 startsNewRound 时 next 不可指向终结目标 '{nextTarget}'。",
                    compiledId));
            }
        }

        compiled.Next = nextTarget;
        compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
        {
            FromStepId = compiledId,
            ToStepId = nextTarget,
            Kind = WorkflowEdgeKind.Next,
            IsLoopEdge = false,
            IsBoundedLoopEdge = false,
            CrossesSubflowExit = crossesExit,
            SourceSubflowExit = exitName,
            StartsNewRound = step.StartsNewRound
        });

        if (!string.IsNullOrWhiteSpace(validatedWhen))
        {
            compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
            {
                FromStepId = compiledId,
                ToStepId = nextTarget,
                Kind = WorkflowEdgeKind.Skip,
                IsLoopEdge = false,
                IsBoundedLoopEdge = false,
                CrossesSubflowExit = crossesExit,
                SourceSubflowExit = exitName
            });
        }
    }

    private static void WireApprovalStepEdges(
        WorkflowStepDefinition step,
        CompiledWorkflowStep compiled,
        string compiledId,
        string? validatedWhen,
        bool hasBoundedLoopConfig,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (!string.IsNullOrWhiteSpace(step.ApprovalMode))
        {
            if (TryParseApprovalMode(step.ApprovalMode, out WorkflowApprovalMode parsedApprovalMode))
            {
                compiled.ApprovalMode = parsedApprovalMode;
            }
            else
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_APPROVAL_MODE",
                    $"approval 步骤 '{compiledId}' 的 approvalMode '{step.ApprovalMode}' 无效，允许值：required_human, orchestrator_or_human。",
                    compiledId));
            }
        }
        else
        {
            compiled.ApprovalMode = WorkflowApprovalMode.RequiredHuman;
        }

        if (string.IsNullOrWhiteSpace(step.OnApprove))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "APPROVAL_ON_APPROVE_REQUIRED",
                $"approval 步骤 '{compiledId}' 必须声明 onApprove。",
                compiledId));
        }
        else
        {
            (string? approveTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnApprove, compiledId);
            if (!string.IsNullOrWhiteSpace(approveTarget))
            {
                compiled.OnApprove = approveTarget;
                compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                {
                    FromStepId = compiledId,
                    ToStepId = approveTarget,
                    Kind = WorkflowEdgeKind.OnApprove,
                    IsLoopEdge = false,
                    IsBoundedLoopEdge = false,
                    CrossesSubflowExit = crossesExit,
                    SourceSubflowExit = exitName
                });

                if (!string.IsNullOrWhiteSpace(validatedWhen))
                {
                    compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                    {
                        FromStepId = compiledId,
                        ToStepId = approveTarget,
                        Kind = WorkflowEdgeKind.Skip,
                        IsLoopEdge = false,
                        IsBoundedLoopEdge = false,
                        CrossesSubflowExit = crossesExit,
                        SourceSubflowExit = exitName
                    });
                }
            }
        }

        if (string.IsNullOrWhiteSpace(step.OnReject))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "APPROVAL_ON_REJECT_REQUIRED",
                $"approval 步骤 '{compiledId}' 必须声明 onReject。",
                compiledId));
        }
        else
        {
            (string? rejectTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnReject, compiledId);
            if (!string.IsNullOrWhiteSpace(rejectTarget))
            {
                compiled.OnReject = rejectTarget;
                compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                {
                    FromStepId = compiledId,
                    ToStepId = rejectTarget,
                    Kind = WorkflowEdgeKind.OnReject,
                    IsLoopEdge = true,
                    IsBoundedLoopEdge = hasBoundedLoopConfig,
                    CrossesSubflowExit = crossesExit,
                    SourceSubflowExit = exitName
                });
            }
        }
    }

    private static void WireVerifyStepEdges(
        WorkflowStepDefinition step,
        CompiledWorkflowStep compiled,
        string compiledId,
        WorkflowVerifyMode? verifyMode,
        bool hasBoundedLoopConfig,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (!verifyMode.HasValue)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "VERIFY_MODE_REQUIRED",
                $"verify 步骤 '{compiledId}' 必须声明 mode（test_queue | command | check | check_preset）。",
                compiledId));
        }

        if (string.IsNullOrWhiteSpace(step.OnPass))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "VERIFY_ON_PASS_REQUIRED",
                $"verify 步骤 '{compiledId}' 必须声明 onPass。",
                compiledId));
        }
        else
        {
            (string? passTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnPass, compiledId);
            if (!string.IsNullOrWhiteSpace(passTarget))
            {
                compiled.OnPass = passTarget;
                compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                {
                    FromStepId = compiledId,
                    ToStepId = passTarget,
                    Kind = WorkflowEdgeKind.OnPass,
                    IsLoopEdge = false,
                    IsBoundedLoopEdge = false,
                    CrossesSubflowExit = crossesExit,
                    SourceSubflowExit = exitName
                });
            }
        }

        if (string.IsNullOrWhiteSpace(step.OnFail))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "VERIFY_ON_FAIL_REQUIRED",
                $"verify 步骤 '{compiledId}' 必须声明 onFail。",
                compiledId));
        }
        else
        {
            (string? failTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnFail, compiledId);
            if (!string.IsNullOrWhiteSpace(failTarget))
            {
                compiled.OnFail = failTarget;
                compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                {
                    FromStepId = compiledId,
                    ToStepId = failTarget,
                    Kind = WorkflowEdgeKind.OnFail,
                    IsLoopEdge = true,
                    IsBoundedLoopEdge = hasBoundedLoopConfig,
                    CrossesSubflowExit = crossesExit,
                    SourceSubflowExit = exitName
                });
            }
        }
    }

    private static void WireDecisionStepEdges(
        WorkflowDefinition def,
        WorkflowStepDefinition step,
        CompiledWorkflowStep compiled,
        string compiledId,
        string? instancePrefix,
        bool hasBoundedLoopConfig,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (step.Branches.Count == 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "DECISION_BRANCHES_REQUIRED",
                $"decision 步骤 '{compiledId}' 至少需要声明一个结构化分支。",
                compiledId));
        }

        HashSet<string> branchNames = new(StringComparer.OrdinalIgnoreCase);
        foreach (WorkflowDecisionBranch branch in step.Branches)
        {
            if (string.IsNullOrWhiteSpace(branch.Name))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DECISION_BRANCH_NAME_REQUIRED",
                    $"decision 步骤 '{compiledId}' 存在空名称的分支。",
                    compiledId));
                continue;
            }

            if (!branchNames.Add(branch.Name))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DECISION_DUPLICATE_BRANCH",
                    $"decision 步骤 '{compiledId}' 存在重复分支名 '{branch.Name}'。",
                    compiledId));
                continue;
            }

            if (string.IsNullOrWhiteSpace(branch.Target))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DECISION_BRANCH_TARGET_REQUIRED",
                    $"decision 步骤 '{compiledId}' 的分支 '{branch.Name}' 必须声明 target。",
                    compiledId));
                continue;
            }

            (string? branchTarget, bool crossesExit, string? exitName) = resolveTarget(branch.Target, compiledId);
            if (!string.IsNullOrWhiteSpace(branchTarget))
            {
                bool countsTowardLoop = branch.EffectiveCountsTowardLoop;
                bool isBoundedLoopEdge = countsTowardLoop && hasBoundedLoopConfig;
                if (branch.StartsNewRound)
                {
                    if (def.Kind == WorkflowKind.Subflow || !string.IsNullOrEmpty(instancePrefix))
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "STARTS_NEW_ROUND_SUBFLOW_FORBIDDEN",
                            $"子流程中的 decision 步骤 '{compiledId}' 分支 '{branch.Name}' 禁止声明 startsNewRound（仅顶层 workflow 有界循环边允许）。",
                            compiledId));
                    }
                    else if (!isBoundedLoopEdge)
                    {
                        diagnostics.Add(new WorkflowDiagnostic(
                            "STARTS_NEW_ROUND_REQUIRES_BOUNDED_LOOP",
                            $"decision 步骤 '{compiledId}' 分支 '{branch.Name}' 声明了 startsNewRound，必须同时为有界循环边（countsTowardLoop=true 且步骤配置合法 maxIterations + onMaxIterations）。",
                            compiledId));
                    }
                }

                compiled.Branches.Add(new WorkflowDecisionBranch
                {
                    Name = branch.Name,
                    Target = branchTarget,
                    Role = branch.Role,
                    CountsTowardLoop = countsTowardLoop,
                    StartsNewRound = branch.StartsNewRound,
                    Description = branch.Description
                });
                compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                {
                    FromStepId = compiledId,
                    ToStepId = branchTarget,
                    Kind = WorkflowEdgeKind.DecisionBranch,
                    BranchName = branch.Name,
                    DecisionRole = branch.Role,
                    IsLoopEdge = countsTowardLoop,
                    IsBoundedLoopEdge = isBoundedLoopEdge,
                    CrossesSubflowExit = crossesExit,
                    SourceSubflowExit = exitName,
                    StartsNewRound = branch.StartsNewRound
                });
            }
        }
    }

    private static void WireDeliverStepEdges(
        WorkflowStepDefinition step,
        CompiledWorkflowStep compiled,
        string compiledId,
        WorkflowDeliverMode? deliverMode,
        bool hasBoundedLoopConfig,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (!deliverMode.HasValue)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "DELIVER_MODE_REQUIRED",
                $"deliver 步骤 '{compiledId}' 必须声明 mode（auto | merge_queue | branch_only | complete）。",
                compiledId));
        }

        if (!string.IsNullOrWhiteSpace(step.Next))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "DELIVER_NEXT_NOT_ALLOWED",
                $"deliver 步骤 '{compiledId}' 是正常终结节点，不允许声明 next。",
                compiledId));
        }

        if (!string.IsNullOrWhiteSpace(step.OnMergeFail))
        {
            if (deliverMode is WorkflowDeliverMode.Complete or WorkflowDeliverMode.BranchOnly)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DELIVER_ON_MERGE_FAIL_INVALID_MODE",
                    $"deliver 步骤 '{compiledId}' 的 mode={deliverMode} 不支持 onMergeFail（仅 auto / merge_queue 支持）。",
                    compiledId));
            }
            else
            {
                (string? mergeFailTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnMergeFail, compiledId);
                if (!string.IsNullOrWhiteSpace(mergeFailTarget))
                {
                    compiled.OnMergeFail = mergeFailTarget;
                    compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                    {
                        FromStepId = compiledId,
                        ToStepId = mergeFailTarget,
                        Kind = WorkflowEdgeKind.OnMergeFail,
                        IsLoopEdge = true,
                        IsBoundedLoopEdge = hasBoundedLoopConfig,
                        CrossesSubflowExit = crossesExit,
                        SourceSubflowExit = exitName
                    });
                }
            }
        }
    }

    private void WireParallelStepEdges(
        WorkflowSourceDocument document,
        WorkflowDefinition def,
        WorkflowStepDefinition step,
        CompiledWorkflowStep compiled,
        string compiledId,
        string? domainId,
        string? instancePrefix,
        IReadOnlyList<string> subflowStack,
        HashSet<string> localStepIds,
        string? validatedDefaultAdapter,
        string? validatedDefaultModel,
        CompiledWorkflowKnowledgeConfig? effectiveDefaultKnowledge,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        Dictionary<string, CompiledWorkflowSkill> compiledSkills,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (!string.IsNullOrWhiteSpace(step.OnPass) || !string.IsNullOrWhiteSpace(step.OnFail)
            || !string.IsNullOrWhiteSpace(step.OnApprove) || !string.IsNullOrWhiteSpace(step.OnReject)
            || !string.IsNullOrWhiteSpace(step.OnMergeFail) || step.Branches.Count > 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCHES_FORBIDDEN",
                $"parallel 步骤 '{compiledId}' 仅允许声明 parallelBranches 与单向 next，不允许声明 decision branches 或审批/验证分支。",
                compiledId));
        }

        if (step.ParallelBranches.Count == 0)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCHES_REQUIRED",
                $"parallel 步骤 '{compiledId}' 必须至少声明 1 个并行分支（parallelBranches）。",
                compiledId));
        }
        else if (step.ParallelBranches.Count > WorkflowLimits.MaxParallelBranches)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCH_LIMIT_EXCEEDED",
                $"parallel 步骤 '{compiledId}' 的并行分支数（{step.ParallelBranches.Count}）超过上限 {WorkflowLimits.MaxParallelBranches}。",
                compiledId));
        }

        HashSet<string> seenBranchIds = new(StringComparer.Ordinal);
        HashSet<string> seenSessionKeys = new(StringComparer.OrdinalIgnoreCase);
        foreach (WorkflowParallelBranchDefinition rawBranch in step.ParallelBranches)
        {
            if (rawBranch is null || !WorkflowLimits.IsValidStepId(rawBranch.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_PARALLEL_BRANCH_ID",
                    $"parallel 步骤 '{compiledId}' 包含无效的分支 ID '{rawBranch?.Id}'。",
                    compiledId));
                continue;
            }

            if (!seenBranchIds.Add(rawBranch.Id))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "DUPLICATE_PARALLEL_BRANCH_ID",
                    $"parallel 步骤 '{compiledId}' 中存在重复的分支 ID '{rawBranch.Id}'。",
                    compiledId));
                continue;
            }

            CompiledWorkflowParallelBranch compiledBranch = CompileParallelBranch(
                document,
                def,
                step,
                rawBranch,
                compiledId,
                domainId,
                instancePrefix,
                subflowStack,
                localStepIds,
                validatedDefaultAdapter,
                validatedDefaultModel,
                effectiveDefaultKnowledge,
                compiledSkills,
                hashParts,
                diagnostics);
            if (!string.IsNullOrWhiteSpace(compiledBranch.SessionKey)
                && !seenSessionKeys.Add(compiledBranch.SessionKey))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PARALLEL_DUPLICATE_SESSION_KEY",
                    $"parallel 步骤 '{compiledId}' 内多个并行分支声明了重复的 sessionKey '{compiledBranch.SessionKey}'。",
                    compiledBranch.CompiledBranchId));
            }
            compiled.ParallelBranches.Add(compiledBranch);
        }

        if (string.IsNullOrWhiteSpace(step.Next))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_NEXT_REQUIRED",
                $"parallel 步骤 '{compiledId}' 不能作为终结节点，必须声明单向 next。",
                compiledId));
        }
        else
        {
            (string? nextTarget, bool crossesExit, string? exitName) = resolveTarget(step.Next, compiledId);
            if (!string.IsNullOrWhiteSpace(nextTarget))
            {
                compiled.Next = nextTarget;
                compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                {
                    FromStepId = compiledId,
                    ToStepId = nextTarget,
                    Kind = WorkflowEdgeKind.Next,
                    IsLoopEdge = false,
                    IsBoundedLoopEdge = false,
                    CrossesSubflowExit = crossesExit,
                    SourceSubflowExit = exitName
                });
            }
        }
    }

    private static void WirePublishStepEdges(
        WorkflowStepDefinition step,
        CompiledWorkflowStep compiled,
        string compiledId,
        WorkflowPublishMode? publishMode,
        string? validatedTargetBranch,
        bool hasBoundedLoopConfig,
        Func<string, string, (string? TargetId, bool CrossesSubflowExit, string? ExitName)> resolveTarget,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (!publishMode.HasValue)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PUBLISH_MODE_REQUIRED",
                $"publish 步骤 '{compiledId}' 必须声明 mode（push_branch | merge_branch）。",
                compiledId));
        }

        if (publishMode == WorkflowPublishMode.MergeBranch && string.IsNullOrWhiteSpace(validatedTargetBranch))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PUBLISH_TARGET_BRANCH_REQUIRED",
                $"publish(mode: merge_branch) 步骤 '{compiledId}' 必须声明 targetBranch（如 dev 或 '{{{{inputs.stageBranch}}}}'）。",
                compiledId));
        }

        if (!string.IsNullOrWhiteSpace(step.Next))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PUBLISH_NEXT_NOT_ALLOWED",
                $"publish 步骤 '{compiledId}' 应通过 onPass / onFail 流转，不允许声明 next。",
                compiledId));
        }

        if (string.IsNullOrWhiteSpace(step.OnPass))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PUBLISH_ON_PASS_REQUIRED",
                $"publish 步骤 '{compiledId}' 必须声明 onPass。",
                compiledId));
        }
        else
        {
            (string? passTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnPass, compiledId);
            if (!string.IsNullOrWhiteSpace(passTarget))
            {
                compiled.OnPass = passTarget;
                compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                {
                    FromStepId = compiledId,
                    ToStepId = passTarget,
                    Kind = WorkflowEdgeKind.OnPass,
                    IsLoopEdge = false,
                    IsBoundedLoopEdge = false,
                    CrossesSubflowExit = crossesExit,
                    SourceSubflowExit = exitName
                });
            }
        }

        if (string.IsNullOrWhiteSpace(step.OnFail))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PUBLISH_ON_FAIL_REQUIRED",
                $"publish 步骤 '{compiledId}' 必须声明 onFail。",
                compiledId));
        }
        else
        {
            (string? failTarget, bool crossesExit, string? exitName) = resolveTarget(step.OnFail, compiledId);
            if (!string.IsNullOrWhiteSpace(failTarget))
            {
                compiled.OnFail = failTarget;
                compiled.OutgoingEdges.Add(new CompiledWorkflowEdge
                {
                    FromStepId = compiledId,
                    ToStepId = failTarget,
                    Kind = WorkflowEdgeKind.OnFail,
                    IsLoopEdge = true,
                    IsBoundedLoopEdge = hasBoundedLoopConfig,
                    CrossesSubflowExit = crossesExit,
                    SourceSubflowExit = exitName
                });
            }
        }
    }

    private CompiledWorkflowParallelBranch CompileParallelBranch(
        WorkflowSourceDocument document,
        WorkflowDefinition def,
        WorkflowStepDefinition parentStep,
        WorkflowParallelBranchDefinition branch,
        string parentCompiledId,
        string? domainId,
        string? instancePrefix,
        IReadOnlyList<string> subflowStack,
        HashSet<string> localStepIds,
        string? validatedDefaultAdapter,
        string? validatedDefaultModel,
        CompiledWorkflowKnowledgeConfig? effectiveDefaultKnowledge,
        Dictionary<string, CompiledWorkflowSkill> compiledSkills,
        SortedDictionary<string, string> hashParts,
        List<WorkflowDiagnostic> diagnostics)
    {
        string compiledBranchId = $"{parentCompiledId}/{branch.Id}";

        if (branch.Workspace.HasValue && branch.Workspace.Value != WorkflowWorkspaceMode.ReadOnly)
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCH_READ_ONLY_REQUIRED",
                $"parallel 分支 '{compiledBranchId}' 强制要求只读工作区（workspace: read_only），不允许 '{branch.Workspace.Value}'。",
                compiledBranchId));
        }

        WorkflowSessionMode effectiveBranchSession = branch.Session ?? WorkflowSessionMode.Fresh;
        string? compiledBranchSessionKey = CompileSessionKey(
            branch.SessionKey,
            def,
            instancePrefix ?? document.BareId,
            compiledBranchId,
            diagnostics);

        if (effectiveBranchSession != WorkflowSessionMode.Fresh && string.IsNullOrWhiteSpace(compiledBranchSessionKey))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "PARALLEL_BRANCH_FRESH_SESSION_REQUIRED",
                $"parallel 分支 '{compiledBranchId}' 使用 session: reuse 时必须声明唯一的 sessionKey（否则强制要求 session: fresh）。",
                compiledBranchId));
        }

        int? compiledBranchMaxTurns = branch.MaxSlotReuseTurns ?? parentStep.MaxSlotReuseTurns ?? def.Defaults?.MaxSlotReuseTurns;
        if (branch.MaxSlotReuseTurns.HasValue
            && (branch.MaxSlotReuseTurns.Value < WorkflowLimits.MinMaxSlotReuseTurns || branch.MaxSlotReuseTurns.Value > WorkflowLimits.MaxMaxSlotReuseTurns))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_MAX_SLOT_REUSE_TURNS",
                $"parallel 分支 '{compiledBranchId}' 的 maxSlotReuseTurns 必须在 {WorkflowLimits.MinMaxSlotReuseTurns}..{WorkflowLimits.MaxMaxSlotReuseTurns} 之间。",
                compiledBranchId));
        }

        string? rawPrompt = ResolveStepPromptContent(
            document,
            branch.Prompt,
            branch.PromptFile,
            compiledBranchId,
            "parallel 分支",
            hashParts,
            diagnostics);

        string? validatedWhen = null;
        if (branch.When is not null)
        {
            if (string.IsNullOrWhiteSpace(branch.When))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_WHEN_EXPRESSION",
                    $"parallel 分支 '{compiledBranchId}' 的 when 条件表达式不能为空白。",
                    compiledBranchId));
            }
            else
            {
                bool isReviewBranch = branch.EvidenceKind == WorkflowEvidenceKind.Review
                    || branch.GovernanceBridge is WorkflowGovernanceBridge.RecordReview or WorkflowGovernanceBridge.RecordParentAudit;
                validatedWhen = ValidateWhenTemplate(
                    branch.When.Trim(),
                    def,
                    compiledBranchId,
                    diagnostics,
                    allowRunRound: !isReviewBranch);
            }
        }

        string? rewrittenPrompt = rawPrompt is not null
            ? ValidateAndRewriteTemplate(rawPrompt, def, instancePrefix, localStepIds, compiledBranchId, diagnostics)
            : null;
        CheckNoParallelSiblingTemplateRef(rewrittenPrompt, parentCompiledId, compiledBranchId, diagnostics);

        List<WorkflowArtifactSpec> rewrittenOutputs = branch.Outputs.Select(o =>
        {
            string rewrittenPath = ValidateAndRewriteTemplate(o.Path, def, instancePrefix, localStepIds, compiledBranchId, diagnostics);
            CheckNoParallelSiblingTemplateRef(rewrittenPath, parentCompiledId, compiledBranchId, diagnostics);
            return new WorkflowArtifactSpec
            {
                Path = rewrittenPath,
                Required = o.Required,
                Role = o.Role,
                Description = o.Description
            };
        }).ToList();

        string? rewrittenGovBridgeEnabled = branch.GovernanceBridgeEnabled is not null
            ? ValidateAndRewriteTemplate(branch.GovernanceBridgeEnabled, def, instancePrefix, localStepIds, compiledBranchId, diagnostics)
            : null;
        CheckNoParallelSiblingTemplateRef(rewrittenGovBridgeEnabled, parentCompiledId, compiledBranchId, diagnostics);

        CompiledWorkflowExitConditions? compiledExitConditions = null;
        if (branch.ExitConditions is not null)
        {
            WorkflowCheckMatchMode exitMatch = ParseCheckMatchMode(branch.ExitConditions.Match, compiledBranchId, "exitConditions.match", diagnostics);
            int maxRejections = branch.ExitConditions.MaxRejections ?? WorkflowLimits.DefaultMaxExitConditionRejections;
            if (maxRejections < WorkflowLimits.MinMaxExitConditionRejections || maxRejections > WorkflowLimits.MaxMaxExitConditionRejections)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "INVALID_MAX_REJECTIONS",
                    $"parallel 分支 '{compiledBranchId}' 的 exitConditions.maxRejections 必须在 {WorkflowLimits.MinMaxExitConditionRejections}..{WorkflowLimits.MaxMaxExitConditionRejections} 之间。",
                    compiledBranchId));
            }

            List<CompiledWorkflowCheckItem> exitChecks = CompileCheckItems(
                branch.ExitConditions.Checks ?? [],
                def,
                instancePrefix,
                localStepIds,
                compiledBranchId,
                "exitConditions.checks",
                diagnostics);
            foreach (CompiledWorkflowCheckItem chk in exitChecks)
            {
                CheckNoParallelSiblingTemplateRef(chk.ArtifactPath, parentCompiledId, compiledBranchId, diagnostics);
                CheckNoParallelSiblingTemplateRef(chk.Expression, parentCompiledId, compiledBranchId, diagnostics);
                CheckNoParallelSiblingTemplateRef(chk.VerifyPreset, parentCompiledId, compiledBranchId, diagnostics);
            }

            if (exitChecks.Count == 0)
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "EXIT_CONDITIONS_EMPTY_CHECKS",
                    $"parallel 分支 '{compiledBranchId}' 声明了 exitConditions，必须至少包含一条 check 规则。",
                    compiledBranchId));
            }

            compiledExitConditions = new CompiledWorkflowExitConditions
            {
                Match = exitMatch,
                MaxRejections = maxRejections,
                Checks = exitChecks
            };
        }

        string? validatedAdapter = branch.Adapter is not null
            ? ValidateRoutingTemplate(branch.Adapter, def, "adapter", compiledBranchId, diagnostics)
            : (parentStep.Adapter is not null
                ? ValidateRoutingTemplate(parentStep.Adapter, def, "adapter", compiledBranchId, diagnostics)
                : validatedDefaultAdapter);
        string? validatedModel = branch.Model is not null
            ? ValidateRoutingTemplate(branch.Model, def, "model", compiledBranchId, diagnostics)
            : (parentStep.Model is not null
                ? ValidateRoutingTemplate(parentStep.Model, def, "model", compiledBranchId, diagnostics)
                : validatedDefaultModel);

        CompiledSkillsPartition compiledBranchSkills = CompileSkillsCore(
            def,
            branch.Skills,
            compiledBranchId,
            compiledSkills,
            hashParts,
            diagnostics);

        CompiledWorkflowKnowledgeConfig? compiledKnowledge = CompileKnowledgeCore(
            def,
            branch.Knowledge,
            effectiveDefaultKnowledge,
            instancePrefix,
            localStepIds,
            compiledBranchId,
            diagnostics);
        if (compiledKnowledge is not null)
        {
            CheckNoParallelSiblingTemplateRef(compiledKnowledge.Query, parentCompiledId, compiledBranchId, diagnostics);
            CheckNoParallelSiblingTemplateRef(compiledKnowledge.Category, parentCompiledId, compiledBranchId, diagnostics);
        }

        int diffMaxBytes = branch.DiffMaxBytes ?? parentStep.DiffMaxBytes ?? WorkflowLimits.DefaultDiffMaxBytes;
        if (branch.DiffMaxBytes.HasValue
            && (branch.DiffMaxBytes.Value < WorkflowLimits.MinDiffMaxBytes || branch.DiffMaxBytes.Value > WorkflowLimits.MaxDiffMaxBytes))
        {
            diagnostics.Add(new WorkflowDiagnostic(
                "INVALID_DIFF_MAX_BYTES",
                $"parallel 分支 '{compiledBranchId}' 的 diffMaxBytes 必须在 {WorkflowLimits.MinDiffMaxBytes}..{WorkflowLimits.MaxDiffMaxBytes} 之间。",
                compiledBranchId));
        }

        (WorkflowDiffMode branchIncludeDiff, string? branchIncludeDiffTemplate) =
            !string.IsNullOrWhiteSpace(branch.IncludeDiff)
                ? CompileIncludeDiff(branch.IncludeDiff, def, compiledBranchId, diagnostics)
                : CompileIncludeDiff(parentStep.IncludeDiff, def, compiledBranchId, diagnostics);

        return new CompiledWorkflowParallelBranch
        {
            BranchId = branch.Id,
            CompiledBranchId = compiledBranchId,
            ParentStepId = parentCompiledId,
            Title = branch.Title,
            Description = branch.Description,
            When = validatedWhen,
            SourceWorkflowId = document.CanonicalRef,
            SubflowInstanceId = instancePrefix,
            SubflowDomainId = domainId,
            SubflowStack = [.. subflowStack],
            Workspace = WorkflowWorkspaceMode.ReadOnly,
            Session = effectiveBranchSession,
            SessionKey = compiledBranchSessionKey,
            MaxSlotReuseTurns = compiledBranchMaxTurns,
            SessionLocalFallback = branch.SessionLocalFallback ?? def.Defaults?.SessionLocalFallback ?? WorkflowSessionLocalFallback.Subagent,
            Adapter = validatedAdapter,
            Model = validatedModel,
            Prompt = rewrittenPrompt,
            SkillRefs = compiledBranchSkills.StaticSkillRefs,
            DefaultSkillRefs = compiledBranchSkills.StaticDefaultSkillRefs,
            DynamicSkillRefTemplates = compiledBranchSkills.DynamicSkillRefTemplates,
            DefaultDynamicSkillRefTemplates = compiledBranchSkills.DefaultDynamicSkillRefTemplates,
            Knowledge = compiledKnowledge,
            EvidenceKind = branch.EvidenceKind ?? WorkflowEvidenceKind.None,
            GovernanceBridge = branch.GovernanceBridge ?? WorkflowGovernanceBridge.None,
            GovernanceBridgeEnabled = rewrittenGovBridgeEnabled,
            Outputs = rewrittenOutputs,
            ExitConditions = compiledExitConditions,
            IncludeDiff = branchIncludeDiff,
            IncludeDiffTemplate = branchIncludeDiffTemplate,
            DiffMaxBytes = Math.Clamp(diffMaxBytes, WorkflowLimits.MinDiffMaxBytes, WorkflowLimits.MaxDiffMaxBytes)
        };
    }

    private static void CheckNoParallelSiblingTemplateRef(
        string? template,
        string parentCompiledId,
        string branchCompiledId,
        List<WorkflowDiagnostic> diagnostics)
    {
        if (string.IsNullOrEmpty(template))
        {
            return;
        }

        string siblingPrefix = parentCompiledId + "/";
        foreach (WorkflowTemplateToken token in WorkflowTemplateRenderer.ExtractTokens(template))
        {
            if (!token.IsClosed || !token.Expression.StartsWith("steps.", StringComparison.Ordinal))
            {
                continue;
            }

            string remainder = token.Expression["steps.".Length..];
            int dotIndex = remainder.IndexOf('.');
            if (dotIndex <= 0)
            {
                continue;
            }

            string refStepId = remainder[..dotIndex];
            if (string.Equals(refStepId, parentCompiledId, StringComparison.Ordinal)
                || refStepId.StartsWith(siblingPrefix, StringComparison.Ordinal))
            {
                diagnostics.Add(new WorkflowDiagnostic(
                    "PARALLEL_SIBLING_REF_FORBIDDEN",
                    $"parallel 分支 '{branchCompiledId}' 严禁引用同一 parallel 步骤或兄弟分支的输出 '{{{{{token.Expression}}}}}'。",
                    branchCompiledId));
            }
        }
    }
}
