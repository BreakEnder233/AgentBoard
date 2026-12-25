# AgentBoard Model × Harness 双因素效能基准方法论

> 本文档固化 AgentBoard 的**双因素评估框架（Factor A：Model 档位 × Factor B：Execution / Workflow 编排模式）**、统一计量口径与可复用实验记录模板，确保以“全成本摊销 + 扣除缓存换分效率 + 人工接手返工耗时 + SET 归因”做客观对比，杜绝只报成功样例的樱桃采摘。

---

## 1. 实验设计：双因素对照矩阵

### 1.1 Factor A：Model 档位
按 AgentBoard 三级模型路由档位分层采样（单组实验内固定真实模型 ID 与推理力度）：
- **`lite`**：轻量低成本档位（简单查询、常规文案、轻量修复）
- **`flash`**：主力均衡档位（标准 `AutoImplement` 子单、常规审阅）
- **`pro`**：高阶复杂档位（架构设计 `PlanOnly`、高危并发/底层改造、独立复审 B）

### 1.2 Factor B：Execution / Workflow 模式
在同一固定任务集（涵盖多文件修改、既有单测联动、并发/范围约束与二次返工场景）上对照：
1. **Baseline（无编排裸跑）**：无 `agentboard.collab/1` 约束、无底稿切片、无托管测试与双审；
2. **Single-Task `AutoImplement`**：启用 `agentboard.collab/1`（`--if-revision`、`--key`、`--brief`、`schema`）、隔离工作区、范围门禁与 `agentboard test --wait`；
3. **`builtin:dual-review-loop` / `builtin:plan-review-implement`**：引入双独立并发评审、方案审批防陈旧与有界修订循环；
4. **`builtin:autonomous-opt-loop`**：引入 `HANDOFF_STATE.md` Prefix Cache 稳定前缀、轮首仓外检查点、Pareto 决策与多轮预算熔断。

### 1.3 两类实验边界（禁止混为一谈）
- **端到端系统对照**：允许携带全套 Harness（CLI + 隔离 + 托管测试 + 双审），对比整体工程产出质量与返工可维护性；
- **同后端单因素消融**：固定同一模型与同一 Harness，仅切换单一变量（如开启/关闭 `--brief`、开启/关闭 `HANDOFF_STATE.md` Prefix Cache、或对比新旧工作流模板）。

---

## 2. 核心指标与精确换算公式

所有 Token 口径基于 AgentBoard 统一归一化不变量（见 `AdapterUsageNormalizationAndPromptCacheTests`）：
`InputTokens` 恒等于总提示输入（已包含缓存部分），且 `0 <= CachedTokens <= InputTokens`。

### 2.1 扣除缓存 Token（Effective Non-Cached Tokens）
$$\text{NonCachedInputTokens} = \max(0,\ \text{InputTokens} - \text{CachedTokens})$$
$$\text{NonCachedTokens} = \text{NonCachedInputTokens} + \text{OutputTokens}$$
$$\text{CacheHitRate} = \frac{\text{CachedTokens}}{\text{InputTokens}}$$

> 说明：仅以未命中缓存的真实增量输入与输出作为有效 Token 消耗主指标，避免因高命中 Prefix Cache 扭曲单次调用体量，同时保留 `CacheHitRate` 衡量提示词前缀稳定性。

### 2.2 Token 换分效率（Token-to-Quality Efficiency）
以 100 分制盲评/验收得分 $Q \in [0, 100]$（由功能通过率、不变性证据与交接可用性构成）计算：
$$\text{ScorePer10kNonCachedTokens} = \frac{Q}{\text{NonCachedTokens}} \times 10000$$
$$\text{ScorePer10kOutputTokens} = \frac{Q}{\text{OutputTokens}} \times 10000$$

### 2.3 失败摊销成本（Amortized Cost per Accepted Task）
**强制全量入账规则**：分子必须包含该组合下**所有**尝试运行（通过、失败重试、超时中止、`STALE_REVISION` 阻塞、`WORKSPACE_DIVERGED` 阻塞、升级人工）的费用总和；分母仅计最终通过全部验收门禁并成功交付的数量 $N_{\text{accepted}}$：
$$\text{AmortizedCostPerAccepted} = \frac{\sum_{r \in \text{AllRuns}} \text{EstimatedCostUsd}_r}{N_{\text{accepted}}}$$
（当 $N_{\text{accepted}} = 0$ 时记为 `N/A (0 accepted)`，严禁忽略失败样本。）

### 2.4 端到端交付总历时（Time-to-Ship, TTS）与人工接手返工计时
$$\text{TimeToShipSeconds} = T_{\text{agent\_exec}} + T_{\text{queue\_and\_wait}} + T_{\text{human\_review\_and\_approval}} + T_{\text{handover\_rework}}$$
- **$T_{\text{handover\_rework}}$（人工接手返工耗时）**：从 Agent 交卷/升级人工起，至人类作者（或空白上下文接手 Agent）定位问题、修改并重新跑通测试的墙钟耗时（秒），直接度量“作品是否经得起返工”。

### 2.5 技术返工率（SET 因果拆账口径）
依据 `WorkflowAnalyticsAggregator` 与 `Enum_ReworkCauseKind`：
$$\text{TechnicalReworkRate} = \frac{\text{TechnicalReworkCount}}{\text{TotalStepExecutions}}$$
其中 `TechnicalReworkCount` 仅计入 `ToolOrEnvError`、`StaleConflict`、`PolicyOrScopeViolation` 与 `CodeOrTestDefect`（未归类 `Unknown` 边独立计入 `UnknownCauseCount`），**严格剔除 `HumanIntentOrAestheticChange`**（人类主动更改需求或审美微调），防止失真惩罚高质量执行环境。

---

## 3. 可复用基准记录表模板

### 模板 A：Model × Execution 双因素汇总矩阵

| 组合编号 | Model 档位 / ID | Execution / Workflow 模式 | 样本数 $N$ | 验收通过 $N_{\text{accepted}}$ | 质量均分 $Q$ | 总费用（USD） | 失败摊销成本（USD/件） | 扣除缓存 Token 换分（/10k） | 输出 Token 换分（/10k） | 缓存命中率 | 均 TTS（s） | 均人工返工（s） | 技术返工率 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `B-01` | `flash` | 无编排 Baseline | | | | | | | | | | | |
| `B-02` | `flash` | `AutoImplement` (`collab/1`) | | | | | | | | | | | |
| `B-03` | `flash` | `builtin:dual-review-loop` | | | | | | | | | | | |
| `B-04` | `pro` | `builtin:autonomous-opt-loop` | | | | | | | | | | | |

### 模板 B：单次运行原始账本（Raw Run Ledger）

> 数据源：`agentboard wf trace <runId>`、`agentboard wf analytics` 与 `agentboard task progress <id> --brief`。

```markdown
- **Run / Task ID**: `wft_xxx` / `#id`
- **Model / Harness**: `<model>` / `<adapterName>` (`<workflowId>`)
- **Outcome**: `Accepted | Rejected | Failed | Blocked` (`Q = xx / 100`)
- **Tokens**: `InputTokens = `, `CachedTokens = `, `NonCachedTokens = `, `OutputTokens = `, `CacheHitRate = %`
- **Cost & Time**: `EstimatedCostUsd = $`, `AgentExecSec = `, `WaitApprovalSec = `, `HandoverReworkSec = `, `TTS = s`
- **SET Rework Breakdown**: `ToolOrEnv = `, `StaleConflict = `, `PolicyOrScope = `, `CodeOrTestDefect = `, `HumanIntentChange = `
- **Notes**: 失败根因 / 是否触发 `STALE_REVISION` / `WORKSPACE_DIVERGED` / `Steering` 次数
```
