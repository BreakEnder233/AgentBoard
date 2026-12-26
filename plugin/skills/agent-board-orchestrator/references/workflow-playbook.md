# 可编排工作流引擎（Workflow / Playbook Layer）规范

> 本文为 `agent-board-orchestrator/SKILL.md` 的专题参考文档，仅在执行工作流步骤、配置工单工作流、管理 Skill 冻结库或编排/优化 YAML 工作流时按需阅读。

## 一、三层工作流库与内置只读模板（`agentboard wf`）

- 管理动作：`list` / `get` / `validate` / `parse` / `serialize` / `save` / `delete` / `preview` / `trace` / `skills` / `schema` / `simulate` / `analytics` / `lesson-lifecycle` / `promote-lesson` / `retire-lesson`。
- 查找优先级：`repo`（`<repoRoot>/.agentboard/workflows/<id>.yaml`）> `global`（`~/.agentboard/workflows/<id>.yaml`）> `builtin`（只读内置，支持显式前缀 `builtin:`/`global:`/`repo:`）。
- 工单启用方式：在 `agentboard task create` / `task create-batch` / `task update` / `schedule create` 指定 `--workflow-id`，或经 `agentboard tag create|update` 配置 `--default-workflow-id` 自动继承（优先级：`显式 workflowId -> Workflow` > `未传 executionMode 且标签有 defaultWorkflowId -> Workflow` > `executionMode ?? AutoImplement`）。
- **十一套内置只读模板**：
  - `builtin:plan-review-implement`（`workflow`）：只读调研 → 出方案 → 方案独立审查循环 → 人工审批 → 隔离实现 → 代码验证与审阅循环 → 自动交付（冲突回流修复重验）。
  - `builtin:direct-feature`（`workflow`）：轻量 `lite`→`flash` 直通研发与验证交付流。
  - `builtin:staged-branch-delivery`（`workflow`）：`pro` 方案 → 隔离实现 → 测试审查 → `publish(merge_branch)` 合入阶段分支（如 `dev`）→ 交付前人工放行 → `deliver(merge_queue)` 合入主干。
  - `builtin:quick-bugfix`（`workflow`）：轻量复现 → 修复 → `builtin:test-verify-loop` 托管测试 → 候选自审 → 自动交付。
  - `builtin:parent-wrapup-audit` / `builtin:parent-wrapup-audit-codefix`（`workflow`）：汇总子单 → `builtin:independent-review-loop` 独立审计 → 桥接父单审计共识 → 按需修复/Walkthrough → 闭单。
  - `builtin:independent-review-loop`（`subflow`）：独立审查与修订有界循环。
  - `builtin:test-verify-loop`（`subflow`）：托管测试验证与修复有界循环。
  - `builtin:code-verify-review-loop`（`subflow`）：托管测试 + 候选代码审阅（桥接 `record_review`）有界循环。
  - `builtin:dual-review-loop`（`subflow`）：双独立并发只读评审（视角互补 Reviewer A/B + `verdict_gate` 校验双审独立性与 `blockingFindings <= 0`）与一次性修订有界循环。
  - `builtin:autonomous-opt-loop`（`workflow`）：多轮自主优化主工作流（双独立方案/代码评审、轮首全 VCS 仓外检查点与退化回滚、独占宿主资源锁、Token/成本硬预算熔断与 Pareto 多轮决策）。
- **保存安全边界**：
  - 严禁修改或删除 `builtin:*`；
  - 调用 `agentboard wf save` 传入 `--task-id`（或处于工单绑定上下文）时一律禁止 `--scope repo`（必须用 `--scope task_worktree` 且目标路径在工单 `allowedScopes` 内）；
  - 经 CLI/MCP 保存的工作流禁止包含 `verify(mode: command)`，确定性静态门禁须引用主仓受信任 `verify(mode: check_preset)` 或 `verify(mode: check)` / `agent.exitConditions`。

## 二、跨 Harness 统一 Skill 发现冻结库（`skills` / `agentboard wf skills`）

- 标准 `SKILL.md` 格式（Frontmatter `name`/`description`/`tags` + 领域规范正文），可在 `defaults.skills` 与 `agent`/`decision` 步骤级 `skills` 声明（步骤继承追加 defaults）。
- **5 级优先级解析**（高 → 低，支持显式前缀 `repo:`/`global:`/`user:`/`builtin:`）：
  1. `repo:.agentboard/skills/<id>/SKILL.md`
  2. 仓库内第三方只读：`<repo>/.agents/skills/<id>/SKILL.md`、`<repo>/.claude/skills/<id>/SKILL.md`
  3. `global:~/.agentboard/skills/<id>/SKILL.md`
  4. 用户主目录只读：`~/.agents/skills/<id>/SKILL.md`、`~/.gemini/config/skills/<id>/SKILL.md`、`~/.claude/skills/<id>/SKILL.md`
  5. `builtin:*` 内置技能（`plan-architect`、`code-review`、`bug-reproducer`、`test-fixer`、`lesson-distiller`）
- **硬边界**：Skill 仅作领域知识字面量冻结注入（零 `{{...}}` 展开，不可篡改 `model`/`workspace`/`exitConditions`/系统规则/Scope）；单 Skill ≤ 32 KB、单步总 ≤ 64 KB、单步最多 5 个，编译时图级去重并计入复合 SHA-256。调 `agentboard wf skills` 查看清单。

## 三、双载体运行与推进（`agentboard wf start|status|prompt|advance|cancel`）

- **轻量会话级（`session_local`，`wfl_*`）**：无需建单，单会话内按步骤编排；支持 `start`、`status`、`prompt`、`advance`（携带 `<runId> --step-token <tok>` 与 `--summary`/`--artifact-path`/`--verdict`/`--branch`）、`cancel`（仅限 `wfl_*`）。
- **工单绑定级（`task_bound`，`wft_*`）**：由工单自动创建调度，支持跨步骤懒隔离、`InPlaceBackup` 零死锁与跨仓库 `wft_*` 反查；AI 步骤可用 `status`/`prompt`/`advance` 查询与推进；`verify`/`publish`/`deliver` 由服务端自动托管；取消工单工作流统一用 `agentboard task cancel <id>`，失败后由界面重试。

## 四、人工审批门禁、防陈旧与安全隔离

- 进入 `approval` 节点后运行转入 `WaitingApproval`，**AI 严禁调用 `agentboard wf advance` 绕过，也不可获取 `approvalNonce` 或调用 `appOnly` 工具 `board_workflow_approval`**（CLI 会直接以 403 拒绝）。
- 审批仅限人类用户在看板 Web UI 或调用 `open_agent_board` 打开宿主侧边栏完成，全链路审计日志留痕；审批请求绑定 `expectedTaskRevision`，等待期间工单变更则返回 `409 STALE_REVISION`。
- 运行中可通过 `agentboard msg steer <taskId> -m "..."` 注入纠偏指令，下一安全步骤边界由 `WorkflowPromptComposer` 追加至动态尾部，**零破坏 `StablePrefix` Prefix Cache**。

## 五、AI 编排原语、SET 归因与双向经验闭环

1. **拉取权威 Schema**：`agentboard wf schema` 获取 DSL 规范、退出条件原语、内置模板签名、可用 Skill、模型档位（`lite`/`flash`/`pro`）及当前仓库 `VerifyPresets`/`CheckPresets`。
2. **SET 因果归因与轨迹瓶颈分析**：
   - `agentboard wf trace <runId> --budget-bytes 16384`（或 `--task-id <id>`）提取单次运行轨迹（耗时、模型、Token、`skillsUsed`、`advanceRejectionCount` 与 `reworkBreakdown`）；
   - `agentboard wf analytics [--workflow-id <id>] [--limit N]` 统计跨运行步骤通过率、均耗时、分模型 Token 消耗及按 `ReworkCauseKind` 拆账的 `technicalReworkRate`（自动剔除 `HumanIntentOrAestheticChange`）。
3. **编写 YAML 与 MDL 教训晋升/淘汰闭环**：
   - **读经验**：在 `defaults` 或步骤配置 `knowledge: { enabled: true, sourceKind: "lesson", maxItems: 5, maxBytes: 2048, query: "..." }`，派发时按预算自动检索 `RepoKnowledgeService` 并记录复用统计；
   - **写经验与晋升**：复盘步骤配置 `governanceBridge: record_lesson`（配合 `builtin:lesson-distiller`）沉淀高信噪比教训至 `RepoLessons`；通过 `agentboard wf lesson-lifecycle`、`agentboard wf promote-lesson <lessonId> --target-ref <ref>` 与 `agentboard wf retire-lesson <lessonId>` 推动高价值教训晋升为 `Skill` / `CheckPreset` 并淘汰噪声或过期教训。
4. **静态校验 → 干跑演练 → 图预览**：依次调 `agentboard wf validate --yaml-file wf.yaml`（0 错误）、`agentboard wf simulate <id>`（无副作用演练循环边界、条件跳过、模型路由与治理/VCS/`check_preset` 预检）、`agentboard wf preview <id>`（Mermaid `flowchart TD`）。
5. **合规落库保存**：通用流程存 `--scope global`；工单会话内（带 `taskId`）写入仓库流程库**必须**用 `--scope task_worktree` 并满足 `allowedScopes`，严禁带 `taskId` 用 `--scope repo`。
