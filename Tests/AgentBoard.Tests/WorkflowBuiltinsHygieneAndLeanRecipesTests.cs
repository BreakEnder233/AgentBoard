using AgentBoard.Core.Configuration;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Tests;

public sealed class WorkflowBuiltinsHygieneAndLeanRecipesTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowBuiltinsHygieneAndLeanRecipesTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "agentboard-builtins-lean-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: 全部内置工作流 YAML 的 session: fresh / 独立评审步严禁硬编码 {{harness.auditSubagentGuidance}}，且全量通过 WorkflowCompiler + WorkflowValidator 零错误
    [Fact]
    public void AllBuiltins_HaveZeroHardcodedAuditSubagentGuidance_AndPassCompileAndValidator()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-hygiene"));
        IReadOnlyList<WorkflowLibrarySummary> builtins = library.List(layerFilter: WorkflowSourceLayer.Builtin, includeShadowed: true);
        Assert.True(builtins.Count >= 16, $"预期至少 16 套内置模板，实际 {builtins.Count} 套。");

        foreach (WorkflowLibrarySummary summary in builtins)
        {
            Assert.True(library.TryGet(summary.CanonicalRef, out WorkflowSourceDocument? doc, out _));
            Assert.NotNull(doc);
            Assert.DoesNotContain(
                "{{harness.auditSubagentGuidance}}",
                doc!.YamlContent,
                StringComparison.Ordinal);
            Assert.DoesNotContain(
                "{{task.description}}",
                doc.YamlContent,
                StringComparison.Ordinal);
            Assert.DoesNotContain(
                "@lessons.json",
                doc.YamlContent,
                StringComparison.Ordinal);

            WorkflowCompileResult compiled = library.LoadAndCompile(summary.CanonicalRef);
            Assert.True(
                compiled.Succeeded,
                $"{summary.CanonicalRef} 编译失败：{FormatDiagnostics(compiled.Diagnostics)}");
            Assert.NotNull(compiled.Graph);
            Assert.DoesNotContain(compiled.Diagnostics, d => !d.IsWarning);

            IReadOnlyList<WorkflowDiagnostic> valDiags = WorkflowValidator.Validate(compiled.Graph!);
            Assert.DoesNotContain(valDiags, d => !d.IsWarning);

            WorkflowPolicyEvaluationResult policyEval = WorkflowPolicyEvaluator.EvaluateGraph(
                compiled.Graph!,
                new WorkflowPolicyContext
                {
                    Config = new BoardProjectConfig { RepositoryId = "repo-hygiene", RepositoryName = "repo-hygiene" },
                    Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                    DefaultModel = "pro"
                });
            Assert.True(
                policyEval.Passed,
                $"{summary.CanonicalRef} 默认策略评估失败：{string.Join(" | ", policyEval.Violations.Select(v => $"{v.Code}:{v.Message}"))}");

            foreach (CompiledWorkflowStep step in compiled.Graph!.Steps)
            {
                Assert.DoesNotContain("{{task.description}}", step.Prompt ?? string.Empty, StringComparison.Ordinal);

                if (step.Session == WorkflowSessionMode.Fresh || step.EvidenceKind == WorkflowEvidenceKind.Review)
                {
                    Assert.DoesNotContain(
                        "{{harness.auditSubagentGuidance}}",
                        step.Prompt ?? string.Empty,
                        StringComparison.Ordinal);
                }

                foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
                {
                    Assert.DoesNotContain("{{task.description}}", branch.Prompt ?? string.Empty, StringComparison.Ordinal);

                    if (branch.Session == WorkflowSessionMode.Fresh || branch.EvidenceKind == WorkflowEvidenceKind.Review)
                    {
                        Assert.DoesNotContain(
                            "{{harness.auditSubagentGuidance}}",
                            branch.Prompt ?? string.Empty,
                            StringComparison.Ordinal);
                    }
                }
            }
        }

        // 核验 5 份评审内置工作流的角色槽隔离与增量 Diff / 有界轮次契约
        CompiledWorkflowGraph indepReview = library.LoadAndCompile("builtin:independent-review-loop").Graph!;
        Assert.Equal(WorkflowWorkspaceMode.ReadOnly, indepReview.GetStepRequired("review").Workspace);
        Assert.Equal(WorkflowSessionMode.Reuse, indepReview.GetStepRequired("review").Session);
        Assert.Equal("independent-review-loop:reviewer", indepReview.GetStepRequired("review").SessionKey);
        Assert.Equal("author", indepReview.GetStepRequired("fix").SessionKey);
        Assert.Equal(3, indepReview.GetStepRequired("verdict_gate").MaxIterations);
        Assert.True(indepReview.GetStepRequired("verdict_gate").AutoConvergeAtMaxIterations);

        CompiledWorkflowGraph codeVerifyReview = library.LoadAndCompile("builtin:code-verify-review-loop").Graph!;
        Assert.Equal(WorkflowSessionMode.Reuse, codeVerifyReview.GetStepRequired("review").Session);
        Assert.Equal("code-verify-review-loop:reviewer", codeVerifyReview.GetStepRequired("review").SessionKey);
        Assert.Equal(WorkflowDiffMode.SinceLastReview, codeVerifyReview.GetStepRequired("review").IncludeDiff);
        Assert.Equal("author", codeVerifyReview.GetStepRequired("fix_tests").SessionKey);
        Assert.Equal("author", codeVerifyReview.GetStepRequired("fix_review").SessionKey);
        Assert.Equal(3, codeVerifyReview.GetStepRequired("verdict_gate").MaxIterations);
        Assert.True(codeVerifyReview.GetStepRequired("verdict_gate").AutoConvergeAtMaxIterations);

        CompiledWorkflowGraph parentCodefix = library.LoadAndCompile("builtin:parent-wrapup-audit-codefix").Graph!;
        Assert.Equal(WorkflowSessionMode.Reuse, parentCodefix.GetStepRequired("audit_review").Session);
        Assert.Equal("audit_reviewer", parentCodefix.GetStepRequired("audit_review").SessionKey);
        Assert.Equal("author", parentCodefix.GetStepRequired("fix_in_isolated_worktree").SessionKey);
        Assert.True(string.IsNullOrWhiteSpace(parentCodefix.GetStepRequired("record_audit_consensus").SessionKey));

        CompiledWorkflowGraph planReviewImpl = library.LoadAndCompile("builtin:plan-review-implement").Graph!;
        Assert.Equal("author", planReviewImpl.GetStepRequired("explore").SessionKey);
        Assert.Equal("author", planReviewImpl.GetStepRequired("draft_plan").SessionKey);
        Assert.Equal("author", planReviewImpl.GetStepRequired("implement").SessionKey);
        Assert.Equal("plan_review:reviewer", planReviewImpl.GetStepRequired("plan_review/review").SessionKey);
        Assert.Equal("verify_and_review:reviewer", planReviewImpl.GetStepRequired("verify_and_review/review").SessionKey);

        CompiledWorkflowGraph quickBugfix = library.LoadAndCompile("builtin:quick-bugfix").Graph!;
        Assert.Equal("author", quickBugfix.GetStepRequired("reproduce").SessionKey);
        Assert.Equal("author", quickBugfix.GetStepRequired("fix").SessionKey);
        Assert.Equal(WorkflowWorkspaceMode.Isolated, quickBugfix.GetStepRequired("self_review").Workspace);
        Assert.Equal("author", quickBugfix.GetStepRequired("fix_merge_conflict").SessionKey);

        // [P0-3] dual-review-loop 严格定位于只读方案/文档双审，revise 必须为 read_only 且不含代码工作区修复矛盾措辞
        CompiledWorkflowGraph dualPlanReview = library.LoadAndCompile("builtin:dual-review-loop").Graph!;
        Assert.Contains("dual-code-verify-review-loop", dualPlanReview.Description ?? string.Empty, StringComparison.Ordinal);
        CompiledWorkflowStep dualRevise = dualPlanReview.GetStepRequired("revise");
        Assert.Equal(WorkflowWorkspaceMode.ReadOnly, dualRevise.Workspace);
        Assert.Equal("author", dualRevise.SessionKey);
        Assert.Contains("agentboard file write", dualRevise.Prompt ?? string.Empty, StringComparison.Ordinal);
        Assert.DoesNotContain("代码隔离工作区", dualRevise.Prompt ?? string.Empty, StringComparison.Ordinal);
        Assert.DoesNotContain("代码工作区修复", dualRevise.Prompt ?? string.Empty, StringComparison.Ordinal);
    }

    // 行为: 标杆配方一 lean-rootcause-fix 须编译零错误、校验零错误，并仿真走通 diagnose_repro -> implement_fix -> verify_and_review(单审+增量Diff) -> deliver
    [Fact]
    public void LeanRecipe1_RootcauseFix_CompilesValidatesAndSimulatesEndToEnd()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-lean1"));
        RecipeCompiler recipeCompiler = new(library);

        const string recipeJson = """
            {
              "schemaVersion": 1,
              "id": "lean-rootcause-fix",
              "name": "轻量根因调查与修复闭环",
              "mode": "chain",
              "maxTotalSteps": 30,
              "defaults": {
                "maxSlotReuseTurns": 4
              },
              "stages": [
                {
                  "id": "diagnose_repro",
                  "title": "隔离复现与根因锁定",
                  "kind": "agent",
                  "workspace": "isolated",
                  "session": "reuse",
                  "sessionKey": "author",
                  "evidenceKind": "artifact",
                  "prompt": "在隔离工作区内构造确定性复现测试/采样锁定根因，将精简定位报告（<= 4 KB，含根因锚点与最小修复方案）写入 repro-rootcause.md。",
                  "outputs": [{ "path": "repro-rootcause.md", "required": true, "role": "repro" }]
                },
                {
                  "id": "implement_fix",
                  "title": "最小根因修复与回归测试",
                  "kind": "agent",
                  "workspace": "isolated",
                  "session": "reuse",
                  "sessionKey": "author",
                  "evidenceKind": "code",
                  "prompt": "基于 repro-rootcause.md 实施最小精确修复并补齐确定性回归测试；严禁删减或放宽旧测试断言。"
                },
                {
                  "id": "verify_and_review",
                  "title": "编译测试先行 + 增量独立评审",
                  "uses": "builtin:dual-code-verify-review-loop",
                  "with": {
                    "verifyPreset": "affected",
                    "reviewMode": "single",
                    "maxReviewRounds": "2",
                    "includeDiff": "since_last_review",
                    "autoConvergeAtMaxIterations": "true"
                  }
                },
                {
                  "id": "deliver",
                  "title": "自动合并交付",
                  "kind": "deliver",
                  "deliverMode": "auto"
                }
              ]
            }
            """;

        RecipeCompileResult compiled = recipeCompiler.CompileFromJson(recipeJson);
        Assert.True(compiled.Succeeded, FormatDiagnostics(compiled.Diagnostics));
        Assert.NotNull(compiled.Graph);
        Assert.DoesNotContain(compiled.Diagnostics, d => !d.IsWarning);

        CompiledWorkflowGraph graph = compiled.Graph!;
        IReadOnlyList<WorkflowDiagnostic> valDiags = WorkflowValidator.Validate(graph);
        Assert.DoesNotContain(valDiags, d => !d.IsWarning);

        // 角色槽复用与独立评审隔离检查
        Assert.Equal("author", graph.GetStepRequired("diagnose_repro").SessionKey);
        Assert.Equal("author", graph.GetStepRequired("implement_fix").SessionKey);
        Assert.Equal("author", graph.GetStepRequired("verify_and_review/fix_tests").SessionKey);
        Assert.Equal("author", graph.GetStepRequired("verify_and_review/revise").SessionKey);
        Assert.Equal(4, graph.GetStepRequired("diagnose_repro").MaxSlotReuseTurns);
        Assert.Equal("verify_and_review:reviewer_a", graph.FindBranch("verify_and_review/dual_review/reviewer_a")?.SessionKey);
        Assert.Equal("verify_and_review:reviewer_b", graph.FindBranch("verify_and_review/dual_review/reviewer_b")?.SessionKey);
        Assert.Equal("verify_and_review:reviewer_single", graph.FindBranch("verify_and_review/dual_review/reviewer_single")?.SessionKey);

        // BindAndFreeze 冻结检查
        WorkflowSkillBindResult bound = WorkflowDynamicSkillBinder.BindAndFreeze(graph, new Dictionary<string, string>(StringComparer.Ordinal));
        Assert.True(bound.Succeeded, FormatDiagnostics(bound.Diagnostics));
        CompiledWorkflowStep gate = bound.Graph!.GetStepRequired("verify_and_review/verdict_gate");
        Assert.Equal(2, gate.MaxIterations);
        Assert.True(gate.AutoConvergeAtMaxIterations);
        Assert.Equal(WorkflowDiffMode.SinceLastReview, bound.Graph.FindBranch("verify_and_review/dual_review/reviewer_single")?.IncludeDiff);

        // WorkflowSimulator 全链路仿真验收
        WorkflowSimulationResult sim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound
        });

        Assert.True(sim.Succeeded, FormatDiagnostics(sim.Diagnostics));
        Assert.Equal(WorkflowRunStatus.Completed, sim.FinalStatus);
        List<string> executedIds = sim.Steps.Select(s => s.StepId).ToList();
        Assert.Contains("diagnose_repro", executedIds);
        Assert.Contains("implement_fix", executedIds);
        Assert.Contains("verify_and_review/run_tests", executedIds);
        Assert.Contains("verify_and_review/dual_review/reviewer_single", executedIds);
        Assert.Contains("verify_and_review/verdict_gate", executedIds);
        Assert.Contains("deliver", executedIds);

        // single 模式下执行综合 reviewer_single，严禁执行 reviewer_a 或 reviewer_b
        Assert.DoesNotContain("verify_and_review/dual_review/reviewer_a", executedIds);
        Assert.DoesNotContain("verify_and_review/dual_review/reviewer_b", executedIds);
        Assert.True(
            executedIds.IndexOf("diagnose_repro") < executedIds.IndexOf("implement_fix")
            && executedIds.IndexOf("implement_fix") < executedIds.IndexOf("verify_and_review/run_tests")
            && executedIds.IndexOf("verify_and_review/run_tests") < executedIds.IndexOf("verify_and_review/dual_review/reviewer_single")
            && executedIds.IndexOf("verify_and_review/verdict_gate") < executedIds.IndexOf("deliver"),
            $"步骤执行顺序异常：{string.Join(" -> ", executedIds)}");
    }

    // 行为: 标杆配方二 lean-perf-opt（replace_step 原地替换 benchmark_atomic 且 exits.regressed=revert_round_finish）
    // 须零 DELIVER_WITHOUT_REVERIFICATION、零 RECIPE_DANGLING_STEP_REF、零基准双跑，并仿真走通正常交付与退化回滚重验两条路径
    [Fact]
    public void LeanRecipe2_PerfOpt_CompilesValidatesZeroDoubleBench_AndSimulatesPassAndRegressedPaths()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-lean2"));
        RecipeCompiler recipeCompiler = new(library);

        const string recipeJson = """
            {
              "schemaVersion": 1,
              "id": "lean-perf-opt",
              "name": "轻量化受控性能调优流",
              "mode": "extend",
              "extends": "builtin:autonomous-opt-loop",
              "overrideInputs": {
                "planReviewMode": "single",
                "maxPlanReviewRounds": "2",
                "codeReviewMode": "dual",
                "maxCodeReviewRounds": "3",
                "requirePlanApproval": "false"
              },
              "patches": [
                {
                  "op": "replace_step",
                  "anchorStepId": "benchmark_atomic",
                  "stage": {
                    "id": "benchmark_atomic",
                    "title": "独占宿主受信任性能基准门禁",
                    "uses": "builtin:bricks/perf-bench-gate",
                    "with": {
                      "resourceLock": "host-cpu-bench"
                    },
                    "exits": {
                      "passed": "archive_round",
                      "regressed": "revert_round_finish",
                      "escalated": "$escalate"
                    }
                  }
                }
              ]
            }
            """;

        RecipeCompileResult compiled = recipeCompiler.CompileFromJson(recipeJson);
        Assert.True(compiled.Succeeded, FormatDiagnostics(compiled.Diagnostics));
        Assert.NotNull(compiled.Graph);
        Assert.DoesNotContain(compiled.Diagnostics, d => !d.IsWarning);

        CompiledWorkflowGraph graph = compiled.Graph!;
        IReadOnlyList<WorkflowDiagnostic> valDiags = WorkflowValidator.Validate(graph);
        Assert.DoesNotContain(valDiags, d => !d.IsWarning);
        Assert.DoesNotContain(valDiags, d => d.Code == "DELIVER_WITHOUT_REVERIFICATION");
        Assert.DoesNotContain(compiled.Diagnostics, d => d.Code == "RECIPE_DANGLING_STEP_REF");

        // 零基准双跑校验：原 benchmark_atomic 叶子步骤已被 perf-bench-gate 子流程原地替换
        Assert.Null(graph.FindStep("benchmark_atomic"));
        Assert.NotNull(graph.FindStep("benchmark_atomic/run_perf_benchmark"));
        CompiledWorkflowStep perfGate = graph.GetStepRequired("benchmark_atomic/verify_perf_gate");
        Assert.Equal("archive_round", perfGate.OnPass);
        Assert.Equal("revert_round_finish", perfGate.OnFail);
        Assert.Equal("benchmark_atomic/run_perf_benchmark", graph.GetStepRequired("code_review/verdict_gate").OnPass);
        Assert.Equal(1, graph.Steps.Count(s => s.Id.Contains("benchmark", StringComparison.Ordinal) && s.Kind == WorkflowStepKind.Agent));

        // 路径 A：基准达标 -> archive_round -> pareto_decide(keep_finish) -> deliver
        WorkflowSimulationResult passSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>(StringComparer.Ordinal)
            {
                ["pareto_decide"] =
                [
                    new WorkflowScriptedOutcome { BranchName = "keep_finish", Summary = "单轮达标 +18%，收官交付" }
                ]
            }
        });

        Assert.True(passSim.Succeeded, FormatDiagnostics(passSim.Diagnostics));
        Assert.Equal(WorkflowRunStatus.Completed, passSim.FinalStatus);
        Assert.Equal(1, passSim.Steps.Count(s => s.StepId == "benchmark_atomic/run_perf_benchmark"));
        Assert.Contains(passSim.Steps, s => s.StepId == "plan_review/dual_review/reviewer_single");
        Assert.DoesNotContain(passSim.Steps, s => s.StepId == "plan_review/dual_review/reviewer_a");
        Assert.DoesNotContain(passSim.Steps, s => s.StepId == "plan_review/dual_review/reviewer_b");
        Assert.Contains(passSim.Steps, s => s.StepId == "code_review/run_tests");
        Assert.Contains(passSim.Steps, s => s.StepId == "code_review/dual_review/reviewer_a");
        Assert.Contains(passSim.Steps, s => s.StepId == "code_review/dual_review/reviewer_b");
        Assert.DoesNotContain(passSim.Steps, s => s.StepId == "code_review/dual_review/reviewer_single");
        Assert.Contains(passSim.Steps, s => s.StepId == "archive_round");
        Assert.Contains(passSim.Steps, s => s.StepId == "deliver");

        // 路径 B：基准退化 -> revert_round_finish -> verify_final(test_queue) -> check_net_changes -> final_hygiene -> deliver
        WorkflowSimulationResult regressedSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>(StringComparer.Ordinal)
            {
                ["benchmark_atomic/verify_perf_gate"] =
                [
                    new WorkflowScriptedOutcome { Succeeded = false, Verdict = "REGRESSED", Summary = "P95 退化 +6%" }
                ]
            }
        });

        Assert.True(regressedSim.Succeeded, FormatDiagnostics(regressedSim.Diagnostics));
        Assert.Equal(WorkflowRunStatus.Completed, regressedSim.FinalStatus);
        List<string> regressedIds = regressedSim.Steps.Select(s => s.StepId).ToList();
        Assert.Contains("revert_round_finish", regressedIds);
        Assert.Contains("verify_final", regressedIds);
        Assert.Contains("deliver", regressedIds);
        Assert.True(
            regressedIds.IndexOf("revert_round_finish") < regressedIds.IndexOf("verify_final")
            && regressedIds.IndexOf("verify_final") < regressedIds.IndexOf("deliver"),
            $"退化回滚路径未按 revert_round_finish -> verify_final -> deliver 顺序执行：{string.Join(" -> ", regressedIds)}");

        // 反例防线：若误将 regressed 直连 archive_round，WorkflowValidator 必须拦截 DELIVER_WITHOUT_REVERIFICATION
        string unsafeRegressedJson = recipeJson.Replace(
            "\"regressed\": \"revert_round_finish\"",
            "\"regressed\": \"archive_round\"",
            StringComparison.Ordinal);
        RecipeCompileResult unsafeCompiled = recipeCompiler.CompileFromJson(unsafeRegressedJson);
        Assert.False(unsafeCompiled.Succeeded);
        Assert.Contains(unsafeCompiled.Diagnostics, d => d.Code == "DELIVER_WITHOUT_REVERIFICATION");
    }

    // 行为: dual-code-verify-review-loop 与 dual-review-loop 在 reviewMode=single 与 dual 下均编译/校验/策略/门禁/仿真通过，
    // 且 single 模式默认绑定 pro 模型 + 规范/并发/状态一致性/性能退化综合维度，彻底消除 flash 规范单审盲区
    [Theory]
    [InlineData("builtin:dual-code-verify-review-loop")]
    [InlineData("builtin:dual-review-loop")]
    public void DualReviewLoops_SingleAndDualModes_BindProComprehensiveSingleReviewerAndPassGuards(string builtinRef)
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-review-modes-" + Guid.NewGuid().ToString("N")));
        WorkflowCompileResult compiled = library.LoadAndCompile(builtinRef);
        Assert.True(compiled.Succeeded, FormatDiagnostics(compiled.Diagnostics));
        CompiledWorkflowGraph graph = compiled.Graph!;
        Assert.DoesNotContain(WorkflowValidator.Validate(graph), d => !d.IsWarning);

        Assert.True(graph.Inputs.TryGetValue("singleReviewerModel", out WorkflowInputSpec? singleModelInput));
        Assert.Equal("pro", singleModelInput!.Default);

        CompiledWorkflowParallelBranch revA = graph.FindBranch("dual_review/reviewer_a")!;
        CompiledWorkflowParallelBranch revB = graph.FindBranch("dual_review/reviewer_b")!;
        CompiledWorkflowParallelBranch revSingle = graph.FindBranch("dual_review/reviewer_single")!;
        Assert.Equal("{{inputs.reviewMode}} == dual", revA.When);
        Assert.Equal("{{inputs.reviewMode}} == dual", revB.When);
        Assert.Equal("{{inputs.reviewMode}} == single", revSingle.When);
        Assert.Equal("{{inputs.singleReviewerModel}}", revSingle.Model);
        Assert.Contains("并发可见性", revSingle.Prompt, StringComparison.Ordinal);
        Assert.Contains("状态一致性", revSingle.Prompt, StringComparison.Ordinal);
        Assert.Contains("性能退化", revSingle.Prompt, StringComparison.Ordinal);
        Assert.Contains("规范一致性", revSingle.Prompt, StringComparison.Ordinal);
        Assert.Contains("-single.md", revSingle.Prompt, StringComparison.Ordinal);

        Dictionary<string, string> singleInputs = new(StringComparer.Ordinal)
        {
            ["artifact"] = "plan.md",
            ["reviewMode"] = "single"
        };
        Dictionary<string, string> dualInputs = new(StringComparer.Ordinal)
        {
            ["artifact"] = "plan.md",
            ["reviewMode"] = "dual"
        };

        // 1) single 模式仿真：仅执行 reviewer_single，跳过 reviewer_a / reviewer_b；且渲染模型为 pro
        WorkflowSimulationResult singleSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = singleInputs
        });
        Assert.True(singleSim.Succeeded, FormatDiagnostics(singleSim.Diagnostics));
        Assert.Contains(singleSim.Steps, s => s.StepId == "dual_review/reviewer_single");
        Assert.DoesNotContain(singleSim.Steps, s => s.StepId == "dual_review/reviewer_a");
        Assert.DoesNotContain(singleSim.Steps, s => s.StepId == "dual_review/reviewer_b");

        CompiledWorkflowStep syntheticSingle = revSingle.ToSyntheticAgentStep(graph.GetStepRequired("dual_review").Next);
        (_, string? renderedSingleModel) = WorkflowPromptComposer.RenderStepRoutingFromInputs(graph, syntheticSingle, singleInputs);
        Assert.Equal("pro", renderedSingleModel);

        // 2) dual 模式仿真：仅执行 reviewer_a + reviewer_b，跳过 reviewer_single
        WorkflowSimulationResult dualSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = dualInputs
        });
        Assert.True(dualSim.Succeeded, FormatDiagnostics(dualSim.Diagnostics));
        Assert.Contains(dualSim.Steps, s => s.StepId == "dual_review/reviewer_a");
        Assert.Contains(dualSim.Steps, s => s.StepId == "dual_review/reviewer_b");
        Assert.DoesNotContain(dualSim.Steps, s => s.StepId == "dual_review/reviewer_single");

        // 3) verdict_gate 运行期门禁校验（single 与 dual 两种模式下的 verdict + reviewer_independent）
        string storageDir = Path.Combine(_tempRoot, "gate-storage-" + Guid.NewGuid().ToString("N"));
        string reviewsDir = Path.Combine(storageDir, "reviews");
        Directory.CreateDirectory(reviewsDir);
        string subflowInst = graph.WorkflowId;
        File.WriteAllText(Path.Combine(reviewsDir, $"{subflowInst}-r1-single.md"), "Verdict: PASS\nblockingFindings: 0\np0Findings: 0\n");
        File.WriteAllText(Path.Combine(reviewsDir, $"{subflowInst}-r1-a.md"), "Verdict: PASS\nblockingFindings: 0\np0Findings: 0\n");
        File.WriteAllText(Path.Combine(reviewsDir, $"{subflowInst}-r1-b.md"), "Verdict: PASS\nblockingFindings: 0\np0Findings: 0\n");

        CompiledWorkflowStep gateStep = graph.GetStepRequired("verdict_gate");

        // 3a) single 模式：仅存在 reviewer_single 报告与会话，reviewer_independent 必须放行
        WorkflowTemplateContext singleTplCtx = new()
        {
            SubflowInstanceId = subflowInst,
            Inputs = singleInputs,
            Steps = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal)
            {
                ["dual_review/reviewer_single"] = new WorkflowStepOutput { GlobalAttempt = 1 }
            }
        };
        WorkflowCheckResult singleGatePass = WorkflowGuardEvaluator.EvaluateCheckStep(
            gateStep,
            new WorkflowCheckEvaluationContext
            {
                CarrierKind = WorkflowCarrierKind.TaskBound,
                StorageDirPath = storageDir,
                TemplateContext = singleTplCtx,
                Graph = graph,
                HasActiveWorkspace = true,
                CandidateIsClean = true,
                ImplementationSessionId = "sess-author",
                CurrentCandidateFingerprint = "fp-001",
                StepSessionIds = new Dictionary<string, string?>(StringComparer.Ordinal)
                {
                    ["dual_review/reviewer_single"] = "sess-rev-single"
                },
                StepCandidateFingerprints = new Dictionary<string, string?>(StringComparer.Ordinal)
                {
                    ["dual_review/reviewer_single"] = "fp-001"
                }
            });
        Assert.True(singleGatePass.Passed, singleGatePass.Summary);

        // 3b) single 模式反例：reviewer_single 与 author 同会话必须被拦截
        WorkflowCheckResult singleGateSameAuthor = WorkflowGuardEvaluator.EvaluateCheckStep(
            gateStep,
            new WorkflowCheckEvaluationContext
            {
                CarrierKind = WorkflowCarrierKind.TaskBound,
                StorageDirPath = storageDir,
                TemplateContext = singleTplCtx,
                Graph = graph,
                HasActiveWorkspace = true,
                CandidateIsClean = true,
                ImplementationSessionId = "sess-author",
                CurrentCandidateFingerprint = "fp-001",
                StepSessionIds = new Dictionary<string, string?>(StringComparer.Ordinal)
                {
                    ["dual_review/reviewer_single"] = "sess-author"
                },
                StepCandidateFingerprints = new Dictionary<string, string?>(StringComparer.Ordinal)
                {
                    ["dual_review/reviewer_single"] = "fp-001"
                }
            });
        Assert.False(singleGateSameAuthor.Passed);
        Assert.Equal("REVIEWER_NOT_INDEPENDENT", singleGateSameAuthor.FailureCode);

        // 3c) dual 模式：reviewer_a 与 reviewer_b 独立且指纹一致放行
        WorkflowTemplateContext dualTplCtx = new()
        {
            SubflowInstanceId = subflowInst,
            Inputs = dualInputs,
            Steps = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal)
            {
                ["dual_review/reviewer_a"] = new WorkflowStepOutput { GlobalAttempt = 1 },
                ["dual_review/reviewer_b"] = new WorkflowStepOutput { GlobalAttempt = 1 }
            }
        };
        WorkflowCheckResult dualGatePass = WorkflowGuardEvaluator.EvaluateCheckStep(
            gateStep,
            new WorkflowCheckEvaluationContext
            {
                CarrierKind = WorkflowCarrierKind.TaskBound,
                StorageDirPath = storageDir,
                TemplateContext = dualTplCtx,
                Graph = graph,
                HasActiveWorkspace = true,
                CandidateIsClean = true,
                ImplementationSessionId = "sess-author",
                CurrentCandidateFingerprint = "fp-001",
                StepSessionIds = new Dictionary<string, string?>(StringComparer.Ordinal)
                {
                    ["dual_review/reviewer_a"] = "sess-rev-a",
                    ["dual_review/reviewer_b"] = "sess-rev-b"
                },
                StepCandidateFingerprints = new Dictionary<string, string?>(StringComparer.Ordinal)
                {
                    ["dual_review/reviewer_a"] = "fp-001",
                    ["dual_review/reviewer_b"] = "fp-001"
                }
            });
        Assert.True(dualGatePass.Passed, dualGatePass.Summary);

        // 4) 策略治理校验：针对 dual-code-verify-review-loop，single 模式默认 pro 模型须通过 minReviewModelTier=pro 策略红线
        if (builtinRef == "builtin:dual-code-verify-review-loop")
        {
            RecipeCompiler recipeCompiler = new(library);
            const string singleCodeRecipe = """
                {
                  "schemaVersion": 1,
                  "id": "single-pro-policy-check",
                  "mode": "chain",
                  "stages": [
                    { "id": "impl", "kind": "agent", "workspace": "isolated", "session": "reuse", "sessionKey": "author", "evidenceKind": "code", "prompt": "implement" },
                    { "id": "review", "uses": "builtin:dual-code-verify-review-loop", "with": { "reviewMode": "single", "verifyPreset": "default" } },
                    { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
                  ]
                }
                """;
            RecipeCompileResult recipeRes = recipeCompiler.CompileFromJson(singleCodeRecipe);
            Assert.True(recipeRes.Succeeded, FormatDiagnostics(recipeRes.Diagnostics));
            BoardProjectConfig policyCfg = new()
            {
                RepositoryId = "repo-policy",
                RepositoryName = "repo-policy",
                WorkflowPolicies =
                [
                    new WorkflowPolicyRule
                    {
                        Id = "require-pro-review",
                        Enabled = true,
                        Match = new WorkflowPolicyMatch { PathGlobs = ["Src/**"] },
                        RequireCapabilities = [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview],
                        MinReviewModelTier = "pro"
                    }
                ]
            };
            WorkflowPolicyEvaluationResult policyEval = WorkflowPolicyEvaluator.EvaluateGraph(
                recipeRes.Graph!,
                new WorkflowPolicyContext
                {
                    Config = policyCfg,
                    Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                    AllowedScopes = ["Src/Core.cs"],
                    DefaultModel = "pro"
                });
            Assert.True(policyEval.Passed, string.Join(" | ", policyEval.Violations.Select(v => $"{v.Code}:{v.Message}")));
            Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, policyEval.DerivedCapabilities);
        }
    }

    private static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diagnostics)
        => string.Join(" | ", diagnostics.Select(d => $"{d.Code}({d.StepId ?? "-"}): {d.Message}"));
}
