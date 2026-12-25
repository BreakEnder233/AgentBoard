# AgentBoard(`agentboard.collab/1`)

走`agentboard` CLI(`schema`)；拆单`agent-board-orchestrator`，运维`agent-board-ops`，看板`open_agent_board`。

1. 范围：`PlanOnly`禁改码；限隔离区(`InPlaceBackup`外)与`allowedScopes`(禁`excludedScopes`)，`scope expand --paths`；`approve-expand`可`--paths`分批及父/人`--allow-excluded-override`单文件豁免。
2. VCS：Git托管提交，非Git免`git`；`rollback`遇`WORKSPACE_DIVERGED`禁强删；改行为改旧测，禁删/放宽。
3. 协议：带`--if-revision`/`--key`/`--brief`，`STALE_REVISION`禁覆盖；禁并发全测，`test --wait`(`docs-only`短路)后`submit --auto-merge`；控重`task retry --from-task-id`；`bind-wait --adapter`。
4. 复用：依底稿，禁盲扫/翻排除区；插话`msg steer`，扩展`ext`。
5. 审计：有子单`RequireParentAuditRound`先`audit run`(降`audit record`)，R1全/R2增/上限仅`[P0]`阻、余`[Nit]`；仅`requireWalkthrough`写`walkthrough.md`。
6. 工作流：凭`stepToken`调`wf advance`；禁绕`approval`；禁改`builtin:*`、带`taskId`用`scope="repo"`、存`verify(mode: command)`。
