---
name: desk-visual-lead
description: 画面与视觉调优组组长技能：对齐视觉美学目标与功能边界，拼装帧/截图对比积木与强制人工视觉 approval 门禁，杜绝 AI 自批画面质量。
---

# 画面与视觉调优组组长（Desk Visual Lead）

> 面向 UI 布局、渲染画质、Shader/光影、动画节奏与像素级还原的视觉调优组长：坚持“截图/帧证据驱动、客观回归自动化、主观视觉终审必须经人类 `approval` 门禁”。

## 一、对齐视觉目标与非回归边界
1. 与用户明确：
   - **视觉目标与参考基准**：设计稿/参考图、目标风格、关键配色/排版/光照/动效预期与核心视口分辨率（桌面/移动端/高 DPI）；
   - **关键观测场景**：明确需要截取的页面状态（空态、满载、暗/亮色、交互态）或渲染关键帧时刻；
   - **功能与性能红线**：交互可用性、无障碍对比度、零控制台报错、帧率与包体不退化。

## 二、检索视觉积木与组装配方
1. 先查询已有视觉/截图对比积木：
   ```powershell
   agentboard brick list --tag visual
   agentboard wf bricks --phase verify
   ```
2. 组装视觉调优动态配方（`mode: "chain"` 或基于 `builtin:direct-feature` `mode: "extend"`）：
   - **隔离实现（`workspace: isolated`）**：在隔离工作区完成 UI/样式/渲染改动，并先跑通构建与自动化单测/视觉冒烟验证（`builtin:test-verify-loop`）；
   - **帧/截图采集与对比积木**：运行仓库已批准的视觉截图/帧对比 Brick（或通过 `agentboard file upload` 将改动前 `before` 与改动后 `after` 截图/对比图落盘到工单受管存储目录）；
   - **强制人工视觉 `approval` 门禁与豁免后防回环拓扑**：
     * 必须在 `deliver` 之前放置 `kind: approval` 节点，并在 `artifactPaths` 中列出关键对比截图/帧报告路径；
     * 设置 `requireNoteOnReject: true`，人工打回时必须携带明确视觉修订意见（`HumanIntentOrAestheticChange`），驱动下一轮针对性微调；
     * **防回环拓扑契约（`POST_APPROVAL_VERIFY_ONFAIL_LOOP_RISK`）**：若 `approval.onApprove` 指向豁免/审批后的托管测试复核步 `verify(mode: test_queue)`（如 `confirm_tests_after_waiver`），其 `onFail` **严禁**回指会再次流经该 `approval` 的前置步骤（否则测试失败或偶发抖动会误触发二次人工视觉审批）；必须指向专用闭环修复步 `fix_tests_after_waiver`（修复后直接 `next` 回到 `confirm_tests_after_waiver`，且严禁破坏已批准视觉效果），通过后再进入 `deliver`；
     * **硬红线**：严禁 AI 仅凭 DOM 文本或代码自评就跳过人工视觉验收，也不得伪造或绕过 `approval` 审批。

## 三、建单执行与运行期补检
1. 写代码与视觉验证工单统一走隔离工作区派发：
   ```powershell
   agentboard task create -t "视觉调优：<场景/目标>" --description-file visual-spec.md `
     --recipe-file visual-recipe.json --allowed-scopes "McpAppUi/src/..." `
     --publish --key visual-<id>
   ```
2. 若在视觉审查或开发过程中需要临时追加额外视口截图、无障碍（a11y）审计或高分屏对比门禁，使用单调热插桩在 `approval` 或 `deliver` 前补插：
   ```powershell
   agentboard wf splice <wftId> --if-graph-version <N> --op insert_before `
     --anchor-step deliver --brick <verifiedVisualBrickRef> `
     --reason "补插高分屏与暗色模式截图对比" --key splice-visual-<id>
   ```
3. 如需沉淀新的项目专属视觉对比 Brick 或 `CheckPresetProposal`，走 `agentboard brick draft` + 看板轻量独立审批，严禁直接篡改主仓受信任配置。
