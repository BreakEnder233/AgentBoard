using System.Diagnostics;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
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
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class L4DelegationCliAndDeskSyncTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public L4DelegationCliAndDeskSyncTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-l4-b23-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理瞬时锁
        }
    }

    // 行为: 内置对抗设计双 Brick（explore-and-adversarial-design 与 adversarial-design-critic）均编译合法、通过 Delegated 只读载体校验并在统一 Brick 目录可检索
    [Fact]
    public void BuiltinAdversarialDesignBricks_CompileValidateAndDiscoverViaBrickCatalog()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "wf-lib"));

        WorkflowCompileResult explorer = library.LoadAndCompile("builtin:bricks/explore-and-adversarial-design");
        Assert.True(explorer.Succeeded, FormatDiagnostics(explorer.Diagnostics));
        Assert.NotNull(explorer.Graph);
        Assert.Equal(WorkflowKind.Subflow, explorer.Graph!.Kind);
        Assert.NotNull(explorer.Graph.Brick);
        Assert.Equal("design", explorer.Graph.Brick!.Phase);
        Assert.Contains("delegated", explorer.Graph.Brick.CompatibleCarriers);
        Assert.Contains("adversarial_design", explorer.Graph.Brick.Capabilities);
        Assert.Contains("decision_brief", explorer.Graph.Brick.Capabilities);
        Assert.Empty(WorkflowGuardEvaluator.ValidateCarrierCompatibility(explorer.Graph, WorkflowCarrierKind.Delegated));

        WorkflowCompileResult critic = library.LoadAndCompile("builtin:bricks/adversarial-design-critic");
        Assert.True(critic.Succeeded, FormatDiagnostics(critic.Diagnostics));
        Assert.NotNull(critic.Graph);
        Assert.Equal(WorkflowKind.Subflow, critic.Graph!.Kind);
        Assert.NotNull(critic.Graph.Brick);
        Assert.Equal("review", critic.Graph.Brick!.Phase);
        Assert.Contains("delegated", critic.Graph.Brick.CompatibleCarriers);
        Assert.Contains("adversarial_critique", critic.Graph.Brick.Capabilities);
        Assert.Empty(WorkflowGuardEvaluator.ValidateCarrierCompatibility(critic.Graph, WorkflowCarrierKind.Delegated));

        IReadOnlyList<WorkflowBrickSummary> delegatedBricks = library.ListBricks(carrierFilter: "delegated");
        Assert.Contains(delegatedBricks, b => b.CanonicalRef == "builtin:bricks/explore-and-adversarial-design");
        Assert.Contains(delegatedBricks, b => b.CanonicalRef == "builtin:bricks/adversarial-design-critic");

        IReadOnlyList<WorkflowBrickSummary> adversarialBricks = library.ListBricks(tagFilter: "adversarial");
        Assert.Equal(2, adversarialBricks.Count(b => b.CanonicalRef.StartsWith("builtin:bricks/", StringComparison.Ordinal)));
    }

    // 行为: explore-and-adversarial-design 退出门禁与 decision_brief_gate 强验 decision-brief.json 4 个必填键及 decision-brief.md <= 4096 字节
    [Fact]
    public async Task ExploreAndAdversarialDesign_DecisionBriefExitGate_EnforcesRequiredFieldsAnd4KbLimit()
    {
        string userHome = Path.Combine(_tempRoot, "home-brief-gate");
        DelegatedWorkflowService service = new(userHome, new DelegatedWorkflowWaitHub(), new ProcessRunner());

        DelegatedWorkflowOperationResult started = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "builtin:bricks/explore-and-adversarial-design",
            ForceCallerDriven = true
        });
        Assert.True(started.Succeeded, FormatDiagnostics(started.Diagnostics));
        Assert.NotNull(started.Run);
        Assert.NotNull(started.Graph);

        string runId = started.Run!.RunId;
        string artifactsDir = started.Run.StorageDirPath!;
        CompiledWorkflowStep exploreStep = started.Graph!.GetStepRequired("explore_and_design");
        WorkflowTemplateContext tplCtx = WorkflowPromptComposer.BuildTemplateContext(started.Run, started.Graph, exploreStep);

        // 1) 缺失产物：exitConditions 阻断
        WorkflowCheckResult missingCheck = WorkflowGuardEvaluator.EvaluateExitConditions(exploreStep, new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            CarrierKind = WorkflowCarrierKind.Delegated,
            StorageDirPath = artifactsDir,
            RequiredOutputPaths = ["decision-brief.json", "decision-brief.md"]
        });
        Assert.False(missingCheck.Passed);

        // 2) decision-brief.json 缺少 proposedBatchFile，且 decision-brief.md 超过 4096 字节：exitConditions 与 decision_brief_gate 均拦截并回流
        File.WriteAllText(
            Path.Combine(artifactsDir, "decision-brief.json"),
            """{"consensusSummary":"ok","openDecisions":[],"testStrategy":"unit"}""",
            new UTF8Encoding(false));
        File.WriteAllText(
            Path.Combine(artifactsDir, "decision-brief.md"),
            new string('A', 4097),
            new UTF8Encoding(false));

        WorkflowCheckResult invalidExit = WorkflowGuardEvaluator.EvaluateExitConditions(exploreStep, new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            CarrierKind = WorkflowCarrierKind.Delegated,
            StorageDirPath = artifactsDir,
            RequiredOutputPaths = ["decision-brief.json", "decision-brief.md"]
        });
        Assert.False(invalidExit.Passed);
        Assert.Contains("ARTIFACT_EXCEEDS_MAX_BYTES", invalidExit.Summary, StringComparison.Ordinal);

        // 在 DelegatedWorkflowService 中推进：decision_brief_gate 自动判定失败并回流到 explore_and_design
        DelegatedWorkflowOperationResult failedRound = await service.AdvanceStepAsync(runId, new DelegatedWorkflowAdvanceRequest
        {
            StepToken = started.Run.CurrentStepToken!,
            Summary = "Draft brief with missing field and oversized markdown"
        });
        Assert.True(failedRound.Succeeded);
        Assert.False(failedRound.Run!.IsTerminal);
        Assert.Equal("explore_and_design", failedRound.Run.CurrentStepId);
        Assert.Single(failedRound.AutoAdvancedExecutions);
        Assert.Equal("decision_brief_gate", failedRound.AutoAdvancedExecutions[0].StepId);
        Assert.Equal("fail", failedRound.AutoAdvancedExecutions[0].Verdict);

        // 3) 补齐全部 4 个必填字段并将 decision-brief.md 控制在 <= 4096 字节：通过门禁并终结 Completed
        File.WriteAllText(
            Path.Combine(artifactsDir, "decision-brief.json"),
            """
            {
              "consensusSummary": "Adopted layered read-only delegation.",
              "openDecisions": ["Approve draft perf brick"],
              "testStrategy": "Run L4DelegationCliAndDeskSyncTests + affected suite",
              "proposedBatchFile": "batch-draft.json"
            }
            """,
            new UTF8Encoding(false));
        File.WriteAllText(
            Path.Combine(artifactsDir, "decision-brief.md"),
            "# Decision Brief\n- Consensus: layered wfd_*.\n- Open: approve draft brick.\n",
            new UTF8Encoding(false));

        WorkflowCheckResult validExit = WorkflowGuardEvaluator.EvaluateExitConditions(exploreStep, new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            CarrierKind = WorkflowCarrierKind.Delegated,
            StorageDirPath = artifactsDir,
            RequiredOutputPaths = ["decision-brief.json", "decision-brief.md"]
        });
        Assert.True(validExit.Passed, validExit.Summary);

        DelegatedWorkflowOperationResult passedRound = await service.AdvanceStepAsync(runId, new DelegatedWorkflowAdvanceRequest
        {
            StepToken = failedRound.Run.CurrentStepToken!,
            Summary = "Converged Decision Brief"
        });
        Assert.True(passedRound.Succeeded);
        Assert.True(passedRound.Run!.IsTerminal);
        Assert.Equal(WorkflowRunStatus.Completed, passedRound.Run.Status);
        Assert.Contains("converged", passedRound.Run.OutcomeSummary ?? string.Empty, StringComparison.OrdinalIgnoreCase);
    }

    // 行为: Depth 2 对抗评审员（adversarial-design-critic）由 critic_verdict_gate 确定性区分 PASS/NEEDS_CHANGES 出口
    [Fact]
    public async Task AdversarialDesignCritic_VerdictGate_RoutesPassAndNeedsChanges()
    {
        string userHome = Path.Combine(_tempRoot, "home-critic");
        DelegatedWorkflowService service = new(userHome, new DelegatedWorkflowWaitHub(), new ProcessRunner());

        DelegatedWorkflowOperationResult parent = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "builtin:bricks/explore-and-adversarial-design",
            ForceCallerDriven = true
        });
        Assert.True(parent.Succeeded);

        // 1) NEEDS_CHANGES with blockingFindings > 0 -> needs_changes exit
        DelegatedWorkflowOperationResult criticR1 = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "builtin:bricks/adversarial-design-critic",
            ParentRunId = parent.Run!.RunId,
            Inputs = new Dictionary<string, string> { ["round"] = "1" },
            ForceCallerDriven = true
        });
        Assert.True(criticR1.Succeeded);
        Assert.Equal(2, criticR1.Run!.DelegationDepth);

        File.WriteAllText(
            Path.Combine(criticR1.Run.StorageDirPath!, "critic-report-r1.md"),
            "Verdict: NEEDS_CHANGES\nblockingFindings: 2\n- [P0] Lock order risk.\n",
            new UTF8Encoding(false));

        DelegatedWorkflowOperationResult r1Done = await service.AdvanceStepAsync(criticR1.Run.RunId, new DelegatedWorkflowAdvanceRequest
        {
            StepToken = criticR1.Run.CurrentStepToken!,
            Summary = "Found 2 blocking issues"
        });
        Assert.True(r1Done.Succeeded);
        Assert.True(r1Done.Run!.IsTerminal);
        Assert.Contains("needs_changes", r1Done.Run.OutcomeSummary ?? string.Empty, StringComparison.OrdinalIgnoreCase);

        // 2) PASS with blockingFindings == 0 -> passed exit
        DelegatedWorkflowOperationResult criticR2 = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "builtin:bricks/adversarial-design-critic",
            ParentRunId = parent.Run.RunId,
            Inputs = new Dictionary<string, string> { ["round"] = "2" },
            ForceCallerDriven = true
        });
        Assert.True(criticR2.Succeeded);

        File.WriteAllText(
            Path.Combine(criticR2.Run!.StorageDirPath!, "critic-report-r2.md"),
            "Verdict: PASS\nblockingFindings: 0\nAll P0 findings resolved.\n",
            new UTF8Encoding(false));

        DelegatedWorkflowOperationResult r2Done = await service.AdvanceStepAsync(criticR2.Run.RunId, new DelegatedWorkflowAdvanceRequest
        {
            StepToken = criticR2.Run.CurrentStepToken!,
            Summary = "Converged cleanly"
        });
        Assert.True(r2Done.Succeeded);
        Assert.True(r2Done.Run!.IsTerminal);
        Assert.Contains("passed", r2Done.Run.OutcomeSummary ?? string.Empty, StringComparison.OrdinalIgnoreCase);
    }

    // 行为: agentboard CLI 的 wf delegate / wf delegations / wait wf-run / wf delegate-cancel 端到端闭环（含预算切片、嵌套 Depth 2、--wait 阻塞唤醒与超时）
    [Fact]
    public async Task Cli_WfDelegate_Delegations_WaitWfRun_And_DelegateCancel_EndToEnd()
    {
        string userHome = Path.Combine(_tempRoot, "cli-e2e-home");
        await using DelegationTestServerHost host = await StartTestHostAsync(userHome);
        string serverUrl = host.BaseUrl;

        // 1) 启动 Depth 1 只读委派（带 --with / --budget-tokens / --budget-cost / --dispatch-mode caller_driven）
        CliExecResult startD1 = await RunCliProcessAsync(
            [
                "wf", "delegate",
                "--workflow", "builtin:bricks/explore-and-adversarial-design",
                "--with", "conceptPath=concept.md",
                "--budget-tokens", "80000",
                "--budget-cost", "2.5",
                "--dispatch-mode", "caller_driven",
                "--no-auto-start", "--no-sync-env"
            ],
            serverUrl,
            userHome);
        Assert.True(startD1.ExitCode == 0, $"stdout={startD1.StdOut}\nstderr={startD1.StdErr}");

        using JsonDocument d1Doc = JsonDocument.Parse(startD1.StdOut);
        Assert.True(d1Doc.RootElement.GetProperty("ok").GetBoolean());
        JsonElement d1Data = d1Doc.RootElement.GetProperty("data");
        string d1RunId = d1Data.GetProperty("runId").GetString()!;
        Assert.StartsWith("wfd_", d1RunId, StringComparison.Ordinal);
        Assert.Equal(1, d1Data.GetProperty("delegationDepth").GetInt32());
        Assert.Equal(DelegatedWorkflowService.DispatchModeCallerDrivenDegraded, d1Data.GetProperty("effectiveDispatchMode").GetString());
        Assert.Equal(DelegatedWorkflowService.IsolationBestEffort, d1Data.GetProperty("isolationGuarantee").GetString());
        Assert.Equal(80000L, d1Data.GetProperty("run").GetProperty("allocatedMaxTokens").GetInt64());

        // 2) 启动 Depth 2 子委派（--parent-run + 切片预算）
        CliExecResult startD2 = await RunCliProcessAsync(
            [
                "wf", "delegate",
                "--workflow", "builtin:bricks/adversarial-design-critic",
                "--parent-run", d1RunId,
                "--with", "round=1",
                "--budget-tokens", "30000",
                "--dispatch-mode", "caller_driven",
                "--no-auto-start", "--no-sync-env"
            ],
            serverUrl,
            userHome);
        Assert.True(startD2.ExitCode == 0, $"stdout={startD2.StdOut}\nstderr={startD2.StdErr}");
        using JsonDocument d2Doc = JsonDocument.Parse(startD2.StdOut);
        JsonElement d2Data = d2Doc.RootElement.GetProperty("data");
        string d2RunId = d2Data.GetProperty("runId").GetString()!;
        string d2Token = d2Data.GetProperty("run").GetProperty("currentStepToken").GetString()!;
        string d2Artifacts = d2Data.GetProperty("storageDirPath").GetString()!;
        Assert.Equal(2, d2Data.GetProperty("delegationDepth").GetInt32());
        Assert.Equal(d1RunId, d2Data.GetProperty("parentRunId").GetString());

        // 3) wf delegations --active 列出全部 2 条活跃委派
        CliExecResult listActive = await RunCliProcessAsync(
            ["wf", "delegations", "--active", "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.True(listActive.ExitCode == 0, $"stdout={listActive.StdOut}\nstderr={listActive.StdErr}");
        using JsonDocument listDoc = JsonDocument.Parse(listActive.StdOut);
        Assert.Equal(2, listDoc.RootElement.GetProperty("data").GetProperty("count").GetInt32());

        // 4) 并发启动 agentboard wait wf-run <d2RunId> --timeout 20，并在另一线程通过 HTTP advance 完结 d2
        Task<CliExecResult> waitTask = RunCliProcessAsync(
            ["wait", "wf-run", d2RunId, "--timeout", "20", "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);

        // 等待等待方注册进 DelegatedWorkflowWaitHub
        await TestAsyncWaitHelper.WaitUntilAsync(
            () => host.DelegatedService.WaitHub.HasActiveWaiter(d2RunId),
            timeout: TimeSpan.FromSeconds(15),
            pollIntervalMs: 50,
            failureMessage: $"等待 wait wf-run 注册到 DelegatedWorkflowWaitHub ({d2RunId}) 超时。");

        File.WriteAllText(
            Path.Combine(d2Artifacts, "critic-report-r1.md"),
            "Verdict: PASS\nblockingFindings: 0\nClean design.\n",
            new UTF8Encoding(false));

        using HttpResponseMessage advResp = await host.Client.PostAsync(
            $"/api/workflows/runs/{d2RunId}/advance",
            new StringContent(
                JsonSerializer.Serialize(new { stepToken = d2Token, summary = "PASS" }, WebJsonOptions),
                Encoding.UTF8,
                "application/json"));
        Assert.True(advResp.IsSuccessStatusCode, await advResp.Content.ReadAsStringAsync());

        CliExecResult waitRes = await waitTask.WaitAsync(TimeSpan.FromSeconds(20));
        Assert.True(waitRes.ExitCode == 0, $"stdout={waitRes.StdOut}\nstderr={waitRes.StdErr}");
        using JsonDocument waitDoc = JsonDocument.Parse(waitRes.StdOut);
        Assert.Equal("COMPLETED", waitDoc.RootElement.GetProperty("outcome").GetString());
        Assert.Equal(d2RunId, waitDoc.RootElement.GetProperty("runId").GetString());
        Assert.True(waitDoc.RootElement.GetProperty("isTerminal").GetBoolean());

        // 5) wait wf-run 超时检查（未终结的 d1 应于 1s 后非零超时退出）
        CliExecResult timeoutWait = await RunCliProcessAsync(
            ["wait", "wf-run", d1RunId, "--timeout", "1", "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.NotEqual(0, timeoutWait.ExitCode);

        // 6) wf delegate-cancel 取消 d1 并验证 --active 归零
        CliExecResult cancelRes = await RunCliProcessAsync(
            ["wf", "delegate-cancel", d1RunId, "--reason", "Test complete", "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.True(cancelRes.ExitCode == 0, $"stdout={cancelRes.StdOut}\nstderr={cancelRes.StdErr}");
        using JsonDocument cancelDoc = JsonDocument.Parse(cancelRes.StdOut);
        Assert.True(cancelDoc.RootElement.GetProperty("data").GetProperty("succeeded").GetBoolean());
        Assert.Equal(1, cancelDoc.RootElement.GetProperty("data").GetProperty("cancelledCount").GetInt32());

        CliExecResult listAfterCancel = await RunCliProcessAsync(
            ["wf", "delegations", "--active", "--no-auto-start", "--no-sync-env"],
            serverUrl,
            userHome);
        Assert.True(listAfterCancel.ExitCode == 0);
        using JsonDocument afterDoc = JsonDocument.Parse(listAfterCancel.StdOut);
        Assert.Equal(0, afterDoc.RootElement.GetProperty("data").GetProperty("count").GetInt32());
    }

    // 行为: agentboard schema 离线自省与 NativeAOT CliProtocolJsonContext 完整覆盖 wf delegate/delegations/delegate-cancel 与 wait wf-run
    [Fact]
    public async Task CliSchema_And_AotJsonContext_ExposeDelegationCommandsAndErrorCodes()
    {
        CliCapabilitiesSchemaResponse wfSchema = CliCapabilitiesCatalog.BuildSchema("wf", role: null, includeExamples: true);
        Assert.Contains(wfSchema.Commands, c => c.Command == "wf delegate" && c.Parameters.Properties.ContainsKey("allowDirtyInPlace") && c.Parameters.Properties.ContainsKey("budgetTokens") && c.Parameters.Properties.ContainsKey("dispatchMode"));
        Assert.Contains(wfSchema.Commands, c => c.Command == "wf delegations" && c.Parameters.Properties.ContainsKey("activeOnly"));
        Assert.Contains(wfSchema.Commands, c => c.Command == "wf delegate-cancel <wfdId>");
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.INPLACE_WORKSPACE_BUSY));
        Assert.True(wfSchema.ErrorCodes.ContainsKey(CliErrorCodes.DELEGATION_DEPTH_EXCEEDED));

        CliCapabilitiesSchemaResponse waitSchema = CliCapabilitiesCatalog.BuildSchema("wait", role: null, includeExamples: true);
        CliCommandSchemaDescriptor waitCmd = Assert.Single(waitSchema.Commands);
        Assert.Contains("wf-run", waitCmd.Command, StringComparison.Ordinal);
        Assert.Contains("wf-run", waitCmd.Parameters.Properties["kind"].Enum!);
        Assert.True(waitCmd.Parameters.Properties.ContainsKey("timeoutSeconds"));

        // 源生成 JSON 往返验证（NativeAOT 零反射）
        CliWorkflowDelegateRequest dto = new()
        {
            Workflow = "builtin:bricks/explore-and-adversarial-design",
            ParentRunId = "wfd_root_1",
            With = new Dictionary<string, string> { ["conceptPath"] = "concept.md" },
            BudgetTokens = 50000,
            BudgetCost = 1.75m,
            DispatchMode = "managed",
            AllowDirtyInPlace = true,
            TimeoutSeconds = 120
        };
        string json = JsonSerializer.Serialize(dto, CliProtocolJsonContext.Default.CliWorkflowDelegateRequest);
        CliWorkflowDelegateRequest? roundTrip = JsonSerializer.Deserialize(json, CliProtocolJsonContext.Default.CliWorkflowDelegateRequest);
        Assert.NotNull(roundTrip);
        Assert.Equal(dto.Workflow, roundTrip!.Workflow);
        Assert.Equal(dto.BudgetTokens, roundTrip.BudgetTokens);
        Assert.Equal(dto.BudgetCost, roundTrip.BudgetCost);
        Assert.True(roundTrip.AllowDirtyInPlace);

        // 离线运行 CLI schema wf
        string emptyHome = Path.Combine(_tempRoot, "schema-offline-home");
        Directory.CreateDirectory(emptyHome);
        CliExecResult cliSchema = await RunCliProcessAsync(
            ["schema", "wf", "--example"],
            "http://127.0.0.1:1",
            emptyHome);
        Assert.True(cliSchema.ExitCode == 0, $"stderr={cliSchema.StdErr}");
        Assert.Contains("wf delegate", cliSchema.StdOut, StringComparison.Ordinal);
        Assert.Contains("wf delegations", cliSchema.StdOut, StringComparison.Ordinal);
        Assert.Contains("wf delegate-cancel", cliSchema.StdOut, StringComparison.Ordinal);
    }

    // 行为: 4 套 Desk 组长技能（desk-{requirement,bugfix,perf,visual}-lead）位于单一事实源 plugin/skills/，具备合规 Frontmatter、核心语义与 <= 32KB 体积
    [Fact]
    public void FourDeskLeadSkills_HaveValidFrontmatterAndExpectedDomainWorkflowStructure()
    {
        string repoRoot = LocateRepoRoot();
        string pluginSkillsDir = Path.Combine(repoRoot, "plugin", "skills");

        (string Id, string[] RequiredKeywords)[] expectedSkills =
        [
            ("desk-requirement-lead", ["Codebase-Blind", "wf delegate", "explore-and-adversarial-design", "decision-brief.json", "decision-brief.md", "brick draft", "task create-batch"]),
            ("desk-bugfix-lead", ["bug-repro-gate", "isolated", "test-verify-loop", "dual-code-verify-review-loop", "deliver", "Worktree"]),
            ("desk-perf-lead", ["brick list --tag perf", "resourceLock", "checkpoint", "wf splice", "check_preset_proposal"]),
            ("desk-visual-lead", ["brick list --tag visual", "approval", "artifactPaths", "wf splice"])
        ];

        WorkflowSkillStore skillStore = new(globalSkillsRoot: pluginSkillsDir, repoRoot: null, userProfileRoot: _tempRoot);
        foreach ((string id, string[] requiredKeywords) in expectedSkills)
        {
            string filePath = Path.Combine(pluginSkillsDir, id, "SKILL.md");
            Assert.True(File.Exists(filePath), $"缺少 Desk 组长技能文件：{filePath}");
            string raw = File.ReadAllText(filePath, Encoding.UTF8);
            Assert.StartsWith("---", raw.TrimStart(), StringComparison.Ordinal);
            Assert.Contains($"name: {id}", raw, StringComparison.Ordinal);
            Assert.Contains("description:", raw, StringComparison.Ordinal);

            WorkflowSkillResolveResult resolved = skillStore.ResolveSkill($"global:{id}");
            Assert.True(resolved.Succeeded, $"WorkflowSkillStore 解析失败 ({id})：{resolved.Error?.Message}");
            Assert.NotNull(resolved.Skill);
            Assert.Equal(id, resolved.Skill!.Name);
            Assert.False(string.IsNullOrWhiteSpace(resolved.Skill.Description));
            Assert.True(resolved.Skill.ByteLength <= WorkflowLimits.MaxSkillBytes, $"{id} 超过 32KB 上限");

            foreach (string keyword in requiredKeywords)
            {
                Assert.Contains(keyword, raw, StringComparison.OrdinalIgnoreCase);
            }
        }
    }

    // 行为: v0.13.0 desk-requirement-lead/SKILL.md 严守 <= 5 KB 体积红线（含 CRLF 最坏情况），默认非阻塞 wf delegate + wf steer --live + 事件驱动休眠与 wf retry-step 处置契约；同步核验 plugin/rules/AGENTS.md CRLF <= 1,140 B
    [Fact]
    public void DeskRequirementLeadSkill_AndAgentsRules_EnforceV013EventDrivenContractAndByteBudgets()
    {
        string repoRoot = LocateRepoRoot();
        string reqSkillPath = Path.Combine(repoRoot, "plugin", "skills", "desk-requirement-lead", "SKILL.md");
        Assert.True(File.Exists(reqSkillPath), $"缺少技能文件：{reqSkillPath}");

        byte[] skillBytes = File.ReadAllBytes(reqSkillPath);
        string skillText = Encoding.UTF8.GetString(skillBytes);
        int skillCrlfBytes = GetWorstCaseCrlfByteCount(skillText);
        Assert.True(skillBytes.Length <= 5120, $"desk-requirement-lead/SKILL.md 超过 5 KB 上限：{skillBytes.Length} B > 5120 B");
        Assert.True(skillCrlfBytes <= 5120, $"desk-requirement-lead/SKILL.md 在 CRLF 检出下超过 5 KB 上限：{skillCrlfBytes} B > 5120 B");

        // 保留既有 7 关键词并补充 v0.13.0 非阻塞委派、热插话、顶层 parentTaskId、事件驱动休眠与协调者恢复处置契约
        string[] v013Keywords =
        [
            "Codebase-Blind",
            "wf delegate",
            "explore-and-adversarial-design",
            "decision-brief.json",
            "decision-brief.md",
            "brick draft",
            "task create-batch",
            "wf steer",
            "--live",
            "DELEGATION_COMPLETED",
            "parentTaskId",
            "session bind-wait",
            "CHILD_SCOPE_EXPAND_REQUESTED",
            "CHILD_WAITING_APPROVAL",
            "CHILD_TOOL_FAULT_HANDOFF",
            "CHILD_ESCALATED",
            "CHILD_FAILED",
            "CHILD_SESSION_IDLE_STALL",
            "ALL_CHILDREN_TERMINAL",
            "wf retry-step",
            "wf splice",
            "wf resolve-approval",
            "required_human"
        ];
        foreach (string keyword in v013Keywords)
        {
            Assert.Contains(keyword, skillText, StringComparison.OrdinalIgnoreCase);
        }

        // 不再在 Phase 2 默认示例中使用阻塞 --wait 导致主会话失聪
        Assert.DoesNotContain("--budget-tokens 120000 --wait", skillText, StringComparison.Ordinal);

        // 同步校验 plugin/rules/AGENTS.md 在 CRLF 检出下严格 <= 1,140 B 且涵盖 v0.13.0 精简规则
        string agentsPath = Path.Combine(repoRoot, "plugin", "rules", "AGENTS.md");
        Assert.True(File.Exists(agentsPath), $"缺少规则文件：{agentsPath}");
        byte[] agentsBytes = File.ReadAllBytes(agentsPath);
        string agentsText = Encoding.UTF8.GetString(agentsBytes);
        int agentsCrlfBytes = GetWorstCaseCrlfByteCount(agentsText);
        Assert.True(agentsBytes.Length <= 1140, $"plugin/rules/AGENTS.md 超限：{agentsBytes.Length} B > 1140 B");
        Assert.True(agentsCrlfBytes <= 1140, $"plugin/rules/AGENTS.md 在 CRLF 检出下超限：{agentsCrlfBytes} B > 1140 B");
        Assert.Contains("wf steer", agentsText, StringComparison.Ordinal);
        Assert.Contains("wf retry-step", agentsText, StringComparison.Ordinal);
        Assert.Contains("事件唤醒", agentsText, StringComparison.Ordinal);
    }

    private static int GetWorstCaseCrlfByteCount(string text)
    {
        string normalized = text.Replace("\r\n", "\n", StringComparison.Ordinal).Replace("\r", "\n", StringComparison.Ordinal);
        string crlf = normalized.Replace("\n", "\r\n", StringComparison.Ordinal);
        return Encoding.UTF8.GetByteCount(crlf);
    }

    // 行为: Install.ps1 与 HotUpdate.ps1 按受管白名单（agent-board-* / desk-*）对全 5 Harness 精准同步与 -Uninstall 卸载，严禁覆盖或误删用户自有技能与父目录
    [Fact]
    public async Task InstallScript_ManagedSkillWhitelistSyncAndUninstall_PreservesUserSkillsAcrossAllFiveHarnesses()
    {
        string repoRoot = LocateRepoRoot();
        string installScriptPath = Path.Combine(repoRoot, "Install.ps1");
        string hotUpdatePath = Path.Combine(repoRoot, "HotUpdate.ps1");
        string installText = File.ReadAllText(installScriptPath, Encoding.UTF8);
        string hotUpdateText = File.ReadAllText(hotUpdatePath, Encoding.UTF8);

        foreach (string token in new[]
        {
            "agent-board-*",
            "desk-*",
            "Sync-ManagedSkillSubdirectories",
            "Remove-ManagedSkillSubdirectories",
            "ClaudeSkillsDir",
            "CodexSkillsDir",
            "PaseoSkillsDir",
            "DshSkillsDir"
        })
        {
            Assert.Contains(token, installText, StringComparison.Ordinal);
        }

        foreach (string forwarded in new[] { "ClaudeSkillsDir", "CodexSkillsDir", "PaseoSkillsDir", "DshSkillsDir" })
        {
            Assert.Contains($"${forwarded}", hotUpdateText, StringComparison.Ordinal);
            Assert.Contains($"$forward.{forwarded}", hotUpdateText, StringComparison.Ordinal);
        }

        if (!TryResolvePwshExecutable(out string pwshExe))
        {
            return;
        }

        // 从 Install.ps1 提取安全联接与受管技能同步函数，在隔离临时目录模拟全部 5 大 Harness 执行真实同步 + 卸载验证
        int fnStart = installText.IndexOf("function Remove-JunctionSafely", StringComparison.Ordinal);
        int fnEnd = installText.IndexOf("$effectiveDshSkillsDir =", StringComparison.Ordinal);
        Assert.True(fnStart >= 0 && fnEnd > fnStart);
        string helperDefs = installText[fnStart..fnEnd];

        string realPluginSkills = Path.Combine(repoRoot, "plugin", "skills");
        string harnessRoot = Path.Combine(_tempRoot, "harnesses");
        string[] targetDirs =
        [
            Path.Combine(harnessRoot, "antigravity", "skills"),
            Path.Combine(harnessRoot, "claude", "skills"),
            Path.Combine(harnessRoot, "codex", "skills"),
            Path.Combine(harnessRoot, "paseo", "skills"),
            Path.Combine(harnessRoot, "dsh", "skills")
        ];

        foreach (string dir in targetDirs)
        {
            Directory.CreateDirectory(Path.Combine(dir, "my-custom-user-skill"));
            File.WriteAllText(Path.Combine(dir, "my-custom-user-skill", "SKILL.md"), "# User Owned\n", new UTF8Encoding(false));
            Directory.CreateDirectory(Path.Combine(dir, "desk-stale-legacy"));
            File.WriteAllText(Path.Combine(dir, "desk-stale-legacy", "SKILL.md"), "# Stale\n", new UTF8Encoding(false));
        }

        StringBuilder ps = new();
        ps.AppendLine("$ErrorActionPreference = 'Stop'");
        ps.AppendLine(helperDefs);
        foreach (string dir in targetDirs)
        {
            string escSrc = realPluginSkills.Replace("'", "''");
            string escDst = dir.Replace("'", "''");
            ps.AppendLine($"$synced = @(Sync-ManagedSkillSubdirectories -SourceSkillsDir '{escSrc}' -TargetSkillsDir '{escDst}')");
            ps.AppendLine("if ($synced.Count -lt 6) { throw \"Expected >= 6 managed skills, got $($synced.Count)\" }");
        }

        // 先校验同步结果，再在脚本后半段单独验证卸载（用标记文件分段或先执行同步脚本再执行卸载脚本）
        string syncScriptPath = Path.Combine(_tempRoot, "run-sync.ps1");
        File.WriteAllText(syncScriptPath, ps.ToString(), new UTF8Encoding(false));

        await RunPwshScriptAsync(pwshExe, syncScriptPath);

        string[] expectedManaged =
        [
            "agent-board-orchestrator",
            "agent-board-ops",
            "desk-requirement-lead",
            "desk-bugfix-lead",
            "desk-perf-lead",
            "desk-visual-lead"
        ];

        foreach (string dir in targetDirs)
        {
            Assert.True(File.Exists(Path.Combine(dir, "my-custom-user-skill", "SKILL.md")), $"用户自有技能在同步后丢失：{dir}");
            Assert.False(Directory.Exists(Path.Combine(dir, "desk-stale-legacy")), $"过期受管技能未被清理：{dir}");
            foreach (string managed in expectedManaged)
            {
                Assert.True(File.Exists(Path.Combine(dir, managed, "SKILL.md")), $"缺少已同步的受管技能 {managed} 于 {dir}");
            }
        }

        // 执行精确卸载
        StringBuilder psUninstall = new();
        psUninstall.AppendLine("$ErrorActionPreference = 'Stop'");
        psUninstall.AppendLine(helperDefs);
        foreach (string dir in targetDirs)
        {
            string escDst = dir.Replace("'", "''");
            psUninstall.AppendLine($"Remove-ManagedSkillSubdirectories -TargetSkillsDir '{escDst}' | Out-Null");
        }

        string uninstallScriptPath = Path.Combine(_tempRoot, "run-uninstall.ps1");
        File.WriteAllText(uninstallScriptPath, psUninstall.ToString(), new UTF8Encoding(false));
        await RunPwshScriptAsync(pwshExe, uninstallScriptPath);

        foreach (string dir in targetDirs)
        {
            Assert.True(Directory.Exists(dir), $"卸载不应删除用户自有父目录：{dir}");
            Assert.True(File.Exists(Path.Combine(dir, "my-custom-user-skill", "SKILL.md")), $"卸载误删了用户自有技能：{dir}");
            foreach (string managed in expectedManaged)
            {
                Assert.False(Directory.Exists(Path.Combine(dir, managed)), $"卸载未移除受管技能 {managed} 于 {dir}");
            }
        }

        // 源目录 plugin/skills 必须完好无损
        foreach (string managed in expectedManaged)
        {
            Assert.True(File.Exists(Path.Combine(realPluginSkills, managed, "SKILL.md")));
        }
    }

    private static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diagnostics)
        => string.Join(" | ", diagnostics.Select(d => $"{d.Code}:{d.Message}"));

    private static string LocateRepoRoot()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "AgentBoard.sln")))
            {
                return dir.FullName;
            }
            dir = dir.Parent;
        }

        throw new InvalidOperationException("无法从测试输出目录定位 AgentBoard.sln 仓库根目录。");
    }

    private static bool TryResolvePwshExecutable(out string pwshPath)
    {
        string[] candidates = OperatingSystem.IsWindows() ? ["pwsh.exe", "pwsh"] : ["pwsh"];
        string pathEnv = Environment.GetEnvironmentVariable("PATH") ?? string.Empty;
        foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
        {
            foreach (string name in candidates)
            {
                string full = Path.Combine(dir.Trim(), name);
                if (File.Exists(full))
                {
                    pwshPath = full;
                    return true;
                }
            }
        }

        pwshPath = string.Empty;
        return false;
    }

    private async Task RunPwshScriptAsync(string pwshExe, string scriptPath)
    {
        ProcessStartInfo psi = new()
        {
            FileName = pwshExe,
            WorkingDirectory = _tempRoot,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = new UTF8Encoding(false),
            StandardErrorEncoding = new UTF8Encoding(false)
        };
        psi.ArgumentList.Add("-NoProfile");
        psi.ArgumentList.Add("-NonInteractive");
        psi.ArgumentList.Add("-ExecutionPolicy");
        psi.ArgumentList.Add("Bypass");
        psi.ArgumentList.Add("-File");
        psi.ArgumentList.Add(scriptPath);

        using Process proc = Process.Start(psi) ?? throw new InvalidOperationException("无法启动 pwsh 进程。");
        Task<string> outTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> errTask = proc.StandardError.ReadToEndAsync();
        await proc.WaitForExitAsync().WaitAsync(TimeSpan.FromSeconds(25));
        string stdout = await outTask;
        string stderr = await errTask;
        Assert.True(proc.ExitCode == 0, $"pwsh 执行失败 (exit={proc.ExitCode}): {stderr}\n{stdout}");
    }

    private sealed record CliExecResult(int ExitCode, string StdOut, string StdErr);

    private static async Task<CliExecResult> RunCliProcessAsync(
        IReadOnlyList<string> args,
        string serverBaseUrl,
        string userHome)
    {
        string baseDir = AppContext.BaseDirectory;
        string exeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string cliBin = File.Exists(Path.Combine(baseDir, exeName))
            ? Path.Combine(baseDir, exeName)
            : Path.Combine(baseDir, "agentboard.dll");
        bool viaDotnet = cliBin.EndsWith(".dll", StringComparison.OrdinalIgnoreCase);

        ProcessStartInfo psi = new()
        {
            FileName = viaDotnet ? "dotnet" : cliBin,
            WorkingDirectory = baseDir,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = new UTF8Encoding(false),
            StandardErrorEncoding = new UTF8Encoding(false)
        };
        if (viaDotnet)
        {
            psi.ArgumentList.Add(cliBin);
        }

        foreach (string a in args)
        {
            psi.ArgumentList.Add(a);
        }

        psi.Environment.Remove(ProtocolConsts.ENV_ROLE);
        psi.Environment.Remove(ProtocolConsts.ENV_TOOL_PROFILE);
        psi.Environment.Remove(ProtocolConsts.ENV_TASK_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_REPO_ID);
        psi.Environment.Remove(ProtocolConsts.ENV_SESSION_ID);
        psi.Environment[ProtocolConsts.ENV_SERVER_URL] = serverBaseUrl;
        psi.Environment[ProtocolConsts.ENV_USER_HOME] = userHome;

        using Process proc = Process.Start(psi)
            ?? throw new InvalidOperationException("无法启动 agentboard CLI 进程。");
        Task<string> outTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> errTask = proc.StandardError.ReadToEndAsync();
        await proc.WaitForExitAsync().WaitAsync(TimeSpan.FromSeconds(30));
        return new CliExecResult(proc.ExitCode, await outTask, await errTask);
    }

    private static async Task<DelegationTestServerHost> StartTestHostAsync(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubDelegationAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        ILoggerFactory loggerFactory = NullLoggerFactory.Instance;

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, loggerFactory);
        SessionLocalWorkflowService sessionLocal = new(
            userConfigStore,
            notifier,
            NullLogger<SessionLocalWorkflowService>.Instance);
        DelegatedWorkflowWaitHub waitHub = new(notifier);
        DelegatedWorkflowService delegated = new(
            userConfigStore,
            waitHub,
            processRunner,
            manager,
            registry,
            notifier,
            NullLogger<DelegatedWorkflowService>.Instance);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(sessionLocal);
        builder.Services.AddSingleton(waitHub);
        builder.Services.AddSingleton(delegated);
        builder.Services.AddSingleton(sp => new WorkflowApplicationService(manager, sessionLocal));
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
            defaultMcpMode: McpExposureMode.UiOnly,
            sessionLocalWorkflowService: sessionLocal));

        WebApplication app = builder.Build();
        app.MapCliApi();
        app.MapWorkflowApi();
        await app.StartAsync();

        string baseUrl = app.Urls.First();
        HttpClient client = new() { BaseAddress = new Uri(baseUrl) };
        return new DelegationTestServerHost(app, client, manager, delegated, baseUrl);
    }

    private sealed class DelegationTestServerHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        DelegatedWorkflowService delegatedService,
        string baseUrl) : IAsyncDisposable
    {
        public HttpClient Client => client;
        public DelegatedWorkflowService DelegatedService => delegatedService;
        public string BaseUrl => baseUrl;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
        }
    }

    private sealed class StubDelegationAdapter : IHarnessAdapter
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
