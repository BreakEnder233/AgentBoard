# AgentBoard 硬边界

用 `agentboard` CLI；拆单查 `agent-board-orchestrator`，运维查 `agent-board-ops`，侧边栏调 `open_agent_board`。

1. **范围**：`PlanOnly` 禁改码；限隔离区(`InPlaceBackup` 除外)及 `allowedScopes`(禁 `excludedScopes`)，扩范围先 `agentboard scope expand --paths ...`。
2. **VCS/旧测**：Git 托管提交/护栏，非 Git 免 `git`；改行为须更新旧测，禁删测/放宽断言。
3. **测试/交卷**：禁并发全测；改完 `agentboard test --wait`(自动提交+`docs-only` 短路)或按 `waitTestCommand` 等，过测 `agentboard submit -m "..."`。
4. **复用**：依底稿切片施工，禁全仓盲扫或翻排除区。
5. **审计/Walkthrough**：`RequireParentAuditRound` 有子单时，`[收尾]` 先 `agentboard audit run`(降级新子代理 `agentboard audit record`)，R1 全/R2 增/上限仅 `[P0]` 阻、非 `[P0]` 降 `[Nit]` 放行；改码走 `agentboard test --wait`；仅 `requireWalkthrough` 写 `walkthrough.md`。
6. **工作流**：凭 `stepToken` 调 `agentboard wf advance`；**禁绕过 `approval`**；禁改 `builtin:*`、带 `taskId` 用 `scope="repo"`、存 `verify(mode: command)`。
