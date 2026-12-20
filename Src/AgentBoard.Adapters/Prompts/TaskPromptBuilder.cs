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
            _ => "Dev"
        };
        return $"[#{task.Id}][{modePrefix}] {task.Title}";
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
        string repoArgSuffix = BuildRepoIdArgSuffix(config.RepositoryId, profile);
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

        AppendOptionalMetaLine(sb, detail, vcs, shouldPromptWalkthrough, requiresParentAudit);

        AppendCommonContextSections(
            sb,
            detail,
            config,
            profile,
            hasSharedParentPrefix,
            hydratedContext,
            tagPromptHints,
            repoArgSuffix,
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
            AppendPlanOnlyInstructions(sb, detail, config, profile, vcs, repoArgSuffix, hasPreloadedContext);
        }
        else
        {
            AppendAutoImplementInstructions(sb, task, config, worktreePath, branchName, vcs, repoArgSuffix, hasPreloadedContext);
            if (requiresParentAudit)
            {
                sb.AppendLine();
                AppendParentAuditInstructions(sb, detail, config, profile, vcs, repoArgSuffix);
            }
        }

        if (!task.ParentTaskId.HasValue)
        {
            AppendCollaborationInstructions(sb, task, profile, repoArgSuffix);
        }

        return sb.ToString();
    }

    /// <summary>
    /// 构造工作流步骤的初始提示词：复用父单共享前缀、预水合上下文、范围/附件/存储空间与前置交付记录，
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
        VcsCapabilities? vcsCapabilities = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        VcsCapabilities vcs = ResolveEffectiveVcsCapabilities(vcsCapabilities, config);
        TaskItem task = detail.Task;
        string repoArgSuffix = BuildRepoIdArgSuffix(config.RepositoryId, profile);
        ParentContextSnapshot? parentCtx = detail.ParentContext;
        bool hasSharedParentPrefix = parentCtx is not null && !string.IsNullOrWhiteSpace(parentCtx.SharedContextInlineContent);
        StringBuilder sb = new();

        if (hasSharedParentPrefix && parentCtx is not null)
        {
            AppendSharedParentPrefix(sb, parentCtx, config, profile);
        }

        bool isReadOnlyStep = string.Equals(workspaceMode, "read_only", StringComparison.OrdinalIgnoreCase) ||
                              string.Equals(workspaceMode, "readonly", StringComparison.OrdinalIgnoreCase) ||
                              string.IsNullOrWhiteSpace(worktreePath);
        bool shouldShowStorage = !string.IsNullOrWhiteSpace(detail.StorageDirPath) &&
            (isReadOnlyStep || detail.Attachments.Count > 0 || detail.WorkspaceFiles.Count > 0);

        sb.AppendLine($"你正在执行工作流工单 **#{task.Id}：{task.Title}** 的步骤 **`{stepId}`**（Workflow：`{task.WorkflowId ?? "未指定"}`，优先级：{task.Priority}）。");
        if (!hasSharedParentPrefix)
        {
            AppendRepositoryHeaderLine(sb, config, profile);
        }

        AppendOptionalMetaLine(sb, detail, vcs, shouldPromptWalkthrough: false, requiresParentAudit: false);

        AppendCommonContextSections(
            sb,
            detail,
            config,
            profile,
            hasSharedParentPrefix,
            hydratedContext,
            tagPromptHints,
            repoArgSuffix,
            includeLegacySubmitHints: false,
            showStorageSection: shouldShowStorage,
            shouldPromptWalkthrough: false,
            includeMessageAttachments: false);

        sb.AppendLine();
        sb.AppendLine("## 工作流执行与工作区边界");
        if (isReadOnlyStep)
        {
            sb.AppendLine($"- 工作区模式：**只读（read_only）**，仓库根目录：`{config.RepositoryRoot}`；**严禁修改仓库源码**，文档与审查产物请写入工单存储空间。");
        }
        else
        {
            string branchPart = string.IsNullOrWhiteSpace(branchName) ? string.Empty : $"（分支：`{branchName}`）";
            if (vcs.UsesInPlaceWorkspace)
            {
                sb.AppendLine($"- 工作区模式：**原地受影响文件备份（isolated / InPlaceBackup）**，目录：`{worktreePath}`{branchPart}。");
            }
            else
            {
                sb.AppendLine($"- 工作区模式：**独立隔离工作区（isolated）**，目录：`{worktreePath}`{branchPart}；严禁改动主目录 `{config.RepositoryRoot}`。");
            }

            if (vcs.SupportsLocalCommit)
            {
                sb.AppendLine("- 严禁自行 `git merge` 主分支或 `git push`。");
            }
        }

        sb.AppendLine("- 生命周期由工作流引擎统一编排；请专注完成当前步骤，完成后简明汇报并结束本轮。");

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
        string remoteName = string.IsNullOrWhiteSpace(config?.RemoteName) ? "origin" : config.RemoteName.Trim();
        string repoArgSuffix = BuildRepoIdArgSuffix(config?.RepositoryId, profile);
        string rebaseCmdHint = $"有远端执行 `git fetch {remoteName}` + `git rebase {remoteName}/{baseBranch}`（无远端直接 `git rebase {baseBranch}`）";
        MergeFailureDiagnostics effectiveDiag = diagnostics ?? MergeFailureDiagnosticsExtractor.Extract(
            failureKind,
            failureReason,
            outputLog,
            fullLogFilePath: fullLogFilePath);
        StringBuilder sb = new();

        sb.AppendLine($"工单 **#{task.Id}：{task.Title}** 合并验证失败，请修复后重新交卷。");
        if (!profile.SupportsPerSessionMcpBinding && !string.IsNullOrWhiteSpace(config?.RepositoryId))
        {
            sb.AppendLine($"- 仓库：{config.RepositoryName}（repoId=\"{config.RepositoryId.Trim()}\"）");
        }

        string branchPart = vcs.SupportsLocalCommit && !string.IsNullOrWhiteSpace(task.BranchName)
            ? $"｜分支：`{task.BranchName}`"
            : string.Empty;
        sb.AppendLine($"- 工作目录：`{task.WorktreePath}`{branchPart}");
        sb.AppendLine($"- 失败原因：{failureReason}");

        if (effectiveDiag.HasStructuredDiagnostics)
        {
            sb.AppendLine();
            sb.AppendLine(effectiveDiag.SummaryMarkdown);
        }
        else if (!string.IsNullOrWhiteSpace(outputLog))
        {
            sb.AppendLine();
            sb.AppendLine("## 失败日志摘录");
            sb.AppendLine("```text");
            const int maxFallbackLogBytes = 3072;
            string boundedLog = Encoding.UTF8.GetByteCount(outputLog) <= maxFallbackLogBytes
                ? outputLog.TrimEnd()
                : VcsTextDiffBuilder.TakeUtf8Prefix(outputLog, maxFallbackLogBytes).TrimEnd() + "\n... (log truncated)";
            sb.AppendLine(boundedLog);
            sb.AppendLine("```");
            if (!string.IsNullOrWhiteSpace(effectiveDiag.FullLogFilePath))
            {
                sb.AppendLine($"- 完整原始日志：`{effectiveDiag.FullLogFilePath}`（按需分段读取）。");
            }
        }
        else if (!string.IsNullOrWhiteSpace(effectiveDiag.FullLogFilePath))
        {
            sb.AppendLine($"- 完整原始日志：`{effectiveDiag.FullLogFilePath}`（按需分段读取）。");
        }

        sb.AppendLine();
        sb.AppendLine("## 处理步骤");
        if (vcs.UsesInPlaceWorkspace)
        {
            sb.AppendLine($"1. 当前为**原地局部备份模式**（{vcs.VcsKind}），直接在 `{task.WorktreePath}` 内修复，勿切离分支或删备份。");
        }
        else
        {
            sb.AppendLine($"1. 仅在 `{task.WorktreePath}` 内处理，切勿修改主仓库目录。");
        }

        if (!vcs.SupportsLocalCommit)
        {
            sb.AppendLine($"2. 非 Git 模式（无需 `git` 命令）：依据日志在当前目录修复；若配置了测试则调 `board_run_tests(taskId={task.Id}{repoArgSuffix})` 通过后再调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 重新送审。");
            return sb.ToString();
        }

        if (failureKind == Enum_MergeFailureKind.PushRejected)
        {
            sb.AppendLine($"2. 仅远端推进导致推送被拒（非代码失败）：执行 {rebaseCmdHint}。");
            sb.AppendLine($"3. 若无代码冲突（或仅文档冲突），**无需重跑 `board_run_tests`**，直接调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 秒级复用测试并结束本轮；若改了代码则先 `git commit` 并调 `board_run_tests(taskId={task.Id}{repoArgSuffix})` 通过后再交卷。");
        }
        else if (failureKind == Enum_MergeFailureKind.RebaseConflict)
        {
            sb.AppendLine($"2. 变基冲突：先看 `git status`/`git log -n 5 --oneline`，再执行 {rebaseCmdHint} 解决冲突。");
            sb.AppendLine($"3. 仅纯文档冲突可直接调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")`；改动代码须提交后调 `board_run_tests(taskId={task.Id}{repoArgSuffix})` 按返回的 `waitTestCommand` 后台等待通过，再交卷结束本轮。");
        }
        else
        {
            sb.AppendLine($"2. 先看 `git status`/`git log -n 5 --oneline` 定位现状（遇变基冲突执行 {rebaseCmdHint}），修复后 `git commit`。");
            sb.AppendLine($"3. 调 `board_run_tests(taskId={task.Id}{repoArgSuffix})` 按返回的 `waitTestCommand` 后台等待通过（勿终端并发跑全量测试），随后调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 即可汇报结束本轮。");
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
        string repoIdMeta = !profile.SupportsPerSessionMcpBinding && !string.IsNullOrWhiteSpace(config.RepositoryId)
            ? $"repoId=\"{config.RepositoryId.Trim()}\", "
            : string.Empty;
        sb.AppendLine($"- 仓库：{config.RepositoryName}（{repoIdMeta}主分支：`{config.BaseBranch}`）");
    }

    private static void AppendOptionalMetaLine(
        StringBuilder sb,
        TaskDetailSnapshot detail,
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
            parts.Add($"隔离策略：**原地受影响文件备份**{reason}");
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
            sb.AppendLine("- 父单独立审计：【必填】收尾前须派遣独立子代理循环审查达成共识");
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
        string repoArgSuffix,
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

        AppendGovernanceSection(sb, task, config, repoArgSuffix, includeLegacySubmitHints);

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
            sb.AppendLine();
            sb.AppendLine($"- **工单存储空间**：`{detail.StorageDirPath}`（独立于代码工作区、归档保留，可用 `board_manage_attachments` 或文件工具读写相对路径文档与 `./assets/` 图片）。");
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

        if (shouldPromptWalkthrough)
        {
            sb.AppendLine();
            sb.AppendLine("## Walkthrough 交付硬性要求（未填写禁止关闭）");
            sb.AppendLine($"- 关闭前须将非空 `walkthrough.md` 写入工单存储空间（`board_manage_attachments(action=\"write_text\", taskId={task.Id}{repoArgSuffix}, relativePath=\"walkthrough.md\", markAsWalkthrough=true)`，或在交卷/关闭时传 `walkthroughDocPath` / `walkthroughContent`）；先给核心结论、附改动对照表与实测结果，图片放 `./assets/`。");
        }

        List<TaskMessage> unreadMessages = detail.Messages.Where(m => m.ReadAtUtc is null).ToList();
        if (unreadMessages.Count > 0)
        {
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

    private static void AppendPlanOnlyInstructions(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        VcsCapabilities vcs,
        string repoArgSuffix,
        bool hasPreloadedContext = false)
    {
        TaskItem task = detail.Task;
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
                AppendParentAuditInstructions(sb, detail, config, profile, vcs, repoArgSuffix);
            }

            sb.AppendLine("## 执行要求（统筹父单自动收尾）");
            sb.AppendLine(requiresParentAudit
                ? "1. 全部子单已终结；须先完成上方独立审计共识并登记 `Passed`，再验收汇总并按需编写 Walkthrough。"
                : "1. 全部子单已终结；请按总目标验收成果并向用户简明汇报。");
            sb.AppendLine($"2. 无需改代码时直接调 `board_complete_task(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 结束父单。");
            string workspaceStep = vcs.SupportsLocalCommit
                ? $"需改仓库文件合入 `{config.BaseBranch}` 时先调 `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取 Worktree；纯文档提交后直接 `board_submit_for_merge`，改代码则先通过测试再交卷结束本轮。"
                : $"需改仓库文件时先调 `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取隔离目录，修改并按需测试后调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 结束本轮（无需 `git` 命令）。";
            sb.AppendLine($"3. {workspaceStep}");
            return;
        }

        sb.AppendLine("## 执行要求（仅制定方案模式）");
        sb.AppendLine("1. **只读调研出方案，严禁修改任何仓库文件或提交**。");
        string preloadClause = hasPreloadedContext ? "优先复用上方预加载上下文与切片，避免全仓盲扫；" : string.Empty;
        sb.AppendLine($"2. {preloadClause}方案须写清步骤、涉及文件（同步传 `proposedScopes`，单文件精确路径、目录带 `/**` 或 `/`）、边界风险、**受本次修改影响的既有测试范围**与验证计划。");
        sb.AppendLine($"3. 完成后调 `board_submit_plan(taskId={task.Id}{repoArgSuffix}, summary=\"...\", planDocPath=\"plan.md\", proposedScopes=[...])` 并停止等待用户审批，**勿自行开工或标记完成**。");
        string commitWord = vcs.SupportsLocalCommit ? "提交" : "保存改动";
        sb.AppendLine($"4. 获批开工后先调 `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取隔离目录，完成实现、测试与{commitWord}后调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 结束本轮。");
    }

    private static void AppendAutoImplementInstructions(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config,
        string? worktreePath,
        string? branchName,
        VcsCapabilities vcs,
        string repoArgSuffix,
        bool hasPreloadedContext = false)
    {
        string presetHint = config.VerifyPresets.Count > 0
            ? $"（预设：{string.Join(" / ", config.VerifyPresets.Keys)}）"
            : string.Empty;
        string commitClause = vcs.SupportsLocalCommit ? "并提交 `git commit` 后" : "并自查无误后";
        bool asyncSubmitEligible = config.EnableAsyncSubmitVerification &&
            task.AutoMerge &&
            config.ReviewPolicy != Enum_ReviewPolicy.RequiredHuman;

        sb.AppendLine("## 执行要求（自动开发模式）");

        if (vcs.SupportsLocalCommit)
        {
            if (vcs.UsesInPlaceWorkspace)
            {
                sb.AppendLine($"1. **工作区（原地局部备份模式）**：目录 `{worktreePath}`（分支：`{branchName}`，脏改动与未跟踪文件已备份保护）；直接修改并用精准 `git add <文件>` + `git commit` 提交（勿 `git add -A`、勿切分支），严禁 `git merge {config.BaseBranch}` 或 `git push`。");
            }
            else
            {
                sb.AppendLine($"1. **工作区**：仅在专属 Worktree `{worktreePath}`（分支：`{branchName}`）内修改、测试与 `git commit`，严禁改动主目录 `{config.RepositoryRoot}`；严禁 `git merge {config.BaseBranch}` 或 `git push`（已有提交先看 `git status`/`git log -n 5 --oneline`）。");
            }
        }
        else if (vcs.UsesInPlaceWorkspace)
        {
            sb.AppendLine($"1. **工作区（{vcs.VcsKind} 原地受影响文件备份模式）**：直接在 `{worktreePath}` 内修改已批准范围文件（无需 `git` 命令）；扩范围须先调 `board_manage_governance(action=\"request_expand\")` 获批以备份原文件。");
        }
        else
        {
            sb.AppendLine($"1. **工作区（{vcs.VcsKind} 隔离目录）**：仅在 `{worktreePath}` 内修改、构建与测试，严禁改动主目录 `{config.RepositoryRoot}`；无需 `git` 命令。");
        }

        sb.AppendLine("2. **旧测试**：修改既有行为/接口时必须**同步定位并更新受影响的旧测试**（区分旧预期过时与新回归，严禁删测试或放宽断言）。");

        if (asyncSubmitEligible)
        {
            sb.AppendLine($"3. **Submit-and-Exit 异步交付**：完成改动与局部自测{commitClause}，直接调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 交由后台异步验证与交付，提交成功即简明汇报结束本轮（无需本地阻塞跑全量测试）。");
        }
        else
        {
            sb.AppendLine($"3. **托管测试**：改动就绪{commitClause}，若配了验证命令则调 `board_run_tests(taskId={task.Id}{repoArgSuffix})`{presetHint}（纯文档改动可跳过）并按返回的 `waitTestCommand` 在后台等待结果；勿终端并发跑全量测试。");
            if (task.AutoMerge)
            {
                string inlineReviewNote = config.ReviewPolicy == Enum_ReviewPolicy.Agent && !config.IndependentDiffReview.Enabled
                    ? "（`ReviewPolicy=Agent` 自动内联自审）"
                    : string.Empty;
                sb.AppendLine(config.RequireWaitMergeAfterSubmit
                    ? $"4. **交卷等待合入**：测试通过后调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")`，按返回的 `waitMergeCommand` 后台等待合入。"
                    : $"4. **交卷即走**：测试通过后调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 入队{inlineReviewNote}，提交成功即可汇报结束本轮。");
            }
            else
            {
                sb.AppendLine($"4. **保留隔离交付（AutoMerge=false）**：测试通过后调 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 校验范围与测试验证记录并标记完成，保留隔离目录供验收。");
            }
        }

        int nextStep = asyncSubmitEligible ? 4 : 5;
        if (task.ParentTaskId.HasValue)
        {
            sb.AppendLine($"{nextStep}. **升级与扩范围**：**严禁直接跳过父单找人工介入**；需扩范围或遇设计阻塞先调 `board_manage_governance(action=\"request_expand\", taskId={task.Id}{repoArgSuffix}, ...)` 或向父单 `#{task.ParentTaskId.Value}` 发消息，再调 `board_wait_tasks(callerTaskId={task.Id}, targetTaskIds=[]{repoArgSuffix})` 等待裁决；仅环境不可恢复时调 `board_report_blocked`。");
        }
        else
        {
            sb.AppendLine($"{nextStep}. **阻塞上报**：遇无法自行决断的问题时调 `board_report_blocked(taskId={task.Id}{repoArgSuffix}, reason=\"...\")` 通知人工介入。");
        }

        if (hasPreloadedContext)
        {
            sb.AppendLine($"{nextStep + 1}. **上下文复用**：直接基于上方预加载底稿/代码切片施工，严禁重复全仓探索或翻查已排除区域。");
        }
    }

    private static void AppendGovernanceSection(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config,
        string repoArgSuffix,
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

            string waitTail = includeLegacySubmitHints && task.ParentTaskId.HasValue
                ? $"；若待审批请调 `board_wait_tasks(callerTaskId={task.Id}, targetTaskIds=[]{repoArgSuffix})` 等待父单 `#{task.ParentTaskId.Value}` 裁决。"
                : "。";
            sb.AppendLine($"- 严禁越界强改；扩范围调 `board_manage_governance(action=\"request_expand\", taskId={task.Id}{repoArgSuffix}, paths=[...], reason=\"...\")`（单文件精确路径、目录带 `/**` 或 `/`）{waitTail}");
        }
        else if (config.ScopeEnforcement == Enum_ScopeEnforcementMode.RequireScope)
        {
            sb.AppendLine("- **强制范围校验（RequireScope）**：修改代码前须通过方案审批或 `request_expand` 获得批准路径。");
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
        HarnessPromptProfile profile,
        string repoArgSuffix)
    {
        sb.AppendLine();
        sb.AppendLine("## 跨工单协同（按需）");
        sb.AppendLine($"- 拆子单先 `board_list_tasks(activeOnly=true{repoArgSuffix})` 排冲突，再 `board_create_task(parentTaskId={task.Id}{repoArgSuffix}, ...)`；需等待时调 `board_wait_tasks(callerTaskId={task.Id}, targetTaskIds=[...]{repoArgSuffix})`（自动释放槽位）。");
        sb.AppendLine($"- 查提交用 `board_inspect_task_commits`；信箱协调调 `board_send_message` / `board_list_messages(taskId={task.Id}{repoArgSuffix})`（附件用{FormatFileReadToolInline(profile)}读取）。");
    }

    private static void AppendParentAuditInstructions(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        VcsCapabilities vcs,
        string repoArgSuffix)
    {
        TaskItem task = detail.Task;
        string auditGuidance = string.IsNullOrWhiteSpace(profile.AuditSubagentGuidance)
            ? HarnessPromptProfile.Generic.AuditSubagentGuidance
            : profile.AuditSubagentGuidance.Trim();

        sb.AppendLine("## 父单验收前独立审计轮次（强制门禁，达成共识前禁止收尾）");
        sb.AppendLine($"1. **优先调用托管只读独立审计**（`MaxParentAuditRounds={config.MaxParentAuditRounds}`，按轮次收敛：R1 全量 `[P0]`/`[P1]` 阻塞、`[P2]`/`[Nit]` 不阻塞；R2 仅验增量回归与上轮阻塞项闭环；达上限轮仅真 `[P0]` 阻塞且非 `[P0]` 自动降级 `[Nit]` 放行）：直接调 `board_manage_governance(action=\"run_parent_audit\", taskId={task.Id}{repoArgSuffix})`；若需手工调度独立子代理则遵循：{auditGuidance}");
        if (detail.Governance is { ParentAuditRoundCount: > 0 } govSummary)
        {
            string prevBaselineHint = vcs.SupportsLocalCommit && !string.IsNullOrWhiteSpace(govSummary.LatestParentAuditCommitHash)
                ? $"`git diff {govSummary.LatestParentAuditCommitHash[..Math.Min(12, govSummary.LatestParentAuditCommitHash.Length)]}..HEAD`"
                : "上一轮审计基线对比当前变更文件（非 Git 模式无需 git 命令）";
            sb.AppendLine($"   - **R2+ 增量 Diff 复审（第 {govSummary.ParentAuditRoundCount} 轮结论：{govSummary.LatestParentAuditVerdict}，剩余阻塞项：{govSummary.LatestParentAuditBlockingCount}）**：直接使用 `pro` 档位模型并仅增量核查 {prevBaselineHint} 及上轮阻塞项。");
            foreach (string f in govSummary.LatestParentAuditFindings.Take(8))
            {
                sb.AppendLine($"     - 上轮遗留项：{f}");
            }
        }

        sb.AppendLine("2. **审计重点**：跨子单集成与旧测试回归、清理技术债（重复逻辑/死代码/临时补丁/弱化断言）与不干净的程序边界（职责泄漏/契约漂移/异常吞没）。");
        string fixHint = vcs.SupportsLocalCommit
            ? "父单修正（`board_update_task(autoMerge=true)` + `board_start_implementation` 或派修复子单；**在 `[收尾]` 改代码跑全量测试须走 `board_run_tests` 托管队列而非终端裸跑**）"
            : "父单修正（`board_start_implementation` 隔离目录或派修复子单；**在 `[收尾]` 改代码跑全量测试须走 `board_run_tests` 托管队列而非终端裸跑**）";
        sb.AppendLine($"3. **分轮收敛**：若未通过则由{fixHint}整改后再次调 `run_parent_audit`（或手工派全新独立子代理并调 `record_parent_audit`）；达成 `Passed` 后方可收尾关闭（达上限轮仍有真 `[P0]` 将自动转 `Blocked` 升级人工拍板）。");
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

    private static string BuildRepoIdArgSuffix(string? repositoryId, HarnessPromptProfile profile)
    {
        if (profile.SupportsPerSessionMcpBinding || string.IsNullOrWhiteSpace(repositoryId))
        {
            return string.Empty;
        }

        return $", repoId=\"{repositoryId.Trim()}\"";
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
