---
name: desk-perf-lead
description: 性能调优组组长技能：对齐量化性能指标与正确性红线，检索 perf 积木并采用基线先行、宿主独占 resourceLock、仓外检查点回滚与运行期 wf splice 补检驱动受控性能优化。
---

# 性能调优组组长（Desk Perf Lead）

> 面向帧率、延迟、吞吐与内存/GC 分配优化：坚持“先测热点、独占锁测速、正确性红线、退化可确定性回滚”。

## 一、对齐量化指标与正确性红线
- **指标与阈值**：锁定 P95 延迟/帧耗/吞吐/GC 分配与最小提升幅度；
- **固定负载**：固定输入规模、种子、预热与采样轮次，消除噪声误判；
- **正确性红线**：API 兼容、数值/物理确定性、并发安全与零单测回归。

## 二、检索性能积木与受信任基准
1. 优先复用内置 `builtin:bricks/perf-bench-gate` 或仓库积木：
   ```powershell
   agentboard brick list --tag perf
   agentboard wf bricks --phase verify
   ```
2. 缺基准测试或 `CheckPreset` 时：先开前置子单在隔离区补基准（接受 `EvaluateNewTestAsset` 校验）；新增预设/积木用 `agentboard brick draft <bareId> --kind check_preset_proposal|brick --yaml-file <path>`（默认 `AutoPromote`，严禁直改 `.agentboard.json`；构建测速须先干净构建，勿盲传 `--no-build`，按需声明 `"grantsCapabilities": ["perf_benchmark"]`）。

## 三、基线先行 + 独占锁 + `replace_step` 配方
1. **先实测热点再写精简方案**：先在干净基线采火焰图/基准记录初始快照，再写精简方案（推荐 `<= 12 KB` / 300 行，硬上限 `32 KB`，禁贴逐行伪代码）。
2. **独占锁与检查点**：基准步必挂独占 `resourceLock`（如 `host-cpu-bench`）；每轮优化前挂 `checkpoint: before`（全 6-VCS 通用），退化即 `agentboard checkpoint rollback` 并沉淀教训。
3. **原地 `replace_step` + `overrideInputs`（杜绝基准双跑）**：
   - 扩展 `builtin:autonomous-opt-loop` 挂入 `builtin:bricks/perf-bench-gate` 时，必须用 `op: "replace_step"` 原地替换 `benchmark_atomic`（保留 `"id": "benchmark_atomic"`）并显式映射全 3 出口；
   - **红线**：`exits.regressed` **必须映射至 `revert_round_finish`（或 `$escalate`），严禁直指 `archive_round`**（否则触发 `DELIVER_WITHOUT_REVERIFICATION`）；
   - 用 `overrideInputs` 控评审预算（`planReviewMode: "single"`, `maxPlanReviewRounds: "2"`, `codeReviewMode: "dual"`, `maxCodeReviewRounds: "3"`）：
     ```json
     { "mode": "extend", "extends": "builtin:autonomous-opt-loop",
       "overrideInputs": { "planReviewMode": "single", "maxPlanReviewRounds": "2", "codeReviewMode": "dual", "maxCodeReviewRounds": "3" },
       "patches": [{ "op": "replace_step", "anchorStepId": "benchmark_atomic",
         "stage": { "id": "benchmark_atomic", "uses": "builtin:bricks/perf-bench-gate",
           "with": { "resourceLock": "host-cpu-bench" },
           "exits": { "passed": "archive_round", "regressed": "revert_round_finish", "escalated": "$escalate" } } }] }
     ```
4. **组合守卫与拆单预检**：
   - 禁对内置有界循环积木的 `escalated` 再挂 `onExitRetry`（仅挂 `regressed`/`failed`）；自定义含改码步的积木位于 `deliver` 前时必须重经 `verify(mode: test_queue)`；渲染不变优化先自动像素阈值过滤，仅超阈值触发视觉 `approval`；
   - 拆单前必跑：`agentboard wf validate-recipe --batch-file batch.json [--allow-unapproved-drafts] [--inline-draft <id>=<brick.yaml>]`。

## 四、运行期 `wf splice` 补检与沉淀
1. 怀疑漂移/泄漏时零破坏热插桩（缺轮首检查点时自动补 `checkpoint: before`）：
   ```powershell
   agentboard wf splice <wftId> --if-graph-version <N> --op insert_before --anchor-step deliver --brick <verifiedBrickRef> --reason "补插回归门禁" --key splice-perf-<id>
   ```
2. 复盘用 `agentboard wf analytics --include-rounds` 查看 `SplicePromotionCandidates` 并晋升高频补检 Brick。
