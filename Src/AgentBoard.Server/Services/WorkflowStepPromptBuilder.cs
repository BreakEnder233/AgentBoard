using System.Text;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Server.Services;

/// <summary>
/// 工作流步骤 Prompt 组装、ContextPrefix 注入、检查点管理、Diff 摘要与知识库检索/归档协作者。
/// </summary>
public sealed class WorkflowStepPromptBuilder
{
    private readonly TaskBoardService _boardService;
    private readonly IWorkflowRunRepository _workflowRepository;
    private readonly IVcsWorkspaceProvider _vcsProvider;
    private readonly AdapterPromptProfileResolver _promptProfileResolver;
    private readonly Func<TaskItem, string?, string?, (string AdapterName, string Model, string? ModelOverride)> _resolveStepAdapterAndModel;
    private readonly RepoKnowledgeService? _knowledgeService;
    private readonly ILogger _logger;

    public WorkflowStepPromptBuilder(
        TaskBoardService boardService,
        IWorkflowRunRepository workflowRepository,
        IVcsWorkspaceProvider vcsProvider,
        AdapterPromptProfileResolver promptProfileResolver,
        Func<TaskItem, string?, string?, (string AdapterName, string Model, string? ModelOverride)> resolveStepAdapterAndModel,
        ILogger logger,
        RepoKnowledgeService? knowledgeService = null)
    {
        _boardService = boardService ?? throw new ArgumentNullException(nameof(boardService));
        _workflowRepository = workflowRepository ?? throw new ArgumentNullException(nameof(workflowRepository));
        _vcsProvider = vcsProvider ?? throw new ArgumentNullException(nameof(vcsProvider));
        _promptProfileResolver = promptProfileResolver ?? throw new ArgumentNullException(nameof(promptProfileResolver));
        _resolveStepAdapterAndModel = resolveStepAdapterAndModel ?? throw new ArgumentNullException(nameof(resolveStepAdapterAndModel));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        _knowledgeService = knowledgeService;
    }

    public ComposedWorkflowStepPrompt? TryComposeCurrentStep(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        TaskItem? task)
    {
        if (run.IsTerminal || string.IsNullOrWhiteSpace(run.CurrentStepId))
        {
            return null;
        }

        CompiledWorkflowStep? step = graph.FindStep(run.CurrentStepId);
        return step is null ? null : ComposeStepPrompt(run, graph, step, task);
    }

    public ComposedWorkflowStepPrompt ComposeStepPrompt(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        TaskItem? task,
        bool? hadWorktreeBeforeOverride = null,
        string? worktreePathOverride = null,
        string? branchNameOverride = null,
        HarnessPromptProfile? promptProfileOverride = null,
        string? contextPrefixMarkdownOverride = null,
        string? diffMarkdownOverride = null,
        string? stepTokenOverride = null,
        IReadOnlyList<TaskSteeringNote>? steeringNotesOverride = null)
    {
        HarnessPromptProfile effectiveProfile = promptProfileOverride
            ?? ResolvePromptProfileForStep(run, graph, step, task);
        WorkflowPromptComposeOptions baseOptions = BuildComposeOptions(
            task,
            hadWorktreeBeforeOverride,
            worktreePathOverride,
            branchNameOverride,
            effectiveProfile);

        (IReadOnlyList<WorkflowInjectedKnowledgeItem>? pinnedKnowledge, IReadOnlyList<WorkflowInjectedKnowledgeItem>? searchKnowledge) =
            ResolveStepKnowledgePartitioned(run, graph, step, task, baseOptions);

        string? contextPrefixMarkdown = contextPrefixMarkdownOverride
            ?? LoadContextPrefixMarkdown(run, graph, step, worktreePathOverride ?? task?.WorktreePath);

        string? effectiveStepToken = !string.IsNullOrWhiteSpace(stepTokenOverride)
            ? stepTokenOverride.Trim()
            : run.CurrentStepToken;
        string? stepAdvanceLine = !string.IsNullOrWhiteSpace(effectiveStepToken)
            && step.Kind is WorkflowStepKind.Agent or WorkflowStepKind.Decision
            ? BuildStepAdvanceInstruction(run, step, effectiveProfile, effectiveStepToken)
            : null;

        WorkflowPromptComposeOptions finalOptions = new()
        {
            AuditSubagentGuidance = baseOptions.AuditSubagentGuidance,
            SubagentGuidance = baseOptions.SubagentGuidance,
            NoNestedSubagentReviewGuard = baseOptions.NoNestedSubagentReviewGuard,
            TaskId = baseOptions.TaskId,
            TaskTitle = baseOptions.TaskTitle,
            TaskDescription = baseOptions.TaskDescription,
            TaskBranch = baseOptions.TaskBranch,
            TaskWorktreePath = baseOptions.TaskWorktreePath,
            HadWorktreeBeforeStep = baseOptions.HadWorktreeBeforeStep,
            IsInPlaceWorkspace = baseOptions.IsInPlaceWorkspace,
            PinnedKnowledge = pinnedKnowledge,
            InjectedKnowledge = searchKnowledge,
            KnowledgeMaxBytes = step.Knowledge?.MaxBytes,
            ContextPrefixMarkdown = contextPrefixMarkdown,
            DiffMarkdown = diffMarkdownOverride,
            StepTokenOverride = stepTokenOverride,
            StepAdvanceLine = stepAdvanceLine,
            SteeringNotes = steeringNotesOverride
        };

        return WorkflowPromptComposer.Compose(
            run,
            graph,
            step,
            finalOptions);
    }

    public string? LoadContextPrefixMarkdown(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        string? workspaceRoot)
    {
        if (graph.ContextPrefix is not { Files.Count: > 0 })
        {
            return null;
        }

        try
        {
            WorkflowTemplateContext inputsCtx = WorkflowPromptComposer.BuildInputsOnlyContextForStep(
                graph,
                step,
                WorkflowPromptComposer.ResolveRootInputs(run, graph));
            WorkflowLoadedContextPrefix loaded = WorkflowContextPrefixLoader.Load(
                graph.ContextPrefix,
                workspaceRoot ?? _boardService.Config.RepositoryRoot,
                run.StorageDirPath,
                inputsCtx);
            return string.IsNullOrWhiteSpace(loaded.Markdown) ? null : loaded.Markdown;
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "加载工作流 contextPrefix 失败（已安全降级跳过）");
            return null;
        }
    }

    public HarnessPromptProfile ResolvePromptProfileForStep(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        TaskItem? task)
    {
        string? adapterName;
        if (task is not null)
        {
            (string? renderedAdapter, string? renderedModel) = WorkflowPromptComposer.RenderStepRouting(run, graph, step);
            adapterName = _resolveStepAdapterAndModel(task, renderedAdapter, renderedModel).AdapterName;
        }
        else
        {
            (string? renderedAdapter, _) = WorkflowPromptComposer.RenderStepRouting(run, graph, step);
            adapterName = !string.IsNullOrWhiteSpace(renderedAdapter) ? renderedAdapter : run.AdapterName;
        }

        return _promptProfileResolver.ResolveForAdapter(adapterName);
    }

    public WorkflowPromptComposeOptions BuildComposeOptions(
        TaskItem? task,
        bool? hadWorktreeBeforeOverride = null,
        string? worktreePathOverride = null,
        string? branchNameOverride = null,
        HarnessPromptProfile? promptProfile = null)
    {
        HarnessPromptProfile effectiveProfile = promptProfile
            ?? (task is not null
                ? _promptProfileResolver.ResolveForAdapter(TaskBoardService.ResolveCurrentSessionAdapter(task))
                : HarnessPromptProfile.Generic);

        return new WorkflowPromptComposeOptions
        {
            AuditSubagentGuidance = !string.IsNullOrWhiteSpace(effectiveProfile.AuditSubagentGuidance)
                ? effectiveProfile.AuditSubagentGuidance
                : WorkflowPromptComposeOptions.DefaultAuditSubagentGuidance,
            SubagentGuidance = effectiveProfile.SubagentGuidance ?? string.Empty,
            NoNestedSubagentReviewGuard = effectiveProfile.NoNestedSubagentReviewGuard ?? string.Empty,
            TaskId = task?.Id,
            TaskTitle = task?.Title,
            TaskDescription = task?.Description,
            TaskBranch = branchNameOverride ?? task?.BranchName,
            TaskWorktreePath = worktreePathOverride ?? task?.WorktreePath,
            HadWorktreeBeforeStep = hadWorktreeBeforeOverride,
            IsInPlaceWorkspace = _vcsProvider.Capabilities.UsesInPlaceWorkspace
        };
    }

    public string BuildStepAdvanceInstruction(
        WorkflowRunRecord run,
        CompiledWorkflowStep step,
        HarnessPromptProfile? promptProfile = null,
        string? stepTokenOverride = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        string repoFlag = profile.SupportsPerSessionContextBinding || string.IsNullOrWhiteSpace(_boardService.Config.RepositoryId)
            ? string.Empty
            : $" --repo {_boardService.Config.RepositoryId}";
        string effectiveToken = !string.IsNullOrWhiteSpace(stepTokenOverride)
            ? stepTokenOverride.Trim()
            : (run.CurrentStepToken ?? string.Empty);

        return step.Kind == WorkflowStepKind.Decision
            ? $"- **完成回传**（StepToken=`{effectiveToken}`）：`agentboard wf advance {run.RunId} --token \"{effectiveToken}\" --branch \"<所选分支>\" -m \"决策摘要\"{repoFlag}`"
            : $"- **完成回传**（StepToken=`{effectiveToken}`）：`agentboard wf advance {run.RunId} --token \"{effectiveToken}\" -m \"产出摘要\"{repoFlag}`（可选 `--artifact-path` / `--verdict`）";
    }

    public async Task EnsureBeforeCheckpointAsync(
        TaskItem task,
        WorkflowRunRecord run,
        WorkflowStepExecutionRecord exec,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken)
    {
        // 幂等防护 1：当前执行记录已记录 BeforeCheckpointId（如 Requeue / 休眠恢复重入），严禁覆写！
        if (!string.IsNullOrWhiteSpace(exec.BeforeCheckpointId))
        {
            return;
        }

        // 幂等防护 2：同轮次同步骤重试（ResumeFailedStep 产生新 exec），若前次同轮同步骤已有 BeforeCheckpointId 则沿用，严禁以半成品覆盖！
        IReadOnlyList<WorkflowStepExecutionRecord> runExecs = _workflowRepository.GetStepExecutions(run.RunId);
        string? priorSameRoundBeforeId = runExecs
            .Where(e => string.Equals(e.StepId, exec.StepId, StringComparison.Ordinal)
                && e.RoundIndex == exec.RoundIndex
                && !string.IsNullOrWhiteSpace(e.BeforeCheckpointId))
            .OrderBy(e => e.Sequence)
            .Select(e => e.BeforeCheckpointId)
            .FirstOrDefault();

        if (!string.IsNullOrWhiteSpace(priorSameRoundBeforeId))
        {
            exec.BeforeCheckpointId = priorSameRoundBeforeId;
            run.RoundStartCheckpointId ??= priorSameRoundBeforeId;
            run.LastCheckpointId ??= priorSameRoundBeforeId;
            _boardService.ExecuteWorkflowTaskTransaction(_ =>
            {
                WorkflowStepExecutionRecord? latestExec = _workflowRepository.GetStepExecution(exec.ExecutionId);
                if (latestExec is not null && string.IsNullOrWhiteSpace(latestExec.BeforeCheckpointId))
                {
                    latestExec.BeforeCheckpointId = priorSameRoundBeforeId;
                    _workflowRepository.UpdateStepExecution(latestExec);
                }

                WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
                if (latestRun is not null && string.IsNullOrWhiteSpace(latestRun.RoundStartCheckpointId))
                {
                    latestRun.RoundStartCheckpointId = priorSameRoundBeforeId;
                    latestRun.LastCheckpointId ??= priorSameRoundBeforeId;
                    _workflowRepository.UpdateRun(latestRun);
                }
            });
            return;
        }

        if (!await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            return;
        }

        string label = ResolveCheckpointLabel(run, graph, step, task, "before");
        VcsCheckpointInfo cp;
        try
        {
            cp = await _vcsProvider.SaveCheckpointAsync(task, label, cancellationToken).ConfigureAwait(false);
        }
        catch (NotSupportedException ex)
        {
            _logger.LogDebug(ex, "工作流步骤 '{StepId}' 跳过 checkpoint: before（当前 VCS 未实现检查点）", step.Id);
            return;
        }

        if (string.IsNullOrWhiteSpace(cp.CheckpointId))
        {
            return;
        }

        exec.BeforeCheckpointId = cp.CheckpointId;
        run.RoundStartCheckpointId ??= cp.CheckpointId;
        run.LastCheckpointId = cp.CheckpointId;

        _boardService.ExecuteWorkflowTaskTransaction(_ =>
        {
            WorkflowStepExecutionRecord? latestExec = _workflowRepository.GetStepExecution(exec.ExecutionId);
            if (latestExec is not null && string.IsNullOrWhiteSpace(latestExec.BeforeCheckpointId))
            {
                latestExec.BeforeCheckpointId = cp.CheckpointId;
                _workflowRepository.UpdateStepExecution(latestExec);
            }

            WorkflowRunRecord? latestRun = _workflowRepository.GetRun(run.RunId);
            if (latestRun is not null)
            {
                latestRun.RoundStartCheckpointId ??= cp.CheckpointId;
                latestRun.LastCheckpointId = cp.CheckpointId;
                _workflowRepository.UpdateRun(latestRun);
            }
        });
    }

    public async Task<string?> TrySaveAfterCheckpointAsync(
        TaskItem task,
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        CancellationToken cancellationToken)
    {
        if (!await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            return null;
        }

        string label = ResolveCheckpointLabel(run, graph, step, task, "after");
        try
        {
            VcsCheckpointInfo cp = await _vcsProvider.SaveCheckpointAsync(task, label, cancellationToken).ConfigureAwait(false);
            return string.IsNullOrWhiteSpace(cp.CheckpointId) ? null : cp.CheckpointId.Trim();
        }
        catch (NotSupportedException ex)
        {
            _logger.LogDebug(ex, "工作流步骤 '{StepId}' 跳过 checkpoint: after（当前 VCS 未实现检查点）", step.Id);
            return null;
        }
    }

    public string ResolveCheckpointLabel(
        WorkflowRunRecord run,
        CompiledWorkflowGraph graph,
        CompiledWorkflowStep step,
        TaskItem task,
        string phase)
    {
        if (!string.IsNullOrWhiteSpace(step.CheckpointLabel))
        {
            WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildTemplateContext(run, graph, step, BuildComposeOptions(task));
            string rendered = WorkflowTemplateRenderer.Render(step.CheckpointLabel, ctx).Trim();
            if (!string.IsNullOrEmpty(rendered))
            {
                return rendered;
            }
        }

        return $"wf:{step.LocalStepId}:r{Math.Max(1, run.CurrentRound)}:{phase}";
    }

    public static string SanitizeDiffScopeFileSegment(string? scopeKey)
    {
        if (string.IsNullOrWhiteSpace(scopeKey))
        {
            return "root";
        }

        StringBuilder sb = new(scopeKey.Length);
        foreach (char ch in scopeKey.Trim())
        {
            if (char.IsLetterOrDigit(ch) || ch is '-' or '_')
            {
                sb.Append(ch);
            }
            else
            {
                sb.Append('_');
            }
        }

        string cleaned = sb.ToString().Trim('_');
        if (string.IsNullOrEmpty(cleaned))
        {
            return "root";
        }

        return cleaned.Length <= 48 ? cleaned : cleaned[..48];
    }

    public Task<string?> TryBuildStepDiffMarkdownAsync(
        TaskItem task,
        WorkflowRunRecord run,
        WorkflowDiffMode diffMode,
        int diffMaxBytes,
        bool persistToPatchFile,
        CancellationToken cancellationToken) =>
        TryBuildStepDiffMarkdownAsync(
            task,
            run,
            diffMode,
            diffMaxBytes,
            persistToPatchFile,
            reviewScopeKey: null,
            stepAttempt: null,
            cancellationToken: cancellationToken);

    public async Task<string?> TryBuildStepDiffMarkdownAsync(
        TaskItem task,
        WorkflowRunRecord run,
        WorkflowDiffMode diffMode,
        int diffMaxBytes,
        bool persistToPatchFile,
        string? reviewScopeKey,
        int? stepAttempt,
        CancellationToken cancellationToken)
    {
        if (diffMode == WorkflowDiffMode.None)
        {
            return null;
        }

        if (!await _vcsProvider.HasActiveWorkspaceAsync(task, cancellationToken).ConfigureAwait(false))
        {
            return null;
        }

        int clampedMaxBytes = Math.Clamp(diffMaxBytes, WorkflowLimits.MinDiffMaxBytes, WorkflowLimits.MaxDiffMaxBytes);
        int fetchMaxBytes = persistToPatchFile
            ? Math.Max(clampedMaxBytes, BoardCoreConsts.DEFAULT_STEP_DIFF_PATCH_MAX_BYTES)
            : clampedMaxBytes;
        string effectiveScopeKey = string.IsNullOrWhiteSpace(reviewScopeKey) ? "__root__" : reviewScopeKey.Trim();
        string? roundAnchorId = !string.IsNullOrWhiteSpace(run.RoundStartCheckpointId)
            ? run.RoundStartCheckpointId.Trim()
            : (!string.IsNullOrWhiteSpace(run.LastCheckpointId) ? run.LastCheckpointId.Trim() : null);

        List<(string? FromCheckpointId, string Level, string? FallbackNote)> candidates = [];
        if (diffMode == WorkflowDiffMode.SinceLastReview)
        {
            string? prevReviewCpId = run.ReviewCheckpoints.TryGetValue(effectiveScopeKey, out string? savedCp)
                && !string.IsNullOrWhiteSpace(savedCp)
                ? savedCp.Trim()
                : null;

            if (!string.IsNullOrWhiteSpace(prevReviewCpId))
            {
                candidates.Add((prevReviewCpId, "since_last_review", null));
                if (!string.IsNullOrWhiteSpace(roundAnchorId)
                    && !string.Equals(roundAnchorId, prevReviewCpId, StringComparison.Ordinal))
                {
                    candidates.Add((roundAnchorId, "round",
                        $"上轮评审检查点 `{prevReviewCpId}` 不可用或已淘汰，已安全降级为本轮全量 Diff（round）"));
                }
                candidates.Add((null, "cumulative",
                    $"上轮评审检查点 `{prevReviewCpId}` 及本轮检查点均不可用，已安全降级为累计基线 Diff（cumulative）"));
            }
            else
            {
                if (!string.IsNullOrWhiteSpace(roundAnchorId))
                {
                    candidates.Add((roundAnchorId, "round",
                        "本轮首次评审尚无上轮评审检查点，已自动降级为本轮全量 Diff（round）"));
                }
                candidates.Add((null, "cumulative",
                    "尚无上轮评审及本轮检查点，已自动降级为累计基线 Diff（cumulative）"));
            }
        }
        else if (diffMode == WorkflowDiffMode.Round)
        {
            if (!string.IsNullOrWhiteSpace(roundAnchorId))
            {
                candidates.Add((roundAnchorId, "round", null));
                candidates.Add((null, "cumulative",
                    $"本轮起始检查点 `{roundAnchorId}` 不可用，已安全降级为累计基线 Diff（cumulative）"));
            }
            else
            {
                candidates.Add((null, "cumulative", null));
            }
        }
        else
        {
            candidates.Add((null, "cumulative", null));
        }

        VcsCheckpointDiffResult? diff = null;
        string effectiveLevel = candidates[0].Level;
        string? effectiveFallbackNote = null;

        foreach ((string? fromCheckpointId, string level, string? fallbackNote) in candidates)
        {
            try
            {
                diff = await _vcsProvider
                    .DiffCheckpointAsync(task, fromCheckpointId, fetchMaxBytes, cancellationToken)
                    .ConfigureAwait(false);
                effectiveLevel = level;
                effectiveFallbackNote = fallbackNote;
                break;
            }
            catch (NotSupportedException ex)
            {
                _logger.LogDebug(ex, "跳过 includeDiff={Mode}（当前 VCS 未实现检查点 Diff）", diffMode);
                return null;
            }
            catch (Exception ex) when (ex is KeyNotFoundException or InvalidOperationException)
            {
                _logger.LogWarning(
                    ex,
                    "工作流检查点 Diff（requested={Mode}, level={Level}, from={From}）不可用，尝试下一级降级链",
                    diffMode,
                    level,
                    fromCheckpointId ?? "baseline");
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                _logger.LogWarning(
                    ex,
                    "采集工作流检查点 Diff（mode={Mode}, from={From}）失败，已安全降级跳过",
                    diffMode,
                    fromCheckpointId ?? "baseline");
                return null;
            }
        }

        if (diff is null)
        {
            return null;
        }

        int unifiedDiffBytes = string.IsNullOrEmpty(diff.UnifiedDiff)
            ? 0
            : Encoding.UTF8.GetByteCount(diff.UnifiedDiff);
        bool exceedsInlineLimit = unifiedDiffBytes > BoardCoreConsts.DEFAULT_STEP_DIFF_INLINE_MAX_BYTES;

        string? savedPatchRelPath = null;
        if ((persistToPatchFile || exceedsInlineLimit)
            && !string.IsNullOrWhiteSpace(run.StorageDirPath)
            && !string.IsNullOrWhiteSpace(diff.UnifiedDiff))
        {
            string relPath = !string.IsNullOrWhiteSpace(reviewScopeKey)
                ? $"rounds/r{Math.Max(1, run.CurrentRound)}/review-{SanitizeDiffScopeFileSegment(reviewScopeKey)}-a{Math.Max(1, stepAttempt ?? 1)}.patch"
                : $"rounds/r{Math.Max(1, run.CurrentRound)}/diff.patch";
            if (WorkflowLibraryStore.TryResolveSandboxedPath(run.StorageDirPath, relPath, out string? fullPatchPath, out _)
                && fullPatchPath is not null
                && WorkflowLibraryStore.EnsureNoSymlinkEscape(run.StorageDirPath, fullPatchPath, out _))
            {
                try
                {
                    string? parentDir = Path.GetDirectoryName(fullPatchPath);
                    if (!string.IsNullOrEmpty(parentDir))
                    {
                        Directory.CreateDirectory(parentDir);
                    }
                    await File.WriteAllTextAsync(fullPatchPath, diff.UnifiedDiff, new UTF8Encoding(false), cancellationToken)
                        .ConfigureAwait(false);
                    savedPatchRelPath = relPath;
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    _logger.LogDebug(ex, "写入轮次补丁文件 {PatchPath} 失败（已忽略）", relPath);
                }
            }
        }

        string displayMode = diffMode == WorkflowDiffMode.SinceLastReview
            ? (string.Equals(effectiveLevel, "since_last_review", StringComparison.Ordinal)
                ? "since_last_review"
                : $"since_last_review->{effectiveLevel}")
            : diff.Mode;

        StringBuilder sb = new();
        sb.Append("- Diff 模式：`").Append(displayMode).Append("` | 起点：`")
            .Append(string.IsNullOrWhiteSpace(diff.FromCheckpointId) ? $"baseline({diff.BaselineId})" : diff.FromCheckpointId)
            .Append("` | 变更文件：`").Append(diff.Files.Count)
            .Append("` | 行级统计：`+").Append(diff.TotalAddedLines).Append(" / -").Append(diff.TotalRemovedLines).AppendLine("`");
        if (!string.IsNullOrWhiteSpace(effectiveFallbackNote))
        {
            sb.Append("- 降级说明：").AppendLine(effectiveFallbackNote);
        }

        if (!string.IsNullOrWhiteSpace(savedPatchRelPath))
        {
            sb.Append("- 补丁落盘（位于 storageDir，未改动工作树）：`").Append(savedPatchRelPath).AppendLine("`");
        }

        int effectiveLimitBytes = diff.MaxBytes > 0 ? diff.MaxBytes : fetchMaxBytes;
        if (diff.Truncated)
        {
            sb.Append("- 截断警告：⚠️ 检查点补丁已超过采集上限 `").Append(effectiveLimitBytes)
                .AppendLine("` 字节并发生截断（`Truncated=true`），补丁内容未涵盖末尾剩余变更；请结合上方文件清单使用只读命令按文件核查剩余变更。");
        }

        if (diff.Files.Count > 0)
        {
            sb.AppendLine();
            foreach (VcsCheckpointFileLineChange file in diff.Files.Take(40))
            {
                string ranges = file.ChangedLineRanges.Count > 0
                    ? $" ({string.Join(", ", file.ChangedLineRanges.Take(6))})"
                    : string.Empty;
                sb.Append("- `").Append(file.RelativePath).Append("` [").Append(file.ChangeKind)
                    .Append($"] +{file.AddedLines}/-{file.RemovedLines}").AppendLine(ranges);
            }
            if (diff.Files.Count > 40)
            {
                sb.AppendLine($"- *(其余 {diff.Files.Count - 40} 个变更文件已省略，详见补丁文件)*");
            }
        }

        if (!string.IsNullOrWhiteSpace(diff.UnifiedDiff))
        {
            if (exceedsInlineLimit)
            {
                sb.AppendLine();
                string patchHint = !string.IsNullOrWhiteSpace(savedPatchRelPath)
                    ? $"已跳过内联并落盘至 `{savedPatchRelPath}`，请结合上方 `diff --stat` 清单按需分段读取补丁文件。"
                    : "已跳过内联大块补丁，请结合上方 `diff --stat` 清单直接读取变更文件。";
                sb.AppendLine($"> *(Unified Diff 正文共 {unifiedDiffBytes} 字节，超过内联上限 {BoardCoreConsts.DEFAULT_STEP_DIFF_INLINE_MAX_BYTES} 字节；{patchHint})*");
                if (diff.Truncated)
                {
                    sb.AppendLine($"> *(⚠️ 截断警告：原始检查点 Diff 已超过落盘采集上限 {effectiveLimitBytes} 字节并发生截断，补丁文件不含末尾剩余变更；请结合上方文件清单使用只读命令按文件核查剩余变更。)*");
                }
            }
            else
            {
                sb.AppendLine();
                sb.AppendLine("```diff");
                sb.AppendLine(diff.UnifiedDiff.TrimEnd());
                sb.AppendLine("```");
                if (diff.Truncated)
                {
                    sb.AppendLine($"*(⚠️ 截断警告：Unified Diff 已按预算上限 {effectiveLimitBytes} 字节截断，请结合上方文件清单使用只读命令按文件核查剩余变更)*");
                }
            }
        }

        return sb.ToString().TrimEnd();
    }

    public void TryIndexTerminalWorkflowRunQuietly(WorkflowRunRecord run)
    {
        if (_knowledgeService is null || run is null || !run.IsTerminal)
        {
            return;
        }

        try
        {
            IReadOnlyList<WorkflowStepExecutionRecord> executions = _workflowRepository.GetStepExecutions(run.RunId);
            StringBuilder stepSummary = new();
            foreach (WorkflowStepExecutionRecord exec in executions.OrderBy(e => e.Sequence).Take(25))
            {
                stepSummary.Append("- ").Append(exec.StepId)
                    .Append(" (").Append(exec.StepKind).Append(", ").Append(exec.Status);
                if (!string.IsNullOrWhiteSpace(exec.Verdict))
                {
                    stepSummary.Append(", verdict=").Append(exec.Verdict);
                }
                stepSummary.Append(')');
                if (!string.IsNullOrWhiteSpace(exec.Output?.Summary))
                {
                    string s = exec.Output.Summary.Trim();
                    stepSummary.Append(": ").Append(s.Length > 160 ? s[..160] + "..." : s);
                }
                stepSummary.AppendLine();
            }

            _knowledgeService.TryIndexWorkflowRunQuietly(
                runId: run.RunId,
                workflowId: run.WorkflowId,
                workflowName: run.WorkflowName,
                status: run.Status.ToString(),
                taskId: run.TaskId,
                outcomeSummary: run.OutcomeSummary ?? run.LastError,
                stepSummaryText: stepSummary.ToString().Trim());
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "索引终态工作流运行 {RunId} 至知识库失败（已安全忽略）", run.RunId);
        }
    }

    private (IReadOnlyList<WorkflowInjectedKnowledgeItem>? Pinned, IReadOnlyList<WorkflowInjectedKnowledgeItem>? Search)
        ResolveStepKnowledgePartitioned(
            WorkflowRunRecord run,
            CompiledWorkflowGraph graph,
            CompiledWorkflowStep step,
            TaskItem? task,
            WorkflowPromptComposeOptions baseOptions)
    {
        if (_knowledgeService is null || step.Knowledge is not { Enabled: true } kCfg)
        {
            return (null, null);
        }

        try
        {
            if (string.Equals(kCfg.Mode, "pinned", StringComparison.OrdinalIgnoreCase))
            {
                IReadOnlyList<RepoLesson> pinnedLessons = _knowledgeService.ListLessonsFiltered(
                    category: kCfg.Category,
                    sourceTaskId: task?.Id,
                    scope: kCfg.Scope,
                    limit: kCfg.MaxItems,
                    ascending: true);
                if (pinnedLessons.Count == 0)
                {
                    return (null, null);
                }

                List<WorkflowInjectedKnowledgeItem> pinnedItems = pinnedLessons
                    .Select(l => new WorkflowInjectedKnowledgeItem(
                        "lesson",
                        $"lesson:{l.Id}",
                        l.Title,
                        $"[{l.Category}] {l.Content}",
                        l.Tags.Count > 0 ? string.Join(' ', l.Tags) : null))
                    .ToList();
                return (pinnedItems, null);
            }

            string? effectiveQuery = null;
            if (!string.IsNullOrWhiteSpace(kCfg.Query))
            {
                WorkflowTemplateContext ctx = WorkflowPromptComposer.BuildTemplateContext(run, graph, step, baseOptions);
                effectiveQuery = WorkflowTemplateRenderer.Render(kCfg.Query, ctx).Trim();
            }

            if (string.IsNullOrWhiteSpace(effectiveQuery))
            {
                effectiveQuery = !string.IsNullOrWhiteSpace(task?.Title)
                    ? task.Title.Trim()
                    : graph.Name?.Trim();
            }

            if (!string.IsNullOrWhiteSpace(effectiveQuery))
            {
                KnowledgeSearchResult searchResult = _knowledgeService.Search(
                    effectiveQuery,
                    sourceKind: kCfg.SourceKind,
                    limit: kCfg.MaxItems);
                if (searchResult.Hits.Count > 0)
                {
                    List<WorkflowInjectedKnowledgeItem> hits = searchResult.Hits
                        .Select(h => new WorkflowInjectedKnowledgeItem(
                            h.SourceKind,
                            h.SourceId,
                            h.Title,
                            h.Snippet,
                            h.Tags))
                        .ToList();
                    return (null, hits);
                }
            }

            // 若未指定显式查询且来源为 lesson，则回退返回符合 category/scope 的高价值教训
            if (string.IsNullOrWhiteSpace(kCfg.Query)
                && string.Equals(kCfg.SourceKind, "lesson", StringComparison.OrdinalIgnoreCase))
            {
                IReadOnlyList<RepoLesson> recentLessons = _knowledgeService.ListLessonsFiltered(
                    category: kCfg.Category,
                    sourceTaskId: task?.Id,
                    scope: kCfg.Scope,
                    limit: kCfg.MaxItems,
                    ascending: false);
                if (recentLessons.Count > 0)
                {
                    List<WorkflowInjectedKnowledgeItem> recentItems = recentLessons
                        .Select(l => new WorkflowInjectedKnowledgeItem(
                            "lesson",
                            $"lesson:{l.Id}",
                            l.Title,
                            $"[{l.Category}] {l.Content}",
                            l.Tags.Count > 0 ? string.Join(' ', l.Tags) : null))
                        .ToList();
                    return (null, recentItems);
                }
            }

            return (null, null);
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "工作流步骤 '{StepId}' 检索仓库知识库失败（已安全降级跳过）", step.Id);
            return (null, null);
        }
    }
}
