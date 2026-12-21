---
name: agent-board-orchestrator
description: 使用 agentboard CLI 统筹研发流程：冲突排查、批量建单拆解、工作流与经验库、执行 PlanOnly/AutoImplement/Workflow、父单审计与跨工单协同。
---

# AgentBoard 编排与交付（Orchestrator）

> 工单/治理/工作流统一走 `agentboard` CLI（`agentboard help --role orchestrator`）；仅打开侧边栏调 MCP `open_agent_board`（13 项 `appOnly` 含审批/系统/更新在 CLI 返回 403，限 Web UI/侧边栏）。运维查 `agent-board-ops`。

## 参考文档（按需读取）
- 多子单统筹、上下文复用、存储与协同：`./references/orchestration-guide.md`
- Walkthrough 验收与模板：`./references/walkthrough-guide.md`
- 工作流引擎、Skill 冻结库与编排闭环：`./references/workflow-playbook.md`

## 一、路由与连接
- `Paseo`、`Claude Code`、`Codex`、`Antigravity` 自动按会话绑定 `repoId`/`taskId`（`Antigravity` 由 `hooks.json` `SessionStart` + CLI 哈希缓存同步，防 `PASEO_*` 劫持）；`DeepSeek Harness` 等需显式 `--repo`/`--task`。未登记目录 `cwd` 返回 `409 UNREGISTERED_WORKSPACE_REPO`。

## 二、开单与 6 步派发
1. **排冲突**：`agentboard task list --active`（按需 `tag list`、`model list`）；有依赖填 `--dependency-ids`/`existingDependencyIds`。
2. **多任务 6 步法**：
   - 草稿父单：`agentboard task create --title "..." --description-file desc.md --execution-mode PlanOnly --auto-merge false --publish false --shared-context-file context.md`（2~6 KB 底稿命中 Prefix Cache）；
   - 批量子单：`agentboard task create-batch --input batch.json`（分级选 `model`，精准填 `contextRefs`、`allowedScopes`、`excludedScopes`）；
   - 绑依赖与会话：`agentboard task update <parentId> --dependency-ids C1,C2` 及 `agentboard session bind-wait <parentId> --session-id <ID>`；
   - 逐一 `agentboard task publish <id>` 发布，汇报后结束本轮（子单全终结自动拉起 `[收尾]`）。
3. **Walkthrough**：默认关闭；仅启用 `requireWalkthrough=true` 时编写。

## 三、执行与收尾
- **PlanOnly / 收尾**：只读出方案写 `plan.md` 后 `agentboard plan submit -m "..." --doc plan.md --scopes <dir/**>`，获批 `agentboard plan start`。`[收尾]` 先 `agentboard audit run`（降级每轮新子代理 `agentboard audit record`），上限轮仅真 `[P0]` 阻塞、非 `[P0]` 降级 `[Nit]`；改代码走 `agentboard test --wait`，无需改代码 `agentboard complete -m "..."`。
- **AutoImplement**：按底稿与切片在隔离目录及 `allowedScopes` 内施工并同步更新旧测试；改完 `agentboard test --wait`（自动提交+`docs-only` 秒返），通过后 `agentboard submit -m "..."`（长文本支持 `@file` / `--<field>-file`）。扩范围/阻塞调 `agentboard scope expand` 或 `agentboard msg send` + `agentboard collab wait --block`；仅不可恢复时 `agentboard block --reason "..."`。

## 四、高频 CLI 速查
| 场景 | 命令 |
| --- | --- |
| 查询/看板 | `agentboard task list --active`、`task progress`、`task get --full`、`open_agent_board` |
| 建单/派发 | `task create\|create-batch\|update\|publish\|cancel\|archive\|commits`、`session bind-wait\|attach\|switch-new` |
| 方案/测试/交卷 | `plan submit\|start`、`test --wait`、`submit -m "..."`、`complete -m "..."` |
| 治理/审计 | `gov get\|check-scope\|record-review\|approve-expand\|reject-expand\|export-report\|grant-scale-waiver`、`scope expand`、`audit run\|record` |
| 协同/附件 | `collab wait\|wake`、`wait test\|collab\|merge\|task\|wf-step`、`msg send\|list`、`file list\|write\|edit\|read\|upload\|import`、`block` |
| 工作流/经验 | `wf start\|status\|prompt\|advance\|cancel\|list\|schema\|skills\|validate\|simulate\|save\|preview\|trace\|analytics`、`kb search\|record\|list` |
