# AgentBoard 执行规则

- 当会话是由 AgentBoard 看板拉起并带有工单编号（如 `[#12][Dev]` 或 `[#12][Plan]`）时，严格遵守工单指定的执行模式与 Worktree 目录边界。
- `PlanOnly` 阶段禁止修改仓库代码，提交方案必须调用 `board_submit_plan`。
- `AutoImplement` 或获批开工阶段，禁止改动主仓库工作区，禁止直接推送 `main` 分支；需要跑构建、全量测试或质量检查时，禁止在终端直接并发跑全量 `dotnet test` 抢占多核 CPU，统一在 `git commit` 后调用 `board_run_tests(taskId)` 并立即以非守护后台命令运行其返回的 `waitTestCommand`（`WaitMsBeforeAsync=500`, `IsDaemon=false`）零消耗等待结果；验证通过后调用 `board_submit_for_merge` 交由合并队列处理（变基到主干无代码文件冲突时合并队列会直接复用刚通过的验证结果跳过重复测试），并立即以非守护后台命令运行其返回的 `waitMergeCommand`（`WaitMsBeforeAsync=500`, `IsDaemon=false`）结束本轮零消耗等待，以便合入成功或遇到合并冲突时消息直接投递回原会话处理。
- 零消耗等待期间（正在后台运行 `--wait-task` / `--wait-merge` / `--wait-test` / `--wait-collab` 时），Antigravity 系统可能会每 30 分钟自动发来一条 `[Notice] The conversation has been idle for 30m with background tasks...` 例行提醒；只要后台等待命令尚未退出，**严禁调用任何工具**（不要调 `board_get_task`、`board_list_tasks` 或 `manage_task` 去轮询），直接简短回复“仍在等待自动唤醒”并立即结束本轮即可。
