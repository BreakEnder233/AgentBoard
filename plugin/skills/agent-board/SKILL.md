---
name: agent-board
description: 使用 AgentBoard 看板 MCP 工具管理开发工单与可编排工作流：创建单个或带依赖/父子关系的批量工单、管理树形标签与工作流模板库、执行 PlanOnly/AutoImplement/Workflow 工单、限时等待子单与跨工单协同。
---

# AgentBoard 协作指南（核心主干）

## 专题参考文档（按需读取）
- **多子单统筹、上下文复用、存储空间与跨工单协同**：`./references/orchestration-guide.md`
- **Walkthrough 交付验收规则与高可读写作模板**：`./references/walkthrough-guide.md`
- **可编排工作流引擎、Skill 冻结库与 AI 编排闭环**：`./references/workflow-playbook.md`

## 一、环境连接、多仓库路由与原生护栏

- **多仓库与全 VCS 隔离**：逐用户配置位于 `~/.agentboard/user-config.json`（不污染代码仓）；支持 `Git`（Worktree / `InPlaceBackup`）、`Svn`（工作副本快照 / `InPlaceBackup`）、`Directory`（原子写回 / `InPlaceBackup`）与 `Auto`。用 `board_manage_repositories` 管理仓库与治理策略（默认 `reviewPolicy="Agent"`、`requireWalkthrough=false`、`autoStageInScopeChangesOnVerifyOrSubmit=true`、`enableWorkspaceGitHookGuards=true`）。
- **5 大 Harness 会话级自动绑定**：`Paseo`、`Claude Code`、`Codex` 自动按会话绑定 `repoId` 与 `taskId`（单工单工具可省略两者）；`Antigravity`、`DeepSeek Harness` 支持按会话 ID / 唯一隔离工作区反查 `taskId`，多仓库切换时建议显式传 `repoId`。携带未登记项目 `cwd` 时服务端返回 `UNREGISTERED_WORKSPACE_REPO` 防误落仓。
- **工程侧原生护栏**：Git 工作区自动挂载跨平台 `pre-push` / `pre-merge-commit` / `pre-commit` 钩子护栏（防直推保护分支、手工 merge 主干与误暂存 `InPlaceBackup` 保护文件）；`ScopePathMatcher` 自动归一化已存在目录（补 `/**`）与仓库/Worktree 内绝对路径；项目 `.agentboard.json` 支持 `smartTest`（`@smart-test` / `@smart-test:full`）与 `nonCodeDocPatterns`。
- **本地更新与日志排查**：部署或热更新运行 `pwsh -File Install.ps1`（`HotUpdate.ps1` 为兼容入口），Antigravity 可在对话内运行 `~/.agentboard/SyncAntigravity.ps1`；调 `board_get_logs`（`recent`/`files`/`read_file`）检索运行与测试日志。

## 二、讨论需求后开单与派发主干

1. **先查活跃工单防冲突**：调 `board_list_tasks(activeOnly=true)`（按需查 `board_manage_tags(action="list")`、`board_list_models(action="list")`）；有前置依赖或同模块冲突时填入 `dependencyIds` / `existingDependencyIds`。
2. **多任务编排（草稿父单 → 批量子单 → 绑定依赖与会话 → 全部发布）**：
   - 先建草稿父单 `board_create_task(executionMode="PlanOnly", autoMerge=false, publishImmediately=false, sharedContextContent="...")`（落盘 `context.md`，2~6 KB，以字节级一致前缀注入子单命中 Prefix Cache）；
   - 用 `board_create_task_batch` 批量建草稿子单，按复杂度分级选 `model`，精准填写 `contextRefs`、`allowedScopes`、`excludedScopes`；
   - 调 `board_update_task(taskId=#P, dependencyIds=[#C1, ...])` 并将当前会话通过 `board_bind_wait_session(taskId=#P, sessionId=...)` 登记到父单；
   - 核对无误后逐一 `board_publish_task` 发布全部子单与父单，向用户简明汇报即结束本轮（子单全终结后自动拉起 `[收尾]` 会话）。完整细则见 `./references/orchestration-guide.md`。
3. **Walkthrough 开关**：默认不写；仅仓库或工单显式启用 `requireWalkthrough=true` 时生效（统筹模式通常仅父单 `[收尾]` 编写），规范见 `./references/walkthrough-guide.md`。

## 三、执行看板派发工单

### PlanOnly（仅制定方案 / 父单收尾）
1. 只读调研，**严禁改仓库源码**（`Paseo` / `Claude Code` / `Codex` 默认原生只读保护）；方案写入存储空间 `plan.md` 后调 `board_submit_plan(summary, planDocPath="plan.md", proposedScopes=[...])` 停等审批。
2. 获批开工后调 `board_start_implementation`（原只读会话会自动拉起全新可写 `[Dev]` 会话并返 `switchedToWritableSession=true`）；统筹父单 `[收尾]` 先调 `board_manage_governance(action="run_parent_audit")` 完成分轮收敛审计（R1 全量 / R2 增量 / 达上限轮仅真 `[P0]` 阻塞且非 `[P0]` 降级 `[Nit]` 放行；需改代码跑全量测试须走 `board_run_tests`），无需改代码直接 `board_complete_task`。

### AutoImplement（自动开发）
1. **统一隔离与全 VCS 流程**：仅在隔离目录内开发（`InPlaceBackup` 除外）且严守 `allowedScopes` / `excludedScopes`；Git 无需手工 `git add`/`git commit`，非 Git（SVN / Directory）无需 `git` 命令。
2. **复用上下文与旧测试**：直接基于预加载底稿与 `contextRefs` 切片施工，严禁先全仓盲扫；改既有行为或接口时同步定位并更新受影响旧测试（严禁删测试或放宽断言）。
3. **托管测试（自动提交 + 纯文档短路）**：改完直接调 `board_run_tests(verifyPreset?, filter?, forceRun?)`——服务端先按批准范围自动提交合法改动（越界立即拦截），若全为纯文档改动自动短路秒返 `skipped: true, reason: "docs-only"`；否则按返回的 `waitTestCommand` 后台等待，勿终端并发跑全量测试。
4. **交卷即走与结构化重试**：通过后调 `board_submit_for_merge(summary, selfReviewSummary?, reviewFindings?)` 入队（`ReviewPolicy=Agent` 自动内联自审）即可汇报结束本轮；推送被拒由服务端指数退避自动重变基，冲突/测试失败自动注入结构化诊断与完整日志路径。
5. **扩范围与阻塞升级**：子单严禁跳过父单直找人工；需扩范围或遇设计阻塞先调 `board_manage_governance(action="request_expand")` 或向父单 `board_send_message`，再调 `board_wait_tasks(targetTaskIds=[])` 等待父单裁决（服务端自动预打包 ≤2.5KB 仲裁上下文）；仅环境不可恢复时调 `board_report_blocked`。

## 四、高频 MCP 工具速查

| 场景 | 核心工具 |
| --- | --- |
| 查进度 / 看板 | `board_list_tasks(activeOnly=true)`、`board_get_progress`、`board_get_task`、`open_agent_board` |
| 建单 / 派发 | `board_create_task`、`board_create_task_batch`、`board_update_task`、`board_publish_task` |
| 方案 / 开工 / 测试 / 交卷 | `board_submit_plan`、`board_start_implementation`、`board_run_tests`、`board_submit_for_merge`、`board_complete_task` |
| 治理 / 审阅 / 审计 | `board_manage_governance`（`get`/`check_scope`/`request_expand`/`approve_expand`/`reject_expand`/`record_review`/`run_parent_audit`/`record_parent_audit`） |
| 协同 / 附件 / 阻塞 | `board_wait_tasks`、`board_send_message`、`board_list_messages`、`board_manage_attachments`、`board_report_blocked` |
| 工作流（详见 playbook） | `board_workflow_run`、`board_manage_workflows`（`list`/`describe_schema`/`list_skills`/`simulate`/`validate`/`save`/`analytics`） |
| 低频运维（按需调用） | `board_manage_repositories`、`board_manage_tags`、`board_list_models`、`board_manage_schedules`、`board_attach_session`、`board_bind_wait_session`、`board_inspect_task_commits`、`board_get_logs`、`board_search_knowledge` |
