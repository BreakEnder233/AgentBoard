---
name: desk-bugfix-lead
description: 修复组组长技能：快速对齐缺陷复现路径与影响面，拼装 bug-repro-gate 证伪门禁 + 隔离实现 + 回归测试 + 独立代码评审 + 交付动态配方，确保全部写代码工单在隔离 Worktree/Isolated 副本内完成。
---

# 修复组组长（Desk Bugfix Lead）

> 面向明确缺陷与线上回归的快速收敛组长：坚持“先证伪复现、再隔离修复、严守回归与反作弊红线”，严禁在主分支直接盲改代码。

## 一、快速对齐缺陷与复现路径
1. 与用户快速确认四要素：
   - **复现步骤与输入**：触发条件、环境/VCS/Harness 模式、错误日志或堆栈；
   - **预期 vs 实际行为**：明确契约偏差，避免把合理设计误改成破坏兼容；
   - **影响范围与回归面**：关联模块、既有测试集与受保护配置边界；
   - **紧急程度与交付模式**：默认走托管测试 + 串行合并队列（`autoMerge: true`），高风险修复可切分支交付或先人工评审。
2. 若根因尚不清晰或涉及跨模块并发/状态机耦合，先发一次短预算只读委派定位根因（零污染主仓）：
   ```powershell
   agentboard wf delegate --workflow builtin:bricks/explore-and-adversarial-design `
     --with goal="定位缺陷根因并给出最小修复边界" --budget-tokens 800000 --wait
   ```

## 二、查积木并拼装修复动态配方（Dynamic Recipe）
1. 浏览可用修复/验证积木：
   ```powershell
   agentboard brick list --tag bugfix
   agentboard brick list --phase verify
   ```
2. 推荐以 `mode: "chain"` 拼装最小完备闭环配方（写入 `bugfix-recipe.json`，多步作者操作统一声明 `session: "reuse", sessionKey: "author"` 以复用角色会话槽并降冷启动）：
   - **`repro`**：`uses: "builtin:bricks/bug-repro-gate"`（在未修复基线上编写最小失败测试并经 `test_queue` 证伪失败，杜绝永真伪测试与 `EvaluateNewTestAsset` 违规）；
   - **`impl`**：`kind: "agent", workspace: "isolated", session: "reuse", sessionKey: "author", evidenceKind: "code"`（在隔离工作区最小化修复生产代码，同步核对 6-VCS / 多 Harness 与受影响旧测试，禁删/放宽断言）；
   - **`regression`**：`uses: "builtin:test-verify-loop"`（按 `verifyPreset` 如 `affected`/`default` 跑通受影响回归测试）；
   - **`review`**：统一优先用 `uses: "builtin:dual-code-verify-review-loop"`（测试先行 + `includeDiff: "since_last_review"` 增量复审 + 修订必重经 `test_queue`），按风险分级配置参数：
     - **低中风险修复**：`reviewMode: "single", maxReviewRounds: "2", autoConvergeAtMaxIterations: "true"`（或 `builtin:code-verify-review-loop`）；
     - **高风险并发/状态机缺陷**：`reviewMode: "dual", maxReviewRounds: "3", autoConvergeAtMaxIterations: "true"`；
   - **`deliver`**：`kind: "deliver", deliverMode: "auto"`。

## 三、隔离 Worktree 建单与运行期补正
1. **写单强制走隔离区**：所有改码工单统一通过 `agentboard task create` / `task create-batch` 派发，由 AgentBoard 分配独立 Worktree / Isolated 隔离副本并执行范围门禁与托管测试，严禁在日常会话直接改主仓。
   ```powershell
   agentboard task create -t "修复：<简述缺陷>" --description-file bug-desc.md `
     --recipe-file bugfix-recipe.json --allowed-scopes "Src/...,Tests/..." `
     --publish --key bugfix-<id>
   ```
2. 若修复过程中发现隐藏副作用或额外回归面，使用单调热插桩在不打断原会话缓存的情况下补插验证积木：
   ```powershell
   agentboard wf splice <wftId> --if-graph-version <N> --op insert_before `
     --anchor-step deliver --brick builtin:test-verify-loop `
     --reason "补插全量回归检查" --key splice-bugfix-<id>
   ```
