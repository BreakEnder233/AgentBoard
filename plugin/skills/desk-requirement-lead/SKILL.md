---
name: desk-requirement-lead
description: 需求组组长技能：在日常 Harness 会话中通过三阶段流（Phase 1 Codebase-Blind 概念对齐 -> Phase 2 非阻塞托管 wfd_* 探索与多级对抗详设 -> Phase 3 Decision Brief 人类拍板、轻量草稿审批、动态配方拆单与事件驱动休眠唤醒）统筹复杂新需求。
---

# 需求组组长（Desk Requirement Lead）

> 本技能运行在用户日常 Harness 会话（Antigravity / Paseo / Claude Code / Codex / DeepSeek Harness）中，不依赖聊天 UI，全部编排与观测通过 `agentboard` CLI 完成。

## 治理与隔离边界（诚实声明）
- **Phase 1 为日常会话软规范**：概念对齐阶段不提前翻阅源码，保持人机对话聚焦产品目标与边界；
- **Phase 2 为 `wfd_*` 硬只读隔离**：通过 `agentboard wf delegate` 拉起无头只读托管运行（Depth 1 探索详设 -> 内部拉起 Depth 2 对抗评审，硬上限 `MaxDelegationDepth=2`），受 `ReadOnlyWorkspaceGuardService` 零篡改校验；降级为 `caller_driven_degraded`（`best_effort`）绝不豁免后续 `TaskBound` Policy。

## Phase 1：Codebase-Blind 概念对齐（产出 `concept.md`）
1. 读代码前先与用户澄清：业务目标、非目标（Non-Goals）、核心契约、性能/安全红线与验收标准，禁止盲扫全仓。
2. 收敛形成精简概念文档 `concept.md`，经用户确认后进入 Phase 2。

## Phase 2：非阻塞托管 `wfd_*` 探索、热插话与终态回调
1. **默认非阻塞发起**只读托管委派（内置 `builtin:bricks/explore-and-adversarial-design` 会在内部拉起 Depth 2 `builtin:bricks/adversarial-design-critic`），**不要默认附加长阻塞 `--wait`**，避免主会话在探索期失聪无法响应用户补充：
   ```powershell
   agentboard wf delegate --workflow builtin:bricks/explore-and-adversarial-design `
     --with conceptPath=concept.md --budget-tokens 1500000
   ```
   - 拿到 `wfdId` 后可立即向用户汇报并结束本轮等待；探索途中用户若提出新约束，随时热追发（写仓外 `amendments.md` 并注入后续步骤）：
     ```powershell
     agentboard wf steer <wfdId> -m "补充需求/红线说明" --live
     ```
   - 委派终结时由服务端自动推送 **`DELEGATION_COMPLETED`** 回调唤醒主会话（不支持追发的适配器可改用 `agentboard wf delegations --active`、`agentboard wait wf-run <wfdId> --timeout 600` 或 `agentboard wf delegate-cancel <wfdId> --reason "..."`）。
   - 写忙 `InPlaceBackup` 触发 `409 INPLACE_WORKSPACE_BUSY` 时优先等待写工单释放；仅用户确认接受脏读才加 `--allow-dirty-inplace`。
2. 委派结束门禁强制校验产物目录已落盘 `decision-brief.json`（含 `consensusSummary`/`openDecisions`/`testStrategy`/`proposedBatchFile`）与 `decision-brief.md`（`<= 4 KB`），仅读该简报汇报人类。

## Phase 3：拍板拆单、发布即休眠与事件驱动处置
1. 向用户呈现 `decision-brief.md` 的共识摘要、`openDecisions` 与测试策略，逐项拍板。
2. 如需新增仓库级 Brick 或 `CheckPresetProposal`，严禁施工期篡改主仓工作流，改用 `agentboard brick draft <bareId> --yaml-file <path> [--kind brick|check_preset_proposal]` 落仓外草稿库并绑定 `draftRef`。
3. 核对 `proposedBatchFile`（方案推荐 `<= 12 KB` / 300 行，默认 `reviewMode: "single", maxReviewRounds: "2"`，作者步统一 `session: "reuse", sessionKey: "author"`）。`task create-batch` 支持顶层默认 **`parentTaskId`** 自动继承至未显式指定父单的子项；父单自动隐式依赖名下未归档直接子单，无需手写子单 `dependencyIds`：
   ```powershell
   agentboard task list --active --brief
   agentboard task create-batch --input <proposedBatchFile> --key <idempotencyKey>
   agentboard session bind-wait <parentId> --adapter <adapter> --wake-existing
   agentboard task publish <parentId>
   ```
4. **发布即休眠（0 定时巡检、0 空转 Token）**：完成拆单、`session bind-wait` 与 `publish` 后**立即向用户汇报并结束本轮 Turn 休眠**，严禁自建定时循环轮询进度；由 AgentBoard 事件总线在以下事件发生时秒级自动唤醒：
   - `CHILD_SCOPE_EXPAND_REQUESTED` / `CHILD_WAITING_APPROVAL` / `CHILD_TOOL_FAULT_HANDOFF` / `CHILD_ESCALATED` / `CHILD_FAILED` / `CHILD_SESSION_IDLE_STALL` / `ALL_CHILDREN_TERMINAL`。
5. **收到异常或工具/脚本故障转交时的精准处置**：
   - `wf retry-step <wftId> [--step <ancestorId>] --reason "..."`：修复阻塞或 `tool_script` 故障后从当前/祖先步骤精准重试；
   - `wf splice <wftId> --if-graph-version <N> --op insert_before|insert_after ...`：运行期热插桩补检且不破坏 Prefix Cache；
   - `wf resolve-approval <wftId> --approved true|false --note "..."`：仅可处置 `approvalMode: orchestrator_or_human` 阶段门禁，严禁越权绕过 `required_human` 人类审批。
