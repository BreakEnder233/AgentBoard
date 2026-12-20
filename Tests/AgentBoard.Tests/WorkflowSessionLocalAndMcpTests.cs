using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class WorkflowSessionLocalAndMcpTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public WorkflowSessionLocalAndMcpTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "agentboard-wf-1b-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: session_local 运行态应持久化至独立 workflow-runs.db（wfl_ 前缀）与隔离产物目录，并按数量与 30 天 TTL 清理已终结运行及产物目录
    [Fact]
    public void SessionLocalService_PersistsIsolatedArtifacts_AndPrunesByCountAndTtl()
    {
        string userHome = Path.Combine(_tempRoot, "home-prune");
        SessionLocalWorkflowService service = new(
            userHome,
            maxRetainedTerminalRuns: 2,
            terminalRunRetention: TimeSpan.FromDays(30));

        string simpleYaml = """
            schemaVersion: 1
            id: simple-done
            name: 简单单步完成流程
            kind: workflow
            entry: work
            steps:
              - id: work
                kind: agent
                prompt: 执行任务
                next: done
              - id: done
                kind: deliver
                mode: complete
                summaryTemplate: "完成！"
            """;

        WorkflowSaveResult save = service.CreateLibraryStore().Save("simple-done", simpleYaml, WorkflowSaveScope.Global);
        Assert.True(save.Succeeded);

        DateTimeOffset t0 = new(2026, 1, 1, 0, 0, 0, TimeSpan.Zero);
        List<string> terminalRunIds = [];
        List<string> artifactDirs = [];

        for (int i = 0; i < 4; i++)
        {
            DateTimeOffset ts = t0.AddDays(i);
            SessionLocalWorkflowOperationResult started = service.StartRun(new SessionLocalWorkflowStartRequest
            {
                WorkflowRef = "global:simple-done",
                NowUtc = ts
            });
            Assert.True(started.Succeeded);
            Assert.NotNull(started.Run);
            Assert.StartsWith("wfl_", started.Run!.RunId, StringComparison.Ordinal);
            Assert.Equal(Path.Combine(userHome, "workflow-runs.db"), service.DatabasePath);
            Assert.True(File.Exists(service.DatabasePath));
            Assert.Equal(Path.Combine(userHome, "workflow-runs", started.Run.RunId, "artifacts"), started.Run.StorageDirPath);
            Assert.True(Directory.Exists(started.Run.StorageDirPath));

            File.WriteAllText(Path.Combine(started.Run.StorageDirPath!, "note.txt"), $"run-{i}");

            SessionLocalWorkflowOperationResult finished = service.AdvanceFromAgent(started.Run.RunId, new SessionLocalWorkflowAdvanceRequest
            {
                StepToken = started.Run.CurrentStepToken!,
                Summary = $"done-{i}",
                NowUtc = ts.AddMinutes(1)
            });
            Assert.True(finished.Succeeded);
            Assert.Equal(WorkflowRunStatus.Completed, finished.Run!.Status);

            terminalRunIds.Add(started.Run.RunId);
            artifactDirs.Add(Path.Combine(userHome, "workflow-runs", started.Run.RunId));
        }

        // maxRetainedTerminalRuns = 2 -> 最早的 2 条已被清理（数据库与产物目录均被移除），保留最新 2 条
        Assert.Null(service.GetRunSnapshot(terminalRunIds[0]));
        Assert.Null(service.GetRunSnapshot(terminalRunIds[1]));
        Assert.False(Directory.Exists(artifactDirs[0]));
        Assert.False(Directory.Exists(artifactDirs[1]));

        Assert.NotNull(service.GetRunSnapshot(terminalRunIds[2]));
        Assert.NotNull(service.GetRunSnapshot(terminalRunIds[3]));
        Assert.True(Directory.Exists(artifactDirs[2]));
        Assert.True(Directory.Exists(artifactDirs[3]));

        // 超过 30 天 TTL 后，剩余 2 条终结记录也应被清理，但活跃运行保留
        SessionLocalWorkflowOperationResult activeRun = service.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:simple-done",
            NowUtc = t0.AddDays(40)
        });
        Assert.True(activeRun.Succeeded);
        Assert.Equal(WorkflowRunStatus.Running, activeRun.Run!.Status);

        Assert.Null(service.GetRunSnapshot(terminalRunIds[2]));
        Assert.Null(service.GetRunSnapshot(terminalRunIds[3]));
        Assert.False(Directory.Exists(artifactDirs[2]));
        Assert.False(Directory.Exists(artifactDirs[3]));
        Assert.NotNull(service.GetRunSnapshot(activeRun.Run.RunId));
    }

    // 行为: session_local 启动期应拦截 test_queue/merge_queue/branch_only/isolated/command 与 fallback=error，并对 subagent/same_session 执行 fresh 降级
    [Fact]
    public void SessionLocalService_BlocksUnsupportedPrimitives_AndAppliesFreshSessionFallback()
    {
        string userHome = Path.Combine(_tempRoot, "home-guards");
        SessionLocalWorkflowService service = new(userHome);
        WorkflowLibraryStore lib = service.CreateLibraryStore();

        // 1. builtin:plan-review-implement 包含 isolated + test_queue -> 必须被拦截
        SessionLocalWorkflowOperationResult blockedBuiltin = service.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "builtin:plan-review-implement"
        });
        Assert.False(blockedBuiltin.Succeeded);
        Assert.Contains(blockedBuiltin.Diagnostics, d => d.Code == "SESSION_LOCAL_ISOLATED_WORKSPACE_UNSUPPORTED");
        Assert.Contains(blockedBuiltin.Diagnostics, d => d.Code == "SESSION_LOCAL_TEST_QUEUE_UNSUPPORTED");

        // 2. merge_queue / branch_only 拦截
        string mergeQueueYaml = """
            schemaVersion: 1
            id: mq-flow
            kind: workflow
            entry: d
            steps:
              - id: d
                kind: deliver
                mode: merge_queue
            """;
        Assert.True(lib.Save("mq-flow", mergeQueueYaml, WorkflowSaveScope.Global).Succeeded);
        SessionLocalWorkflowOperationResult mqRes = service.StartRun(new SessionLocalWorkflowStartRequest { WorkflowRef = "global:mq-flow" });
        Assert.False(mqRes.Succeeded);
        Assert.Contains(mqRes.Diagnostics, d => d.Code == "SESSION_LOCAL_DELIVER_MODE_UNSUPPORTED");

        string branchOnlyYaml = """
            schemaVersion: 1
            id: bo-flow
            kind: workflow
            entry: d
            steps:
              - id: d
                kind: deliver
                mode: branch_only
            """;
        Assert.True(lib.Save("bo-flow", branchOnlyYaml, WorkflowSaveScope.Global).Succeeded);
        SessionLocalWorkflowOperationResult boRes = service.StartRun(new SessionLocalWorkflowStartRequest { WorkflowRef = "global:bo-flow" });
        Assert.False(boRes.Succeeded);
        Assert.Contains(boRes.Diagnostics, d => d.Code == "SESSION_LOCAL_DELIVER_MODE_UNSUPPORTED");

        // 3. verify(mode: command) 拦截（绕过 MCP 直接落盘后在启动期也必须拦截）
        string commandYaml = """
            schemaVersion: 1
            id: cmd-flow
            kind: workflow
            entry: v
            steps:
              - id: v
                kind: verify
                mode: command
                command: "dotnet --info"
                onPass: d
                onFail: $fail
              - id: d
                kind: deliver
                mode: complete
            """;
        Assert.True(lib.Save("cmd-flow", commandYaml, WorkflowSaveScope.Global, new WorkflowSaveOptions { RejectCommandVerify = false }).Succeeded);
        SessionLocalWorkflowOperationResult cmdRes = service.StartRun(new SessionLocalWorkflowStartRequest { WorkflowRef = "global:cmd-flow" });
        Assert.False(cmdRes.Succeeded);
        Assert.Contains(cmdRes.Diagnostics, d => d.Code == "SESSION_LOCAL_COMMAND_VERIFY_UNSUPPORTED");

        // 4. fresh + sessionLocalFallback: error 拦截
        string freshErrorYaml = """
            schemaVersion: 1
            id: fresh-err
            kind: workflow
            entry: a
            steps:
              - id: a
                kind: agent
                session: fresh
                sessionLocalFallback: error
                prompt: strict fresh
                next: d
              - id: d
                kind: deliver
                mode: complete
            """;
        Assert.True(lib.Save("fresh-err", freshErrorYaml, WorkflowSaveScope.Global).Succeeded);
        SessionLocalWorkflowOperationResult freshErrRes = service.StartRun(new SessionLocalWorkflowStartRequest { WorkflowRef = "global:fresh-err" });
        Assert.False(freshErrRes.Succeeded);
        Assert.Contains(freshErrRes.Diagnostics, d => d.Code == "SESSION_LOCAL_FRESH_SESSION_UNSUPPORTED");

        // 5. fresh + sessionLocalFallback: subagent 正常启动并降级为 Reuse + 注入子代理指引
        SessionLocalWorkflowOperationResult reviewLoop = service.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "builtin:independent-review-loop",
            Inputs = new Dictionary<string, string> { ["artifact"] = "design.md" }
        });
        Assert.True(reviewLoop.Succeeded, string.Join(" | ", reviewLoop.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
        Assert.NotNull(reviewLoop.CurrentPrompt);
        Assert.Equal(WorkflowSessionMode.Reuse, reviewLoop.CurrentPrompt!.EffectiveSessionMode);
        Assert.Equal(WorkflowSessionLocalFallback.Subagent, reviewLoop.CurrentPrompt.AppliedSessionLocalFallback);
        Assert.Contains("session_local -> subagent", reviewLoop.CurrentPrompt.FullPrompt, StringComparison.Ordinal);
    }

    // 行为: session_local 执行 builtin:independent-review-loop 应自动驱动 verify(check) 循环并在达成共识后完结
    [Fact]
    public void SessionLocalService_RunsIndependentReviewLoop_AutoEvaluatesCheckStep()
    {
        string userHome = Path.Combine(_tempRoot, "home-review-loop");
        SessionLocalWorkflowService service = new(userHome);

        SessionLocalWorkflowOperationResult started = service.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "builtin:independent-review-loop",
            Inputs = new Dictionary<string, string> { ["artifact"] = "plan.md" }
        });
        Assert.True(started.Succeeded);
        WorkflowRunRecord run = started.Run!;
        Assert.Equal("review", run.CurrentStepId);

        // 第 1 轮审查写 NEEDS_CHANGES 报告并推进（独立子流程 subflow.instanceId 回退为 bareId）
        Assert.Contains(started.CurrentPrompt!.RenderedOutputs, o => o.Path == "reviews/independent-review-loop-r1.md");
        string review1Path = Path.Combine(run.StorageDirPath!, "reviews", "independent-review-loop-r1.md");
        Directory.CreateDirectory(Path.GetDirectoryName(review1Path)!);
        File.WriteAllText(review1Path, "Verdict: NEEDS_CHANGES\n- 补充边界条件处理");

        string staleToken = run.CurrentStepToken!;
        SessionLocalWorkflowOperationResult afterReview1 = service.AdvanceFromAgent(run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = staleToken,
            Summary = "第 1 轮发现边界问题"
        });
        Assert.True(afterReview1.Succeeded);
        // 自动跑完 verdict_gate 并流转到 fix
        Assert.Single(afterReview1.AutoAdvancedExecutions);
        Assert.Equal("verdict_gate", afterReview1.AutoAdvancedExecutions[0].StepId);
        Assert.Equal("fix", afterReview1.Run!.CurrentStepId);
        Assert.Equal(1, afterReview1.Run.LoopDomainIterations[WorkflowRuntimeEngine.BuildLoopKey("independent-review-loop", "verdict_gate")]);

        // 过时 token 必须被拒绝
        SessionLocalWorkflowOperationResult staleAttempt = service.AdvanceFromAgent(run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = staleToken,
            Summary = "replay"
        });
        Assert.False(staleAttempt.Succeeded);
        Assert.Contains(staleAttempt.Diagnostics, d => d.Code == "STALE_STEP_TOKEN");

        // fix 完成并回到 review (globalAttempt=2)
        SessionLocalWorkflowOperationResult afterFix = service.AdvanceFromAgent(run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = afterReview1.Run.CurrentStepToken!,
            Summary = "已补全边界条件"
        });
        Assert.True(afterFix.Succeeded);
        Assert.Equal("review", afterFix.Run!.CurrentStepId);
        Assert.Equal(2, afterFix.Run.StepGlobalAttempts["review"]);

        // 第 2 轮审查写 PASS 报告并推进 -> 自动通过 verdict_gate 并进入 consensus 完结
        string review2Path = Path.Combine(run.StorageDirPath!, "reviews", "independent-review-loop-r2.md");
        File.WriteAllText(review2Path, "Verdict: PASS\n达成共识");

        SessionLocalWorkflowOperationResult afterReview2 = service.AdvanceFromAgent(run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = afterFix.Run.CurrentStepToken!,
            Summary = "第 2 轮达成共识"
        });
        Assert.True(afterReview2.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, afterReview2.Run!.Status);
        Assert.True(afterReview2.Run.IsTerminal);
    }

    // 行为: MCP board_manage_workflows 应在零仓库可用，严格执行 builtin 只读、禁止 command verify、taskId 禁写 repo 及 task_worktree 活跃工作区与 AllowedScopes 校验
    [Fact]
    public async Task McpManageWorkflows_ZeroRepoAndSecurityIsolationGates()
    {
        string userHome = Path.Combine(_tempRoot, "home-mcp-manage");
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(userHome);
        manager.InitializeFromStartup(explicitRepoPath: null);

        // 1. 零仓库模式：list / get / preview_graph 均可用
        JsonElement listRes = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new { action = "list" });
        Assert.False(listRes.GetProperty("hasRepoLibrary").GetBoolean());
        Assert.True(listRes.GetProperty("workflows").GetArrayLength() >= 4);

        JsonElement getRes = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new { action = "get", workflowId = "builtin:plan-review-implement" });
        Assert.True(getRes.GetProperty("isReadOnly").GetBoolean());
        Assert.True(getRes.GetProperty("valid").GetBoolean());

        JsonElement previewRes = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new { action = "preview_graph", workflowId = "builtin:plan-review-implement" });
        Assert.True(previewRes.GetProperty("valid").GetBoolean());
        Assert.StartsWith("flowchart TD", previewRes.GetProperty("graph").GetProperty("mermaid").GetString()!, StringComparison.Ordinal);

        string validYaml = """
            schemaVersion: 1
            id: custom-flow
            name: 自定义流程
            kind: workflow
            entry: a
            steps:
              - id: a
                kind: agent
                prompt: hello
                next: d
              - id: d
                kind: deliver
                mode: complete
            """;

        // 2. 禁止修改 builtin:*
        string builtinErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
        {
            action = "save",
            workflowId = "builtin:custom-flow",
            yamlContent = validYaml,
            scope = "global"
        });
        Assert.Contains("BUILTIN_READ_ONLY", builtinErr, StringComparison.Ordinal);

        // 3. MCP save 禁止包含 verify(mode: command)
        string commandYaml = """
            schemaVersion: 1
            id: bad-cmd
            kind: workflow
            entry: v
            steps:
              - id: v
                kind: verify
                mode: command
                command: "echo hi"
                onPass: d
                onFail: $fail
              - id: d
                kind: deliver
                mode: complete
            """;
        string cmdErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
        {
            action = "save",
            workflowId = "bad-cmd",
            yamlContent = commandYaml,
            scope = "global"
        });
        Assert.Contains("COMMAND_VERIFY_SAVE_FORBIDDEN", cmdErr, StringComparison.Ordinal);

        // 4. global 保存与删除
        JsonElement savedGlobal = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
        {
            action = "save",
            workflowId = "custom-flow",
            yamlContent = validYaml,
            scope = "global"
        });
        Assert.True(savedGlobal.GetProperty("saved").GetBoolean());
        Assert.True(File.Exists(Path.Combine(userHome, "workflows", "custom-flow.yaml")));

        JsonElement deletedGlobal = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
        {
            action = "delete",
            workflowId = "global:custom-flow"
        });
        Assert.True(deletedGlobal.GetProperty("deleted").GetBoolean());
        Assert.False(File.Exists(Path.Combine(userHome, "workflows", "custom-flow.yaml")));

        // 5. 添加仓库并验证 taskId + scope="repo" 拦截，以及 task_worktree 活跃工作区与 AllowedScopes 校验
        string repoPath = Path.Combine(_tempRoot, "repo-wf");
        BoardRepositorySummary repo = await manager.AddOrCreateRepositoryAsync(
            path: repoPath,
            name: "WfRepo",
            baseBranch: "main",
            createDirectory: true,
            initializeGit: true,
            createInitialCommit: true,
            activate: true);

        BoardRepositoryContext ctx = manager.ResolveRequiredContext(repo.Id);
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工单测试工作流保存",
            AllowedScopes = ["Src/**"]
        });

        // 只要传 taskId，scope="repo" 一律拒绝
        string taskRepoErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
        {
            action = "save",
            repoId = repo.Id,
            workflowId = "custom-flow",
            yamlContent = validYaml,
            scope = "repo",
            taskId = task.Id
        });
        Assert.Contains("TASK_REPO_SAVE_FORBIDDEN", taskRepoErr, StringComparison.Ordinal);

        // 工单尚未有活跃 Worktree -> task_worktree 拒绝
        string noWtErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
        {
            action = "save",
            repoId = repo.Id,
            workflowId = "custom-flow",
            yamlContent = validYaml,
            scope = "task_worktree",
            taskId = task.Id
        });
        Assert.Contains("WORKSPACE_NOT_ACTIVE", noWtErr, StringComparison.Ordinal);

        // 绑定非真实活跃 Worktree 目录（无 git 隔离元数据）-> HasActiveWorkspaceAsync 拦截返回 WORKSPACE_NOT_ACTIVE
        string fakeWorktree = Path.Combine(_tempRoot, "fake-wt-task-1");
        Directory.CreateDirectory(fakeWorktree);
        ctx.BoardService.BindWorktreeLocation(task.Id, "task/t-1", fakeWorktree, "HEAD");

        string fakeWtErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
        {
            action = "save",
            repoId = repo.Id,
            workflowId = "custom-flow",
            yamlContent = validYaml,
            scope = "task_worktree",
            taskId = task.Id
        });
        Assert.Contains("WORKSPACE_NOT_ACTIVE", fakeWtErr, StringComparison.Ordinal);

        // 通过 VcsProvider 创建真实活跃 Worktree，但 AllowedScopes 未覆盖 .agentboard/workflows/ -> SCOPE_VIOLATION
        Core.Vcs.VcsWorkspaceLease lease = await ctx.VcsProvider.IsolateAsync(task, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(task.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);

        string scopeErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
        {
            action = "save",
            repoId = repo.Id,
            workflowId = "custom-flow",
            yamlContent = validYaml,
            scope = "task_worktree",
            taskId = task.Id
        });
        Assert.Contains("SCOPE_VIOLATION", scopeErr, StringComparison.Ordinal);

        // 放宽工单 AllowedScopes 包含 .agentboard/workflows/** 后，写入 Worktree 成功且主仓库不受影响
        ctx.BoardService.UpdateTask(task.Id, new UpdateTaskRequest
        {
            AllowedScopes = ["Src/**", ".agentboard/workflows/**"]
        });

        JsonElement wtSaved = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
        {
            action = "save",
            repoId = repo.Id,
            workflowId = "custom-flow",
            yamlContent = validYaml,
            scope = "task_worktree",
            taskId = task.Id
        });
        Assert.True(wtSaved.GetProperty("saved").GetBoolean());
        Assert.True(File.Exists(Path.Combine(lease.WorkspacePath, ".agentboard", "workflows", "custom-flow.yaml")));
        Assert.False(File.Exists(Path.Combine(repoPath, ".agentboard", "workflows", "custom-flow.yaml")));

        foreach (BoardRepositoryContext loaded in manager.GetAllLoadedContexts())
        {
            await loaded.DisposeAsync();
        }
    }

    // 行为: MultiRepoMcpDispatcher 对 board_workflow_run 应支持零仓库、wfl_ 不随切仓漂移、AI start/cancel 限 session_local、以及 wft_ 预留路由接口
    [Fact]
    public async Task McpWorkflowRun_ZeroRepo_NoDriftAcrossRepoSwitch_AndWftRouterHook()
    {
        string userHome = Path.Combine(_tempRoot, "home-mcp-run");
        StubTaskBoundWorkflowRouter stubWftRouter = new();
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp) = CreateManagerAndDispatcher(userHome, stubWftRouter);
        manager.InitializeFromStartup(explicitRepoPath: null);

        // 1. 零仓库模式下启动 session_local 运行
        JsonElement started = await CallToolExpectSuccessAsync(mcp, "board_workflow_run", new
        {
            action = "start",
            workflowId = "builtin:independent-review-loop",
            inputs = new { artifact = "spec.md" }
        });
        string runId = started.GetProperty("run").GetProperty("runId").GetString()!;
        Assert.StartsWith("wfl_", runId, StringComparison.Ordinal);

        // 2. 创建仓库 A 和 B 并切换活跃仓库，wfl_ 查询/提示词/取消必须始终直达全局不漂移
        BoardRepositorySummary repoA = await manager.AddOrCreateRepositoryAsync(
            Path.Combine(_tempRoot, "repo-a"), "RepoA", "main", true, true, true, activate: true);
        BoardRepositorySummary repoB = await manager.AddOrCreateRepositoryAsync(
            Path.Combine(_tempRoot, "repo-b"), "RepoB", "main", true, true, true, activate: false);
        manager.SwitchActiveRepository(repoB.Id);

        JsonElement statusAfterSwitch = await CallToolExpectSuccessAsync(mcp, "board_workflow_run", new
        {
            action = "status",
            runId,
            repoId = repoA.Id
        });
        Assert.Equal(runId, statusAfterSwitch.GetProperty("run").GetProperty("runId").GetString());

        JsonElement promptAfterSwitch = await CallToolExpectSuccessAsync(mcp, "board_workflow_run", new
        {
            action = "current_prompt",
            runId
        });
        Assert.Equal("review", promptAfterSwitch.GetProperty("stepId").GetString());

        // 3. AI start 传 taskId 或 task_bound 必须被拒绝
        string startTaskErr = await CallToolExpectErrorAsync(mcp, "board_workflow_run", new
        {
            action = "start",
            workflowId = "builtin:independent-review-loop",
            taskId = 1
        });
        Assert.Contains("SESSION_LOCAL_ONLY", startTaskErr, StringComparison.Ordinal);

        // 4. AI cancel 对 wft_ 必须被拒绝
        string cancelWftErr = await CallToolExpectErrorAsync(mcp, "board_workflow_run", new
        {
            action = "cancel",
            runId = "wft_01hzzzzzzzzzzzzzzzzzzzzzzz"
        });
        Assert.Contains("SESSION_LOCAL_ONLY", cancelWftErr, StringComparison.Ordinal);

        // 5. wft_ status / current_prompt / advance 走预留的 ITaskBoundWorkflowRunRouter 接口
        JsonElement wftStatus = await CallToolExpectSuccessAsync(mcp, "board_workflow_run", new
        {
            action = "status",
            runId = "wft_01hzzzzzzzzzzzzzzzzzzzzzzz",
            repoId = repoB.Id
        });
        Assert.True(wftStatus.GetProperty("routed").GetBoolean());
        Assert.Equal("status", stubWftRouter.LastAction);
        Assert.Equal("wft_01hzzzzzzzzzzzzzzzzzzzzzzz", stubWftRouter.LastRunId);
        Assert.Equal(repoB.Id, stubWftRouter.LastRepoId);

        // 6. 取消 wfl_ 运行成功
        JsonElement cancelled = await CallToolExpectSuccessAsync(mcp, "board_workflow_run", new
        {
            action = "cancel",
            runId,
            reason = "用户主动停止"
        });
        Assert.Equal("Cancelled", cancelled.GetProperty("run").GetProperty("status").GetString());

        foreach (BoardRepositoryContext loaded in manager.GetAllLoadedContexts())
        {
            await loaded.DisposeAsync();
        }
    }

    // 行为: Approval 步骤严禁向 AI 泄露 approvalNonce 且禁止 AI advance，必须通过 HTTP 审批端点凭有效 nonce 放行并驱动后续完成
    [Fact]
    public async Task WorkflowApiEndpoints_AndApprovalIsolation_EndToEnd()
    {
        string userHome = Path.Combine(_tempRoot, "home-http");
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager repoManager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        SessionLocalWorkflowService wfService = new(userConfigStore, notifier, NullLogger<SessionLocalWorkflowService>.Instance);
        repoManager.AttachSessionLocalWorkflowService(wfService);
        repoManager.InitializeFromStartup(explicitRepoPath: null);

        MultiRepoMcpDispatcher mcp = new(repoManager, NullLogger<MultiRepoMcpDispatcher>.Instance, sessionLocalWorkflowService: wfService);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(repoManager);
        builder.Services.AddSingleton(wfService);

        await using WebApplication app = builder.Build();
        app.MapWorkflowApi();
        await app.StartAsync();

        try
        {
            string baseAddress = app.Urls.First();
            using HttpClient http = new() { BaseAddress = new Uri(baseAddress) };

            // 1. HTTP 流程库 list + save
            using JsonDocument listDoc = JsonDocument.Parse(await http.GetStringAsync("/api/workflows"));
            Assert.True(listDoc.RootElement.GetProperty("workflows").GetArrayLength() >= 4);

            string approvalFlowYaml = """
                schemaVersion: 1
                id: draft-and-approve
                name: 起草并人工审批
                kind: workflow
                entry: draft
                steps:
                  - id: draft
                    title: 起草文档
                    kind: agent
                    prompt: 起草文档
                    next: gate
                  - id: gate
                    title: 人工审批
                    kind: approval
                    prompt: 请审批方案
                    artifactPaths:
                      - plan.md
                    requireNoteOnReject: true
                    maxIterations: 2
                    onMaxIterations: $escalate
                    onApprove: done
                    onReject: draft
                  - id: done
                    title: 交付完成
                    kind: deliver
                    mode: complete
                    summaryTemplate: "审批通过并完成！"
                """;

            HttpResponseMessage saveResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "draft-and-approve",
                yamlContent = approvalFlowYaml,
                scope = "global"
            });
            Assert.Equal(HttpStatusCode.OK, saveResp.StatusCode);

            // 2. 通过 HTTP 启动 session_local 运行
            HttpResponseMessage startResp = await http.PostAsJsonAsync("/api/workflows/runs", new
            {
                workflowId = "global:draft-and-approve"
            });
            Assert.Equal(HttpStatusCode.OK, startResp.StatusCode);
            using JsonDocument startDoc = JsonDocument.Parse(await startResp.Content.ReadAsStringAsync());
            string runId = startDoc.RootElement.GetProperty("run").GetProperty("runId").GetString()!;
            string draftToken = startDoc.RootElement.GetProperty("run").GetProperty("currentStepToken").GetString()!;

            // 3. 推进 draft -> 进入 approval (WaitingApproval)
            JsonElement afterDraft = await CallToolExpectSuccessAsync(mcp, "board_workflow_run", new
            {
                action = "advance",
                runId,
                stepToken = draftToken,
                summary = "起草完成"
            });
            Assert.Equal("WaitingApproval", afterDraft.GetProperty("run").GetProperty("status").GetString());

            // 4. 从专属人工审批端点获取 approvalNonce
            string approvalJson = await http.GetStringAsync($"/api/workflows/runs/{runId}/approval");
            using JsonDocument approvalDoc = JsonDocument.Parse(approvalJson);
            Assert.True(approvalDoc.RootElement.GetProperty("waitingApproval").GetBoolean());
            string realNonce = approvalDoc.RootElement.GetProperty("approvalNonce").GetString()!;
            Assert.False(string.IsNullOrWhiteSpace(realNonce));

            // 5. 严禁泄露：MCP status / current_prompt 与 HTTP runs 列表 / prompt 绝不可包含 approvalNonce 或审批 stepToken；
            //    而 HTTP 单条运行详情 GET /api/workflows/runs/{runId} 作为人类 Web 界面详情接口，在 WaitingApproval 时经 pendingApproval.approvalNonce 下发并与 /approval 一致。
            string mcpStatusRaw = (await CallToolExpectSuccessAsync(mcp, "board_workflow_run", new { action = "status", runId })).GetRawText();
            string mcpPromptRaw = (await CallToolExpectSuccessAsync(mcp, "board_workflow_run", new { action = "current_prompt", runId })).GetRawText();
            string httpRunsRaw = await http.GetStringAsync("/api/workflows/runs");
            string httpRunDetailRaw = await http.GetStringAsync($"/api/workflows/runs/{runId}");
            string httpPromptRaw = await http.GetStringAsync($"/api/workflows/runs/{runId}/prompt");

            Assert.DoesNotContain(realNonce, mcpStatusRaw, StringComparison.Ordinal);
            Assert.DoesNotContain(realNonce, mcpPromptRaw, StringComparison.Ordinal);
            Assert.DoesNotContain(realNonce, httpRunsRaw, StringComparison.Ordinal);
            Assert.DoesNotContain(realNonce, httpPromptRaw, StringComparison.Ordinal);
            Assert.DoesNotContain("approvalNonce", mcpStatusRaw, StringComparison.OrdinalIgnoreCase);
            Assert.DoesNotContain("approvalNonce", mcpPromptRaw, StringComparison.OrdinalIgnoreCase);

            using (JsonDocument detailDoc = JsonDocument.Parse(httpRunDetailRaw))
            {
                Assert.Equal(
                    realNonce,
                    detailDoc.RootElement.GetProperty("pendingApproval").GetProperty("approvalNonce").GetString());
            }

            // 6. AI 不可通过 board_workflow_run(advance) 绕过 Approval
            string aiBypassErr = await CallToolExpectErrorAsync(mcp, "board_workflow_run", new
            {
                action = "advance",
                runId,
                stepToken = "any-token"
            });
            Assert.Contains("APPROVAL_REQUIRES_HUMAN", aiBypassErr, StringComparison.Ordinal);

            // 7. 错误 nonce 审批被拒
            HttpResponseMessage badNonceResp = await http.PostAsJsonAsync($"/api/workflows/runs/{runId}/approval", new
            {
                approved = true,
                approvalNonce = "wrong-nonce"
            });
            Assert.Equal(HttpStatusCode.BadRequest, badNonceResp.StatusCode);

            // 8. requireNoteOnReject=true 时无 note 驳回被拒
            HttpResponseMessage noNoteRejectResp = await http.PostAsJsonAsync($"/api/workflows/runs/{runId}/approval", new
            {
                approved = false,
                approvalNonce = realNonce,
                note = ""
            });
            Assert.Equal(HttpStatusCode.BadRequest, noNoteRejectResp.StatusCode);

            // 9. 使用有效 nonce 批准 -> 自动驱动 deliver(complete) -> Completed
            HttpResponseMessage approveResp = await http.PostAsJsonAsync($"/api/workflows/runs/{runId}/approval", new
            {
                approved = true,
                approvalNonce = realNonce,
                note = "LGTM"
            });
            Assert.Equal(HttpStatusCode.OK, approveResp.StatusCode);
            using JsonDocument approvedDoc = JsonDocument.Parse(await approveResp.Content.ReadAsStringAsync());
            Assert.Equal("Completed", approvedDoc.RootElement.GetProperty("run").GetProperty("status").GetString());
            Assert.Equal("审批通过并完成！", approvedDoc.RootElement.GetProperty("run").GetProperty("outcomeSummary").GetString());
        }
        finally
        {
            await app.StopAsync();
        }
    }

    // 行为: HTTP POST /api/workflows/save 仅在无 taskId、非 task_worktree 且人工显式传 trustCommandVerify=true 时允许保存 verify(mode: command)，MCP 通道仍强拒
    [Fact]
    public async Task WorkflowSave_TrustCommandVerify_RequiresExplicitHttpFlagWithoutTaskIdAndMcpRemainsBlocked()
    {
        string userHome = Path.Combine(_tempRoot, "home-trust-cmd");
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager repoManager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        SessionLocalWorkflowService wfService = new(userConfigStore, notifier, NullLogger<SessionLocalWorkflowService>.Instance);
        repoManager.AttachSessionLocalWorkflowService(wfService);
        repoManager.InitializeFromStartup(explicitRepoPath: null);

        MultiRepoMcpDispatcher mcp = new(repoManager, NullLogger<MultiRepoMcpDispatcher>.Instance, sessionLocalWorkflowService: wfService);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(repoManager);
        builder.Services.AddSingleton(wfService);

        await using WebApplication app = builder.Build();
        app.MapWorkflowApi();
        await app.StartAsync();

        try
        {
            string baseAddress = app.Urls.First();
            using HttpClient http = new() { BaseAddress = new Uri(baseAddress) };

            string cmdFlowYaml = """
                schemaVersion: 1
                id: trusted-cmd-flow
                name: 受信任命令校验流
                kind: workflow
                entry: cmd_check
                steps:
                  - id: cmd_check
                    title: 静态命令验证
                    kind: verify
                    mode: command
                    command: "dotnet --version"
                    onPass: done
                    onFail: $fail
                  - id: done
                    title: 完成
                    kind: deliver
                    mode: complete
                """;

            // 1. 默认不传 trustCommandVerify -> 拒绝
            HttpResponseMessage defaultResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "trusted-cmd-flow",
                yamlContent = cmdFlowYaml,
                scope = "global"
            });
            Assert.Equal(HttpStatusCode.BadRequest, defaultResp.StatusCode);
            string defaultErr = await defaultResp.Content.ReadAsStringAsync();
            Assert.Contains("COMMAND_VERIFY_SAVE_FORBIDDEN", defaultErr, StringComparison.Ordinal);

            // 2. 显式 trustCommandVerify = false -> 拒绝
            HttpResponseMessage falseResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "trusted-cmd-flow",
                yamlContent = cmdFlowYaml,
                scope = "global",
                trustCommandVerify = false
            });
            Assert.Equal(HttpStatusCode.BadRequest, falseResp.StatusCode);

            // 3. 带 taskId 即使 trustCommandVerify = true -> 仍拒绝
            HttpResponseMessage withTaskResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "trusted-cmd-flow",
                yamlContent = cmdFlowYaml,
                scope = "global",
                taskId = 99L,
                trustCommandVerify = true
            });
            Assert.Equal(HttpStatusCode.BadRequest, withTaskResp.StatusCode);
            string withTaskErr = await withTaskResp.Content.ReadAsStringAsync();
            Assert.Contains("COMMAND_VERIFY_SAVE_FORBIDDEN", withTaskErr, StringComparison.Ordinal);

            // 4. task_worktree scope 即使 trustCommandVerify = true 且无 taskId -> 拒绝
            HttpResponseMessage wtScopeResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "trusted-cmd-flow",
                yamlContent = cmdFlowYaml,
                scope = "task_worktree",
                trustCommandVerify = true
            });
            Assert.Equal(HttpStatusCode.BadRequest, wtScopeResp.StatusCode);

            // 5. 无 taskId 且 trustCommandVerify = true (scope=global) -> 放行并落盘
            HttpResponseMessage trustedResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "trusted-cmd-flow",
                yamlContent = cmdFlowYaml,
                scope = "global",
                trustCommandVerify = true
            });
            Assert.Equal(HttpStatusCode.OK, trustedResp.StatusCode);
            using JsonDocument savedDoc = JsonDocument.Parse(await trustedResp.Content.ReadAsStringAsync());
            Assert.True(savedDoc.RootElement.GetProperty("saved").GetBoolean());
            Assert.True(savedDoc.RootElement.GetProperty("hasCommandVerify").GetBoolean());
            Assert.Equal("global:trusted-cmd-flow", savedDoc.RootElement.GetProperty("canonicalRef").GetString());

            // 6. MCP 通道即使尝试传 trustCommandVerify=true 仍必须强拒
            string mcpErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
            {
                action = "save",
                workflowId = "mcp-cmd-flow",
                yamlContent = cmdFlowYaml.Replace("trusted-cmd-flow", "mcp-cmd-flow"),
                scope = "global",
                trustCommandVerify = true
            });
            Assert.Contains("COMMAND_VERIFY_SAVE_FORBIDDEN", mcpErr, StringComparison.Ordinal);
        }
        finally
        {
            await app.StopAsync();
        }
    }

    private static (BoardRepositoryManager Manager, MultiRepoMcpDispatcher Dispatcher) CreateManagerAndDispatcher(
        string userHome,
        ITaskBoundWorkflowRunRouter? wftRouter = null)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        MultiRepoMcpDispatcher mcp = new(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            taskBoundWorkflowRunRouter: wftRouter);
        return (manager, mcp);
    }

    private static async Task<JsonElement> CallToolExpectSuccessAsync(
        MultiRepoMcpDispatcher mcp,
        string toolName,
        object arguments)
    {
        string req = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, WebJsonOptions);

        string? resp = await mcp.HandleJsonRpcAsync(req, CancellationToken.None);
        Assert.NotNull(resp);
        using JsonDocument doc = JsonDocument.Parse(resp!);
        JsonElement result = doc.RootElement.GetProperty("result");
        bool isError = result.GetProperty("isError").GetBoolean();
        Assert.False(isError, $"工具 {toolName} 预期成功但返回错误：{result.GetRawText()}");
        return result.GetProperty("structuredContent").Clone();
    }

    private static async Task<string> CallToolExpectErrorAsync(
        MultiRepoMcpDispatcher mcp,
        string toolName,
        object arguments)
    {
        string req = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, WebJsonOptions);

        string? resp = await mcp.HandleJsonRpcAsync(req, CancellationToken.None);
        Assert.NotNull(resp);
        using JsonDocument doc = JsonDocument.Parse(resp!);
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.True(result.GetProperty("isError").GetBoolean(), $"工具 {toolName} 预期失败但返回成功：{result.GetRawText()}");
        return result.GetProperty("content")[0].GetProperty("text").GetString() ?? string.Empty;
    }

    private sealed class StubTaskBoundWorkflowRouter : ITaskBoundWorkflowRunRouter
    {
        public string? LastAction { get; private set; }
        public string? LastRunId { get; private set; }
        public string? LastRepoId { get; private set; }

        public Task<object> HandleTaskBoundWorkflowRunAsync(
            string action,
            string runId,
            JsonElement args,
            BoardRepositoryContext? repoContext,
            CancellationToken cancellationToken)
        {
            LastAction = action;
            LastRunId = runId;
            LastRepoId = repoContext?.RepoId;
            return Task.FromResult<object>(new { routed = true, action, runId, repoId = repoContext?.RepoId });
        }
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        public StubHarnessAdapter(string name, bool isAvailable)
        {
            Name = name;
            IsAvailable = isAvailable;
        }

        public string Name { get; }
        public bool IsAvailable { get; }
        public string StatusSummary => IsAvailable ? "就绪" : "未连接";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "stub-session", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
