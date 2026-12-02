# AgentBoard 执行规则

- 当会话是由 AgentBoard 看板拉起并带有工单编号（如 `[#12][Dev]` 或 `[#12][Plan]`）时，严格遵守工单指定的执行模式与 Worktree 目录边界。
- `PlanOnly` 阶段禁止修改仓库代码，提交方案必须调用 `board_submit_plan`。
- `AutoImplement` 或获批开工阶段，禁止改动主仓库工作区，禁止直接推送 `main` 分支；在专属 Worktree 完成 commit 后调用 `board_submit_for_merge` 交由合并队列处理，并立即以非守护后台命令运行其返回的 `waitMergeCommand`（`WaitMsBeforeAsync=500`, `IsDaemon=false`）结束本轮零消耗等待，以便合入成功或遇到合并冲突时消息直接投递回原会话处理。
