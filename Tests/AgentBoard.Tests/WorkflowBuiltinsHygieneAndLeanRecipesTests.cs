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

            WorkflowCompileResult compiled = library.LoadAndCompile(summary.CanonicalRef);
            Assert.True(
                compiled.Succeeded,
                $"{summary.CanonicalRef} 编译失败：{FormatDiagnostics(compiled.Diagnostics)}");
            Assert.NotNull(compiled.Graph);
            Assert.DoesNotContain(compiled.Diagnostics, d => !d.IsWarning);

            IReadOnlyList<WorkflowDiagnostic> valDiags = WorkflowValidator.Validate(compiled.Graph!);
            Assert.DoesNotContain(valDiags, d => !d.IsWarning);

            foreach (CompiledWorkflowStep step in compiled.Graph!.Steps)
            {
                if (step.Session == WorkflowSessionMode.Fresh || step.EvidenceKind == WorkflowEvidenceKind.Review)
                {
                    Assert.DoesNotContain(
                        "{{harness.auditSubagentGuidance}}",
                        step.Prompt ?? string.Empty,
                        StringComparison.Ordinal);
                }

                foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
                {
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

        // BindAndFreeze 冻结检查
        WorkflowSkillBindResult bound = WorkflowDynamicSkillBinder.BindAndFreeze(graph, new Dictionary<string, string>(StringComparer.Ordinal));
        Assert.True(bound.Succeeded, FormatDiagnostics(bound.Diagnostics));
        CompiledWorkflowStep gate = bound.Graph!.GetStepRequired("verify_and_review/verdict_gate");
        Assert.Equal(2, gate.MaxIterations);
        Assert.True(gate.AutoConvergeAtMaxIterations);
        Assert.Equal(WorkflowDiffMode.SinceLastReview, bound.Graph.FindBranch("verify_and_review/dual_review/reviewer_a")?.IncludeDiff);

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
        Assert.Contains("verify_and_review/dual_review/reviewer_a", executedIds);
        Assert.Contains("verify_and_review/verdict_gate", executedIds);
        Assert.Contains("deliver", executedIds);

        // single 模式下严禁执行 reviewer_b
        Assert.DoesNotContain("verify_and_review/dual_review/reviewer_b", executedIds);
        Assert.True(
            executedIds.IndexOf("diagnose_repro") < executedIds.IndexOf("implement_fix")
            && executedIds.IndexOf("implement_fix") < executedIds.IndexOf("verify_and_review/run_tests")
            && executedIds.IndexOf("verify_and_review/run_tests") < executedIds.IndexOf("verify_and_review/dual_review/reviewer_a")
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
        Assert.Contains(passSim.Steps, s => s.StepId == "plan_review/dual_review/reviewer_a");
        Assert.DoesNotContain(passSim.Steps, s => s.StepId == "plan_review/dual_review/reviewer_b");
        Assert.Contains(passSim.Steps, s => s.StepId == "code_review/run_tests");
        Assert.Contains(passSim.Steps, s => s.StepId == "code_review/dual_review/reviewer_a");
        Assert.Contains(passSim.Steps, s => s.StepId == "code_review/dual_review/reviewer_b");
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

    private static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diagnostics)
        => string.Join(" | ", diagnostics.Select(d => $"{d.Code}({d.StepId ?? "-"}): {d.Message}"));
}
