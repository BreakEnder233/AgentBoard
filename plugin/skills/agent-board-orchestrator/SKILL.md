---
name: agent-board-orchestrator
description: 用 agentboard CLI 统筹研发：排冲突、拆单、工作流与经验库、PlanOnly/AutoImplement、父单审计与协同。
---

# AgentBoard 编排与交付（Orchestrator）

> 走 `agentboard` CLI（`schema --role orchestrator`，遵循 `agentboard.collab/1`）；开侧边栏调 `open_agent_board`（13 `appOnly` 限 UI）。运维查 `agent-board-ops`。

## 参考文档（按需读取）
- 多子单统筹、上下文复用与协同：`./references/orchestration-guide.md`
- Walkthrough 验收与模板：`./references/walkthrough-guide.md`
- 工作流与 Skill 冻结库：`./references/workflow-playbook.md`

## 一、路由与连接
- `Paseo`/`Claude Code`/`Codex`/`Antigravity` 自动绑会话 `repoId`/`taskId`（`Antigravity` 由 `hooks.json` 同步防 `PASEO_*` 劫持）；`DeepSeek Harness` 需传 `--repo`/`--task`。未登记目录返回 `409`。

## 二、开单与 5 步派发
1. **排冲突**：`agentboard task list --active`（按需 `tag list`/`model list`）；外部前置填 `--dependency-ids`/`existingDependencyIds`。
2. **多任务 5 步法**（父单自动隐式依赖全部未归档直接子单，拆单/追单无需给父单设子单 `dependencyIds`，仅外部前置才设）：
   - 草稿父单：`agentboard task create --title "..." --description-file desc.md --execution-mode PlanOnly --publish false --shared-context-file context.md`（默认合入；2~6 KB 底稿命中缓存）；
   - 批量子单：`agentboard task create-batch --input batch.json`（分级选 `model`，精准填 `contextRefs`/`allowedScopes`/`excludedScopes`）；
   - 登记会话：`agentboard session bind-wait <parentId> --session-id <ID> [--adapter <A>]`；
   - 逐一 `agentboard task publish <id>` 后结束本轮（父单自动 `Blocked`，子单全终结拉起 `[收尾]`）。
3. **Walkthrough**：默认关闭；仅启用 `requireWalkthrough=true` 时编写。

## 三、执行与收尾
- **PlanOnly / 收尾**：只读出方案写 `plan.md` 后 `plan submit -m "..." --doc plan.md --scopes <dir/**>`，获批 `plan start`。`[收尾]` 先 `agentboard audit run`（降级新子代理 `agentboard audit record`），上限轮仅真 `[P0]` 阻、余降 `[Nit]`；改代码走 `agentboard test --wait` 后 `submit -m "..." [--auto-merge true|false]`，无改走 `complete -m "..."`。
- **协议（`agentboard.collab/1`）**：支持 `--if-revision`（`409` 禁覆盖）、`--key`、`--brief`；`checkpoint rollback` 防 `WORKSPACE_DIVERGED`；插话 `msg steer`；扩展 `ext`。
- **AutoImplement**：按底稿在隔离区及 `allowedScopes` 内施工并更新旧测；改完 `agentboard test --wait`（自动提交+`docs-only` 秒返），过测 `agentboard submit -m "..." [--auto-merge true|false]`（支持 `@file`/`--*-file`）。扩范围/阻塞调 `scope expand` 或 `msg send`+`collab wait --block`；无解时 `block`。
- **父单仲裁**：`agentboard task retry <childId> --from-task-id <parentId> --reason "..."` 控重 `Failed` 子单；`gov approve-expand` 支持 `--paths` 部分批（未批转 `Rejected`）及父/人 `--allow-excluded-override` 单文件豁免。

## 四、高频 CLI 速查
| 场景 | 命令 |
| --- | --- |
| 自省/查询 | `agentboard schema`、`task list --active`、`task progress --brief`、`task get --full`、`open_agent_board` |
| 建单/派发 | `task create\|create-batch\|update\|publish\|cancel\|archive\|commits\|retry`、`session bind-wait [--adapter]\|attach\|switch-new` |
| 方案/交卷 | `plan submit\|start`、`test --wait`、`submit -m "..." [--auto-merge true\|false]`、`complete -m "..."` |
| 治理/检查点 | `gov get\|check-scope\|record-review\|approve-expand\|reject-expand\|retry-child`、`scope expand`、`audit run\|record`、`checkpoint save\|list\|diff\|rollback` |
| 协同/附件 | `collab wait\|wake`、`wait test\|collab\|merge\|task\|wf-step`、`msg send\|steer\|list`、`file list\|write\|edit\|read\|upload\|import`、`block` |
| 流程/扩展 | `wf start\|status\|prompt\|advance\|cancel\|list\|schema\|skills\|validate\|simulate\|save\|preview\|trace\|analytics`、`ext list\|describe\|schema\|plan\|run\|verify\|jobs`、`kb search\|record\|list` |
