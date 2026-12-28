using System.Collections.Concurrent;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

/// <summary>
/// Batch 2 (#98) 跨子单独立审计 R1 回归测试套件：
/// 覆盖 MultiRepoMcpDispatcher/BoardMcpWorkflowHandler wfd_* 注入与 advance、
/// InPlaceBackup PlanOnly→Running 读租约互斥、DelegatedWorkflowService 内存存活恢复保护与推进回滚、
/// Paseo 并发归档共享工作区防泄漏、Workflow 子单重启联动父单隐式依赖，以及 decision_brief_gate 确定性 JSON 与 storage 沙箱强校验。
/// </summary>
public sealed class L4Batch2AuditRegressionTests : IDisposable
{
    private readonly string _tempRoot;

    public L4Batch2AuditRegressionTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "AgentBoardTests", "L4Batch2Audit", Guid.NewGuid().ToString("N"));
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
            // 忽略 SQLite 句柄延迟释放导致的临时目录清理错误。
        }
    }

    private static async Task InitGitRepoAsync(IProcessRunner runner, string repoDir)
    {
        await TestGitHelper.InitRepoAsync(runner, repoDir);
        File.WriteAllText(Path.Combine(repoDir, "README.md"), "# L4 Batch2 Audit Repo\n", new UTF8Encoding(false));
        await TestGitHelper.CommitAllAsync(runner, repoDir, "init");
    }

    // [P0-1] & [P0-2] 行为: MultiRepoMcpDispatcher 注入 DelegatedWorkflowService 后，board_workflow_run 支持 wfd_* 的 status / current_prompt / advance / cancel 全链调用
    [Fact]
    public async Task MultiRepoMcpDispatcher_WorkflowRun_HandlesDelegatedStatusPromptAdvanceAndCancel()
    {
        string userHome = Path.Combine(_tempRoot, "mcp-home");
        string repoDir = Path.Combine(_tempRoot, "mcp-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoDir);
        ProcessRunner processRunner = new();
        await InitGitRepoAsync(processRunner, repoDir);

        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new SimpleStubAdapter(AdapterConsts.ADAPTER_PASEO)]);
        BoardLogStore globalLogStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);

        await using BoardRepositoryManager manager = new(
            userConfigStore,
            notifier,
            registry,
            processRunner,
            globalLogStore,
            NullLoggerFactory.Instance);
        SessionLocalWorkflowService sessionLocal = new(
            userConfigStore,
            notifier,
            NullLogger<SessionLocalWorkflowService>.Instance);
        manager.AttachSessionLocalWorkflowService(sessionLocal);

        DelegatedWorkflowWaitHub waitHub = new(notifier);
        DelegatedWorkflowService delegated = new(
            userConfigStore,
            waitHub,
            processRunner,
            manager,
            registry,
            notifier,
            NullLogger<DelegatedWorkflowService>.Instance);
        manager.AttachDelegatedWorkflowService(delegated);

        BoardRepositorySummary added = await manager.AddOrCreateRepositoryAsync(
            repoDir,
            name: "McpDelegatedRepo",
            activate: true,
            cancellationToken: CancellationToken.None);
        Assert.NotNull(added);

        // 覆盖 MultiRepoMcpDispatcher 默认经由 BoardRepositoryManager.DelegatedWorkflowService 构造路径
        MultiRepoMcpDispatcher dispatcher = new(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            sessionLocalWorkflowService: sessionLocal);

        DelegatedWorkflowOperationResult started = await delegated.StartDelegationAsync(
            new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "builtin:bricks/adversarial-design-critic",
                RepoId = added.Id,
                ForceCallerDriven = true
            },
            CancellationToken.None);
        Assert.True(started.Succeeded);
        Assert.NotNull(started.Run);
        string wfdId = started.Run!.RunId;
        string stepToken = started.Run.CurrentStepToken!;

        // 1) list delegations via MCP board_workflow_run(action=status, carrier=delegated)
        using JsonDocument listDoc = await CallMcpToolAsync(
            dispatcher,
            "board_workflow_run",
            new { action = "status", carrier = "delegated", limit = 20 });
        Assert.Contains(wfdId, listDoc.RootElement.GetRawText(), StringComparison.Ordinal);

        // 2) get prompt via MCP board_workflow_run(action=current_prompt, runId=wfd_*)
        using JsonDocument promptDoc = await CallMcpToolAsync(
            dispatcher,
            "board_workflow_run",
            new { action = "current_prompt", runId = wfdId });
        Assert.Contains("adversarial_critique", promptDoc.RootElement.GetRawText(), StringComparison.Ordinal);

        // 3) 写入合规报告后通过 MCP board_workflow_run(action=advance, runId=wfd_*) 推进至终态 Completed
        string artifactsDir = started.Run.StorageDirPath!;
        Directory.CreateDirectory(artifactsDir);
        File.WriteAllText(
            Path.Combine(artifactsDir, "critic-report-r1.md"),
            "Verdict: PASS\nblockingFindings: 0\n\nAll checks passed.\n",
            new UTF8Encoding(false));

        using JsonDocument advDoc = await CallMcpToolAsync(
            dispatcher,
            "board_workflow_run",
            new
            {
                action = "advance",
                runId = wfdId,
                stepToken,
                summary = "critic passed via mcp advance"
            });
        Assert.Contains("Completed", advDoc.RootElement.GetRawText(), StringComparison.Ordinal);
        Assert.Equal(WorkflowRunStatus.Completed, delegated.GetRun(wfdId)?.Status);
    }

    // [P1-A1] 行为: InPlaceBackup 模式下存在活跃只读委派租约时，MarkImplementationStarted 必须拒绝 PlanReady→Running 抢占主工作区
    [Fact]
    public void TaskBoardService_MarkImplementationStarted_RejectsWhenInPlaceReadLeaseActive()
    {
        string repoDir = Path.Combine(_tempRoot, "inplace-repo");
        Directory.CreateDirectory(repoDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "InPlaceRepo",
            RepositoryRoot = repoDir,
            DataDirectory = repoDir,
            MaxConcurrency = 2
        };
        SqliteTaskRepository repo = new(config.ResolveDatabasePath());
        repo.Initialize();
        BoardChangeNotifier notifier = new();
        BoardRuntimeController runtime = new(config, notifier, Path.Combine(repoDir, "runtime-state.json"));
        runtime.SetWorkspaceIsolationState(
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            usesInPlaceWorkspace: true,
            reason: "测试原地模式");
        InPlaceReadLeaseRegistry leaseRegistry = new(notifier);
        TaskBoardService boardService = new(
            repo,
            config,
            notifier,
            runtimeController: runtime,
            inPlaceReadLeaseRegistry: leaseRegistry);

        TaskItem task = boardService.CreateTask(new CreateTaskRequest
        {
            Title = "PlanOnly 原地任务",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        boardService.ClaimSpecificQueuedTask(task.Id);
        boardService.MarkPlanSubmitted(task.Id, "plan ready", planDocPath: null, proposedScopes: null);

        // 持有只读委派租约时，PlanOnly -> Running 必须被原地互斥锁拒止
        Assert.True(boardService.TryAcquireInPlaceReadLease("wfd_inplace_guard_01", out _));
        InvalidOperationException ex = Assert.Throws<InvalidOperationException>(() =>
            boardService.MarkImplementationStarted(task.Id, branchName: null, worktreePath: repoDir));
        Assert.Contains("只读委派租约", ex.Message, StringComparison.Ordinal);

        // 释放只读租约后方可正常进入 Running
        leaseRegistry.Release("wfd_inplace_guard_01");
        TaskItem running = boardService.MarkImplementationStarted(task.Id, branchName: null, worktreePath: repoDir);
        Assert.Equal(Enum_TaskStatus.Running, running.Status);
    }

    // [P1-A2] 行为: RecoverInterruptedRunsAsync 不得误杀本进程内存 _runtimeStates 中仍在运行的存活委派
    [Fact]
    public async Task DelegatedWorkflowService_RecoverInterruptedRuns_SkipsLiveInMemoryRuns()
    {
        string userHome = Path.Combine(_tempRoot, "recover-home");
        string repoDir = Path.Combine(_tempRoot, "recover-repo");
        Directory.CreateDirectory(userHome);
        Directory.CreateDirectory(repoDir);

        BoardChangeNotifier notifier = new();
        DelegatedWorkflowWaitHub waitHub = new(notifier);
        DelegatedWorkflowService delegated = new(
            userHome,
            waitHub,
            new ProcessRunner(),
            repoContextResolver: null,
            adapterRegistry: null,
            notifier: notifier,
            logger: NullLogger<DelegatedWorkflowService>.Instance);

        DelegatedWorkflowOperationResult started = await delegated.StartDelegationAsync(
            new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "builtin:bricks/adversarial-design-critic",
                RepoRoot = repoDir,
                ForceCallerDriven = true
            },
            CancellationToken.None);
        Assert.True(started.Succeeded);
        string runId = started.Run!.RunId;

        // 本进程内存存活的 caller_driven_degraded 运行在重复触发 RecoverInterruptedRunsAsync 时不得被强杀
        DelegatedStartupRecoveryReport report = await delegated.RecoverInterruptedRunsAsync(null, CancellationToken.None);
        Assert.Equal(0, report.RecoveredOrTerminatedRuns);
        Assert.Equal(WorkflowRunStatus.Running, delegated.GetRun(runId)?.Status);

        // 清理活跃运行释放并发槽
        await delegated.CancelRunAsync(runId, "cleanup", CancellationToken.None);
    }

    // [P1-A3] 行为: 多步受管委派推进到第 2 步时若无可用适配器且关闭降级，必须失败回滚并释放并发槽，不得泄漏卡死
    [Fact]
    public async Task DelegatedWorkflowService_AdvanceStep_RollsBackAndReleasesResourcesWhenNextManagedStepHasNoAdapter()
    {
        string userHome = Path.Combine(_tempRoot, "rollback-home");
        string repoDir = Path.Combine(_tempRoot, "rollback-repo");
        string globalWfDir = Path.Combine(userHome, "workflows", "bricks");
        Directory.CreateDirectory(globalWfDir);
        Directory.CreateDirectory(repoDir);

        string twoStepYaml = """
            schemaVersion: 1
            id: bricks/two-step-ro-test
            name: 两步只读委派测试
            kind: subflow
            entry: step_one
            maxTotalSteps: 6
            brick:
              enabled: true
              compatibleCarriers:
                - delegated
              workspaceRequirement: read_only
            exits:
              - done
            steps:
              - id: step_one
                title: 步骤一
                kind: agent
                workspace: read_only
                prompt: step 1
                next: step_two
              - id: step_two
                title: 步骤二
                kind: agent
                workspace: read_only
                prompt: step 2
                next: done
            """;
        File.WriteAllText(Path.Combine(globalWfDir, "two-step-ro-test.yaml"), twoStepYaml, new UTF8Encoding(false));

        ToggleableStubAdapter toggleAdapter = new(AdapterConsts.ADAPTER_PASEO, initiallyAvailable: true);
        HarnessAdapterRegistry registry = new([toggleAdapter]);
        BoardChangeNotifier notifier = new();
        DelegatedWorkflowWaitHub waitHub = new(notifier);
        DelegatedWorkflowService delegated = new(
            userHome,
            waitHub,
            new ProcessRunner(),
            repoContextResolver: null,
            adapterRegistry: registry,
            notifier: notifier,
            logger: NullLogger<DelegatedWorkflowService>.Instance);

        DelegatedWorkflowOperationResult started = await delegated.StartDelegationAsync(
            new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:bricks/two-step-ro-test",
                RepoRoot = repoDir,
                AdapterName = AdapterConsts.ADAPTER_PASEO,
                CallerDrivenFallback = false
            },
            CancellationToken.None);
        Assert.True(started.Succeeded);
        string runId = started.Run!.RunId;
        string stepToken = started.Run.CurrentStepToken!;

        // 模拟推进到步骤二时所有受管适配器突然离线
        toggleAdapter.SetAvailable(false);

        GovernanceGateException ex = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            delegated.AdvanceStepAsync(
                runId,
                new DelegatedWorkflowAdvanceRequest
                {
                    StepToken = stepToken,
                    Summary = "step one finished"
                },
                CancellationToken.None));
        Assert.Equal("DELEGATED_ADAPTER_UNAVAILABLE", ex.Code);

        // 必须已确定性收口为 Failed，且不再占用活跃委派并发槽
        WorkflowRunRecord? after = delegated.GetRun(runId);
        Assert.NotNull(after);
        Assert.Equal(WorkflowRunStatus.Failed, after!.Status);
        Assert.Empty(delegated.ListRuns(activeOnly: true));
    }

    // [P1-A5] 行为: PaseoHarnessAdapter 并发归档同一 [WFD-ROOT:*] 工作区下的两个兄弟会话时，工作区必须被清理且零泄漏
    [Fact]
    public async Task PaseoHarnessAdapter_ConcurrentArchiveSiblingSessions_ArchivesSharedWorkspaceWithoutLeak()
    {
        ConcurrentPaseoRunner runner = new();
        PaseoHarnessAdapter adapter = new(runner, _tempRoot);

        // 并发归档共享同一 [WFD-ROOT:wfd_conc_root] 工作区的 agt_1 与 agt_2
        Task<bool> t1 = adapter.ArchiveSessionAsync("agt_1", archived: true, CancellationToken.None);
        Task<bool> t2 = adapter.ArchiveSessionAsync("agt_2", archived: true, CancellationToken.None);
        bool[] results = await Task.WhenAll(t1, t2);

        Assert.All(results, Assert.True);
        Assert.Contains("agt_1", runner.ArchivedAgents);
        Assert.Contains("agt_2", runner.ArchivedAgents);
        Assert.Single(runner.ArchivedWorkspaces);
        Assert.Equal("wks_conc_1", runner.ArchivedWorkspaces.Single());
    }

    // [P1-A6] 行为: WorkflowCoordinator 重启 Cancelled 的 Workflow 子单时，自动将已解锁的 Queued 父单回退为 Blocked
    [Fact]
    public async Task WorkflowCoordinator_RestartWorkflowSubtask_ReconcilesParentImplicitDependency()
    {
        string repoDir = Path.Combine(_tempRoot, "wf-parent-child-repo");
        Directory.CreateDirectory(repoDir);
        ProcessRunner processRunner = new();
        await InitGitRepoAsync(processRunner, repoDir);

        string userHome = Path.Combine(_tempRoot, "wf-parent-child-home");
        Directory.CreateDirectory(userHome);

        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new SimpleStubAdapter(AdapterConsts.ADAPTER_PASEO)]);
        BoardLogStore globalLogStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);

        await using BoardRepositoryManager manager = new(
            userConfigStore,
            notifier,
            registry,
            processRunner,
            globalLogStore,
            NullLoggerFactory.Instance);
        BoardRepositorySummary entry = await manager.AddOrCreateRepositoryAsync(
            repoDir,
            name: "WfImplicitDepRepo",
            activate: true,
            cancellationToken: CancellationToken.None);
        Assert.NotNull(entry);
        BoardRepositoryContext ctx = manager.ResolveRequiredContext(entry.Id);

        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = false
        });
        TaskItem child = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Workflow 子单",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:standard",
            PublishImmediately = true
        });
        TaskItem publishedParent = ctx.BoardService.PublishTask(parent.Id);
        Assert.Equal(Enum_TaskStatus.Blocked, publishedParent.Status);

        // 撤销 Workflow 子单后父单自动解锁为 Queued
        ctx.BoardService.CancelTask(child.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "暂时撤销");
        Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(parent.Id)!.Task.Status);

        // 1) 通过 WorkflowCoordinator 默认 ResumeFailedStep（未启动过 Run 的 run is null 早返回路径）重试 -> 父单必须同步回退为 Blocked
        TaskItem resumedUnstarted = await ctx.WorkflowCoordinator.RetryWorkflowTaskAsync(
            child.Id,
            Enum_WorkflowRetryMode.ResumeFailedStep,
            CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, resumedUnstarted.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, ctx.BoardService.GetTaskDetail(parent.Id)!.Task.Status);

        // 2) 再次撤销后按 RestartWorkflow 重启 Workflow 子单 -> 父单同样必须同步回退为 Blocked
        ctx.BoardService.CancelTask(child.Id, Enum_CancelCascadePolicy.KeepDependentsBlocked, "再次撤销");
        Assert.Equal(Enum_TaskStatus.Queued, ctx.BoardService.GetTaskDetail(parent.Id)!.Task.Status);

        TaskItem restarted = await ctx.WorkflowCoordinator.RetryWorkflowTaskAsync(
            child.Id,
            Enum_WorkflowRetryMode.RestartWorkflow,
            CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Queued, restarted.Status);
        Assert.Equal(Enum_TaskStatus.Blocked, ctx.BoardService.GetTaskDetail(parent.Id)!.Task.Status);
    }

    // [P1-B1] 行为: builtin:bricks/explore-and-adversarial-design 门禁强验 storage 作用域与确定性 JSON 结构，拒绝损坏 JSON/null/非数组与工作区遗留同名文件
    [Fact]
    public void ExploreAndAdversarialDesignBrick_DecisionBriefGate_RejectsBrokenJsonNullValuesAndWorkspaceShadow()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "wf-global"), null);
        WorkflowSourceDocument? doc = library.ResolveWorkflow("builtin:bricks/explore-and-adversarial-design");
        Assert.NotNull(doc);
        WorkflowCompiler compiler = new(library);
        WorkflowCompileResult compiled = compiler.Compile(doc!);
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));

        CompiledWorkflowStep gateStep = compiled.Graph!.Steps.Single(s => s.Id == "decision_brief_gate");

        string storageDir = Path.Combine(_tempRoot, "brief-storage");
        string workspaceDir = Path.Combine(_tempRoot, "brief-workspace");
        Directory.CreateDirectory(storageDir);
        Directory.CreateDirectory(workspaceDir);

        WorkflowTemplateContext tplCtx = new();
        WorkflowCheckEvaluationContext evalCtx = new()
        {
            TemplateContext = tplCtx,
            StorageDirPath = storageDir,
            WorkspaceDirPath = workspaceDir
        };

        string validJson = """
            {
              "consensusSummary": "已收敛 L4 架构共识",
              "openDecisions": [],
              "testStrategy": "单测 + 并发回归",
              "proposedBatchFile": "batch-draft.json"
            }
            """;

        // 1) 仅在 workspace 放合法文件、storage 不存在 -> 必须拒绝（pathScope: storage 防止仓库遗留同名文件误过）
        File.WriteAllText(Path.Combine(workspaceDir, "decision-brief.json"), validJson, new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(workspaceDir, "decision-brief.md"), "# Valid brief\n", new UTF8Encoding(false));

        WorkflowCheckResult wsOnlyRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            gateStep.Checks,
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(wsOnlyRes.Passed);

        // 2) storage 存在合法 md，但 decision-brief.json 语法损坏（即使包含正则字面量）-> 必须拒绝
        File.WriteAllText(Path.Combine(storageDir, "decision-brief.md"), "# Valid brief\n", new UTF8Encoding(false));
        File.WriteAllText(
            Path.Combine(storageDir, "decision-brief.json"),
            "{ \"consensusSummary\": \"a\", \"openDecisions\": [], \"testStrategy\": \"t\", \"proposedBatchFile\": \"b\", ",
            new UTF8Encoding(false));
        WorkflowCheckResult brokenJsonRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            gateStep.Checks,
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(brokenJsonRes.Passed);
        Assert.Contains(brokenJsonRes.ItemResults!, i => i.FailureCode == "ARTIFACT_INVALID_JSON");

        // 3) storage 中 consensusSummary 为空串或 null -> 必须拒绝
        File.WriteAllText(
            Path.Combine(storageDir, "decision-brief.json"),
            """{"consensusSummary":"   ","openDecisions":[],"testStrategy":"t","proposedBatchFile":"b"}""",
            new UTF8Encoding(false));
        WorkflowCheckResult emptyValRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            gateStep.Checks,
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(emptyValRes.Passed);
        Assert.Contains(emptyValRes.ItemResults!, i => i.FailureCode == "ARTIFACT_JSON_KEY_MISSING_OR_EMPTY");

        // 4) openDecisions 非数组 -> 必须拒绝
        File.WriteAllText(
            Path.Combine(storageDir, "decision-brief.json"),
            """{"consensusSummary":"ok","openDecisions":"not-array","testStrategy":"t","proposedBatchFile":"b"}""",
            new UTF8Encoding(false));
        WorkflowCheckResult nonArrayRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            gateStep.Checks,
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(nonArrayRes.Passed);
        Assert.Contains(nonArrayRes.ItemResults!, i => i.FailureCode == "ARTIFACT_JSON_KEY_INVALID_TYPE");

        // 5) storage 中写入合法 JSON 且 md <= 4KB -> 必须通过
        File.WriteAllText(Path.Combine(storageDir, "decision-brief.json"), validJson, new UTF8Encoding(false));
        WorkflowCheckResult validRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            gateStep.Checks,
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.True(validRes.Passed, string.Join("; ", validRes.ItemResults!.Where(i => !i.Passed).Select(i => i.Summary)));
    }

    private static async Task<JsonDocument> CallMcpToolAsync(
        MultiRepoMcpDispatcher dispatcher,
        string toolName,
        object arguments)
    {
        string requestJson = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = toolName,
                arguments
            }
        });

        string? responseJson = await dispatcher.HandleJsonRpcAsync(requestJson, CancellationToken.None);
        Assert.NotNull(responseJson);
        JsonDocument doc = JsonDocument.Parse(responseJson!);
        Assert.False(doc.RootElement.TryGetProperty("error", out _), responseJson);
        if (doc.RootElement.TryGetProperty("result", out JsonElement resultEl)
            && resultEl.TryGetProperty("isError", out JsonElement isErrEl)
            && isErrEl.ValueKind == JsonValueKind.True)
        {
            Assert.Fail($"MCP tool {toolName} returned isError=true: {responseJson}");
        }

        return doc;
    }

    private sealed class SimpleStubAdapter(string name) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "Stub available";
        public string BuildSessionOpenHint(string sessionId) => $"stub:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"stub-{Guid.NewGuid():N}", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class ToggleableStubAdapter(string name, bool initiallyAvailable) : IHarnessAdapter
    {
        private volatile bool _available = initiallyAvailable;
        public void SetAvailable(bool available) => _available = available;
        public string Name => name;
        public bool IsAvailable => _available;
        public string StatusSummary => _available ? "Available" : "Offline";
        public string BuildSessionOpenHint(string sessionId) => $"toggle:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"toggle-{Guid.NewGuid():N}", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class ConcurrentPaseoRunner : IPaseoCliRunner
    {
        private readonly ConcurrentDictionary<string, bool> _agentArchived = new(StringComparer.OrdinalIgnoreCase)
        {
            ["agt_1"] = false,
            ["agt_2"] = false
        };
        private volatile bool _workspaceArchived;
        public ConcurrentBag<string> ArchivedAgents { get; } = [];
        public ConcurrentBag<string> ArchivedWorkspaces { get; } = [];

        public bool IsCliInstalled => true;
        public string? ResolvedCliPath => "paseo";
        public bool SupportsDirectMultiLineArgs => true;

        public async Task<PaseoCliResult> RunAsync(
            IReadOnlyList<string> arguments,
            string? workingDirectory,
            CancellationToken cancellationToken)
        {
            if (arguments.Count >= 2 && arguments[0] == "archive")
            {
                string sid = arguments[1];
                await Task.Delay(25, cancellationToken).ConfigureAwait(false);
                _agentArchived[sid] = true;
                ArchivedAgents.Add(sid);
                return new PaseoCliResult(0, "{\"ok\":true}", string.Empty);
            }

            if (arguments.Count >= 1 && arguments[0] == "ls")
            {
                string json = JsonSerializer.Serialize(new
                {
                    agents = new[]
                    {
                        new { id = "agt_1", workspaceId = "wks_conc_1", archived = _agentArchived["agt_1"] },
                        new { id = "agt_2", workspaceId = "wks_conc_1", archived = _agentArchived["agt_2"] }
                    }
                });
                return new PaseoCliResult(0, json, string.Empty);
            }

            if (arguments.Count >= 2 && arguments[0] == "workspace" && arguments[1] == "ls")
            {
                object[] workspaces = _workspaceArchived
                    ? []
                    : [new { id = "wks_conc_1", title = "Delegation [WFD-ROOT:wfd_conc_root]" }];
                return new PaseoCliResult(0, JsonSerializer.Serialize(new { workspaces }), string.Empty);
            }

            if (arguments.Count >= 3 && arguments[0] == "workspace" && arguments[1] == "archive")
            {
                string wsId = arguments[2];
                _workspaceArchived = true;
                ArchivedWorkspaces.Add(wsId);
                return new PaseoCliResult(0, "{\"ok\":true}", string.Empty);
            }

            return new PaseoCliResult(0, "{}", string.Empty);
        }
    }
}
