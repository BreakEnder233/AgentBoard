using System.Text;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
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
        VcsCapabilities vcs = vcsCapabilities ?? VcsCapabilities.GitDefault;
        TaskItem task = detail.Task;
        string repoArgSuffix = BuildRepoIdArgSuffix(config.RepositoryId);
        string repoIdMeta = string.IsNullOrWhiteSpace(config.RepositoryId) ? string.Empty : $"ID：`{config.RepositoryId}`，";
        ParentContextSnapshot? parentCtx = detail.ParentContext;
        bool hasSharedParentPrefix = parentCtx is not null && !string.IsNullOrWhiteSpace(parentCtx.SharedContextInlineContent);
        StringBuilder sb = new();

        if (hasSharedParentPrefix && parentCtx is not null)
        {
            // 将同父单共享的只读背景置于最前（同父单下所有子单字节级完全一致，最大化服务端 Prefix Cache 命中）
            sb.AppendLine($"## 共享项目与父单调研上下文（所属父工单 #{parentCtx.ParentTaskId}：{parentCtx.ParentTitle}）");
            sb.AppendLine($"- 仓库：{config.RepositoryName}（{repoIdMeta}主分支：`{config.BaseBranch}`）");
            if (!string.IsNullOrWhiteSpace(config.RepositoryId))
            {
                sb.AppendLine($"- **多仓库精准定位**：调用所有看板 MCP 工具（`board_run_tests`、`board_submit_for_merge`、`board_manage_attachments`、`board_get_task` 等）时请始终携带 `repoId=\"{config.RepositoryId}\"`，避免用户切换看板视图时操作到其他仓库。");
            }
            sb.AppendLine($"- 父单共享调研底稿：`{parentCtx.SharedContextDocRelativePath}`（本地路径：`{parentCtx.SharedContextDocAbsolutePath}`）");
            sb.AppendLine();
            sb.AppendLine(parentCtx.SharedContextInlineContent);
            if (parentCtx.SharedContextTruncated)
            {
                sb.AppendLine();
                sb.AppendLine($"> 注：父单底稿共 {parentCtx.SharedContextTotalLines} 行（{FormatFileSize(parentCtx.SharedContextTotalBytes)}），上方仅内联预算内前段；如需其余细节请按需分段读取 `{parentCtx.SharedContextDocAbsolutePath}`。");
            }

            AppendParentReferenceFiles(sb, parentCtx, profile);
            sb.AppendLine();
            sb.AppendLine("---");
            sb.AppendLine();
        }

        sb.AppendLine($"你正在执行项目看板工单 **#{task.Id}：{task.Title}**。");
        if (!hasSharedParentPrefix)
        {
            sb.AppendLine($"- 仓库：{config.RepositoryName}（{repoIdMeta}主分支：`{config.BaseBranch}`）");
            if (!string.IsNullOrWhiteSpace(config.RepositoryId))
            {
                sb.AppendLine($"- **多仓库精准定位**：调用所有看板 MCP 工具（`board_run_tests`、`board_submit_for_merge`、`board_manage_attachments`、`board_get_task` 等）时请始终携带 `repoId=\"{config.RepositoryId}\"`，避免用户切换看板视图时操作到其他仓库。");
            }
        }
        bool isWrapUpSession =
            (task.ExecutionMode == Enum_ExecutionMode.PlanOnly && detail.Subtasks.Count > 0) ||
            task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession;
        bool hasEffectiveSubtasks = detail.Subtasks.Any(s => s.Status != Enum_TaskStatus.Cancelled);
        bool requiresParentAudit = config.RequireParentAuditRound && hasEffectiveSubtasks;
        bool shouldPromptWalkthrough = task.RequireWalkthrough &&
            (isWrapUpSession || (detail.Subtasks.Count == 0 && (task.ExecutionMode == Enum_ExecutionMode.AutoImplement || task.Status == Enum_TaskStatus.Running)));

        sb.AppendLine($"- 优先级：{task.Priority}");
        sb.AppendLine($"- 执行模式：{(task.ExecutionMode == Enum_ExecutionMode.PlanOnly ? "仅制定方案（PlanOnly）" : "自动开发（AutoImplement）")}");
        string deliveryModeText = task.AutoMerge
            ? (vcs.UsesInPlaceWorkspace
                ? (vcs.SupportsLocalCommit ? "在主目录原地串行校验并合入主分支" : "在主目录原地受影响文件备份模式下校验并保留主目录交付")
                : (vcs.SupportsLocalCommit ? "通过串行合并队列验证并合入主分支" : "通过串行校验并原子写回主目录"))
            : (vcs.UsesInPlaceWorkspace
                ? (vcs.SupportsLocalCommit ? "在主目录原地开发并保留在任务分支待母单或人工验收（不自动推送主分支）" : "在主目录原地受影响文件备份模式下保留改动待母单或人工验收")
                : (vcs.SupportsLocalCommit ? "保留在任务分支待母单或人工验收（不自动推送主分支）" : "保留在隔离目录待母单或人工验收（不自动写回主目录）"));
        sb.AppendLine($"- 交付方式：{deliveryModeText}");
        if (vcs.UsesInPlaceWorkspace)
        {
            string reasonPart = string.IsNullOrWhiteSpace(vcs.IsolationModeReason) ? string.Empty : $" — {vcs.IsolationModeReason}";
            sb.AppendLine($"- 工作区隔离策略：**原地受影响文件备份（串行执行与串行测试）**{reasonPart}");
        }
        if (shouldPromptWalkthrough)
        {
            sb.AppendLine("- Walkthrough 要求：【必须提供】未将 Walkthrough 写入工单存储空间前不允许关闭工单");
        }
        if (requiresParentAudit)
        {
            sb.AppendLine("- 父单独立审计轮次：【必须完成】验收收尾前须派遣独立子代理审查完整改动并循环修正直到双方达成共识");
        }

        if (!string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            string storageContentHint = shouldPromptWalkthrough
                ? "用于存放计划文档、Walkthrough、截图等相对路径文件，归档后永久可查"
                : "用于存放计划文档、截图等相对路径文件，归档后永久可查";
            sb.AppendLine($"- 工单专属存储空间：`{detail.StorageDirPath}`（{storageContentHint}）");
        }

        if (detail.ParentTask is not null)
        {
            sb.AppendLine($"- 所属父工单：**#{detail.ParentTask.Id}：{detail.ParentTask.Title}**（状态：{detail.ParentTask.Status}）");
        }

        if (detail.Tags.Count > 0)
        {
            sb.AppendLine($"- 标签：{string.Join(" / ", detail.Tags.Select(t => t.Name))}");
        }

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

        AppendGovernanceSection(sb, task, config, repoArgSuffix);

        if (task.ExcludedScopes.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 已排除区域（无需修改，请勿冗余探索）");
            sb.AppendLine("- 以下目录或文件已由设计师确认与本工单无关，请勿翻查或改动：");
            foreach (string scope in task.ExcludedScopes)
            {
                sb.AppendLine($"- `{scope}`");
            }
        }

        if (detail.Attachments.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 工单附件与参考图");
            sb.AppendLine($"- 以下附件由工单创建者或设计师附带；如需查看参考图或文件内容，请直接使用{FormatFileReadToolDescription(profile)}打开对应的本地绝对路径：");
            foreach (TaskAttachment att in detail.Attachments)
            {
                string kindTag = att.IsImage ? "图片" : "文件";
                string sizeText = FormatFileSize(att.SizeBytes);
                string relPart = string.IsNullOrWhiteSpace(att.RelativePath) ? string.Empty : $"，相对路径：`{att.RelativePath}`";
                string captionPart = string.IsNullOrWhiteSpace(att.Caption) ? string.Empty : $"（说明：{att.Caption}）";
                sb.AppendLine($"- [{kindTag}] `{att.FileName}`（{sizeText}，{att.MimeType}{relPart}）{captionPart} — 路径：`{att.StoragePath}`");
            }
        }

        if (detail.WorkspaceFiles.Count > 0 || !string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            sb.AppendLine();
            sb.AppendLine("## 工单专属存储空间与文档维护");
            if (!string.IsNullOrWhiteSpace(detail.StorageDirPath))
            {
                sb.AppendLine($"- 专属目录：`{detail.StorageDirPath}`（**独立于 Git Worktree，工单归档后永久保留**）。");
            }
            sb.AppendLine($"- 可通过 `board_manage_attachments`（支持 `list` / `read_text` / `write_text` / `edit_text` / `import_path` / `delete`）或直接用文件工具在该目录下维护计划文档（如 `plan.md`）、设计笔记与相对路径图片资源（如 `assets/diagram.png`，Markdown 内直接写 `![说明](./assets/diagram.png)` 即可在看板中直接预览）。");
            sb.AppendLine("- 开发过程中如发现方案变更或新增接口约定，请及时更新工单内的计划文档，便于人工从看板直接查阅。");

            HashSet<string> listedAttachmentIds = detail.Attachments.Select(a => a.Id).ToHashSet(StringComparer.Ordinal);
            List<TaskStorageFileInfo> unshownFiles = detail.WorkspaceFiles
                .Where(f => string.IsNullOrEmpty(f.AttachmentId) || !listedAttachmentIds.Contains(f.AttachmentId))
                .ToList();
            if (unshownFiles.Count > 0)
            {
                sb.AppendLine("- 存储空间内其他文档与资源：");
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
                    string captionPart = string.IsNullOrWhiteSpace(file.Caption) ? string.Empty : $"（说明：{file.Caption}）";
                    sb.AppendLine($"  - [{roleBadge}] `{file.RelativePath}`（{FormatFileSize(file.SizeBytes)}，{file.MimeType}）{captionPart} — 本地路径：`{file.StoragePath}`");
                }
            }
        }

        if (shouldPromptWalkthrough)
        {
            sb.AppendLine();
            sb.AppendLine("## Walkthrough 交付硬性要求（未填写禁止关闭）");
            sb.AppendLine($"- **本工单已启用 Walkthrough 强制验收**：在调用 `board_submit_for_merge` 或 `board_complete_task` 关闭工单前，必须将完整的 Walkthrough 总结文档写入本工单专属存储空间（推荐相对路径：`walkthrough.md`，配套截图/示意图放在 `./assets/` 等相对路径中）。");
            sb.AppendLine($"- 写法建议：调用 `board_manage_attachments(action=\"write_text\", taskId={task.Id}{repoArgSuffix}, relativePath=\"walkthrough.md\", content=\"...\", markAsWalkthrough=true)`，或在提交关闭时传入 `walkthroughDocPath=\"walkthrough.md\"`（也可直接传 `walkthroughContent`）。");
            sb.AppendLine("- 编写规范：直白易懂、先给核心结论、列出关键改动与文件对照表、附真实测试与验证结果及必要截图/图示，避免英文直译黑话和过程流水账。");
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
                foreach (TaskAttachment att in msg.Attachments)
                {
                    string kindTag = att.IsImage ? "图片" : "文件";
                    sb.AppendLine($"  - 附件[{kindTag}] `{att.FileName}`（{FormatFileSize(att.SizeBytes)}）— 路径：`{att.StoragePath}`（可直接用{FormatFileReadToolInline(profile)}读取）");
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
            AppendAutoImplementInstructions(sb, task, config, worktreePath, branchName, profile, vcs, hasPreloadedContext);
            if (requiresParentAudit)
            {
                sb.AppendLine();
                AppendParentAuditInstructions(sb, detail, config, profile, vcs);
            }
        }

        AppendCollaborationInstructions(sb, task, profile);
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
        VcsCapabilities vcs = vcsCapabilities ?? VcsCapabilities.GitDefault;
        TaskItem task = detail.Task;
        string repoArgSuffix = BuildRepoIdArgSuffix(config.RepositoryId);
        string repoIdMeta = string.IsNullOrWhiteSpace(config.RepositoryId) ? string.Empty : $"ID：`{config.RepositoryId}`，";
        ParentContextSnapshot? parentCtx = detail.ParentContext;
        bool hasSharedParentPrefix = parentCtx is not null && !string.IsNullOrWhiteSpace(parentCtx.SharedContextInlineContent);
        StringBuilder sb = new();

        if (hasSharedParentPrefix && parentCtx is not null)
        {
            sb.AppendLine($"## 共享项目与父单调研上下文（所属父工单 #{parentCtx.ParentTaskId}：{parentCtx.ParentTitle}）");
            sb.AppendLine($"- 仓库：{config.RepositoryName}（{repoIdMeta}主分支：`{config.BaseBranch}`）");
            if (!string.IsNullOrWhiteSpace(config.RepositoryId))
            {
                sb.AppendLine($"- **多仓库精准定位**：调用看板 MCP 工具时请始终携带 `repoId=\"{config.RepositoryId}\"`，避免用户切换看板视图时操作到其他仓库。");
            }
            sb.AppendLine($"- 父单共享调研底稿：`{parentCtx.SharedContextDocRelativePath}`（本地路径：`{parentCtx.SharedContextDocAbsolutePath}`）");
            sb.AppendLine();
            sb.AppendLine(parentCtx.SharedContextInlineContent);
            if (parentCtx.SharedContextTruncated)
            {
                sb.AppendLine();
                sb.AppendLine($"> 注：父单底稿共 {parentCtx.SharedContextTotalLines} 行（{FormatFileSize(parentCtx.SharedContextTotalBytes)}），上方仅内联预算内前段；如需其余细节请按需分段读取 `{parentCtx.SharedContextDocAbsolutePath}`。");
            }

            AppendParentReferenceFiles(sb, parentCtx, profile);
            sb.AppendLine();
            sb.AppendLine("---");
            sb.AppendLine();
        }

        sb.AppendLine($"你正在执行工作流编排工单 **#{task.Id}：{task.Title}** 的步骤 **`{stepId}`**。");
        if (!hasSharedParentPrefix)
        {
            sb.AppendLine($"- 仓库：{config.RepositoryName}（{repoIdMeta}主分支：`{config.BaseBranch}`）");
            if (!string.IsNullOrWhiteSpace(config.RepositoryId))
            {
                sb.AppendLine($"- **多仓库精准定位**：调用看板 MCP 工具时请始终携带 `repoId=\"{config.RepositoryId}\"`，避免用户切换看板视图时操作到其他仓库。");
            }
        }
        sb.AppendLine($"- 优先级：{task.Priority}");
        sb.AppendLine($"- 执行模式：工作流编排（Workflow：`{task.WorkflowId ?? "未指定"}`，当前步骤：`{stepId}`）");
        if (!string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            sb.AppendLine($"- 工单专属存储空间：`{detail.StorageDirPath}`（用于存放方案文档、审查报告、截图等相对路径文件，归档后永久可查）");
        }
        if (detail.ParentTask is not null)
        {
            sb.AppendLine($"- 所属父工单：**#{detail.ParentTask.Id}：{detail.ParentTask.Title}**（状态：{detail.ParentTask.Status}）");
        }
        if (detail.Tags.Count > 0)
        {
            sb.AppendLine($"- 标签：{string.Join(" / ", detail.Tags.Select(t => t.Name))}");
        }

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

        AppendGovernanceSection(sb, task, config, repoArgSuffix, includeLegacySubmitHints: false);

        if (task.ExcludedScopes.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 已排除区域（无需修改，请勿冗余探索）");
            sb.AppendLine("- 以下目录或文件已确认与本工单无关，请勿翻查或改动：");
            foreach (string scope in task.ExcludedScopes)
            {
                sb.AppendLine($"- `{scope}`");
            }
        }

        if (detail.Attachments.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 工单附件与参考图");
            sb.AppendLine($"- 以下附件由工单创建者或设计师附带；如需查看参考图或文件内容，请直接使用{FormatFileReadToolDescription(profile)}打开对应的本地绝对路径：");
            foreach (TaskAttachment att in detail.Attachments)
            {
                string kindTag = att.IsImage ? "图片" : "文件";
                string sizeText = FormatFileSize(att.SizeBytes);
                string relPart = string.IsNullOrWhiteSpace(att.RelativePath) ? string.Empty : $"，相对路径：`{att.RelativePath}`";
                string captionPart = string.IsNullOrWhiteSpace(att.Caption) ? string.Empty : $"（说明：{att.Caption}）";
                sb.AppendLine($"- [{kindTag}] `{att.FileName}`（{sizeText}，{att.MimeType}{relPart}）{captionPart} — 路径：`{att.StoragePath}`");
            }
        }

        if (detail.WorkspaceFiles.Count > 0 || !string.IsNullOrWhiteSpace(detail.StorageDirPath))
        {
            sb.AppendLine();
            sb.AppendLine("## 工单专属存储空间与文档维护");
            if (!string.IsNullOrWhiteSpace(detail.StorageDirPath))
            {
                sb.AppendLine($"- 专属目录：`{detail.StorageDirPath}`（**独立于代码工作区，工单归档后永久保留**）。");
            }
            sb.AppendLine("- 可通过 `board_manage_attachments` 或文件工具在该目录下读写计划文档、审查报告与相对路径资源。");

            HashSet<string> listedAttachmentIds = detail.Attachments.Select(a => a.Id).ToHashSet(StringComparer.Ordinal);
            List<TaskStorageFileInfo> unshownFiles = detail.WorkspaceFiles
                .Where(f => string.IsNullOrEmpty(f.AttachmentId) || !listedAttachmentIds.Contains(f.AttachmentId))
                .ToList();
            if (unshownFiles.Count > 0)
            {
                sb.AppendLine("- 存储空间内其他文档与资源：");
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
                    string captionPart = string.IsNullOrWhiteSpace(file.Caption) ? string.Empty : $"（说明：{file.Caption}）";
                    sb.AppendLine($"  - [{roleBadge}] `{file.RelativePath}`（{FormatFileSize(file.SizeBytes)}，{file.MimeType}）{captionPart} — 本地路径：`{file.StoragePath}`");
                }
            }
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

        sb.AppendLine();
        sb.AppendLine("## 工作流执行与工作区边界");
        bool isReadOnlyStep = string.Equals(workspaceMode, "read_only", StringComparison.OrdinalIgnoreCase) ||
                              string.Equals(workspaceMode, "readonly", StringComparison.OrdinalIgnoreCase) ||
                              string.IsNullOrWhiteSpace(worktreePath);
        if (isReadOnlyStep)
        {
            sb.AppendLine($"- 当前步骤工作区模式：**只读（read_only）**，仓库只读根目录：`{config.RepositoryRoot}`。");
            sb.AppendLine("- **严禁修改仓库源码文件**；文档与审查产物请写入工单专属存储空间。");
        }
        else
        {
            string branchPart = string.IsNullOrWhiteSpace(branchName) ? string.Empty : $"（分支：`{branchName}`）";
            if (vcs.UsesInPlaceWorkspace)
            {
                sb.AppendLine($"- 当前步骤工作区模式：**原地受影响文件备份（isolated / InPlaceBackup）**，工作目录：`{worktreePath}`{branchPart}。");
            }
            else
            {
                sb.AppendLine($"- 当前步骤工作区模式：**独立隔离工作区（isolated）**，专属工作目录：`{worktreePath}`{branchPart}。");
                sb.AppendLine($"- 所有代码修改、构建与提交均须在 `{worktreePath}` 内完成，严禁改动主目录 `{config.RepositoryRoot}`。");
            }
            if (vcs.SupportsLocalCommit)
            {
                sb.AppendLine("- 严禁自行 `git merge` 主分支或 `git push`。");
            }
        }
        sb.AppendLine("- **生命周期托管**：本工单由工作流引擎统一编排各阶段推进、验证与交付门禁；请专注完成下方当前步骤的目标，完成后直接简明汇报并结束本轮，由工作流引擎接管下一步。");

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
        VcsCapabilities? vcsCapabilities = null)
    {
        HarnessPromptProfile profile = promptProfile ?? HarnessPromptProfile.Generic;
        VcsCapabilities vcs = vcsCapabilities ?? VcsCapabilities.GitDefault;
        string baseBranch = string.IsNullOrWhiteSpace(config?.BaseBranch) ? "main" : config.BaseBranch.Trim();
        string remoteName = string.IsNullOrWhiteSpace(config?.RemoteName) ? "origin" : config.RemoteName.Trim();
        string repoArgSuffix = BuildRepoIdArgSuffix(config?.RepositoryId);
        string rebaseCmdHint = $"若有远端 `{remoteName}` 请执行 `git fetch {remoteName}` 与 `git rebase {remoteName}/{baseBranch}`（若为无远端的本地仓库，直接执行 `git rebase {baseBranch}`）";
        StringBuilder sb = new();
        sb.AppendLine($"工单 **#{task.Id}：{task.Title}** 在串行合并与验证阶段失败，需要处理后重新提交。");
        if (!string.IsNullOrWhiteSpace(config?.RepositoryId))
        {
            sb.AppendLine($"- 所属仓库：{config.RepositoryName}（`repoId=\"{config.RepositoryId}\"`，调用看板 MCP 工具时请始终携带该 `repoId`）");
        }
        sb.AppendLine($"- 专属隔离目录：`{task.WorktreePath}`");
        if (vcs.SupportsLocalCommit && !string.IsNullOrWhiteSpace(task.BranchName))
        {
            sb.AppendLine($"- 专属分支：`{task.BranchName}`");
        }
        sb.AppendLine($"- 失败原因：{failureReason}");
        IReadOnlyList<string> failedTests = failureKind == Enum_MergeFailureKind.PushRejected
            ? []
            : MergeFailureSummaryHelper.ExtractFailedTestNames(outputLog);
        if (failedTests.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine("## 失败测试用例速览");
            foreach (string testName in failedTests)
            {
                sb.AppendLine($"- `{testName}`");
            }
            sb.AppendLine("- **修复原则**：逐条核对失败用例。若因本次系统规则/接口修改导致旧测试预期过时，请同步更新旧测试；若属于新代码引入的回归缺陷，请修复生产代码。严禁靠删除测试或放宽断言绕过失败。");
        }
        sb.AppendLine();
        sb.AppendLine("## 失败日志摘录");
        sb.AppendLine("```text");
        sb.AppendLine(outputLog);
        sb.AppendLine("```");
        sb.AppendLine();
        sb.AppendLine("## 处理步骤");
        if (vcs.UsesInPlaceWorkspace)
        {
            sb.AppendLine($"1. 本仓库处于**原地局部备份模式（串行执行与测试）**，请直接在工作目录 `{task.WorktreePath}` 内处理，切勿手动删除或切离当前工作分支。");
        }
        else
        {
            sb.AppendLine($"1. 仅在 `{task.WorktreePath}` 目录内工作，切勿修改主仓库目录。");
        }
        if (!vcs.SupportsLocalCommit)
        {
            string nonGitModeText = vcs.UsesInPlaceWorkspace
                ? "2. 当前仓库为非 Git 原地受影响文件备份模式（无需执行 `git` 命令）。请直接检查失败日志并在当前目录内完成修复。"
                : "2. 当前仓库为非 Git 隔离模式（无需执行 `git` 命令）。请直接检查失败日志并在隔离目录内完成修复。";
            sb.AppendLine(nonGitModeText);
            sb.AppendLine($"3. 若项目配置了测试，请调用 `board_run_tests(taskId={task.Id}{repoArgSuffix})` 等待通过后，直接调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=...)` 重新送审交付。");
            return sb.ToString();
        }
        if (failureKind == Enum_MergeFailureKind.PushRejected)
        {
            sb.AppendLine($"2. 本次仅因远端主干推进导致推送被拒（**并非代码或测试失败**）。请在 Worktree 内同步主干：{rebaseCmdHint}。");
            sb.AppendLine($"3. **若变基无冲突（或仅解决了纯文档/非代码文件冲突），无需重跑 `board_run_tests`**，直接调用 MCP 工具 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=...)` 重新进入合并队列（合并队列将自动校验并复用已通过的测试结果秒级合入）即可结束本轮。");
            sb.AppendLine($"4. 仅当变基发生代码文件冲突并修改了代码时，才需要在提交 `git commit` 后通过 `board_run_tests(taskId={task.Id}{repoArgSuffix})` 重跑托管测试（避免在终端直接并发跑全量测试争抢多核 CPU），待通过后再调用 `board_submit_for_merge`。");
        }
        else if (failureKind == Enum_MergeFailureKind.RebaseConflict)
        {
            sb.AppendLine($"2. 本次为变基冲突，请在 Worktree 内解决冲突：{rebaseCmdHint}。");
            sb.AppendLine($"3. 若本次冲突仅涉及纯文档/非代码文件且未改动代码逻辑，解决并完成变基后可直接调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=...)`（合并队列支持纯文档解冲突复用历史测试）。");
            sb.AppendLine($"4. 若解决冲突时修改了代码文件，请在完成变基并提交后通过 MCP 工具 `board_run_tests(taskId={task.Id}{repoArgSuffix})` 将全量构建与测试交由 AgentBoard 托管队列统一限流执行，拿到返回的 `waitTestCommand` 后请{FormatWaitGuidance(profile)}（避免在终端直接并发运行全量测试争抢多核 CPU；重试工单会自动优先排队）。测试通过后再调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=...)` 并结束本轮。");
        }
        else
        {
            sb.AppendLine($"2. 如果是变基冲突，请在 Worktree 内解决冲突：{rebaseCmdHint}。");
            sb.AppendLine($"3. 修复并提交 `git commit` 后，通过 MCP 工具 `board_run_tests(taskId={task.Id}{repoArgSuffix})` 将全量构建与测试交由 AgentBoard 托管队列统一限流执行，拿到返回的 `waitTestCommand` 后请{FormatWaitGuidance(profile)}（避免在终端直接并发运行全量测试争抢多核 CPU；重试工单会自动优先排队）。");
            sb.AppendLine($"4. 托管测试全部通过后调用 MCP 工具 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=...)` 重新进入合并队列（变基到主干无代码文件冲突时合并队列将直接复用测试结果秒级合入，且重试工单优先出队）。**提交合并后请直接简明汇报并结束本轮，无需常驻等待合入完成**；若仍遇冲突或失败，看板会自动拉起新的轻量化修复会话跟进。");
        }
        sb.AppendLine("5. 该 Worktree 分支已包含原开发提交，请先执行 `git status` 与 `git log -n 5 --oneline`，直接针对上方情况精准处理，不要从零重读整个代码库。");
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
        string repoArgSuffix = BuildRepoIdArgSuffix(config.RepositoryId);
        if (detail.Subtasks.Count > 0)
        {
            sb.AppendLine("## 全部子工单交付汇总");
            foreach (TaskItem sub in detail.Subtasks.OrderBy(item => item.Id))
            {
                string commitPart = !string.IsNullOrWhiteSpace(sub.MergedCommitHash)
                    ? $"合入提交 `{sub.MergedCommitHash[..Math.Min(12, sub.MergedCommitHash.Length)]}`"
                    : !string.IsNullOrWhiteSpace(sub.DeliveredBranchHash)
                        ? $"交付 `{sub.DeliveredBranchHash[..Math.Min(12, sub.DeliveredBranchHash.Length)]}`"
                        : "无提交哈希";
                string govSuffix = sub.CurrentScopeRevision > 0 || sub.LatestReviewVerdict != Enum_ReviewVerdict.None
                    ? $"，范围Rev.{sub.CurrentScopeRevision}，评审={sub.LatestReviewVerdict}"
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
                AppendParentAuditInstructions(sb, detail, config, profile, vcs);
            }

            sb.AppendLine("## 执行要求（统筹父单自动收尾）");
            sb.AppendLine("1. 你所依赖的全部子工单均已终结（上方已汇总各子单的提交哈希与交付摘要）。");
            if (requiresParentAudit)
            {
                sb.AppendLine("2. **须先完成上方独立审计轮次并达成共识后再执行收尾关闭**：确认审计已登记 `Passed` 后，再根据本总单的任务目标与设计文档完成收尾工作（例如验收成果、按需产出 Walkthrough/汇总文档、向用户汇报）。");
            }
            else
            {
                sb.AppendLine("2. 请根据本总单的任务目标与设计文档完成收尾工作（例如验收成果、产出汇总示意图/文档、或简明向用户汇报全部子单完成情况）。");
            }
            sb.AppendLine($"3. 若无需改代码合入主目录，收尾完成后直接调用 `board_complete_task(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 结束父单。");
            string workspaceStep = vcs.SupportsLocalCommit
                ? $"若收尾需要修改仓库代码或文档并合入 `{config.BaseBranch}`，请先调用 `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取专属 Worktree 与分支；**若仅修改文档等非代码文件，提交 commit 后直接调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 即可（无需调用 `board_run_tests` 排队）**；若修改了代码，则在测试通过并提交后调用 `board_submit_for_merge` 结束本轮（无需常驻等待合入）。"
                : $"若收尾需要修改仓库文件，请先调用 `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取专属隔离目录；完成修改并按需通过 `board_run_tests` 后调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 结束本轮（无需执行 git 命令）。";
            sb.AppendLine($"4. {workspaceStep}");
            return;
        }

        sb.AppendLine("## 执行要求（仅制定方案模式）");
        sb.AppendLine("1. **本阶段只允许阅读代码、调研架构并制定详细实现方案，严禁修改任何代码文件或执行提交。**");
        string commitWord = vcs.SupportsLocalCommit ? "工作区与本地提交" : "隔离目录修改";
        string scopeTip = "方案中请给出清晰的实现步骤、涉及文件（可同步传入 `proposedScopes`，统一使用仓库相对路径：单文件填精确路径如 `Src/Foo.cs`，目录须带 `/**` 或末尾 `/` 如 `Src/Foo/**`）、边界风险、**受本次修改影响的既有测试范围**（通过符号引用检索区分需保留防回归与需同步更新断言的旧测试）与验证计划。";
        if (hasPreloadedContext)
        {
            sb.AppendLine("2. **优先复用预加载上下文**：上方已提供父单调研底稿或实时代码切片，请直接基于已给锚点深入分析，避免重复全仓目录扫描。");
            sb.AppendLine($"3. {scopeTip}");
            sb.AppendLine($"4. 方案完成后，调用 MCP 工具 `board_submit_plan(taskId={task.Id}{repoArgSuffix}, summary=\"...\", planDocPath=\"...\", proposedScopes=[...])`，然后停下来等待用户亲自审阅并回复。");
            sb.AppendLine("5. **不要自行进入开发，也不要将任务标记为完成。**");
            sb.AppendLine($"6. 当用户在当前会话中明确批准开工后，请先调用 MCP 工具 `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取为你新分配的专属隔离目录，再完成开发、测试与{commitWord}，最后调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 送入交付队列后即可结束本轮。");
        }
        else
        {
            sb.AppendLine($"2. {scopeTip}");
            sb.AppendLine($"3. 方案完成后，调用 MCP 工具 `board_submit_plan(taskId={task.Id}{repoArgSuffix}, summary=\"...\", planDocPath=\"...\", proposedScopes=[...])`，然后停下来等待用户亲自审阅并回复。");
            sb.AppendLine("4. **不要自行进入开发，也不要将任务标记为完成。**");
            sb.AppendLine($"5. 当用户在当前会话中明确批准开工后，请先调用 MCP 工具 `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取为你新分配的专属隔离目录，再完成开发、测试与{commitWord}，最后调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"...\")` 送入交付队列后即可结束本轮。");
        }
    }

    private static void AppendAutoImplementInstructions(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config,
        string? worktreePath,
        string? branchName,
        HarnessPromptProfile profile,
        VcsCapabilities vcs,
        bool hasPreloadedContext = false)
    {
        string repoArgSuffix = BuildRepoIdArgSuffix(config.RepositoryId);
        string presetHint = config.VerifyPresets.Count > 0
            ? $"（当前项目可用预设：{string.Join(" / ", config.VerifyPresets.Keys)}）"
            : string.Empty;
        sb.AppendLine("## 执行要求（自动开发模式）");
        if (vcs.SupportsLocalCommit)
        {
            if (vcs.UsesInPlaceWorkspace)
            {
                sb.AppendLine($"1. 本仓库体量较大，已自动启用**原地局部备份模式（串行执行与测试）**：工作目录为 `{worktreePath}`（已切至专属分支 `{branchName}`，原有脏改动已预备份、原有未跟踪文件已登记保护）。**请直接在当前目录修改、构建、测试，提交时请使用精准的 `git add <修改的文件>` + `git commit`（避免 `git add -A` 误提交无关的既有未跟踪文件，且严禁手动切换分支）。**");
                sb.AppendLine($"2. 严禁自行 `git merge {config.BaseBranch}` 或 `git push`。若该分支已有历史提交（例如重试恢复），请先运行 `git status` 与 `git log -n 5 --oneline` 检查已有进度，避免重复从零开发。");
            }
            else
            {
                sb.AppendLine($"1. 你的专属开发目录是：`{worktreePath}`（分支：`{branchName}`）。**所有文件修改、构建、测试和 git 提交都必须在该 Worktree 目录内进行，严禁改动主目录 `{config.RepositoryRoot}` 中的文件。**");
                sb.AppendLine($"2. 严禁自行 `git merge {config.BaseBranch}` 或 `git push`。若该分支已有历史提交（例如重试恢复），请先运行 `git status` 与 `git log -n 5 --oneline` 检查已有进度，避免重复从零开发。");
            }
        }
        else
        {
            if (vcs.UsesInPlaceWorkspace)
            {
                sb.AppendLine($"1. 本仓库体量较大，已自动启用**原地受影响文件备份模式（串行执行与测试）**：工作目录为 `{worktreePath}`（VCS 模式：{vcs.VcsKind}；批准范围与参考文件已预先备份用于异常/取消回滚，无需执行 `git` 命令）。**请直接在当前目录内修改已批准范围的文件。**");
                sb.AppendLine("2. 如需修改批准范围之外的文件，必须先调用 `board_manage_governance(action=\"request_expand\", ...)` 获批后再编辑，以便系统先备份新增受影响文件的原始版本。");
            }
            else
            {
                sb.AppendLine($"1. 你的专属隔离目录是：`{worktreePath}`（VCS 模式：{vcs.VcsKind}）。**所有文件修改、构建与测试都必须在该隔离目录内进行，严禁改动主目录 `{config.RepositoryRoot}` 中的文件；无需执行 `git` 命令。**");
                sb.AppendLine("2. 如需确认当前相对基线改了哪些文件，或遇到需要调整范围的情况，请调用 `board_manage_governance` 检查或申请扩范围。");
            }
        }
        sb.AppendLine($"3. **同步定位并更新受影响的旧测试**：修改既有系统的接口、规则、默认值或状态机时，必须先检索引用了被改符号的测试文件，同步修复或更新受影响的旧测试（区分“旧测试预期过时需同步更新”与“新代码引入回归缺陷”，严禁靠删除测试或放宽断言绕过）。");
        string commitClause = vcs.SupportsLocalCommit ? "并提交 `git add` / `git commit` 确保工作区干净后" : "并自查修改无误后";
        bool asyncSubmitEligible = config.EnableAsyncSubmitVerification &&
            task.AutoMerge &&
            config.ReviewPolicy != Enum_ReviewPolicy.RequiredHuman;
        if (asyncSubmitEligible)
        {
            sb.AppendLine($"4. **Submit-and-Exit 异步交付模式已开启**：完成功能与局部受影响测试（{commitClause}），可直接调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"简述本次改动与自测结果\")` 送交后台异步验证与交付队列（无需在本地阻塞运行或挂起等待全量 `board_run_tests`；仅当需要提前排查跨模块影响时可按需调用 `board_run_tests`）。");
            sb.AppendLine("5. **提交成功后立即简明汇报并结束本轮**；全量构建测试（及独立 Diff 审查）由后台交付队列异步完成，若未通过看板会自动拉起修复会话跟进。");
        }
        else
        {
            sb.AppendLine($"4. 完成功能与旧测试更新{commitClause}，若项目配置了验证命令，请调用 MCP 工具 `board_run_tests(taskId={task.Id}{repoArgSuffix})`{presetHint}（**若本次改动全部为文档等非代码文件，可跳过 `board_run_tests` 并直接调用 `board_submit_for_merge`**）将构建与测试交由 AgentBoard 托管队列统一限流执行，拿到返回的 `waitTestCommand` 后请{FormatWaitGuidance(profile)}（避免在终端直接并发跑全量测试抢占多核 CPU；开发期仅建议运行精确定向测试）。");
            if (task.AutoMerge)
            {
                if (config.RequireWaitMergeAfterSubmit)
                {
                    sb.AppendLine($"5. 验证完成后，调用 MCP 工具 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"简述本次改动与验证结果\")` 进入串行校验与交付队列；收到返回的 `waitMergeCommand` 后，请{FormatWaitGuidance(profile)}。");
                }
                else
                {
                    sb.AppendLine($"5. 验证完成后，调用 MCP 工具 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"简述本次改动与验证结果\")` 进入串行校验与交付队列。**提交成功后直接向用户简明汇报并结束本轮即可，无需再挂起等待合入**；交付成功后看板会自动标记会话，若遇冲突或验证失败，看板会自动拉起轻量化修复会话处理（新旧会话均记录在本工单下）。");
                }
            }
            else
            {
                sb.AppendLine($"5. 本工单采用**保留隔离交付模式（AutoMerge=false）**：交付前同样必须先通过受影响测试验证并修复旧测试，调用 `board_submit_for_merge(taskId={task.Id}{repoArgSuffix}, summary=\"简述本次改动与验证结果\")`，看板会校验工作区、范围与测试验证记录并标记为已完成，保留隔离目录供母单或人工验收。");
            }
        }
        if (task.ParentTaskId.HasValue)
        {
            sb.AppendLine($"6. 如遇需要修改范围外文件或难以决断的设计/策略问题（如预算或质量检查受限），**严禁直接跳过父单找人工介入**：请先调用 `board_manage_governance(action=\"request_expand\", taskId={task.Id}{repoArgSuffix}, ...)` 或向父单 `#{task.ParentTaskId.Value}` 发消息说明原因，再调用 `board_wait_tasks(callerTaskId={task.Id}, targetTaskIds=[]{repoArgSuffix}, reason=\"等待父单设计师裁决\")` 挂起等待父单设计师回复（系统会自动唤醒父单设计师会话评价并给出批准或替代方案）；仅在环境彻底损坏或无法恢复时才调用 `board_report_blocked(taskId={task.Id}{repoArgSuffix}, reason=\"...\")` 上报阻塞。");
        }
        else
        {
            sb.AppendLine($"6. 如遇无法自行决断的阻塞问题，请调用 `board_report_blocked(taskId={task.Id}{repoArgSuffix}, reason=\"...\")` 通知人工介入。");
        }
        sb.AppendLine();
        sb.AppendLine("## 上下文与 Token 开销控制建议");
        if (hasPreloadedContext)
        {
            sb.AppendLine("- **严禁重复全仓探索（优先复用预加载上下文）**：父单与服务端已将前置调研结论、最新核心代码切片或边界排除范围注入上方上下文。请**直接基于已给锚点与切片开始设计与修改**，禁止先做全仓目录遍历或宽泛全文检索，禁止翻查「已排除区域」内的文件；仅在行号偏移或涉及未覆盖符号时，才做最小范围的定点检索与分段补读。");
        }
        if (profile.SupportsSubagentDelegation && !string.IsNullOrWhiteSpace(profile.SubagentGuidance))
        {
            sb.AppendLine($"- **隔离大范围只读调研**：{profile.SubagentGuidance}");
        }
        sb.AppendLine($"- **分段阅读与截断检索**：对超过 250 行的文件先用精准检索定位行号再按区间使用{FormatFileReadToolInline(profile)}分段读取；使用搜索工具时加上结果数量上限（如 `Select-Object -First 60`），防止单轮注入数万 Token 拖慢后续所有轮次。");
    }

    private static void AppendGovernanceSection(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config,
        string repoArgSuffix,
        bool includeLegacySubmitHints = true)
    {
        if (task.AllowedScopes.Count == 0 &&
            config.ScopeEnforcement != Enum_ScopeEnforcementMode.RequireScope &&
            (!includeLegacySubmitHints || config.ReviewPolicy == Enum_ReviewPolicy.None))
        {
            return;
        }

        sb.AppendLine();
        sb.AppendLine("## 批准修改范围与治理约束");
        if (task.AllowedScopes.Count > 0)
        {
            const int maxScopePreview = 20;
            sb.AppendLine($"- **仅允许修改以下批准范围（Scope Rev.{task.CurrentScopeRevision}）**，越界文件将在交卷或交付门禁被拦截：");
            foreach (string scope in task.AllowedScopes.Take(maxScopePreview))
            {
                sb.AppendLine($"  - `{scope}`");
            }
            if (task.AllowedScopes.Count > maxScopePreview)
            {
                sb.AppendLine($"  - ... 等共 {task.AllowedScopes.Count} 项");
            }
            if (includeLegacySubmitHints && task.ParentTaskId.HasValue)
            {
                sb.AppendLine($"- 如需修改范围外文件，**严禁直接强改**，请调用 `board_manage_governance(action=\"request_expand\", taskId={task.Id}{repoArgSuffix}, paths=[...], reason=\"...\")` 提交申请（`paths` 填仓库相对路径：单文件填精确路径如 `Src/Foo.cs`，目录请带 `/**` 或末尾 `/` 如 `Src/Foo/**`）；若未自动批准，系统会自动唤醒父单 `#{task.ParentTaskId.Value}` 的设计师会话评估，请调用 `board_wait_tasks(callerTaskId={task.Id}, targetTaskIds=[]{repoArgSuffix})` 等待裁决（不要直接调用 `board_report_blocked` 标记失败）。");
            }
            else
            {
                sb.AppendLine($"- 如需修改范围外文件，**严禁直接强改**，请调用 `board_manage_governance(action=\"request_expand\", taskId={task.Id}{repoArgSuffix}, paths=[...], reason=\"...\")` 申请扩范围（`paths` 填仓库相对路径：单文件填精确路径，目录请带 `/**` 或末尾 `/` 如 `Src/Foo/**`）。");
            }
        }
        else if (config.ScopeEnforcement == Enum_ScopeEnforcementMode.RequireScope)
        {
            sb.AppendLine("- **仓库已开启强制范围校验（RequireScope）**：开工前或交卷前必须通过方案审批或扩范围获得明确批准路径。");
        }

        bool deferReviewToIndependentDiff = config.EnableAsyncSubmitVerification &&
            task.AutoMerge &&
            config.IndependentDiffReview.Enabled &&
            config.ReviewPolicy == Enum_ReviewPolicy.Agent;
        if (includeLegacySubmitHints && config.ReviewPolicy != Enum_ReviewPolicy.None)
        {
            if (deferReviewToIndependentDiff)
            {
                sb.AppendLine($"- **交付前独立 Diff 审查**：本仓库已启用合并队列自动独立 Diff 审查（`ReviewPolicy={config.ReviewPolicy}`），直接调用 `board_submit_for_merge` 即可由后台只读独立审查员完成代码审阅，无需在开发会话内重复自审。");
            }
            else
            {
                sb.AppendLine($"- **交付前需完成代码审阅记录（ReviewPolicy={config.ReviewPolicy}）**：在提交 `board_submit_for_merge` 前调用 `board_manage_governance(action=\"record_review\", taskId={task.Id}{repoArgSuffix}, verdict=\"Passed\")`（服务端会自动采集当前工作区树指纹，无需手传 `candidateFingerprint`）。");
            }
        }
    }

    private static void AppendParentReferenceFiles(StringBuilder sb, ParentContextSnapshot parentCtx, HarnessPromptProfile profile)
    {
        if (parentCtx.ReferenceFiles.Count == 0)
        {
            return;
        }

        sb.AppendLine($"- 父单其他参考文档/图片（如需查看请直接用{FormatFileReadToolInline(profile)}读取对应绝对路径）：");
        foreach (TaskStorageFileInfo file in parentCtx.ReferenceFiles)
        {
            string captionPart = string.IsNullOrWhiteSpace(file.Caption) ? string.Empty : $"（说明：{file.Caption}）";
            sb.AppendLine($"  - `{file.RelativePath}`（{FormatFileSize(file.SizeBytes)}，{file.MimeType}）{captionPart} — `{file.StoragePath}`");
        }
    }

    private static void AppendHydratedContextSection(
        StringBuilder sb,
        HydratedContextPack pack,
        HarnessPromptProfile profile)
    {
        sb.AppendLine();
        sb.AppendLine("## 预水合代码上下文（服务端基于当前工作区最新代码实时切片）");
        if (pack.Snippets.Count > 0)
        {
            sb.AppendLine($"- 以下 {pack.Snippets.Count} 段核心代码（共 {FormatFileSize(pack.TotalBytes)}）已按设计师给出的 `contextRefs` 实时提取并附带行号，可直接作为修改基准：");
            foreach (HydratedContextSnippet snippet in pack.Snippets)
            {
                string symbolPart = string.IsNullOrWhiteSpace(snippet.SymbolName) ? string.Empty : $"，符号：`{snippet.SymbolName}`";
                string truncatedPart = snippet.Truncated ? "，已按预算截断" : string.Empty;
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
            sb.AppendLine($"- **完整上下文磁盘包（已超越内联预算，完整片段已导出）**：`{pack.DiskPackPath}`（共 {FormatFileSize(pack.DiskPackBytes)}，如需未截断源码请直接用{FormatFileReadToolInline(profile)}分段读取，无需全仓搜索）。");
        }

        if (pack.DeferredRefs.Count > 0)
        {
            sb.AppendLine();
            sb.AppendLine($"- 以下锚点未内联（如需查看请按需用{FormatFileReadToolInline(profile)}定点分段读取）：");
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
            sb.AppendLine($"- 工单 #{pre.TaskId}《{pre.Title}》（交付/提交：`{hashPart}`）：{pre.CompletionSummary ?? "已完成合入"}");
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
                sb.AppendLine($"  - Walkthrough：`{pre.WalkthroughAbsolutePath}`（如需核对细节可按需用{FormatFileReadToolInline(profile)}分段读取）");
            }
        }
    }

    private static void AppendCollaborationInstructions(StringBuilder sb, TaskItem task, HarnessPromptProfile profile)
    {
        sb.AppendLine();
        sb.AppendLine("## 跨工单协同能力（按需使用）");
        sb.AppendLine($"- 如需拆分独立子任务（例如美术资源生成、独立前置模块），派发前先调用 `board_list_tasks(activeOnly=true)` 排查是否有改动同一模块的未完成工单（必要时填入 `dependencyIds` 避免并行冲突），再调用 `board_create_task(parentTaskId={task.Id}, publishImmediately=true, ...)` 派发子单，并调用 `board_wait_tasks(callerTaskId={task.Id}, targetTaskIds=[...], timeoutSeconds=300)` 进入限时等待（会临时释放执行槽，避免死锁）。");
        sb.AppendLine("- 可调用 `board_inspect_task_commits(taskId=...)` 检查相关工单的提交列表与改动文件。");
        sb.AppendLine($"- 如发现未预期的需求歧义或耦合需紧急通知相关工单，可调用 `board_send_message(targetTaskId=..., fromTaskId={task.Id}, content=..., attachmentPaths=[...])` 写入对方工单信箱（支持附带参考图或文件）；也可用 `board_list_messages(taskId={task.Id})` 查阅发给本工单的消息，若消息附带 `attachments` 可直接用{FormatFileReadToolInline(profile)}读取 `storagePath`。");
    }

    private static void AppendParentAuditInstructions(
        StringBuilder sb,
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        HarnessPromptProfile profile,
        VcsCapabilities vcs)
    {
        TaskItem task = detail.Task;
        string repoArgSuffix = BuildRepoIdArgSuffix(config.RepositoryId);
        string auditGuidance = string.IsNullOrWhiteSpace(profile.AuditSubagentGuidance)
            ? HarnessPromptProfile.Generic.AuditSubagentGuidance
            : profile.AuditSubagentGuidance.Trim();

        sb.AppendLine("## 父单验收前独立审计轮次（强制门禁，达成共识前禁止收尾）");
        sb.AppendLine($"1. **完整改动审查**：汇总本父单下所有已完成子单的改动文件与实现目标，确认当前主干或交付基线上的整体变更一致性（审计轮次上限：`MaxParentAuditRounds={config.MaxParentAuditRounds}`，请按严重程度分级 `[P0]`/`[P1]` 阻塞项与 `[P2]`/`[Nit]` 建议项）。");
        sb.AppendLine($"2. **派遣独立子代理审查**：{auditGuidance}");
        if (detail.Governance is { ParentAuditRoundCount: > 0 } govSummary)
        {
            string prevCommitHint = string.IsNullOrWhiteSpace(govSummary.LatestParentAuditCommitHash)
                ? "上一轮审计基线"
                : $"`git diff {govSummary.LatestParentAuditCommitHash[..Math.Min(12, govSummary.LatestParentAuditCommitHash.Length)]}..HEAD`";
            sb.AppendLine($"   - **R2+ 增量 Diff 复审（当前已完成 {govSummary.ParentAuditRoundCount} 轮，上轮结论：{govSummary.LatestParentAuditVerdict}，剩余阻塞项：{govSummary.LatestParentAuditBlockingCount}）**：本轮复审请直接使用 `pro` 档位模型并**仅增量核查 {prevCommitHint} 及上一轮阻塞问题是否已修复**，严禁对未变动模块重新全仓通读。");
            if (govSummary.LatestParentAuditFindings.Count > 0)
            {
                foreach (string f in govSummary.LatestParentAuditFindings.Take(8))
                {
                    sb.AppendLine($"     - 上轮遗留项：{f}");
                }
            }
        }
        sb.AppendLine("3. **重点审计内容（清理技术债与不干净的程序边界）**：独立子代理必须重点核查：");
        sb.AppendLine("   - 功能正确性与回归风险（含跨子单集成边界与受影响旧测试）；");
        sb.AppendLine("   - **清理技术债**：重复逻辑、死代码、临时绕过/补丁式写法、硬编码常量、缺失或弱化的断言、过时注释与配置；");
        sb.AppendLine("   - **清理不干净的程序边界**：职责泄漏、跨层耦合、接口契约漂移、异常吞没与资源生命周期边界。");
        sb.AppendLine("4. **发现问题 → 修正 → 派新独立子代理循环审查直到共识**：");
        string fixHint = vcs.SupportsLocalCommit
            ? $"在父单进行修正（可调用 `board_update_task(taskId={task.Id}{repoArgSuffix}, autoMerge=true)` + `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取隔离 Worktree 修正，或派发修复子单并等待其合入）"
            : $"在父单进行修正（可调用 `board_start_implementation(taskId={task.Id}{repoArgSuffix})` 获取隔离目录修正，或派发修复子单并等待其合入）";
        sb.AppendLine($"   - 若发现任何问题：先调用 `board_manage_governance(action=\"record_parent_audit\", taskId={task.Id}{repoArgSuffix}, verdict=\"NeedsChanges\", auditorId=\"<本轮唯一ID>\", findings=[\"问题1\", ...], summary=\"...\", reportContent=\"...\")` 记录本轮审计；随后{fixHint}。");
        sb.AppendLine("   - **严禁复用历史轮次的子代理**：每次修正完成后，必须派遣**全新的独立子代理**（使用新的 `auditorId`）重新审查，循环上述步骤直到双方达成共识。");
        sb.AppendLine($"5. **达成共识后登记放行**：当独立子代理确认全部问题已清零且双方达成共识后，调用 `board_manage_governance(action=\"record_parent_audit\", taskId={task.Id}{repoArgSuffix}, verdict=\"Passed\", auditorId=\"<最终轮唯一ID>\", summary=\"双方达成共识，无遗留技术债与边界问题\", reportContent=\"...\")`；登记通过后才允许执行收尾（编写 Walkthrough、汇报并调用 `board_complete_task` 或 `board_submit_for_merge`）。");
        sb.AppendLine();
    }

    private static string BuildRepoIdArgSuffix(string? repositoryId)
    {
        return string.IsNullOrWhiteSpace(repositoryId)
            ? string.Empty
            : $", repoId=\"{repositoryId.Trim()}\"";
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

    private static string FormatWaitGuidance(HarnessPromptProfile profile)
    {
        return string.IsNullOrWhiteSpace(profile.WaitCommandGuidance)
            ? HarnessPromptProfile.Generic.WaitCommandGuidance
            : profile.WaitCommandGuidance.Trim();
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
