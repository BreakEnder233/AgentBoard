# 多轮自主优化循环与双独立评审工作流使用指南

AgentBoard 内置两套生产级通用工作流模板：

- **`builtin:dual-review-loop`**（`kind: subflow`）：双独立并发评审子流。每轮并发派遣视角互补的两名只读独立评审员（Reviewer A 审规范/类型/槽位/边界，Reviewer B 审并发/状态一致性/副作用重入），等待双审全部完成后由 `verdict_gate` 统一验证双报告裁决、`blockingFindings <= 0` 与双评审会话独立性；未达成一致时由 `revise` 一次性合并修订，最多循环 3 轮，超限升级人工。
- **`builtin:autonomous-opt-loop`**（`kind: workflow`）：多轮自主优化主工作流。将“热点扫描 ∥ 深度诊断 → 起草方案 → 双独立方案评审 → 可选人工审批 → 轮首自动存点隔离编码 → 改动/范围预检 → 双独立代码评审 → 托管测试 → 独占宿主基准采集 → 交接摘要/演进日志归档与硬边界教训沉淀 → Pareto 多轮决策（保留继续 / 保留收官 / 退化回滚继续 / 退化回滚收官 / 升级人工）→ 终态全量复验与交付”固化为可验证、可恢复、可审计的确定性状态机。

---

## 一、架构与两层复用模型

为了避免将具体项目（如 Unity 引擎、C++ 渲染管线、后端服务等）的领域知识硬编码进通用编排器，模板采用**“通用编排底座 + 动态领域技能与宿主锁”**的两层复用设计：

| 层级 | 载体 | 职责 |
| :--- | :--- | :--- |
| **通用编排层** | `builtin:autonomous-opt-loop`<br>`builtin:dual-review-loop` | 固化双审拓扑、有界循环、Prompt Prefix Cache 稳定前缀（`contextPrefix: HANDOFF_STATE.md` + `pinned hard_boundary` 负面记忆）、轮首仓外 Checkpoint、Token/成本硬预算熔断（`budgets`）与全部 4 种治理门禁兼容。 |
| **领域与宿主接入层** | `domainSkills` / `verifySkills`<br>`testResourceLock` / `benchmarkResourceLock`<br>`verifyPreset` / `check_preset` | 通过运行期参数动态挂载用户级或仓库级 Skill（例如 `user:autonomous-opt-loop`、`user:l36-unity-editor-control`），并按需声明独占宿主资源锁（如 `unity-editor`）串行化对外部 IDE/引擎的访问。 |

### 核心机制要点

1. **全 VCS 中立仓外 Delta+CAS Checkpoint**：
   - `implement` 步骤配置 `checkpoint: before` 与 `checkpointLabel: "round-{{run.round}}-start"`，支持 **Git Worktree / Git InPlaceBackup / SVN Isolated / SVN InPlaceBackup / Directory Isolated / Directory InPlaceBackup** 全部 6 种模式。
   - 检查点数据统一存放在仓外 `.agentboard-data/vcs-snapshots/<vcs>-task-<id>/checkpoints/`，零工作树污染、不破坏既有未跟踪或未提交文件。
   - 当 `pareto_decide` 选择 `revert_continue` 或 `revert_finish` 时，回滚步骤调用 `agentboard checkpoint rollback --id {{run.roundStartCheckpointId}}` 无损还原至轮首状态，并将退化根因沉淀到 `hard_boundary` 负面记忆库。
2. **Prefix Cache 友好与跨轮低漂移记忆**：
   - `HANDOFF_STATE.md` 被约束为 `<= 6144` 字节并挂入顶层 `contextPrefix`，与 `defaults.knowledge`（`mode: pinned`, `category: hard_boundary`, `scope: task_first`, `maxItems: 10`, `maxBytes: 2048`）一起固定在顶部稳定前缀区，最大化跨步与跨轮的 Prompt Cache 命中率。
3. **只读兼容与 Claude Code 护栏**：
   - 所有只读调研、双审与归档步骤均指示 Agent 通过 `agentboard file write --path <relPath> --content <text|@file>` 将产物写入工单存储目录，避免在只读工作区触发 Claude Code 等 Harness 的本地 `Write` 工具限制。
   - 若 `benchmark_atomic` 需要以纯确定性白名单命令执行基准脚本（尤其在严格只读受限环境下），可在仓库配置中定义 `CheckPresets`，并复制微调工作流或结合 `verify(mode: check_preset)` 配合 `resourceLock` 使用。
4. **4 种治理策略兼容**：
   - `ReviewPolicy = Agent`：默认即可通过（`code_review` 双审汇聚时自动合取桥接 `record_review`）。
   - `ReviewPolicy = RequiredHuman`：设置 `requireFinalApproval: "true"` 启用交付前人工终审 `final_approval`。
   - `RequireTestBeforeSubmit = true`：默认即可通过（每轮必经 `verify_tests`，回滚收官或达最大轮次必经 `verify_final`）。
   - `ScopeEnforcement = RequireScope`：创建工单时直接声明 `allowedScopes`，或设置 `requirePlanApproval: "true"` 启用编码前方案审批授权。

---

## 二、Unity + SVN + InPlaceBackup 接入示例

以下示例演示如何在 **Unity + SVN + `InPlaceBackup`** 仓库中，零改码复用 `builtin:autonomous-opt-loop`，同时挂载用户级优化方法论技能 `user:autonomous-opt-loop` 与 Unity 编辑器控制技能 `user:l36-unity-editor-control`：

### 1. 仓库配置（`.agentboard.json` 关键片段）

```json
{
  "repositoryName": "L36-Unity-Client",
  "vcsKind": "Svn",
  "workspaceIsolationMode": "InPlaceBackup",
  "reviewPolicy": "Agent",
  "requireTestBeforeSubmit": true,
  "scopeEnforcement": "RequireScope",
  "verifyPresets": {
    "default": [
      "pwsh -File Tools/RunUnityEditModeTests.ps1"
    ],
    "fast": [
      "pwsh -File Tools/RunCompileCheck.ps1"
    ]
  },
  "checkPresets": {
    "unity-bench": {
      "description": "在无头/受控 Unity 编辑器中采集帧率与 GC 分配指标",
      "command": "pwsh -File Tools/RunUnityBenchmark.ps1",
      "timeoutSeconds": 900
    }
  }
}
```

### 2. 用户级技能放置路径

将两个领域技能放到全局技能目录（或个人配置目录 `~/.agentboard/skills/`）：

- `~/.agentboard/skills/autonomous-opt-loop/SKILL.md`（通过 `user:autonomous-opt-loop` 引用，定义领域热点分析清单、Pareto 收益门槛与禁区）
- `~/.agentboard/skills/l36-unity-editor-control/SKILL.md`（通过 `user:l36-unity-editor-control` 引用，定义 Unity Editor IPC/批处理控制、Profile 采集与日志抓取流程）

### 3. 启动前静态校验与干跑预演

```powershell
# 校验模板、技能解析与治理策略兼容性
agentboard wf validate builtin:autonomous-opt-loop

# 干跑演练（零副作用，核对动态技能绑定、模型档位路由与 when 开关）
agentboard wf simulate builtin:autonomous-opt-loop --inputs '{
  "domainSkills": "user:autonomous-opt-loop",
  "verifySkills": "user:l36-unity-editor-control",
  "benchmarkResourceLock": "unity-editor",
  "testResourceLock": "unity-editor",
  "verifyPreset": "default",
  "maxTotalTokens": "3000000",
  "maxEstimatedCostUsd": "20.0"
}' --pretty
```

---

## 三、一条命令启动与跨轮断点恢复

### 一条命令建单并启动多轮自主优化

```powershell
agentboard task create --title "战斗场景主线程 GC 与 DrawCall 自主优化" --description "目标：在保证功能与 EditMode/PlayMode 测试 100% 通过前提下，将战斗峰值帧耗时降低 >=15%、每帧 GC Alloc 降低 >=30%。" --workflow-id builtin:autonomous-opt-loop --allowed-scopes "Assets/Scripts/Battle/**" --workflow-inputs '{
  "domainSkills": "user:autonomous-opt-loop",
  "verifySkills": "user:l36-unity-editor-control",
  "verifyPreset": "default",
  "testResourceLock": "unity-editor",
  "benchmarkResourceLock": "unity-editor",
  "fastModel": "flash",
  "proModel": "pro",
  "implementModel": "flash",
  "reviewerAModel": "flash",
  "reviewerBModel": "pro",
  "requirePlanApproval": "false",
  "enableBenchmarkStep": "true",
  "requireFinalApproval": "true",
  "maxTotalTokens": "3000000",
  "maxEstimatedCostUsd": "20.0"
}' --publish
```

> 若工单已存在（草稿或待启动状态），可通过 `agentboard task update <taskId> --workflow-id builtin:autonomous-opt-loop --workflow-inputs '<json>'` 绑定模板与参数后再执行 `agentboard task publish <taskId>` 启动（注：`agentboard wf start` 仅用于无工单绑定的 `session_local` 工作流）。

### 中断恢复与运行态观测

- **查看当前轮次、活跃步骤与检查点**：
  ```powershell
  agentboard wf status <runId> --pretty
  ```
- **休眠/重启自动恢复**：AgentBoard 服务端在进程重启或会话休眠后，会依据持久化在 SQLite 中的 `WorkflowRunRecord`、`ActiveParallelBranches`、`RoundStartCheckpointId` 与 `BudgetExceededTriggered` 闩锁自动恢复未完成步骤或等待人工审批节点，无需从第一轮重跑。
- **在 `approve_plan` / `final_approval` 节点审批放行**：可直接在看板 UI（Web 或 MCP App 侧边栏）审阅 `plan.md` / `OPTIMIZATION_LOG.md` 后点击批准或带反馈驳回。

---

## 四、查看分轮 Token / 缓存命中率 / KPI 账本

使用 CLI 查询指定运行的汇总与逐轮 Token/成本/收益指标：

```powershell
# 查看单次运行的逐轮 Token、缓存命中率、估算成本与耗时明细
agentboard wf analytics --run <runId> --include-rounds --pretty

# 查看 builtin:autonomous-opt-loop 的历史跨运行趋势（最近 20 次）
agentboard wf analytics builtin:autonomous-opt-loop --limit 20 --pretty
```

看板前端（Web 版 `http://127.0.0.1:18490`、Antigravity MCP App 侧边栏及 Paseo 插件面板）的 **Workflow Analytics / Run Detail** 视图也会同步展示：
- 每轮总 `InputTokens`（含 `CachedTokens` 与 Anthropic `cache_creation_input_tokens` 统一口径）、`OutputTokens`、缓存命中率与预估成本；
- 保留轮次与回滚轮次的边际开销对比、总预算进度条以及每轮的 `RoundStartCheckpointId`。

---

## 五、中途或终止后人工审阅全部轮次改动与指标演进

无论循环仍在运行、因预算上限熔断（`Escalated`）、等待 `final_approval` 人工终审，还是已完成交付，均可通过以下产物与命令完整复盘每一轮的变化：

1. **审阅文档与演进日志（工单存储空间）**：
   ```powershell
   # 列出全部归档报告、双审报告与基准数据
   agentboard file list <taskId>

   # 查看完整多轮优化演进账本（含每轮方案摘要、检查点 ID、核心指标前后对比与保留/回滚结论）
   agentboard file read <taskId> --path OPTIMIZATION_LOG.md

   # 查看最新精炼交接摘要（<= 6 KB）
   agentboard file read <taskId> --path HANDOFF_STATE.md

   # 查看指定轮次的基准数据与双独立评审报告
   agentboard file read <taskId> --path rounds/r2/benchmark.md
   agentboard file read <taskId> --path reviews/code_review-r1-a.md
   agentboard file read <taskId> --path reviews/code_review-r1-b.md
   ```

2. **审阅与回滚任意轮次的代码检查点（全 VCS 通用）**：
   ```powershell
   # 列出全部轮首/自定义检查点（如 round-1-start、round-2-start）
   agentboard checkpoint list <taskId> --pretty

   # 查看任意检查点至今的完整 Unified Diff（或查看 rounds/r<N>/diff.patch）
   agentboard checkpoint diff <taskId> --from <checkpointId>

   # 如人工评审决定回退到某一轮次起点，可无损回滚隔离工作区（只读/PlanOnly 状态下会被 409 安全拦截）
   agentboard checkpoint rollback <taskId> --id <checkpointId>
   ```
