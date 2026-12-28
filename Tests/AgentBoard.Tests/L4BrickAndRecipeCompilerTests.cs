using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Tests;

public sealed class L4BrickAndRecipeCompilerTests : IDisposable
{
    private readonly string _tempRoot;

    public L4BrickAndRecipeCompilerTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "agentboard-l4-brick-recipe-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    private WorkflowLibraryStore CreateLibraryWithPerfBrick(string name)
    {
        string globalRoot = Path.Combine(_tempRoot, name + "-global");
        string repoRoot = Path.Combine(_tempRoot, name + "-repo");
        string repoBricksDir = Path.Combine(repoRoot, ".agentboard", "workflows", "bricks");
        Directory.CreateDirectory(repoBricksDir);

        string perfBrickYaml = """
            schemaVersion: 1
            id: bricks/perf-bench-gate
            name: 性能基准与防退化门禁
            description: 在独占宿主资源锁下运行性能基准并检验防退化指标。
            kind: subflow
            entry: run_bench
            maxTotalSteps: 20
            brick:
              enabled: true
              phase: verify
              tags:
                - perf
                - benchmark
              capabilities:
                - perf_benchmark
              compatibleCarriers:
                - task_bound
              workspaceRequirement: isolated
              lockedInputs:
                - benchPreset
              defaultExitMap:
                pass: $next
                regressed: $escalate
                escalated: $escalate
            inputs:
              benchPreset:
                type: string
                required: false
                default: galaxy-100k-bodies
                description: 受信任性能基准 CheckPreset 名称
            exits:
              - pass
              - regressed
              - escalated
            steps:
              - id: run_bench
                title: 运行性能基准检查
                kind: verify
                mode: check_preset
                checkPreset: "{{inputs.benchPreset}}"
                resourceLock: "gpu:perf-bench"
                onPass: pass
                onFail: regressed
            """;
        File.WriteAllText(Path.Combine(repoBricksDir, "perf-bench-gate.yaml"), perfBrickYaml);

        return new WorkflowLibraryStore(globalRoot, repoRoot);
    }

    // 行为: Brick 归属既有三层 WorkflowLibraryStore（不建平行目录），ListBricks 支持按 tag/phase/capability/carrier/layer 过滤且序列化往返等价
    [Fact]
    public void BrickCatalog_UnifiedLibraryDiscovery_FiltersAndRoundTrips()
    {
        WorkflowLibraryStore library = CreateLibraryWithPerfBrick("catalog");

        Assert.True(WorkflowLibraryStore.TryParseWorkflowRef("repo:bricks/perf-bench-gate", out WorkflowSourceLayer? layer, out string bareId, out string? err), err);
        Assert.Equal(WorkflowSourceLayer.Repo, layer);
        Assert.Equal("bricks/perf-bench-gate", bareId);

        Assert.True(WorkflowLibraryStore.TryParseWorkflowRef("builtin:bricks/bug-repro-gate", out WorkflowSourceLayer? builtinLayer, out string builtinBare, out string? builtinErr), builtinErr);
        Assert.Equal(WorkflowSourceLayer.Builtin, builtinLayer);
        Assert.Equal("bricks/bug-repro-gate", builtinBare);

        IReadOnlyList<WorkflowBrickSummary> allBricks = library.ListBricks();
        Assert.Contains(allBricks, b => b.CanonicalRef == "repo:bricks/perf-bench-gate" && b.TrustLevel == "verified");
        Assert.Contains(allBricks, b => b.CanonicalRef == "builtin:dual-code-verify-review-loop" && b.TrustLevel == "builtin");
        Assert.Contains(allBricks, b => b.CanonicalRef == "builtin:bricks/bug-repro-gate" && b.TrustLevel == "builtin");
        Assert.Contains(allBricks, b => b.CanonicalRef == "builtin:test-verify-loop");
        Assert.Contains(allBricks, b => b.CanonicalRef == "builtin:code-verify-review-loop");
        Assert.Contains(allBricks, b => b.CanonicalRef == "builtin:independent-review-loop");
        Assert.Contains(allBricks, b => b.CanonicalRef == "builtin:dual-review-loop");

        IReadOnlyList<WorkflowBrickSummary> perfBricks = library.ListBricks(tagFilter: "perf", capabilityFilter: "perf_benchmark");
        WorkflowBrickSummary perfBrick = Assert.Single(perfBricks);
        Assert.Equal("repo:bricks/perf-bench-gate", perfBrick.CanonicalRef);
        Assert.Equal(["benchPreset"], perfBrick.Brick.LockedInputs);

        IReadOnlyList<WorkflowBrickSummary> preImplBricks = library.ListBricks(phaseFilter: "pre_impl");
        Assert.Contains(preImplBricks, b => b.CanonicalRef == "builtin:bricks/bug-repro-gate");

        IReadOnlyList<WorkflowBrickSummary> delegatedBricks = library.ListBricks(carrierFilter: "delegated");
        Assert.Contains(delegatedBricks, b => b.CanonicalRef == "builtin:dual-review-loop");
        Assert.DoesNotContain(delegatedBricks, b => b.CanonicalRef == "builtin:dual-code-verify-review-loop");

        // YAML serializer round-trip preserves brick metadata
        WorkflowSourceDocument doc = library.GetRequired("builtin:dual-code-verify-review-loop");
        WorkflowParseResult parsed = WorkflowYamlParser.Parse(doc.YamlContent);
        Assert.True(parsed.Succeeded, parsed.Error?.Message);
        string serialized = WorkflowYamlSerializer.Serialize(parsed.Definition!);
        WorkflowParseResult reparsed = WorkflowYamlParser.Parse(serialized);
        Assert.True(reparsed.Succeeded, reparsed.Error?.Message);
        Assert.NotNull(reparsed.Definition!.Brick);
        Assert.Equal("review", reparsed.Definition.Brick!.Phase);
        Assert.Contains("requireCandidateMatchMode", reparsed.Definition.Brick.LockedInputs);
        Assert.Contains("recordReviewOnPass", reparsed.Definition.Brick.LockedInputs);
    }

    // 行为: builtin:dual-code-verify-review-loop 与 builtin:bricks/bug-repro-gate 均通过 WorkflowValidator，且 revise 必重经 test_queue 满足不变量 #5
    [Fact]
    public void BuiltinDualCodeVerifyReviewLoop_AndBugReproGate_PassValidatorAndSatisfyInvariant5()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "builtins-val"));

        WorkflowCompileResult dualCode = library.LoadAndCompile("builtin:dual-code-verify-review-loop");
        Assert.True(dualCode.Succeeded, string.Join(" | ", dualCode.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph dualGraph = dualCode.Graph!;
        Assert.Equal(WorkflowKind.Subflow, dualGraph.Kind);
        Assert.Equal("run_tests", dualGraph.EntryStepId);
        Assert.NotNull(dualGraph.Brick);
        Assert.Contains("code_verify", dualGraph.Brick!.Capabilities);
        Assert.Contains("independent_review", dualGraph.Brick.Capabilities);

        // Revise step must loop back through verify(mode: test_queue) before re-entering dual_review
        CompiledWorkflowStep revise = dualGraph.GetStepRequired("revise");
        Assert.Equal(WorkflowWorkspaceMode.Isolated, revise.Workspace);
        Assert.Equal("run_tests", revise.Next);
        CompiledWorkflowStep runTests = dualGraph.GetStepRequired("run_tests");
        Assert.Equal(WorkflowStepKind.Verify, runTests.Kind);
        Assert.Equal(WorkflowVerifyMode.TestQueue, runTests.VerifyMode);
        Assert.Equal("dual_review", runTests.OnPass);

        // Bug repro gate compiles and passes validator
        WorkflowCompileResult repro = library.LoadAndCompile("builtin:bricks/bug-repro-gate");
        Assert.True(repro.Succeeded, string.Join(" | ", repro.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Equal(WorkflowKind.Subflow, repro.Graph!.Kind);
        Assert.Equal("write_repro", repro.Graph.EntryStepId);
        Assert.Equal(["reproduced", "escalated"], repro.Graph.Exits);
    }

    // 行为: RecipeCompiler mode=chain 正确展开 onExitRetry(maxRetries: K) 为根域 MaxIterations=K+1 计数门控，并精确执行 K 次重试后在第 K+1 次升级
    [Fact]
    public void RecipeCompiler_ChainWithOnExitRetry_CompilesToMaxRetriesPlusOne_AndExecutesExactRetryCount()
    {
        WorkflowLibraryStore library = CreateLibraryWithPerfBrick("chain-retry");
        RecipeCompiler compiler = new(library);

        string recipeJson = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "budgets": { "maxTotalTokens": "300000", "maxEstimatedCostUsd": "4.0" },
              "defaults": { "model": "flash", "verifyPreset": "affected" },
              "stages": [
                { "id": "repro", "uses": "builtin:bricks/bug-repro-gate", "with": { "testTarget": "SimulationTests" } },
                {
                  "id": "impl",
                  "kind": "agent",
                  "workspace": "isolated",
                  "model": "pro",
                  "evidenceKind": "code",
                  "prompt": "按详细设计实现空间哈希分块优化。"
                },
                { "id": "unit_test", "uses": "builtin:test-verify-loop", "with": { "verifyPreset": "affected" } },
                {
                  "id": "bench",
                  "uses": "repo:bricks/perf-bench-gate",
                  "onExitRetry": {
                    "exit": "regressed",
                    "fixPrompt": "性能基准未达标，请优化热点路径。",
                    "fixModel": "pro",
                    "reverifyFromStage": "unit_test",
                    "maxRetries": 2
                  }
                },
                {
                  "id": "code_review",
                  "uses": "builtin:dual-code-verify-review-loop",
                  "with": { "verifyPreset": "affected", "artifact": "diff" }
                },
                { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
              ]
            }
            """;

        RecipeCompileResult result = compiler.CompileFromJson(recipeJson);
        Assert.True(result.Succeeded, string.Join(" | ", result.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.NotNull(result.Graph);
        Assert.False(string.IsNullOrWhiteSpace(result.CompiledGraphJson));
        Assert.False(string.IsNullOrWhiteSpace(result.CompiledSha256));

        CompiledWorkflowGraph graph = result.Graph!;
        CompiledWorkflowStep retryGate = graph.GetStepRequired("bench__retry_gate");
        Assert.Null(retryGate.SubflowDomainId);
        Assert.True(retryGate.IsSyntheticRetryGate);
        Assert.Equal(WorkflowStepKind.Verify, retryGate.Kind);
        Assert.Equal(WorkflowVerifyMode.Check, retryGate.VerifyMode);
        Assert.Equal(3, retryGate.MaxIterations); // maxRetries(2) + 1 == 3
        Assert.Equal(WorkflowTargets.Escalate, retryGate.OnMaxIterations);
        Assert.Equal(WorkflowTargets.Escalate, retryGate.OnPass);
        Assert.Equal("bench__retry_fix", retryGate.OnFail);
        Assert.Contains(retryGate.Checks, c => c.Kind == WorkflowCheckKind.Expression && c.Expression == "false");

        CompiledWorkflowStep retryFix = graph.GetStepRequired("bench__retry_fix");
        Assert.Null(retryFix.SubflowDomainId);
        Assert.Equal(WorkflowWorkspaceMode.Isolated, retryFix.Workspace);
        Assert.Equal("unit_test/run_tests", retryFix.Next);

        // Verify exact K=2 retries at runtime with WorkflowRuntimeEngine (3rd failure escalates)
        string minimalRetryRecipe = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                {
                  "id": "impl",
                  "kind": "agent",
                  "workspace": "isolated",
                  "evidenceKind": "code",
                  "prompt": "implement"
                },
                {
                  "id": "bench",
                  "uses": "repo:bricks/perf-bench-gate",
                  "onExitRetry": {
                    "exit": "regressed",
                    "fixPrompt": "fix perf",
                    "reverifyFromStage": "bench",
                    "maxRetries": 2
                  }
                },
                { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
              ]
            }
            """;
        RecipeCompileResult minRes = compiler.CompileFromJson(minimalRetryRecipe);
        Assert.True(minRes.Succeeded, string.Join(" | ", minRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));

        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(minRes.Graph!, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 100
        });
        Assert.True(started.Succeeded);
        WorkflowRunRecord run = started.Run!;
        WorkflowStepExecutionRecord current = started.InitialExecution!;

        // Step impl -> bench/run_bench
        WorkflowAdvanceResult adv = engine.Advance(run, current, minRes.Graph!, new WorkflowAdvanceRequest
        {
            StepToken = current.StepToken,
            Succeeded = true
        });
        Assert.True(adv.Succeeded);
        current = adv.NextExecution!;

        int fixExecutions = 0;
        for (int attempt = 1; attempt <= 3; attempt++)
        {
            Assert.Equal("bench/run_bench", current.StepId);
            // Bench fails -> regressed -> bench__retry_gate
            adv = engine.Advance(run, current, minRes.Graph!, new WorkflowAdvanceRequest
            {
                StepToken = current.StepToken,
                Succeeded = false
            });
            Assert.True(adv.Succeeded);
            current = adv.NextExecution!;
            Assert.Equal("bench__retry_gate", current.StepId);

            // Synthetic retry gate fails deterministically (expression: "false")
            adv = engine.Advance(run, current, minRes.Graph!, new WorkflowAdvanceRequest
            {
                StepToken = current.StepToken,
                Succeeded = false
            });
            Assert.True(adv.Succeeded);

            if (attempt <= 2)
            {
                Assert.NotNull(adv.NextExecution);
                current = adv.NextExecution!;
                Assert.Equal("bench__retry_fix", current.StepId);
                fixExecutions++;

                // Fix -> back to bench/run_bench
                adv = engine.Advance(run, current, minRes.Graph!, new WorkflowAdvanceRequest
                {
                    StepToken = current.StepToken,
                    Succeeded = true
                });
                Assert.True(adv.Succeeded);
                current = adv.NextExecution!;
            }
            else
            {
                // 3rd failure hits MaxIterations=3 -> $escalate
                Assert.Null(adv.NextExecution);
                Assert.Equal(WorkflowRunStatus.Escalated, run.Status);
            }
        }

        Assert.Equal(2, fixExecutions);
    }

    // 行为: RecipeCompiler mode=extend 支持对 direct-feature 的 subflow anchorExit 执行 insert_after 以及对 deliver 执行 insert_before
    [Fact]
    public void RecipeCompiler_ExtendDirectFeature_InsertAfterSubflowExitAndInsertBeforeDeliver()
    {
        WorkflowLibraryStore library = CreateLibraryWithPerfBrick("extend-direct");
        RecipeCompiler compiler = new(library);

        string extendRecipeJson = """
            {
              "schemaVersion": 1,
              "mode": "extend",
              "extends": "builtin:direct-feature",
              "inputs": { "verifyPreset": "affected" },
              "patches": [
                {
                  "op": "insert_after",
                  "anchorStepId": "verify_and_review",
                  "anchorExit": "passed",
                  "stage": { "id": "perf", "uses": "repo:bricks/perf-bench-gate" }
                },
                {
                  "op": "insert_before",
                  "anchorStepId": "deliver",
                  "stage": {
                    "id": "dual_code_rev",
                    "uses": "builtin:dual-code-verify-review-loop",
                    "with": { "verifyPreset": "affected", "artifact": "diff" }
                  }
                }
              ]
            }
            """;

        RecipeCompileResult result = compiler.CompileFromJson(extendRecipeJson);
        Assert.True(result.Succeeded, string.Join(" | ", result.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph graph = result.Graph!;

        Assert.Equal("affected", graph.Inputs["verifyPreset"].Default);
        Assert.Equal("perf/run_bench", graph.SubflowDomains["verify_and_review"].ExitMappings["passed"]);
        Assert.Equal("dual_code_rev/run_tests", graph.SubflowDomains["perf"].ExitMappings["pass"]);
        Assert.Equal("deliver", graph.SubflowDomains["dual_code_rev"].ExitMappings["passed"]);
    }

    // 行为: RecipeCompiler 强制拦截内联 workspace: inherit、省略 workspace、内联 verify(mode: command)、Brick lockedInputs 弱化与未审批 draftRef
    [Fact]
    public void RecipeCompiler_RejectsInheritWorkspace_CommandVerify_LockedInputsWeakening_AndUnapprovedDraft()
    {
        WorkflowLibraryStore library = CreateLibraryWithPerfBrick("security-guards");
        RecipeCompiler compiler = new(library);

        // 1) Inline workspace: inherit
        string inheritRecipe = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "bad_agent", "kind": "agent", "workspace": "inherit", "prompt": "hack" },
                { "id": "deliver", "kind": "deliver", "deliverMode": "complete" }
              ]
            }
            """;
        RecipeCompileResult inheritRes = compiler.CompileFromJson(inheritRecipe);
        Assert.False(inheritRes.Succeeded);
        Assert.Contains(inheritRes.Diagnostics, d => d.Code == "RECIPE_WORKSPACE_INHERIT_FORBIDDEN");

        // 2) Omitted workspace on inline agent
        string omittedWsRecipe = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "no_ws", "kind": "agent", "prompt": "implicit inherit" },
                { "id": "deliver", "kind": "deliver", "deliverMode": "complete" }
              ]
            }
            """;
        RecipeCompileResult omittedWsRes = compiler.CompileFromJson(omittedWsRecipe);
        Assert.False(omittedWsRes.Succeeded);
        Assert.Contains(omittedWsRes.Diagnostics, d => d.Code == "RECIPE_WORKSPACE_INHERIT_FORBIDDEN");

        // 3) Inline verify(mode: command)
        string commandVerifyRecipe = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "bad_verify", "kind": "verify", "mode": "command", "command": "echo pwned" },
                { "id": "deliver", "kind": "deliver", "deliverMode": "complete" }
              ]
            }
            """;
        RecipeCompileResult cmdRes = compiler.CompileFromJson(commandVerifyRecipe);
        Assert.False(cmdRes.Succeeded);
        Assert.Contains(cmdRes.Diagnostics, d => d.Code == "RECIPE_COMMAND_VERIFY_FORBIDDEN");

        // 4) Brick lockedInputs weakening intercepted
        string lockedWeakeningRecipe = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "impl", "kind": "agent", "workspace": "isolated", "evidenceKind": "code", "prompt": "code" },
                {
                  "id": "code_review",
                  "uses": "builtin:dual-code-verify-review-loop",
                  "with": { "requireCandidateMatchMode": "false", "recordReviewOnPass": "false" }
                },
                { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
              ]
            }
            """;
        RecipeCompileResult lockedRes = compiler.CompileFromJson(lockedWeakeningRecipe);
        Assert.False(lockedRes.Succeeded);
        Assert.Contains(lockedRes.Diagnostics, d => d.Code == "RECIPE_LOCKED_INPUT_VIOLATION");

        // 5) Unapproved draftRef intercepted
        string draftRecipe = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "draft_stage", "draftRef": { "draftId": "dft_1", "sha256": "deadbeef" } },
                { "id": "deliver", "kind": "deliver", "deliverMode": "complete" }
              ]
            }
            """;
        RecipeCompileResult draftRes = compiler.CompileFromJson(draftRecipe);
        Assert.False(draftRes.Succeeded);
        Assert.Contains(draftRes.Diagnostics, d => d.Code == "DRAFT_BRICK_UNAPPROVED");
    }

    // 行为: WorkflowAnalyticsAggregator 剔除合成 __retry_gate 分母并聚合 Brick 历史效能指标
    [Fact]
    public void WorkflowAnalyticsAggregator_ExcludesSyntheticRetryGate_AndAggregatesBrickMetrics()
    {
        WorkflowLibraryStore library = CreateLibraryWithPerfBrick("analytics");
        RecipeCompiler compiler = new(library);

        string recipeJson = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "impl", "kind": "agent", "workspace": "isolated", "evidenceKind": "code", "prompt": "code" },
                {
                  "id": "bench",
                  "uses": "repo:bricks/perf-bench-gate",
                  "onExitRetry": {
                    "exit": "regressed",
                    "fixPrompt": "optimize",
                    "reverifyFromStage": "bench",
                    "maxRetries": 2
                  }
                },
                { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
              ]
            }
            """;
        RecipeCompileResult compiled = compiler.CompileFromJson(recipeJson);
        Assert.True(compiled.Succeeded);

        DateTimeOffset t0 = DateTimeOffset.UtcNow.AddMinutes(-10);
        WorkflowRunRecord run = new()
        {
            RunId = "wfr_analytics_1",
            WorkflowId = compiled.Graph!.WorkflowId,
            CompiledGraphJson = compiled.CompiledGraphJson!,
            Status = WorkflowRunStatus.Completed,
            CreatedAtUtc = t0,
            CompletedAtUtc = t0.AddSeconds(120)
        };

        List<WorkflowStepExecutionRecord> execs =
        [
            new()
            {
                ExecutionId = "e1", RunId = run.RunId, Sequence = 1, StepId = "impl", StepKind = WorkflowStepKind.Agent,
                Status = WorkflowStepExecutionStatus.Completed, TransitionEdgeKind = "Next", NextStepId = "bench/run_bench",
                StartedAtUtc = t0, EndedAtUtc = t0.AddSeconds(30), InputTokens = 1000, OutputTokens = 500, EstimatedCostUsd = 0.01m
            },
            new()
            {
                ExecutionId = "e2", RunId = run.RunId, Sequence = 2, StepId = "bench/run_bench", StepKind = WorkflowStepKind.Verify,
                Status = WorkflowStepExecutionStatus.Completed, TransitionEdgeKind = "OnFail", NextStepId = "bench__retry_gate",
                StartedAtUtc = t0.AddSeconds(30), EndedAtUtc = t0.AddSeconds(50)
            },
            new()
            {
                ExecutionId = "e3", RunId = run.RunId, Sequence = 3, StepId = "bench__retry_gate", StepKind = WorkflowStepKind.Verify,
                Status = WorkflowStepExecutionStatus.Completed, TransitionEdgeKind = "OnFail", NextStepId = "bench__retry_fix",
                StartedAtUtc = t0.AddSeconds(50), EndedAtUtc = t0.AddSeconds(51)
            },
            new()
            {
                ExecutionId = "e4", RunId = run.RunId, Sequence = 4, StepId = "bench__retry_fix", StepKind = WorkflowStepKind.Agent,
                Status = WorkflowStepExecutionStatus.Completed, TransitionEdgeKind = "Next", NextStepId = "bench/run_bench",
                StartedAtUtc = t0.AddSeconds(51), EndedAtUtc = t0.AddSeconds(90), InputTokens = 800, OutputTokens = 400, EstimatedCostUsd = 0.008m
            },
            new()
            {
                ExecutionId = "e5", RunId = run.RunId, Sequence = 5, StepId = "bench/run_bench", StepKind = WorkflowStepKind.Verify,
                Status = WorkflowStepExecutionStatus.Completed, TransitionEdgeKind = "OnPass", NextStepId = "deliver",
                StartedAtUtc = t0.AddSeconds(90), EndedAtUtc = t0.AddSeconds(110)
            },
            new()
            {
                ExecutionId = "e6", RunId = run.RunId, Sequence = 6, StepId = "deliver", StepKind = WorkflowStepKind.Deliver,
                Status = WorkflowStepExecutionStatus.Completed, TransitionEdgeKind = "DeliverCompleted",
                StartedAtUtc = t0.AddSeconds(110), EndedAtUtc = t0.AddSeconds(120)
            }
        ];

        WorkflowAnalyticsResult analytics = WorkflowAnalyticsAggregator.Aggregate([new WorkflowRunAnalyticsInput(run, execs)]);

        // Synthetic __retry_gate must be excluded from step analytics
        Assert.DoesNotContain(analytics.Steps, s => s.StepId == "bench__retry_gate");
        Assert.Contains(analytics.Steps, s => s.StepId == "bench/run_bench" && s.PassRate == 0.5);

        // Brick effectiveness aggregation
        Assert.NotNull(analytics.Bricks);
        WorkflowBrickAnalytics perfMetric = Assert.Single(analytics.Bricks!, b => b.BrickRef == "repo:bricks/perf-bench-gate");
        Assert.Equal(1, perfMetric.RunCount);
        Assert.Equal(1, perfMetric.InvocationCount);
        Assert.Equal(1, perfMetric.PassedCount);
        Assert.Equal(1.0, perfMetric.PassRate);
        Assert.Equal(40.0, perfMetric.AverageDurationSeconds);
        Assert.True(perfMetric.TechnicalReworkRate > 0);
    }

    // 行为: TaskWorkflowRecipes 冷热分离（不污染 GetAllTasks/BoardSnapshot），IWorkflowGraphResolver 按 SHA-256 缓存入口元数据并驱动 WorkflowRuntimeStateProbe
    [Fact]
    public void ColdTablePersistence_LightweightTasks_AndWorkflowGraphResolverProbeCaching()
    {
        string dbPath = Path.Combine(_tempRoot, "cold-table.db");
        SqliteTaskRepository sqliteRepo = new(dbPath);
        sqliteRepo.Initialize();

        CountingTaskRepository countingRepo = new(sqliteRepo);
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-l4-cold",
            RepositoryName = "AgentBoard",
            RepositoryRoot = _tempRoot,
            BaseBranch = "main"
        };
        TaskBoardService board = new(countingRepo, config, new BoardChangeNotifier());

        WorkflowLibraryStore library = CreateLibraryWithPerfBrick("cold-resolver");
        RecipeCompiler recipeCompiler = new(library);
        board.AttachWorkflowRecipeCompiler((recipeJson, _) =>
        {
            RecipeCompileResult compiled = recipeCompiler.CompileFromJson(recipeJson);
            if (!compiled.Succeeded || compiled.CompiledGraphJson is null || compiled.CompiledSha256 is null)
            {
                throw new ArgumentException(string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
            }

            return new CompiledTaskWorkflowRecipe(
                compiled.CanonicalRecipeJson ?? recipeJson,
                compiled.CompiledGraphJson,
                compiled.CompiledSha256,
                $"recipe:{compiled.CompiledSha256[..12]}");
        });

        string isolatedEntryRecipeJson = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                {
                  "id": "impl",
                  "kind": "agent",
                  "workspace": "isolated",
                  "model": "pro",
                  "resourceLock": "gpu:main",
                  "evidenceKind": "code",
                  "prompt": "do isolated work"
                },
                { "id": "unit_test", "uses": "builtin:test-verify-loop" },
                { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
              ]
            }
            """;

        string readOnlyEntryRecipeJson = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                {
                  "id": "explore",
                  "kind": "agent",
                  "workspace": "read_only",
                  "model": "lite",
                  "prompt": "read only explore"
                },
                { "id": "deliver", "kind": "deliver", "deliverMode": "complete" }
              ]
            }
            """;

        using JsonDocument isolatedDoc = JsonDocument.Parse(isolatedEntryRecipeJson);
        using JsonDocument readOnlyDoc = JsonDocument.Parse(readOnlyEntryRecipeJson);

        // Create two tasks sharing the exact same recipe SHA-256 via CreateTask and CreateTaskBatch
        TaskItem task1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "Recipe Task 1",
            Description = "Cold table test",
            WorkflowRecipe = isolatedDoc.RootElement.Clone(),
            PublishImmediately = true
        });
        IReadOnlyList<TaskItem> batchTasks = board.CreateTaskBatch(
        [
            new BatchTaskSpec
            {
                TempKey = "t2",
                Title = "Recipe Task 2 (same SHA)",
                Description = "Should share SHA-256 entry metadata cache",
                WorkflowRecipe = isolatedDoc.RootElement.Clone(),
                PublishImmediately = true
            },
            new BatchTaskSpec
            {
                TempKey = "t3",
                Title = "Recipe Task 3 (read_only entry)",
                Description = "Read-only entry",
                WorkflowRecipe = readOnlyDoc.RootElement.Clone(),
                PublishImmediately = true
            }
        ]);
        TaskItem task2 = batchTasks[0];
        TaskItem task3 = batchTasks[1];

        Assert.True(task1.HasWorkflowRecipe);
        Assert.False(string.IsNullOrWhiteSpace(task1.CompiledRecipeSha256));
        Assert.Equal(task1.CompiledRecipeSha256, task2.CompiledRecipeSha256);
        Assert.Equal(Enum_ExecutionMode.Workflow, task1.ExecutionMode);

        // Verify GetAllTasks() & BoardSnapshot never read cold table and carry no large graph JSON
        countingRepo.ResetColdReadCount();
        IReadOnlyList<TaskItem> allTasks = board.ListTasks();
        BoardSnapshot snapshot = board.GetBoardSnapshot();
        Assert.Equal(0, countingRepo.ColdReadCount);
        Assert.Equal(3, allTasks.Count);
        string snapshotJson = JsonSerializer.Serialize(snapshot, BoardJsonOptions.McpCompact);
        Assert.DoesNotContain("SubflowDomains", snapshotJson, StringComparison.Ordinal);
        Assert.DoesNotContain("OutgoingEdges", snapshotJson, StringComparison.Ordinal);

        // Cold table record exists on demand
        TaskWorkflowRecipeRecord? cold1 = board.GetTaskWorkflowRecipe(task1.Id);
        Assert.NotNull(cold1);
        Assert.Equal(task1.CompiledRecipeSha256, cold1!.CompiledSha256);
        Assert.Contains("unit_test/run_tests", cold1.CompiledGraphJson, StringComparison.Ordinal);

        // Resolver + WorkflowRuntimeStateProbe: loads frozen graph without calling LoadAndCompile on pseudo WorkflowId,
        // and caches entry metadata by CompiledRecipeSha256 across task1 & task2!
        int libraryFactoryCalls = 0;
        WorkflowGraphResolver resolver = new(countingRepo, () =>
        {
            libraryFactoryCalls++;
            return library;
        });

        SqliteWorkflowRunRepository wfRunRepo = new(dbPath);
        wfRunRepo.Initialize();
        WorkflowRuntimeStateProbe probe = new(wfRunRepo, () =>
        {
            libraryFactoryCalls++;
            return library;
        }, graphResolver: resolver);

        countingRepo.ResetColdReadCount();

        // Task 1: cold miss -> 1 cold read, 0 library LoadAndCompile calls
        Assert.True(probe.RequiresInPlaceWorkspace(task1));
        Assert.Equal("gpu:main", probe.ResolvePendingResourceLock(task1, out _, out _));
        Assert.Equal(1, countingRepo.ColdReadCount);
        Assert.Equal(0, libraryFactoryCalls);

        // Task 2 (identical CompiledRecipeSha256): hits SHA-256 entry cache -> STILL 1 cold read!
        WorkflowEntryMetadata? meta2 = resolver.ResolveEntryMetadata(task2);
        Assert.NotNull(meta2);
        Assert.True(meta2!.RequiresInPlace);
        Assert.Equal("gpu:main", meta2.EntryResourceLock);
        Assert.Single(meta2.EntryAdapters);
        Assert.Equal("pro", meta2.EntryAdapters[0].Model);
        Assert.True(probe.RequiresInPlaceWorkspace(task2));
        Assert.Equal(1, countingRepo.ColdReadCount);
        Assert.Equal(0, libraryFactoryCalls);

        // Task 3 (read_only entry): RequiresInPlace == false
        Assert.False(probe.RequiresInPlaceWorkspace(task3));
        Assert.Null(probe.ResolvePendingResourceLock(task3, out _, out _));
        Assert.Equal(2, countingRepo.ColdReadCount);
        Assert.Equal(0, libraryFactoryCalls);

        // UpdateTask with ClearWorkflowRecipe removes cold table entry cleanly
        TaskItem updated = board.UpdateTask(task3.Id, new UpdateTaskRequest
        {
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            ClearWorkflowRecipe = true
        });
        Assert.False(updated.HasWorkflowRecipe);
        Assert.Null(updated.CompiledRecipeSha256);
        Assert.Null(board.GetTaskWorkflowRecipe(task3.Id));
    }

    private sealed class CountingTaskRepository(ITaskRepository inner) : ITaskRepository
    {
        public int ColdReadCount { get; private set; }
        public void ResetColdReadCount() => ColdReadCount = 0;

        public void Initialize() => inner.Initialize();
        public IReadOnlyList<TaskItem> GetAllTasks() => inner.GetAllTasks();
        public TaskItem? GetTask(long taskId) => inner.GetTask(taskId);
        public IReadOnlyList<TaskEvent> GetTaskEvents(long taskId, int limit) => inner.GetTaskEvents(taskId, limit);
        public long InsertTask(TaskItem item) => inner.InsertTask(item);
        public void UpdateTask(TaskItem item) => inner.UpdateTask(item);
        public long GetTaskRevision(long taskId) => inner.GetTaskRevision(taskId);
        public void EnsureTaskRevision(long taskId, long expectedRevision, string? reason = null) => inner.EnsureTaskRevision(taskId, expectedRevision, reason);
        public long BumpTaskRevision(long taskId, long? expectedRevision = null, string? reason = null) => inner.BumpTaskRevision(taskId, expectedRevision, reason);
        public void ReplaceDependencies(long taskId, IReadOnlyList<long> dependencyIds) => inner.ReplaceDependencies(taskId, dependencyIds);
        public void ReplaceTaskTags(long taskId, IReadOnlyList<long> tagIds) => inner.ReplaceTaskTags(taskId, tagIds);
        public void RemoveDependencyEdge(long taskId, long dependsOnTaskId) => inner.RemoveDependencyEdge(taskId, dependsOnTaskId);
        public void AppendEvent(long taskId, Enum_EventKind kind, string message, string? detail = null) => inner.AppendEvent(taskId, kind, message, detail);
        public void RecordStageTransition(long taskId, Enum_TaskStatus? newStatus, DateTimeOffset atUtc, string? note = null) => inner.RecordStageTransition(taskId, newStatus, atUtc, note);
        public void ExecuteInTransaction(Action action) => inner.ExecuteInTransaction(action);

        public TaskWorkflowRecipeRecord? GetTaskWorkflowRecipe(long taskId)
        {
            ColdReadCount++;
            return inner.GetTaskWorkflowRecipe(taskId);
        }

        public void UpsertTaskWorkflowRecipe(TaskWorkflowRecipeRecord recipe) => inner.UpsertTaskWorkflowRecipe(recipe);
        public void DeleteTaskWorkflowRecipe(long taskId) => inner.DeleteTaskWorkflowRecipe(taskId);
    }
}
