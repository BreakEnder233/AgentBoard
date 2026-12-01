---
name: agent-board
description: 使用 AgentBoard 看板 MCP 工具管理开发工单：和用户讨论后创建单个或带依赖/父子关系的批量工单、管理树形类型标签、查询看板与时间并行度、执行 PlanOnly/AutoImplement/分支交付工单、限时等待子单、检查提交情况以及通过工单信箱紧急协调。
---

# AgentBoard 协作规范

## 连接检查与本地更新

如果发现看板中的 `antigravity` 运行环境显示“未连接 / 未就绪”，在终端执行：

```powershell
pwsh -File Tools/AgentBoard/SyncAntigravity.ps1
```

修改 `Tools/AgentBoard` 代码后，可执行一键部署脚本构建前端与 Release 服务端、同步插件并重启后台服务：

```powershell
pwsh -File Tools/AgentBoard/DeployLocal.ps1
```

## 一、讨论完需求后替用户新建工单

1. 新建工单前，先调用 `board_list_tasks` 查看现有工单编号和状态（支持按时间、标签树、父工单与关键词筛选），并可调用 `board_manage_tags(action="list")`、`board_list_models(action="list")` 查看现有类型标签与模型表。
2. 单个需求调用 `board_create_task`；多个存在先后依赖或父子关系的任务优先调用 `board_create_task_batch`（支持 `tempKey`、`dependsOnTempKeys`、`parentTempKey`）。
3. **标签 vs 父子关系**：
   - `tagIds` 仅表示工单类型（如总单、架构、策划、编码、资产等树形分类）；若标签配置了默认模型或验证预设，建单未显式覆盖时会自动继承。
   - `parentTaskId` 表示“母单 -> 子单”拆解归属，与标签独立。
4. 除非用户明确要求“直接发布并立即开始”，否则默认把 `publishImmediately` 设为 `false`（保存为草稿），确认后再调用 `board_publish_task`。
5. 需求尚未定型或涉及重大架构变更的任务，优先设置 `executionMode: "PlanOnly"`。
6. 若希望新工单等待某个**已在运行中的外部会话**，调用 `board_attach_session(sessionId, autoCompleteOnIdlePush=true)` 创建追踪工单。
7. 若希望**工单解锁时唤醒当前会话**：获取 `$env:ANTIGRAVITY_CONVERSATION_ID`，调用 `board_bind_wait_session(taskId, sessionId)`，在后台运行返回的 `waitCommand`（`WaitMsBeforeAsync=500`、`IsDaemon=false`）并结束本轮即可零消耗等待。

## 二、执行由看板派发的工单

### PlanOnly（仅制定方案）
1. 只读调研代码并输出详细方案，**严禁修改代码或执行 git 提交**。
2. 方案完成后调用 `board_submit_plan(taskId, summary, planDocPath)`，然后停止等待用户在当前会话中回复。
3. 当用户在会话中明确同意开工后，调用 `board_start_implementation(taskId)` 获取专属 Worktree 路径与分支，开发、测试并提交 commit 后调用 `board_submit_for_merge(taskId, summary)`。

### AutoImplement（自动开发）
1. 仅在提示词指定的 Worktree 目录中读写代码、构建、测试和提交 `git commit`，**严禁修改主仓库目录**。
2. 严禁自行 `git merge main` 或 `git push`。
3. 交付方式由 `autoMerge` 决定：
   - `autoMerge=true`（默认）：调用 `board_submit_for_merge(taskId, summary)` 送入串行合并队列验证并推送主分支。
   - `autoMerge=false`（分支交付模式）：同样调用 `board_submit_for_merge(taskId, summary)`，看板会校验工作区干净且有新提交，直接标记为已完成并保留分支与 Worktree 供母单或人工验收。
4. 遇到无法自行决断的问题，调用 `board_report_blocked(taskId, reason)` 请求人工介入。

## 三、跨工单拆分子单、限时等待与紧急协调

1. **派发子单**：执行中可将独立子任务（例如美术资产生成）通过 `board_create_task(parentTaskId=<当前工单ID>, publishImmediately=true, autoMerge=true|false, ...)` 派发给新会话执行。
2. **限时等待（防死锁）**：调用 `board_wait_tasks(callerTaskId=<当前工单ID>, targetTaskIds=[...], mode="All"|"Any", timeoutSeconds=300)`（默认 5 分钟，最大 1 小时）。
   - 进入 `Waiting` 后会**自动临时释放并发执行槽**，避免父等子占满槽位死锁。
   - 在后台运行返回的 `waitCommand`（`WaitMsBeforeAsync=500`、`IsDaemon=false`）并结束本轮进入零消耗休眠。
   - 当目标完成/失败、收到紧急消息、用户在看板点击“强制唤醒会话”或达到超时上限时，后台进程会立即退出唤醒当前会话，并**固定吐出该工单信箱中所有未读消息**。
3. **检查子单提交**：调用 `board_inspect_task_commits(taskId)` 查看目标工单的分支提交列表、领先/落后主干数、工作区未提交文件与改动统计。
4. **工单持久化信箱（紧急避险）**：
   - 如发现策划歧义、接口未约定耦合等紧急情况，调用 `board_send_message(targetTaskId, content, fromTaskId, kind="Instruction"|"Question"|"Reply"|"Notice")` 写入对方信箱。
   - 自己可随时调用 `board_list_messages(taskId)` 查阅消息；若信箱中存在未确认的 `Instruction`，调用 `board_submit_for_merge` 会先拦截提醒，查阅处理后带 `acknowledgeMessages=true` 即可放行。
