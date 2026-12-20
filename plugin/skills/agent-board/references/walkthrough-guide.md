# Walkthrough 交付验收与编写规范

> 本文为 `SKILL.md` 的专题参考文档，仅当仓库开启 Walkthrough 或工单显式要求 `requireWalkthrough=true` 时按需阅读。

## 一、强制开关与适用范围

- **默认关闭**：未开启仓库级 Walkthrough 且工单未要求 `requireWalkthrough=true` 时，**不要编写或生成 Walkthrough**。用户可在看板「仓库与逐用户配置」或通过 `board_manage_repositories(action="update", repoId=..., requireWalkthrough=true|false)` 按仓库自行开关。
- **多子单统筹模式**：大部分工作只需父单开启，并由统筹父单的 `[收尾]` 会话统一编写 Walkthrough；普通子单（`parentTaskId` 非空）默认不继承、不编写，方案阶段不写；仅极少数高复杂度子单显式传 `requireWalkthrough=true` 以及无子单的独立工单需要在最终关闭前编写。
- **交付门禁**：启用 Walkthrough 的工单在关闭前（`board_submit_for_merge` 或 `board_complete_task`）必须将非空 Walkthrough 写入该工单专属存储空间并登记到 `walkthroughDocPath`（推荐 `walkthrough.md`）；路径越界或文件为空将被拒绝关闭（`board_cancel_task` 撤销不受限）。

## 二、标准写入方式（任选其一）

1. 先调 `board_manage_attachments(action="write_text", taskId=<ID>, relativePath="walkthrough.md", content="...", markAsWalkthrough=true)`，再调 `board_submit_for_merge` 或 `board_complete_task`；
2. 直接在 `board_submit_for_merge` / `board_complete_task` 中传入 `walkthroughDocPath="walkthrough.md"` 与 `walkthroughContent="..."`（系统自动落盘并登记字段）。

## 三、高可读编写标准

Walkthrough 是给开发者与审阅者快速看懂本次交付的最终说明，不是过程流水账，必须做到**直白、干净、结构清晰、有据可查**：

1. **语言与风格**：
   - 使用直白易懂的中文，**先给结论，再展开细节**。
   - 禁止堆砌英文直译黑话或生造抽象词（如“钉住、墙钟、夹具、台账、巨石、票据、归巢、长尾”），禁止“先查 A 再改 B”的日记流水账。
   - 仅陈述最终落地的事实、设计取舍与真实测试结果；未跑过的验证严禁编造。
2. **结构化与可视化**：
   - 多文件改动用 **Markdown 表格**列出“文件 / 模块 → 改动摘要”。
   - 涉及状态流转或调用链时配合简明 **Mermaid 图**（`flowchart` / `sequenceDiagram` / `stateDiagram-v2`）。
   - UI 效果、运行截图或对比图存到工单存储空间 `./assets/` 下，用 `![简明说明](./assets/xxx.png)` 嵌入，归档后仍可在看板直接预览。
   - 关键风险或破坏性变更适度使用 `> [!IMPORTANT]` / `> [!WARNING]` / `> [!NOTE]`。

## 四、推荐文档骨架（按需裁剪，不凑字数）

```markdown
# <工单主题> 改动总结（Walkthrough）

## 核心结论
用 2~4 句话直白说清：解决了什么问题、采用了什么核心做法、最终达成了什么效果。

## 核心设计与关键实现
1. **<模块或机制一>**：职责边界、关键流程与核心数据变化。
2. **<模块或机制二>**：异常边界、旧数据兼容性或防回归措施。

## 涉及文件与改动对照
| 文件 / 模块 | 改动摘要 |
| --- | --- |
| `path/to/FileA.cs` | 核心新增或修改点 |
| `path/to/FileB.ts` | 核心新增或修改点 |

## 验证方式与实测结果
- **构建**：`dotnet build ...`（0 警告 0 错误）
- **自动化测试**：`dotnet test ...`（通过 X / X，列出新增或更新的关键场景）
- **手工 / 冒烟验证**（如有）：实测步骤与观察结果。

## 效果截图与运行证据（如有）
![界面效果](./assets/demo.png)

## 遗留项与后续建议（无则省略）
- 依赖外部未完成模块的待办或后续可优化点。
```
