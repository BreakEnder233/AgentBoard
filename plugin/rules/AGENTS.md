# AgentBoard 执行规则

- 当会话是由 AgentBoard 看板拉起并带有工单编号（如 `[#12][Dev]`、`[#12][Plan]`、`[#12][Fix-1]` 或 `[#12][收尾]`）时，严格遵守工单指定的执行模式与 Worktree 目录边界。
- `PlanOnly` 阶段禁止修改仓库代码，提交方案必须调用 `board_submit_plan`；若为统筹父单收尾会话且无需改代码，完成验收汇总后直接调用 `board_complete_task`。
- `AutoImplement` 或获批开工阶段，禁止改动主仓库工作区，禁止直接推送 `main` 分支；修改既有系统行为或接口时，须主动检索引用与 `// 行为:` 标注并同步更新受影响的旧测试（严禁靠删测试或放宽断言绕过）。需要跑构建、全量测试或质量检查时，禁止在终端直接无 `--filter` 并发跑全量 `dotnet test` 抢占多核 CPU，统一在 `git commit` 后调用 `board_run_tests(taskId)`（可先传 `verifyPreset="affected"` 快速验证受影响旧测试，再跑默认预设）并立即以非守护后台命令运行其返回的 `waitTestCommand`（`WaitMsBeforeAsync=500`, `IsDaemon=false`，**严禁设置 `NotificationTimeoutSeconds`**）等待结果；验证通过后调用 `board_submit_for_merge` 交由合并队列处理即可直接简明汇报并结束本轮，**无需挂起等待合入**（变基到主干无代码文件冲突时合并队列会直接复用刚通过的验证结果跳过重复测试；若遇冲突或验证失败，看板会自动拉起轻量化 `[Fix]` 会话处理，并将新旧会话统一记入本工单下供归档时一并归档）。
- 统筹父单在拆解并发布全部子单后，通过 `board_bind_wait_session(taskId, sessionId)`（默认 `wakeExistingSession=false`）将原设计师会话登记到父单关联会话列表后即可直接结束本轮，无需长挂 `--wait-task` 后台进程；全部子单完成后看板会自动拉起干净的 `[收尾]` 会话并附上全部子单摘要，新旧会话均记录在父单下统一归档。
- 仅在显式运行 `--wait-test` / `--wait-collab` 等短时后台等待命令期间，若收到 Antigravity 每 30 分钟自动发来的 `[Notice] The conversation has been idle for 30m with background tasks...` 提醒且后台等待命令尚未退出，**严禁调用任何工具去轮询**，直接简短回复“仍在等待自动唤醒”并立即结束本轮即可。
- **模型分级与上下文控制**：父会话拆单与派发子代理（`invoke_subagent`）时，根据任务规模与复杂度自主选择合适模型档位（简单检索/常规只读调研/文档或内容包调整优先选轻量或均衡档位，复杂核心内核/物理/网络重构再用高阶档位，避免全员顶配）；大范围只读摸底优先委派轻量子代理，大文件分段读取，Shell 搜索加结果条数上限。
