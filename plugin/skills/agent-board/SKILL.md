---
name: agent-board
description: 使用 AgentBoard 看板 MCP 工具管理开发工单与可编排工作流：创建单个或带依赖/父子关系的批量工单、管理树形标签与工作流模板库、执行 PlanOnly/AutoImplement/Workflow 工单、限时等待子单与跨工单协同。
---

# AgentBoard 协作指南（核心主干）

## 专题参考文档（按需读取）
- **多子单统筹、上下文复用、存储空间与跨工单协同**：`./references/orchestration-guide.md`
- **Walkthrough 交付验收规则与高可读写作模板**：`./references/walkthrough-guide.md`
- **可编排工作流引擎、Skill 冻结库与 AI 编排闭环**：`./references/workflow-playbook.md`

## 一、环境连接、多仓库路由与日志排查

- **多仓库与全 VCS 隔离**：个人配置位于 `~/.agentboard/user-config.json`（不污染代码仓）；支持 `Git`（Worktree / `InPlaceBackup`）、`Svn`（工作副本快照 / `InPlaceBackup`）、`Directory`（原子写回 / `InPlaceBackup`）与 `Auto`。用 `board_manage_repositories` 管理仓库与治理策略（默认 `reviewPolicy="Agent"`、`defaultAllowedScopes=[]`、`requireWalkthrough=false`）。
- **多 Harness 自动仓库路由**：`Paseo`、`Claude Code`、`Codex` 支持按会话传输层自动绑定仓库（可省略 `repoId`）；`Antigravity`、`DeepSeek Harness` 与通用端在多仓库切换场景下建议显式传 `repoId`。若请求带显式项目 `cwd` 但未在看板登记，服务端返回 `UNREGISTERED_WORKSPACE_REPO` 而不会误落到其他仓库。
- **智能测试与本地更新**：项目根 `.agentboard.json` 可配 `smartTest`（`@smart-test` / `@smart-test:full`）、`nonCodeDocPatterns` 与 `stepLabelRules`。修改 AgentBoard 或首次部署运行 `pwsh -File Install.ps1`（`HotUpdate.ps1` 为兼容入口）；Antigravity 连接就绪可通过对话内运行 `~/.agentboard/SyncAntigravity.ps1` 同步。
- **运行日志排查**：调用 `board_get_logs`（`recent` / `files` / `read_file`）检索服务端与托管测试日志。

## 二、讨论需求后开单与派发主干

1. **先查活跃工单防冲突**：调 `board_list_tasks(activeOnly=true)`（按需查 `board_manage_tags(action="list")`、`board_list_models(action="list")`）；若存在前置依赖或同模块冲突，将旧单填入 `dependencyIds` / `existingDependencyIds`，避免并行踩踏。
2. **多任务编排（草稿父单 → 批量子单 → 绑定依赖与会话 → 全部发布）**：
   - 先建草稿父单 `board_create_task(executionMode="PlanOnly", autoMerge=false, publishImmediately=false, sharedContextContent="...")`（底稿落盘 `context.md`，2~6 KB，自动以字节级一致前缀注入子单命中 Prefix Cache）；
   - 用 `board_create_task_batch` 在父单下批量建草稿子单，按复杂度分级指定 `model`，精准填写 `contextRefs`、`allowedScopes`、`excludedScopes`（**单文件填精确路径如 `Src/Foo.cs`，目录必带 `/**` 或 `/` 如 `Src/Foo/**`**）；
   - 调 `board_update_task(taskId=#P, dependencyIds=[#C1, ...])` 将父单前置设为全部子单，再调 `board_bind_wait_session(taskId=#P, sessionId=...)` 登记当前会话；
   - 核对无误后立即逐一 `board_publish_task` 发布全部子单与父单，向用户简明汇报后即可结束本轮（无需挂长 `--wait-task`，子单全终结后自动拉起干净 `[收尾]` 会话）。
   - 仅单一独立小任务可直接建单条顶层工单；完整细则与定时建单/外部会话追踪见 `./references/orchestration-guide.md`。
3. **Walkthrough 开关**：默认不写；仅当仓库开启或工单显式 `requireWalkthrough=true` 时生效（统筹模式通常仅父单 `[收尾]` 写，子单默认不继承），写作规范见 `./references/walkthrough-guide.md`。

## 三、执行看板派发工单

### PlanOnly（仅制定方案）
1. 只读调研，**严禁修改仓库文件或提交**；方案写入工单存储空间 `plan.md`（图放 `./assets/`），调 `board_submit_plan(taskId, summary, planDocPath="plan.md", proposedScopes=[...])` 后停等用户审批。
2. 用户批准开工后调 `board_start_implementation(taskId)` 获取隔离目录，按下方开发与交卷流程完成；若为统筹父单 `[收尾]` 会话，先完成 `RequireParentAuditRound` 独立审计共识（如开启），无需改代码时直接 `board_complete_task`。

### AutoImplement（自动开发）
1. **严格隔离边界**：仅在提示词指定隔离目录内读写构建，严禁改主仓库目录（`InPlaceBackup` 除外）及 `allowedScopes` 外 / `excludedScopes` 内文件；Git 严禁自行 `git merge main` / `git push`，非 Git（SVN / Directory）无需执行 `git` 命令。
2. **复用上下文与修复旧测试**：直接基于预加载底稿与 `contextRefs` 切片施工，严禁先全仓盲扫；改动既有行为或接口时同步定位并更新受影响旧测试（严禁删测试或放宽断言）。
3. **托管测试（防抢核）**：改动就绪（Git 先 `git commit`）后调 `board_run_tests(taskId, verifyPreset?, filter?)`（纯文档改动可跳过），按工具返回值中的 `waitTestCommand` 指引在后台等待唤醒，勿在终端并发跑全量测试。
4. **交卷即走与内联自审**：测试通过后直接调 `board_submit_for_merge(taskId, summary, selfReviewSummary?, reviewFindings?)` 送审入队（普通 `ReviewPolicy=Agent` 自动内联登记自审，无需再单调 `record_review`；仅 `RequiredHuman` 需人工审阅），提交成功即可简明汇报并结束本轮。
5. **扩范围与阻塞升级**：子单严禁跳过父单直找人工；需扩范围或遇设计阻塞先调 `board_manage_governance(action="request_expand")` 或向父单 `board_send_message`，再调 `board_wait_tasks(callerTaskId, targetTaskIds=[])` 等父单裁决；仅环境不可恢复时调 `board_report_blocked`。

## 四、高频 MCP 工具速查

| 场景 | 核心工具 |
| --- | --- |
| 查进度 / 看板 | `board_list_tasks(activeOnly=true)`、`board_get_progress(taskId)`、`board_get_task(taskId)`、`open_agent_board` |
| 建单 / 派发 | `board_create_task`、`board_create_task_batch`、`board_update_task`、`board_publish_task` |
| 方案 / 开工 / 测试 / 交卷 | `board_submit_plan`、`board_start_implementation`、`board_run_tests`、`board_submit_for_merge`、`board_complete_task` |
| 治理 / 审阅 / 审计 | `board_manage_governance`（`get`/`check_scope`/`request_expand`/`approve_expand`/`reject_expand`/`record_review`/`record_parent_audit`） |
| 协同 / 附件 / 阻塞 | `board_wait_tasks`、`board_send_message`、`board_list_messages`、`board_manage_attachments`、`board_report_blocked` |
| 工作流（详见 playbook） | `board_workflow_run`、`board_manage_workflows`（`list`/`describe_schema`/`list_skills`/`simulate`/`validate`/`save`/`analytics`） |
| 低频运维（按需调用） | `board_manage_repositories`、`board_manage_tags`、`board_list_models`、`board_manage_schedules`、`board_attach_session`、`board_bind_wait_session`、`board_inspect_task_commits`、`board_get_logs`、`board_search_knowledge` |
