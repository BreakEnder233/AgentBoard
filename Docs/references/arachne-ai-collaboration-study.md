# AvroraCL/Arachne AI 协作架构深度剖析与 AgentBoard 落地总览

> **历史架构调研归档（只读参考）**：本文记录早期架构对标与方案调研结论，仅作历史演进背景参考；当前现行接口契约、工具计数、CLI 命令与字节预算基线请以 [接口设计说明书（IDD）](../interfaces/design.md) 与 [协作协议规范](../protocols/arachne-collab-protocol.md) 为准。

> **调研基准**：[AvroraCL/arachne](https://github.com/AvroraCL/arachne)（`v0.4.0` / commit `f5f94a6f`、`f5274076`，涵盖设计方向、研究方案、内置智能体、UI 编排、插件体系、接口规格 IRS/IDD/V&V、S-09 实测报告与核心源码），对照 AgentBoard `main` 分支原有基线及父单 `#60`（`agentboard.collab/1` 全链路升级，子单 `#61`–`#67`）的实际落地状态。

---

## 一、核心公理与架构启示

Arachne 在 AI 协作上之所以具备高工程穿透力，源于两条核心公理：

1. **执行环境（Execution Harness）优先于“模型调用胶水”**：把工程数据结构、语义操作原语、并发修订校验、结构化回执与撤销边界设计为**人类与 AI 共享的单一真相底座**——人类走可视化界面，智能体走精确寻址的原生 CLI，二者读写同一份活工程。
2. **“让一件作品经得起返工”**：评判 AI 协作系统不应只看“一次生成效果”，而应检验在**人工修改与多轮返工介入后**，后续空白上下文的 AI 能否在不推倒重来、不静默覆盖人工劳动的前提下，精准原位迭代、独立核验零副作用、并支持安全回滚。

```mermaid
flowchart LR
    Human["人类作者 (Web / MCP App / Paseo UI)"] <-->|"同一 SQLite 工单底座 / Revision / 审计日志"| Core["AgentBoard 共享底座与工作流引擎"]
    CLI["agentboard CLI (--if-revision / --key / --brief)"] <-->|"POST /api/cli/invoke + agentboard.collab/1"| Core
    MCP["极薄 MCP 壳 (UiOnly 2 工具 / board_ui_call / 扩展聚合)"] <-->|"受控路由与字节预算护栏"| Core
    Ext["受控声明式扩展 (agentboard.extensions/1)"] <-->|"plan(15m) -> run(key) -> verify(SHA-256)"| Core
    Core -->|"SSE /api/events (seq + Last-Event-ID)"| Follow["Follow Agent 跟随模式 (人工交互自动 Paused)"]
```

---

## 二、Arachne 六大核心设计理念及 AgentBoard 借鉴对照

### 1. 共享底座的“多入口一真相”与紧凑原语
- **Arachne 实践**：GUI、原生 CLI、内置智能体（携带 `x-arachne-client` 回环头）、插件与 Compact MCP 共用同一工程底座与修订/撤销栈；通过高语义设计原语放大有限 Token 预算下的解空间。
- **AgentBoard 基线与演进**：原本已具备 CLI-First（`agentboard`）、Compact `UiOnly` MCP 壳（2 工具）与 `WorkflowSchemaDescriber`；在 `#60` 升级后，通过 `agentboard.collab/1` 统一 HTTP 请求头（`X-AgentBoard-Protocol` 等）、`CliInvokeRequest/CliInvokeResponse` 信封与 `agentboard schema` 离线自省，实现了 CLI、HTTP、MCP 与三端前端的完全同源契约。

### 2. 面向智能体的“Token 经济性”工程学
Arachne 将 Token 经济性作为一等架构指标，形成五件套：离线自解释 `schema`、Compact MCP 网关（剥离冗长自然语言只留键值/枚举/默认值）、单修订原子批提交、原位替换 `replace` 与 `--brief` 精简回执。

**公开黑盒实测对照参考（Arachne S-09 与插件基准）**：
- **S-09 桌面声学信号发生器黑盒对照**（同模型 `gemini-4-neon-high`、零源码阅读、三名盲评评委）：盲评均分 **93.5 / 100** vs Blender MCP **64.3 / 100**（+29.2 分），产出 **55 个可编辑图层**；模型输出 Token 减少 **25.4%**（`62,071` vs `83,216`），CLI 零报错；**每万扣除缓存 Token 换分效率 4.64 vs 3.43（+35.4%）**，**每万输出 Token 换分效率 15.06 vs 7.73（+94.8%）**；切至原位 `replace` 后单轮返工输出 Token 直降 **73.6%**；独立二次返工（S-09 → S-10）实现 51/55 非目标图层零扰动且单步精确还原。
- **插件系统 MCP 对照**：同题逐字配对下，Compact 网关使 GPT 完整会话 Token 从 `660,282` 降至 `200,323`（**-69.7%**，调用次数 24 → 6），DeepSeek 从 `1,093,608` 降至 `366,656`（**-66.5%**）。

### 3. “连续可验证”的人机交接协议
- **严格乐观并发与禁止静默覆盖**：写入口携带修订号；冲突返回 `409` 并附 `currentRevision`，**禁止智能体自动拉取最新修订号静默重试覆盖人工编辑**；审批卡片绑定修订号防陈旧审批。
- **两阶段签名计划 + 幂等执行键（`plan -> run -> verify`）**：`plan` 签发 15 分钟 SHA-256 计划；`run(key)` 同键同摘要返回 `replayed=true`，同键异摘要返回 `409 IDEMPOTENCY_KEY_CONFLICT`；交付前经独立 `verify` 核验产物字节数与 SHA-256。
- **四态正交真值分离**：区分受理、状态变更（`stateChanged: true|false|null`）、重放（`replayed`）与核验（`verified: true|false|null`），禁止根据进程退出码或 `ok: true` 推断持久化成功。
- **诚实回滚防分叉**：回滚前核验工作区指纹；若检测到人工未登记修改，默认拒绝自动回滚并列出分叉文件清单。

### 4. “丝滑而不打扰”的实时人机协同体验
- **Follow Agent（跟随智能体）**：SSE 携带单调 `seq` 与 `Last-Event-ID` 断点续传（严格剥离本机绝对路径与凭据），前端高亮定位变更目标，**一旦检测到 `pointerdown` / `wheel` / `keydown` 立即自动切换 `Paused`**，不抢人类焦点。
- **运行中步骤边界插话（Mid-flight Steering）**：运行期间发送补充指令无需 Cancel 重来，支持立即投递或在下一安全步骤边界注入且不破坏 Prefix Cache 稳定前缀。

### 5. SET 因果归因与知识/技能晋升闭环
- 区分“技术返工（工具/环境故障、并发冲突、规范违背、代码测试缺陷）”与“人类意图/审美调整（`HumanIntentOrAestheticChange`）”，避免失真统计 AI 失败率；基于注入复用次数与后续返工率变化推动教训向冻结 `Skill` 或确定性 `CheckPreset` 晋升或淘汰。

### 6. 克制的治理边界与双因素基准、规格追踪
- 受控扩展采用封闭 JSON Schema 子集（`additionalProperties: false`、嵌套深度 ≤ 5、无 `$ref`/`pattern`）、零任意 Shell、白名单权限与受信任检查预设；
- 双因素基准（`Model × Harness/Workflow`）按“总费用 ÷ 验收通过数”与“扣除缓存 Token 换分效率”计账；
- IEEE 风格 `IRS / IDD / V&V` 文档矩阵将 `IF-01..IF-12` 与源码/路由/自动化单测互链，防止多 Harness 与多 VCS 模式演化漂移。

---

## 三、明确取舍：不照搬的反模式

1. **不照搬 UI 像素/手势级回放（`ui_run`）**：研发编排看板的核心是结构化工单、代码树、测试与工作流状态机，Agent 走 CLI/API + 看板走单向 Follow Agent 即可，不维护 UI 点击回放引擎。
2. **不引入重型浏览器 Worker 沙箱**：软件工程扩展聚焦静态分析、仓库审计与主仓受信任 `CheckPresets` 调度，由服务端白名单与宿主资源锁兜底，无需浏览器端 Worker 沙箱。
3. **不另造通用 DIR 求解器**：源码 AST、类型系统、单测与 VCS 历史本身具备强结构约束，直接将意图边界固化进 `AllowedScopes`、`hard_boundary`、`exitConditions` 与契约测试。

---

## 四、AgentBoard `#60` 全链路实际落地状态（T1–T7 / `#61`–`#67`）

以下对照原调研路线图，记录 `agentboard.collab/1` 在本仓库的实际落地状态与核心验证入口：

| 原路线图 | 对应子单 | 落地状态 | 核心模块与协议契约 | 守护测试 |
| :--- | :---: | :---: | :--- | :--- |
| **P0-1 / P0-2 / P0-3** 协议底座、Revision、幂等、四态回执、`--brief`、`schema` | **#61 (T1)** | **已落地** | `ProtocolConsts.COLLAB_PROTOCOL_VERSION = "agentboard.collab/1"`、`TaskItem.Revision` + `StaleRevisionException`、`CliIdempotencyStore`（24h TTL + `CanonicalJsonHasher`）、`CliBriefResponseProjector`、`CliCapabilitiesCatalog`（离线 `agentboard schema` & `GET /api/cli/schema`）、审批防陈旧校验 | `CollabProtocolCoreTests` |
| **P0-4** 全 6 VCS 诚实回滚分叉保护 | **#62 (T2)** | **已落地** | `IVcsWorkspaceProvider` / `VcsCheckpointStore` 全 6 模式（Git/SVN/Directory × Isolated/InPlaceBackup）记录 `LastTrackedWorkspaceFingerprint` / `LastTrackedFiles`；默认遇人工分叉返回 `409 WORKSPACE_DIVERGED`（退出码 `4`），支持 `--expected-fingerprint` 与 `--force`（记 `[CHECKPOINT_FORCE_ROLLBACK]` 审计） | `VcsCheckpointDivergenceGuardTests` |
| **P1-1** 结构化 SSE 与三端 Follow Agent | **#63 (T3)** | **已落地** | `BoardChangeNotifier` 单调 `seq` + 全局/分仓环形缓存 + `BoardActivitySanitizer` 隐私清洗；`/api/events`（`Last-Event-ID`/`since`/`resync_required`）与 `/api/events/recent`；Web / MCP App（`followAgent.ts`、`conflictGuard.ts`）/ Paseo 三端 2400ms 高亮 + 交互自动 `Paused` | `BoardSseAndFollowAgentTests` |
| **P1-2** 运行中步骤边界 Steering 与 5 Harness 对齐 | **#64 (T4)** | **已落地** | `TaskSteeringService` + `SqliteSteeringNoteRepository`；`agentboard msg steer` & `board_send_message(kind="Steering")`；`WorkflowPromptComposer` 严格追加尾部保护 `StablePrefix`；Antigravity / Paseo / DeepSeek Harness (`RemoteBridge`) / Claude Code / Codex 能力声明与安全降级；终态 `409 STEERING_REJECTED` | `MidFlightSteeringAndHarnessParityTests` |
| **P1-3** SET 因果归因与 MDL 教训晋升闭环 | **#65 (T5)** | **已落地** | `Enum_ReworkCauseKind`（5 类归因 + `Unknown`）与 `Enum_CauseConfidence`；`WorkflowTraceExporter` / `WorkflowAnalyticsAggregator` 剔除 `HumanIntentOrAestheticChange` 计算 `TechnicalReworkRate`；`RepoKnowledgeService` MDL 注入/复用/返工统计与 `lesson_lifecycle` / `mark_promoted` / `retire` | `SetCausalAttributionAndLessonPromotionTests` |
| **P2-1** 声明式受控扩展协议 `agentboard.extensions/1` | **#66 (T6)** | **已落地** | `BoundedExtensionSchemaValidator`（深度 ≤ 5、参数 ≤ 48、`additionalProperties: false`、禁 `$ref`/`pattern`）；`ExtensionManifestValidator` & `ExtensionDiscoveryService`（`repo > global > builtin`，禁 Worktree 扩展与任意 Shell）；`plan(15m) -> run(key) -> verify`；HTTP `/api/extensions/*`、Compact MCP `board_manage_extensions`、CLI `agentboard ext`、Web/Paseo 自动表单 | `DeclarativeExtensionProtocolTests` |
| **P2-2** 标准固化、IRS/IDD/V&V、双因素基准与插件同步 | **#67 (T7)** | **已落地** | 正式协议规范 `Docs/protocols/arachne-collab-protocol.md`、IEEE 三联文档 `Docs/interfaces/{requirements,design,verification}.md`、双因素基准 `Docs/benchmarks/two-factor-harness-benchmark.md`、`plugin/` 规则与 Skill 同步 | `CollabProtocolBenchmarkAndContractTests`、`DeepGovernancePhase3PromptAndSkillSlimmingTests` |
