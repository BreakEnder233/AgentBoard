using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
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

public sealed class WorkflowTraceAndPreviewTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public WorkflowTraceAndPreviewTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "agentboard-wf-3a-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: 新增的两套高频内置模板 builtin:quick-bugfix 与 builtin:parent-wrapup-audit 应通过编译、图论校验与治理策略兼容性检查
    [Fact]
    public void NewBuiltinTemplates_CompileValidateAndSatisfyGovernanceCompatibility()
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "global-wf"));

        // 1. builtin:quick-bugfix
        WorkflowCompileResult bugfixResult = store.LoadAndCompile("builtin:quick-bugfix");
        Assert.True(bugfixResult.Succeeded, string.Join(" | ", bugfixResult.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
        CompiledWorkflowGraph bugfix = bugfixResult.Graph!;
        Assert.Equal(WorkflowKind.Workflow, bugfix.Kind);
        Assert.Equal("reproduce", bugfix.EntryStepId);
        Assert.False(bugfix.HasCommandVerify);

        CompiledWorkflowStep verifyTests = bugfix.GetStepRequired("verify_tests/run_tests");
        Assert.Equal(WorkflowStepKind.Verify, verifyTests.Kind);
        Assert.Equal(WorkflowVerifyMode.TestQueue, verifyTests.VerifyMode);
        Assert.Equal("self_review", verifyTests.OnPass);

        CompiledWorkflowStep selfReview = bugfix.GetStepRequired("self_review");
        Assert.Equal(WorkflowEvidenceKind.Review, selfReview.EvidenceKind);
        Assert.Equal(WorkflowGovernanceBridge.RecordReview, selfReview.GovernanceBridge);
        Assert.Equal("deliver", selfReview.Next);

        CompiledWorkflowStep bugfixDeliver = bugfix.GetStepRequired("deliver");
        Assert.Equal(WorkflowDeliverMode.Auto, bugfixDeliver.DeliverMode);
        Assert.Equal("fix_merge_conflict", bugfixDeliver.OnMergeFail);

        // 2. builtin:parent-wrapup-audit
        WorkflowCompileResult wrapupResult = store.LoadAndCompile("builtin:parent-wrapup-audit");
        Assert.True(wrapupResult.Succeeded, string.Join(" | ", wrapupResult.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
        CompiledWorkflowGraph wrapup = wrapupResult.Graph!;
        Assert.Equal(WorkflowKind.Workflow, wrapup.Kind);
        Assert.Equal("summarize_subtasks", wrapup.EntryStepId);
        Assert.False(wrapup.HasCommandVerify);

        CompiledWorkflowStep auditGate = wrapup.GetStepRequired("independent_audit/verdict_gate");
        Assert.Equal("record_audit_consensus", auditGate.OnPass);
        Assert.Equal("independent_audit/fix", auditGate.OnFail);

        CompiledWorkflowStep recordConsensus = wrapup.GetStepRequired("record_audit_consensus");
        Assert.Equal(WorkflowGovernanceBridge.RecordParentAudit, recordConsensus.GovernanceBridge);
        Assert.Equal("write_walkthrough", recordConsensus.Next);

        CompiledWorkflowStep wrapupDeliver = wrapup.GetStepRequired("deliver");
        Assert.Equal(WorkflowDeliverMode.Complete, wrapupDeliver.DeliverMode);

        // builtin:parent-wrapup-audit 应兼容 session_local 模式
        IReadOnlyList<WorkflowDiagnostic> sessionLocalDiag = WorkflowGuardEvaluator.ValidateCarrierCompatibility(wrapup, WorkflowCarrierKind.SessionLocal);
        Assert.DoesNotContain(sessionLocalDiag, d => !d.IsWarning);

        // builtin:quick-bugfix 应满足默认开启 ReviewPolicy=Agent & RequireTestBeforeSubmit=true 的仓库治理预检
        string repoRoot = Path.Combine(_tempRoot, "repo-gov");
        Directory.CreateDirectory(repoRoot);
        BoardProjectConfig config = new()
        {
            RepositoryRoot = repoRoot,
            RepositoryName = "GovTest"
        };
        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        taskRepo.Initialize();
        TaskStorageService storage = new(taskRepo, config, new BoardChangeNotifier());
        TaskGovernanceService govService = new(taskRepo, new SqliteTaskGovernanceRepository(taskRepo), config, storage, new BoardChangeNotifier());
        TaskBoardService boardService = new(taskRepo, config, new BoardChangeNotifier(), storageService: storage, governanceService: govService);
        TaskItem sampleTask = boardService.CreateTask(new CreateTaskRequest
        {
            Title = "测试 quick-bugfix 治理兼容性",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:quick-bugfix"
        });
        TaskDetailSnapshot detail = boardService.GetTaskDetail(sampleTask.Id)!;
        TaskDeliveryGateService gateService = new(boardService, new StubCleanVcsProvider(), govService, storageService: storage);
        IReadOnlyList<WorkflowDiagnostic> govDiag = gateService.ValidateWorkflowGovernanceCompatibility(detail, bugfix);
        Assert.DoesNotContain(govDiag, d => !d.IsWarning);
    }

    // 行为: preview_graph 应返回完整的展平节点、边、子流程域、循环边界元数据以及含 subgraph 与流向标记的可渲染 Mermaid flowchart TD
    [Fact]
    public async Task PreviewGraph_AndMermaid_IncludesSubflowDomainsLoopBoundariesAndMetadata()
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "global-preview"));
        CompiledWorkflowGraph graph = store.LoadAndCompile("builtin:plan-review-implement").Graph!;
        WorkflowGraphPreview preview = graph.BuildPreview();

        Assert.Equal(graph.Steps.Count, preview.NodeCount);
        Assert.Equal(preview.Nodes.Count, preview.NodeCount);
        Assert.Equal(preview.Edges.Count, preview.EdgeCount);
        Assert.NotNull(preview.SubflowDomains);
        Assert.Equal(2, preview.SubflowDomainCount);
        Assert.Equal(2, preview.SubflowDomains!.Count);
        Assert.Contains(preview.SubflowDomains, d => d.DomainId == "plan_review" && d.ExitMappings.ContainsKey("consensus"));
        Assert.Contains(preview.SubflowDomains, d => d.DomainId == "verify_and_review" && d.ExitMappings.ContainsKey("passed"));

        Assert.NotNull(preview.TerminalTargets);
        Assert.Contains("deliver", preview.TerminalTargets!);
        Assert.Contains(WorkflowTargets.Escalate, preview.TerminalTargets!);

        WorkflowGraphPreviewNode entryNode = preview.Nodes.Single(n => n.Id == "explore");
        Assert.True(entryNode.IsEntry);
        Assert.False(entryNode.IsTerminal);
        Assert.Equal(0, entryNode.InDegree);
        Assert.Equal(1, entryNode.OutDegree);

        WorkflowGraphPreviewNode deliverNode = preview.Nodes.Single(n => n.Id == "deliver");
        Assert.True(deliverNode.IsTerminal);

        WorkflowGraphLoopBoundary planGateLoop = preview.LoopBoundaries.Single(l => l.StepId == "plan_review/verdict_gate");
        Assert.Equal("plan_review::plan_review/verdict_gate", planGateLoop.LoopKey);
        Assert.NotNull(planGateLoop.BoundedEdgeTargets);
        Assert.Contains("plan_review/fix", planGateLoop.BoundedEdgeTargets!);
        Assert.NotNull(planGateLoop.CycleStepIds);
        Assert.Contains("plan_review/review", planGateLoop.CycleStepIds!);
        Assert.Contains("plan_review/fix", planGateLoop.CycleStepIds!);
        Assert.Contains("plan_review/verdict_gate", planGateLoop.CycleStepIds!);

        Assert.StartsWith("flowchart TD", preview.Mermaid, StringComparison.Ordinal);
        Assert.Contains("start_entry((\"开始\"))", preview.Mermaid, StringComparison.Ordinal);
        Assert.Contains("subgraph sg_0[\"subflow: plan_review (builtin:independent-review-loop)\"]", preview.Mermaid, StringComparison.Ordinal);
        Assert.Contains("subgraph sg_1[\"subflow: verify_and_review (builtin:code-verify-review-loop)\"]", preview.Mermaid, StringComparison.Ordinal);
        Assert.Contains("-.->", preview.Mermaid, StringComparison.Ordinal);
        Assert.Contains("==>", preview.Mermaid, StringComparison.Ordinal);
        Assert.Contains("classDef wfDeliver", preview.Mermaid, StringComparison.Ordinal);

        // 通过 MCP preview_graph 与 HTTP /api/workflows/preview-graph 验证一致输出
        string userHome = Path.Combine(_tempRoot, "home-preview-api");
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp, SessionLocalWorkflowService wfService) =
            CreateManagerAndDispatcher(userHome);
        manager.InitializeFromStartup(explicitRepoPath: null);

        JsonElement mcpPreview = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
        {
            action = "preview_graph",
            workflowId = "builtin:parent-wrapup-audit"
        });
        Assert.True(mcpPreview.GetProperty("valid").GetBoolean());
        Assert.StartsWith("flowchart TD", mcpPreview.GetProperty("mermaid").GetString()!, StringComparison.Ordinal);
        JsonElement mcpGraph = mcpPreview.GetProperty("graph");
        Assert.Equal(1, mcpGraph.GetProperty("subflowDomainCount").GetInt32());
        Assert.True(mcpGraph.GetProperty("loopBoundaryCount").GetInt32() >= 1);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(wfService);

        await using WebApplication app = builder.Build();
        app.MapWorkflowApi();
        await app.StartAsync();

        try
        {
            using HttpClient http = new() { BaseAddress = new Uri(app.Urls.First()) };
            using StringContent body = new(
                JsonSerializer.Serialize(new { workflowId = "builtin:quick-bugfix" }, WebJsonOptions),
                Encoding.UTF8,
                "application/json");
            HttpResponseMessage resp = await http.PostAsync("/api/workflows/preview-graph", body);
            Assert.Equal(HttpStatusCode.OK, resp.StatusCode);

            using JsonDocument doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
            Assert.True(doc.RootElement.GetProperty("valid").GetBoolean());
            string httpMermaid = doc.RootElement.GetProperty("mermaid").GetString()!;
            Assert.StartsWith("flowchart TD", httpMermaid, StringComparison.Ordinal);
            Assert.Contains("subflow: verify_tests (builtin:test-verify-loop)", httpMermaid, StringComparison.Ordinal);
        }
        finally
        {
            await app.StopAsync();
        }
    }

    // 行为: export_trace 应完整提炼工单阶段、TaskEvents、TaskRoundRecords、TaskParentAuditRounds、WorkflowStepExecutions、TestRunSpans 与产物，并支持 MCP/HTTP 与字节预算严格裁剪
    [Fact]
    public async Task ExportTrace_ExtractsTaskAndWorkflowTraces_EnforcesBudget_AndWorksOverMcpAndHttp()
    {
        string userHome = Path.Combine(_tempRoot, "home-trace");
        (BoardRepositoryManager manager, MultiRepoMcpDispatcher mcp, SessionLocalWorkflowService wfService) =
            CreateManagerAndDispatcher(userHome);
        manager.InitializeFromStartup(explicitRepoPath: null);

        string repoPath = Path.Combine(_tempRoot, "repo-trace");
        BoardRepositorySummary repo = await manager.AddOrCreateRepositoryAsync(
            path: repoPath,
            name: "TraceRepo",
            baseBranch: "main",
            createDirectory: true,
            initializeGit: true,
            createInitialCommit: true,
            activate: true);

        BoardRepositoryContext ctx = manager.ResolveRequiredContext(repo.Id);
        try
        {
            // 创建父单与子单并写入过程账本数据
            TaskItem parentTask = ctx.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "父单：沉淀工作流轨迹测试",
                Description = "验证全链路轨迹导出",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                PublishImmediately = true
            });
            TaskItem childTask = ctx.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "子单：模块实现",
                ParentTaskId = parentTask.Id,
                ExecutionMode = Enum_ExecutionMode.AutoImplement
            });

            // 推进父单至 Planning 再提交方案、审查、轮次、父单审计、测试 Span 与产物
            parentTask.Status = Enum_TaskStatus.Planning;
            ctx.TaskRepository.UpdateTask(parentTask);
            ctx.BoardService.MarkPlanSubmitted(parentTask.Id, "初始方案", planDocPath: "plan.md", planContent: "# 方案\n细节内容");
            ctx.StorageService.WriteTextDocument(parentTask.Id, "walkthrough.md", "# 总结\n已完成", "Walkthrough");
            ctx.GovernanceService.RecordReview(
                parentTask.Id,
                Enum_ReviewVerdict.Passed,
                baseRef: "main",
                candidateFingerprint: "fp-parent-1",
                candidateFiles: null,
                reportPath: null,
                reportContent: "Verdict: PASS",
                findings: null,
                reviewer: "test-reviewer",
                reviewerRole: "agent");

            DateTimeOffset t0 = DateTimeOffset.UtcNow.AddMinutes(-10);
            ctx.TimelineRepository.RecordTestRunEnqueued("tr_1", parentTask.Id, Enum_TestRunKind.Preset, "affected", t0);
            ctx.TimelineRepository.RecordTestRunStarted("tr_1", parentTask.Id, Enum_TestRunKind.Preset, "affected", t0.AddSeconds(2));
            ctx.TimelineRepository.RecordTestRunCompleted("tr_1", Enum_TestRunStatus.Succeeded, t0.AddSeconds(15));

            ctx.GovernanceService.RecordParentAuditRound(
                parentTask,
                [childTask],
                Enum_ReviewVerdict.Passed,
                auditorId: "auditor-1",
                summary: "独立审计通过",
                reportPath: "reviews/audit-r1.md",
                reportContent: "Verdict: PASS\n无技术债");

            // 附加一条 task_bound WorkflowRunRecord + WorkflowStepExecutionRecord
            CompiledWorkflowGraph wrapupGraph = wfService.CreateLibraryStore(repoPath).LoadAndCompile("builtin:parent-wrapup-audit").Graph!;
            WorkflowRuntimeEngine engine = new();
            WorkflowStartResult wftStart = engine.StartRun(wrapupGraph, new WorkflowStartOptions
            {
                CarrierKind = WorkflowCarrierKind.TaskBound,
                TaskId = parentTask.Id,
                RepoId = repo.Id,
                StorageDirPath = ctx.StorageService.GetTaskStorageDir(parentTask.Id),
                NowUtc = t0
            });
            Assert.True(wftStart.Succeeded);
            WorkflowRunRecord wftRun = wftStart.Run!;
            WorkflowStepExecutionRecord wftExec = wftStart.InitialExecution!;
            ctx.WorkflowRunRepository.ExecuteInTransaction(() =>
            {
                ctx.WorkflowRunRepository.InsertRun(wftRun);
                ctx.WorkflowRunRepository.InsertStepExecution(wftExec);
                return true;
            });

            // 写入大量事件测试预算裁剪
            for (int i = 0; i < 40; i++)
            {
                ctx.TaskRepository.AppendEvent(parentTask.Id, Enum_EventKind.StatusChanged, $"轨迹事件 #{i}：用于验证字节预算裁剪与保留最近事件行为");
            }

            // 1. 通过 MCP export_trace(taskId) 查询完整轨迹
            JsonElement mcpTaskTrace = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "export_trace",
                taskId = parentTask.Id,
                budgetBytes = 32768
            });
            Assert.Equal("task_bound_run", mcpTaskTrace.GetProperty("sourceKind").GetString());
            Assert.Equal(parentTask.Id, mcpTaskTrace.GetProperty("taskId").GetInt64());
            Assert.Equal(wftRun.RunId, mcpTaskTrace.GetProperty("runId").GetString());
            Assert.True(mcpTaskTrace.GetProperty("keyStages").GetArrayLength() >= 2);
            Assert.True(mcpTaskTrace.GetProperty("taskEvents").GetArrayLength() >= 10);
            Assert.True(mcpTaskTrace.GetProperty("taskRoundRecords").GetArrayLength() >= 1);
            Assert.Equal(1, mcpTaskTrace.GetProperty("taskParentAuditRounds").GetArrayLength());
            Assert.Equal(1, mcpTaskTrace.GetProperty("workflowStepExecutions").GetArrayLength());
            Assert.Equal(1, mcpTaskTrace.GetProperty("testRunSpans").GetArrayLength());
            Assert.Contains(
                mcpTaskTrace.GetProperty("artifacts").EnumerateArray().Select(a => a.GetProperty("path").GetString()),
                p => string.Equals(p, "plan.md", StringComparison.OrdinalIgnoreCase));
            Assert.Contains(
                mcpTaskTrace.GetProperty("artifacts").EnumerateArray().Select(a => a.GetProperty("path").GetString()),
                p => string.Equals(p, "reviews/audit-r1.md", StringComparison.OrdinalIgnoreCase));

            // 2. 通过 MCP export_trace(runId="wft_...") 跨仓反查（不传 repoId）
            JsonElement mcpWftTrace = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "export_trace",
                runId = wftRun.RunId,
                budgetBytes = 2048
            });
            Assert.Equal(wftRun.RunId, mcpWftTrace.GetProperty("runId").GetString());
            Assert.Equal(parentTask.Id, mcpWftTrace.GetProperty("taskId").GetInt64());
            int actualBytes2048 = mcpWftTrace.GetProperty("actualBytes").GetInt32();
            Assert.True(actualBytes2048 <= 2048, $"期望 <= 2048B，实际 {actualBytes2048}B");
            Assert.True(mcpWftTrace.GetProperty("truncated").GetBoolean());

            // 验证实际 JSON 字节严格 <= 2048
            WorkflowTraceResult directTightTrace = WorkflowTraceExporter.Export(new WorkflowTraceExportInput
            {
                RepoId = repo.Id,
                TaskDetail = ctx.BoardService.GetTaskDetail(parentTask.Id),
                Governance = ctx.GovernanceService.GetGovernanceDetail(parentTask.Id),
                TestRunSpans = ctx.TimelineRepository.GetAllTestRunSpans().Where(s => s.TaskId == parentTask.Id).ToList(),
                WorkflowRun = wftRun,
                StepExecutions = ctx.WorkflowRunRepository.GetStepExecutions(wftRun.RunId),
                BudgetBytes = 1024
            });
            int measuredTightBytes = Encoding.UTF8.GetByteCount(JsonSerializer.Serialize(directTightTrace, BoardJsonOptions.McpCompact));
            Assert.Equal(measuredTightBytes, directTightTrace.ActualBytes);
            Assert.True(measuredTightBytes <= 1024, $"严格预算 1024B 被突破：{measuredTightBytes}B");
            Assert.True(directTightTrace.Truncated);

            // 3. 启动一个 session_local 运行并产生步骤执行与产物，验证 export_trace(runId="wfl_...")
            SessionLocalWorkflowOperationResult startedWfl = wfService.StartRun(new SessionLocalWorkflowStartRequest
            {
                WorkflowRef = "builtin:parent-wrapup-audit",
                RepoId = repo.Id,
                RepoRoot = repoPath
            });
            Assert.True(startedWfl.Succeeded);
            string wflRunId = startedWfl.Run!.RunId;
            File.WriteAllText(Path.Combine(startedWfl.Run.StorageDirPath!, "wrapup-summary.md"), "# 汇总完成");
            SessionLocalWorkflowOperationResult advWfl = wfService.AdvanceFromAgent(wflRunId, new SessionLocalWorkflowAdvanceRequest
            {
                StepToken = startedWfl.Run.CurrentStepToken!,
                Summary = "已完成汇总",
                ArtifactPath = "wrapup-summary.md"
            });
            Assert.True(advWfl.Succeeded);

            // 4. 启动 HTTP API 测试端点：GET /api/workflows/trace 与 GET /api/workflows/runs/{runId}/trace
            WebApplicationBuilder builder = WebApplication.CreateBuilder();
            builder.WebHost.UseUrls("http://127.0.0.1:0");
            builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
            builder.Services.AddSingleton(manager);
            builder.Services.AddSingleton(wfService);

            await using WebApplication app = builder.Build();
            app.MapWorkflowApi();
            await app.StartAsync();

            try
            {
                using HttpClient http = new() { BaseAddress = new Uri(app.Urls.First()) };

                using JsonDocument httpTaskTrace = JsonDocument.Parse(
                    await http.GetStringAsync($"/api/workflows/trace?taskId={parentTask.Id}&repoId={repo.Id}"));
                Assert.Equal(parentTask.Id, httpTaskTrace.RootElement.GetProperty("taskId").GetInt64());
                Assert.Equal(1, httpTaskTrace.RootElement.GetProperty("testRunSpans").GetArrayLength());

                using JsonDocument httpWflTrace = JsonDocument.Parse(
                    await http.GetStringAsync($"/api/workflows/runs/{wflRunId}/trace"));
                Assert.Equal("session_local_run", httpWflTrace.RootElement.GetProperty("sourceKind").GetString());
                Assert.Equal(wflRunId, httpWflTrace.RootElement.GetProperty("runId").GetString());
                Assert.True(httpWflTrace.RootElement.GetProperty("workflowStepExecutions").GetArrayLength() >= 2);
                Assert.Contains(
                    httpWflTrace.RootElement.GetProperty("artifacts").EnumerateArray().Select(a => a.GetProperty("path").GetString()),
                    p => string.Equals(p, "wrapup-summary.md", StringComparison.OrdinalIgnoreCase));
            }
            finally
            {
                await app.StopAsync();
            }

            // 5. 校验参数不匹配或缺失时的错误提示
            string missingErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new { action = "export_trace" });
            Assert.Contains("taskId", missingErr, StringComparison.OrdinalIgnoreCase);

            string mismatchErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
            {
                action = "export_trace",
                runId = wflRunId,
                taskId = parentTask.Id
            });
            Assert.Contains("session_local", mismatchErr, StringComparison.OrdinalIgnoreCase);
        }
        finally
        {
            foreach (BoardRepositoryContext loaded in manager.GetAllLoadedContexts())
            {
                await loaded.DisposeAsync();
            }
        }
    }

    // 行为: McpToolCatalog 中 board_manage_workflows 应暴露 export_trace / runId / budgetBytes 且保持在预算阈值内
    [Fact]
    public void McpToolCatalog_ExposesExportTraceAndStaysWithinBudget()
    {
        IReadOnlyList<object> definitions = McpToolCatalog.BuildToolDefinitions();
        using JsonDocument doc = JsonDocument.Parse(JsonSerializer.Serialize(definitions));

        JsonElement? manageWorkflows = null;
        foreach (JsonElement tool in doc.RootElement.EnumerateArray())
        {
            if (string.Equals(tool.GetProperty("name").GetString(), "board_manage_workflows", StringComparison.Ordinal))
            {
                manageWorkflows = tool;
                break;
            }
        }

        Assert.NotNull(manageWorkflows);
        JsonElement props = manageWorkflows!.Value.GetProperty("inputSchema").GetProperty("properties");
        List<string?> actions = props.GetProperty("action").GetProperty("enum").EnumerateArray().Select(e => e.GetString()).ToList();
        Assert.Contains("export_trace", actions);
        Assert.True(props.TryGetProperty("runId", out _));
        Assert.True(props.TryGetProperty("budgetBytes", out _));
    }

    private static (BoardRepositoryManager Manager, MultiRepoMcpDispatcher Dispatcher, SessionLocalWorkflowService WfService)
        CreateManagerAndDispatcher(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        SessionLocalWorkflowService wfService = new(userConfigStore, notifier, NullLogger<SessionLocalWorkflowService>.Instance);
        manager.AttachSessionLocalWorkflowService(wfService);
        MultiRepoMcpDispatcher mcp = new(manager, NullLogger<MultiRepoMcpDispatcher>.Instance, sessionLocalWorkflowService: wfService);
        return (manager, mcp, wfService);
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

    private sealed class StubCleanVcsProvider : AgentBoard.Core.Vcs.IVcsWorkspaceProvider
    {
        public AgentBoard.Core.Vcs.VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Git,
            SupportsBranch = true,
            SupportsLocalCommit = true,
            SupportsMerge = true,
            UsesInPlaceWorkspace = false
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("main-sha");

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath));

        public Task<AgentBoard.Core.Vcs.VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            throw new NotSupportedException();

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) =>
            Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>());

        public Task<AgentBoard.Core.Vcs.VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new AgentBoard.Core.Vcs.VcsCandidateSnapshot());

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<AgentBoard.Core.Vcs.VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            AgentBoard.Core.Vcs.VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<AgentBoard.Core.Vcs.VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            throw new NotSupportedException();

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(true);
    }
}
