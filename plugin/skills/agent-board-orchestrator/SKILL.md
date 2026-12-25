---
name: agent-board-orchestrator
description: 使用 agentboard CLI 统筹研发流程：冲突排查、批量建单拆解、工作流与经验库、执行 PlanOnly/AutoImplement/Workflow、父单审计与跨工单协同。
---

# AgentBoard 编排与交付（Orchestrator）

> 统一走 `agentboard` CLI（`agentboard schema [topic] --role orchestrator` 离线自省，遵循 `agentboard.collab/1`）；仅打开侧边栏调 `open_agent_board`（13 项 `appOnly` 限 Web/侧边栏）。运维查 `agent-board-ops`。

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
- **协作协议（`agentboard.collab/1`）**：全局支持 `--if-revision <N>`（`409 STALE_REVISION` 禁静默覆盖）、`--key <id>`（24h 幂等/冲突 409）与 `--brief`（精简回执）。`checkpoint rollback` 遇 `WORKSPACE_DIVERGED` 保护人工修改；运行中用 `msg steer`；扩展走 `ext`。
- **AutoImplement**：按底稿切片在隔离目录及 `allowedScopes` 内施工并更新旧测；改完 `agentboard test --wait`（自动提交+`docs-only` 秒返），过测 `agentboard submit -m "..."`（支持 `@file`/`--*-file`）。扩范围/阻塞调 `scope expand` 或 `msg send`+`collab wait --block`；无解时 `block`。

## 四、高频 CLI 速查
| 场景 | 命令 |
| --- | --- |
| 自省/查询 | `agentboard schema`、`task list --active`、`task progress --brief`、`task get --full`、`open_agent_board` |
| 建单/派发 | `task create\|create-batch\|update\|publish\|cancel\|archive\|commits`、`session bind-wait\|attach\|switch-new` |
| 方案/测试/交卷 | `plan submit\|start`、`test --wait`、`submit -m "..."`、`complete -m "..."` |
| 治理/检查点 | `gov get\|check-scope\|record-review\|approve-expand\|reject-expand\|retry-child`、`scope expand`、`audit run\|record`、`checkpoint save\|list\|diff\|rollback` |
| 协同/附件 | `collab wait\|wake`、`wait test\|collab\|merge\|task\|wf-step`、`msg send\|steer\|list`、`file list\|write\|edit\|read\|upload\|import`、`block` |
| 工作流/扩展/经验 | `wf start\|status\|prompt\|advance\|cancel\|list\|schema\|skills\|validate\|simulate\|save\|preview\|trace\|analytics`、`ext list\|describe\|schema\|plan\|run\|verify\|jobs`、`kb search\|record\|list` |
