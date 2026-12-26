using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class CheckpointMcpHttpCliTests : IDisposable
{
    private static readonly JsonSerializerOptions CamelJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    private readonly string _tempRoot;

    public CheckpointMcpHttpCliTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-cp-e2e-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理竞争
        }
    }

    // 行为: AgentBoard/board_manage_checkpoints 属于 Lazy(非Eager)+Worker+Orchestrator+UiAllowed 工具且 Schema<=550B
    [Fact]
    public void McpToolCatalog_BoardManageCheckpoints_IsLazyUnder550BytesAndInWorkerAndUiWhitelists()
    {
        McpToolSpec spec = Assert.Single(McpToolCatalog.GetToolSpecs(), s => s.Name == "board_manage_checkpoints");
        Assert.False(spec.IsAppOnly);
        Assert.False(spec.IsGlobalOnly);
        Assert.False(spec.IsEager);
        Assert.True(spec.IsWorker);
        Assert.True(spec.SchemaBytes <= 550, $"board_manage_checkpoints schema 体积 {spec.SchemaBytes} B 超过 550 B 红线");

        Assert.Contains("board_manage_checkpoints", McpToolCatalog.GetModelVisibleToolNames());
        Assert.DoesNotContain("board_manage_checkpoints", McpToolCatalog.GetEagerModelVisibleToolNames());
        Assert.Contains("board_manage_checkpoints", McpToolCatalog.GetWorkerProfileToolNames());
        Assert.Contains("board_manage_checkpoints", McpToolCatalog.GetOrchestratorToolNames());
        Assert.Contains("board_manage_checkpoints", McpToolCatalog.UiAllowedToolNames);

        McpTieredSchemaBudgetSnapshot budget = McpToolCatalog.GetSchemaBudgetSnapshot();
        Assert.Equal(51, budget.TotalToolCount);
        Assert.Equal(39, budget.ModelVisibleToolCount);
        Assert.Equal(12, budget.AppOnlyToolCount);
        Assert.Equal(20, budget.EagerToolCount);
        Assert.Equal(13, budget.WorkerToolCount);
        Assert.DoesNotContain("board_manage_antigravity", McpToolCatalog.UiAllowedToolNames);
        Assert.True(budget.ModelVisibleSchemaBytes <= McpToolCatalog.MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES);
        Assert.True(budget.AppOnlySchemaBytes <= McpToolCatalog.MAX_APP_ONLY_TOOLS_SCHEMA_BYTES);
        Assert.True(budget.TotalSchemaBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES);
    }

    // 行为: AgentBoard/Checkpoint 在 Git Worktree 与 Directory Isolated 模式下经由 MCP、HTTP 与 CLI 全链路 save/list/diff/rollback 闭环
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task Checkpoint_McpHttpAndCli_SaveListDiffRollback_WorkAcrossVcsModes(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string userHome = Path.Combine(_tempRoot, $"home-{vcsKind}-{isolationMode}");
        string repoPath = Path.Combine(_tempRoot, $"repo-{vcsKind}-{isolationMode}");
        await CreateRepositoryAsync(repoPath, vcsKind, ("src/app.txt", "v1\n"));

        await using FullContractTestHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: $"Repo-{vcsKind}-{isolationMode}",
            vcsKind: vcsKind,
            workspaceIsolationMode: isolationMode,
            activate: true);

        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Checkpoint 全链路验证工单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = false
        });
        VcsWorkspaceLease lease = await ctx.VcsProvider.IsolateAsync(task, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(task.Id, lease.BranchName ?? string.Empty, lease.WorkspacePath, lease.BaselineId);
        task = ctx.BoardService.GetTaskDetail(task.Id)!.Task;

        string targetFile = Path.Combine(task.WorktreePath!, "src", "app.txt");

        // 1) MCP: 修改为 v2 后保存检查点 cp1
        File.WriteAllText(targetFile, "v1\nv2\n", TestGitHelper.Utf8NoBom);
        ToolInvocationResult saveRes = await host.Dispatcher.InvokeToolAsync(
            "board_manage_checkpoints",
            JsonSerializer.SerializeToElement(new { action = "save", taskId = task.Id, label = "round-1" }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repo.Id),
            CancellationToken.None);
        Assert.True(saveRes.Ok, saveRes.ErrorMessage);
        using JsonDocument saveDoc = JsonDocument.Parse(JsonSerializer.Serialize(saveRes.Data, CamelJsonOptions));
        string cp1 = saveDoc.RootElement.GetProperty("checkpointId").GetString()!;
        Assert.False(string.IsNullOrWhiteSpace(cp1));

        // 2) HTTP: GET /api/tasks/{id}/checkpoints 返回 cp1
        using (HttpResponseMessage listHttp = await host.Client.GetAsync($"/api/tasks/{task.Id}/checkpoints?repoId={Uri.EscapeDataString(repo.Id)}"))
        {
            string listBody = await listHttp.Content.ReadAsStringAsync();
            Assert.True(listHttp.StatusCode == HttpStatusCode.OK, $"Expected 200 but got {(int)listHttp.StatusCode}: {listBody}");
            using JsonDocument listDoc = JsonDocument.Parse(listBody);
            Assert.Equal(1, listDoc.RootElement.GetProperty("count").GetInt32());
            Assert.Equal(cp1, listDoc.RootElement.GetProperty("checkpoints")[0].GetProperty("checkpointId").GetString());
        }

        // 3) CLI: 修改为 v3 后执行 agentboard checkpoint diff --from cp1 与 checkpoint save --label round-2
        File.WriteAllText(targetFile, "v1\nv2\nv3\n", TestGitHelper.Utf8NoBom);
        CliRunResult diffCli = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "checkpoint", "diff",
                "--task-id", task.Id.ToString(CultureInfo.InvariantCulture),
                "--from", cp1,
                "--max-bytes", "32768"
            ],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, diffCli.ExitCode);
        using (JsonDocument diffDoc = JsonDocument.Parse(diffCli.StdOut))
        {
            JsonElement data = diffDoc.RootElement.GetProperty("data");
            Assert.Equal("round", data.GetProperty("mode").GetString());
            Assert.Equal(cp1, data.GetProperty("fromCheckpointId").GetString());
            Assert.Contains("v3", data.GetProperty("unifiedDiff").GetString()!, StringComparison.Ordinal);
        }

        CliRunResult saveCli = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "checkpoint", "save",
                "--task-id", task.Id.ToString(CultureInfo.InvariantCulture),
                "--label", "round-2"
            ],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, saveCli.ExitCode);

        // 4) CLI: checkpoint list 看到 2 个检查点
        CliRunResult listCli = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "checkpoint", "list",
                "--task-id", task.Id.ToString(CultureInfo.InvariantCulture)
            ],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, listCli.ExitCode);
        using (JsonDocument listCliDoc = JsonDocument.Parse(listCli.StdOut))
        {
            Assert.Equal(2, listCliDoc.RootElement.GetProperty("data").GetProperty("count").GetInt32());
        }

        // 5) CLI: checkpoint rollback --id cp1 将文件回滚回 v2
        CliRunResult rollbackCli = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "--repo", repo.Id,
                "checkpoint", "rollback",
                "--task-id", task.Id.ToString(CultureInfo.InvariantCulture),
                "--id", cp1
            ],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, rollbackCli.ExitCode);
        Assert.Equal("v1\nv2\n", File.ReadAllText(targetFile, Encoding.UTF8).Replace("\r\n", "\n"));

        // 6) HTTP: POST /api/tasks/{id}/checkpoints + GET diff + POST rollback 全部可用
        File.WriteAllText(targetFile, "v1\nv2\nv4\n", TestGitHelper.Utf8NoBom);
        using (HttpResponseMessage httpDiff = await host.Client.GetAsync(
            $"/api/tasks/{task.Id}/checkpoints/diff?repoId={Uri.EscapeDataString(repo.Id)}&fromCheckpointId={Uri.EscapeDataString(cp1)}"))
        {
            Assert.Equal(HttpStatusCode.OK, httpDiff.StatusCode);
            string diffJson = await httpDiff.Content.ReadAsStringAsync();
            Assert.Contains("v4", diffJson, StringComparison.Ordinal);
        }

        using (HttpResponseMessage httpRollbackBlocked = await host.Client.PostAsync(
            $"/api/tasks/{task.Id}/checkpoints/rollback?repoId={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new { checkpointId = cp1 }), Encoding.UTF8, "application/json")))
        {
            string blockedBody = await httpRollbackBlocked.Content.ReadAsStringAsync();
            Assert.True(httpRollbackBlocked.StatusCode == HttpStatusCode.Conflict, $"Expected 409 WORKSPACE_DIVERGED but got {(int)httpRollbackBlocked.StatusCode}: {blockedBody}");
            Assert.Contains(CliErrorCodes.WORKSPACE_DIVERGED, blockedBody, StringComparison.Ordinal);
            Assert.Contains("src/app.txt", blockedBody, StringComparison.Ordinal);
        }
        Assert.Equal("v1\nv2\nv4\n", File.ReadAllText(targetFile, Encoding.UTF8).Replace("\r\n", "\n"));

        using (HttpResponseMessage httpRollback = await host.Client.PostAsync(
            $"/api/tasks/{task.Id}/checkpoints/rollback?repoId={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new { checkpointId = cp1, force = true }), Encoding.UTF8, "application/json")))
        {
            Assert.Equal(HttpStatusCode.OK, httpRollback.StatusCode);
        }
        Assert.Equal("v1\nv2\n", File.ReadAllText(targetFile, Encoding.UTF8).Replace("\r\n", "\n"));
    }

    // 行为: AgentBoard/Checkpoint 回滚安全护栏：PlanOnly 与活跃工作流 ReadOnly/Parallel 步骤返回 409 CHECKPOINT_ROLLBACK_FORBIDDEN，且 worker 角色限操作自身 boundTaskId
    [Fact]
    public async Task Checkpoint_SecurityGuards_BlockPlanOnlyReadOnlyParallelRollback_AndEnforceWorkerBoundTaskId()
    {
        string userHome = Path.Combine(_tempRoot, "home-guards");
        string repoPath = Path.Combine(_tempRoot, "repo-guards");
        await CreateRepositoryAsync(repoPath, Enum_VcsKind.Directory, ("src/code.txt", "init\n"));

        await using FullContractTestHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "GuardRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(repo.Id);

        // 1) PlanOnly 工单回滚 -> 409 CHECKPOINT_ROLLBACK_FORBIDDEN（CLI / HTTP / MCP 三端一致）
        TaskItem planOnlyTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "PlanOnly 只读工单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = false
        });

        using (HttpResponseMessage httpPlanOnly = await host.Client.PostAsync(
            $"/api/tasks/{planOnlyTask.Id}/checkpoints/rollback?repoId={Uri.EscapeDataString(repo.Id)}",
            new StringContent(JsonSerializer.Serialize(new { checkpointId = "cp_any" }), Encoding.UTF8, "application/json")))
        {
            string body = await httpPlanOnly.Content.ReadAsStringAsync();
            Assert.True(httpPlanOnly.StatusCode == HttpStatusCode.Conflict, $"Expected 409 but got {(int)httpPlanOnly.StatusCode}: {body}");
            Assert.Contains(CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN, body, StringComparison.Ordinal);
        }

        (HttpResponseMessage cliPlanOnly, JsonElement cliPlanOnlyBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_checkpoints", args = new { action = "rollback", taskId = planOnlyTask.Id, checkpointId = "cp_any" }, repoId = repo.Id });
        using (cliPlanOnly)
        {
            Assert.Equal(HttpStatusCode.Conflict, cliPlanOnly.StatusCode);
            Assert.Equal(CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN, cliPlanOnlyBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 2) 活跃工作流处于 workspace: read_only 步骤 -> 409 CHECKPOINT_ROLLBACK_FORBIDDEN
        string readOnlyYaml = """
            schemaVersion: 1
            id: ro-cp-test
            name: ReadOnly Checkpoint Guard
            kind: workflow
            entry: inspect
            steps:
              - id: inspect
                kind: agent
                workspace: read_only
                prompt: Inspect only
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult roCompile = ctx.WorkflowCoordinator.CreateLibraryStore().ValidateYaml(readOnlyYaml, "ro-cp-test", WorkflowSourceLayer.Global);
        Assert.True(roCompile.Succeeded, string.Join("; ", roCompile.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        WorkflowStartResult roStart = new WorkflowRuntimeEngine().StartRun(roCompile.Graph!, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            RepoId = repo.Id,
            TaskId = 9991
        });
        Assert.True(roStart.Succeeded);

        TaskItem wfReadOnlyTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Workflow ReadOnly 工单",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "global:ro-cp-test",
            PublishImmediately = false
        });
        ctx.WorkflowCoordinator.StateProbe.UpdateFromRun(wfReadOnlyTask.Id, roStart.Run!, roCompile.Graph!);

        (HttpResponseMessage cliRoResp, JsonElement cliRoBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_checkpoints", args = new { action = "rollback", taskId = wfReadOnlyTask.Id, checkpointId = "cp_any" }, repoId = repo.Id });
        using (cliRoResp)
        {
            Assert.Equal(HttpStatusCode.Conflict, cliRoResp.StatusCode);
            Assert.Equal(CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN, cliRoBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 3) 活跃工作流处于 kind: parallel 步骤 -> 409 CHECKPOINT_ROLLBACK_FORBIDDEN
        string parallelYaml = """
            schemaVersion: 1
            id: par-cp-test
            name: Parallel Checkpoint Guard
            kind: workflow
            entry: dual_review
            steps:
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: rev_a
                    workspace: read_only
                    prompt: Review A
                  - id: rev_b
                    workspace: read_only
                    prompt: Review B
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult parCompile = ctx.WorkflowCoordinator.CreateLibraryStore().ValidateYaml(parallelYaml, "par-cp-test", WorkflowSourceLayer.Global);
        Assert.True(parCompile.Succeeded, string.Join("; ", parCompile.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        WorkflowStartResult parStart = new WorkflowRuntimeEngine().StartRun(parCompile.Graph!, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            RepoId = repo.Id,
            TaskId = 9992
        });
        Assert.True(parStart.Succeeded);
        TaskItem wfParTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Workflow Parallel 工单",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "global:par-cp-test",
            PublishImmediately = false
        });
        ctx.WorkflowCoordinator.StateProbe.UpdateFromRun(wfParTask.Id, parStart.Run!, parCompile.Graph!);

        ToolInvocationResult mcpParRes = await host.Dispatcher.InvokeToolAsync(
            "board_manage_checkpoints",
            JsonSerializer.SerializeToElement(new { action = "rollback", taskId = wfParTask.Id, checkpointId = "cp_any" }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repo.Id),
            CancellationToken.None);
        Assert.False(mcpParRes.Ok);
        Assert.Equal(StatusCodes.Status409Conflict, mcpParRes.SuggestedHttpStatusCode);
        Assert.Equal(CliErrorCodes.CHECKPOINT_ROLLBACK_FORBIDDEN, mcpParRes.ErrorCode);

        // 4) worker 角色仅允许操作自身 boundTaskId，跨单或未绑定一律 403 CLI_ROLE_FORBIDDEN
        TaskItem taskA = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "Worker Task A", PublishImmediately = false });
        TaskItem taskB = ctx.BoardService.CreateTask(new CreateTaskRequest { Title = "Worker Task B", PublishImmediately = false });

        // 4a) worker 访问自身 boundTaskId (Header X-AgentBoard-Task = taskA.Id) -> 放行 200
        (HttpResponseMessage workerOwnResp, JsonElement workerOwnBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_checkpoints", args = new { action = "list" }, repoId = repo.Id },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER,
                [ProtocolConsts.HEADER_TASK] = taskA.Id.ToString(CultureInfo.InvariantCulture)
            });
        using (workerOwnResp)
        {
            Assert.Equal(HttpStatusCode.OK, workerOwnResp.StatusCode);
            Assert.True(workerOwnBody.GetProperty("ok").GetBoolean());
            Assert.Equal(taskA.Id, workerOwnBody.GetProperty("data").GetProperty("taskId").GetInt64());
        }

        // 4b) worker 企图通过 args.taskId 跨单访问 taskB -> 403 CLI_ROLE_FORBIDDEN
        (HttpResponseMessage workerCrossArgResp, JsonElement workerCrossArgBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_checkpoints", args = new { action = "list", taskId = taskB.Id }, repoId = repo.Id },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER,
                [ProtocolConsts.HEADER_TASK] = taskA.Id.ToString(CultureInfo.InvariantCulture)
            });
        using (workerCrossArgResp)
        {
            Assert.Equal(HttpStatusCode.Forbidden, workerCrossArgResp.StatusCode);
            Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, workerCrossArgBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 4c) worker 企图通过 body taskId 覆盖跨单访问 taskB -> 403 CLI_ROLE_FORBIDDEN
        (HttpResponseMessage workerCrossBodyResp, JsonElement workerCrossBodyBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_checkpoints", taskId = taskB.Id, args = new { action = "list" }, repoId = repo.Id },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER,
                [ProtocolConsts.HEADER_TASK] = taskA.Id.ToString(CultureInfo.InvariantCulture)
            });
        using (workerCrossBodyResp)
        {
            Assert.Equal(HttpStatusCode.Forbidden, workerCrossBodyResp.StatusCode);
            Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, workerCrossBodyBody.GetProperty("error").GetProperty("code").GetString());
        }

        // 4d) worker 未绑定任何 taskId -> 403 CLI_ROLE_FORBIDDEN
        (HttpResponseMessage workerUnboundResp, JsonElement workerUnboundBody) = await PostCliInvokeAsync(
            host.Client,
            new { tool = "board_manage_checkpoints", args = new { action = "list", taskId = taskA.Id }, repoId = repo.Id },
            headers: new Dictionary<string, string>
            {
                [ProtocolConsts.HEADER_ROLE] = ProtocolConsts.ROLE_WORKER
            });
        using (workerUnboundResp)
        {
            Assert.Equal(HttpStatusCode.Forbidden, workerUnboundResp.StatusCode);
            Assert.Equal(CliErrorCodes.CLI_ROLE_FORBIDDEN, workerUnboundBody.GetProperty("error").GetProperty("code").GetString());
        }
    }

    // 行为: AgentBoard/wf analytics --run 跨仓与 session_local 三端打通（含 rounds 聚合与未登记 cwd 放行）及 Parallel/SkillResolver 同步
    [Fact]
    public async Task WorkflowAnalyticsByRunId_AndParallelAndSkillResolverSync_WorkAcrossMcpHttpCli()
    {
        string userHome = Path.Combine(_tempRoot, "home-analytics");
        string repoAPath = Path.Combine(_tempRoot, "repo-a");
        string repoBPath = Path.Combine(_tempRoot, "repo-b");
        string unregisteredCwd = Path.Combine(_tempRoot, "unregistered-dir");
        Directory.CreateDirectory(unregisteredCwd);
        await CreateRepositoryAsync(repoAPath, Enum_VcsKind.Directory, ("README.md", "# A\n"));
        await CreateRepositoryAsync(repoBPath, Enum_VcsKind.Directory, ("README.md", "# B\n"));

        // 准备一个全局自定义 Skill 验证 SimulateWorkflowInternal 传入 SkillResolver
        string globalSkillDir = Path.Combine(userHome, "skills", "perf-audit");
        Directory.CreateDirectory(globalSkillDir);
        File.WriteAllText(
            Path.Combine(globalSkillDir, "SKILL.md"),
            "---\nname: perf-audit\ndescription: Custom perf audit skill\n---\nAlways measure latency.\n",
            TestGitHelper.Utf8NoBom);

        await using FullContractTestHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repoA = await host.Manager.AddOrCreateRepositoryAsync(
            repoAPath,
            name: "RepoA",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);
        BoardRepositorySummary repoB = await host.Manager.AddOrCreateRepositoryAsync(
            repoBPath,
            name: "RepoB",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: false);

        // 1) 在非激活仓 repoB 写入一条带分轮指标的 task_bound 运行记录
        BoardRepositoryContext ctxB = host.Manager.ResolveRequiredContext(repoB.Id);
        string optYaml = """
            schemaVersion: 1
            id: opt-analytics-test
            name: Opt Analytics Test
            kind: workflow
            entry: tune
            steps:
              - id: tune
                kind: agent
                evidenceKind: review
                prompt: Tune performance
                next: decide
              - id: decide
                kind: decision
                prompt: Continue or finish
                maxIterations: 3
                onMaxIterations: finish
                branches:
                  - name: again
                    target: tune
                    countsTowardLoop: true
                    startsNewRound: true
                  - name: done
                    target: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult compiled = ctxB.WorkflowCoordinator.CreateLibraryStore().ValidateYaml(optYaml, "opt-analytics-test", WorkflowSourceLayer.Global);
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        WorkflowStartResult started = new WorkflowRuntimeEngine().StartRun(compiled.Graph!, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            RepoId = repoB.Id,
            TaskId = 77
        });
        Assert.True(started.Succeeded);
        WorkflowRunRecord runB = started.Run!;
        WorkflowStepExecutionRecord exec1 = started.InitialExecution!;
        exec1.Status = WorkflowStepExecutionStatus.Completed;
        exec1.InputTokens = 10_000;
        exec1.OutputTokens = 2_000;
        exec1.CachedTokens = 4_000;
        exec1.Output = new WorkflowStepOutput
        {
            Fields = new Dictionary<string, string>(StringComparer.Ordinal) { ["score"] = "82.5" }
        };
        exec1.EndedAtUtc = exec1.StartedAtUtc.AddSeconds(12);
        runB.Status = WorkflowRunStatus.Completed;
        runB.CompletedAtUtc = exec1.EndedAtUtc;
        ctxB.WorkflowRunRepository.InsertRun(runB);
        ctxB.WorkflowRunRepository.InsertStepExecution(exec1);

        // 2) HTTP: GET /api/workflows/analytics?runId=<runB.RunId>&includeRounds=true 跨仓定位（当前激活仓是 repoA）
        using (HttpResponseMessage httpAnalytics = await host.Client.GetAsync(
            $"/api/workflows/analytics?runId={Uri.EscapeDataString(runB.RunId)}&includeRounds=true"))
        {
            Assert.Equal(HttpStatusCode.OK, httpAnalytics.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await httpAnalytics.Content.ReadAsStringAsync());
            Assert.Equal(1, doc.RootElement.GetProperty("totalRuns").GetInt32());
            Assert.Equal(10_000, doc.RootElement.GetProperty("totalInputTokens").GetInt64());
            JsonElement rounds = doc.RootElement.GetProperty("rounds");
            Assert.Equal(JsonValueKind.Array, rounds.ValueKind);
            Assert.True(rounds.GetArrayLength() >= 1);
        }

        // 3) MCP: 未登记 cwd 下调用 board_manage_workflows(action="analytics", runId=runB.RunId) 必须放行跨仓定位（不报 UNREGISTERED_WORKSPACE_REPO）
        ToolInvocationResult mcpAnalytics = await host.Dispatcher.InvokeToolAsync(
            "board_manage_workflows",
            JsonSerializer.SerializeToElement(new { action = "analytics", runId = runB.RunId, includeRounds = true }),
            new ToolInvocationContext(
                ToolInvocationChannel.Mcp,
                RequestContext: new McpRequestContext(ClientCwd: unregisteredCwd)),
            CancellationToken.None);
        Assert.True(mcpAnalytics.Ok, mcpAnalytics.ErrorMessage);
        using (JsonDocument mcpDoc = JsonDocument.Parse(JsonSerializer.Serialize(mcpAnalytics.Data, CamelJsonOptions)))
        {
            Assert.Equal(1, mcpDoc.RootElement.GetProperty("totalRuns").GetInt32());
            Assert.True(mcpDoc.RootElement.GetProperty("rounds").GetArrayLength() >= 1);
        }

        // 4) CLI: agentboard wf analytics --run <runId> --include-rounds（同样在未登记 cwd 下跨仓命中）
        CliRunResult cliAnalytics = await RunCliAsync(
            [
                "--no-auto-start", "--no-sync-env",
                "wf", "analytics",
                "--run", runB.RunId,
                "--include-rounds"
            ],
            host.BaseUrl,
            userHome,
            workingDirectory: unregisteredCwd);
        Assert.Equal(CliExitCodes.Success, cliAnalytics.ExitCode);
        using (JsonDocument cliDoc = JsonDocument.Parse(cliAnalytics.StdOut))
        {
            JsonElement data = cliDoc.RootElement.GetProperty("data");
            Assert.Equal(1, data.GetProperty("totalRuns").GetInt32());
            Assert.Equal(4_000, data.GetProperty("totalCachedTokens").GetInt64());
            Assert.True(data.GetProperty("rounds").GetArrayLength() >= 1);
        }

        // 5) Parallel 处理器同步：ShouldSuppressStepToken + EvaluateSessionLocalDiagnostics
        string parallelYaml = """
            schemaVersion: 1
            id: parallel-handler-sync
            name: Parallel Handler Sync
            kind: workflow
            entry: dual_review
            steps:
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: rev_a
                    workspace: read_only
                    prompt: Review A
                  - id: rev_b
                    workspace: read_only
                    prompt: Review B
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult parCompiled = host.Manager.SessionLocalWorkflowService
            .CreateLibraryStore(repoAPath)
            .ValidateYaml(parallelYaml, "parallel-handler-sync", WorkflowSourceLayer.Global);
        Assert.True(parCompiled.Succeeded, string.Join("; ", parCompiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));

        ToolInvocationResult validateParRes = await host.Dispatcher.InvokeToolAsync(
            "board_manage_workflows",
            JsonSerializer.SerializeToElement(new { action = "validate", yamlContent = parallelYaml }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repoA.Id),
            CancellationToken.None);
        Assert.True(validateParRes.Ok, validateParRes.ErrorMessage);
        using (JsonDocument valDoc = JsonDocument.Parse(JsonSerializer.Serialize(validateParRes.Data, CamelJsonOptions)))
        {
            Assert.True(valDoc.RootElement.GetProperty("sessionLocalCompatible").GetBoolean());
            JsonElement slDiagsEl = valDoc.RootElement.GetProperty("sessionLocalDiagnostics");
            Assert.Contains(
                slDiagsEl.EnumerateArray(),
                d => d.GetProperty("code").GetString() == "SESSION_LOCAL_PARALLEL_DEGRADED"
                    && d.GetProperty("isWarning").GetBoolean());
        }

        WorkflowStartResult parStart = new WorkflowRuntimeEngine().StartRun(parCompiled.Graph!, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            RepoId = repoA.Id,
            TaskId = 88
        });
        Assert.True(parStart.Succeeded);
        Assert.True(BoardMcpWorkflowHandler.ShouldSuppressStepToken(parStart.Run!, parCompiled.Graph!.FindStep("dual_review")));

        // 6) SimulateWorkflowInternal 传入 SkillResolver：动态 {{inputs.skill}} 引用 global:perf-audit 解析成功
        string dynSkillYaml = """
            schemaVersion: 1
            id: dyn-skill-sim
            name: Dynamic Skill Simulate
            kind: workflow
            entry: analyze
            inputs:
              extraSkill:
                type: string
                default: "global:perf-audit"
            steps:
              - id: analyze
                kind: agent
                skills:
                  - "{{inputs.extraSkill}}"
                prompt: Analyze perf
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        ToolInvocationResult simRes = await host.Dispatcher.InvokeToolAsync(
            "board_manage_workflows",
            JsonSerializer.SerializeToElement(new
            {
                action = "simulate",
                yamlContent = dynSkillYaml,
                carrier = "session_local",
                inputs = new Dictionary<string, string> { ["extraSkill"] = "global:perf-audit" }
            }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repoA.Id),
            CancellationToken.None);
        Assert.True(simRes.Ok, simRes.ErrorMessage);
        using (JsonDocument simDoc = JsonDocument.Parse(JsonSerializer.Serialize(simRes.Data, CamelJsonOptions)))
        {
            Assert.True(simDoc.RootElement.GetProperty("succeeded").GetBoolean());
            JsonElement routing = simDoc.RootElement.GetProperty("resolvedRouting");
            Assert.Contains(
                routing.EnumerateArray().SelectMany(r => r.GetProperty("skillsUsed").EnumerateArray().Select(s => s.GetString())),
                s => string.Equals(s, "global:perf-audit", StringComparison.OrdinalIgnoreCase));
        }
    }

    private async Task CreateRepositoryAsync(
        string repoPath,
        Enum_VcsKind vcsKind,
        params (string RelativePath, string Content)[] files)
    {
        Directory.CreateDirectory(repoPath);
        if (vcsKind == Enum_VcsKind.Git)
        {
            IProcessRunner runner = new ProcessRunner();
            await TestGitHelper.InitRepoAsync(runner, repoPath, defaultBranch: "main");
            foreach ((string rel, string content) in files)
            {
                string full = Path.Combine(repoPath, rel.Replace('/', Path.DirectorySeparatorChar));
                Directory.CreateDirectory(Path.GetDirectoryName(full)!);
                File.WriteAllText(full, content, TestGitHelper.Utf8NoBom);
            }

            await TestGitHelper.CommitAllAsync(runner, repoPath, "Initial commit");
            return;
        }

        foreach ((string rel, string content) in files)
        {
            string full = Path.Combine(repoPath, rel.Replace('/', Path.DirectorySeparatorChar));
            Directory.CreateDirectory(Path.GetDirectoryName(full)!);
            File.WriteAllText(full, content, TestGitHelper.Utf8NoBom);
        }
    }

    private static async Task<(HttpResponseMessage Response, JsonElement Body)> PostCliInvokeAsync(
        HttpClient client,
        object requestPayload,
        IDictionary<string, string>? headers = null)
    {
        using HttpRequestMessage req = new(HttpMethod.Post, ProtocolConsts.ROUTE_CLI_INVOKE);
        req.Content = new StringContent(JsonSerializer.Serialize(requestPayload), Encoding.UTF8, "application/json");
        if (headers is not null)
        {
            foreach ((string key, string val) in headers)
            {
                req.Headers.Add(key, val);
            }
        }

        HttpResponseMessage resp = await client.SendAsync(req);
        string raw = await resp.Content.ReadAsStringAsync();
        using JsonDocument doc = JsonDocument.Parse(raw);
        return (resp, doc.RootElement.Clone());
    }

    private static async Task<CliRunResult> RunCliAsync(
        IReadOnlyList<string> args,
        string serverUrl,
        string userHome,
        string? workingDirectory = null,
        IDictionary<string, string?>? extraEnv = null)
    {
        string cliBin = ResolveCliExecutablePath();
        bool viaDotnet = cliBin.EndsWith(".dll", StringComparison.OrdinalIgnoreCase);

        ProcessStartInfo psi = TestGitHelper.CreateUtf8ProcessStartInfo(
            fileName: viaDotnet ? "dotnet" : cliBin,
            workingDirectory: string.IsNullOrWhiteSpace(workingDirectory) ? AppContext.BaseDirectory : workingDirectory,
            redirectStandardInput: false);

        if (viaDotnet)
        {
            psi.ArgumentList.Add(cliBin);
        }

        foreach (string arg in args)
        {
            psi.ArgumentList.Add(arg);
        }

        psi.Environment[ProtocolConsts.ENV_SERVER_URL] = serverUrl;
        psi.Environment[ProtocolConsts.ENV_USER_HOME] = userHome;
        psi.Environment.Remove(ProtocolConsts.ENV_REPO_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_TASK_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_SESSION_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_ROLE);
        psi.Environment.Remove(ProtocolConsts.ENV_TOOL_PROFILE);
        psi.Environment.Remove(ProtocolConsts.ENV_ANTIGRAVITY_CONVERSATION_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_ANTIGRAVITY_ROOT_CONVERSATION_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_PASEO_AGENT_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_PASEO_AGENT_CWD);

        if (extraEnv is not null)
        {
            foreach ((string key, string? value) in extraEnv)
            {
                if (value is null)
                {
                    psi.Environment.Remove(key);
                }
                else
                {
                    psi.Environment[key] = value;
                }
            }
        }

        using Process proc = Process.Start(psi) ?? throw new InvalidOperationException("启动 AgentBoard.Cli 进程失败。");
        Task<string> stdoutTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> stderrTask = proc.StandardError.ReadToEndAsync();
        using CancellationTokenSource cts = new(TimeSpan.FromSeconds(30));
        await proc.WaitForExitAsync(cts.Token);
        string stdout = await stdoutTask;
        string stderr = await stderrTask;
        return new CliRunResult(proc.ExitCode, stdout, stderr);
    }

    private static string ResolveCliExecutablePath()
    {
        string baseDir = AppContext.BaseDirectory;
        string exeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string exePath = Path.Combine(baseDir, exeName);
        if (File.Exists(exePath))
        {
            return exePath;
        }

        string dllPath = Path.Combine(baseDir, "agentboard.dll");
        if (File.Exists(dllPath))
        {
            return dllPath;
        }

        string fallbackDll = Path.Combine(baseDir, "AgentBoard.Cli.dll");
        if (File.Exists(fallbackDll))
        {
            return fallbackDll;
        }

        throw new FileNotFoundException($"测试输出目录中未找到 AgentBoard.Cli 可执行文件或程序集：{baseDir}");
    }

    private static async Task<FullContractTestHost> StartTestHostAsync(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        ILoggerFactory loggerFactory = NullLoggerFactory.Instance;

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, loggerFactory);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(registry);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(manager.SessionLocalWorkflowService);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "antigravity-connection.json")));
        builder.Services.AddSingleton(sp => new UpdateService(
            userConfigStore,
            manager,
            sp.GetRequiredService<IHttpClientFactory>(),
            processRunner,
            notifier,
            NullLogger<UpdateService>.Instance));
        builder.Services.AddSingleton(sp => new MultiRepoMcpDispatcher(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            updateService: sp.GetRequiredService<UpdateService>(),
            defaultMcpMode: McpExposureMode.Full));

        WebApplication app = builder.Build();
        app.MapBoardApi();
        app.MapCheckpointApi();
        app.MapWorkflowApi();
        app.MapCliApi();
        app.MapMcpEndpoints();
        await app.StartAsync();

        string baseUrl = app.Urls.First();
        HttpClient client = new() { BaseAddress = new Uri(baseUrl) };
        MultiRepoMcpDispatcher dispatcher = app.Services.GetRequiredService<MultiRepoMcpDispatcher>();
        return new FullContractTestHost(app, client, manager, dispatcher, baseUrl);
    }

    private sealed record CliRunResult(int ExitCode, string StdOut, string StdErr);

    private sealed class FullContractTestHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        MultiRepoMcpDispatcher dispatcher,
        string baseUrl) : IAsyncDisposable
    {
        public BoardRepositoryManager Manager => manager;
        public HttpClient Client => client;
        public MultiRepoMcpDispatcher Dispatcher => dispatcher;
        public string BaseUrl => baseUrl;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
        }
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "Stub available";
        public string BuildSessionOpenHint(string sessionId) => $"stub:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"stub-{Guid.NewGuid():N}", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }
}
