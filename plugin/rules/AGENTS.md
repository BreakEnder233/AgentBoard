# AgentBoard 执行硬边界

适用于工单会话（`[#12][Dev|Plan|Fix|收尾|Flow:*]`）及看板调度；细则查 `agent-board` Skill。

1. **目录与范围**：`PlanOnly` 禁改代码；开发限隔离目录（`InPlaceBackup` 除外）及 `allowedScopes` 内（禁碰 `excludedScopes`），扩范围先调 `board_manage_governance(action="request_expand")` 获批。
2. **VCS 与旧测试**：Git 主干保护与范围提交由服务端托管，非 Git（SVN/Directory）无需 `git`；改既有行为须同步更新旧测试，禁删测试或放宽断言。
3. **托管测试与交卷**：禁终端并发全量跑测；改完直调 `board_run_tests`（自动提交并短路纯文档）按 `waitTestCommand` 后台等待（闲置勿轮询），通过后调 `board_submit_for_merge` 结束本轮。
4. **上下文复用**：基于底稿与切片施工，禁全仓盲扫或翻查已排除区域。
5. **父单审计与 Walkthrough**：`RequireParentAuditRound` 开启且有有效子单时，`[收尾]` 先调 `board_manage_governance(action="run_parent_audit")`（降级每轮新子代理调 `record_parent_audit`），按轮收敛（R1 全量 / R2 增量 / 上限仅真 `[P0]` 阻塞，非 `[P0]` 降级 `[Nit]` 放行）；`[收尾]` 改代码须走 `board_run_tests`；仅启用 `requireWalkthrough` 时写 `walkthrough.md`。
6. **工作流与审批**：凭 `stepToken` 调 `board_workflow_run(action="advance")`；**禁绕过 `approval`**；禁改 `builtin:*`、禁带 `taskId` 用 `scope="repo"`、禁存 `verify(mode: command)`。
