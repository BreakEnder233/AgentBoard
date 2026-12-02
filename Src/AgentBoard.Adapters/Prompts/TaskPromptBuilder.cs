using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Prompts;

public static class TaskPromptBuilder
{
    public static string BuildSessionTitle(TaskItem task)
    {
        string modePrefix = task.ExecutionMode == Enum_ExecutionMode.PlanOnly ? "Plan" : "Dev";
        return $"[#{task.Id}][{modePrefix}] {task.Title}";
    }

    public static string BuildInitialPrompt(
        TaskDetailSnapshot detail,
        BoardProjectConfig config,
        string? worktreePath,
        string? branchName,
        IReadOnlyList<string>? tagPromptHints = null)
    {
        TaskItem task = detail.Task;
        StringBuilder sb = new();

        sb.AppendLine($"你正在执行项目看板工单 **#{task.Id}：{task.Title}**。");
        sb.AppendLine($"- 仓库：{config.RepositoryName}（主分支：`{config.BaseBranch}`）");
        sb.AppendLine($"- 优先级：{task.Priority}");
        sb.AppendLine($"- 执行模式：{(task.ExecutionMode == Enum_ExecutionMode.PlanOnly ? "仅制定方案（PlanOnly）" : "自动开发（AutoImplement）")}");
        sb.AppendLine($"- 交付方式：{(task.AutoMerge ? "通过串行合并队列验证并合入主分支" : "保留在任务分支待母单或人工验收（不自动推送主分支）")}");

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
            sb.AppendLine();
            sb.AppendLine("## 前置已完成工单交付记录");
            foreach (PrerequisiteHandoff pre in detail.Prerequisites)
            {
                string hashPart = string.IsNullOrWhiteSpace(pre.MergedCommitHash) ? "无" : pre.MergedCommitHash[..Math.Min(12, pre.MergedCommitHash.Length)];
                sb.AppendLine($"- 工单 #{pre.TaskId}《{pre.Title}》（提交：`{hashPart}`）：{pre.CompletionSummary ?? "已完成合入"}");
            }
        }

        sb.AppendLine();
        if (task.ExecutionMode == Enum_ExecutionMode.PlanOnly)
        {
            AppendPlanOnlyInstructions(sb, detail, config);
        }
        else
        {
            AppendAutoImplementInstructions(sb, task, config, worktreePath, branchName);
        }

        AppendCollaborationInstructions(sb, task);
        return sb.ToString();
    }

    public static string BuildMergeRetryPrompt(TaskItem task, string failureReason, string outputLog)
    {
        StringBuilder sb = new();
        sb.AppendLine($"工单 **#{task.Id}：{task.Title}** 在串行合并与验证阶段失败，需要修复后重新提交。");
        sb.AppendLine($"- 专属 Worktree 目录：`{task.WorktreePath}`");
        sb.AppendLine($"- 专属分支：`{task.BranchName}`");
        sb.AppendLine($"- 失败原因：{failureReason}");
        sb.AppendLine();
        sb.AppendLine("## 失败日志摘录");
        sb.AppendLine("```text");
        sb.AppendLine(outputLog);
        sb.AppendLine("```");
        sb.AppendLine();
        sb.AppendLine("## 修复步骤");
        sb.AppendLine($"1. 仅在 `{task.WorktreePath}` 目录内工作，切勿修改主仓库目录。");
        sb.AppendLine("2. 如果是变基冲突，请在 Worktree 内执行 `git fetch origin` 与 `git rebase origin/main` 并解决冲突。");
        sb.AppendLine($"3. 修复并提交 `git commit` 后，通过 MCP 工具 `board_run_tests(taskId={task.Id})` 将全量构建与测试交由 AgentBoard 托管队列统一限流执行（立即以非守护后台命令运行返回的 `waitTestCommand` 并结束本轮零消耗等待，**禁止在终端直接运行全量 `dotnet test` 争抢多核 CPU**；重试工单会自动优先排队）。");
        sb.AppendLine($"4. 托管测试全部通过后调用 MCP 工具 `board_submit_for_merge(taskId={task.Id}, summary=...)` 重新进入合并队列（变基到主干无代码文件冲突时合并队列将直接复用测试结果秒级合入，且重试工单优先出队），并立即以非守护后台命令运行其返回的 `waitMergeCommand` 等待合入结果通知后再向用户汇报完成。");
        return sb.ToString();
    }

    private static void AppendPlanOnlyInstructions(StringBuilder sb, TaskDetailSnapshot detail, BoardProjectConfig config)
    {
        TaskItem task = detail.Task;
        if (detail.Subtasks.Count > 0 && task.DispatchMode == Enum_SessionDispatchMode.WakeBoundSession)
        {
            sb.AppendLine("## 执行要求（统筹父单自动唤醒收尾）");
            sb.AppendLine("1. 你所依赖的全部子工单已经完成（上方已汇总各子单的提交哈希与交付摘要）。");
            sb.AppendLine("2. 请根据本总单的任务类型完成收尾工作（例如验收成果、产出汇总示意图/文档、或简明向用户汇报全部子单完成情况）。");
            sb.AppendLine($"3. 若无需改代码合入主分支，收尾完成后直接调用 `board_complete_task(taskId={task.Id}, summary=\"...\")` 结束父单。");
            sb.AppendLine($"4. 若收尾需要修改仓库代码并合入 `{config.BaseBranch}`，请先调用 `board_start_implementation(taskId={task.Id})` 获取专属 Worktree 与分支，开发测试并提交 commit 后调用 `board_submit_for_merge(taskId={task.Id}, summary=\"...\")`，并立即以非守护后台命令运行返回的 `waitMergeCommand` 等待合入结果通知。");
            return;
        }

        sb.AppendLine("## 执行要求（仅制定方案模式）");
        sb.AppendLine("1. **本阶段只允许阅读代码、调研架构并制定详细实现方案，严禁修改任何代码文件或执行 git 提交。**");
        sb.AppendLine("2. 请给出清晰的实现步骤、涉及文件、边界风险与验证计划。");
        sb.AppendLine($"3. 方案完成后，调用 MCP 工具 `board_submit_plan(taskId={task.Id}, summary=\"...\", planDocPath=\"...\")`，然后停下来等待用户亲自审阅并回复。");
        sb.AppendLine("4. **不要自行进入开发，也不要将任务标记为完成。**");
        sb.AppendLine($"5. 当用户在当前会话中明确批准开工后，请先调用 MCP 工具 `board_start_implementation(taskId={task.Id})` 获取为你新分配的专属 Worktree 路径与分支，再在该 Worktree 中完成开发、测试与本地提交，最后调用 `board_submit_for_merge(taskId={task.Id}, summary=\"...\")` 并立即以非守护后台命令运行其返回的 `waitMergeCommand`（`WaitMsBeforeAsync=500`, `IsDaemon=false`）等待合入结果或冲突修复通知。");
    }

    private static void AppendAutoImplementInstructions(
        StringBuilder sb,
        TaskItem task,
        BoardProjectConfig config,
        string? worktreePath,
        string? branchName)
    {
        sb.AppendLine("## 执行要求（自动开发模式）");
        sb.AppendLine($"1. 你的专属开发目录是：`{worktreePath}`（分支：`{branchName}`）。**所有文件修改、构建、测试和 git 提交都必须在该 Worktree 目录内进行，严禁改动主目录 `{config.RepositoryRoot}` 中的文件。**");
        sb.AppendLine($"2. 严禁自行 `git merge {config.BaseBranch}` 或 `git push`。");
        sb.AppendLine($"3. 完成功能并提交 `git add` / `git commit` 确保工作区干净后，请调用 MCP 工具 `board_run_tests(taskId={task.Id})` 将构建、全量测试与质量检查交由 AgentBoard 托管队列统一限流执行，并立即以非守护后台命令运行其返回的 `waitTestCommand`（`WaitMsBeforeAsync=500`, `IsDaemon=false`）结束本轮零消耗等待（**禁止在终端直接并发跑全量 `dotnet test` 抢占多核 CPU**；开发期间如需快速定位单测也可传 `filter` 参数给 `board_run_tests`）。");
        if (task.AutoMerge)
        {
            sb.AppendLine($"4. 提交完成后，调用 MCP 工具 `board_submit_for_merge(taskId={task.Id}, summary=\"简述本次改动与验证结果\")` 进入串行合并与验证队列；收到返回的 `waitMergeCommand` 后，请立即以非守护后台命令运行它（`WaitMsBeforeAsync=500`, `IsDaemon=false`）并结束本轮进入零消耗等待，待合入 `{config.BaseBranch}` 完成唤醒后再向用户汇报最终合入结果（避免会话停留在等待合入状态）。");
        }
        else
        {
            sb.AppendLine($"4. 本工单采用**分支交付模式（AutoMerge=false）**：提交完成后调用 `board_submit_for_merge(taskId={task.Id}, summary=\"简述本次改动与验证结果\")`，看板会校验分支干净与提交存在并标记为已完成，保留分支与 Worktree 供母单或人工验收。");
        }
        sb.AppendLine($"5. 如遇无法自行决断的阻塞问题，请调用 `board_report_blocked(taskId={task.Id}, reason=\"...\")` 通知人工介入。");
    }

    private static void AppendCollaborationInstructions(StringBuilder sb, TaskItem task)
    {
        sb.AppendLine();
        sb.AppendLine("## 跨工单协同能力（按需使用）");
        sb.AppendLine($"- 如需拆分独立子任务（例如美术资源生成、独立前置模块），派发前先调用 `board_list_tasks(activeOnly=true)` 排查是否有改动同一模块的未完成工单（必要时填入 `dependencyIds` 避免并行冲突），再调用 `board_create_task(parentTaskId={task.Id}, publishImmediately=true, ...)` 派发子单，并调用 `board_wait_tasks(callerTaskId={task.Id}, targetTaskIds=[...], timeoutSeconds=300)` 进入限时等待（会临时释放执行槽，避免死锁）。");
        sb.AppendLine("- 可调用 `board_inspect_task_commits(taskId=...)` 检查相关工单的提交列表与改动文件。");
        sb.AppendLine($"- 如发现未预期的需求歧义或耦合需紧急通知相关工单，可调用 `board_send_message(targetTaskId=..., fromTaskId={task.Id}, content=...)` 写入对方工单信箱；也可用 `board_list_messages(taskId={task.Id})` 查阅发给本工单的消息。");
    }
}
