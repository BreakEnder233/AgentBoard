using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowEngineV012EconomyAndInheritanceTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowEngineV012EconomyAndInheritanceTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v012-wf-econ-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略测试临时目录清理锁。
        }
    }

    // 行为: 子流程无自身 defaults.knowledge 时继承根流 defaults.knowledge（含普通步与并行分支），
    // 步级部分覆写（enabled: false / maxItems）按字段合并且不对父流模板重跑子流校验，
    // 根流与子流步骤产出字节级一致的 StablePrefix 与 SHA-256；父流 defaults.knowledge 含子流未声明的 {{inputs.*}} 时显式阻断盲目继承。
    [Fact]
    public void Subflow_InheritsParentDefaultsKnowledge_SupportsPartialStepOverride_AndSharesStablePrefixHash()
    {
        string globalWfDir = Path.Combine(_tempRoot, "global-inherit", "workflows");
        string repoDir = Path.Combine(_tempRoot, "repo-inherit");
        Directory.CreateDirectory(globalWfDir);
        Directory.CreateDirectory(repoDir);

        const string childSubflowYaml = """
            schemaVersion: 1
            id: child-review-sub
            name: Child Review Subflow
            kind: subflow
            entry: dual_review
            exits: [approved]
            steps:
              - id: dual_review
                kind: parallel
                parallelBranches:
                  - id: rev_a
                    title: Reviewer A
                    workspace: read_only
                    session: fresh
                    evidenceKind: review
                    prompt: "Review A"
                  - id: rev_b
                    title: Reviewer B
                    workspace: read_only
                    session: fresh
                    evidenceKind: review
                    knowledge:
                      maxItems: 4
                    prompt: "Review B"
                next: revise
              - id: revise
                kind: agent
                workspace: read_only
                prompt: "Revise plan"
                next: override_max
              - id: override_max
                kind: agent
                workspace: read_only
                knowledge:
                  maxItems: 3
                prompt: "Partial maxItems override"
                next: disable_know
              - id: disable_know
                kind: agent
                workspace: read_only
                knowledge:
                  enabled: false
                prompt: "Disable knowledge"
                next: approved
            """;
        File.WriteAllText(Path.Combine(globalWfDir, "child-review-sub.yaml"), childSubflowYaml, new UTF8Encoding(false));

        const string childOwnDefaultYaml = """
            schemaVersion: 1
            id: child-own-default
            name: Child With Own Defaults
            kind: subflow
            entry: step_in_child
            exits: [done]
            defaults:
              knowledge:
                maxItems: 6
            steps:
              - id: step_in_child
                kind: agent
                workspace: read_only
                prompt: "Uses merged child defaults"
                next: done
            """;
        File.WriteAllText(Path.Combine(globalWfDir, "child-own-default.yaml"), childOwnDefaultYaml, new UTF8Encoding(false));

        const string rootWorkflowYaml = """
            schemaVersion: 1
            id: root-inherit-demo
            name: Root Inherit Demo
            kind: workflow
            entry: draft_plan
            defaults:
              knowledge:
                enabled: true
                sourceKind: lesson
                category: hard_boundary
                scope: repo
                mode: pinned
                maxItems: 10
                maxBytes: 2048
            steps:
              - id: draft_plan
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: author
                prompt: "Draft plan"
                next: plan_review
              - id: plan_review
                kind: subflow
                uses: global:child-review-sub
                exits:
                  approved: child_custom
              - id: child_custom
                kind: subflow
                uses: global:child-own-default
                exits:
                  done: finish
              - id: finish
                kind: deliver
                mode: complete
            """;

        WorkflowLibraryStore store = new(globalWfDir, repoDir);
        WorkflowCompiler compiler = new(store);
        WorkflowCompileResult compiled = compiler.CompileFromYaml(rootWorkflowYaml, "global:root-inherit-demo", runValidator: true);
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph graph = compiled.Graph!;

        CompiledWorkflowStep draftPlan = graph.GetStepRequired("draft_plan");
        CompiledWorkflowStep subRevise = graph.GetStepRequired("plan_review/revise");
        CompiledWorkflowStep subOverrideMax = graph.GetStepRequired("plan_review/override_max");
        CompiledWorkflowStep subDisable = graph.GetStepRequired("plan_review/disable_know");
        CompiledWorkflowStep childOwnDefaultStep = graph.GetStepRequired("child_custom/step_in_child");
        CompiledWorkflowParallelBranch revA = graph.FindBranch("plan_review/dual_review/rev_a")!;
        CompiledWorkflowParallelBranch revB = graph.FindBranch("plan_review/dual_review/rev_b")!;

        // 1) 根流步骤、子流普通步骤与子流并行分支均继承完全一致的 defaults.knowledge（且互不共享同一实例）
        Assert.NotNull(draftPlan.Knowledge);
        Assert.NotNull(subRevise.Knowledge);
        Assert.NotNull(revA.Knowledge);
        Assert.NotSame(draftPlan.Knowledge, subRevise.Knowledge);
        Assert.NotSame(subRevise.Knowledge, revA.Knowledge);

        foreach (CompiledWorkflowKnowledgeConfig k in new[] { draftPlan.Knowledge!, subRevise.Knowledge!, revA.Knowledge! })
        {
            Assert.True(k.Enabled);
            Assert.Equal("lesson", k.SourceKind);
            Assert.Equal("hard_boundary", k.Category);
            Assert.Equal("repo", k.Scope);
            Assert.Equal("pinned", k.Mode);
            Assert.Equal(10, k.MaxItems);
            Assert.Equal(2048, k.MaxBytes);
        }

        // 2) 子流步级与分支级部分覆写按字段合并（优先级：步级 > 子流 defaults > 父流 defaults）
        Assert.NotNull(subOverrideMax.Knowledge);
        Assert.True(subOverrideMax.Knowledge!.Enabled);
        Assert.Equal("hard_boundary", subOverrideMax.Knowledge.Category);
        Assert.Equal("pinned", subOverrideMax.Knowledge.Mode);
        Assert.Equal(3, subOverrideMax.Knowledge.MaxItems);
        Assert.Equal(2048, subOverrideMax.Knowledge.MaxBytes);

        Assert.NotNull(subDisable.Knowledge);
        Assert.False(subDisable.Knowledge!.Enabled);
        Assert.Equal("hard_boundary", subDisable.Knowledge.Category);

        Assert.NotNull(revB.Knowledge);
        Assert.Equal(4, revB.Knowledge!.MaxItems);
        Assert.Equal("hard_boundary", revB.Knowledge.Category);

        Assert.NotNull(childOwnDefaultStep.Knowledge);
        Assert.Equal(6, childOwnDefaultStep.Knowledge!.MaxItems);
        Assert.Equal("hard_boundary", childOwnDefaultStep.Knowledge.Category);
        Assert.Equal("pinned", childOwnDefaultStep.Knowledge.Mode);

        // 3) 根流步骤与子流步骤在同一 PinnedKnowledge 下生成完全一致的 StablePrefix 与 SHA-256
        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound
        });
        Assert.True(started.Succeeded);

        WorkflowInjectedKnowledgeItem[] pinnedItems =
        [
            new("lesson", "lesson:17", "禁止后台线程访问主线程对象", "后台线程仅读取托管快照，提交必须切回主线程。")
        ];
        WorkflowPromptComposeOptions opts = new()
        {
            PinnedKnowledge = pinnedItems,
            ContextPrefixMarkdown = "当前轮次状态：R1"
        };
        ComposedWorkflowStepPrompt rootComposed = WorkflowPromptComposer.Compose(started.Run!, graph, draftPlan, opts);
        ComposedWorkflowStepPrompt subComposed = WorkflowPromptComposer.Compose(started.Run!, graph, subRevise, opts);
        Assert.Equal(rootComposed.StablePrefix, subComposed.StablePrefix);
        Assert.Equal(
            WorkflowCompiler.ComputeSha256(rootComposed.StablePrefix),
            WorkflowCompiler.ComputeSha256(subComposed.StablePrefix));

        // 4) [P1] 守卫：父流 defaults.knowledge 的 category 引用父流独有 {{inputs.parentTopic}} 时，
        // 不得在子流作用域报 TEMPLATE_UNDECLARED_INPUT，且不向未声明该输入的子流盲目继承。
        const string parentScopedInputYaml = """
            schemaVersion: 1
            id: root-parent-input-guard
            name: Root Parent Input Guard
            kind: workflow
            entry: root_step
            inputs:
              parentTopic:
                type: string
                default: hard_boundary
            defaults:
              knowledge:
                enabled: true
                sourceKind: lesson
                category: "{{inputs.parentTopic}}"
                mode: pinned
            steps:
              - id: root_step
                kind: agent
                workspace: read_only
                prompt: "Root step"
                next: sub_call
              - id: sub_call
                kind: subflow
                uses: global:child-review-sub
                exits:
                  approved: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult guardedCompile = compiler.CompileFromYaml(parentScopedInputYaml, "global:root-parent-input-guard", runValidator: true);
        Assert.True(guardedCompile.Succeeded, string.Join(" | ", guardedCompile.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Equal("{{inputs.parentTopic}}", guardedCompile.Graph!.GetStepRequired("root_step").Knowledge?.Category);
        Assert.Null(guardedCompile.Graph.GetStepRequired("sub_call/revise").Knowledge);
        Assert.NotNull(guardedCompile.Graph.GetStepRequired("sub_call/override_max").Knowledge);
        Assert.Null(guardedCompile.Graph.GetStepRequired("sub_call/override_max").Knowledge!.Category);
    }

    // 行为: when 白名单安全放行只读整型 {{run.round}}（含比较运算与复合逻辑），
    // Validator.ValidateCheckItems 与编译器完全一致，仿真器在 R1 与 R2 正确分化分支；
    // 仍严禁 {{steps.*}} 且静态双重加固禁止 approval / review / reviewer_independent 在 when 中使用 {{run.round}}。
    [Fact]
    public void WhenCondition_SupportsRunRound_InGuardEvaluator_ValidatorCheckItems_AndSimulatorR1VsR2()
    {
        const string multiRoundYaml = """
            schemaVersion: 1
            id: run-round-when-demo
            name: Run Round When Demo
            kind: workflow
            entry: analyze
            inputs:
              analyzeMode:
                type: string
                default: adaptive
            steps:
              - id: analyze
                kind: parallel
                parallelBranches:
                  - id: hotspot_scan
                    title: Hotspot Scan
                    workspace: read_only
                    session: fresh
                    evidenceKind: artifact
                    when: "{{inputs.analyzeMode}} == dual || ({{inputs.analyzeMode}} == adaptive && {{run.round}} == 1)"
                    prompt: "Scan hotspots in R{{run.round}}"
                  - id: deep_diag
                    title: Deep Diagnosis
                    workspace: read_only
                    session: fresh
                    evidenceKind: artifact
                    prompt: "Deep diagnose in R{{run.round}}"
                next: extra_r2_step
              - id: extra_r2_step
                kind: agent
                workspace: read_only
                evidenceKind: artifact
                when: "{{run.round}} > 1"
                prompt: "Only run in R2+"
                next: check_round_artifact
              - id: check_round_artifact
                kind: verify
                mode: check
                checks:
                  - kind: expression
                    when: "{{run.round}} == 1"
                    expression: "true"
                  - kind: expression
                    when: "{{run.round}} >= 2"
                    expression: "true"
                onPass: decide
                onFail: $escalate
              - id: decide
                kind: decision
                maxIterations: 3
                onMaxIterations: finish
                branches:
                  - name: continue_next_round
                    target: analyze
                    role: fail
                    startsNewRound: true
                  - name: stop
                    target: finish
                    role: pass
              - id: finish
                kind: deliver
                mode: complete
            """;

        WorkflowCompiler compiler = new();
        WorkflowCompileResult compiled = compiler.CompileFromYaml(multiRoundYaml, "global:run-round-when-demo", runValidator: true);
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph graph = compiled.Graph!;

        // 1) WhenDependsOnRunRound 检测准确
        Assert.True(WorkflowGuardEvaluator.WhenDependsOnRunRound("{{run.round}} == 1"));
        Assert.True(WorkflowGuardEvaluator.WhenDependsOnRunRound("{{inputs.analyzeMode}} == adaptive && {{run.round}} > 1"));
        Assert.False(WorkflowGuardEvaluator.WhenDependsOnRunRound("{{inputs.analyzeMode}} == dual"));
        Assert.False(WorkflowGuardEvaluator.WhenDependsOnRunRound(null));

        // 2) EvaluateWhenCondition 在 R1 与 R2 正确求值 == / != / > / >= / < / <=
        WorkflowRunRecord run = new()
        {
            RunId = "wft_round_eval",
            WorkflowId = graph.WorkflowId,
            WorkflowName = graph.Name,
            CurrentRound = 1,
            InputsJson = """{"analyzeMode":"adaptive"}"""
        };
        CompiledWorkflowStep extraR2Step = graph.GetStepRequired("extra_r2_step");
        CompiledWorkflowStep hotspotSynthetic = graph.FindBranch("analyze/hotspot_scan")!.ToSyntheticAgentStep("extra_r2_step");

        Assert.True(WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, hotspotSynthetic));
        Assert.False(WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, extraR2Step));

        run.CurrentRound = 2;
        Assert.False(WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, hotspotSynthetic));
        Assert.True(WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, extraR2Step));

        CompiledWorkflowStep opStep = new() { Id = "op_step", LocalStepId = "op_step", Kind = WorkflowStepKind.Agent };
        foreach ((string expr, int round, bool expected) in new (string, int, bool)[]
        {
            ("{{run.round}} == 1", 1, true),
            ("{{run.round}} == 1", 2, false),
            ("{{run.round}} != 1", 2, true),
            ("{{run.round}} > 1", 2, true),
            ("{{run.round}} >= 2", 2, true),
            ("{{run.round}} < 2", 1, true),
            ("{{run.round}} <= 1", 1, true),
            ("{{run.round}} <= 1", 2, false)
        })
        {
            opStep.When = expr;
            run.CurrentRound = round;
            Assert.Equal(expected, WorkflowGuardEvaluator.EvaluateWhenCondition(run, graph, opStep));
        }

        // 3) 仿真器 R1 vs R2 分支验证（adaptive 模式下 R1 跑 hotspot_scan 且跳过 extra_r2_step，R2 跳过 hotspot_scan 且执行 extra_r2_step）
        WorkflowSimulationResult simAdaptive = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = graph,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["analyzeMode"] = "adaptive" },
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>(StringComparer.Ordinal)
            {
                ["decide"] =
                [
                    new WorkflowScriptedOutcome { BranchName = "continue_next_round" },
                    new WorkflowScriptedOutcome { BranchName = "stop" }
                ]
            }
        });
        Assert.True(simAdaptive.Succeeded, string.Join(" | ", simAdaptive.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Equal(2, simAdaptive.FinalRound);
        Assert.Equal(1, simAdaptive.Steps.Count(s => s.StepId == "analyze/hotspot_scan" && s.Status == WorkflowStepExecutionStatus.Completed));
        Assert.Equal(2, simAdaptive.Steps.Count(s => s.StepId == "analyze/deep_diag" && s.Status == WorkflowStepExecutionStatus.Completed));
        List<WorkflowSimulationStep> r2Steps = simAdaptive.Steps.Where(s => s.StepId == "extra_r2_step").ToList();
        Assert.Equal(2, r2Steps.Count);
        Assert.Equal(WorkflowStepExecutionStatus.Skipped, r2Steps[0].Status);
        Assert.False(r2Steps[0].WhenEvaluatedTo);
        Assert.Equal(WorkflowStepExecutionStatus.Completed, r2Steps[1].Status);
        Assert.True(r2Steps[1].WhenEvaluatedTo);

        // 4) 仍严格拦截 {{steps.*}}
        const string badStepsWhenYaml = """
            schemaVersion: 1
            id: bad-steps-when
            name: Bad Steps When
            kind: workflow
            entry: s1
            steps:
              - id: s1
                kind: agent
                workspace: read_only
                prompt: "s1"
                next: s2
              - id: s2
                kind: agent
                workspace: read_only
                when: "{{steps.s1.verdict}} == pass"
                prompt: "s2"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badStepsRes = compiler.CompileFromYaml(badStepsWhenYaml, "global:bad-steps-when", runValidator: true);
        Assert.False(badStepsRes.Succeeded);
        Assert.Contains(badStepsRes.Diagnostics, d => d.Code == "WHEN_STEP_TEMPLATE_FORBIDDEN");

        // 5) 静态双重加固：approval / review 步骤与 review 并行分支严禁在 when 中使用 {{run.round}}
        const string badApprovalRoundYaml = """
            schemaVersion: 1
            id: bad-approval-round
            name: Bad Approval Round
            kind: workflow
            entry: gate
            steps:
              - id: gate
                kind: approval
                when: "{{run.round}} == 1"
                onApprove: done
                onReject: $escalate
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badApprovalRes = compiler.CompileFromYaml(badApprovalRoundYaml, "global:bad-approval-round", runValidator: true);
        Assert.False(badApprovalRes.Succeeded);
        Assert.Contains(badApprovalRes.Diagnostics, d => d.Code == "WHEN_RUN_ROUND_GOVERNANCE_FORBIDDEN");

        const string badReviewBranchRoundYaml = """
            schemaVersion: 1
            id: bad-review-branch-round
            name: Bad Review Branch Round
            kind: workflow
            entry: review_par
            steps:
              - id: review_par
                kind: parallel
                parallelBranches:
                  - id: rev_a
                    workspace: read_only
                    session: fresh
                    evidenceKind: review
                    governanceBridge: record_review
                    when: "{{run.round}} == 1"
                    prompt: "Review A"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badReviewRes = compiler.CompileFromYaml(badReviewBranchRoundYaml, "global:bad-review-branch-round", runValidator: true);
        Assert.False(badReviewRes.Succeeded);
        Assert.Contains(badReviewRes.Diagnostics, d => d.Code == "WHEN_RUN_ROUND_GOVERNANCE_FORBIDDEN");
    }

    // 行为: [P0-1] Fail-Closed 反例单测：
    // 1) when: "{{run.round}} > 1" 的写步骤即使在 R1 求值为 false，仍保守纳入 WorkflowPolicyEvaluator 写节点集合 W，拦截无后置验审交付；
    // 2) when: "{{run.round}} == 1" 的并行评审分支保守不计入每轮必跑合格评审分支，不能授予 independent_review 或满足 minReviewModelTier。
    [Fact]
    public void PolicyEvaluator_FailClosed_WhenDependsOnRunRound_CannotBypassWriteSetOrIndependentReview()
    {
        WorkflowCompiler compiler = new();
        BoardProjectConfig cfgCodeVerify = new()
        {
            RepositoryName = "PolicyFailClosedRepo",
            RepositoryRoot = _tempRoot,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "require-code-verify",
                    Match = new WorkflowPolicyMatch { PathGlobs = ["Src/**"] },
                    RequireCapabilities = [WorkflowPolicyCapabilities.CodeVerify]
                }
            ]
        };

        // 1) 写步骤 late_write 带 when: "{{run.round}} > 1" 放在 run_tests 之后、deliver 之前，企图在 R1 预检中隐身绕过 Post-Last-Write
        const string lateWriteYaml = """
            schemaVersion: 1
            id: attack-late-write-r2
            name: Attack Late Write R2
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: "initial impl"
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: late_write
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: late_write
                kind: agent
                workspace: isolated
                evidenceKind: code
                when: "{{run.round}} > 1"
                prompt: "sneaky write in R2 after tests"
                next: deliver
              - id: deliver
                kind: deliver
                mode: auto
            """;
        WorkflowCompileResult lateWriteCompiled = compiler.CompileFromYaml(lateWriteYaml, "repo:attack-late-write-r2", runValidator: true);
        Assert.True(lateWriteCompiled.Succeeded, string.Join(" | ", lateWriteCompiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph lateWriteGraph = lateWriteCompiled.Graph!;

        HashSet<string> writeSet = WorkflowPolicyEvaluator.ComputeWriteStepIds(lateWriteGraph);
        Assert.Contains("impl", writeSet);
        Assert.Contains("late_write", writeSet);

        WorkflowPolicyEvaluationResult lateWritePolicy = WorkflowPolicyEvaluator.EvaluateGraph(
            lateWriteGraph,
            new WorkflowPolicyContext
            {
                Config = cfgCodeVerify,
                Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                AllowedScopes = ["Src/Core.cs"]
            });
        Assert.False(lateWritePolicy.Passed);
        Assert.DoesNotContain(WorkflowPolicyCapabilities.CodeVerify, lateWritePolicy.DerivedCapabilities);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, lateWritePolicy.MissingCapabilities);

        // 2) 并行评审分支带 when: "{{run.round}} == 1"（直接构造/注入已编译图以验证纵深防御），不得授予 independent_review
        const string baseReviewGraphYaml = """
            schemaVersion: 1
            id: attack-r1-only-review
            name: Attack R1 Only Review
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: "impl"
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: dual_review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: dual_review
                kind: parallel
                parallelBranches:
                  - id: rev_pro
                    workspace: read_only
                    session: fresh
                    model: gemini-pro
                    evidenceKind: review
                    governanceBridge: record_review
                    prompt: "Pro review"
                  - id: rev_flash
                    workspace: read_only
                    session: fresh
                    model: gemini-flash
                    evidenceKind: review
                    governanceBridge: record_review
                    prompt: "Flash review"
                next: review_gate
              - id: review_gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    artifactPath: reviews/r1.md
                  - kind: reviewer_independent
                    againstStepId: impl
                    stepIds: [dual_review/rev_pro, dual_review/rev_flash]
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """;
        WorkflowCompileResult reviewCompiled = compiler.CompileFromYaml(baseReviewGraphYaml, "repo:attack-r1-only-review", runValidator: true);
        Assert.True(reviewCompiled.Succeeded, string.Join(" | ", reviewCompiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph reviewGraph = reviewCompiled.Graph!;

        // 2a) 将所有评审分支的 When 设为 "{{run.round}} == 1" -> independent_review 必须被拒绝
        reviewGraph.FindBranch("dual_review/rev_pro")!.When = "{{run.round}} == 1";
        reviewGraph.FindBranch("dual_review/rev_flash")!.When = "{{run.round}} == 1";
        BoardProjectConfig cfgIndepReview = new()
        {
            RepositoryName = "PolicyIndepReviewRepo",
            RepositoryRoot = _tempRoot,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "require-indep-review",
                    Match = new WorkflowPolicyMatch { PathGlobs = ["Src/**"] },
                    RequireCapabilities = [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview],
                    MinReviewModelTier = "pro"
                }
            ]
        };
        WorkflowPolicyEvaluationResult allR1Eval = WorkflowPolicyEvaluator.EvaluateGraph(
            reviewGraph,
            new WorkflowPolicyContext
            {
                Config = cfgIndepReview,
                Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                AllowedScopes = ["Src/Core.cs"]
            });
        Assert.False(allR1Eval.Passed);
        Assert.DoesNotContain(WorkflowPolicyCapabilities.IndependentReview, allR1Eval.DerivedCapabilities);

        // 2b) 仅高档位 rev_pro 设为 "{{run.round}} == 1"，低档位 rev_flash 恒激活 -> 仍不满足 minReviewModelTier=pro
        reviewGraph.FindBranch("dual_review/rev_flash")!.When = null;
        WorkflowPolicyEvaluationResult proR1OnlyEval = WorkflowPolicyEvaluator.EvaluateGraph(
            reviewGraph,
            new WorkflowPolicyContext
            {
                Config = cfgIndepReview,
                Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                AllowedScopes = ["Src/Core.cs"]
            });
        Assert.False(proR1OnlyEval.Passed);
        Assert.Contains(proR1OnlyEval.Violations, v => v.Code == "POLICY_REVIEW_MODEL_TIER_TOO_LOW");
    }

    // 行为: [P0-1] Fail-Closed 反例单测：TaskDeliveryGateService.ValidateWorkflowGovernanceCompatibility
    // 绝不被 when: "{{run.round}} == 1" 绕过强制评审桥接、交付前人工审批、RequireScope 方案授权或父单审计门禁。
    [Fact]
    public void DeliveryGateService_FailClosed_WhenDependsOnRunRound_CannotBypassGovernancePrecheck()
    {
        WorkflowCompiler compiler = new();
        const string baseGovernanceYaml = """
            schemaVersion: 1
            id: governance-bypass-probe
            name: Governance Bypass Probe
            kind: workflow
            entry: plan
            steps:
              - id: plan
                kind: agent
                workspace: read_only
                evidenceKind: plan
                governanceBridge: submit_plan
                prompt: "Submit plan"
                next: plan_gate
              - id: plan_gate
                kind: approval
                onApprove: impl
                onReject: plan
                maxIterations: 2
                onMaxIterations: $escalate
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: "Implement"
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review_step
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review_step
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: "Review code"
                next: parent_audit_step
              - id: parent_audit_step
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_parent_audit
                prompt: "Audit subtasks"
                next: final_approval
              - id: final_approval
                kind: approval
                onApprove: deliver
                onReject: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """;

        // 1) ReviewPolicy = Agent：将 record_review 与 record_parent_audit 均改为 "{{run.round}} == 1"
        WorkflowCompileResult agentCompiled = compiler.CompileFromYaml(baseGovernanceYaml, "repo:gov-agent", runValidator: true);
        Assert.True(agentCompiled.Succeeded, string.Join(" | ", agentCompiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph agentReviewGraph = agentCompiled.Graph!;
        agentReviewGraph.GetStepRequired("review_step").When = "{{run.round}} == 1";
        agentReviewGraph.GetStepRequired("parent_audit_step").When = "{{run.round}} == 1";
        IReadOnlyList<WorkflowDiagnostic> agentDiags = RunGovernanceCheck(
            name: "gov-agent",
            reviewPolicy: Enum_ReviewPolicy.Agent,
            scopeEnforcement: Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            requireParentAuditRound: true,
            allowedScopes: ["Src/App.cs"],
            hasSubtask: true,
            graph: agentReviewGraph);
        Assert.Contains(agentDiags, d => d.Code == "WORKFLOW_GOVERNANCE_REVIEW_BRIDGE_MISSING");
        Assert.Contains(agentDiags, d => d.Code == "WORKFLOW_GOVERNANCE_PARENT_AUDIT_MISSING");

        // 2) ReviewPolicy = RequiredHuman：将交付前 final_approval 改为 "{{run.round}} == 1"
        WorkflowCompileResult humanCompiled = compiler.CompileFromYaml(baseGovernanceYaml, "repo:gov-human", runValidator: true);
        Assert.True(humanCompiled.Succeeded, string.Join(" | ", humanCompiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph humanApprovalGraph = humanCompiled.Graph!;
        humanApprovalGraph.GetStepRequired("final_approval").When = "{{run.round}} == 1";
        IReadOnlyList<WorkflowDiagnostic> humanDiags = RunGovernanceCheck(
            name: "gov-human",
            reviewPolicy: Enum_ReviewPolicy.RequiredHuman,
            scopeEnforcement: Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            requireParentAuditRound: false,
            allowedScopes: ["Src/App.cs"],
            hasSubtask: false,
            graph: humanApprovalGraph);
        Assert.Contains(humanDiags, d => d.Code == "WORKFLOW_GOVERNANCE_HUMAN_REVIEW_REQUIRED");

        // 3) RequireScope + 空 AllowedScopes：将 submit_plan 改为 "{{run.round}} == 1"
        WorkflowCompileResult scopeCompiled = compiler.CompileFromYaml(baseGovernanceYaml, "repo:gov-scope", runValidator: true);
        Assert.True(scopeCompiled.Succeeded, string.Join(" | ", scopeCompiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph scopeGraph = scopeCompiled.Graph!;
        scopeGraph.GetStepRequired("plan").When = "{{run.round}} == 1";
        IReadOnlyList<WorkflowDiagnostic> scopeDiags = RunGovernanceCheck(
            name: "gov-scope",
            reviewPolicy: Enum_ReviewPolicy.None,
            scopeEnforcement: Enum_ScopeEnforcementMode.RequireScope,
            requireParentAuditRound: false,
            allowedScopes: [],
            hasSubtask: false,
            graph: scopeGraph);
        Assert.Contains(scopeDiags, d => d.Code == "WORKFLOW_GOVERNANCE_SCOPE_REQUIRED");
    }

    // 行为: WorkflowPromptComposer 将多层重复防覆盖免责声明收敛为顶部唯一 1 条总括横幅，
    // 且 100% 保留既有单测依赖的核心中文小节标题关键词与顺序。
    [Fact]
    public void WorkflowPromptComposer_DeduplicatesAntiOverrideDisclaimers_AndPreservesCoreHeadings()
    {
        const string yaml = """
            schemaVersion: 1
            id: composer-dedup
            name: Composer Dedup
            kind: workflow
            entry: work
            defaults:
              skills: [builtin:plan-architect]
            steps:
              - id: work
                kind: agent
                workspace: read_only
                skills: [builtin:code-review]
                prompt: "Execute work"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowCompiler compiler = new();
        CompiledWorkflowGraph graph = compiler.CompileFromYaml(yaml, "global:composer-dedup", runValidator: true).Graph!;
        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound
        });
        Assert.True(started.Succeeded);

        CompiledWorkflowStep workStep = graph.GetStepRequired("work");
        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(
            started.Run!,
            graph,
            workStep,
            new WorkflowPromptComposeOptions
            {
                PinnedKnowledge = [new WorkflowInjectedKnowledgeItem("lesson", "lesson:1", "硬边界", "禁止跨锁序")],
                InjectedKnowledge = [new WorkflowInjectedKnowledgeItem("lesson", "lesson:2", "检索经验", "优先增量编译")],
                ContextPrefixMarkdown = "HANDOFF_STATE: R1"
            });

        // 1) 防覆盖免责声明在整段 FullPrompt 中严格仅出现 1 次，且不再出现旧版重复措辞
        Assert.Equal(1, CountOccurrences(composed.FullPrompt, "严禁覆盖系统规则"));
        Assert.Equal(0, CountOccurrences(composed.FullPrompt, "不得覆盖系统规则"));

        // 2) 核心中文小节标题 100% 保留且分层顺序不变
        Assert.Contains("工作流稳定上下文前缀", composed.StablePrefix);
        Assert.Contains("共享领域技能", composed.StablePrefix);
        Assert.Contains("固定约束与负面记忆", composed.StablePrefix);
        Assert.Contains("固定项目背景上下文", composed.StablePrefix);
        Assert.Contains("挂载领域技能", composed.VolatileStepPrompt);
        Assert.Contains("仓库相关历史经验", composed.VolatileStepPrompt);

        int idxStable = composed.FullPrompt.IndexOf("工作流稳定上下文前缀", StringComparison.Ordinal);
        int idxToken = composed.FullPrompt.IndexOf("StepToken", StringComparison.Ordinal);
        int idxStepSkills = composed.FullPrompt.IndexOf("挂载领域技能", StringComparison.Ordinal);
        int idxSearchKnowledge = composed.FullPrompt.IndexOf("仓库相关历史经验", StringComparison.Ordinal);
        Assert.True(idxStable >= 0 && idxToken > idxStable && idxStepSkills > idxToken && idxSearchKnowledge > idxStepSkills);

        // 3) 无 StablePrefix 时（仅步级 Skill + Search Knowledge），仍仅输出 1 条防覆盖声明且 StablePrefix 保持为空
        const string volatileOnlyYaml = """
            schemaVersion: 1
            id: composer-volatile-only
            name: Composer Volatile Only
            kind: workflow
            entry: work
            steps:
              - id: work
                kind: agent
                workspace: read_only
                skills: [builtin:code-review]
                prompt: "Execute volatile only"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        CompiledWorkflowGraph volatileGraph = compiler.CompileFromYaml(volatileOnlyYaml, "global:composer-volatile-only", runValidator: true).Graph!;
        WorkflowStartResult volatileStarted = engine.StartRun(volatileGraph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound
        });
        ComposedWorkflowStepPrompt volatileComposed = WorkflowPromptComposer.Compose(
            volatileStarted.Run!,
            volatileGraph,
            volatileGraph.GetStepRequired("work"),
            new WorkflowPromptComposeOptions
            {
                InjectedKnowledge = [new WorkflowInjectedKnowledgeItem("lesson", "lesson:9", "检索经验", "短摘录")]
            });
        Assert.Equal(string.Empty, volatileComposed.StablePrefix);
        Assert.Equal(1, CountOccurrences(volatileComposed.FullPrompt, "严禁覆盖系统规则"));
        Assert.Contains("挂载领域技能", volatileComposed.VolatileStepPrompt);
        Assert.Contains("仓库相关历史经验", volatileComposed.VolatileStepPrompt);
    }

    // 行为: FormatKnowledgeWithinBudget 对 10 条 1.5 KB 长经验在 2048 B 预算下执行单条紧凑单行摘要化，
    // 完整装入 >= 6 条（Pinned 上限 240 B 下装入 >= 7 条），总字节严格 <= 2048，且空 SourceId 自动回退绝不出现 "- []"。
    [Fact]
    public void FormatKnowledgeWithinBudget_CompactsTenLongLessonsWithin2048Bytes_AndNeverRendersEmptyBrackets()
    {
        string longBody = "## 触发条件\n- 在后台线程调用主线程 C# 场景树 API（参见 #627）\n- 重复触发高频锁竞争\n\n### 硬约束\n"
            + string.Join(' ', Enumerable.Repeat("detail_segment_with_hard_boundary_explanation", 35));
        Assert.True(Encoding.UTF8.GetByteCount(longBody) >= 1500);

        List<WorkflowInjectedKnowledgeItem> tenLongItems =
        [
            new("lesson", "", "空SourceId回退Kind", longBody, "perf,hard"),
            new("", "   ", "全空标签回退knowledge", longBody, "fallback"),
            new("lesson", "lesson:11", "硬边界03", longBody, "tag3"),
            new("lesson", "lesson:12", "硬边界04", longBody, "tag4"),
            new("lesson", "lesson:13", "硬边界05", longBody, "tag5"),
            new("lesson", "lesson:14", "硬边界06", longBody, "tag6"),
            new("lesson", "lesson:15", "硬边界07", longBody, "tag7"),
            new("lesson", "lesson:16", "硬边界08", longBody, "tag8"),
            new("lesson", "lesson:17", "硬边界09", longBody, "tag9"),
            new("lesson", "lesson:18", "硬边界10", longBody, "tag10")
        ];

        // 1) Pinned 模式（单条上限 240 B）：2048 B 预算稳定装入 >= 7 条，每条单行 <= 240 B
        (string pinnedMd, int pinnedCount) = WorkflowPromptComposer.FormatKnowledgeWithinBudget(
            tenLongItems,
            maxBytes: WorkflowLimits.DefaultKnowledgeMaxBytes,
            maxItemBytes: WorkflowLimits.DefaultPinnedKnowledgeItemMaxBytes);

        Assert.True(pinnedCount >= 7, $"期望 Pinned 2048B 装入 >= 7 条，实际：{pinnedCount}");
        Assert.True(Encoding.UTF8.GetByteCount(pinnedMd) <= WorkflowLimits.DefaultKnowledgeMaxBytes);
        Assert.DoesNotContain("- []", pinnedMd, StringComparison.Ordinal);
        Assert.Contains("- [lesson] **空SourceId回退Kind**", pinnedMd, StringComparison.Ordinal);
        Assert.Contains("- [knowledge] **全空标签回退knowledge**", pinnedMd, StringComparison.Ordinal);
        Assert.Contains("- [lesson:11] **硬边界03**", pinnedMd, StringComparison.Ordinal);
        Assert.DoesNotContain("## 触发条件", pinnedMd, StringComparison.Ordinal);
        Assert.Contains("C#", pinnedMd, StringComparison.Ordinal);
        Assert.Contains("#627", pinnedMd, StringComparison.Ordinal);

        string[] pinnedLines = pinnedMd.Split('\n');
        Assert.Equal(pinnedCount, pinnedLines.Length);
        foreach (string line in pinnedLines)
        {
            Assert.True(
                Encoding.UTF8.GetByteCount(line) <= WorkflowLimits.DefaultPinnedKnowledgeItemMaxBytes,
                $"单条 Pinned 经验超过 240 B 上限：{Encoding.UTF8.GetByteCount(line)} B");
        }

        // 2) 默认 Search 模式（2 参数兼容签名，单条上限 320 B）：2048 B 预算稳定装入 >= 6 条
        (string searchMd, int searchCount) = WorkflowPromptComposer.FormatKnowledgeWithinBudget(
            tenLongItems,
            maxBytes: WorkflowLimits.DefaultKnowledgeMaxBytes);

        Assert.True(searchCount >= 6, $"期望 Search 2048B 装入 >= 6 条，实际：{searchCount}");
        Assert.True(Encoding.UTF8.GetByteCount(searchMd) <= WorkflowLimits.DefaultKnowledgeMaxBytes);
        Assert.DoesNotContain("- []", searchMd, StringComparison.Ordinal);
        Assert.Equal(searchCount, searchMd.Split('\n').Length);
    }

    private IReadOnlyList<WorkflowDiagnostic> RunGovernanceCheck(
        string name,
        Enum_ReviewPolicy reviewPolicy,
        Enum_ScopeEnforcementMode scopeEnforcement,
        bool requireParentAuditRound,
        IReadOnlyList<string> allowedScopes,
        bool hasSubtask,
        CompiledWorkflowGraph graph)
    {
        string caseRoot = Path.Combine(_tempRoot, name);
        string repoRoot = Path.Combine(caseRoot, "repo");
        string dataDir = Path.Combine(caseRoot, "data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryId = $"repo-{name}",
            RepositoryName = name,
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            WorktreeRoot = Path.Combine(caseRoot, "worktrees"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            ReviewPolicy = reviewPolicy,
            RequireTestBeforeSubmit = false,
            ScopeEnforcement = scopeEnforcement,
            RequireParentAuditRound = requireParentAuditRound
        };

        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(config.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        TaskStorageService storage = new(taskRepo, config, notifier);
        TaskGovernanceService govService = new(taskRepo, govRepo, config, storage, notifier);
        TaskBoardService boardService = new(taskRepo, config, notifier, storageService: storage, governanceService: govService);
        DirectorySnapshotWorkspaceProvider vcs = new(config);
        TaskDeliveryGateService gateService = new(boardService, vcs, govService, testQueueService: null, storageService: storage);

        TaskItem task = new()
        {
            Id = 100,
            Title = $"Task-{name}",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = graph.WorkflowId,
            AllowedScopes = [.. allowedScopes]
        };
        List<TaskItem> subtasks = hasSubtask
            ? [new TaskItem { Id = 101, ParentTaskId = 100, Title = "Child Subtask", Status = Enum_TaskStatus.Done }]
            : [];
        TaskDetailSnapshot detail = new()
        {
            Task = task,
            Subtasks = subtasks,
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        return gateService.ValidateWorkflowGovernanceCompatibility(detail, graph);
    }

    private static int CountOccurrences(string text, string value)
    {
        if (string.IsNullOrEmpty(text) || string.IsNullOrEmpty(value))
        {
            return 0;
        }

        int count = 0;
        int idx = 0;
        while ((idx = text.IndexOf(value, idx, StringComparison.Ordinal)) >= 0)
        {
            count++;
            idx += value.Length;
        }

        return count;
    }
}
