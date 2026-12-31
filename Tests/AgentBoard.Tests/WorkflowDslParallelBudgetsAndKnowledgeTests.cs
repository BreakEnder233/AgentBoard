using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowDslParallelBudgetsAndKnowledgeTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowDslParallelBudgetsAndKnowledgeTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-subc-{Guid.NewGuid():N}");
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
            // Ignore temp cleanup locks
        }
    }

    // 行为: 新 Limits、FlexibleScalarToStringJsonConverter、顶层 budgets/contextPrefix、startsNewRound、knowledge(mode/scope/category)、maxBytes、resourceLock 校验与 YAML 往返序列化
    [Fact]
    public void DslLimits_NewFields_Validation_AndSerializerRoundTrip()
    {
        Assert.Equal(1000, WorkflowLimits.MaxAllowedTotalSteps);
        Assert.Equal(8, WorkflowLimits.MaxSkillsPerStep);
        Assert.Equal(6, WorkflowLimits.MaxParallelBranches);
        Assert.Equal(6144, WorkflowLimits.DefaultContextPrefixMaxBytes);
        Assert.Equal(32768, WorkflowLimits.MaxContextPrefixMaxBytes);
        Assert.Equal(5, WorkflowLimits.MaxContextPrefixFiles);

        // 1. FlexibleScalarToStringJsonConverter 兼容数字、字符串与 null
        WorkflowBudgetsSpec? parsedJsonBudget = JsonSerializer.Deserialize<WorkflowBudgetsSpec>(
            """{"maxTotalTokens":250000,"maxEstimatedCostUsd":3.75,"onBudgetExceeded":"$escalate"}""",
            BoardJsonOptions.McpCompact);
        Assert.NotNull(parsedJsonBudget);
        Assert.Equal("250000", parsedJsonBudget!.MaxTotalTokens);
        Assert.Equal("3.75", parsedJsonBudget.MaxEstimatedCostUsd);

        WorkflowBudgetsSpec? parsedTemplateBudget = JsonSerializer.Deserialize<WorkflowBudgetsSpec>(
            """{"maxTotalTokens":"{{inputs.tok}}","maxEstimatedCostUsd":null}""",
            BoardJsonOptions.McpCompact);
        Assert.Equal("{{inputs.tok}}", parsedTemplateBudget!.MaxTotalTokens);
        Assert.Null(parsedTemplateBudget.MaxEstimatedCostUsd);

        // 2. 完整新字段 YAML 解析 -> 编译 -> 序列化 -> 再解析往返
        const string fullYaml = """
            schemaVersion: 1
            id: opt-loop-demo
            name: Opt Loop Demo
            entry: edit
            maxTotalSteps: 600
            inputs:
              maxTokens:
                type: string
                default: "100000"
              lockKey:
                type: string
                default: gpu-0
              extraSkills:
                type: string
                default: "builtin:code-review;builtin:test-fixer"
            contextPrefix:
              files:
                - AGENTS.md
                - docs/arch.md
              maxBytes: 8192
              includeMissingHint: false
            budgets:
              maxTotalTokens: "{{inputs.maxTokens}}"
              maxEstimatedCostUsd: 2.5
              onBudgetExceeded: finish
            defaults:
              skills:
                - builtin:plan-architect
              knowledge:
                enabled: true
                sourceKind: lesson
                category: negative_memory
                scope: task_first
                mode: pinned
                maxItems: 8
                maxBytes: 4096
            steps:
              - id: edit
                kind: agent
                checkpoint: both
                checkpointLabel: "round-{{run.round}}-edit"
                includeDiff: round
                diffMaxBytes: 8192
                resourceLock: "host:{{inputs.lockKey}}"
                skills:
                  - "{{inputs.extraSkills}}"
                prompt: "Round {{run.round}} / tokens={{run.totalTokens}} / cp={{run.lastCheckpointId}}"
                exitConditions:
                  checks:
                    - kind: artifact_exists
                      artifactPath: report.md
                      minBytes: 10
                      maxBytes: 4096
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: fail_fast
                parallelBranches:
                  - id: rev_a
                    title: Reviewer A
                    evidenceKind: review
                    includeDiff: cumulative
                    prompt: "Review A on {{steps.edit.summary}}"
                  - id: rev_b
                    title: Reviewer B
                    evidenceKind: review
                    prompt: "Review B on {{steps.edit.summary}}"
                next: decide
              - id: decide
                kind: decision
                maxIterations: 5
                onMaxIterations: finish
                branches:
                  - name: pass
                    target: finish
                    role: pass
                  - name: retry
                    target: edit
                    role: fail
                    startsNewRound: true
              - id: finish
                kind: deliver
                mode: complete
            """;

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(fullYaml);
        Assert.True(parsed.Succeeded, parsed.Error?.Message);
        string reserialized = WorkflowYamlSerializer.Serialize(parsed.Definition!);
        Assert.Contains("contextPrefix:", reserialized);
        Assert.Contains("budgets:", reserialized);
        Assert.Contains("startsNewRound: true", reserialized);
        Assert.Contains("joinMode: fail_fast", reserialized);
        Assert.Contains("parallelBranches:", reserialized);
        Assert.Contains("resourceLock: host:{{inputs.lockKey}}", reserialized);
        Assert.Contains("checkpoint: both", reserialized);
        Assert.Contains("includeDiff: round", reserialized);

        WorkflowCompiler compiler = new();
        WorkflowCompileResult compiled = compiler.CompileFromYaml(reserialized, "global:opt-loop-demo");
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph graph = compiled.Graph!;
        Assert.Equal(600, graph.MaxTotalSteps);
        Assert.NotNull(graph.FindBranch("dual_review/rev_a"));
        Assert.NotNull(graph.FindBranch("dual_review/rev_b"));
        Assert.True(graph.GetStepRequired("decide").OutgoingEdges.Single(e => e.BranchName == "retry").StartsNewRound);
        WorkflowGraphPreview preview = graph.BuildPreview();
        Assert.NotNull(preview.Budgets);
        Assert.NotNull(preview.ContextPrefix);
        Assert.Contains("new round", preview.Mermaid);
        Assert.Contains("parallel/FailFast", preview.Mermaid);

        // 3. subflow 禁止 contextPrefix / budgets / startsNewRound；pinned 必须 sourceKind=lesson
        const string badSubflowYaml = """
            schemaVersion: 1
            id: bad-sub
            kind: subflow
            entry: s1
            exits: [done]
            contextPrefix:
              files: [README.md]
            budgets:
              maxTotalTokens: 1000
            steps:
              - id: s1
                kind: agent
                evidenceKind: review
                knowledge:
                  mode: pinned
                  sourceKind: task
                next: dec
              - id: dec
                kind: decision
                maxIterations: 2
                onMaxIterations: done
                branches:
                  - name: ok
                    target: done
                    role: pass
                  - name: loop
                    target: s1
                    role: fail
                    startsNewRound: true
            """;
        WorkflowCompileResult badSubRes = compiler.CompileFromYaml(badSubflowYaml, "global:bad-sub");
        Assert.False(badSubRes.Succeeded);
        Assert.Contains(badSubRes.Diagnostics, d => d.Code == "SUBFLOW_CONTEXT_PREFIX_FORBIDDEN");
        Assert.Contains(badSubRes.Diagnostics, d => d.Code == "SUBFLOW_BUDGETS_FORBIDDEN");
        Assert.Contains(badSubRes.Diagnostics, d => d.Code == "KNOWLEDGE_PINNED_REQUIRES_LESSON");
        Assert.Contains(badSubRes.Diagnostics, d => d.Code == "STARTS_NEW_ROUND_SUBFLOW_FORBIDDEN");

        // 4. artifact_exists minBytes > maxBytes 报 INVALID_CHECK_BYTE_RANGE（Validator 阶段）
        const string badByteRangeYaml = """
            schemaVersion: 1
            id: bad-byte-range
            entry: s1
            steps:
              - id: s1
                kind: agent
                prompt: "do"
                exitConditions:
                  checks:
                    - kind: artifact_exists
                      artifactPath: a.md
                      minBytes: 500
                      maxBytes: 100
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badRangeRes = compiler.CompileFromYaml(badByteRangeYaml, "global:bad-byte-range");
        Assert.False(badRangeRes.Succeeded);
        Assert.Contains(badRangeRes.Diagnostics, d => d.Code == "INVALID_CHECK_BYTE_RANGE");
    }

    // 行为: 动态 skills 禁 steps.*（含跨子流 with 透传）和未配对 }}；StartRun/Simulate 深拷贝展开冻结重算 SHA-256 并复跑校验
    [Fact]
    public void DynamicSkills_ForbidStepTemplatesAndTransitiveWith_AndBindFreezeInStartRunAndSimulate()
    {
        string globalWf = Path.Combine(_tempRoot, "dyn-wf");
        string globalSkills = Path.Combine(_tempRoot, "dyn-skills");
        Directory.CreateDirectory(globalWf);
        Directory.CreateDirectory(globalSkills);

        const string childSubflow = """
            schemaVersion: 1
            id: child-dyn
            kind: subflow
            entry: work
            inputs:
              dynSkills:
                type: string
                default: ""
              dynLock:
                type: string
                default: ""
            exits: [ok]
            steps:
              - id: work
                kind: agent
                skills:
                  - "{{inputs.dynSkills}}"
                resourceLock: "{{inputs.dynLock}}"
                prompt: "work"
                next: ok
            """;
        File.WriteAllText(Path.Combine(globalWf, "child-dyn.yaml"), childSubflow, Encoding.UTF8);

        // 1. 跨子流 with 透传 {{steps.*}} 给动态 skills 和 resourceLock 必须被静态拦截
        const string parentBadWith = """
            schemaVersion: 1
            id: parent-bad-with
            entry: prep
            steps:
              - id: prep
                kind: agent
                prompt: "prep"
                next: call_child
              - id: call_child
                kind: subflow
                uses: global:child-dyn
                with:
                  dynSkills: "{{steps.prep.output}}"
                  dynLock: "{{steps.prep.summary}}"
                exits:
                  ok: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowLibraryStore library = new(globalWorkflowsRoot: globalWf);
        WorkflowCompileResult badWithRes = library.ValidateYaml(parentBadWith, "parent-bad-with");
        Assert.False(badWithRes.Succeeded);
        Assert.Contains(badWithRes.Diagnostics, d => d.Code == "SKILL_STEP_TEMPLATE_FORBIDDEN");
        Assert.Contains(badWithRes.Diagnostics, d => d.Code == "RESOURCE_LOCK_STEP_TEMPLATE_FORBIDDEN");

        // 2. 未配对 }} 必须被拦截
        const string unmatchedCloseYaml = """
            schemaVersion: 1
            id: bad-close
            entry: work
            steps:
              - id: work
                kind: agent
                skills: ["foo}}"]
                prompt: "work"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult unmatchedRes = library.ValidateYaml(unmatchedCloseYaml, "bad-close");
        Assert.False(unmatchedRes.Succeeded);
        Assert.Contains(unmatchedRes.Diagnostics, d => d.Code == "TEMPLATE_UNMATCHED_CLOSE");

        // 3. 合法跨子流 with 绑定 + 逗号/分号展开冻结 + 原图不被污染 + SHA-256 变化
        const string parentGood = """
            schemaVersion: 1
            id: parent-good-dyn
            entry: call_child
            inputs:
              selectedSkills:
                type: string
                default: "builtin:code-review, builtin:test-fixer"
            steps:
              - id: call_child
                kind: subflow
                uses: global:child-dyn
                with:
                  dynSkills: "{{inputs.selectedSkills}}"
                  dynLock: "gpu"
                exits:
                  ok: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult goodCompiled = library.ValidateYaml(parentGood, "parent-good-dyn");
        Assert.True(goodCompiled.Succeeded, string.Join("; ", goodCompiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph sourceGraph = goodCompiled.Graph!;
        string origSha = sourceGraph.SourceSha256;
        Assert.Empty(sourceGraph.Skills);

        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(sourceGraph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            Inputs = new Dictionary<string, string> { ["selectedSkills"] = "builtin:code-review; builtin:bug-reproducer" }
        });
        Assert.True(started.Succeeded, string.Join("; ", started.Diagnostics.Select(d => d.Message)));

        // 原图完全未变异
        Assert.Empty(sourceGraph.Skills);
        Assert.Single(sourceGraph.GetStepRequired("call_child/work").DynamicSkillRefTemplates);

        // 冻结后的 CompiledGraphJson 包含动态展开的 Skill 且 SHA-256 已重算
        CompiledWorkflowGraph frozen = WorkflowRuntimeEngine.DeserializeCompiledGraph(started.Run!);
        Assert.NotEqual(origSha, frozen.SourceSha256);
        Assert.True(frozen.Skills.ContainsKey("builtin:code-review"));
        Assert.True(frozen.Skills.ContainsKey("builtin:bug-reproducer"));
        Assert.Equal(["builtin:code-review", "builtin:bug-reproducer"], frozen.GetStepRequired("call_child/work").SkillRefs);
        Assert.Empty(frozen.GetStepRequired("call_child/work").DynamicSkillRefTemplates);

        // Simulate 同样正确绑定冻结动态 Skill
        WorkflowSimulationResult sim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = sourceGraph,
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            Inputs = new Dictionary<string, string> { ["selectedSkills"] = "builtin:lesson-distiller" }
        });
        Assert.True(sim.Succeeded);
        Assert.Contains(sim.ResolvedRouting, r => r.StepId == "call_child/work" && r.SkillsUsed.Contains("builtin:lesson-distiller"));
    }

    // 行为: kind: parallel 应强制只读/独立/禁兄弟互引，支持 All/FailFast/0-active跳过、独立Token轮转、预算单次闩锁与 startsNewRound 轮次递增
    [Fact]
    public void ParallelEngine_All_FailFast_ZeroActive_BudgetsLatch_AndRounds()
    {
        WorkflowCompiler compiler = new();

        // 1a. 编译期校验：禁止兄弟互引、禁止非 read_only、禁止非 fresh
        const string badParallelCompileYaml = """
            schemaVersion: 1
            id: bad-parallel-compile
            entry: p1
            steps:
              - id: p1
                kind: parallel
                parallelBranches:
                  - id: b1
                    workspace: isolated
                    session: reuse
                    evidenceKind: review
                    prompt: "ref sibling {{steps.p1/b2.output}}"
                  - id: b2
                    evidenceKind: review
                    prompt: "ok"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badCompileRes = compiler.CompileFromYaml(badParallelCompileYaml, "global:bad-parallel-compile");
        Assert.False(badCompileRes.Succeeded);
        Assert.Contains(badCompileRes.Diagnostics, d => d.Code == "PARALLEL_BRANCH_READ_ONLY_REQUIRED");
        Assert.Contains(badCompileRes.Diagnostics, d => d.Code == "PARALLEL_BRANCH_FRESH_SESSION_REQUIRED");
        Assert.Contains(badCompileRes.Diagnostics, d => d.Code == "PARALLEL_SIBLING_REF_FORBIDDEN");

        // 1b. 图论校验期：非全 review parallel 禁直连 decision，且 budgets.onBudgetExceeded 禁绕过代码验证直达代码交付
        const string badParallelValidateYaml = """
            schemaVersion: 1
            id: bad-parallel-validate
            entry: p1
            budgets:
              maxTotalTokens: 1000
              onBudgetExceeded: deliver_code
            steps:
              - id: p1
                kind: parallel
                parallelBranches:
                  - id: b1
                    evidenceKind: code
                    prompt: "code branch"
                  - id: b2
                    evidenceKind: review
                    prompt: "review branch"
                next: dec
              - id: dec
                kind: decision
                branches:
                  - name: ok
                    target: deliver_code
                    role: pass
              - id: deliver_code
                kind: deliver
                mode: merge_queue
            """;
        WorkflowCompileResult badValRes = compiler.CompileFromYaml(badParallelValidateYaml, "global:bad-parallel-validate");
        Assert.False(badValRes.Succeeded);
        Assert.Contains(badValRes.Diagnostics, d => d.Code == "DECISION_INVALID_INCOMING_EDGE");
        Assert.Contains(badValRes.Diagnostics, d => d.Code == "DELIVER_WITHOUT_REVERIFICATION");

        // 2. 运行时测试：All 汇合 + 独立 Token 轮转 + startsNewRound 轮次递增 + 单次预算闩锁重定向到 wrapup -> deliver
        const string loopYaml = """
            schemaVersion: 1
            id: parallel-budget-loop
            entry: dev
            inputs:
              enableB:
                type: string
                default: "true"
              tokenBudget:
                type: string
                default: "5000"
            budgets:
              maxTotalTokens: "{{inputs.tokenBudget}}"
              onBudgetExceeded: wrapup
            steps:
              - id: dev
                kind: agent
                prompt: "dev R{{run.round}}"
                next: review_pair
              - id: review_pair
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: rev_a
                    evidenceKind: review
                    prompt: "rev A"
                  - id: rev_b
                    when: "{{inputs.enableB}} == 'true'"
                    evidenceKind: review
                    prompt: "rev B"
                next: decide
              - id: decide
                kind: decision
                maxIterations: 4
                onMaxIterations: wrapup
                branches:
                  - name: pass
                    target: finish
                    role: pass
                  - name: iterate
                    target: dev
                    role: fail
                    startsNewRound: true
              - id: wrapup
                kind: agent
                prompt: "wrapup R{{run.round}} tokens={{run.totalTokens}}"
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;

        CompiledWorkflowGraph graph = compiler.CompileFromYaml(loopYaml, "global:parallel-budget-loop").Graph!;
        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            Inputs = new Dictionary<string, string> { ["enableB"] = "true", ["tokenBudget"] = "5000" }
        });
        Assert.True(started.Succeeded);
        WorkflowRunRecord run = started.Run!;
        CompiledWorkflowGraph boundGraph = WorkflowRuntimeEngine.DeserializeCompiledGraph(run);
        Assert.Equal(1, run.CurrentRound);
        Assert.Equal(1, run.TotalStepsExecuted);

        // dev -> review_pair (2 active branches -> TotalStepsExecuted += 2 -> 3)
        WorkflowAdvanceResult advDev1 = engine.Advance(run, started.InitialExecution!, boundGraph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "dev round 1",
            InputTokensDelta = 1000,
            OutputTokensDelta = 200,
            CachedTokensDelta = 400,
            EstimatedCostUsdDelta = 0.01m,
            BeforeCheckpointId = "cp-r1-start",
            AfterCheckpointId = "cp-r1-end"
        });
        Assert.True(advDev1.Succeeded);
        Assert.Equal(WorkflowDirectiveKind.DispatchParallel, advDev1.Directive.Kind);
        Assert.Equal(3, run.TotalStepsExecuted);
        Assert.Equal(2, advDev1.NextBranchExecutions!.Count);
        Assert.Equal("cp-r1-start", run.RoundStartCheckpointId);
        Assert.Equal("cp-r1-end", run.LastCheckpointId);

        WorkflowStepExecutionRecord parentExec1 = advDev1.NextExecution!;
        WorkflowStepExecutionRecord branchA = advDev1.NextBranchExecutions[0];
        WorkflowStepExecutionRecord branchB = advDev1.NextBranchExecutions[1];

        // 轮转 branchA Token 不影响 branchB
        string oldTokenA = branchA.StepToken;
        string newTokenA = engine.RotateStepToken(run, branchA);
        Assert.NotEqual(oldTokenA, newTokenA);
        WorkflowAdvanceResult staleRes = engine.Advance(run, branchA, boundGraph, new WorkflowAdvanceRequest { StepToken = oldTokenA }, parentExec1, advDev1.NextBranchExecutions);
        Assert.False(staleRes.Succeeded);
        Assert.Equal("STALE_STEP_TOKEN", staleRes.Error?.Code);

        // 推进 branchA -> 尚未汇合 (ParallelJoinPending == true)
        WorkflowAdvanceResult advA = engine.Advance(run, branchA, boundGraph, new WorkflowAdvanceRequest
        {
            StepToken = newTokenA,
            Verdict = "pass",
            InputTokensDelta = 500,
            OutputTokensDelta = 100
        }, parentExec1, advDev1.NextBranchExecutions);
        Assert.True(advA.Succeeded);
        Assert.True(advA.ParallelJoinPending);
        Assert.Null(advA.NextExecution);

        // 推进 branchB -> 原子汇合至 decide
        WorkflowAdvanceResult advB = engine.Advance(run, branchB, boundGraph, new WorkflowAdvanceRequest
        {
            StepToken = branchB.StepToken,
            Verdict = "needs_changes",
            InputTokensDelta = 500,
            OutputTokensDelta = 100
        }, parentExec1, advDev1.NextBranchExecutions);
        Assert.True(advB.Succeeded);
        Assert.False(advB.ParallelJoinPending);
        Assert.Equal("decide", advB.NextExecution!.StepId);
        Assert.Empty(run.ActiveParallelBranches);

        // decide 选择 iterate (startsNewRound=true) -> CurrentRound 递增为 2，RoundStartCheckpointId 重置为 null
        WorkflowAdvanceResult advDec = engine.Advance(run, advB.NextExecution, boundGraph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            BranchName = "iterate"
        });
        Assert.True(advDec.Succeeded);
        Assert.Equal("dev", advDec.NextExecution!.StepId);
        Assert.Equal(2, run.CurrentRound);
        Assert.Equal(2, advDec.NextExecution.RoundIndex);
        Assert.Null(run.RoundStartCheckpointId);

        // Round 2 dev 消耗大量 Token 触及 5000 预算 -> 单次闩锁重定向至 wrapup
        WorkflowAdvanceResult advDev2 = engine.Advance(run, advDec.NextExecution, boundGraph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            InputTokensDelta = 3000,
            OutputTokensDelta = 500,
            CachedTokensDelta = 1500
        });
        Assert.True(advDev2.Succeeded);
        Assert.True(advDev2.BudgetExceededTriggered);
        Assert.True(run.BudgetExceededTriggered);
        Assert.Equal("wrapup", advDev2.NextExecution!.StepId);

        // wrapup 推进至 finish（由于单次闩锁已触发，绝不再次重定向）
        WorkflowAdvanceResult advWrap = engine.Advance(run, advDev2.NextExecution, boundGraph, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            InputTokensDelta = 2000,
            OutputTokensDelta = 500
        });
        Assert.True(advWrap.Succeeded);
        Assert.False(advWrap.BudgetExceededTriggered);
        Assert.Equal("finish", advWrap.NextExecution!.StepId);

        // 3. FailFast 与 0-active 自动跳过测试（通过 Simulator 验证）
        const string failFastYaml = """
            schemaVersion: 1
            id: ff-demo
            entry: par
            inputs:
              runAny:
                type: string
                default: "true"
            steps:
              - id: par
                kind: parallel
                joinMode: fail_fast
                parallelBranches:
                  - id: r1
                    when: "{{inputs.runAny}} == 'true'"
                    evidenceKind: review
                    prompt: "r1"
                  - id: r2
                    when: "{{inputs.runAny}} == 'true'"
                    evidenceKind: review
                    prompt: "r2"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        CompiledWorkflowGraph ffGraph = compiler.CompileFromYaml(failFastYaml, "global:ff-demo").Graph!;

        // FailFast: r1 返回 needs_changes -> 自动取消 r2 并立即汇合至 done
        WorkflowSimulationResult ffSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = ffGraph,
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>
            {
                ["par/r1"] = [new WorkflowScriptedOutcome { Succeeded = false, Verdict = "needs_changes" }]
            }
        });
        Assert.True(ffSim.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, ffSim.FinalStatus);
        Assert.Contains(ffSim.Steps, s => s.StepId == "par/r2" && s.Status == WorkflowStepExecutionStatus.Cancelled);

        // 0-active: runAny=false -> par 自动跳过不消耗 TotalStepsExecuted，直接从 done 启动
        WorkflowSimulationResult zeroActiveSim = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = ffGraph,
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            Inputs = new Dictionary<string, string> { ["runAny"] = "false" }
        });
        Assert.True(zeroActiveSim.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, zeroActiveSim.FinalStatus);
        Assert.Equal(1, zeroActiveSim.TotalStepsExecuted);
        Assert.Single(zeroActiveSim.Steps, s => s.StepId == "done");
    }

    // 行为: SqliteWorkflowRunRepository 幂等列迁移（旧库升级）与所有新列完整往返读写
    [Fact]
    public void SqliteWorkflowRunRepository_MigratesLegacySchema_AndRoundTripsNewColumns()
    {
        string dbPath = Path.Combine(_tempRoot, "legacy-wf.db");
        // 先创建不含任何新列的旧表结构
        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = """
                CREATE TABLE WorkflowRuns (
                    RunId TEXT PRIMARY KEY,
                    CarrierKind INTEGER NOT NULL,
                    TaskId INTEGER NULL,
                    RepoId TEXT NULL,
                    WorkflowId TEXT NOT NULL,
                    WorkflowName TEXT NOT NULL,
                    WorkflowSourceSha256 TEXT NOT NULL,
                    CompiledGraphJson TEXT NOT NULL,
                    InputsJson TEXT NOT NULL,
                    Status INTEGER NOT NULL,
                    CurrentStepId TEXT NULL,
                    CurrentExecutionId TEXT NULL,
                    ActiveSubflowDomainId TEXT NULL,
                    CurrentStepToken TEXT NULL,
                    ApprovalNonce TEXT NULL,
                    TotalStepsExecuted INTEGER NOT NULL,
                    StepGlobalAttemptsJson TEXT NOT NULL,
                    LoopDomainIterationsJson TEXT NOT NULL,
                    StepOutputsJson TEXT NOT NULL,
                    StorageDirPath TEXT NULL,
                    SessionId TEXT NULL,
                    AdapterName TEXT NULL,
                    Model TEXT NULL,
                    LastError TEXT NULL,
                    OutcomeSummary TEXT NULL,
                    CreatedAtUtc TEXT NOT NULL,
                    UpdatedAtUtc TEXT NOT NULL,
                    CompletedAtUtc TEXT NULL
                );
                CREATE TABLE WorkflowStepExecutions (
                    ExecutionId TEXT PRIMARY KEY,
                    RunId TEXT NOT NULL,
                    Sequence INTEGER NOT NULL,
                    StepId TEXT NOT NULL,
                    StepKind INTEGER NOT NULL,
                    SubflowInstanceId TEXT NULL,
                    SubflowDomainId TEXT NULL,
                    GlobalAttempt INTEGER NOT NULL,
                    LoopIteration INTEGER NOT NULL,
                    StepToken TEXT NOT NULL,
                    Status INTEGER NOT NULL,
                    SessionId TEXT NULL,
                    AdapterName TEXT NULL,
                    Model TEXT NULL,
                    TestRunId TEXT NULL,
                    CandidateFingerprint TEXT NULL,
                    Verdict TEXT NULL,
                    NextStepId TEXT NULL,
                    TransitionEdgeKind TEXT NULL,
                    OutputJson TEXT NULL,
                    Error TEXT NULL,
                    StartedAtUtc TEXT NOT NULL,
                    EndedAtUtc TEXT NULL
                );
                """;
            cmd.ExecuteNonQuery();
        }

        SqliteWorkflowRunRepository repo = new(dbPath);
        repo.Initialize();
        repo.Initialize(); // 幂等重复初始化

        DateTimeOffset now = DateTimeOffset.UtcNow;
        WorkflowRunRecord run = new()
        {
            RunId = "wft_mig_1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 42,
            WorkflowId = "global:demo",
            WorkflowName = "Demo",
            WorkflowSourceSha256 = "abc",
            CompiledGraphJson = "{}",
            ActiveParallelBranches =
            [
                new WorkflowActiveParallelBranch
                {
                    BranchId = "rev_a",
                    CompiledBranchId = "par/rev_a",
                    ExecutionId = "ex_a",
                    StepToken = "tok_a",
                    Status = WorkflowStepExecutionStatus.Running,
                    StartedAtUtc = now
                }
            ],
            TotalInputTokens = 12345,
            TotalOutputTokens = 678,
            TotalCachedTokens = 9000,
            TotalEstimatedCostUsd = 0.123456m,
            BudgetExceededTriggered = true,
            CurrentRound = 3,
            RoundStartCheckpointId = "cp-r3-0",
            LastCheckpointId = "cp-r3-2",
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
        repo.InsertRun(run);

        WorkflowStepExecutionRecord exec = new()
        {
            ExecutionId = "ex_a",
            RunId = run.RunId,
            Sequence = 2,
            StepId = "par/rev_a",
            StepKind = WorkflowStepKind.Agent,
            ParentExecutionId = "ex_parent",
            ParallelBranchId = "par/rev_a",
            RoundIndex = 3,
            GlobalAttempt = 1,
            LoopIteration = 0,
            StepToken = "tok_a",
            Status = WorkflowStepExecutionStatus.Completed,
            MetricsJson = """{"score":95.5,"latencyMs":120}""",
            BeforeCheckpointId = "cp-before",
            AfterCheckpointId = "cp-after",
            InputTokens = 1000,
            OutputTokens = 200,
            CachedTokens = 600,
            EstimatedCostUsd = 0.02m,
            StartedAtUtc = now,
            EndedAtUtc = now.AddSeconds(5)
        };
        repo.InsertStepExecution(exec);

        WorkflowRunRecord? loadedRun = repo.GetRun(run.RunId);
        Assert.NotNull(loadedRun);
        Assert.Single(loadedRun!.ActiveParallelBranches);
        Assert.Equal("par/rev_a", loadedRun.ActiveParallelBranches[0].CompiledBranchId);
        Assert.Equal(12345, loadedRun.TotalInputTokens);
        Assert.Equal(678, loadedRun.TotalOutputTokens);
        Assert.Equal(9000, loadedRun.TotalCachedTokens);
        Assert.Equal(0.123456m, loadedRun.TotalEstimatedCostUsd);
        Assert.True(loadedRun.BudgetExceededTriggered);
        Assert.Equal(3, loadedRun.CurrentRound);
        Assert.Equal("cp-r3-0", loadedRun.RoundStartCheckpointId);
        Assert.Equal("cp-r3-2", loadedRun.LastCheckpointId);

        WorkflowStepExecutionRecord? loadedExec = repo.GetStepExecution("ex_a");
        Assert.NotNull(loadedExec);
        Assert.Equal("ex_parent", loadedExec!.ParentExecutionId);
        Assert.Equal("par/rev_a", loadedExec.ParallelBranchId);
        Assert.Equal(3, loadedExec.RoundIndex);
        Assert.Equal("""{"score":95.5,"latencyMs":120}""", loadedExec.MetricsJson);
        Assert.Equal("cp-before", loadedExec.BeforeCheckpointId);
        Assert.Equal("cp-after", loadedExec.AfterCheckpointId);
    }

    // 行为: Guard 原语（artifact_exists.maxBytes + reviewer_independent stepIds/distinct/auto）与 ContextPrefixLoader + PromptComposer 零 I/O 稳定前缀拆分
    [Fact]
    public void GuardPrimitives_ContextPrefixLoader_AndPrefixCachePromptSplit()
    {
        string wsDir = Path.Combine(_tempRoot, "guard-ws");
        string storageDir = Path.Combine(_tempRoot, "guard-storage");
        Directory.CreateDirectory(wsDir);
        Directory.CreateDirectory(storageDir);
        File.WriteAllText(Path.Combine(storageDir, "small.md"), "hello world!", new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(storageDir, "big.md"), new string('x', 500), new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(wsDir, "AGENTS.md"), "Rule 1: Keep prefix stable.", new UTF8Encoding(false));

        WorkflowTemplateContext baseCtx = new()
        {
            RunId = "wft_g1",
            WorkflowId = "global:g",
            StepId = "check_step",
            Steps = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal)
            {
                ["par/rev_a"] = new() { StepId = "par/rev_a", CandidateFingerprint = "fp-1" },
                ["par/rev_b"] = new() { StepId = "par/rev_b", CandidateFingerprint = "fp-1" }
            }
        };

        // 1. artifact_exists.maxBytes
        WorkflowCheckResult tooBig = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ArtifactExists, ArtifactPath = "big.md", MinBytes = 1, MaxBytes = 100 }],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext { TemplateContext = baseCtx, StorageDirPath = storageDir });
        Assert.False(tooBig.Passed);
        Assert.Equal("ARTIFACT_EXCEEDS_MAX_BYTES", tooBig.FailureCode);

        WorkflowCheckResult okSize = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ArtifactExists, ArtifactPath = "small.md", MinBytes = 5, MaxBytes = 100 }],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext { TemplateContext = baseCtx, StorageDirPath = storageDir });
        Assert.True(okSize.Passed);

        // 2. reviewer_independent stepIds[] + requireDistinctReviewers + requireCandidateMatchMode=auto
        CompiledWorkflowCheckItem multiRevCheck = new()
        {
            Kind = WorkflowCheckKind.ReviewerIndependent,
            AgainstStepId = "dev",
            StepIds = ["par/rev_a", "par/rev_b"],
            RequireDistinctReviewers = true,
            RequireCandidateMatchMode = "auto"
        };

        // 两位审查员复用同一 SessionId -> 拒绝 REVIEWERS_NOT_DISTINCT
        WorkflowCheckResult dupReviewer = WorkflowGuardEvaluator.EvaluateCheckItems(
            [multiRevCheck],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = baseCtx,
                CarrierKind = WorkflowCarrierKind.TaskBound,
                HasActiveWorkspace = false,
                StepSessionIds = new Dictionary<string, string?>
                {
                    ["dev"] = "sess-dev",
                    ["par/rev_a"] = "sess-rev-1",
                    ["par/rev_b"] = "sess-rev-1"
                }
            });
        Assert.False(dupReviewer.Passed);
        Assert.Equal("REVIEWERS_NOT_DISTINCT", dupReviewer.FailureCode);

        // requireCandidateMatchMode=auto 无工作区时自动豁免候选指纹；两独立会话通过
        WorkflowCheckResult autoNoWs = WorkflowGuardEvaluator.EvaluateCheckItems(
            [multiRevCheck],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = baseCtx,
                CarrierKind = WorkflowCarrierKind.TaskBound,
                HasActiveWorkspace = false,
                StepSessionIds = new Dictionary<string, string?>
                {
                    ["dev"] = "sess-dev",
                    ["par/rev_a"] = "sess-rev-1",
                    ["par/rev_b"] = "sess-rev-2"
                }
            });
        Assert.True(autoNoWs.Passed);

        // 有活跃工作区但指纹不匹配 -> 拦截 REVIEW_FINGERPRINT_MISMATCH
        WorkflowCheckResult autoWithWsMismatch = WorkflowGuardEvaluator.EvaluateCheckItems(
            [multiRevCheck],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = baseCtx,
                CarrierKind = WorkflowCarrierKind.TaskBound,
                HasActiveWorkspace = true,
                CurrentCandidateFingerprint = "fp-2",
                StepSessionIds = new Dictionary<string, string?>
                {
                    ["dev"] = "sess-dev",
                    ["par/rev_a"] = "sess-rev-1",
                    ["par/rev_b"] = "sess-rev-2"
                }
            });
        Assert.False(autoWithWsMismatch.Passed);
        Assert.Equal("REVIEW_FINGERPRINT_MISMATCH", autoWithWsMismatch.FailureCode);

        // 3. WorkflowContextPrefixLoader + PromptComposer StablePrefix/VolatileStepPrompt 拆分
        WorkflowLoadedContextPrefix loadedPrefix = WorkflowContextPrefixLoader.Load(
            new CompiledWorkflowContextPrefix
            {
                Files = ["AGENTS.md", "missing.md", "../outside.txt"],
                MaxBytes = 2048,
                IncludeMissingHint = true
            },
            workspaceRoot: wsDir,
            storageDir: storageDir);
        Assert.Contains("Rule 1: Keep prefix stable.", loadedPrefix.Markdown);
        Assert.Contains("missing.md", loadedPrefix.Markdown);
        Assert.False(loadedPrefix.Files.Single(f => f.RelativePath == "../outside.txt").Found);

        WorkflowCompiler compiler = new();
        const string promptYaml = """
            schemaVersion: 1
            id: prefix-split
            entry: step1
            defaults:
              skills: [builtin:plan-architect]
            steps:
              - id: step1
                kind: agent
                skills: [builtin:code-review]
                prompt: "Run round {{run.round}}, hit={{run.cacheHitRate}}"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        CompiledWorkflowGraph pGraph = compiler.CompileFromYaml(promptYaml, "global:prefix-split").Graph!;
        WorkflowRunRecord pRun = new()
        {
            RunId = "wft_p1",
            WorkflowId = "global:prefix-split",
            CurrentRound = 2,
            CurrentStepToken = "tok-xyz",
            TotalInputTokens = 1000,
            TotalCachedTokens = 750
        };
        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(
            pRun,
            pGraph,
            pGraph.GetStepRequired("step1"),
            new WorkflowPromptComposeOptions
            {
                PinnedKnowledge = [new WorkflowInjectedKnowledgeItem("lesson", "lesson:1", "Avoid deadlock", "Never hold lock during HTTP.")],
                InjectedKnowledge = [new WorkflowInjectedKnowledgeItem("lesson", "lesson:2", "Search hit", "Dynamic search result.")],
                ContextPrefixMarkdown = loadedPrefix.Markdown,
                DiffMarkdown = "```diff\n+added line\n```"
            });

        Assert.Contains("builtin:plan-architect", composed.StablePrefix);
        Assert.Contains("Avoid deadlock", composed.StablePrefix);
        Assert.Contains("Rule 1: Keep prefix stable.", composed.StablePrefix);
        Assert.DoesNotContain("tok-xyz", composed.StablePrefix);
        Assert.Contains("Run round 2, hit=0.75", composed.VolatileStepPrompt);
        Assert.Contains("builtin:code-review", composed.VolatileStepPrompt);
        Assert.Contains("Search hit", composed.VolatileStepPrompt);
        Assert.Contains("+added line", composed.VolatileStepPrompt);
        Assert.StartsWith(composed.StablePrefix, composed.FullPrompt, StringComparison.Ordinal);
        Assert.Equal(2, composed.InjectedKnowledgeCount);
    }

    // 行为: WorkflowAnalyticsAggregator 分轮次聚合（CacheHitRate 含 cached>input 兜底与零值 null、MetricDeltas 与 MetricGainPerMillionTokens 除零/IsFinite 守卫）
    [Fact]
    public void WorkflowAnalyticsAggregator_ComputesRoundAnalytics_WithCacheFallbackAndFiniteGuards()
    {
        DateTimeOffset t0 = new(2026, 12, 22, 10, 0, 0, TimeSpan.Zero);
        WorkflowRunRecord run = new()
        {
            RunId = "wft_rounds_1",
            WorkflowId = "global:opt",
            WorkflowName = "Opt",
            Status = WorkflowRunStatus.Completed,
            CreatedAtUtc = t0,
            CompletedAtUtc = t0.AddSeconds(60)
        };
        List<WorkflowStepExecutionRecord> execs =
        [
            new()
            {
                ExecutionId = "e1", RunId = run.RunId, Sequence = 1, StepId = "edit", StepKind = WorkflowStepKind.Agent,
                RoundIndex = 1, Status = WorkflowStepExecutionStatus.Completed,
                InputTokens = 200_000, OutputTokens = 50_000, CachedTokens = 100_000, EstimatedCostUsd = 0.2m,
                MetricsJson = """{"score":70.0,"errors":5}""",
                BeforeCheckpointId = "cp-r1-0", AfterCheckpointId = "cp-r1-1",
                StartedAtUtc = t0, EndedAtUtc = t0.AddSeconds(20)
            },
            // Round 2: 模拟历史 cached > input 脏数据（input=100_000, cached=400_000 -> effective=500_000 -> rate=0.8）
            new()
            {
                ExecutionId = "e2", RunId = run.RunId, Sequence = 2, StepId = "edit", StepKind = WorkflowStepKind.Agent,
                RoundIndex = 2, Status = WorkflowStepExecutionStatus.Completed,
                InputTokens = 100_000, OutputTokens = 150_000, CachedTokens = 400_000, EstimatedCostUsd = 0.15m,
                MetricsJson = """{"score":82.5,"errors":2}""",
                BeforeCheckpointId = "cp-r2-0", AfterCheckpointId = "cp-r2-1",
                StartedAtUtc = t0.AddSeconds(20), EndedAtUtc = t0.AddSeconds(45)
            },
            // Round 3: 零 Token -> CacheHitRate == null，MetricGainPerMillionTokens[score] == null（除零保护）
            new()
            {
                ExecutionId = "e3", RunId = run.RunId, Sequence = 3, StepId = "edit", StepKind = WorkflowStepKind.Agent,
                RoundIndex = 3, Status = WorkflowStepExecutionStatus.Completed,
                InputTokens = 0, OutputTokens = 0, CachedTokens = 0, EstimatedCostUsd = 0m,
                MetricsJson = """{"score":85.0}""",
                StartedAtUtc = t0.AddSeconds(45), EndedAtUtc = t0.AddSeconds(60)
            }
        ];

        // 默认不返回 Rounds
        WorkflowAnalyticsResult withoutRounds = WorkflowAnalyticsAggregator.Aggregate([new(run, execs)]);
        Assert.Null(withoutRounds.Rounds);

        // 指定 runIdFilter 自动返回 Rounds
        WorkflowAnalyticsResult withRounds = WorkflowAnalyticsAggregator.Aggregate([new(run, execs)], runIdFilter: run.RunId);
        Assert.NotNull(withRounds.Rounds);
        Assert.Equal(3, withRounds.Rounds!.Count);

        WorkflowRoundAnalytics r1 = withRounds.Rounds[0];
        Assert.Equal(1, r1.RoundIndex);
        Assert.Equal(0.5, r1.CacheHitRate);
        Assert.Equal(70.0, r1.Metrics["score"]);
        Assert.Empty(r1.MetricDeltas);
        Assert.Equal("cp-r1-0", r1.StartCheckpointId);
        Assert.Equal("cp-r1-1", r1.EndCheckpointId);

        WorkflowRoundAnalytics r2 = withRounds.Rounds[1];
        Assert.Equal(2, r2.RoundIndex);
        Assert.Equal(0.8, r2.CacheHitRate);
        Assert.Equal(12.5, r2.MetricDeltas["score"]);
        Assert.Equal(-3.0, r2.MetricDeltas["errors"]);
        // 12.5 / (250_000 / 1_000_000) = 50.0
        Assert.Equal(50.0, r2.MetricGainPerMillionTokens["score"]);

        WorkflowRoundAnalytics r3 = withRounds.Rounds[2];
        Assert.Null(r3.CacheHitRate);
        Assert.Equal(2.5, r3.MetricDeltas["score"]);
        Assert.Null(r3.MetricGainPerMillionTokens["score"]);
    }

    // 行为: RepoKnowledgeService 批量去重 upsert（<=20）与 ListLessonsFiltered(repo|task|task_first, ascending)；TaskGovernanceService 按指纹放行历史已审版本与 Git 只读快路径
    [Fact]
    public async Task CoreKnowledgeBatchAndFilter_ReviewByFingerprint_AndGitReadOnlyFastPath()
    {
        string repoDir = Path.Combine(_tempRoot, "git-repo");
        string dataDir = Path.Combine(_tempRoot, "git-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);

        ProcessRunner runner = new();
        await TestGitHelper.InitRepoAsync(runner, repoDir);
        File.WriteAllText(Path.Combine(repoDir, "README.md"), "hello\n", new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(repoDir, "old.txt"), "rename-me\n", new UTF8Encoding(false));
        await TestGitHelper.CommitAllAsync(runner, repoDir, "init");

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-core-subc",
            RepositoryName = "core-subc",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            ReviewPolicy = Enum_ReviewPolicy.Agent
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskStorageService storage = new(taskRepo, config, notifier);
        RepoKnowledgeService knowledge = new(taskRepo, taskRepo, govRepo, storage, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, storageService: storage);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier);

        TaskItem t1 = board.CreateTask(new CreateTaskRequest { Title = "Task 1" });
        TaskItem t2 = board.CreateTask(new CreateTaskRequest { Title = "Task 2" });

        // 1. RecordLessonsBatch 单事务批量去重 upsert + 超 20 拦截
        Assert.Throws<ArgumentException>(() => knowledge.RecordLessonsBatch(
            Enumerable.Range(1, 21)
                .Select(i => new RecordRepoLessonRequest { Title = $"L{i}", Content = "c" })
                .ToList()));

        RecordRepoLessonsBatchResult batch1 = knowledge.RecordLessonsBatch(
        [
            new RecordRepoLessonRequest { Category = "negative_memory", Title = "Do not use X", Content = "v1", SourceTaskId = t1.Id, Tags = ["a"] },
            new RecordRepoLessonRequest { Category = "NEGATIVE_MEMORY", Title = "do not use x", Content = "v2-updated", SourceTaskId = t1.Id, Tags = ["b"] },
            new RecordRepoLessonRequest { Category = "negative_memory", Title = "Repo rule", Content = "repo-wide", SourceTaskId = null },
            new RecordRepoLessonRequest { Category = "negative_memory", Title = "Other task rule", Content = "t2-only", SourceTaskId = t2.Id }
        ]);
        Assert.Equal(3, batch1.InsertedCount);
        Assert.Equal(1, batch1.UpdatedCount);

        // 验证 ListLessonsFiltered 三种 scope 与 ascending=true (Id ASC)
        IReadOnlyList<RepoLesson> taskOnly = knowledge.ListLessonsFiltered("negative_memory", t1.Id, scope: "task", ascending: true);
        Assert.Single(taskOnly);
        Assert.Equal("v2-updated", taskOnly[0].Content);
        Assert.Contains("a", taskOnly[0].Tags);
        Assert.Contains("b", taskOnly[0].Tags);

        IReadOnlyList<RepoLesson> taskFirst = knowledge.ListLessonsFiltered("negative_memory", t2.Id, scope: "task_first", ascending: true);
        Assert.Equal(3, taskFirst.Count);
        Assert.Equal(t2.Id, taskFirst[0].SourceTaskId); // t2 置顶
        Assert.True(taskFirst[1].Id < taskFirst[2].Id); // 其余按 Id ASC 稳定排序

        // 2. ValidateReviewForSubmit：Round 1 (fp-best) Passed -> Round 2 (fp-bad) NeedsChanges -> 回滚到 fp-best 仍应放行！
        gov.RecordReview(t1.Id, Enum_ReviewVerdict.Passed, "base", "fp-best", null, null, "looks great", null, "rev1", "agent");
        gov.RecordReview(t1.Id, Enum_ReviewVerdict.NeedsChanges, "base", "fp-bad", null, null, "regression", ["[P1] perf drop"], "rev2", "agent");

        // fp-bad 仍被拒绝
        GovernanceGateException badEx = Assert.Throws<GovernanceGateException>(() => gov.ValidateReviewForSubmit(t1, "fp-bad"));
        Assert.Equal("REVIEW_NOT_PASSED", badEx.Code);

        // 回滚至历史最优轮 fp-best -> 命中历史 Passed 评审，不触发 REVIEW_STALE 死锁！
        gov.ValidateReviewForSubmit(t1, "fp-best");

        // 全新未审指纹 fp-new -> 仍报 REVIEW_NOT_PASSED / REVIEW_STALE
        Assert.Throws<GovernanceGateException>(() => gov.ValidateReviewForSubmit(t1, "fp-new"));

        // 3. Git 只读快路径：忽略 Temp/Library/TestResults/__pycache__，检出修改、未跟踪文件、git mv 重命名 (R 双 NUL) 与 HEAD 变更
        ReadOnlyWorkspaceBaseline baseline = gov.RecordReadOnlyWorkspaceBaseline(t1.Id, $"ro:{t1.Id}", repoDir);
        Assert.False(string.IsNullOrWhiteSpace(baseline.GitHeadSignature));

        // 噪声目录文件不误报
        Directory.CreateDirectory(Path.Combine(repoDir, "Temp"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Library"));
        Directory.CreateDirectory(Path.Combine(repoDir, "TestResults"));
        Directory.CreateDirectory(Path.Combine(repoDir, "pkg", "__pycache__"));
        File.WriteAllText(Path.Combine(repoDir, "Temp", "t.tmp"), "noise");
        File.WriteAllText(Path.Combine(repoDir, "Library", "cache.bin"), "noise");
        File.WriteAllText(Path.Combine(repoDir, "TestResults", "trx.xml"), "noise");
        File.WriteAllText(Path.Combine(repoDir, "pkg", "__pycache__", "mod.pyc"), "noise");
        Assert.True(gov.VerifyReadOnlyWorkspaceUntampered(t1.Id, $"ro:{t1.Id}", throwOnViolation: false).Passed);

        // 触发 git mv（产生 R NEW\0OLD\0 双 NUL 记录）应正确解析并拦截
        await TestGitHelper.RunGitOrThrowAsync(runner, repoDir, ["mv", "old.txt", "renamed.txt"]);
        ReadOnlyWorkspaceVerificationResult renameRes = gov.VerifyReadOnlyWorkspaceUntampered(t1.Id, $"ro:{t1.Id}", throwOnViolation: false);
        Assert.False(renameRes.Passed);
        Assert.True(renameRes.ModifiedPaths.Contains("renamed.txt") || renameRes.AddedPaths.Contains("renamed.txt"));
        Assert.Contains("old.txt", renameRes.DeletedPaths);
    }
}
