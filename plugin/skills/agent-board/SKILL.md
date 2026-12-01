---
name: agent-board
description: 使用 AgentBoard 看板 MCP 工具管理开发工单：和用户讨论后创建单个或带依赖关系的批量工单、查询看板进度、执行 PlanOnly 与 AutoImplement 工单并汇报状态。
---

# AgentBoard 协作规范

## 连接检查（首次或重启 Antigravity 后）

如果发现看板中的 `antigravity` 运行环境显示“未连接 / 未就绪”，在终端执行一次同步脚本即可立即接通当前 Antigravity 实例：

```powershell
pwsh -File Tools/AgentBoard/SyncAntigravity.ps1
```

## 一、讨论完需求后替用户新建工单

1. 新建工单前，先调用 `board_list_tasks` 查看现有工单编号和状态，避免重复建单，并在需要时引用已有工单作为前置依赖。
2. 单个需求调用 `board_create_task`；多个存在先后依赖的子任务优先调用 `board_create_task_batch`，使用 `tempKey` 和 `dependsOnTempKeys` 一次性原子创建完整依赖图。
3. 除非用户明确要求“直接发布并立即开始”，否则默认把 `publishImmediately` 设为 `false`（保存为草稿），建完后向用户汇报工单编号、优先级和依赖关系，确认后再调用 `board_publish_task` 发布。
4. 需求尚未定型或涉及重大架构变更的任务，优先设置 `executionMode: "PlanOnly"`，让 AI 先出方案等待用户审阅。
5. 如果需要让新工单等待某个**已在运行中的外部会话**合并推送后再启动，调用 `board_attach_session(sessionId, autoCompleteOnIdlePush=true)` 将现有会话登记为追踪工单，再通过 `board_create_task` 或 `board_update_task` 把新工单的 `dependencyIds` 指向该追踪工单；会话完成后既可等待自动监听解锁，也可随时调用 `board_complete_task` 或在看板点“标记已完成”。
6. 如果用户希望**工单解锁时唤醒当前会话（保留当前讨论上下文），而不是新开会话**：
   - 先从当前环境变量 `$env:ANTIGRAVITY_CONVERSATION_ID` 获取当前会话 ID；
   - 调用 `board_bind_wait_session(taskId, sessionId)` 将当前会话挂到目标工单上；
   - 使用工具返回的 `waitCommand`（`dotnet ... --wait-task <taskId>`）以**非守护后台命令**启动（`WaitMsBeforeAsync=500`、`IsDaemon=false`），然后简短告知用户并结束当前回合进入零消耗休眠；
   - 前置任务全部完成后，后台等待进程会自动输出最新 Worktree 路径与执行指引并退出，系统将自动唤醒当前会话继续干活。

## 二、执行由看板派发的工单

### PlanOnly（仅制定方案）
1. 只读调研代码并输出详细方案，**严禁修改代码或执行 git 提交**。
2. 方案完成后调用 `board_submit_plan(taskId, summary, planDocPath)`，然后停止等待用户在当前会话中回复。
3. 当用户在会话中明确同意开工后，先调用 `board_start_implementation(taskId)` 获取最新分配的 Worktree 路径与分支，再在该 Worktree 中开发、测试、提交 commit，最后调用 `board_submit_for_merge(taskId, summary)`。

### AutoImplement（自动开发）
1. 仅在提示词指定的 Worktree 目录中读写代码、构建、测试和提交 `git commit`，**严禁修改主仓库目录**。
2. 严禁自行 `git merge main` 或 `git push`，统一由看板串行合并队列验证并合入。
3. 所有变更已 commit 且工作区干净后，调用 `board_submit_for_merge(taskId, summary)`。
4. 遇到无法自行决断的问题，调用 `board_report_blocked(taskId, reason)` 请求人工介入。
