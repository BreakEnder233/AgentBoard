using System.Text;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;

namespace AgentBoard.Adapters.Prompts;

public static class TaskPromptBuilder
{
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
        bool shouldShowStorage = !string.IsNullOrWhiteSpace(detail.StorageDirPath) &&
            (task.ExecutionMode == Enum_ExecutionMode.PlanOnly ||
             shouldPromptWalkthrough ||
             detail.Attachments.Count > 0 ||
             detail.WorkspaceFiles.Count > 0);

        string modeLabel = task.ExecutionMode == Enum_ExecutionMode.PlanOnly ? "PlanOnly" : "AutoImplement";
        string deliveryModeText = FormatDeliveryMode(task.AutoMerge, vcs);
        sb.AppendLine($"你正在执行看板工单 **#{task.Id}：{task.Title}**（优先级：{task.Priority}，模式：{modeLabel}，交付：{deliveryModeText}）。");
        if (!hasSharedParentPrefix)
        {
            AppendRepositoryHeaderLine(sb, config, profile);
        }

        AppendOptionalMetaLine(sb, detail, config, vcs, shouldPromptWalkthrough, requiresParentAudit);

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
    /// 治理/范围、预水合上下文、稳定工作流前缀；底部易变后缀区：WorkspaceFiles、未读消息、工作区边界、stepId 及步骤易变正文），
    /// 同时彻底剥离传统 PlanOnly / AutoImplement 的手工生命周期流转指令，由工作流引擎统一编排。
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
        string? readOnlyWorkingDir = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        VcsCapabilities vcs = ResolveEffectiveVcsCapabilities(vcsCapabilities, config);
        TaskItem task = detail.Task;
        ParentContextSnapshot? parentCtx = detail.ParentContext;
        bool hasSharedParentPrefix = parentCtx is not null && !string.IsNullOrWhiteSpace(parentCtx.SharedContextInlineContent);
        StringBuilder sb = new();

        // === 1. 顶部稳定前缀区（跨步骤字节级一致，最大化 Prompt Prefix Cache 命中）===
        if (hasSharedParentPrefix && parentCtx is not null)
        {
            AppendSharedParentPrefix(sb, parentCtx, config, profile);
        }

        sb.AppendLine($"你正在执行工作流工单 **#{task.Id}：{task.Title}**（Workflow：`{task.WorkflowId ?? "未指定"}`，优先级：{task.Priority}）。");
        if (!hasSharedParentPrefix)
        {
            AppendRepositoryHeaderLine(sb, config, profile);
        }

        AppendOptionalMetaLine(sb, detail, config, vcs, shouldPromptWalkthrough: false, requiresParentAudit: false);

        AppendWorkflowStableContextSections(
            sb,
            detail,
            config,
            profile,
            hasSharedParentPrefix,
            hydratedContext,
            tagPromptHints);

        if (!string.IsNullOrWhiteSpace(stableWorkflowPrefix))
        {
            sb.AppendLine();
            sb.AppendLine(stableWorkflowPrefix.Trim());
        }

        // === 2. 底部易变后缀区（WorkspaceFiles / 未读消息 / 工作区边界 / stepId / 步骤正文）===
        bool isReadOnlyStep = string.Equals(workspaceMode, "read_only", StringComparison.OrdinalIgnoreCase) ||
                              string.Equals(workspaceMode, "readonly", StringComparison.OrdinalIgnoreCase) ||
                              string.IsNullOrWhiteSpace(worktreePath);
        bool shouldShowStorage = !string.IsNullOrWhiteSpace(detail.StorageDirPath) &&
            (isReadOnlyStep || detail.Attachments.Count > 0 || detail.WorkspaceFiles.Count > 0);

        if (shouldShowStorage)
        {
            AppendStorageAndWorkspaceFilesSection(sb, detail);
        }

        AppendUnreadMessagesSection(sb, detail, profile, includeMessageAttachments: false);

        sb.AppendLine();
        sb.AppendLine("## 工作流执行与工作区边界");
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
                sb.AppendLine($"- 工作区：**只读（read_only）**，请直接只读审阅隔离工作区目录 `{targetReadOnlyDir}`{branchPart}{repoRootNote}；严禁改源码，文档与产物写入工单存储空间。");
            }
            else
            {
                sb.AppendLine($"- 工作区：**只读（read_only）**，仓库根 `{config.RepositoryRoot}`；严禁改源码，文档与产物写入工单存储空间。");
            }
        }
        else
        {
            string branchPart = string.IsNullOrWhiteSpace(branchName) ? string.Empty : $"（分支 `{branchName}`）";
            if (vcs.UsesInPlaceWorkspace)
            {
                sb.AppendLine($"- 工作区：**原地受影响文件备份（isolated / InPlaceBackup）**，目录 `{worktreePath}`{branchPart}。");
            }
            else
            {
                sb.AppendLine($"- 工作区：**独立隔离工作区（isolated）**，目录 `{worktreePath}`{branchPart}；严禁改动主目录 `{config.RepositoryRoot}`。");
            }
        }

        sb.AppendLine($"- 当前步骤：**`{stepId}`**；生命周期由工作流引擎统一编排，专注完成当前步骤后简明汇报并结束本轮。");

        sb.AppendLine();
        sb.AppendLine($"## 当前工作流步骤指令（{stepId}）");
        sb.AppendLine(string.IsNullOrWhiteSpace(stepPrompt) ? "（请按当前步骤上下文与目标推进执行。）" : stepPrompt.Trim());

        return sb.ToString();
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
        HarnessPromptProfile profile)
    {
        // 同父单下所有子单共享前缀字节级一致，最大化 Prompt Prefix Cache 命中
        sb.AppendLine($"## 共享项目与父单调研上下文（所属父工单 #{parentCtx.ParentTaskId}：{parentCtx.ParentTitle}）");
        AppendRepositoryHeaderLine(sb, config, profile);
        sb.AppendLine($"- 父单底稿：`{parentCtx.SharedContextDocRelativePath}`（`{parentCtx.SharedContextDocAbsolutePath}`）");
        sb.AppendLine();
        sb.AppendLine(parentCtx.SharedContextInlineContent);
        if (parentCtx.SharedContextTruncated)
        {
            sb.AppendLine();
            sb.AppendLine($"> 注：父单底稿共 {parentCtx.SharedContextTotalLines} 行（{FormatFileSize(parentCtx.SharedContextTotalBytes)}），上方仅内联前段；其余细节请按需分段读取 `{parentCtx.SharedContextDocAbsolutePath}`。");
        }

        AppendParentReferenceFiles(sb, parentCtx, profile);
        sb.AppendLine();
        sb.AppendLine("---");
        sb.AppendLine();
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
        BoardProjectConfig config,
        VcsCapabilities vcs,
        bool shouldPromptWalkthrough,
        bool requiresParentAudit)
    {
        List<string> parts = [];
        if (detail.ParentTask is not null)
        {
            parts.Add($"父工单：**#{detail.ParentTask.Id}：{detail.ParentTask.Title}**（{detail.ParentTask.Status}）");
        }

        if (detail.Tags.Count > 0)
        {
            parts.Add($"标签：{string.Join(" / ", detail.Tags.Select(t => t.Name))}");
        }

        if (vcs.UsesInPlaceWorkspace)
        {
            string reason = string.IsNullOrWhiteSpace(vcs.IsolationModeReason) ? string.Empty : $"（{vcs.IsolationModeReason}）";
            parts.Add($"隔离：**原地备份**{reason}");
        }

        if (parts.Count > 0)
        {
            sb.AppendLine($"- {string.Join("｜", parts)}");
        }

        if (shouldPromptWalkthrough)
        {
            sb.AppendLine("- Walkthrough：【必填】关闭前须写入工单存储空间");
        }

        if (requiresParentAudit)
        {
            sb.AppendLine($"- 父单独立审计：【必填】收尾前须经 `agentboard audit run` 分轮收敛至 `Passed`（上限 {config.MaxParentAuditRounds} 轮）");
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
        ParentContextSnapshot? parentCtx = detail.ParentContext;

        sb.AppendLine();
        sb.AppendLine("## 任务需求");
        sb.AppendLine(string.IsNullOrWhiteSpace(task.Description) ? "（无额外描述，请按标题与代码上下文处理）" : task.Description);

        if (!hasSharedParentPrefix && parentCtx is not null && parentCtx.ReferenceFiles.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine($"## 父单参考文档与资源（父单 #{parentCtx.ParentTaskId}）");
            AppendParentReferenceFiles(sb, parentCtx, profile);
        }

        if (hydratedContext is not null && hydratedContext.HasContent)
        {
            AppendHydratedContextSection(sb, hydratedContext, profile);
        }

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

        if (detail.Attachments.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 工单附件与参考图");
            sb.AppendLine($"- 请使用{FormatFileReadToolDescription(profile)}读取对应绝对路径：");
            foreach (TaskAttachment att in detail.Attachments)
            {
                string kindTag = att.IsImage ? "图片" : "文件";
                string relPart = string.IsNullOrWhiteSpace(att.RelativePath) ? string.Empty : $"，相对路径：`{att.RelativePath}`";
                string captionPart = string.IsNullOrWhiteSpace(att.Caption) ? string.Empty : $"（{att.Caption}）";
                sb.AppendLine($"- [{kindTag}] `{att.FileName}`（{FormatFileSize(att.SizeBytes)}，{att.MimeType}{relPart}）{captionPart} — `{att.StoragePath}`");
            }
        }

        if (showStorageSection && !string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            AppendStorageAndWorkspaceFilesSection(sb, detail);
        }

        if (shouldPromptWalkthrough)
        {
            string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
            sb.AppendLine();
            sb.AppendLine("## Walkthrough 交付硬性要求（未填写禁止关闭）");
            sb.AppendLine($"- 关闭前须将非空 `walkthrough.md` 写入工单存储空间（`agentboard file write{ctxFlags} --relative-path walkthrough.md --mark-as-walkthrough`，或在交卷/关闭时传 `--walkthrough-path` / `--walkthrough-file`）；先给核心结论、附改动对照表与实测结果，图片放 `./assets/`。");
        }

        AppendUnreadMessagesSection(sb, detail, profile, includeMessageAttachments);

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

    /// <summary>
    /// 写入工作流步骤顶部稳定前缀上下文：任务目标 + 父单参考 + 治理/范围 + 排除区 + 附件 + 标签指引 + 前置交付 + 预水合上下文。
    /// 严禁包含 WorkspaceFiles、未读消息或 stepId 等易变内容，确保跨步骤字节级稳定以命中 Prompt Prefix Cache。
    /// </summary>
    private static void AppendWorkflowStableContextSections(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        bool hasSharedParentPrefix,
        HydratedContextPack? hydratedContext,
        IReadOnlyList<string>? tagPromptHints)
    {
        TaskItem task = detail.Task;
        ParentContextSnapshot? parentCtx = detail.ParentContext;

        sb.AppendLine();
        sb.AppendLine("## 任务需求");
        sb.AppendLine(string.IsNullOrWhiteSpace(task.Description) ? "（无额外描述，请按标题与代码上下文处理）" : task.Description);

        if (!hasSharedParentPrefix && parentCtx is not null && parentCtx.ReferenceFiles.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine($"## 父单参考文档与资源（父单 #{parentCtx.ParentTaskId}）");
            AppendParentReferenceFiles(sb, parentCtx, profile);
        }

        AppendGovernanceSection(sb, task, config, profile, includeLegacySubmitHints: false);

        if (task.ExcludedScopes.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 已排除区域（禁止翻查或改动）");
            foreach (string scope in task.ExcludedScopes)
            {
                sb.AppendLine($"- `{scope}`");
            }
        }

        if (detail.Attachments.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 工单附件与参考图");
            sb.AppendLine($"- 请使用{FormatFileReadToolDescription(profile)}读取对应绝对路径：");
            foreach (TaskAttachment att in detail.Attachments)
            {
                string kindTag = att.IsImage ? "图片" : "文件";
                string relPart = string.IsNullOrWhiteSpace(att.RelativePath) ? string.Empty : $"，相对路径：`{att.RelativePath}`";
                string captionPart = string.IsNullOrWhiteSpace(att.Caption) ? string.Empty : $"（{att.Caption}）";
                sb.AppendLine($"- [{kindTag}] `{att.FileName}`（{FormatFileSize(att.SizeBytes)}，{att.MimeType}{relPart}）{captionPart} — `{att.StoragePath}`");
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

        if (detail.Prerequisites.Count > 0)
        {
            AppendPrerequisiteHandoffsSection(sb, detail.Prerequisites, profile);
        }

        if (hydratedContext is not null && hydratedContext.HasContent)
        {
            AppendHydratedContextSection(sb, hydratedContext, profile);
        }
    }

    private static void AppendStorageAndWorkspaceFilesSection(StringBuilder sb, TaskDetailSnapshot detail)
    {
        if (string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            return;
        }

        sb.AppendLine();
        sb.AppendLine($"- **工单存储空间**：`{detail.StorageDirPath}`（独立于代码工作区、归档保留，可用 `agentboard file` 或文件工具读写相对路径文档与 `./assets/` 图片）。");
        HashSet<string> listedAttachmentIds = detail.Attachments.Select(a => a.Id).ToHashSet(StringComparer.Ordinal);
        List<TaskStorageFileInfo> unshownFiles = detail.WorkspaceFiles
            .Where(f => string.IsNullOrEmpty(f.AttachmentId) || !listedAttachmentIds.Contains(f.AttachmentId))
            .ToList();
        if (unshownFiles.Count > 0)
        {
            foreach (TaskStorageFileInfo file in unshownFiles)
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
                sb.AppendLine($"  - [{roleBadge}] `{file.RelativePath}`（{FormatFileSize(file.SizeBytes)}）{captionPart} — `{file.StoragePath}`");
            }
        }
    }

    private static void AppendUnreadMessagesSection(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        HarnessPromptProfile profile,
        bool includeMessageAttachments)
    {
        List<TaskMessage> unreadMessages = detail.Messages.Where(m => m.ReadAtUtc is null).ToList();
        if (unreadMessages.Count == 0)
        {
            return;
        }

        sb.AppendLine();
        sb.AppendLine("## 工单信箱未读消息（启动时已附带）");
        foreach (TaskMessage msg in unreadMessages)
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
                string commitPart = !string.IsNullOrWhiteSpace(sub.MergedCommitHash)
                    ? $"合入 `{sub.MergedCommitHash[..Math.Min(12, sub.MergedCommitHash.Length)]}`"
                    : !string.IsNullOrWhiteSpace(sub.DeliveredBranchHash)
                        ? $"交付 `{sub.DeliveredBranchHash[..Math.Min(12, sub.DeliveredBranchHash.Length)]}`"
                        : "无提交哈希";
                string govSuffix = sub.CurrentScopeRevision > 0 || sub.LatestReviewVerdict != Enum_ReviewVerdict.None
                    ? $"，Rev.{sub.CurrentScopeRevision}，评审={sub.LatestReviewVerdict}"
                    : string.Empty;
                string summaryText = string.IsNullOrWhiteSpace(sub.CompletionSummary) ? "已完成" : sub.CompletionSummary;
                sb.AppendLine($"- 子工单 #{sub.Id}《{sub.Title}》[{sub.Status}]（{commitPart}{govSuffix}）：{summaryText}");
                if (sub.ChangedFiles.Count > 0)
                {
                    const int maxSubFiles = 12;
                    string filesList = string.Join("、", sub.ChangedFiles.Take(maxSubFiles).Select(f => $"`{f}`"));
                    string filesSuffix = sub.ChangedFiles.Count > maxSubFiles ? $" 等共 {sub.ChangedFiles.Count} 个文件" : string.Empty;
                    sb.AppendLine($"  - 改动文件（{sub.ChangedFiles.Count}）：{filesList}{filesSuffix}");
                }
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
        string presetHint = config.VerifyPresets.Count > 0
            ? $"（预设：{string.Join("/", config.VerifyPresets.Keys)}）"
            : string.Empty;
        bool asyncSubmitEligible = config.EnableAsyncSubmitVerification &&
            task.AutoMerge &&
            config.ReviewPolicy != Enum_ReviewPolicy.RequiredHuman;
        string ctxFlags = BuildCliContextFlags(task.Id, config.RepositoryId, profile);
        string runTestsCmd = $"agentboard test run{ctxFlags} --wait";
        string submitCmd = $"agentboard submit{ctxFlags} -m \"...\"";

        sb.AppendLine("## 执行要求（自动开发模式）");

        if (vcs.SupportsLocalCommit)
        {
            if (vcs.UsesInPlaceWorkspace)
            {
                sb.AppendLine($"1. **工作区（原地局部备份模式）**：在 `{worktreePath}`（分支 `{branchName}`）内修改批准范围文件，勿切分支（范围提交由服务端托管）。");
            }
            else
            {
                sb.AppendLine($"1. **工作区**：仅在 `{worktreePath}`（分支 `{branchName}`）内开发，严禁改动主目录 `{config.RepositoryRoot}`（范围提交由服务端托管）。");
            }
        }
        else if (vcs.UsesInPlaceWorkspace)
        {
            sb.AppendLine($"1. **工作区（{vcs.VcsKind} 原地受影响文件备份模式）**：在 `{worktreePath}` 内修改批准范围文件（无需 `git` 命令；扩范围先获批）。");
        }
        else
        {
            sb.AppendLine($"1. **工作区（{vcs.VcsKind} 隔离目录）**：仅在 `{worktreePath}` 内开发，严禁改动主目录 `{config.RepositoryRoot}`（无需 `git` 命令）。");
        }

        sb.AppendLine("2. **旧测试**：改既有行为/接口须**同步定位并更新受影响的旧测试**（勿删测试或放宽断言）。");

        if (asyncSubmitEligible)
        {
            sb.AppendLine($"3. **Submit-and-Exit 异步交付**：改完直接执行 `{submitCmd}`（服务端自动按范围提交并后台验证交付），提交成功即结束本轮。");
        }
        else if (task.AutoMerge)
        {
            string mergeTail = config.RequireWaitMergeAfterSubmit
                ? "（加 `--wait` 等合入）。"
                : config.ReviewPolicy == Enum_ReviewPolicy.Agent && !config.IndependentDiffReview.Enabled
                    ? "（`ReviewPolicy=Agent` 自动内联自审）即可结束本轮。"
                    : "即可结束本轮。";
            sb.AppendLine($"3. **测试与交卷**：改完执行 `{runTestsCmd}`{presetHint}（自动按范围提交并短路纯文档测试，勿终端裸跑全量测试）；通过后执行 `{submitCmd}`{mergeTail}");
        }
        else
        {
            sb.AppendLine($"3. **测试与交卷（AutoMerge=false）**：改完执行 `{runTestsCmd}`{presetHint}（自动按范围提交并短路纯文档测试）；通过后执行 `{submitCmd}` 校验并保留隔离目录。");
        }

        if (task.ParentTaskId.HasValue)
        {
            string expandCmd = $"agentboard scope expand{ctxFlags} --paths \"...\" --reason \"...\"";
            string waitCmd = $"agentboard collab wait{ctxFlags}";
            string blockCmd = $"agentboard block{ctxFlags} --reason \"...\"";
            sb.AppendLine($"4. **扩范围**：严禁跳过父单找人工；先 `{expandCmd}` 或问父单 `#{task.ParentTaskId.Value}`，再 `{waitCmd}`；无解时 `{blockCmd}`。");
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
            sb.AppendLine($"- 共 {pack.Snippets.Count} 段（{FormatFileSize(pack.TotalBytes)}），可直接作为修改基准：");
            foreach (HydratedContextSnippet snippet in pack.Snippets)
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

        if (!string.IsNullOrWhiteSpace(pack.DiskPackPath))
        {
            sb.AppendLine();
            sb.AppendLine($"- **完整上下文磁盘包**：`{pack.DiskPackPath}`（{FormatFileSize(pack.DiskPackBytes)}，未截断源码请用{FormatFileReadToolInline(profile)}分段读取）。");
        }

        if (pack.DeferredRefs.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine($"- 未内联锚点（按需用{FormatFileReadToolInline(profile)}定点读取）：");
            foreach (DeferredContextRef item in pack.DeferredRefs)
            {
                string notePart = string.IsNullOrWhiteSpace(item.Note) ? string.Empty : $"（{item.Note}）";
                sb.AppendLine($"  - `{item.OriginalRef}`{notePart} — {item.Reason}");
            }
        }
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
                string compactReview = pre.ReviewSummary.Replace("\r\n", " ").Replace('\n', ' ').Trim();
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
            (detail.Attachments.Count > 0 || detail.WorkspaceFiles.Count > 0);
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

        sb.AppendLine("## 父单验收前独立审计轮次（强制门禁）");
        sb.AppendLine($"1. **优先托管只读审计**：执行 `{auditRunCmd}`（服务端按 VCS 中立 Diff 自动执行，零 `git` 依赖；降级手工审计须每轮派全新只读子代理并执行 `{auditRecordCmd}`：{auditGuidance}）。");
        sb.AppendLine($"2. **分轮次收敛（`MaxParentAuditRounds={config.MaxParentAuditRounds}`）**：R1 全量核查集成回归、清理技术债与不干净的程序边界（`[P0]`/`[P1]` 阻塞，`[P2]`/`[Nit]` 不阻塞）；R2 增量复核上轮阻塞项与新回归；达上限轮仅真 `[P0]` 阻塞并转 `Blocked` 升级人工，非 `[P0]` 自动降级 `[Nit]` 放行 `Passed`。");
        sb.AppendLine($"3. **整改与测试**：`[收尾]` 需改代码时经 `{planStartCmd}` 获取隔离目录，跑全量验证须走 `{testRunCmd}` 托管队列（勿终端裸跑）后再复审，达成 `Passed` 方可收尾关闭。");
        if (detail.Governance is { ParentAuditRoundCount: > 0 } govSummary)
        {
            string preview = govSummary.LatestParentAuditFindings.Count > 0
                ? $"；遗留：{string.Join("；", govSummary.LatestParentAuditFindings.Take(4))}"
                : string.Empty;
            sb.AppendLine($"4. **当前审计进度**：已完成第 {govSummary.ParentAuditRoundCount}/{config.MaxParentAuditRounds} 轮（结论 `{govSummary.LatestParentAuditVerdict}`，阻塞 {govSummary.LatestParentAuditBlockingCount} 项{preview}），继续执行 `{auditRunCmd}` 增量复审。");
        }
        sb.AppendLine();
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
