# AgentBoard (`agentboard.collab/1`)

走 `agentboard` CLI(`schema` 自省)；拆单 `agent-board-orchestrator`，运维 `agent-board-ops`，看板 `open_agent_board`。

1. **范围**：`PlanOnly` 禁改码；限隔离区(`InPlaceBackup` 除外)及 `allowedScopes`(禁 `excludedScopes`)，扩范围 `agentboard scope expand --paths ...`。
2. **VCS/回滚**：Git 托管提交，非 Git 免 `git`；`checkpoint rollback` 遇 `WORKSPACE_DIVERGED` 禁强删；改行为改旧测，禁删/放宽测。
3. **协议/交卷**：写配 `--if-revision`/`--key`/`--brief`，`STALE_REVISION` 禁静默覆盖；禁并发全测，`test --wait`(`docs-only` 短路)后 `submit -m "..."`。
4. **复用/插话**：依底稿施工，禁盲扫/翻排除区；插话 `msg steer`，扩展 `ext`。
5. **审计**：`RequireParentAuditRound` 有子单 `[收尾]` 先 `audit run`(降级新代理 `audit record`)，R1 全/R2 增/上限仅 `[P0]` 阻、非 `[P0]` 降 `[Nit]`；仅 `requireWalkthrough` 写 `walkthrough.md`。
6. **工作流**：凭 `stepToken` 调 `wf advance`；**禁绕过 `approval`**；禁改 `builtin:*`、带 `taskId` 用 `scope="repo"`、存 `verify(mode: command)`。
