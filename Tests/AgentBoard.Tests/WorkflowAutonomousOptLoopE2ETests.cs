using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Tests;

public sealed class WorkflowAutonomousOptLoopE2ETests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowAutonomousOptLoopE2ETests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "agentboard-auto-opt-e2e-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: builtin:dual-review-loop 与 builtin:autonomous-opt-loop 须通过静态编译校验、预览生成、YAML 往返与 describe_schema < 12 KB 体积红线
    [Fact]
    public void BuiltinTemplates_DualReviewAndAutonomousOptLoop_ValidatePreviewRoundTripAndSchemaBudget()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib"));

        WorkflowCompileResult dualResult = library.LoadAndCompile("builtin:dual-review-loop");
        Assert.True(dualResult.Succeeded, FormatDiagnostics(dualResult.Diagnostics));
        Assert.DoesNotContain(dualResult.Diagnostics, d => !d.IsWarning);
        CompiledWorkflowGraph dualGraph = dualResult.Graph!;
        Assert.Equal(WorkflowKind.Subflow, dualGraph.Kind);
        Assert.Equal(["consensus", "escalated"], dualGraph.Exits);

        CompiledWorkflowStep dualParallel = dualGraph.GetStepRequired("dual_review");
        Assert.Equal(WorkflowStepKind.Parallel, dualParallel.Kind);
        Assert.Equal(WorkflowParallelJoinMode.All, dualParallel.JoinMode);
        Assert.True(dualParallel.SkipPassedBranches);
        Assert.Equal(3, dualParallel.ParallelBranches.Count);
        Assert.All(dualParallel.ParallelBranches, b =>
        {
            Assert.Equal(WorkflowWorkspaceMode.ReadOnly, b.Workspace);
            Assert.Equal(WorkflowSessionMode.Reuse, b.Session);
            Assert.False(string.IsNullOrWhiteSpace(b.SessionKey));
            Assert.Equal(WorkflowEvidenceKind.Review, b.EvidenceKind);
            Assert.Equal(WorkflowGovernanceBridge.RecordReview, b.GovernanceBridge);
            Assert.Contains("agentboard file write", b.Prompt, StringComparison.Ordinal);
            Assert.DoesNotContain("{{harness.auditSubagentGuidance}}", b.Prompt ?? string.Empty, StringComparison.Ordinal);
        });
        Assert.Equal("{{inputs.reviewMode}} == dual", dualParallel.ParallelBranches.Single(b => b.BranchId == "reviewer_a").When);
        Assert.Equal("{{inputs.reviewMode}} == dual", dualParallel.ParallelBranches.Single(b => b.BranchId == "reviewer_b").When);
        CompiledWorkflowParallelBranch dualSingleBranch = dualParallel.ParallelBranches.Single(b => b.BranchId == "reviewer_single");
        Assert.Equal("{{inputs.reviewMode}} == single", dualSingleBranch.When);
        Assert.Equal("{{inputs.singleReviewerModel}}", dualSingleBranch.Model);
        Assert.Equal("pro", dualGraph.Inputs["singleReviewerModel"].Default);
        CompiledWorkflowStep dualRevise = dualGraph.GetStepRequired("revise");
        Assert.Equal("author", dualRevise.SessionKey);
        Assert.Equal(WorkflowWorkspaceMode.ReadOnly, dualRevise.Workspace);
        Assert.DoesNotContain("代码隔离工作区", dualRevise.Prompt ?? string.Empty, StringComparison.Ordinal);
        Assert.Contains("agentboard file write", dualRevise.Prompt ?? string.Empty, StringComparison.Ordinal);

        CompiledWorkflowStep dualGate = dualGraph.GetStepRequired("verdict_gate");
        Assert.Equal(WorkflowVerifyMode.Check, dualGate.VerifyMode);
        Assert.Equal(WorkflowCheckMatchMode.All, dualGate.CheckMatch);
        Assert.Equal(3, dualGate.MaxIterations);
        Assert.Equal("{{inputs.maxReviewRounds}}", dualGate.MaxIterationsTemplate);
        Assert.True(dualGate.AutoConvergeAtMaxIterations);
        Assert.All(dualParallel.ParallelBranches, b =>
        {
            Assert.Contains("[P0]", b.Prompt, StringComparison.Ordinal);
            Assert.Contains("[Nit]", b.Prompt, StringComparison.Ordinal);
            Assert.Contains("p0Findings", b.Prompt, StringComparison.Ordinal);
        });
        Assert.Equal(3, dualGate.Checks.Count(c => c.Kind == WorkflowCheckKind.Verdict && c.MaxBlockingFindings == 0));
        Assert.Equal(2, dualGate.Checks.Count(c => c.Kind == WorkflowCheckKind.Verdict && c.When == "{{inputs.reviewMode}} == dual"));
        Assert.Equal(1, dualGate.Checks.Count(c => c.Kind == WorkflowCheckKind.Verdict && c.When == "{{inputs.reviewMode}} == single"));

        WorkflowCompileResult dualCodeResult = library.LoadAndCompile("builtin:dual-code-verify-review-loop");
        Assert.True(dualCodeResult.Succeeded, FormatDiagnostics(dualCodeResult.Diagnostics));
        CompiledWorkflowGraph dualCodeGraph = dualCodeResult.Graph!;
        CompiledWorkflowStep dualCodeGate = dualCodeGraph.GetStepRequired("verdict_gate");
        Assert.Equal(3, dualCodeGate.MaxIterations);
        Assert.Equal("{{inputs.maxReviewRounds}}", dualCodeGate.MaxIterationsTemplate);
        Assert.True(dualCodeGate.AutoConvergeAtMaxIterations);
        Assert.False(dualCodeGraph.GetStepRequired("dual_review").SkipPassedBranches);
        Assert.True(dualCodeGraph.GetStepRequired("run_tests").MaxIterations >= 10);
        Assert.Equal("{{inputs.testResourceLock}}", dualCodeGraph.GetStepRequired("run_tests").ResourceLock);
        Assert.Equal("author", dualCodeGraph.GetStepRequired("fix_tests").SessionKey);
        Assert.Equal("author", dualCodeGraph.GetStepRequired("revise").SessionKey);
        Assert.All(dualCodeGraph.GetStepRequired("dual_review").ParallelBranches, b =>
        {
            Assert.Equal(WorkflowSessionMode.Reuse, b.Session);
            Assert.False(string.IsNullOrWhiteSpace(b.SessionKey));
            Assert.Contains("[P0]", b.Prompt, StringComparison.Ordinal);
            Assert.Contains("[Nit]", b.Prompt, StringComparison.Ordinal);
            Assert.DoesNotContain("{{harness.auditSubagentGuidance}}", b.Prompt ?? string.Empty, StringComparison.Ordinal);
        });
        CompiledWorkflowCheckItem indepCheck = Assert.Single(dualGate.Checks, c => c.Kind == WorkflowCheckKind.ReviewerIndependent);
        Assert.Equal(["dual_review/reviewer_a", "dual_review/reviewer_b", "dual_review/reviewer_single"], indepCheck.StepIds);
        Assert.True(indepCheck.RequireDistinctReviewers);
        Assert.Equal("{{inputs.requireCandidateMatchMode}}", indepCheck.RequireCandidateMatchMode);

        // 参数化 includeDiff / maxReviewRounds / requireCandidateMatchMode 在 BindAndFreeze 后按默认与覆盖输入正确冻结
        WorkflowSkillBindResult boundDual = WorkflowDynamicSkillBinder.BindAndFreeze(dualGraph, new Dictionary<string, string>(StringComparer.Ordinal));
        Assert.True(boundDual.Succeeded, FormatDiagnostics(boundDual.Diagnostics));
        Assert.Equal("auto", Assert.Single(boundDual.Graph!.GetStepRequired("verdict_gate").Checks, c => c.Kind == WorkflowCheckKind.ReviewerIndependent).RequireCandidateMatchMode);
        Assert.Equal(3, boundDual.Graph.GetStepRequired("verdict_gate").MaxIterations);
        Assert.All(boundDual.Graph.GetStepRequired("dual_review").ParallelBranches, b => Assert.Equal(WorkflowDiffMode.None, b.IncludeDiff));

        WorkflowSkillBindResult boundDualOverride = WorkflowDynamicSkillBinder.BindAndFreeze(
            dualGraph,
            new Dictionary<string, string>(StringComparer.Ordinal) { ["maxReviewRounds"] = "5" });
        Assert.True(boundDualOverride.Succeeded, FormatDiagnostics(boundDualOverride.Diagnostics));
        Assert.Equal(5, boundDualOverride.Graph!.GetStepRequired("verdict_gate").MaxIterations);

        WorkflowSkillBindResult boundDualCode = WorkflowDynamicSkillBinder.BindAndFreeze(dualCodeGraph, new Dictionary<string, string>(StringComparer.Ordinal));
        Assert.True(boundDualCode.Succeeded, FormatDiagnostics(boundDualCode.Diagnostics));
        Assert.All(boundDualCode.Graph!.GetStepRequired("dual_review").ParallelBranches, b => Assert.Equal(WorkflowDiffMode.SinceLastReview, b.IncludeDiff));

        WorkflowCompileResult optResult = library.LoadAndCompile("builtin:autonomous-opt-loop");
        Assert.True(optResult.Succeeded, FormatDiagnostics(optResult.Diagnostics));
        Assert.DoesNotContain(optResult.Diagnostics, d => !d.IsWarning);
        CompiledWorkflowGraph optGraph = optResult.Graph!;
        Assert.Equal(WorkflowKind.Workflow, optGraph.Kind);
        Assert.Equal(400, optGraph.MaxTotalSteps);

        // 顶层 contextPrefix / budgets / defaults.knowledge 契约校验
        Assert.NotNull(optGraph.ContextPrefix);
        Assert.Equal(["HANDOFF_STATE.md"], optGraph.ContextPrefix!.Files);
        Assert.Equal(6144, optGraph.ContextPrefix.MaxBytes);

        Assert.NotNull(optGraph.Budgets);
        Assert.Equal(WorkflowTargets.Escalate, optGraph.Budgets!.OnBudgetExceeded);

        CompiledWorkflowStep analyzeStep = optGraph.GetStepRequired("analyze");
        Assert.Equal(WorkflowStepKind.Parallel, analyzeStep.Kind);
        Assert.Equal(2, analyzeStep.ParallelBranches.Count);
        Assert.Equal("adaptive", optGraph.Inputs["analyzeMode"].Default);
        CompiledWorkflowParallelBranch hotspotBranch = analyzeStep.ParallelBranches.Single(b => b.BranchId == "hotspot_scan");
        CompiledWorkflowParallelBranch deepDiagBranch = analyzeStep.ParallelBranches.Single(b => b.BranchId == "deep_diagnosis");
        Assert.Equal("{{inputs.analyzeMode}} == dual || ({{inputs.analyzeMode}} == adaptive && {{run.round}} == 1)", hotspotBranch.When);
        Assert.True(string.IsNullOrWhiteSpace(deepDiagBranch.When));
        Assert.Contains(hotspotBranch.ExitConditions!.Checks, c => c.Kind == WorkflowCheckKind.ArtifactExists && c.MaxBytes == 12288);
        Assert.Contains(deepDiagBranch.ExitConditions!.Checks, c => c.Kind == WorkflowCheckKind.ArtifactExists && c.MaxBytes == 16384);
        Assert.All(analyzeStep.ParallelBranches, b =>
        {
            Assert.NotNull(b.Knowledge);
            Assert.True(b.Knowledge!.Enabled);
            Assert.Equal("lesson", b.Knowledge.SourceKind);
            Assert.Equal("hard_boundary", b.Knowledge.Category);
            Assert.Equal("task_first", b.Knowledge.Scope);
            Assert.Equal("pinned", b.Knowledge.Mode);
            Assert.Equal(10, b.Knowledge.MaxItems);
            Assert.Equal(2048, b.Knowledge.MaxBytes);
            Assert.DoesNotContain("{{task.description}}", b.Prompt ?? string.Empty, StringComparison.Ordinal);
            Assert.Contains("read_file", b.Prompt ?? string.Empty, StringComparison.Ordinal);
        });

        CompiledWorkflowStep implementStep = optGraph.GetStepRequired("implement");
        Assert.Equal(WorkflowWorkspaceMode.Isolated, implementStep.Workspace);
        Assert.Equal(WorkflowSessionMode.Reuse, implementStep.Session);
        Assert.Equal("author", implementStep.SessionKey);
        Assert.Equal(WorkflowCheckpointMode.Before, implementStep.Checkpoint);
        Assert.Equal("round-{{run.round}}-start", implementStep.CheckpointLabel);
        Assert.Contains("轻量增量编译", implementStep.Prompt ?? string.Empty, StringComparison.Ordinal);
        Assert.Contains("全量回归测试套件", implementStep.Prompt ?? string.Empty, StringComparison.Ordinal);

        // 拓扑升级校验：precheck_gate -> code_review(dual-code-verify-review-loop) -> benchmark_atomic，
        // 移除倒挂的 verify_tests / fix_verify，archive_check.onFail 回流 code_review/run_tests
        Assert.Equal("code_review/run_tests", optGraph.GetStepRequired("precheck_gate").OnPass);
        Assert.Null(optGraph.FindStep("verify_tests"));
        Assert.Null(optGraph.FindStep("fix_verify"));
        Assert.Equal("benchmark_atomic", optGraph.GetStepRequired("code_review/verdict_gate").OnPass);
        Assert.Equal("code_review/run_tests", optGraph.GetStepRequired("archive_check").OnFail);
        Assert.False(optGraph.GetStepRequired("code_review/dual_review").SkipPassedBranches);

        // 子流程知识继承校验：plan_review/revise、code_review/fix_tests、code_review/revise 及评审分支均继承根流 hard_boundary pinned 知识
        foreach (string inheritedStepId in new[] { "plan_review/revise", "code_review/fix_tests", "code_review/revise" })
        {
            CompiledWorkflowKnowledgeConfig? inheritedKnow = optGraph.GetStepRequired(inheritedStepId).Knowledge;
            Assert.NotNull(inheritedKnow);
            Assert.True(inheritedKnow!.Enabled);
            Assert.Equal("lesson", inheritedKnow.SourceKind);
            Assert.Equal("hard_boundary", inheritedKnow.Category);
            Assert.Equal("task_first", inheritedKnow.Scope);
            Assert.Equal("pinned", inheritedKnow.Mode);
            Assert.Equal(10, inheritedKnow.MaxItems);
            Assert.Equal(2048, inheritedKnow.MaxBytes);
        }

        CompiledWorkflowStep archiveRoundStep = optGraph.GetStepRequired("archive_round");
        Assert.Equal(WorkflowSessionMode.Reuse, archiveRoundStep.Session);
        Assert.Equal("archiver", archiveRoundStep.SessionKey);
        Assert.DoesNotContain("steps.verify_tests", archiveRoundStep.Prompt ?? string.Empty, StringComparison.Ordinal);
        Assert.DoesNotContain("steps.benchmark_atomic", archiveRoundStep.Prompt ?? string.Empty, StringComparison.Ordinal);
        foreach (string lessonStepId in new[] { "archive_round", "revert_round_continue", "revert_round_finish" })
        {
            string lessonPrompt = optGraph.GetStepRequired(lessonStepId).Prompt ?? string.Empty;
            Assert.Contains("--fields '{\"lessons\":[", lessonPrompt, StringComparison.Ordinal);
            Assert.Contains("--fields-stdin", lessonPrompt, StringComparison.Ordinal);
            Assert.Contains("@{{run.storageDir}}/lessons.json", lessonPrompt, StringComparison.Ordinal);
            Assert.DoesNotContain("@lessons.json", lessonPrompt, StringComparison.Ordinal);
        }

        CompiledWorkflowStep finalHygieneStep = optGraph.GetStepRequired("final_hygiene");
        Assert.Equal(WorkflowSessionMode.Reuse, finalHygieneStep.Session);
        Assert.Equal("archiver", finalHygieneStep.SessionKey);
        Assert.Contains("read_file", finalHygieneStep.Prompt ?? string.Empty, StringComparison.Ordinal);

        // 默认评审模式与轮次参数：planReviewMode=single / maxPlanReviewRounds=2 / codeReviewMode=dual / maxCodeReviewRounds=3
        Assert.Equal("single", optGraph.Inputs["planReviewMode"].Default);
        Assert.Equal("2", optGraph.Inputs["maxPlanReviewRounds"].Default);
        Assert.Equal("dual", optGraph.Inputs["codeReviewMode"].Default);
        Assert.Equal("3", optGraph.Inputs["maxCodeReviewRounds"].Default);

        // 展平后的 plan_review 与 code_review 评审节点均正确重写 stepIds 与 governanceBridge
        CompiledWorkflowStep planReviewGate = optGraph.GetStepRequired("plan_review/verdict_gate");
        CompiledWorkflowCheckItem planIndep = Assert.Single(planReviewGate.Checks, c => c.Kind == WorkflowCheckKind.ReviewerIndependent);
        Assert.Equal(["plan_review/dual_review/reviewer_a", "plan_review/dual_review/reviewer_b", "plan_review/dual_review/reviewer_single"], planIndep.StepIds);

        CompiledWorkflowStep codeReviewGate = optGraph.GetStepRequired("code_review/verdict_gate");
        CompiledWorkflowCheckItem codeIndep = Assert.Single(codeReviewGate.Checks, c => c.Kind == WorkflowCheckKind.ReviewerIndependent);
        Assert.Equal(["code_review/dual_review/reviewer_a", "code_review/dual_review/reviewer_b", "code_review/dual_review/reviewer_single"], codeIndep.StepIds);

        WorkflowSkillBindResult boundOpt = WorkflowDynamicSkillBinder.BindAndFreeze(optGraph, new Dictionary<string, string>(StringComparer.Ordinal));
        Assert.True(boundOpt.Succeeded, FormatDiagnostics(boundOpt.Diagnostics));
        Assert.Equal("false", Assert.Single(boundOpt.Graph!.GetStepRequired("plan_review/verdict_gate").Checks, c => c.Kind == WorkflowCheckKind.ReviewerIndependent).RequireCandidateMatchMode);
        Assert.Equal(2, boundOpt.Graph.GetStepRequired("plan_review/verdict_gate").MaxIterations);
        Assert.All(boundOpt.Graph.GetStepRequired("plan_review/dual_review").ParallelBranches, b => Assert.Equal(WorkflowDiffMode.None, b.IncludeDiff));
        Assert.Equal("true", Assert.Single(boundOpt.Graph.GetStepRequired("code_review/verdict_gate").Checks, c => c.Kind == WorkflowCheckKind.ReviewerIndependent).RequireCandidateMatchMode);
        Assert.Equal(3, boundOpt.Graph.GetStepRequired("code_review/verdict_gate").MaxIterations);
        Assert.All(boundOpt.Graph.GetStepRequired("code_review/dual_review").ParallelBranches, b => Assert.Equal(WorkflowDiffMode.SinceLastReview, b.IncludeDiff));

        CompiledWorkflowStep pareto = optGraph.GetStepRequired("pareto_decide");
        Assert.Equal(WorkflowStepKind.Decision, pareto.Kind);
        Assert.Equal(WorkflowSessionMode.Reuse, pareto.Session);
        Assert.Equal("decider", pareto.SessionKey);
        Assert.Contains("read_file", pareto.Prompt ?? string.Empty, StringComparison.Ordinal);
        Assert.Equal(15, pareto.MaxIterations);
        Assert.Equal("verify_final", pareto.OnMaxIterations);
        Assert.True(pareto.Branches.Single(b => b.Name == "keep_continue").StartsNewRound);
        Assert.False(pareto.Branches.Single(b => b.Name == "revert_continue").StartsNewRound);
        Assert.False(pareto.Branches.Single(b => b.Name == "keep_finish").StartsNewRound);
        Assert.False(pareto.Branches.Single(b => b.Name == "revert_finish").StartsNewRound);
        CompiledWorkflowStep revertContinueStep = optGraph.GetStepRequired("revert_round_continue");
        Assert.True(revertContinueStep.StartsNewRound);
        Assert.Contains(revertContinueStep.OutgoingEdges, e => e.Kind == WorkflowEdgeKind.Next && e.ToStepId == "analyze" && e.StartsNewRound);

        // Preview 与 Mermaid 生成
        WorkflowGraphPreview preview = optGraph.BuildPreview();
        Assert.NotEmpty(preview.Nodes);
        Assert.NotEmpty(preview.Edges);
        Assert.StartsWith("flowchart TD", preview.Mermaid, StringComparison.Ordinal);
        Assert.NotNull(preview.SubflowDomains);
        Assert.Contains("plan_review", preview.SubflowDomains!.Select(d => d.DomainId));
        Assert.Contains("code_review", preview.SubflowDomains!.Select(d => d.DomainId));

        // describe_schema < 12 KB 体积红线
        WorkflowSchemaDescription schema = WorkflowSchemaDescriber.Describe(new WorkflowSchemaContext
        {
            Library = library,
            RepoId = "repo-e2e"
        });
        Assert.Equal(16, schema.BuiltinTemplates.Count);
        Assert.Contains(schema.BuiltinTemplates, t => t.Ref == "builtin:dual-review-loop");
        Assert.Contains(schema.BuiltinTemplates, t => t.Ref == "builtin:autonomous-opt-loop");
        Assert.Contains(schema.BuiltinTemplates, t => t.Ref == "builtin:bricks/perf-bench-gate");
        int schemaBytes = Encoding.UTF8.GetByteCount(JsonSerializer.Serialize(schema, BoardJsonOptions.McpCompact));
        Assert.True(schemaBytes < 12 * 1024, $"describe_schema 体积 {schemaBytes} 字节超标（红线 < 12288 字节）。");
    }

    // 行为: wf simulate 须完整跑通多轮循环（双审修订 + 验证失败回流 + keep_continue 升轮 + revert_continue 回滚升轮 + keep_finish 终态收敛）
    [Fact]
    public void AutonomousOptLoop_Simulate_MultiRound_DualReviewRevise_RevertContinue_AndKeepFinish()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-sim-multi"));
        CompiledWorkflowGraph graph = library.LoadAndCompile("builtin:autonomous-opt-loop").Graph!;

        WorkflowSimulationResult sim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>(StringComparer.Ordinal)
            {
                // Round 1: plan_review 首次失败触发 revise，第 2 次通过；后续轮次一次通过
                ["plan_review/verdict_gate"] =
                [
                    new WorkflowScriptedOutcome { Succeeded = false, Verdict = "needs_changes", Summary = "发现并发边界遗漏" },
                    new WorkflowScriptedOutcome { Succeeded = true, Verdict = "pass", Summary = "双审达成共识" }
                ],
                // Round 1: code_review 内先跑 run_tests，首次失败触发 fix_tests -> run_tests，第 2 次通过进入 dual_review
                ["code_review/run_tests"] =
                [
                    new WorkflowScriptedOutcome { Succeeded = false, Verdict = "fail", Summary = "单测失败" },
                    new WorkflowScriptedOutcome { Succeeded = true, Verdict = "pass", Summary = "全部测试通过" }
                ],
                // Round 1: code_review/verdict_gate 首次失败触发 revise -> run_tests -> dual_review，第 2 次通过进入 benchmark_atomic
                ["code_review/verdict_gate"] =
                [
                    new WorkflowScriptedOutcome { Succeeded = false, Verdict = "needs_changes", Summary = "发现潜在内存分配回归" },
                    new WorkflowScriptedOutcome { Succeeded = true, Verdict = "pass", Summary = "双审一致通过" }
                ],
                // Pareto 决策：R1 keep_continue -> R2 revert_continue -> R3 keep_finish
                ["pareto_decide"] =
                [
                    new WorkflowScriptedOutcome { BranchName = "keep_continue", Summary = "R1 +12% 收益，继续优化" },
                    new WorkflowScriptedOutcome { BranchName = "revert_continue", Summary = "R2 退化 -3%，回滚后继续" },
                    new WorkflowScriptedOutcome { BranchName = "keep_finish", Summary = "R3 +8% 且收敛，收官交付" }
                ]
            }
        });

        Assert.True(sim.Succeeded, FormatDiagnostics(sim.Diagnostics));
        Assert.Equal(WorkflowRunStatus.Completed, sim.FinalStatus);
        Assert.Equal(3, sim.FinalRound);
        Assert.False(sim.BudgetExceededTriggered);
        Assert.False(sim.MaxTotalStepsTriggered);

        // 验证关键节点全部按新拓扑流转（plan_review 默认单审执行综合 reviewer_single 并跳过 reviewer_a/b，code_review 内 run_tests 先于 dual_review）
        Assert.Contains(sim.Steps, s => s.StepId == "plan_review/dual_review/reviewer_single");
        Assert.DoesNotContain(sim.Steps, s => s.StepId == "plan_review/dual_review/reviewer_a");
        Assert.DoesNotContain(sim.Steps, s => s.StepId == "plan_review/dual_review/reviewer_b");
        Assert.Contains(sim.Steps, s => s.StepId == "plan_review/revise");
        Assert.Contains(sim.Steps, s => s.StepId == "code_review/run_tests");
        Assert.Contains(sim.Steps, s => s.StepId == "code_review/fix_tests");
        Assert.Contains(sim.Steps, s => s.StepId == "code_review/revise");
        Assert.Contains(sim.Steps, s => s.StepId == "code_review/dual_review/reviewer_a");
        Assert.Contains(sim.Steps, s => s.StepId == "code_review/dual_review/reviewer_b");
        Assert.DoesNotContain(sim.Steps, s => s.StepId == "code_review/dual_review/reviewer_single");
        int firstTestIdx = sim.Steps.ToList().FindIndex(s => s.StepId == "code_review/run_tests");
        int firstCodeRevIdx = sim.Steps.ToList().FindIndex(s => s.StepId == "code_review/dual_review/reviewer_a");
        Assert.True(firstTestIdx >= 0 && firstCodeRevIdx > firstTestIdx, "托管测试 code_review/run_tests 必须先于代码评审执行。");
        Assert.Contains(sim.Steps, s => s.StepId == "benchmark_atomic" && s.Status == WorkflowStepExecutionStatus.Completed);
        Assert.Contains(sim.Steps, s => s.StepId == "archive_round" && s.Status == WorkflowStepExecutionStatus.Completed);
        Assert.Contains(sim.Steps, s => s.StepId == "revert_round_continue" && s.Status == WorkflowStepExecutionStatus.Completed);
        Assert.Contains(sim.Steps, s => s.StepId == "approve_plan" && s.Status == WorkflowStepExecutionStatus.Skipped);
        Assert.Contains(sim.Steps, s => s.StepId == "final_approval" && s.Status == WorkflowStepExecutionStatus.Skipped);
        Assert.Contains(sim.Steps, s => s.StepId == "final_hygiene" && s.Status == WorkflowStepExecutionStatus.Completed);
        Assert.Contains(sim.Steps, s => s.StepId == "deliver" && s.Status == WorkflowStepExecutionStatus.Completed);

        // 默认 analyzeMode=adaptive：R1 双路执行 hotspot_scan + deep_diagnosis，R2/R3 自动跳过 hotspot_scan 仅跑 deep_diagnosis
        Assert.Equal(1, sim.Steps.Count(s => s.StepId == "analyze/hotspot_scan" && s.Status == WorkflowStepExecutionStatus.Completed));
        Assert.Equal(3, sim.Steps.Count(s => s.StepId == "analyze/deep_diagnosis" && s.Status == WorkflowStepExecutionStatus.Completed));
    }

    // 行为: autonomous-opt-loop 的 analyzeMode 支持 adaptive（默认 R1 双扫、R2+ 单扫）、dual（每轮双扫）与 single（全轮仅深度诊断）
    [Fact]
    public void AutonomousOptLoop_Simulate_AnalyzeMode_AdaptiveVsDualVsSingle()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-analyze-mode"));
        CompiledWorkflowGraph graph = library.LoadAndCompile("builtin:autonomous-opt-loop").Graph!;

        Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>> twoRoundOutcomes = new(StringComparer.Ordinal)
        {
            ["pareto_decide"] =
            [
                new WorkflowScriptedOutcome { BranchName = "keep_continue", Summary = "R1 收益达标，继续 R2" },
                new WorkflowScriptedOutcome { BranchName = "keep_finish", Summary = "R2 收官" }
            ]
        };

        WorkflowSimulationResult adaptiveSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["analyzeMode"] = "adaptive" },
            ScriptedOutcomes = twoRoundOutcomes
        });
        Assert.True(adaptiveSim.Succeeded, FormatDiagnostics(adaptiveSim.Diagnostics));
        Assert.Equal(2, adaptiveSim.FinalRound);
        Assert.Equal(1, adaptiveSim.Steps.Count(s => s.StepId == "analyze/hotspot_scan" && s.Status == WorkflowStepExecutionStatus.Completed));
        Assert.Equal(2, adaptiveSim.Steps.Count(s => s.StepId == "analyze/deep_diagnosis" && s.Status == WorkflowStepExecutionStatus.Completed));

        WorkflowSimulationResult dualSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["analyzeMode"] = "dual" },
            ScriptedOutcomes = twoRoundOutcomes
        });
        Assert.True(dualSim.Succeeded, FormatDiagnostics(dualSim.Diagnostics));
        Assert.Equal(2, dualSim.FinalRound);
        Assert.Equal(2, dualSim.Steps.Count(s => s.StepId == "analyze/hotspot_scan" && s.Status == WorkflowStepExecutionStatus.Completed));
        Assert.Equal(2, dualSim.Steps.Count(s => s.StepId == "analyze/deep_diagnosis" && s.Status == WorkflowStepExecutionStatus.Completed));

        WorkflowSimulationResult singleSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["analyzeMode"] = "single" },
            ScriptedOutcomes = twoRoundOutcomes
        });
        Assert.True(singleSim.Succeeded, FormatDiagnostics(singleSim.Diagnostics));
        Assert.Equal(2, singleSim.FinalRound);
        Assert.DoesNotContain(singleSim.Steps, s => s.StepId == "analyze/hotspot_scan" && s.Status == WorkflowStepExecutionStatus.Completed);
        Assert.Equal(2, singleSim.Steps.Count(s => s.StepId == "analyze/deep_diagnosis" && s.Status == WorkflowStepExecutionStatus.Completed));
    }

    // 行为: pareto_decide 选择 revert_continue 时，revert_round_continue 必须保留当前轮次与 RoundStartCheckpointId 供回滚命令渲染，且所有内置模板的 agentboard file write 命令均须携带 --path
    [Fact]
    public void AutonomousOptLoop_RevertContinue_PreservesRoundStartCheckpointId_AndUsesValidCliFileWriteSyntax()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-revert-cp"));
        CompiledWorkflowGraph optGraph = library.LoadAndCompile("builtin:autonomous-opt-loop").Graph!;
        CompiledWorkflowGraph dualGraph = library.LoadAndCompile("builtin:dual-review-loop").Graph!;

        // 1. 校验内置模板所有 `agentboard file write` 提示均包含 `--path`，杜绝位置参数语法报错
        foreach (CompiledWorkflowStep step in optGraph.Steps.Concat(dualGraph.Steps))
        {
            AssertFileWriteUsesPathFlag(step.Id, step.Prompt);
            foreach (CompiledWorkflowParallelBranch branch in step.ParallelBranches)
            {
                AssertFileWriteUsesPathFlag(branch.CompiledBranchId, branch.Prompt);
            }
        }

        // 2. 运行状态机到 pareto_decide -> revert_continue -> revert_round_continue -> analyze
        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(optGraph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 51,
            RepoId = "repo-e2e"
        });
        Assert.True(started.Succeeded, FormatDiagnostics(started.Diagnostics));
        WorkflowRunRecord run = started.Run!;
        CompiledWorkflowGraph boundGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);

        // 构造位于 pareto_decide 的第 1 轮运行状态，带上轮首检查点 cp-r1-start
        CompiledWorkflowStep paretoStep = boundGraph.GetStepRequired("pareto_decide");
        run.CurrentRound = 1;
        run.RoundStartCheckpointId = "cp-r1-start";
        run.CurrentStepId = paretoStep.Id;
        run.CurrentExecutionId = "exec-pareto-1";
        run.CurrentStepToken = "tok-pareto-1";
        run.Status = WorkflowRunStatus.Running;
        WorkflowStepExecutionRecord paretoExec = new()
        {
            ExecutionId = "exec-pareto-1",
            RunId = run.RunId,
            Sequence = 10,
            StepId = paretoStep.Id,
            StepKind = WorkflowStepKind.Decision,
            RoundIndex = 1,
            GlobalAttempt = 1,
            StepToken = "tok-pareto-1",
            Status = WorkflowStepExecutionStatus.Running,
            StartedAtUtc = DateTimeOffset.UtcNow
        };

        WorkflowAdvanceResult toRevert = engine.Advance(run, paretoExec, boundGraph, new WorkflowAdvanceRequest
        {
            StepToken = "tok-pareto-1",
            BranchName = "revert_continue",
            Summary = "R1 指标退化 -2%"
        });
        Assert.True(toRevert.Succeeded, toRevert.Error?.Message);
        Assert.Equal("revert_round_continue", run.CurrentStepId);
        Assert.Equal(1, run.CurrentRound);
        Assert.Equal("cp-r1-start", run.RoundStartCheckpointId);
        Assert.Equal(1, toRevert.NextExecution!.RoundIndex);

        ComposedWorkflowStepPrompt revertPrompt = WorkflowPromptComposer.Compose(
            run,
            boundGraph,
            boundGraph.GetStepRequired("revert_round_continue"),
            new WorkflowPromptComposeOptions { TaskId = 51, TaskTitle = "Opt", TaskDescription = "Desc" });
        Assert.Contains("agentboard checkpoint rollback --id cp-r1-start", revertPrompt.FullPrompt, StringComparison.Ordinal);
        Assert.Contains("第 R1 轮", revertPrompt.FullPrompt, StringComparison.Ordinal);

        // 推进 revert_round_continue 后才递增至 Round 2 并清空 RoundStartCheckpointId
        WorkflowAdvanceResult toAnalyze = engine.Advance(run, toRevert.NextExecution!, boundGraph, new WorkflowAdvanceRequest
        {
            StepToken = toRevert.NextExecution!.StepToken,
            Summary = "已回滚并沉淀教训"
        });
        Assert.True(toAnalyze.Succeeded, toAnalyze.Error?.Message);
        Assert.Equal("analyze", run.CurrentStepId);
        Assert.Equal(2, run.CurrentRound);
        Assert.Null(run.RoundStartCheckpointId);
        Assert.Equal(2, toAnalyze.NextExecution!.RoundIndex);
    }

    private static void AssertFileWriteUsesPathFlag(string ownerId, string? prompt)
    {
        if (string.IsNullOrWhiteSpace(prompt))
        {
            return;
        }

        int idx = 0;
        const string needle = "agentboard file write";
        while ((idx = prompt.IndexOf(needle, idx, StringComparison.OrdinalIgnoreCase)) >= 0)
        {
            string tail = prompt[(idx + needle.Length)..];
            int lineEnd = tail.IndexOfAny(['\r', '\n', '`']);
            string segment = lineEnd >= 0 ? tail[..lineEnd] : tail;
            Assert.True(
                segment.Contains("--path", StringComparison.Ordinal),
                $"步骤 '{ownerId}' 中的 `agentboard file write` 提示缺少 `--path` 参数：{needle}{segment}");
            idx += needle.Length;
        }
    }

    // 行为: wf simulate 须跑通 revert_finish 退化回滚收官（强制经 verify_final + check_net_changes）与 pareto_decide 达到 maxIterations=15 自动收敛到 verify_final
    [Fact]
    public void AutonomousOptLoop_Simulate_RevertFinish_AndMaxIterationsConvergence()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-sim-term"));
        CompiledWorkflowGraph graph = library.LoadAndCompile("builtin:autonomous-opt-loop").Graph!;

        // 1. revert_finish 路径
        WorkflowSimulationResult revertFinishSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>(StringComparer.Ordinal)
            {
                ["pareto_decide"] =
                [
                    new WorkflowScriptedOutcome { BranchName = "keep_continue", Summary = "R1 有效收益" },
                    new WorkflowScriptedOutcome { BranchName = "revert_finish", Summary = "R2 退化且已收敛，回滚本轮后复验交付" }
                ]
            }
        });

        Assert.True(revertFinishSim.Succeeded, FormatDiagnostics(revertFinishSim.Diagnostics));
        Assert.Equal(WorkflowRunStatus.Completed, revertFinishSim.FinalStatus);
        Assert.Equal(2, revertFinishSim.FinalRound);
        Assert.Contains(revertFinishSim.Steps, s => s.StepId == "revert_round_finish");
        Assert.Contains(revertFinishSim.Steps, s => s.StepId == "verify_final");
        Assert.Contains(revertFinishSim.Steps, s => s.StepId == "check_net_changes");
        Assert.Contains(revertFinishSim.Steps, s => s.StepId == "deliver");

        // 2. pareto_decide 持续 keep_continue 触发 maxIterations=15 -> onMaxIterations: verify_final 终态收敛
        WorkflowSimulationResult maxIterSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["enableBenchmarkStep"] = "false"
            },
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>(StringComparer.Ordinal)
            {
                ["pareto_decide"] =
                [
                    new WorkflowScriptedOutcome { BranchName = "keep_continue", Summary = "持续尝试下一轮" }
                ]
            }
        });

        Assert.True(maxIterSim.Succeeded, FormatDiagnostics(maxIterSim.Diagnostics));
        Assert.Equal(WorkflowRunStatus.Completed, maxIterSim.FinalStatus);
        WorkflowSimulationLoopTrigger paretoTrigger = Assert.Single(maxIterSim.LoopTriggers, t => t.StepId == "pareto_decide");
        Assert.Equal(15, paretoTrigger.MaxIterations);
        Assert.Equal("verify_final", paretoTrigger.RedirectedTo);
        Assert.Contains(maxIterSim.Steps, s => s.StepId == "verify_final");
        Assert.Contains(maxIterSim.Steps, s => s.StepId == "check_net_changes");
        Assert.Contains(maxIterSim.Steps, s => s.StepId == "deliver");
    }

    // 行为: wf simulate 在触发 budgets.maxTotalTokens / maxEstimatedCostUsd 硬预算上限时须触发单次熔断并跳转 $escalate
    [Fact]
    public void AutonomousOptLoop_Simulate_BudgetExceeded_TriggersEscalate()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-sim-budget"));
        CompiledWorkflowGraph graph = library.LoadAndCompile("builtin:autonomous-opt-loop").Graph!;

        WorkflowSimulationResult sim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["maxTotalTokens"] = "5000",
                ["maxEstimatedCostUsd"] = "1.0"
            },
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>(StringComparer.Ordinal)
            {
                ["analyze/hotspot_scan"] =
                [
                    new WorkflowScriptedOutcome
                    {
                        Succeeded = true,
                        Summary = "热点扫描完成",
                        InputTokensDelta = 4500,
                        OutputTokensDelta = 1200,
                        CachedTokensDelta = 1000,
                        EstimatedCostUsdDelta = 0.05m
                    }
                ]
            }
        });

        Assert.True(sim.Succeeded, FormatDiagnostics(sim.Diagnostics));
        Assert.True(sim.BudgetExceededTriggered);
        Assert.Equal(WorkflowRunStatus.Escalated, sim.FinalStatus);
        Assert.DoesNotContain(sim.Steps, s => s.StepId == "deliver");
    }

    // 行为: 动态 domainSkills / verifySkills 与 requirePlanApproval / enableBenchmarkStep / requireFinalApproval 开关均须正确绑定与执行
    [Fact]
    public void AutonomousOptLoop_Simulate_DynamicSkillsAndApprovalToggles_WorkAsExpected()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-skills");
        string globalWf = Path.Combine(_tempRoot, "global-wf");
        string globalSkills = Path.Combine(_tempRoot, "global-skills");
        string userHome = Path.Combine(_tempRoot, "user-home");
        Directory.CreateDirectory(repoRoot);
        WriteSkill(Path.Combine(repoRoot, ".agentboard", "skills"), "opt-domain", "Opt Domain", "Domain optimization rules.");
        WriteSkill(Path.Combine(repoRoot, ".agentboard", "skills"), "unity-verify", "Unity Verify", "Run Unity benchmark.");

        WorkflowSkillStore skillStore = new(globalSkills, repoRoot, userHome);
        WorkflowLibraryStore library = new(globalWf, repoRoot, skillStore: skillStore);
        CompiledWorkflowGraph graph = library.LoadAndCompile("builtin:autonomous-opt-loop").Graph!;

        WorkflowSimulationResult sim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            SkillResolver = skillStore,
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["domainSkills"] = "repo:opt-domain",
                ["verifySkills"] = "repo:unity-verify",
                ["requirePlanApproval"] = "true",
                ["enableBenchmarkStep"] = "false",
                ["requireFinalApproval"] = "true"
            }
        });

        Assert.True(sim.Succeeded, FormatDiagnostics(sim.Diagnostics));
        Assert.Equal(WorkflowRunStatus.Completed, sim.FinalStatus);
        Assert.Contains(sim.ResolvedRouting, r => r.StepId == "analyze/hotspot_scan" && r.SkillsUsed.Contains("repo:opt-domain"));
        Assert.Contains(sim.ResolvedRouting, r => r.StepId == "plan_review/dual_review/reviewer_a" && r.SkillsUsed.Contains("repo:opt-domain"));
        Assert.Contains(sim.ResolvedRouting, r => r.StepId == "code_review/dual_review/reviewer_b" && r.SkillsUsed.Contains("repo:opt-domain"));
        Assert.Contains(sim.ResolvedRouting, r => r.StepId == "benchmark_atomic" && r.SkillsUsed.Contains("repo:unity-verify"));

        Assert.Contains(sim.Steps, s => s.StepId == "approve_plan" && s.Status == WorkflowStepExecutionStatus.Completed);
        Assert.Contains(sim.Steps, s => s.StepId == "benchmark_atomic" && s.Status == WorkflowStepExecutionStatus.Skipped);
        Assert.Contains(sim.Steps, s => s.StepId == "final_approval" && s.Status == WorkflowStepExecutionStatus.Completed);
    }

    // 行为: builtin:autonomous-opt-loop 须兼容全部 4 种治理策略（ReviewPolicy=Agent/RequiredHuman、RequireTestBeforeSubmit、ScopeEnforcement=RequireScope）以及 Git Worktree 与 SVN InPlaceBackup 两种 VCS 能力
    [Fact]
    public void AutonomousOptLoop_GovernanceCompatibility_PassesAllFourPoliciesAndNonGitInPlace()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-gov"));
        CompiledWorkflowGraph graph = library.LoadAndCompile("builtin:autonomous-opt-loop").Graph!;

        // 1. ReviewPolicy = Agent + RequireTestBeforeSubmit = true + ScopeEnforcement = RequireScope（已声明 AllowedScopes）
        TaskDeliveryGateService agentGate = CreateGateService(
            "gov-agent",
            Enum_ReviewPolicy.Agent,
            requireTestBeforeSubmit: true,
            scopeEnforcement: Enum_ScopeEnforcementMode.RequireScope,
            new StubVcsProvider(VcsCapabilities.GitDefault));

        TaskDetailSnapshot scopedTask = MakeTaskDetail(new TaskItem
        {
            Id = 101,
            Title = "自主优化（Agent 评审 + 已划定范围）",
            VerifyPreset = "default",
            AllowedScopes = ["Src/**"]
        });
        IReadOnlyList<WorkflowDiagnostic> agentDiags = agentGate.ValidateWorkflowGovernanceCompatibility(scopedTask, graph);
        Assert.DoesNotContain(agentDiags, d => !d.IsWarning);

        // 2. ScopeEnforcement = RequireScope 且 AllowedScopes 为空：
        //    - 默认 requirePlanApproval=false 应阻断并提示开启实现前方案审批
        TaskDetailSnapshot unscopedDefault = MakeTaskDetail(new TaskItem { Id = 102, Title = "未划定范围（默认）", VerifyPreset = "default" });
        IReadOnlyList<WorkflowDiagnostic> unscopedDefaultDiags = agentGate.ValidateWorkflowGovernanceCompatibility(unscopedDefault, graph);
        Assert.Contains(unscopedDefaultDiags, d => d.Code == "WORKFLOW_GOVERNANCE_SCOPE_REQUIRED");

        //    - 开启 requirePlanApproval=true 后通过预检（draft_plan submit_plan + approve_plan 实现前审批）
        TaskDetailSnapshot unscopedWithPlanApproval = MakeTaskDetail(new TaskItem
        {
            Id = 103,
            Title = "未划定范围（开启方案审批）",
            VerifyPreset = "default",
            WorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["requirePlanApproval"] = "true" }
        });
        IReadOnlyList<WorkflowDiagnostic> unscopedApprovedDiags = agentGate.ValidateWorkflowGovernanceCompatibility(unscopedWithPlanApproval, graph);
        Assert.DoesNotContain(unscopedApprovedDiags, d => !d.IsWarning);

        // 3. ReviewPolicy = RequiredHuman：
        //    - 默认 requireFinalApproval=false 应阻断并提示开启交付前人工终审
        TaskDeliveryGateService humanGate = CreateGateService(
            "gov-human",
            Enum_ReviewPolicy.RequiredHuman,
            requireTestBeforeSubmit: true,
            scopeEnforcement: Enum_ScopeEnforcementMode.Off,
            new StubVcsProvider(VcsCapabilities.GitDefault));

        TaskDetailSnapshot humanDefault = MakeTaskDetail(new TaskItem { Id = 104, Title = "人工终审（默认）", VerifyPreset = "default" });
        Assert.Contains(
            humanGate.ValidateWorkflowGovernanceCompatibility(humanDefault, graph),
            d => d.Code == "WORKFLOW_GOVERNANCE_HUMAN_REVIEW_REQUIRED");

        //    - 开启 requireFinalApproval=true 后通过预检（final_approval 位于实现/验证后且直达 deliver）
        TaskDetailSnapshot humanEnabled = MakeTaskDetail(new TaskItem
        {
            Id = 105,
            Title = "人工终审（开启终审放行）",
            VerifyPreset = "default",
            WorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["requireFinalApproval"] = "true" }
        });
        Assert.DoesNotContain(humanGate.ValidateWorkflowGovernanceCompatibility(humanEnabled, graph), d => !d.IsWarning);

        // 4. Unity + SVN + InPlaceBackup 场景（非 Git 原地备份模式，全部 4 项策略组合均通过无 VCS 报错）
        TaskDeliveryGateService svnInPlaceGate = CreateGateService(
            "gov-svn-inplace",
            Enum_ReviewPolicy.RequiredHuman,
            requireTestBeforeSubmit: true,
            scopeEnforcement: Enum_ScopeEnforcementMode.RequireScope,
            new StubVcsProvider(VcsCapabilities.SvnDefault.WithIsolationMode(Enum_WorkspaceIsolationMode.InPlaceBackup)));

        TaskDetailSnapshot svnTask = MakeTaskDetail(new TaskItem
        {
            Id = 106,
            Title = "Unity SVN 原地自主优化",
            VerifyPreset = "default",
            WorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["requirePlanApproval"] = "true",
                ["requireFinalApproval"] = "true",
                ["benchmarkResourceLock"] = "unity-editor"
            }
        });
        IReadOnlyList<WorkflowDiagnostic> svnDiags = svnInPlaceGate.ValidateWorkflowGovernanceCompatibility(svnTask, graph);
        Assert.DoesNotContain(svnDiags, d => !d.IsWarning);
    }

    private TaskDeliveryGateService CreateGateService(
        string name,
        Enum_ReviewPolicy reviewPolicy,
        bool requireTestBeforeSubmit,
        Enum_ScopeEnforcementMode scopeEnforcement,
        IVcsWorkspaceProvider vcsProvider)
    {
        string repoRoot = Path.Combine(_tempRoot, name, "repo");
        string dataDir = Path.Combine(_tempRoot, name, "data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = name,
            RepositoryName = name,
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            ReviewPolicy = reviewPolicy,
            RequireTestBeforeSubmit = requireTestBeforeSubmit,
            ScopeEnforcement = scopeEnforcement
        };

        SqliteTaskRepository repo = new(Path.Combine(dataDir, "board.db"));
        TaskBoardService board = new(repo, cfg, new BoardChangeNotifier());
        return new TaskDeliveryGateService(board, vcsProvider);
    }

    private static TaskDetailSnapshot MakeTaskDetail(TaskItem task)
    {
        return new TaskDetailSnapshot
        {
            Task = task,
            Prerequisites = [],
            Dependents = [],
            Messages = [],
            Attachments = [],
            Subtasks = [],
            Events = []
        };
    }

    private static void WriteSkill(string skillsRoot, string id, string name, string body)
    {
        string dir = Path.Combine(skillsRoot, id);
        Directory.CreateDirectory(dir);
        File.WriteAllText(
            Path.Combine(dir, "SKILL.md"),
            $"---\nname: {name}\ndescription: Test skill {id}\ntags:\n  - test\n---\n{body}\n",
            new UTF8Encoding(false));
    }

    private static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diags)
        => string.Join(" | ", diags.Select(d => $"{d.Code}({d.StepId ?? "-"}): {d.Message}"));

    private sealed class StubVcsProvider(VcsCapabilities capabilities) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities { get; } = capabilities;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("base-rev");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotImplementedException();
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>());
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(new VcsCandidateSnapshot());
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) => Task.FromResult(new VcsApplyResult { Succeeded = true });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(false);
    }
}
