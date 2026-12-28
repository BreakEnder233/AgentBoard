---
name: agent-board-ops
description: 使用 agentboard CLI 运维 AgentBoard：仓库、适配器、模型、标签、定时工单、测试队列与性能、日志、Worktree、自更新与系统边界管理。
---

# AgentBoard 环境运维（Ops）

> 环境运维统一走 `agentboard` CLI（`agentboard schema --role ops` 离线自省，遵循 `agentboard.collab/1`）；建单与研发编排查 `agent-board-orchestrator`。

## 一、仓库、配置与目录
- **仓库**：`agentboard repo list|switch|remove`、`repo add <path> [--vcs-kind Auto|Git|Svn|Directory] [--isolation Isolated|InPlaceBackup] [--activate true]`、`repo create <path> --create-directory true --initialize-git true`、`repo update <id> [--review-policy Agent|None|RequiredHuman] [--draft-approval-policy AutoPromote|AutoApproveTrial|RequireManualApproval] [--scope-enforcement ...] [--require-walkthrough true|false] [--require-parent-audit-round true|false] [--default-allowed-scopes ...]`。
- **配置与目录**：`agentboard config get|set --default-adapter ... --default-model ... --server-host ... --server-port ... --update-feed-url ...`（`~/.agentboard/user-config.json`）；`fs browse [path]`、`fs mkdir <parent> <name>`。

## 二、适配器、模型、标签与定时
- **适配器与同步**：`agentboard adapter list|probe|connect|refresh-models`；`agentboard sync-env [--force] [--quiet] [--auto-start]`（`hooks.json` `SessionStart` 自动同步，防 `PASEO_*` 劫持）。
- **模型与标签**：`agentboard model list|save|delete`；`agentboard tag list|create|update|delete|seed-defaults`（`--default-model`/`--default-verify-preset`/`--default-workflow-id`/`--prompt-hint`）。
- **定时**：`agentboard schedule list|create|update|delete|toggle|trigger-now|clear-warning`。

## 三、性能、扩展、热更新与 `appOnly` 边界
- **性能与日志**：`agentboard test queue|profiler|smart-preview|smart-generate`、`analytics timeline`、`task commits`、`agentboard log recent|files|read`；支持 `--if-revision`/`--key`/`--brief`；`status`、`version`、`open`、`collab wake`、`raw`。
- **受控扩展（`agentboard.extensions/1`）**：`agentboard ext list|describe|schema|plan|run|verify|jobs`（主仓/全局受信任 `CheckPresets`，禁 Worktree 扩展与 Shell）。
- **部署热更新**：源码仓 `pwsh -File Install.ps1`（`HotUpdate.ps1` 兼容；发行包 `InstallRelease.ps1`），无锁腾挪 `Server`+`Cli`、建 `bin` Junction 与 `PATH`、落 `server-host.json`、同步 Skill/`hooks.json`。
- **Worktree/更新/系统（`appOnly`）**：`board_manage_system`、`board_manage_update`、`board_manage_worktrees`、`board_manage_performance_plans` 在 CLI 返回 403，须经 `agentboard open` 或 `open_agent_board` 在 UI 操作。
