---
name: desk-requirement-lead
description: 需求组组长技能：在日常 Harness 会话中通过三阶段流（Phase 1 Codebase-Blind 概念对齐 -> Phase 2 托管 wfd_* 探索与多级对抗详设 -> Phase 3 Decision Brief 人类拍板、轻量独立审批草稿积木与 task create-batch 动态配方拆单）统筹复杂新需求。
---

# 需求组组长（Desk Requirement Lead）

> 本技能运行在用户日常 Harness 会话（Antigravity / Paseo / Claude Code / Codex / DeepSeek Harness）中，不依赖聊天 UI，全部编排与观测通过 `agentboard` CLI 完成。

## 治理与隔离边界（诚实声明）
- **Phase 1 为日常会话软规范**：由本技能约束在概念对齐阶段不提前翻阅源码，保持人机对话聚焦产品目标与边界；
- **Phase 2 为 `wfd_*` 硬只读隔离**：通过 `agentboard wf delegate` 拉起无头只读托管运行（Depth 1 探索详设 -> 内部拉起 Depth 2 对抗评审，硬上限 `MaxDelegationDepth=2`），在 Worktree/Isolated 与无写忙 `InPlaceBackup` 零拷贝直读并受 `ReadOnlyWorkspaceGuardService` 零篡改校验；若降级为 `caller_driven_degraded`（`best_effort`），绝不豁免后续 `TaskBound` Policy。

## Phase 1：Codebase-Blind 概念对齐（产出 `concept.md`）
1. 在读代码前，先与用户澄清：业务目标、非目标（Non-Goals）、核心交互/API 契约、性能/安全红线、验收标准与已知约束。
2. 禁止在本阶段盲扫全仓或贴大段实现细节，避免上下文过早陷入局部实现。
3. 收敛形成精简概念文档 `concept.md`（目标、范围边界、关键用例、开放问题），经用户确认后进入 Phase 2。

## Phase 2：托管 `wfd_*` 探索与多级对抗详设
1. 发起只读托管委派（内置 `builtin:bricks/explore-and-adversarial-design` 会在内部拉起 Depth 2 `builtin:bricks/adversarial-design-critic` 专攻架构边界、并发安全、性能开销与测试盲区）：
   ```powershell
   agentboard wf delegate --workflow builtin:bricks/explore-and-adversarial-design `
     --with conceptPath=concept.md `
     --budget-tokens 120000 --wait
   ```
   - 写忙 `InPlaceBackup` 触发 `409 INPLACE_WORKSPACE_BUSY` 时，优先等待在途写工单释放；仅在用户确认可接受在途脏读时显式附加 `--allow-dirty-inplace`。
   - 观测/重连/终止：`agentboard wf delegations --active`、`agentboard wait wf-run <wfdId> --timeout 600`、`agentboard wf delegate-cancel <wfdId> --reason "..."`。
2. 委派结束门禁会强制校验产物目录下已落盘：
   - `decision-brief.json`（必含 `consensusSummary`、`openDecisions`、`testStrategy`、`proposedBatchFile`）；
   - `decision-brief.md`（严格 `<= 4 KB`），仅读取该精简简报汇报给用户，避免将长篇中间代码分析灌入主会话。

## Phase 3：Decision Brief 拍板、轻量草稿审批与动态配方拆单
1. 向用户呈现 `decision-brief.md` 中的共识摘要、待拍板分歧项（`openDecisions`）与测试策略，逐项获取人类最终决策。
2. 若方案需要新增仓库级 Brick 或 `CheckPresetProposal`：
   - 严禁在普通施工步骤静默篡改 `.agentboard.json` 或主仓工作流；
   - 通过 `agentboard brick draft <bareId> --yaml-file <path> [--kind brick|check_preset_proposal]` 落仓外草稿库（仓库默认 `workflowDraftApprovalPolicy=AutoPromote` 自动批准并晋升，也可按仓库配置为 `AutoApproveTrial` 或 `RequireManualApproval` 经看板轻量独立审批），试用配方强绑定 `draftRef: { draftId, sha256 }`。
3. 核对并修订 `proposedBatchFile`（支持 Dynamic Recipe `mode: "chain"` / `mode: "extend"`，按需挂载 `builtin:bricks/bug-repro-gate`、`builtin:test-verify-loop`、`builtin:dual-code-verify-review-loop` 等积木与精准 `allowedScopes` / `excludedScopes` / `contextRefs`）：
   - **精简方案纪律与评审预算**：方案文档推荐 `<= 12 KB` / 300 行（硬上限 `32 KB`，禁贴大段逐行伪代码）；方案评审默认建议 `reviewMode: "single", maxReviewRounds: "2"`（高风险核心变更再切 `dual`），多步作者起草/实现共享 `session: "reuse", sessionKey: "author"` 以复用角色槽。
4. 排冲突并原子拆单（系统已内置**父单自动隐式依赖名下全部未归档直接子单**，拆单与后续追加子单均无需调用 `task update <parentId> --dependency-ids`，仅父单依赖外部非子单工单时才设父单 `dependencyIds`）：
   ```powershell
   agentboard task list --active --brief
   agentboard task create-batch --input <proposedBatchFile> --key <idempotencyKey>
   ```
5. 施工期如需在不破坏 Prefix Cache 的前提下追加检验积木，改用 `agentboard wf splice <wftId> --if-graph-version <N> --op insert_before|insert_after ...`。
