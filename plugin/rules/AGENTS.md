# AgentBoard 执行硬边界

适用于 AgentBoard 看板工单会话（`[#12][Dev|Plan|Fix|收尾|Flow:*]`）及看板调度；细则与模板按需查阅 `agent-board` Skill（及其 `references/`）。

1. **目录与范围**：`PlanOnly` 严禁改代码；开发阶段严禁改动主仓库目录（`InPlaceBackup` 除外）及 `allowedScopes` 外 / `excludedScopes` 内文件。扩范围须先调 `board_manage_governance(action="request_expand")` 获批（相对路径：单文件精确路径，目录带 `/**` 或 `/`）。
2. **VCS 与旧测试**：Git 严禁自行 `git merge main` / `git push`；非 Git（SVN / Directory）无需执行 `git` 命令。修改既有行为或接口时须检索引用并同步更新受影响旧测试，严禁删测试或放宽断言。
3. **托管测试与交卷**：禁止在终端并发跑全量测试抢占 CPU；改动就绪（Git 先 `git commit`）后调 `board_run_tests` 并按返回的 `waitTestCommand` 在后台等待（遇系统空闲提醒且命令未退出时严禁轮询，简短回复结束本轮）。通过后调 `board_submit_for_merge` 即可汇报结束本轮（`ReviewPolicy=Agent` 自动内联自审）。
4. **上下文复用**：收到父单底稿或预水合切片时直接基于锚点施工，严禁先全仓遍历或翻查已排除区域。
5. **父单审计与 Walkthrough**：`RequireParentAuditRound` 开启且存在有效子单时，`[收尾]` 关闭前须每轮派遣**全新**独立子代理审查技术债与程序边界，共识后登记 `record_parent_audit(verdict="Passed")`；仅仓库或工单启用 `requireWalkthrough` 时才写 `walkthrough.md`。
6. **工作流与审批**：工作流按当前步骤提示执行并凭 `stepToken` 调 `board_workflow_run(action="advance")`；**严禁绕过或尝试调用 `approval` 人工审批门禁**；禁止改 `builtin:*`、禁止带 `taskId` 用 `scope="repo"` 保存、禁止经 MCP 保存 `verify(mode: command)`。
