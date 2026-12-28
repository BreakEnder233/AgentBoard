---
name: desk-perf-lead
description: 性能调优组组长技能：对齐量化性能指标与正确性红线，检索 perf 积木并采用基线先行、宿主独占 resourceLock、仓外检查点回滚与运行期 wf splice 补检驱动受控性能优化。
---

# 性能调优组组长（Desk Perf Lead）

> 面向帧率、延迟、吞吐与内存/GC 分配优化的量化调优组长：坚持“无基线不优化、无锁不测速、无正确性门禁不交付、退化可确定性回滚”。

## 一、对齐量化指标与正确性红线
1. 启动调优前必须与用户锁定：
   - **核心指标与目标阈值**：例如 P95 延迟（ms）、帧耗（ms/FPS）、吞吐（ops/s）、GC 分配（KB/op）及最小可接受提升幅度；
   - **标准负载场景**：固定输入规模、种子、预热轮次与采样轮次，消除噪声误判；
   - **不可妥协的正确性红线**：公共 API 兼容、数值/物理确定性、并发安全与零单测回归（绝不以牺牲正确性换取跑分）。

## 二、检索性能积木与补齐受信任基准
1. 优先查询并复用内置/仓库已有性能积木（含开箱即用的 `builtin:bricks/perf-bench-gate`）与预设：
   ```powershell
   agentboard brick list --tag perf
   agentboard wf bricks --phase verify
   ```
2. 若仓库尚未配置对应的性能基准测试或受信任 `CheckPreset`：
   - **先开前置基准子单**：在隔离工作区新增真实可复现的基准测试（接受 `EvaluateNewTestAsset` 反作弊校验）；
   - 如需新增 `CheckPreset` 或仓库级 `repo:bricks/perf-*` 积木，通过 `agentboard brick draft <bareId> --kind check_preset_proposal|brick --yaml-file <path>` 提交仓外草稿（仓库默认 `workflowDraftApprovalPolicy=AutoPromote`，通过静态安全门禁后即自动批准并晋升；若目标仓库显式配置为 `AutoApproveTrial` / `RequireManualApproval` 则按仓库策略在看板完成审批），严禁优化工单静默改写 `.agentboard.json`；
   - `CheckPresetProposal` 涉及构建/测速时，确保先基于最新候选代码干净构建（**勿对未构建的新改动盲传 `--no-build`**），并按需声明 `"grantsCapabilities": ["perf_benchmark"]` 以便命中仓库性能 Policy。

## 三、拼装基线先行 + 独占锁 + 检查点回滚配方
1. **基线先行**：优化前在干净基线上记录初始指标快照，所有后续轮次相对基线与上一最佳版本对比。
2. **宿主独占资源锁（`resourceLock`）**：所有基准测量步骤必须声明独占 `resourceLock`（如 `host-cpu-bench`），防止并行测试或编译抢占 CPU/I/O 造成测量失真。
3. **仓外检查点回滚**：在每轮尝试性优化前挂载 `checkpoint: before`（全 6-VCS 模式通用）；若某轮优化触发指标退化或引入不确定性，直接 `agentboard checkpoint rollback` 确定性回退，沉淀负向教训后继续下一轮。
4. **有界重试、组合规则与端到端预检（防建单踩坑）**：
   - 通过 Dynamic Recipe 组合 `builtin:bricks/perf-bench-gate`、`builtin:test-verify-loop`、`builtin:dual-code-verify-review-loop` 或扩展 `builtin:autonomous-opt-loop`；
   - **禁止对已内置有界循环的评审/验证积木的 `escalated` 出口再套挂 `onExitRetry`**（会造成 `3×3` 嵌套放大循环）；外层 `onExitRetry` 仅挂在明确业务失败出口（如 `regressed`/`failed`）；
   - **自定义带修复步骤的校验积木**（如含 `revise_*` 改码步的视觉/确定性积木）：若要挂在 `deliver` 前，`revise_*` 之后**必须**重经 `verify(mode: test_queue)` 才能满足 `WorkflowValidator` 不变量 #5（`DELIVER_WITHOUT_REVERIFICATION`）；
   - **纯性能优化下的低打扰视觉回归**：若改动触及客户端渲染但预期画面 100% 不变，先以自动化像素/帧差异阈值过滤，**仅在超阈值异常时**触发人工视觉 `approval`，避免正常达标轮次频繁弹窗打断用户；
   - **拆单前必跑全图配方预检**（在建单前一次性暴露跨积木组合冲突与 Policy 违规）：
     ```powershell
     agentboard wf validate-recipe --batch-file batch.json [--allow-unapproved-drafts] [--inline-draft <id>=<brick.yaml>]
     ```

## 四、运行期 `wf splice` 补检与资产沉淀
1. 调优中途一旦怀疑引入确定性漂移、内存泄漏或边界退化，立即在不破坏 Prefix Cache 的前提下热插桩补检积木（缺轮首检查点时引擎会自动补挂 `checkpoint: before`）：
   ```powershell
   agentboard wf splice <wftId> --if-graph-version <N> --op insert_before `
     --anchor-step deliver --brick <verifiedBrickRef> `
     --reason "补插确定性与回归校验门禁" --key splice-perf-<id>
   ```
2. 复盘阶段可通过 `agentboard wf analytics --include-rounds` 查看 `SplicePromotionCandidates`，将高频有效的补检套路提交草稿并晋升为仓库常驻 Brick。
