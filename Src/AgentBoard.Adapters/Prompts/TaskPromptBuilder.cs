using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Adapters.Prompts;

public static class TaskPromptBuilder
{
    private const int MAX_PROMPT_ATTACHMENTS = 10;
    private const int MAX_PROMPT_REVIEW_ATTACHMENTS = 2;
    private const int MAX_PROMPT_WORKSPACE_FILES = 12;
    internal const int READ_ONLY_REVIEW_PARENT_CONTEXT_INLINE_MAX_BYTES = 1024;
    private static readonly Regex InternalWorkflowReviewerRegex = new(
        @"[（(]workflow:[^）)\r\n]*[）)]|[（(][^）)\r\n]*wfe_[A-Za-z0-9_-]+[^）)\r\n]*[）)]",
        RegexOptions.Compiled | RegexOptions.CultureInvariant);
    public static string BuildSessionTitle(TaskItem task)
    {
        string modePrefix = task.ExecutionMode switch
        {
            Enum_ExecutionMode.PlanOnly => "Plan",
            Enum_ExecutionMode.Workflow => "Flow",
            Enum_ExecutionMode.Manual => "人工协助",
            _ => "Dev"
        };
        return $"[#{task.Id}][{modePrefix}] {task.Title}";
    }

    public static string BuildManualAssistSessionTitle(TaskItem task)
    {
        return $"[#{task.Id}][人工协助] {task.Title}";
    }

    public static string BuildWorkflowStepSessionTitle(TaskItem task, string stepId)
    {
        string normalizedStep = string.IsNullOrWhiteSpace(stepId) ? "step" : stepId.Trim();
        return $"[#{task.Id}][Flow:{normalizedStep}] {task.Title}";
    }

    public static string BuildSessionTitle(TaskDetailSnapshot detail)
    {
        TaskItem task = detail.Task;
        if (task.ExecutionMode == Enum_ExecutionMode.PlanOnly && detail.Subtasks.Count > 0)
        {
            return $"[#{task.Id}][收尾] {task.Title}";
        }

        return BuildSessionTitle(task);
    }

    public static string BuildInitialPrompt(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        string? worktreePath,
        string? branchName,
        IReadOnlyList<string>? tagPromptHints = null,
        HarnessPromptProfile? promptProfile = null,
        HydratedContextPack? hydratedContext = null,
        VcsCapabilities? vcsCapabilities = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        VcsCapabilities vcs = ResolveEffectiveVcsCapabilities(vcsCapabilities, config);
        TaskItem task = detail.Task;
        ParentContextSnapshot? parentCtx = detail.ParentContext;
        bool hasSharedParentPrefix = parentCtx is not null && !string.IsNullOrWhiteSpace(parentCtx.SharedContextInlineContent);
        StringBuilder sb = new();

        if (hasSharedParentPrefix && parentCtx is not null)
        {
            AppendSharedParentPrefix(sb, parentCtx, config, profile);
        }

        bool isWrapUpSession =
            (task.ExecutionMode == Enum_ExecutionMode.PlanOnly && detail.Subtasks.Count > 0) ||
            task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession;
        bool hasEffectiveSubtasks = detail.Subtasks.Any(s => s.Status != Enum_TaskStatus.Cancelled);
        bool requiresParentAudit = config.RequireParentAuditRound && hasEffectiveSubtasks;
        bool shouldPromptWalkthrough = task.RequireWalkthrough &&
            (isWrapUpSession || (detail.Subtasks.Count == 0 && (task.ExecutionMode == Enum_ExecutionMode.AutoImplement || task.Status == Enum_TaskStatus.Running)));
        bool hasVisibleAttachments = detail.Attachments.Any(a => !IsInternalStorageArtifact(a.RelativePath, a.FileName));
        bool hasVisibleWorkspaceFiles = detail.WorkspaceFiles.Any(f => !IsInternalStorageArtifact(f.RelativePath, f.FileName));
        bool shouldShowStorage = !string.IsNullOrWhiteSpace(detail.StorageDirPath) &&
            (task.ExecutionMode == Enum_ExecutionMode.PlanOnly ||
             shouldPromptWalkthrough ||
             hasVisibleAttachments ||
             hasVisibleWorkspaceFiles);

        string modeLabel = task.ExecutionMode == Enum_ExecutionMode.PlanOnly ? "PlanOnly" : "AutoImplement";
        string deliveryModeText = FormatDeliveryMode(task.AutoMerge, vcs);
        sb.AppendLine($"你正在执行工单 **#{task.Id}：{task.Title}**（P{task.Priority}，{modeLabel}，{deliveryModeText}）。");
        if (!hasSharedParentPrefix)
        {
            AppendRepositoryHeaderLine(sb, config, profile);
        }

        AppendOptionalMetaLine(sb, detail, vcs);
        AppendReopenContextSection(sb, task, worktreePath, branchName, vcs);

        AppendCommonContextSections(
            sb,
            detail,
            config,
            profile,
            hasSharedParentPrefix,
            hydratedContext,
            tagPromptHints,
            includeLegacySubmitHints: true,
            showStorageSection: shouldShowStorage,
            shouldPromptWalkthrough: shouldPromptWalkthrough,
            includeMessageAttachments: true);

        bool hasPreloadedContext = hasSharedParentPrefix
            || (hydratedContext is not null && hydratedContext.Snippets.Count > 0)
            || task.ExcludedScopes.Count > 0;

        sb.AppendLine();
        if (task.ExecutionMode == Enum_ExecutionMode.PlanOnly)
        {
            AppendPlanOnlyInstructions(sb, detail, config, profile, vcs, hasPreloadedContext);
        }
        else
        {
            AppendAutoImplementInstructions(sb, task, config, profile, worktreePath, branchName, vcs, hasPreloadedContext);
            if (requiresParentAudit)
            {
                sb.AppendLine();
                AppendParentAuditInstructions(sb, detail, config, profile);
            }
        }

        if (!task.ParentTaskId.HasValue)
        {
            AppendCollaborationInstructions(sb, task, config, profile);
        }

        return sb.ToString();
    }

    /// <summary>
    /// 构造工作流步骤的初始提示词：按 Prompt Prefix Cache 友好顺序分层（顶部稳定前缀区：共享父单上下文、仓/任务目标、
    /// 治理/范围、标签指引、预水合上下文、稳定工作流前缀；底部易变后缀区：前置交付、附件、WorkspaceFiles、未读消息、
    /// 工作区边界、stepId 及步骤易变正文），同时彻底剥离传统 PlanOnly / AutoImplement 的手工生命周期流转指令，
    /// 并在超出 32 KB 预算时按优先级依次折叠尾部易变区块，严格保护顶部 StablePrefix 与尾部 StepToken/wf advance。
    /// </summary>
    public static string BuildWorkflowStepInitialPrompt(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        string stepId,
        string stepPrompt,
        string? worktreePath = null,
        string? branchName = null,
        string? workspaceMode = null,
        IReadOnlyList<string>? tagPromptHints = null,
        HarnessPromptProfile? promptProfile = null,
        HydratedContextPack? hydratedContext = null,
        VcsCapabilities? vcsCapabilities = null,
        string? stableWorkflowPrefix = null,
        string? readOnlyWorkingDir = null,
        string? externalTaskSpecPath = null,
        bool isReviewStep = false)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        VcsCapabilities vcs = ResolveEffectiveVcsCapabilities(vcsCapabilities, config);
        TaskItem task = detail.Task;
        ParentContextSnapshot? parentCtx = detail.ParentContext;
        bool hasSharedParentPrefix = parentCtx is not null && !string.IsNullOrWhiteSpace(parentCtx.SharedContextInlineContent);
        bool isReadOnlyStep = string.Equals(workspaceMode, "read_only", StringComparison.OrdinalIgnoreCase) ||
                              string.Equals(workspaceMode, "readonly", StringComparison.OrdinalIgnoreCase) ||
                              string.IsNullOrWhiteSpace(worktreePath);
        bool isReadOnlyReviewStep = isReadOnlyStep && (isReviewStep || IsReviewOrAuditStepId(stepId));
        bool pointerOnlyParentContext = isReadOnlyReviewStep
            && hasSharedParentPrefix
            && parentCtx is not null
            && ShouldUsePointerOnlyForParentContext(parentCtx);

        // === 1. 顶部稳定前缀区（跨步骤字节级一致，永不截断，最大化 Prompt Prefix Cache 命中）===
        StringBuilder topSb = new();
        if (hasSharedParentPrefix && parentCtx is not null)
        {
            AppendSharedParentPrefix(topSb, parentCtx, config, profile, pointerOnly: pointerOnlyParentContext);
        }

        topSb.AppendLine($"你正在执行工作流工单 **#{task.Id}：{task.Title}**（Workflow：`{task.WorkflowId ?? "未指定"}`，优先级：{task.Priority}）。");
        if (!hasSharedParentPrefix)
        {
            AppendRepositoryHeaderLine(topSb, config, profile);
        }

        AppendOptionalMetaLine(topSb, detail, vcs);
        AppendReopenContextSection(topSb, task, worktreePath, branchName, vcs);

        AppendWorkflowStableCoreSections(
            topSb,
            detail,
            config,
            profile,
            hasSharedParentPrefix,
            hydratedContext,
            tagPromptHints,
            externalTaskSpecPath);

        if (!string.IsNullOrWhiteSpace(stableWorkflowPrefix))
        {
            topSb.AppendLine();
            topSb.AppendLine(stableWorkflowPrefix.Trim());
        }

        string immutableTopPrefix = topSb.ToString();

        // === 2. 底部易变后缀区：4 个可折叠区块 + 不可截断的工作区边界与步骤正文（含 StepToken/wf advance）===
        bool hasVisibleAttachments = detail.Attachments.Any(a => !IsInternalStorageArtifact(a.RelativePath, a.FileName));
        bool hasVisibleWorkspaceFiles = detail.WorkspaceFiles.Any(f => !IsInternalStorageArtifact(f.RelativePath, f.FileName));
        bool shouldShowStorage = !string.IsNullOrWhiteSpace(detail.StorageDirPath) &&
            (isReadOnlyStep || hasVisibleAttachments || hasVisibleWorkspaceFiles);

        StringBuilder bottomSb = new();
        bottomSb.AppendLine();
        bottomSb.AppendLine("## 工作流执行与工作区边界");
        if (isReadOnlyStep)
        {
            if (!string.IsNullOrWhiteSpace(readOnlyWorkingDir))
            {
                string targetReadOnlyDir = readOnlyWorkingDir.Trim();
                string branchPart = string.IsNullOrWhiteSpace(branchName) ? string.Empty : $"（分支 `{branchName}`）";
                string repoRootNote = !string.IsNullOrWhiteSpace(config.RepositoryRoot) &&
                    !string.Equals(targetReadOnlyDir.TrimEnd('\\', '/'), config.RepositoryRoot.TrimEnd('\\', '/'), StringComparison.OrdinalIgnoreCase)
                    ? $"（主仓库根 `{config.RepositoryRoot}`）"
                    : string.Empty;
                bottomSb.AppendLine($"- 工作区：**只读（read_only）**，请直接只读审阅隔离工作区目录 `{targetReadOnlyDir}`{branchPart}{repoRootNote}；严禁改源码，文档与产物写入工单存储空间。");
            }
            else
            {
                bottomSb.AppendLine($"- 工作区：**只读（read_only）**，仓库根 `{config.RepositoryRoot}`；严禁改源码，文档与产物写入工单存储空间。");
            }
        }
        else
        {
            string branchPart = string.IsNullOrWhiteSpace(branchName) ? string.Empty : $"（分支 `{branchName}`）";
            if (vcs.UsesInPlaceWorkspace)
            {
                bottomSb.AppendLine($"- 工作区：**原地受影响文件备份（isolated / InPlaceBackup）**，目录 `{worktreePath}`{branchPart}。");
            }
            else
            {
                bottomSb.AppendLine($"- 工作区：**独立隔离工作区（isolated）**，目录 `{worktreePath}`{branchPart}；严禁改动主目录 `{config.RepositoryRoot}`。");
            }

            if (task.AllowedScopes.Count > 0)
            {
                string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
                bottomSb.AppendLine($"- 严禁越界强改；扩范围执行 `agentboard scope expand{ctxFlags} --paths \"...\" --reason \"...\"`。");
            }
            else if (config.ScopeEnforcement == Enum_ScopeEnforcementMode.RequireScope)
            {
                bottomSb.AppendLine("- 修改代码前须通过方案审批或 `agentboard scope expand` 获得批准路径。");
            }
        }

        bottomSb.AppendLine($"- 当前步骤：**`{stepId}`**；生命周期由工作流引擎统一编排，专注完成当前步骤后简明汇报并结束本轮。");

        string trimmedStepPrompt = string.IsNullOrWhiteSpace(stepPrompt)
            ? "（请按当前步骤上下文与目标推进执行。）"
            : stepPrompt.Trim();
        bottomSb.AppendLine();
        if (!trimmedStepPrompt.StartsWith("## ", StringComparison.Ordinal))
        {
            bottomSb.AppendLine($"## 当前工作流步骤指令（{stepId}）");
        }
        bottomSb.AppendLine(trimmedStepPrompt);
        string immutableBottomFooter = bottomSb.ToString();

        bool foldWorkspaceFiles = false;
        bool foldAttachments = false;
        string prereqBlock = BuildPrerequisiteHandoffsBlock(detail, config, profile, folded: false, compactOneLine: true);
        string storageAndAttachmentsBlock = BuildUnifiedStorageAndAttachmentsBlock(
            detail,
            config,
            profile,
            shouldShowStorage,
            foldWorkspaceFiles,
            foldAttachments,
            compactRelativePaths: true);
        string unreadMessagesBlock = BuildUnreadMessagesBlock(
            detail,
            config,
            profile,
            includeMessageAttachments: false,
            folded: false,
            excludeSystemNotices: isReadOnlyStep);

        int maxBytes = BoardCoreConsts.DEFAULT_WORKFLOW_INITIAL_PROMPT_MAX_BYTES;
        int currentBytes = MeasureTotalUtf8Bytes(
            immutableTopPrefix,
            prereqBlock,
            storageAndAttachmentsBlock,
            string.Empty,
            unreadMessagesBlock,
            immutableBottomFooter);

        // 32 KB 安全兜底折叠优先级：WorkspaceFiles → 附件清单 → 未读消息 → PrerequisiteHandoffs
        if (currentBytes > maxBytes && shouldShowStorage && GetVisibleUnshownWorkspaceFiles(detail).Count > 0)
        {
            foldWorkspaceFiles = true;
            storageAndAttachmentsBlock = BuildUnifiedStorageAndAttachmentsBlock(
                detail,
                config,
                profile,
                shouldShowStorage,
                foldWorkspaceFiles,
                foldAttachments,
                compactRelativePaths: true);
            currentBytes = MeasureTotalUtf8Bytes(
                immutableTopPrefix,
                prereqBlock,
                storageAndAttachmentsBlock,
                string.Empty,
                unreadMessagesBlock,
                immutableBottomFooter);
        }

        if (currentBytes > maxBytes && hasVisibleAttachments)
        {
            foldAttachments = true;
            storageAndAttachmentsBlock = BuildUnifiedStorageAndAttachmentsBlock(
                detail,
                config,
                profile,
                shouldShowStorage,
                foldWorkspaceFiles,
                foldAttachments,
                compactRelativePaths: true);
            currentBytes = MeasureTotalUtf8Bytes(
                immutableTopPrefix,
                prereqBlock,
                storageAndAttachmentsBlock,
                string.Empty,
                unreadMessagesBlock,
                immutableBottomFooter);
        }

        if (currentBytes > maxBytes && !string.IsNullOrEmpty(unreadMessagesBlock))
        {
            unreadMessagesBlock = BuildUnreadMessagesBlock(
                detail,
                config,
                profile,
                includeMessageAttachments: false,
                folded: true,
                excludeSystemNotices: isReadOnlyStep);
            currentBytes = MeasureTotalUtf8Bytes(
                immutableTopPrefix,
                prereqBlock,
                storageAndAttachmentsBlock,
                string.Empty,
                unreadMessagesBlock,
                immutableBottomFooter);
        }

        if (currentBytes > maxBytes && !string.IsNullOrEmpty(prereqBlock))
        {
            prereqBlock = BuildPrerequisiteHandoffsBlock(detail, config, profile, folded: true, compactOneLine: true);
        }

        return string.Concat(
            immutableTopPrefix,
            prereqBlock,
            storageAndAttachmentsBlock,
            unreadMessagesBlock,
            immutableBottomFooter);
    }

    public static string BuildMergeRetryPrompt(
        TaskItem task,
        string failureReason,
        string outputLog,
        Enum_MergeFailureKind failureKind = Enum_MergeFailureKind.None,
        HarnessPromptProfile? promptProfile = null,
        BoardProjectConfig? config = null,
        VcsCapabilities? vcsCapabilities = null,
        MergeFailureDiagnostics? diagnostics = null,
        string? fullLogFilePath = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        VcsCapabilities vcs = ResolveEffectiveVcsCapabilities(vcsCapabilities, config);
        string baseBranch = string.IsNullOrWhiteSpace(config?.BaseBranch) ? "main" : config.BaseBranch.Trim();
        string ctxFlags = BuildCliContextFlags(task.Id, config?.RepositoryId, profile);
        string runTestsCmd = $"agentboard test run{ctxFlags} --wait";
        string submitCmd = $"agentboard submit{ctxFlags} -m \"...\"";
        MergeFailureDiagnostics effectiveDiag = diagnostics ?? MergeFailureDiagnosticsExtractor.Extract(
            failureKind,
            failureReason,
            outputLog,
            fullLogFilePath: fullLogFilePath);
        StringBuilder sb = new();

        sb.AppendLine($"工单 **#{task.Id}：{task.Title}** 合并验证失败，请修复后重新交卷。");
        if (!profile.SupportsPerSessionContextBinding && !string.IsNullOrWhiteSpace(config?.RepositoryId))
        {
            sb.AppendLine($"- 仓库：{config.RepositoryName}（--repo {config.RepositoryId.Trim()}）");
        }

        string branchPart = vcs.SupportsLocalCommit && !string.IsNullOrWhiteSpace(task.BranchName)
            ? $"｜分支：`{task.BranchName}`｜基线：`{baseBranch}`"
            : string.Empty;
        sb.AppendLine($"- 工作目录：`{task.WorktreePath}`{branchPart}");
        sb.AppendLine($"- 失败原因：{failureReason}");

        if (effectiveDiag.HasStructuredDiagnostics)
        {
            sb.AppendLine();
            sb.AppendLine(effectiveDiag.SummaryMarkdown);
        }
        else if (!string.IsNullOrWhiteSpace(effectiveDiag.FullLogFilePath))
        {
            sb.AppendLine($"- 完整原始日志：`{effectiveDiag.FullLogFilePath}`（按需分段读取）。");
        }
        else if (!string.IsNullOrWhiteSpace(outputLog))
        {
            sb.AppendLine();
            sb.AppendLine("## 失败日志摘录");
            sb.AppendLine("```text");
            const int maxFallbackLogBytes = 1536;
            string boundedLog = Encoding.UTF8.GetByteCount(outputLog) <= maxFallbackLogBytes
                ? outputLog.TrimEnd()
                : VcsTextDiffBuilder.TakeUtf8Prefix(outputLog, maxFallbackLogBytes).TrimEnd() + "\n... (log truncated)";
            sb.AppendLine(boundedLog);
            sb.AppendLine("```");
        }

        sb.AppendLine();
        sb.AppendLine("## 处理步骤");
        if (vcs.UsesInPlaceWorkspace)
        {
            sb.AppendLine($"1. 当前为**原地局部备份模式**（{vcs.VcsKind}），直接在 `{task.WorktreePath}` 内修复（勿切分支或删备份）。");
        }
        else
        {
            sb.AppendLine($"1. 仅在 `{task.WorktreePath}` 内修复，切勿修改主仓库目录。");
        }

        if (failureKind == Enum_MergeFailureKind.PushRejected)
        {
            sb.AppendLine($"2. 远端推进导致推送被拒（非代码失败）：无代码改动时**无需重跑 `agentboard test run`**，直接执行 `{submitCmd}` 重新入队复用测试；若已改代码则先执行 `{runTestsCmd}` 通过后再交卷。");
        }
        else if (!vcs.SupportsLocalCommit)
        {
            sb.AppendLine($"2. 非 Git 模式（无需 `git` 命令）：依据上方诊断修复后直接执行 `{runTestsCmd}`（纯文档自动短路），通过后执行 `{submitCmd}` 结束本轮。");
        }
        else
        {
            sb.AppendLine($"2. 依据上方诊断解决冲突或修复问题后，直接执行 `{runTestsCmd}`（服务端自动按范围提交并短路纯文档测试），通过后执行 `{submitCmd}` 结束本轮。");
        }

        return sb.ToString();
    }

    private static void AppendSharedParentPrefix(
        StringBuilder sb,
        ParentContextSnapshot parentCtx,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool pointerOnly = false)
    {
        // 同父单下所有子单共享前缀字节级一致，最大化 Prompt Prefix Cache 命中
        sb.AppendLine($"## 共享项目与父单调研上下文（所属父工单 #{parentCtx.ParentTaskId}：{parentCtx.ParentTitle}）");
        AppendRepositoryHeaderLine(sb, config, profile);
        if (pointerOnly)
        {
            string docPath = !string.IsNullOrWhiteSpace(parentCtx.SharedContextDocAbsolutePath)
                ? parentCtx.SharedContextDocAbsolutePath
                : (parentCtx.SharedContextDocRelativePath ?? string.Empty);
            sb.AppendLine($"- 父单共享底稿：`{docPath}`（按需查阅，不全文内联）");
        }
        else
        {
            sb.AppendLine($"- 父单底稿：`{parentCtx.SharedContextDocRelativePath}`（`{parentCtx.SharedContextDocAbsolutePath}`）");
            sb.AppendLine();
            sb.AppendLine(parentCtx.SharedContextInlineContent);
            if (parentCtx.SharedContextTruncated)
            {
                sb.AppendLine();
                sb.AppendLine($"> 注：父单底稿共 {parentCtx.SharedContextTotalLines} 行（{FormatFileSize(parentCtx.SharedContextTotalBytes)}），上方仅内联前段；其余细节请按需分段读取 `{parentCtx.SharedContextDocAbsolutePath}`。");
            }
        }

        AppendParentReferenceFiles(sb, parentCtx, profile);
        sb.AppendLine();
        sb.AppendLine("---");
        sb.AppendLine();
    }

    private static bool IsReviewOrAuditStepId(string? stepId)
    {
        if (string.IsNullOrWhiteSpace(stepId))
        {
            return false;
        }

        return stepId.Contains("review", StringComparison.OrdinalIgnoreCase)
            || stepId.Contains("audit", StringComparison.OrdinalIgnoreCase)
            || stepId.Contains("critic", StringComparison.OrdinalIgnoreCase);
    }

    private static bool ShouldUsePointerOnlyForParentContext(ParentContextSnapshot parentCtx)
    {
        int inlineBytes = string.IsNullOrEmpty(parentCtx.SharedContextInlineContent)
            ? 0
            : Encoding.UTF8.GetByteCount(parentCtx.SharedContextInlineContent);
        long effectiveBytes = Math.Max(parentCtx.SharedContextTotalBytes, inlineBytes);
        return effectiveBytes > READ_ONLY_REVIEW_PARENT_CONTEXT_INLINE_MAX_BYTES;
    }

    private static void AppendRepositoryHeaderLine(
        StringBuilder sb,
        BoardProjectConfig config,
        HarnessPromptProfile profile)
    {
        string repoMeta = !profile.SupportsPerSessionContextBinding && !string.IsNullOrWhiteSpace(config.RepositoryId)
            ? $"--repo {config.RepositoryId.Trim()}, "
            : string.Empty;
        sb.AppendLine($"- 仓库：{config.RepositoryName}（{repoMeta}主分支：`{config.BaseBranch}`）");
    }

    private static void AppendOptionalMetaLine(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        VcsCapabilities vcs)
    {
        List<string> parts = [];
        if (detail.ParentTask is not null)
        {
            parts.Add($"父单：**#{detail.ParentTask.Id}：{detail.ParentTask.Title}**（{detail.ParentTask.Status}）");
        }

        if (detail.Tags.Count > 0)
        {
            parts.Add($"标签：{string.Join(" / ", detail.Tags.Select(t => t.Name))}");
        }

        if (vcs.UsesInPlaceWorkspace)
        {
            string reason = string.IsNullOrWhiteSpace(vcs.IsolationModeReason) ? string.Empty : $"（{vcs.IsolationModeReason}）";
            parts.Add($"原地备份{reason}");
        }

        if (parts.Count > 0)
        {
            sb.AppendLine($"- {string.Join("｜", parts)}");
        }
    }

    private static void AppendCommonContextSections(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool hasSharedParentPrefix,
        HydratedContextPack? hydratedContext,
        IReadOnlyList<string>? tagPromptHints,
        bool includeLegacySubmitHints,
        bool showStorageSection,
        bool shouldPromptWalkthrough,
        bool includeMessageAttachments)
    {
        TaskItem task = detail.Task;

        AppendTaskOverviewAndParentRefs(sb, detail, profile, hasSharedParentPrefix);

        if (hydratedContext is not null && hydratedContext.HasContent)
        {
            AppendHydratedContextSection(sb, hydratedContext, profile);
        }

        AppendGovernanceScopesAndAttachments(sb, detail, config, profile, includeLegacySubmitHints);

        if (showStorageSection && !string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            AppendStorageAndWorkspaceFilesSection(sb, detail, config, profile);
        }

        if (shouldPromptWalkthrough)
        {
            string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
            sb.AppendLine();
            sb.AppendLine("## Walkthrough 交付硬性要求（未填写禁止关闭）");
            sb.AppendLine($"- 关闭前须将非空 `walkthrough.md` 写入工单存储空间（`agentboard file write{ctxFlags} --relative-path walkthrough.md --mark-as-walkthrough`，或在交卷/关闭时传 `--walkthrough-path` / `--walkthrough-file`）；先给核心结论、附改动对照表与实测结果，图片放 `./assets/`。");
        }

        AppendUnreadMessagesSection(sb, detail, config, profile, includeMessageAttachments);
        AppendTagHintsAndPrerequisites(sb, detail, profile, tagPromptHints);
    }

    /// <summary>
    /// 写入工作流步骤顶部稳定前缀核心上下文：任务目标 + 父单参考 + 治理/范围 + 排除区 + 标签指引 + 预水合上下文。
    /// 严禁包含附件、WorkspaceFiles、未读消息或 stepId 等易变或可折叠内容，确保跨步骤字节级稳定以命中 Prompt Prefix Cache。
    /// </summary>
    private static void AppendWorkflowStableCoreSections(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool hasSharedParentPrefix,
        HydratedContextPack? hydratedContext,
        IReadOnlyList<string>? tagPromptHints,
        string? externalTaskSpecPath)
    {
        AppendTaskOverviewAndParentRefs(
            sb,
            detail,
            profile,
            hasSharedParentPrefix,
            config: config,
            progressiveDescription: true,
            externalTaskSpecPath: externalTaskSpecPath);
        AppendWorkflowGovernanceScopesOnly(sb, detail.Task, config);

        if (detail.Task.ExcludedScopes.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 已排除区域（禁止翻查或改动）");
            foreach (string scope in detail.Task.ExcludedScopes)
            {
                sb.AppendLine($"- `{scope}`");
            }
        }

        if (tagPromptHints is not null && tagPromptHints.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 工单类型附加指引");
            foreach (string hint in tagPromptHints)
            {
                sb.AppendLine($"- {hint}");
            }
        }

        if (hydratedContext is not null && hydratedContext.HasContent)
        {
            AppendHydratedContextSection(sb, hydratedContext, profile);
        }
    }

    private static void AppendTaskOverviewAndParentRefs(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        HarnessPromptProfile profile,
        bool hasSharedParentPrefix,
        BoardProjectConfig? config = null,
        bool progressiveDescription = false,
        string? externalTaskSpecPath = null)
    {
        TaskItem task = detail.Task;
        ParentContextSnapshot? parentCtx = detail.ParentContext;

        sb.AppendLine();
        sb.AppendLine("## 任务需求");
        if (string.IsNullOrWhiteSpace(task.Description))
        {
            sb.AppendLine("（无额外描述，请按标题与代码上下文处理）");
        }
        else if (!progressiveDescription)
        {
            sb.AppendLine(task.Description);
        }
        else
        {
            int totalBytes = Encoding.UTF8.GetByteCount(task.Description);
            if (totalBytes <= BoardCoreConsts.WORKFLOW_DESCRIPTION_INLINE_MAX_BYTES)
            {
                sb.AppendLine(task.Description);
            }
            else
            {
                string excerpt = TruncateDescriptionAtBoundary(
                    task.Description,
                    BoardCoreConsts.WORKFLOW_DESCRIPTION_EXCERPT_MAX_BYTES);
                sb.AppendLine(excerpt);
                string repoFlag = BuildCliRepoFlag(config?.RepositoryId, profile);
                if (!string.IsNullOrWhiteSpace(externalTaskSpecPath))
                {
                    string normalizedSpecPath = externalTaskSpecPath.Trim().Replace('\\', '/');
                    sb.AppendLine($"> 完整需求已落盘：`{normalizedSpecPath}`（共 {FormatFileSize(totalBytes)}），按需用{FormatFileReadToolInline(profile)}分段读取，或执行 `agentboard task get {task.Id}{repoFlag}`。");
                }
                else
                {
                    sb.AppendLine($"> 完整需求共 {FormatFileSize(totalBytes)}，完整需求请按需执行 `agentboard task get {task.Id}{repoFlag}` 查看。");
                }
            }
        }

        if (!hasSharedParentPrefix && parentCtx is not null && parentCtx.ReferenceFiles.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine($"## 父单参考文档与资源（父单 #{parentCtx.ParentTaskId}）");
            AppendParentReferenceFiles(sb, parentCtx, profile);
        }
    }

    internal static string TruncateDescriptionAtBoundary(string description, int maxExcerptBytes)
    {
        if (maxExcerptBytes <= 0 || string.IsNullOrEmpty(description))
        {
            return string.Empty;
        }

        if (Encoding.UTF8.GetByteCount(description) <= maxExcerptBytes)
        {
            return description;
        }

        string prefix = VcsTextDiffBuilder.TakeUtf8Prefix(description, maxExcerptBytes);
        if (prefix.Length >= description.Length)
        {
            return description;
        }

        int minKeepChars = (int)(prefix.Length * 0.6);
        int bestBoundary = -1;

        int lastBlankCrlf = prefix.LastIndexOf("\r\n\r\n", StringComparison.Ordinal);
        if (lastBlankCrlf >= minKeepChars)
        {
            bestBoundary = Math.Max(bestBoundary, lastBlankCrlf);
        }

        int lastBlankLf = prefix.LastIndexOf("\n\n", StringComparison.Ordinal);
        if (lastBlankLf >= minKeepChars)
        {
            bestBoundary = Math.Max(bestBoundary, lastBlankLf);
        }

        int lastHeading = prefix.LastIndexOf("\n#", StringComparison.Ordinal);
        if (lastHeading >= minKeepChars)
        {
            int headingCut = lastHeading > 0 && prefix[lastHeading - 1] == '\r'
                ? lastHeading - 1
                : lastHeading;
            if (headingCut >= minKeepChars)
            {
                bestBoundary = Math.Max(bestBoundary, headingCut);
            }
        }

        if (bestBoundary > 0)
        {
            string candidate = prefix[..bestBoundary].TrimEnd();
            if (!string.IsNullOrWhiteSpace(candidate))
            {
                return candidate;
            }
        }

        int lastNewline = prefix.LastIndexOf('\n');
        if (lastNewline >= minKeepChars)
        {
            int lineCut = lastNewline > 0 && prefix[lastNewline - 1] == '\r'
                ? lastNewline - 1
                : lastNewline;
            if (lineCut > 0)
            {
                string lineCandidate = prefix[..lineCut].TrimEnd();
                if (!string.IsNullOrWhiteSpace(lineCandidate))
                {
                    return lineCandidate;
                }
            }
        }

        return prefix.TrimEnd();
    }

    internal static string? TryGetStorageRelativePath(string? fullPath, string? storageDir)
    {
        if (string.IsNullOrWhiteSpace(fullPath) || string.IsNullOrWhiteSpace(storageDir))
        {
            return null;
        }

        string normalizedFull = fullPath.Trim().Replace('\\', '/');
        string normalizedDir = storageDir.Trim().Replace('\\', '/').TrimEnd('/');
        if (string.IsNullOrEmpty(normalizedDir))
        {
            return null;
        }

        // 归一化 storageDir 后强制补齐尾斜杠 `/` 再做前缀匹配，防 C:/data/task-6 误匹配 C:/data/task-60/foo.md
        string dirPrefix = normalizedDir + "/";
        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;
        if (!normalizedFull.StartsWith(dirPrefix, comparison))
        {
            return null;
        }

        string relative = normalizedFull[dirPrefix.Length..].TrimStart('/');
        if (string.IsNullOrEmpty(relative))
        {
            return null;
        }

        foreach (string segment in relative.Split('/'))
        {
            if (segment is "." or "..")
            {
                return null;
            }
        }

        return relative;
    }

    private static string ResolveCompactDisplayPath(
        string? fullPath,
        string? storageDir,
        string? relativePath,
        string? fileName)
    {
        if (!string.IsNullOrWhiteSpace(fullPath))
        {
            string? storageRel = TryGetStorageRelativePath(fullPath, storageDir);
            return storageRel ?? fullPath.Trim().Replace('\\', '/');
        }

        if (!string.IsNullOrWhiteSpace(relativePath))
        {
            return relativePath.Trim().Replace('\\', '/').TrimStart('/');
        }

        return (fileName ?? string.Empty).Trim();
    }

    private static void AppendGovernanceScopesAndAttachments(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool includeLegacySubmitHints)
    {
        TaskItem task = detail.Task;

        AppendGovernanceSection(sb, task, config, profile, includeLegacySubmitHints);

        if (task.ExcludedScopes.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 已排除区域（禁止翻查或改动）");
            foreach (string scope in task.ExcludedScopes)
            {
                sb.AppendLine($"- `{scope}`");
            }
        }

        AppendAttachmentsSection(sb, detail, config, profile);
    }

    private static void AppendAttachmentsSection(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool compactRelativePaths = false)
    {
        List<TaskAttachment> visibleAttachments = detail.Attachments
            .Where(a => !IsInternalStorageArtifact(a.RelativePath, a.FileName))
            .ToList();
        if (visibleAttachments.Count == 0)
        {
            return;
        }

        IReadOnlyList<TaskAttachment> selected = SelectAttachmentsForPrompt(visibleAttachments);
        sb.AppendLine();
        sb.AppendLine("## 工单附件与参考图");
        if (compactRelativePaths)
        {
            if (!string.IsNullOrWhiteSpace(detail.StorageDirPath))
            {
                string normalizedStorageDir = detail.StorageDirPath.Trim().Replace('\\', '/');
                sb.AppendLine($"- 存储目录：`{normalizedStorageDir}`（用{FormatFileReadToolInline(profile)}按相对路径读取；绝对路径条目直接读取）：");
            }
            else
            {
                sb.AppendLine($"- 请使用{FormatFileReadToolDescription(profile)}读取对应路径：");
            }

            foreach (TaskAttachment att in selected)
            {
                string kindTag = att.IsImage ? "图片" : "文件";
                string displayPath = ResolveCompactDisplayPath(att.StoragePath, detail.StorageDirPath, att.RelativePath, att.FileName);
                string captionPart = string.IsNullOrWhiteSpace(att.Caption) ? string.Empty : $"（{att.Caption}）";
                bool pathIncludesFileName = string.IsNullOrWhiteSpace(att.FileName)
                    || displayPath.Equals(att.FileName, StringComparison.OrdinalIgnoreCase)
                    || displayPath.EndsWith("/" + att.FileName, StringComparison.OrdinalIgnoreCase);
                if (pathIncludesFileName)
                {
                    sb.AppendLine($"- [{kindTag}] `{displayPath}`（{FormatFileSize(att.SizeBytes)}）{captionPart}");
                }
                else
                {
                    sb.AppendLine($"- [{kindTag}] `{att.FileName}`（{FormatFileSize(att.SizeBytes)}）{captionPart} — `{displayPath}`");
                }
            }
        }
        else
        {
            sb.AppendLine($"- 请使用{FormatFileReadToolDescription(profile)}读取对应绝对路径：");
            foreach (TaskAttachment att in selected)
            {
                string kindTag = att.IsImage ? "图片" : "文件";
                string relPart = string.IsNullOrWhiteSpace(att.RelativePath) ? string.Empty : $"，相对路径：`{att.RelativePath}`";
                string captionPart = string.IsNullOrWhiteSpace(att.Caption) ? string.Empty : $"（{att.Caption}）";
                sb.AppendLine($"- [{kindTag}] `{att.FileName}`（{FormatFileSize(att.SizeBytes)}，{att.MimeType}{relPart}）{captionPart} — `{att.StoragePath}`");
            }
        }

        int hiddenCount = visibleAttachments.Count - selected.Count;
        if (hiddenCount > 0)
        {
            string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
            sb.AppendLine($"- ... 另有 {hiddenCount} 个附件已折叠（可用 `agentboard file list{ctxFlags}` 查看完整清单）。");
        }
    }

    private static string BuildAttachmentsBlock(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool folded,
        bool compactRelativePaths = false)
    {
        List<TaskAttachment> visibleAttachments = detail.Attachments
            .Where(a => !IsInternalStorageArtifact(a.RelativePath, a.FileName))
            .ToList();
        if (visibleAttachments.Count == 0)
        {
            return string.Empty;
        }

        StringBuilder sb = new();
        if (folded)
        {
            string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
            sb.AppendLine();
            sb.AppendLine($"- **工单附件与参考图**：共 {visibleAttachments.Count} 项（已按 32 KB 预算折叠，可用 `agentboard file list{ctxFlags}` 查看完整清单）。");
            return sb.ToString();
        }

        AppendAttachmentsSection(sb, detail, config, profile, compactRelativePaths);
        return sb.ToString();
    }

    private static IReadOnlyList<TaskAttachment> SelectAttachmentsForPrompt(
        IReadOnlyList<TaskAttachment> visibleAttachments)
    {
        if (visibleAttachments.Count <= MAX_PROMPT_ATTACHMENTS)
        {
            return visibleAttachments;
        }

        List<TaskAttachment> nonReview = [];
        List<TaskAttachment> review = [];
        foreach (TaskAttachment att in visibleAttachments)
        {
            if (IsReviewPath(att.RelativePath))
            {
                review.Add(att);
            }
            else
            {
                nonReview.Add(att);
            }
        }

        static DateTimeOffset GetAttachmentTimestamp(TaskAttachment att) =>
            att.UpdatedAtUtc ?? att.CreatedAtUtc;

        static int GetNonReviewAttachmentPriority(TaskAttachment att)
        {
            string fileName = Path.GetFileName(att.RelativePath ?? att.FileName ?? string.Empty);
            if (fileName.Equals(BoardCoreConsts.DEFAULT_WALKTHROUGH_FILE_NAME, StringComparison.OrdinalIgnoreCase))
            {
                return 0;
            }
            if (fileName.Equals(BoardCoreConsts.DEFAULT_PLAN_FILE_NAME, StringComparison.OrdinalIgnoreCase))
            {
                return 1;
            }
            if (fileName.Equals("HANDOFF_STATE.md", StringComparison.OrdinalIgnoreCase))
            {
                return 2;
            }
            if (att.IsImage)
            {
                return 3;
            }
            return 4;
        }

        List<TaskAttachment> orderedNonReview = nonReview
            .OrderBy(GetNonReviewAttachmentPriority)
            .ThenByDescending(GetAttachmentTimestamp)
            .ThenBy(a => a.RelativePath ?? a.FileName, StringComparer.OrdinalIgnoreCase)
            .ToList();

        List<TaskAttachment> orderedReview = review
            .OrderByDescending(GetAttachmentTimestamp)
            .ThenBy(a => a.RelativePath ?? a.FileName, StringComparer.OrdinalIgnoreCase)
            .ToList();

        List<TaskAttachment> guaranteedReviews = orderedReview.Take(MAX_PROMPT_REVIEW_ATTACHMENTS).ToList();
        int nonReviewTake = Math.Min(orderedNonReview.Count, MAX_PROMPT_ATTACHMENTS - guaranteedReviews.Count);

        List<TaskAttachment> selected = new(MAX_PROMPT_ATTACHMENTS);
        selected.AddRange(orderedNonReview.Take(nonReviewTake));
        selected.AddRange(guaranteedReviews);

        if (selected.Count < MAX_PROMPT_ATTACHMENTS && orderedReview.Count > guaranteedReviews.Count)
        {
            selected.AddRange(orderedReview.Skip(guaranteedReviews.Count).Take(MAX_PROMPT_ATTACHMENTS - selected.Count));
        }

        return selected;
    }

    private static void AppendTagHintsAndPrerequisites(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        HarnessPromptProfile profile,
        IReadOnlyList<string>? tagPromptHints)
    {
        if (tagPromptHints is not null && tagPromptHints.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 工单类型附加指引");
            foreach (string hint in tagPromptHints)
            {
                sb.AppendLine($"- {hint}");
            }
        }

        if (detail.Prerequisites.Count > 0)
        {
            AppendPrerequisiteHandoffsSection(sb, detail.Prerequisites, profile);
        }
    }

    private static void AppendStorageAndWorkspaceFilesSection(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool compactRelativePaths = false)
    {
        if (string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            return;
        }

        sb.AppendLine();
        if (compactRelativePaths)
        {
            string normalizedStorageDir = detail.StorageDirPath.Trim().Replace('\\', '/');
            sb.AppendLine($"- **存储目录**：`{normalizedStorageDir}`（工单存储空间，独立于代码工作区、归档保留，可用 `agentboard file` 或文件工具读写相对路径文档与 `./assets/` 图片）。");
        }
        else
        {
            sb.AppendLine($"- **工单存储空间**：`{detail.StorageDirPath}`（独立于代码工作区、归档保留，可用 `agentboard file` 或文件工具读写相对路径文档与 `./assets/` 图片）。");
        }

        List<TaskStorageFileInfo> unshownFiles = GetVisibleUnshownWorkspaceFiles(detail);
        if (unshownFiles.Count == 0)
        {
            return;
        }

        List<TaskStorageFileInfo> selectedFiles = SelectWorkspaceFilesForPrompt(unshownFiles);
        foreach (TaskStorageFileInfo file in selectedFiles)
        {
            string roleBadge = file.Role switch
            {
                "walkthrough" => "Walkthrough",
                "plan" => "方案文档",
                "markdown" => "Markdown",
                "image" => "图片",
                "text" => "文本",
                _ => "文件"
            };
            string captionPart = string.IsNullOrWhiteSpace(file.Caption) ? string.Empty : $"（{file.Caption}）";
            if (compactRelativePaths)
            {
                string displayPath = ResolveCompactDisplayPath(file.StoragePath, detail.StorageDirPath, file.RelativePath, file.FileName);
                sb.AppendLine($"  - [{roleBadge}] `{displayPath}`（{FormatFileSize(file.SizeBytes)}）{captionPart}");
            }
            else
            {
                sb.AppendLine($"  - [{roleBadge}] `{file.RelativePath}`（{FormatFileSize(file.SizeBytes)}）{captionPart} — `{file.StoragePath}`");
            }
        }

        int hiddenCount = unshownFiles.Count - selectedFiles.Count;
        if (hiddenCount > 0)
        {
            string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
            sb.AppendLine($"  - ... 另有 {hiddenCount} 个存储文件已折叠（可用 `agentboard file list{ctxFlags}` 查看完整清单）。");
        }
    }

    private static string BuildStorageAndWorkspaceFilesBlock(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool folded,
        bool compactRelativePaths = false)
    {
        if (string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            return string.Empty;
        }

        StringBuilder sb = new();
        if (folded)
        {
            sb.AppendLine();
            if (compactRelativePaths)
            {
                string normalizedStorageDir = detail.StorageDirPath.Trim().Replace('\\', '/');
                sb.AppendLine($"- **存储目录**：`{normalizedStorageDir}`（工单存储空间，独立于代码工作区、归档保留，可用 `agentboard file` 或文件工具读写相对路径文档与 `./assets/` 图片）。");
            }
            else
            {
                sb.AppendLine($"- **工单存储空间**：`{detail.StorageDirPath}`（独立于代码工作区、归档保留，可用 `agentboard file` 或文件工具读写相对路径文档与 `./assets/` 图片）。");
            }
            List<TaskStorageFileInfo> unshownFiles = GetVisibleUnshownWorkspaceFiles(detail);
            if (unshownFiles.Count > 0)
            {
                string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
                sb.AppendLine($"  - （存储文件清单共 {unshownFiles.Count} 项已按 32 KB 预算折叠，可用 `agentboard file list{ctxFlags}` 查看）");
            }
            return sb.ToString();
        }

        AppendStorageAndWorkspaceFilesSection(sb, detail, config, profile, compactRelativePaths);
        return sb.ToString();
    }

    private static string BuildUnifiedStorageAndAttachmentsBlock(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool shouldShowStorage,
        bool foldWorkspaceFiles,
        bool foldAttachments,
        bool compactRelativePaths)
    {
        List<TaskAttachment> visibleAttachments = detail.Attachments
            .Where(a => !IsInternalStorageArtifact(a.RelativePath, a.FileName))
            .ToList();
        List<TaskStorageFileInfo> unshownFiles = shouldShowStorage
            ? GetVisibleUnshownWorkspaceFiles(detail)
            : [];

        bool hasStorageDir = !string.IsNullOrWhiteSpace(detail.StorageDirPath);
        if (visibleAttachments.Count == 0 && !shouldShowStorage)
        {
            return string.Empty;
        }

        StringBuilder sb = new();
        sb.AppendLine();
        sb.AppendLine("## 工单存储与附件");
        if (hasStorageDir)
        {
            string normalizedStorageDir = detail.StorageDirPath!.Trim().Replace('\\', '/');
            sb.AppendLine($"- 存储目录：`{normalizedStorageDir}`（独立于代码工作区；用{FormatFileReadToolInline(profile)}或 `agentboard file` 按相对路径读写，绝对路径条目直接读取）");
        }
        else if (visibleAttachments.Count > 0)
        {
            sb.AppendLine($"- 请使用{FormatFileReadToolDescription(profile)}读取对应路径：");
        }

        if (visibleAttachments.Count > 0)
        {
            if (foldAttachments)
            {
                string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
                sb.AppendLine($"- **工单附件与参考图**：共 {visibleAttachments.Count} 项（已按 32 KB 预算折叠，可用 `agentboard file list{ctxFlags}` 查看完整清单）。");
            }
            else
            {
                IReadOnlyList<TaskAttachment> selected = SelectAttachmentsForPrompt(visibleAttachments);
                foreach (TaskAttachment att in selected)
                {
                    string kindTag = att.IsImage ? "图片" : "文件";
                    string displayPath = compactRelativePaths
                        ? ResolveCompactDisplayPath(att.StoragePath, detail.StorageDirPath, att.RelativePath, att.FileName)
                        : (att.StoragePath ?? att.RelativePath ?? att.FileName);
                    string captionPart = string.IsNullOrWhiteSpace(att.Caption) ? string.Empty : $"（{att.Caption}）";
                    bool pathIncludesFileName = string.IsNullOrWhiteSpace(att.FileName)
                        || displayPath.Equals(att.FileName, StringComparison.OrdinalIgnoreCase)
                        || displayPath.EndsWith("/" + att.FileName, StringComparison.OrdinalIgnoreCase);
                    if (pathIncludesFileName)
                    {
                        sb.AppendLine($"- [{kindTag}] `{displayPath}`（{FormatFileSize(att.SizeBytes)}）{captionPart}");
                    }
                    else
                    {
                        sb.AppendLine($"- [{kindTag}] `{att.FileName}`（{FormatFileSize(att.SizeBytes)}）{captionPart} — `{displayPath}`");
                    }
                }

                int hiddenAttCount = visibleAttachments.Count - selected.Count;
                if (hiddenAttCount > 0)
                {
                    string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
                    sb.AppendLine($"- ... 另有 {hiddenAttCount} 个附件已折叠（可用 `agentboard file list{ctxFlags}` 查看完整清单）。");
                }
            }
        }

        if (shouldShowStorage && unshownFiles.Count > 0)
        {
            if (foldWorkspaceFiles)
            {
                string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
                sb.AppendLine($"  - （存储文件清单共 {unshownFiles.Count} 项已按 32 KB 预算折叠，可用 `agentboard file list{ctxFlags}` 查看）");
            }
            else
            {
                List<TaskStorageFileInfo> selectedFiles = SelectWorkspaceFilesForPrompt(unshownFiles);
                foreach (TaskStorageFileInfo file in selectedFiles)
                {
                    string roleBadge = file.Role switch
                    {
                        "walkthrough" => "Walkthrough",
                        "plan" => "方案文档",
                        "markdown" => "Markdown",
                        "image" => "图片",
                        "text" => "文本",
                        _ => "文件"
                    };
                    string captionPart = string.IsNullOrWhiteSpace(file.Caption) ? string.Empty : $"（{file.Caption}）";
                    string displayPath = compactRelativePaths
                        ? ResolveCompactDisplayPath(file.StoragePath, detail.StorageDirPath, file.RelativePath, file.FileName)
                        : file.RelativePath;
                    sb.AppendLine($"  - [{roleBadge}] `{displayPath}`（{FormatFileSize(file.SizeBytes)}）{captionPart}");
                }

                int hiddenWsCount = unshownFiles.Count - selectedFiles.Count;
                if (hiddenWsCount > 0)
                {
                    string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
                    sb.AppendLine($"  - ... 另有 {hiddenWsCount} 个存储文件已折叠（可用 `agentboard file list{ctxFlags}` 查看完整清单）。");
                }
            }
        }

        return sb.ToString();
    }

    private static List<TaskStorageFileInfo> GetVisibleUnshownWorkspaceFiles(TaskDetailSnapshot detail)
    {
        HashSet<string> listedAttachmentIds = detail.Attachments.Select(a => a.Id).ToHashSet(StringComparer.Ordinal);
        return detail.WorkspaceFiles
            .Where(f => !IsInternalStorageArtifact(f.RelativePath, f.FileName))
            .Where(f => string.IsNullOrEmpty(f.AttachmentId) || !listedAttachmentIds.Contains(f.AttachmentId))
            .ToList();
    }

    private static List<TaskStorageFileInfo> SelectWorkspaceFilesForPrompt(List<TaskStorageFileInfo> unshownFiles)
    {
        static int GetWorkspaceFilePriority(TaskStorageFileInfo file)
        {
            string fileName = !string.IsNullOrWhiteSpace(file.FileName)
                ? file.FileName
                : Path.GetFileName(file.RelativePath ?? string.Empty);

            if (string.Equals(file.Role, "walkthrough", StringComparison.OrdinalIgnoreCase) ||
                fileName.Equals(BoardCoreConsts.DEFAULT_WALKTHROUGH_FILE_NAME, StringComparison.OrdinalIgnoreCase))
            {
                return 0;
            }

            if (string.Equals(file.Role, "plan", StringComparison.OrdinalIgnoreCase) ||
                fileName.Equals(BoardCoreConsts.DEFAULT_PLAN_FILE_NAME, StringComparison.OrdinalIgnoreCase))
            {
                return 1;
            }

            if (fileName.Equals("HANDOFF_STATE.md", StringComparison.OrdinalIgnoreCase))
            {
                return 2;
            }

            if (IsReviewPath(file.RelativePath))
            {
                return 3;
            }

            return 4;
        }

        return unshownFiles
            .OrderBy(GetWorkspaceFilePriority)
            .ThenByDescending(f => f.UpdatedAtUtc)
            .ThenBy(f => f.RelativePath, StringComparer.OrdinalIgnoreCase)
            .Take(MAX_PROMPT_WORKSPACE_FILES)
            .ToList();
    }

    internal static bool IsInternalStorageArtifact(string? relativePath, string? fileName = null)
    {
        if (!string.IsNullOrWhiteSpace(relativePath))
        {
            string normalized = relativePath.Trim().Replace('\\', '/').TrimStart('/');
            while (normalized.StartsWith("./", StringComparison.Ordinal))
            {
                normalized = normalized[2..];
            }

            if (normalized.Equals(BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME, StringComparison.OrdinalIgnoreCase) ||
                normalized.StartsWith(BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME + "/", StringComparison.OrdinalIgnoreCase) ||
                normalized.Contains("/" + BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME + "/", StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }

            if (!normalized.Contains('/') && IsInternalDispatchRootFileName(normalized))
            {
                return true;
            }
        }
        else if (!string.IsNullOrWhiteSpace(fileName) && IsInternalDispatchRootFileName(fileName.Trim()))
        {
            return true;
        }

        return false;
    }

    private static bool IsInternalDispatchRootFileName(string name)
    {
        return name.Equals(BoardCoreConsts.DEFAULT_DISPATCH_CONTEXT_FILE_NAME, StringComparison.OrdinalIgnoreCase) ||
               (name.StartsWith("dispatch-prompt-", StringComparison.OrdinalIgnoreCase) &&
                name.EndsWith(".md", StringComparison.OrdinalIgnoreCase));
    }

    private static bool IsReviewPath(string? relativePath)
    {
        if (string.IsNullOrWhiteSpace(relativePath))
        {
            return false;
        }

        string normalized = relativePath.Trim().Replace('\\', '/').TrimStart('/');
        while (normalized.StartsWith("./", StringComparison.Ordinal))
        {
            normalized = normalized[2..];
        }

        return normalized.StartsWith("reviews/", StringComparison.OrdinalIgnoreCase) ||
               normalized.Contains("/reviews/", StringComparison.OrdinalIgnoreCase);
    }

    private static int MeasureTotalUtf8Bytes(
        string part1,
        string part2,
        string part3,
        string part4,
        string part5,
        string part6)
    {
        return Encoding.UTF8.GetByteCount(part1)
             + Encoding.UTF8.GetByteCount(part2)
             + Encoding.UTF8.GetByteCount(part3)
             + Encoding.UTF8.GetByteCount(part4)
             + Encoding.UTF8.GetByteCount(part5)
             + Encoding.UTF8.GetByteCount(part6);
    }

    /// <summary>
    /// 按条数与字节预算筛选工单信箱未读消息（优先保留最新消息并按时间正序返回），
    /// 供工作流派发与 Prompt 预算组装共享使用，确保“注入即消费”集合完全一致。
    /// </summary>
    public static IReadOnlyList<TaskMessage> SelectUnreadMessagesWithinBudget(
        IReadOnlyList<TaskMessage>? messages,
        int maxCount = 5,
        int maxBytes = 2048)
    {
        if (messages is null || messages.Count == 0)
        {
            return [];
        }

        List<TaskMessage> unread = messages
            .Where(m => m is not null && m.ReadAtUtc is null)
            .ToList();
        if (unread.Count == 0)
        {
            return [];
        }

        int effectiveMaxCount = Math.Max(1, maxCount);
        int effectiveMaxBytes = Math.Max(128, maxBytes);
        List<TaskMessage> pickedNewestFirst = new(Math.Min(unread.Count, effectiveMaxCount));
        int usedBytes = 0;

        for (int i = unread.Count - 1; i >= 0 && pickedNewestFirst.Count < effectiveMaxCount; i--)
        {
            TaskMessage msg = unread[i];
            int msgBytes = Encoding.UTF8.GetByteCount(msg.Content ?? string.Empty) + 64;
            if (pickedNewestFirst.Count > 0 && usedBytes + msgBytes > effectiveMaxBytes)
            {
                break;
            }

            pickedNewestFirst.Add(msg);
            usedBytes += msgBytes;
        }

        pickedNewestFirst.Reverse();
        return pickedNewestFirst;
    }

    private static void AppendUnreadMessagesSection(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool includeMessageAttachments,
        bool excludeSystemNotices = false)
    {
        List<TaskMessage> eligibleMessages = detail.Messages
            .Where(m => m is not null && m.ReadAtUtc is null)
            .Where(m => !(excludeSystemNotices && m.SenderRole == Enum_MessageSenderRole.System && m.Kind == Enum_MessageKind.Notice))
            .ToList();
        int totalUnreadCount = eligibleMessages.Count;
        if (totalUnreadCount == 0)
        {
            return;
        }

        IReadOnlyList<TaskMessage> selectedMessages = SelectUnreadMessagesWithinBudget(eligibleMessages);
        if (selectedMessages.Count == 0)
        {
            return;
        }

        sb.AppendLine();
        sb.AppendLine("## 工单信箱未读消息（启动时已附带）");
        int omittedCount = totalUnreadCount - selectedMessages.Count;
        if (omittedCount > 0)
        {
            string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
            sb.AppendLine($"- （较早的 {omittedCount} 条未读消息已折叠，可用 `agentboard msg list{ctxFlags}` 查看完整信箱）");
        }

        foreach (TaskMessage msg in selectedMessages)
        {
            string sender = msg.SenderRole == Enum_MessageSenderRole.User
                ? "用户"
                : msg.FromTaskId.HasValue ? $"工单 #{msg.FromTaskId.Value}" : msg.SenderRole.ToString();
            string contentText = string.IsNullOrWhiteSpace(msg.Content) ? "（仅附带附件）" : msg.Content;
            sb.AppendLine($"- [消息#{msg.Id}][{msg.Kind}][{sender}] {contentText}");
            if (includeMessageAttachments)
            {
                foreach (TaskAttachment att in msg.Attachments)
                {
                    string kindTag = att.IsImage ? "图片" : "文件";
                    sb.AppendLine($"  - 附件[{kindTag}] `{att.FileName}`（{FormatFileSize(att.SizeBytes)}）— `{att.StoragePath}`（用{FormatFileReadToolInline(profile)}读取）");
                }
            }
        }
    }

    private static string BuildUnreadMessagesBlock(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool includeMessageAttachments,
        bool folded,
        bool excludeSystemNotices = false)
    {
        int totalUnreadCount = detail.Messages
            .Count(m => m is not null && m.ReadAtUtc is null
                && !(excludeSystemNotices && m.SenderRole == Enum_MessageSenderRole.System && m.Kind == Enum_MessageKind.Notice));
        if (totalUnreadCount == 0)
        {
            return string.Empty;
        }

        StringBuilder sb = new();
        if (folded)
        {
            string ctxFlags = BuildCliContextFlags(detail.Task.Id, config.RepositoryId, profile);
            sb.AppendLine();
            sb.AppendLine($"- **工单信箱未读消息**：共 {totalUnreadCount} 条（已按 32 KB 预算折叠，可用 `agentboard msg list{ctxFlags}` 查看）。");
            return sb.ToString();
        }

        AppendUnreadMessagesSection(sb, detail, config, profile, includeMessageAttachments, excludeSystemNotices);
        return sb.ToString();
    }

    private static void AppendPlanOnlyInstructions(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        VcsCapabilities vcs,
        bool hasPreloadedContext = false)
    {
        TaskItem task = detail.Task;
        string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
        string startImplCmd = $"agentboard plan start{ctxFlags}";
        string testCmd = $"agentboard test run{ctxFlags} --wait";
        string submitCmd = $"agentboard submit{ctxFlags} -m \"...\"";
        string completeCmd = $"agentboard complete{ctxFlags} -m \"...\"";
        if (detail.Subtasks.Count > 0)
        {
            sb.AppendLine("## 全部子工单交付汇总");
            foreach (TaskItem sub in detail.Subtasks.OrderBy(item => item.Id))
            {
                string commitHash = !string.IsNullOrWhiteSpace(sub.MergedCommitHash)
                    ? sub.MergedCommitHash[..Math.Min(8, sub.MergedCommitHash.Length)]
                    : !string.IsNullOrWhiteSpace(sub.DeliveredBranchHash)
                        ? sub.DeliveredBranchHash[..Math.Min(8, sub.DeliveredBranchHash.Length)]
                        : "-";
                string verdictPart = sub.LatestReviewVerdict != Enum_ReviewVerdict.None
                    ? $" | 评审:{sub.LatestReviewVerdict}"
                    : string.Empty;
                string filesPart = FormatCompactSubtaskChangedFiles(sub.ChangedFiles);
                string storageIndex = $"task-storage/task-{sub.Id}";
                string summaryText = CompressSubtaskCompletionSummary(sub.CompletionSummary);
                sb.AppendLine($"- #{sub.Id}《{sub.Title}》[{sub.Status}] | `{commitHash}`{verdictPart} | {filesPart} | 索引:`{storageIndex}` | {summaryText}");
            }
            sb.AppendLine();

            bool requiresParentAudit = config.RequireParentAuditRound && detail.Subtasks.Any(s => s.Status != Enum_TaskStatus.Cancelled);
            if (requiresParentAudit)
            {
                AppendParentAuditInstructions(sb, detail, config, profile);
            }

            sb.AppendLine("## 执行要求（统筹父单自动收尾）");
            sb.AppendLine(requiresParentAudit
                ? "1. 全部子单已终结；须先完成上方独立审计并登记 `Passed`，再验收汇总并按需编写 Walkthrough。"
                : "1. 全部子单已终结；请按总目标验收成果并向用户简明汇报。");
            sb.AppendLine($"2. 无需改代码时直接执行 `{completeCmd}` 结束父单。");
            string nonGitNote = vcs.SupportsLocalCommit ? string.Empty : "（无需 `git` 命令）";
            sb.AppendLine($"3. 需改仓库文件时先执行 `{startImplCmd}` 获取隔离目录，改完执行 `{testCmd}` / `{submitCmd}`（服务端自动按范围提交并短路纯文档测试，勿终端裸跑全量测试）{nonGitNote}。");
            return;
        }

        string submitPlanCmd = $"agentboard plan submit{ctxFlags} -m \"...\" --doc plan.md --scopes \"...\"";
        sb.AppendLine("## 执行要求（仅制定方案模式）");
        sb.AppendLine(profile.SupportsReadOnlyLaunchMode && config.EnforceReadOnlyInPlanOnly
            ? "1. **只读出方案**（已启用只读保护与服务端树指纹强校验），严禁修改仓库源码。"
            : "1. **只读出方案**（服务端树指纹强校验），严禁修改仓库源码。");
        string preloadClause = hasPreloadedContext ? "优先复用预加载上下文与切片，避免全仓盲扫；" : string.Empty;
        sb.AppendLine($"2. {preloadClause}方案写清步骤、涉及文件（同步传 `--scopes`）、边界风险、**受本次修改影响的既有测试范围**与验证计划。");
        sb.AppendLine($"3. 完成后执行 `{submitPlanCmd}` 并停等审批；获批后执行 `{startImplCmd}` 进入开发交付。");
    }

    private static void AppendAutoImplementInstructions(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        string? worktreePath,
        string? branchName,
        VcsCapabilities vcs,
        bool hasPreloadedContext = false)
    {
        string presetPart = config.VerifyPresets.Count > 0
            ? $"预设 {string.Join("/", config.VerifyPresets.Keys)}，"
            : string.Empty;
        bool asyncSubmitEligible = config.EnableAsyncSubmitVerification &&
            task.AutoMerge &&
            config.ReviewPolicy != Enum_ReviewPolicy.RequiredHuman;
        string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
        string runTestsCmd = $"agentboard test run{ctxFlags} --wait";
        string submitCmd = $"agentboard submit{ctxFlags} -m \"...\"";

        sb.AppendLine("## 执行要求");

        if (vcs.SupportsLocalCommit)
        {
            sb.AppendLine(vcs.UsesInPlaceWorkspace
                ? $"1. **工作区（原地局部备份模式）**：改 `{worktreePath}`（`{branchName}`）批准文件，勿切分支（范围提交由服务端托管）。"
                : $"1. **工作区**：仅在 `{worktreePath}`（`{branchName}`）开发，严禁改动主目录 `{config.RepositoryRoot}`（范围提交由服务端托管）。");
        }
        else
        {
            sb.AppendLine(vcs.UsesInPlaceWorkspace
                ? $"1. **工作区（{vcs.VcsKind} 原地受影响文件备份模式）**：改 `{worktreePath}` 批准文件（无需 `git` 命令；扩范围先获批）。"
                : $"1. **工作区（{vcs.VcsKind} 隔离目录）**：仅在 `{worktreePath}` 开发，严禁改动主目录 `{config.RepositoryRoot}`（无需 `git` 命令）。");
        }

        sb.AppendLine("2. **旧测试**：改既有行为/接口须同步定位并更新受影响的旧测试（禁删或放宽断言）。");

        if (asyncSubmitEligible)
        {
            sb.AppendLine($"3. **Submit-and-Exit 异步交付**：改完直接 `{submitCmd}`（服务端自动按范围提交并后台验证交付），成功即结束。");
        }
        else if (task.AutoMerge)
        {
            string mergeTail = config.RequireWaitMergeAfterSubmit
                ? "（加 `--wait` 等合入）。"
                : config.ReviewPolicy == Enum_ReviewPolicy.Agent && config.IndependentDiffReview.Enabled
                    ? "（合入队列将自动拉起只读独立 Diff 审查）即结束。"
                    : config.ReviewPolicy == Enum_ReviewPolicy.Agent && config.AllowInlineSelfReviewOnSubmit
                        ? "（内联自检声明）即结束。"
                        : "即结束。";
            sb.AppendLine($"3. **测试与交卷**：先 `{runTestsCmd}`（{presetPart}自动按范围提交并短路纯文档测试，禁全量）；通过后 `{submitCmd}`{mergeTail}");
        }
        else
        {
            sb.AppendLine($"3. **测试与交卷（AutoMerge=false）**：先 `{runTestsCmd}`（{presetPart}自动按范围提交并短路纯文档测试）；通过后 `{submitCmd}` 校验并保留隔离目录。");
        }

        if (task.ParentTaskId.HasValue)
        {
            string expandCmd = $"agentboard scope expand{ctxFlags} --paths ... --reason ...";
            string waitCmd = $"agentboard collab wait{ctxFlags}";
            string blockCmd = $"agentboard block{ctxFlags}";
            sb.AppendLine($"4. **扩范围**：严禁跳过父单找人工；先 `{expandCmd}` 或问父单 `#{task.ParentTaskId.Value}` 并 `{waitCmd}`，无解 `{blockCmd}`。");
        }
        else
        {
            string blockCmd = $"agentboard block{ctxFlags} --reason \"...\"";
            sb.AppendLine($"4. **阻塞**：无法决断时 `{blockCmd}` 通知人工。");
        }

        if (hasPreloadedContext)
        {
            sb.AppendLine("5. **上下文复用**：基于预加载底稿/切片施工，严禁重复全仓探索或翻查已排除区域。");
        }
    }

    private static void AppendGovernanceSection(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool includeLegacySubmitHints = true)
    {
        bool needsHumanReviewHint = includeLegacySubmitHints && config.ReviewPolicy == Enum_ReviewPolicy.RequiredHuman;
        if (task.AllowedScopes.Count == 0 &&
            config.ScopeEnforcement != Enum_ScopeEnforcementMode.RequireScope &&
            !needsHumanReviewHint)
        {
            return;
        }

        sb.AppendLine();
        sb.AppendLine("## 批准修改范围与治理约束");
        if (task.AllowedScopes.Count > 0)
        {
            const int maxScopePreview = 20;
            sb.AppendLine($"- **仅允许修改以下范围（Scope Rev.{task.CurrentScopeRevision}）**：");
            foreach (string scope in task.AllowedScopes.Take(maxScopePreview))
            {
                sb.AppendLine($"  - `{scope}`");
            }
            if (task.AllowedScopes.Count > maxScopePreview)
            {
                sb.AppendLine($"  - ... 等共 {task.AllowedScopes.Count} 项");
            }

            string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
            string expandCmd = $"agentboard scope expand{ctxFlags} --paths \"...\" --reason \"...\"";
            string waitTail = includeLegacySubmitHints && task.ParentTaskId.HasValue
                ? $"；待审批时执行 `agentboard collab wait{ctxFlags}` 等待父单 `#{task.ParentTaskId.Value}` 裁决。"
                : "。";
            sb.AppendLine($"- 严禁越界强改；扩范围执行 `{expandCmd}`{waitTail}");
        }
        else if (config.ScopeEnforcement == Enum_ScopeEnforcementMode.RequireScope)
        {
            sb.AppendLine("- **强制范围校验（RequireScope）**：修改代码前须通过方案审批或 `agentboard scope expand` 获得批准路径。");
        }

        if (needsHumanReviewHint)
        {
            sb.AppendLine("- **人工审阅门禁（ReviewPolicy=RequiredHuman）**：提交交付前须由人工完成代码审阅记录。");
        }
    }

    private static void AppendWorkflowGovernanceScopesOnly(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config)
    {
        if (task.AllowedScopes.Count == 0 &&
            config.ScopeEnforcement != Enum_ScopeEnforcementMode.RequireScope)
        {
            return;
        }

        sb.AppendLine();
        sb.AppendLine("## 批准修改范围与治理约束");
        if (task.AllowedScopes.Count > 0)
        {
            const int maxScopePreview = 20;
            sb.AppendLine($"- **批准范围（Scope Rev.{task.CurrentScopeRevision}）**：");
            foreach (string scope in task.AllowedScopes.Take(maxScopePreview))
            {
                sb.AppendLine($"  - `{scope}`");
            }
            if (task.AllowedScopes.Count > maxScopePreview)
            {
                sb.AppendLine($"  - ... 等共 {task.AllowedScopes.Count} 项");
            }
        }
        else if (config.ScopeEnforcement == Enum_ScopeEnforcementMode.RequireScope)
        {
            sb.AppendLine("- **强制范围校验（RequireScope）**：代码改动须处于已批准路径范围内。");
        }
    }

    private static void AppendParentReferenceFiles(StringBuilder sb, ParentContextSnapshot parentCtx, HarnessPromptProfile profile)
    {
        if (parentCtx.ReferenceFiles.Count == 0)
        {
            return;
        }

        sb.AppendLine($"- 父单参考文档/图片（用{FormatFileReadToolInline(profile)}按需读取）：");
        foreach (TaskStorageFileInfo file in parentCtx.ReferenceFiles)
        {
            string captionPart = string.IsNullOrWhiteSpace(file.Caption) ? string.Empty : $"（{file.Caption}）";
            sb.AppendLine($"  - `{file.RelativePath}`（{FormatFileSize(file.SizeBytes)}）{captionPart} — `{file.StoragePath}`");
        }
    }

    private static void AppendHydratedContextSection(
        StringBuilder sb,
        HydratedContextPack pack,
        HarnessPromptProfile profile)
    {
        sb.AppendLine();
        sb.AppendLine("## 预水合代码上下文（基于最新工作区实时切片）");
        if (pack.Snippets.Count > 0)
        {
            bool allIndexOnly = pack.Snippets.All(s => s.IsIndexOnly);
            sb.AppendLine(allIndexOnly
                ? $"- 共 {pack.Snippets.Count} 项索引（{FormatFileSize(pack.TotalBytes)}，按行号用{FormatFileReadToolInline(profile)}精准读取）："
                : $"- 共 {pack.Snippets.Count} 段（{FormatFileSize(pack.TotalBytes)}），可直接作为修改基准：");
            foreach (HydratedContextSnippet snippet in pack.Snippets)
            {
                if (snippet.IsIndexOnly)
                {
                    string symSuffix = string.IsNullOrWhiteSpace(snippet.SymbolName) ? string.Empty : $"#{snippet.SymbolName}";
                    string notePart = string.IsNullOrWhiteSpace(snippet.Note) ? string.Empty : $" — {snippet.Note}";
                    sb.AppendLine($"- `{snippet.RelativePath}{symSuffix}` {snippet.Content}{notePart}");
                }
                else
                {
                    string symbolPart = string.IsNullOrWhiteSpace(snippet.SymbolName) ? string.Empty : $"，符号：`{snippet.SymbolName}`";
                    string truncatedPart = snippet.Truncated ? "，已截断" : string.Empty;
                    string notePart = string.IsNullOrWhiteSpace(snippet.Note) ? string.Empty : $" — {snippet.Note}";
                    sb.AppendLine();
                    sb.AppendLine($"### `{snippet.RelativePath}`（L{snippet.StartLine}-L{snippet.EndLine} / 共 {snippet.TotalFileLines} 行{symbolPart}{truncatedPart}）{notePart}");
                    sb.AppendLine($"```{snippet.Language}");
                    sb.AppendLine(snippet.Content);
                    sb.AppendLine("```");
                }
            }
        }

        if (!string.IsNullOrWhiteSpace(pack.DiskPackPath))
        {
            sb.AppendLine();
            sb.AppendLine($"- **完整上下文磁盘包**：`{pack.DiskPackPath}`（{FormatFileSize(pack.DiskPackBytes)}，未截断源码请用{FormatFileReadToolInline(profile)}分段读取）。");
        }

        if (pack.DeferredRefs.Count > 0)
        {
            List<DeferredContextRef> directoryRefs = [];
            List<DeferredContextRef> otherRefs = [];
            foreach (DeferredContextRef item in pack.DeferredRefs)
            {
                if (TaskContextHydrator.IsDirectoryDeferredRef(item))
                {
                    directoryRefs.Add(item);
                }
                else
                {
                    otherRefs.Add(item);
                }
            }

            if (directoryRefs.Count > 0)
            {
                sb.AppendLine();
                foreach (DeferredContextRef dirRef in directoryRefs)
                {
                    string displayPath = string.IsNullOrWhiteSpace(dirRef.RelativePath) ? dirRef.OriginalRef : dirRef.RelativePath;
                    string notePart = string.IsNullOrWhiteSpace(dirRef.Note) ? string.Empty : $"（{dirRef.Note}）";
                    sb.AppendLine($"- 目录参考：`{displayPath}`{notePart}（目录本身不全文内联，请按需读取其中目标文件）");
                }
            }

            if (otherRefs.Count > 0)
            {
                sb.AppendLine();
                sb.AppendLine($"- 未内联锚点（按需用{FormatFileReadToolInline(profile)}定点读取）：");
                foreach (DeferredContextRef item in otherRefs)
                {
                    string notePart = string.IsNullOrWhiteSpace(item.Note) ? string.Empty : $"（{item.Note}）";
                    sb.AppendLine($"  - `{item.OriginalRef}`{notePart} — {item.Reason}");
                }
            }
        }
    }

    private static string BuildPrerequisiteHandoffsBlock(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool folded,
        bool compactOneLine = false)
    {
        if (detail.Prerequisites.Count == 0)
        {
            return string.Empty;
        }

        StringBuilder sb = new();
        if (folded)
        {
            const int maxIdPreview = 8;
            string idPreview = string.Join("、", detail.Prerequisites.Take(maxIdPreview).Select(p => $"#{p.TaskId}"));
            string suffix = detail.Prerequisites.Count > maxIdPreview ? $" 等共 {detail.Prerequisites.Count} 个" : string.Empty;
            string repoFlag = BuildCliRepoFlag(config.RepositoryId, profile);
            sb.AppendLine();
            sb.AppendLine($"- **前置已完成工单交付记录**：{idPreview}{suffix}（已按 32 KB 预算折叠，请按需用 `agentboard task get <id>{repoFlag}` 查看交付摘要与改动文件）。");
            return sb.ToString();
        }

        if (compactOneLine)
        {
            AppendCompactPrerequisiteHandoffsSection(sb, detail.Prerequisites);
        }
        else
        {
            AppendPrerequisiteHandoffsSection(sb, detail.Prerequisites, profile);
        }
        return sb.ToString();
    }

    private static void AppendCompactPrerequisiteHandoffsSection(
        StringBuilder sb,
        IReadOnlyList<PrerequisiteHandoff> prerequisites)
    {
        sb.AppendLine();
        sb.AppendLine("## 前置已完成工单交付记录");
        foreach (PrerequisiteHandoff pre in prerequisites)
        {
            string shortCommit = string.IsNullOrWhiteSpace(pre.MergedCommitHash)
                ? "无"
                : pre.MergedCommitHash[..Math.Min(8, pre.MergedCommitHash.Length)];
            string mainDir = ResolvePrimaryChangedDirectory(pre.ChangedFiles);
            string dirPart = string.IsNullOrEmpty(mainDir) ? string.Empty : $" | 主目录：{mainDir}";
            string reviewPart = string.Empty;
            if (!string.IsNullOrWhiteSpace(pre.ReviewSummary))
            {
                string brief = SanitizePrerequisiteReviewSummary(pre.ReviewSummary);
                if (brief.Length > 120)
                {
                    brief = brief[..120] + "…";
                }
                if (!string.IsNullOrEmpty(brief))
                {
                    reviewPart = $" | 审查：{brief}";
                }
            }
            sb.AppendLine($"- #{pre.TaskId}《{pre.Title}》| {shortCommit} | {pre.ChangedFiles.Count} 文件{dirPart}{reviewPart}");
        }
    }

    private static string SanitizePrerequisiteReviewSummary(string reviewSummary)
    {
        string normalized = reviewSummary.Replace("\r\n", " ").Replace('\n', ' ').Trim();
        string cleaned = InternalWorkflowReviewerRegex.Replace(normalized, string.Empty).Trim();
        return cleaned;
    }

    private static string FormatCompactSubtaskChangedFiles(IReadOnlyList<string>? changedFiles)
    {
        if (changedFiles is null || changedFiles.Count == 0)
        {
            return "0 文件";
        }

        if (changedFiles.Count <= 5)
        {
            string inlineAll = string.Join("、", changedFiles.Select(f => $"`{f}`"));
            return $"{changedFiles.Count} 文件：{inlineAll}";
        }

        string top3 = string.Join("、", changedFiles.Take(3).Select(f => $"`{f}`"));
        return $"{changedFiles.Count} 文件：{top3} 等共 {changedFiles.Count} 个文件";
    }

    private static string CompressSubtaskCompletionSummary(string? summary)
    {
        if (string.IsNullOrWhiteSpace(summary))
        {
            return "已完成";
        }

        string singleLine = string.Join(
            ' ',
            summary.Replace("\r\n", " ").Replace('\n', ' ').Split(' ', StringSplitOptions.RemoveEmptyEntries));
        const int maxChars = 140;
        return singleLine.Length > maxChars ? singleLine[..maxChars] + "…" : singleLine;
    }

    private static string ResolvePrimaryChangedDirectory(IReadOnlyList<string>? changedFiles)
    {
        if (changedFiles is null || changedFiles.Count == 0)
        {
            return string.Empty;
        }

        Dictionary<string, int> counts = new(StringComparer.OrdinalIgnoreCase);
        string? bestDir = null;
        int bestCount = 0;

        foreach (string rawPath in changedFiles)
        {
            if (string.IsNullOrWhiteSpace(rawPath))
            {
                continue;
            }

            string normalized = rawPath.Trim().Replace('\\', '/').TrimStart('/');
            int lastSlash = normalized.LastIndexOf('/');
            string dir = lastSlash > 0 ? normalized[..lastSlash] : ".";
            int nextCount = counts.TryGetValue(dir, out int existing) ? existing + 1 : 1;
            counts[dir] = nextCount;
            if (nextCount > bestCount)
            {
                bestCount = nextCount;
                bestDir = dir;
            }
        }

        return bestDir ?? string.Empty;
    }

    private static void AppendPrerequisiteHandoffsSection(
        StringBuilder sb,
        IReadOnlyList<PrerequisiteHandoff> prerequisites,
        HarnessPromptProfile profile)
    {
        sb.AppendLine();
        sb.AppendLine("## 前置已完成工单交付记录");
        foreach (PrerequisiteHandoff pre in prerequisites)
        {
            string hashPart = string.IsNullOrWhiteSpace(pre.MergedCommitHash)
                ? "无"
                : pre.MergedCommitHash[..Math.Min(12, pre.MergedCommitHash.Length)];
            sb.AppendLine($"- 工单 #{pre.TaskId}《{pre.Title}》（`{hashPart}`）：{pre.CompletionSummary ?? "已完成合入"}");
            if (pre.ChangedFiles.Count > 0)
            {
                const int maxPreviewFiles = 12;
                string filesPreview = string.Join("、", pre.ChangedFiles.Take(maxPreviewFiles).Select(f => $"`{f}`"));
                string suffix = pre.ChangedFiles.Count > maxPreviewFiles ? $" 等共 {pre.ChangedFiles.Count} 个文件" : string.Empty;
                sb.AppendLine($"  - 改动文件（{pre.ChangedFiles.Count}）：{filesPreview}{suffix}");
            }
            if (!string.IsNullOrWhiteSpace(pre.ReviewSummary))
            {
                string compactReview = SanitizePrerequisiteReviewSummary(pre.ReviewSummary);
                if (compactReview.Length > 240)
                {
                    compactReview = compactReview[..240] + "…";
                }
                sb.AppendLine($"  - 上游审查结论：{compactReview}");
            }
            if (!string.IsNullOrWhiteSpace(pre.WalkthroughAbsolutePath))
            {
                sb.AppendLine($"  - Walkthrough：`{pre.WalkthroughAbsolutePath}`（按需用{FormatFileReadToolInline(profile)}读取）");
            }
        }
    }

    private static void AppendCollaborationInstructions(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config,
        HarnessPromptProfile profile)
    {
        string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
        string repoFlag = BuildCliRepoFlag(config.RepositoryId, profile);
        sb.AppendLine();
        sb.AppendLine("## 跨工单协同（按需）");
        sb.AppendLine($"- 拆子单先 `agentboard task list --active{repoFlag}` 排冲突，再 `agentboard task create --parent {task.Id}{repoFlag}`；需等待时执行 `agentboard collab wait{ctxFlags} --targets <ids>`（自动释放槽位）。");
        sb.AppendLine($"- 查提交用 `agentboard task commits <id>{repoFlag}`；信箱协调执行 `agentboard msg send <id>{repoFlag}` / `agentboard msg list{ctxFlags}`（附件用{FormatFileReadToolInline(profile)}读取）。");
    }

    /// <summary>
    /// 为【人工参与】工单构建由人类手动拉起的 AI 协助会话提示词（用于调整上下游工单、修改计划、排查或反馈产物问题）。
    /// </summary>
    public static string BuildManualAssistPrompt(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        string? userInstruction,
        IReadOnlyList<string>? tagPromptHints = null,
        HarnessPromptProfile? promptProfile = null,
        HydratedContextPack? hydratedContext = null,
        VcsCapabilities? vcsCapabilities = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        VcsCapabilities vcs = ResolveEffectiveVcsCapabilities(vcsCapabilities, config);
        TaskItem task = detail.Task;
        ParentContextSnapshot? parentCtx = detail.ParentContext;
        bool hasSharedParentPrefix = parentCtx is not null && !string.IsNullOrWhiteSpace(parentCtx.SharedContextInlineContent);
        string repoFlag = BuildCliRepoFlag(config.RepositoryId, profile);
        string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);

        StringBuilder sb = new();
        if (hasSharedParentPrefix && parentCtx is not null)
        {
            AppendSharedParentPrefix(sb, parentCtx, config, profile);
        }

        sb.AppendLine($"你正在响应人类从【人工参与】工单 **#{task.Id}：{task.Title}** 手动拉起的 AI 协助会话（优先级：{task.Priority}，当前状态：{task.Status}）。");
        if (!hasSharedParentPrefix)
        {
            AppendRepositoryHeaderLine(sb, config, profile);
        }

        sb.AppendLine();
        sb.AppendLine("## 你的角色与硬边界");
        sb.AppendLine("- 本工单属于 **【人工参与（Manual）】** 关卡，不会由调度器自动执行，**严禁尝试直接将本工单标记完成**（`agentboard complete` 已被服务端拦截，最终确认完成由人类在看板界面点击完成）。");
        sb.AppendLine("- 你的职责是协助人类完成当前阶段的核查、决策或调整：例如审查前置工单产出、调整/新增/更新或撤销下游工单与执行计划、向关联工单发送反馈指令、或解答问题。");
        sb.AppendLine($"- 当前运行在仓库主目录（未分配隔离 Worktree）；如仅需编排/调整看板工单，请直接使用 `agentboard task list/get/create/update/cancel{repoFlag}` 与 `agentboard msg send <id>{repoFlag}`；若人类明确要求改动代码，请先确认改动意图与影响范围。");

        if (!string.IsNullOrWhiteSpace(userInstruction))
        {
            sb.AppendLine();
            sb.AppendLine("## 人类本次特别指示");
            sb.AppendLine(userInstruction.Trim());
        }

        bool showStorageSection = !string.IsNullOrWhiteSpace(detail.StorageDirPath) &&
            (detail.Attachments.Any(a => !IsInternalStorageArtifact(a.RelativePath, a.FileName)) ||
             detail.WorkspaceFiles.Any(f => !IsInternalStorageArtifact(f.RelativePath, f.FileName)));
        AppendCommonContextSections(
            sb,
            detail,
            config,
            profile,
            hasSharedParentPrefix,
            hydratedContext,
            tagPromptHints,
            includeLegacySubmitHints: false,
            showStorageSection: showStorageSection,
            shouldPromptWalkthrough: false,
            includeMessageAttachments: true);

        if (detail.Dependents.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 下游依赖工单（等待本人工工单完成解锁）");
            foreach (TaskItem dep in detail.Dependents.OrderBy(d => d.Id))
            {
                string modeTag = dep.ExecutionMode.ToString();
                sb.AppendLine($"- 工单 #{dep.Id}《{dep.Title}》[{dep.Status} / {modeTag} / P{dep.Priority}]");
            }
            sb.AppendLine($"- 如需调整下游工单，可使用 `agentboard task get <id>{repoFlag}` 查看详情，或 `agentboard task update <id>{repoFlag} ...` / `agentboard task create{repoFlag} ...` 进行编排。");
        }

        if (detail.Subtasks.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 名下子工单");
            foreach (TaskItem sub in detail.Subtasks.OrderBy(s => s.Id))
            {
                string summaryText = string.IsNullOrWhiteSpace(sub.CompletionSummary) ? string.Empty : $"：{sub.CompletionSummary}";
                sb.AppendLine($"- 子工单 #{sub.Id}《{sub.Title}》[{sub.Status} / {sub.ExecutionMode}]{summaryText}");
            }
        }

        sb.AppendLine();
        sb.AppendLine("## 常用协作命令");
        sb.AppendLine($"- 查看活跃工单：`agentboard task list --active{repoFlag}`");
        sb.AppendLine($"- 查看前置/下游工单提交：`agentboard task commits <id>{repoFlag}`");
        sb.AppendLine($"- 查看或回复本单信箱：`agentboard msg list{ctxFlags}` / `agentboard msg send <id>{repoFlag} --content \"...\"`");
        sb.AppendLine($"- 仓库 VCS 模式：`{vcs.VcsKind}`（主分支 `{config.BaseBranch}`）。请先直接响应人类需求，完成后汇报清楚结果，由人类决定何时在看板点击「确认完成」。");

        return sb.ToString().Trim();
    }

    private static void AppendParentAuditInstructions(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile)
    {
        TaskItem task = detail.Task;
        string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
        string auditRunCmd = $"agentboard audit run{ctxFlags}";
        string auditRecordCmd = $"agentboard audit record{ctxFlags} --verdict Passed";
        string planStartCmd = $"agentboard plan start{ctxFlags}";
        string testRunCmd = $"agentboard test run{ctxFlags} --wait";
        string auditGuidance = string.IsNullOrWhiteSpace(profile.AuditSubagentGuidance)
            ? HarnessPromptProfile.Generic.AuditSubagentGuidance
            : profile.AuditSubagentGuidance.Trim();

        string trimmedAuditGuidance = auditGuidance.TrimEnd('。', '.');
        sb.AppendLine("## 父单验收前独立审计轮次（强制门禁）");
        sb.AppendLine($"1. **优先托管只读审计**：执行 `{auditRunCmd}`（服务端按 VCS 中立 Diff 自动执行，零 `git` 依赖）；降级手工审计时须每轮{trimmedAuditGuidance}，再执行 `{auditRecordCmd}`。");
        string capRuleText = config.ParentAuditAutoConvergeAtCap
            ? "达上限轮仅真 `[P0]` 阻塞并转 `Blocked` 升级人工，非 `[P0]` 自动降级 `[Nit]` 放行 `Passed`（若涉及视觉资产且启用视觉防放水则禁用终轮自动收敛）。"
            : "当前仓库已禁用终轮自动收敛（`ParentAuditAutoConvergeAtCap=false`），达上限轮若仍存在未解 `[P0]`/`[P1]` 阻塞项将直接熔断升级人工拍板，严禁放水。";
        sb.AppendLine($"2. **分轮次收敛（`MaxParentAuditRounds={config.MaxParentAuditRounds}`）**：R1 全量核查集成回归、清理技术债与不干净的程序边界（`[P0]`/`[P1]` 阻塞，`[P2]`/`[Nit]` 不阻塞）；R2 增量复核上轮阻塞项与新回归；{capRuleText}");
        if (config.VisualAudit?.RequireVisualEvidenceInTaskStorage == true)
        {
            sb.AppendLine($"   - **视觉证据门禁已开启**：若改动命中视觉/渲染资产，须先运行渲染出图工具并通过 `agentboard file upload{ctxFlags} --file <图片路径>` 上传实机渲染图板，否则托管审计将拦截放行。");
        }
        sb.AppendLine($"3. **分流整改与复审**：审计返回 `NeedsChanges` 时，若阻塞缺陷明确归属单个已合入子单（如模型精修、功能逻辑或视觉返工），**优先执行 `agentboard task reopen <childId> --from-task-id {task.Id} --reason \"<整改要点>\"`** 原单打回该子单（系统将优先热续跑原子单会话、保留原上下文并自动让父单回退 `Blocked` 等待子单重新交付）；仅当属于跨子单微小集成胶水收口时，才经 `{planStartCmd}` 获取隔离目录就地修补并走 `{testRunCmd}` 托管队列后再复审，达成 `Passed` 方可收尾关闭。");
        if (detail.Governance is { ParentAuditRoundCount: > 0 } govSummary)
        {
            string preview = govSummary.LatestParentAuditFindings.Count > 0
                ? $"；遗留：{string.Join("；", govSummary.LatestParentAuditFindings.Take(4))}"
                : string.Empty;
            sb.AppendLine($"4. **当前审计进度**：已完成第 {govSummary.ParentAuditRoundCount}/{config.MaxParentAuditRounds} 轮（结论 `{govSummary.LatestParentAuditVerdict}`，阻塞 {govSummary.LatestParentAuditBlockingCount} 项{preview}），继续执行 `{auditRunCmd}` 增量复审。");
        }
        sb.AppendLine();
    }

    private static void AppendReopenContextSection(
        StringBuilder sb,
        TaskItem task,
        string? worktreePath,
        string? branchName,
        VcsCapabilities vcs)
    {
        if (task.ReopenCount <= 0 || string.IsNullOrWhiteSpace(task.ReopenReason))
        {
            return;
        }

        sb.AppendLine();
        sb.AppendLine($"## 🔁 原单重开返工（Reopen #{task.ReopenCount}）");
        sb.AppendLine($"- **返工原因 / 审计阻塞项**：{task.ReopenReason.Trim()}");
        if (task.PreviousMergedCommits.Count > 0)
        {
            string commits = string.Join(", ", task.PreviousMergedCommits.TakeLast(3).Select(c => $"`{FormatShortCommit(c)}`"));
            sb.AppendLine($"- **历史已合入基线**：{commits}（已合入最新主干；本次返工基于最新主干增量精修）");
        }
        if (!string.IsNullOrWhiteSpace(worktreePath))
        {
            string branchPart = vcs.SupportsLocalCommit && !string.IsNullOrWhiteSpace(branchName)
                ? $"（分支 `{branchName}`）"
                : string.Empty;
            sb.AppendLine($"- **新隔离工作区**：`{worktreePath}`{branchPart}（严禁修改旧路径或主仓库目录）");
        }
        if (!string.IsNullOrWhiteSpace(task.CompletionSummary))
        {
            sb.AppendLine($"- **上轮交付摘要**：{task.CompletionSummary.Trim()}");
        }
    }

    public static string BuildReopenResumePrompt(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        string? worktreePath,
        string? branchName,
        HarnessPromptProfile? promptProfile = null,
        VcsCapabilities? vcsCapabilities = null,
        IReadOnlyList<TaskMessage>? unreadMessages = null,
        string? launchSteeringMd = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        VcsCapabilities vcs = ResolveEffectiveVcsCapabilities(vcsCapabilities, config);
        TaskItem task = detail.Task;
        string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
        string testCmd = $"agentboard test run{ctxFlags} --wait";
        string submitCmd = task.AutoMerge
            ? $"agentboard submit{ctxFlags} --auto-merge true --summary \"<返工交付摘要>\""
            : $"agentboard submit{ctxFlags} --summary \"<返工交付摘要>\"";

        StringBuilder sb = new();
        sb.AppendLine($"[AgentBoard 原单重开返工 #{Math.Max(1, task.ReopenCount)}] 工单 **#{task.Id}：{task.Title}**");
        sb.AppendLine("你此前已完成本工单并合入主干，现因父单审计或人工验收打回需要原地精修；系统已复用你原本的完整上下文热续跑本会话。");
        sb.AppendLine();
        sb.AppendLine("## 1. 返工目标与新工作区（务必切换目录）");
        if (!string.IsNullOrWhiteSpace(task.ReopenReason))
        {
            sb.AppendLine($"- **打回原因 / 整改要求**：{task.ReopenReason.Trim()}");
        }
        if (task.PreviousMergedCommits.Count > 0)
        {
            string commits = string.Join(", ", task.PreviousMergedCommits.TakeLast(3).Select(c => $"`{FormatShortCommit(c)}`"));
            sb.AppendLine($"- **历史已合入提交**：{commits}（已包含在当前最新主干中）");
        }
        if (!string.IsNullOrWhiteSpace(worktreePath))
        {
            string branchPart = vcs.SupportsLocalCommit && !string.IsNullOrWhiteSpace(branchName)
                ? $"（新分支 `{branchName}`）"
                : string.Empty;
            sb.AppendLine($"- **⚠️ 新分配隔离工作区**：`{worktreePath}`{branchPart}");
            sb.AppendLine("  **必须切换到该新隔离目录执行后续全部代码/资产修改、测试与提交，严禁读写旧目录或主仓库目录！**");
        }
        if (task.AllowedScopes.Count > 0)
        {
            sb.AppendLine($"- **允许修改范围（Scope Rev.{task.CurrentScopeRevision}）**：`{string.Join("`, `", task.AllowedScopes)}`（越界须 `agentboard scope expand{ctxFlags}`）");
        }

        if (unreadMessages is { Count: > 0 })
        {
            sb.AppendLine();
            sb.AppendLine("## 2. 未读返工指令与协调消息");
            foreach (TaskMessage msg in unreadMessages)
            {
                string sender = msg.SenderRole == Enum_MessageSenderRole.User
                    ? "用户"
                    : msg.FromTaskId.HasValue ? $"工单 #{msg.FromTaskId.Value}" : msg.SenderRole.ToString();
                sb.AppendLine($"- [#{msg.Id}][{sender}/{msg.Kind}] {msg.Content.Trim()}");
            }
        }

        if (!string.IsNullOrWhiteSpace(launchSteeringMd))
        {
            sb.AppendLine();
            sb.AppendLine(launchSteeringMd.Trim());
        }

        sb.AppendLine();
        sb.AppendLine("## 3. 验证与重新交付");
        if (vcs.SupportsLocalCommit)
        {
            sb.AppendLine("- 修改完毕后在**新隔离工作区**完成 `git commit`（不留未提交改动）；");
        }
        sb.AppendLine($"- 跑通托管测试队列：`{testCmd}`；");
        sb.AppendLine($"- 提交交付合入：`{submitCmd}`。");
        return sb.ToString().Trim();
    }

    private static string FormatShortCommit(string hash)
    {
        string trimmed = hash.Trim();
        return trimmed.Length <= 12 ? trimmed : trimmed[..12];
    }

    private static VcsCapabilities ResolveEffectiveVcsCapabilities(VcsCapabilities? vcsCapabilities, BoardProjectConfig? config)
    {
        if (vcsCapabilities is not null)
        {
            return vcsCapabilities;
        }

        return config?.VcsKind switch
        {
            Enum_VcsKind.Directory => VcsCapabilities.DirectoryDefault,
            Enum_VcsKind.Svn => VcsCapabilities.SvnDefault,
            _ => VcsCapabilities.GitDefault
        };
    }

    private static string FormatDeliveryMode(bool autoMerge, VcsCapabilities vcs)
    {
        if (autoMerge)
        {
            return vcs.UsesInPlaceWorkspace
                ? (vcs.SupportsLocalCommit ? "原地串行校验并合入主分支" : "原地备份校验并保留交付")
                : (vcs.SupportsLocalCommit ? "串行合并队列合入主分支" : "串行校验并原子写回主目录");
        }

        return vcs.UsesInPlaceWorkspace
            ? (vcs.SupportsLocalCommit ? "原地开发保留分支待验收" : "原地备份保留改动待验收")
            : (vcs.SupportsLocalCommit ? "保留任务分支待验收" : "保留隔离目录待验收");
    }

    private static string BuildCliContextFlags(long taskId, string? repoId, HarnessPromptProfile profile)
    {
        if (profile.SupportsPerSessionContextBinding)
        {
            return string.Empty;
        }

        string repoPart = string.IsNullOrWhiteSpace(repoId) ? string.Empty : $" --repo {repoId.Trim()}";
        return $" --task {taskId}{repoPart}";
    }

    private static string BuildCliRepoFlag(string? repoId, HarnessPromptProfile profile)
    {
        if (profile.SupportsPerSessionContextBinding || string.IsNullOrWhiteSpace(repoId))
        {
            return string.Empty;
        }

        return $" --repo {repoId.Trim()}";
    }

    private static string FormatFileReadToolDescription(HarnessPromptProfile profile)
    {
        string hint = string.IsNullOrWhiteSpace(profile.FileReadToolHint)
            ? AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC
            : profile.FileReadToolHint.Trim();
        return string.Equals(hint, AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC, StringComparison.Ordinal)
            ? hint
            : $"文件读取工具（如 `{hint}`）";
    }

    private static string FormatFileReadToolInline(HarnessPromptProfile profile)
    {
        string hint = string.IsNullOrWhiteSpace(profile.FileReadToolHint)
            ? AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC
            : profile.FileReadToolHint.Trim();
        return string.Equals(hint, AdapterConsts.PROMPT_FILE_READ_TOOL_GENERIC, StringComparison.Ordinal)
            ? hint
            : $" `{hint}` ";
    }

    private static string FormatFileSize(long sizeBytes)
    {
        if (sizeBytes < 1024)
        {
            return $"{sizeBytes} B";
        }
        if (sizeBytes < 1024 * 1024)
        {
            return $"{sizeBytes / 1024.0:F1} KB";
        }
        return $"{sizeBytes / (1024.0 * 1024.0):F2} MB";
    }
}
