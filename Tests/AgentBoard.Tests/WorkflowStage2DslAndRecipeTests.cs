using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Vcs;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowStage2DslAndRecipeTests : IDisposable
{
    private readonly string _rootDir;

    public WorkflowStage2DslAndRecipeTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"agentboard-stage2-pkg1-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略测试清理时的文件句柄延迟。
        }
    }

    [Fact]
    public void MaxIterations_YamlAndJsonRoundTrip_HandlesIntAndTemplateZeroBreaking()
    {
        string yaml = """
            schemaVersion: 1
            id: max-iter-rt
            name: MaxIter RoundTrip
            kind: workflow
            entry: work
            inputs:
              maxReviewRounds:
                type: string
                default: "3"
            steps:
              - id: work
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                prompt: do work
                next: gate_static
              - id: gate_static
                kind: verify
                mode: check
                checks:
                  - kind: expression
                    expression: "true"
                maxIterations: 4
                onMaxIterations: $escalate
                onPass: gate_tpl
                onFail: work
              - id: gate_tpl
                kind: verify
                mode: check
                checks:
                  - kind: expression
                    expression: "true"
                maxIterations: "{{inputs.maxReviewRounds}}"
                onMaxIterations: $escalate
                autoConvergeAtMaxIterations: true
                onPass: done
                onFail: work
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(yaml);
        Assert.True(parsed.Succeeded, parsed.Error?.Message);
        Assert.NotNull(parsed.Definition);

        WorkflowStepDefinition staticStep = parsed.Definition!.Steps.Single(s => s.Id == "gate_static");
        WorkflowStepDefinition tplStep = parsed.Definition.Steps.Single(s => s.Id == "gate_tpl");

        Assert.Equal(4, staticStep.MaxIterations);
        Assert.Null(staticStep.MaxIterationsTemplate);
        Assert.Null(tplStep.MaxIterations);
        Assert.Equal("{{inputs.maxReviewRounds}}", tplStep.MaxIterationsTemplate);
        Assert.True(tplStep.AutoConvergeAtMaxIterations);

        string reserialized = WorkflowYamlSerializer.Serialize(parsed.Definition);
        Assert.Contains("maxIterations: 4", reserialized);
        Assert.Contains("maxIterations: '{{inputs.maxReviewRounds}}'", reserialized.Replace('"', '\''));

        WorkflowParseResult reparsed = WorkflowYamlParser.Parse(reserialized);
        Assert.True(reparsed.Succeeded, reparsed.Error?.Message);
        Assert.Equal(4, reparsed.Definition!.Steps.Single(s => s.Id == "gate_static").MaxIterations);
        Assert.Equal("{{inputs.maxReviewRounds}}", reparsed.Definition.Steps.Single(s => s.Id == "gate_tpl").MaxIterationsTemplate);

        // JSON 往返：WorkflowStepDefinition 与 WorkflowRecipeStageSpec 均兼容整数 3 与模板字符串
        string stageIntJson = """{"id":"g1","kind":"verify","mode":"check","maxIterations":3}""";
        string stageTplJson = """{"id":"g2","kind":"verify","mode":"check","maxIterations":"{{inputs.maxReviewRounds}}"}""";

        WorkflowRecipeStageSpec? stageInt = JsonSerializer.Deserialize<WorkflowRecipeStageSpec>(stageIntJson, BoardJsonOptions.McpCompact);
        WorkflowRecipeStageSpec? stageTpl = JsonSerializer.Deserialize<WorkflowRecipeStageSpec>(stageTplJson, BoardJsonOptions.McpCompact);

        Assert.NotNull(stageInt);
        Assert.Equal(3, stageInt!.MaxIterations);
        Assert.Null(stageInt.MaxIterationsTemplate);

        Assert.NotNull(stageTpl);
        Assert.Null(stageTpl!.MaxIterations);
        Assert.Equal("{{inputs.maxReviewRounds}}", stageTpl.MaxIterationsTemplate);

        string backIntJson = JsonSerializer.Serialize(stageInt, BoardJsonOptions.McpCompact);
        string backTplJson = JsonSerializer.Serialize(stageTpl, BoardJsonOptions.McpCompact);
        Assert.Contains("\"maxIterations\":3", backIntJson);
        Assert.Contains("\"maxIterations\":\"{{inputs.maxReviewRounds}}\"", backTplJson);

        string stepTplJson = """{"id":"g3","kind":2,"maxIterations":"{{inputs.maxReviewRounds}}"}""";
        WorkflowStepDefinition? stepTpl = JsonSerializer.Deserialize<WorkflowStepDefinition>(stepTplJson, BoardJsonOptions.McpCompact);
        Assert.NotNull(stepTpl);
        Assert.Null(stepTpl!.MaxIterations);
        Assert.Equal("{{inputs.maxReviewRounds}}", stepTpl.MaxIterationsTemplate);
        Assert.Contains("\"maxIterations\":\"{{inputs.maxReviewRounds}}\"", JsonSerializer.Serialize(stepTpl, BoardJsonOptions.McpCompact));
    }

    [Fact]
    public void MaxIterationsTemplate_MultiLevelSubflowBinding_AndValidationErrors()
    {
        string innerSubflowYaml = """
            schemaVersion: 1
            id: inner-loop
            name: Inner Loop
            kind: subflow
            entry: work
            inputs:
              rounds:
                type: string
                default: "3"
            exits:
              - passed
              - escalated
            steps:
              - id: work
                kind: agent
                workspace: read_only
                session: reuse
                prompt: inner work
                next: gate
              - id: gate
                kind: verify
                mode: check
                checks:
                  - kind: expression
                    expression: "true"
                maxIterations: "{{inputs.rounds}}"
                onMaxIterations: escalated
                onPass: passed
                onFail: work
            """;

        string rootYaml = """
            schemaVersion: 1
            id: outer-root
            name: Outer Root
            kind: workflow
            entry: loop_sub
            inputs:
              outerMax:
                type: string
                default: "2"
            steps:
              - id: loop_sub
                kind: subflow
                uses: global:inner-loop
                with:
                  rounds: "{{inputs.outerMax}}"
                exits:
                  passed: done
                  escalated: $escalate
              - id: done
                kind: deliver
                mode: complete
            """;

        InMemoryWorkflowSourceResolver resolver = new(new Dictionary<string, string>(StringComparer.Ordinal)
        {
            ["global:inner-loop"] = innerSubflowYaml
        });

        WorkflowCompiler compiler = new(resolver);
        WorkflowCompileResult compiled = compiler.CompileFromYaml(rootYaml, "global:outer-root");
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowStep gateStep = compiled.Graph!.GetStepRequired("loop_sub/gate");
        Assert.Equal(2, gateStep.MaxIterations);
        Assert.Equal("{{inputs.rounds}}", gateStep.MaxIterationsTemplate);

        // BindAndFreeze 逐层求值 outerMax=5 冻结到子流程 gate 步骤
        WorkflowSkillBindResult bound = WorkflowDynamicSkillBinder.BindAndFreeze(
            compiled.Graph,
            new Dictionary<string, string>(StringComparer.Ordinal) { ["outerMax"] = "5" });
        Assert.True(bound.Succeeded, string.Join(" | ", bound.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowStep frozenGate = bound.Graph!.GetStepRequired("loop_sub/gate");
        Assert.Equal(5, frozenGate.MaxIterations);
        Assert.Null(frozenGate.MaxIterationsTemplate);

        // BindAndFreezeStepSubset 同样冻结指定子集
        WorkflowSkillBindResult subsetBound = WorkflowDynamicSkillBinder.BindAndFreezeStepSubset(
            compiled.Graph,
            new HashSet<string>(StringComparer.Ordinal) { "loop_sub/gate" },
            new Dictionary<string, string>(StringComparer.Ordinal) { ["outerMax"] = "4" });
        Assert.True(subsetBound.Succeeded, string.Join(" | ", subsetBound.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Equal(4, subsetBound.Graph!.GetStepRequired("loop_sub/gate").MaxIterations);

        // 非法默认值拦截：INVALID_MAX_ITERATIONS_DEFAULT
        string badDefaultYaml = """
            schemaVersion: 1
            id: bad-default
            name: Bad Default
            kind: workflow
            entry: work
            inputs:
              rounds:
                type: string
                default: "99"
            steps:
              - id: work
                kind: agent
                workspace: read_only
                prompt: work
                next: gate
              - id: gate
                kind: verify
                mode: check
                checks:
                  - kind: expression
                    expression: "true"
                maxIterations: "{{inputs.rounds}}"
                onMaxIterations: $escalate
                onPass: done
                onFail: work
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badDefaultRes = compiler.CompileFromYaml(badDefaultYaml, "global:bad-default");
        Assert.False(badDefaultRes.Succeeded);
        Assert.Contains(badDefaultRes.Diagnostics, d => d.Code == "INVALID_MAX_ITERATIONS_DEFAULT");

        // 禁止 steps.* 模板：INVALID_MAX_ITERATIONS_TEMPLATE
        string badStepRefYaml = badDefaultYaml
            .Replace("default: \"99\"", "default: \"2\"")
            .Replace("maxIterations: \"{{inputs.rounds}}\"", "maxIterations: \"{{steps.work.verdict}}\"");
        WorkflowCompileResult badStepRefRes = compiler.CompileFromYaml(badStepRefYaml, "global:bad-step-ref");
        Assert.False(badStepRefRes.Succeeded);
        Assert.Contains(badStepRefRes.Diagnostics, d => d.Code == "INVALID_MAX_ITERATIONS_TEMPLATE");

        // RecipeCompiler 对使用 MaxIterationsTemplate 的 Brick 同样发出 NESTED_ESCALATED_RETRY_WARNING
        RecipeCompiler recipeCompiler = new(resolver);
        string recipeJson = """
            {
              "schemaVersion": 1,
              "id": "nested-warn-test",
              "mode": "chain",
              "stages": [
                {
                  "id": "sub",
                  "uses": "global:inner-loop",
                  "onExitRetry": {
                    "exit": "escalated",
                    "fixPrompt": "fix it",
                    "reverifyFromStage": "sub",
                    "maxRetries": 2
                  }
                },
                { "id": "done", "kind": "deliver", "mode": "complete" }
              ]
            }
            """;
        RecipeCompileResult recipeRes = recipeCompiler.CompileFromJson(recipeJson);
        Assert.True(recipeRes.Succeeded, string.Join(" | ", recipeRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Contains(recipeRes.Diagnostics, d => d.Code == "NESTED_ESCALATED_RETRY_WARNING" && d.IsWarning);
    }

    [Fact]
    public void SinceLastReview_FullPipeline_CompilerSerializerBinderAndSchemaDescriber()
    {
        string yaml = """
            schemaVersion: 1
            id: diff-slr
            name: SinceLastReview Test
            kind: workflow
            entry: review_static
            inputs:
              diffMode:
                type: string
                default: since_last_review
            steps:
              - id: review_static
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: reviewer_a
                evidenceKind: review
                includeDiff: since_last_review
                prompt: review static
                next: review_dynamic
              - id: review_dynamic
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: reviewer_b
                evidenceKind: review
                includeDiff: "{{inputs.diffMode}}"
                prompt: review dynamic
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(yaml);
        Assert.True(parsed.Succeeded, parsed.Error?.Message);
        string serialized = WorkflowYamlSerializer.Serialize(parsed.Definition!);
        Assert.Contains("includeDiff: since_last_review", serialized);

        WorkflowCompiler compiler = new();
        WorkflowCompileResult compiled = compiler.CompileFromYaml(serialized, "global:diff-slr");
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Equal(WorkflowDiffMode.SinceLastReview, compiled.Graph!.GetStepRequired("review_static").IncludeDiff);
        Assert.Equal("{{inputs.diffMode}}", compiled.Graph.GetStepRequired("review_dynamic").IncludeDiffTemplate);

        WorkflowSkillBindResult bound = WorkflowDynamicSkillBinder.BindAndFreeze(
            compiled.Graph,
            new Dictionary<string, string>(StringComparer.Ordinal) { ["diffMode"] = "since_last_review" });
        Assert.True(bound.Succeeded, string.Join(" | ", bound.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Equal(WorkflowDiffMode.SinceLastReview, bound.Graph!.GetStepRequired("review_dynamic").IncludeDiff);

        WorkflowLibraryStore library = new(Path.Combine(_rootDir, "global-wf"), Path.Combine(_rootDir, "repo-wf"));
        WorkflowSchemaDescription schema = WorkflowSchemaDescriber.Describe(new WorkflowSchemaContext { Library = library });
        Assert.Contains("since_last_review", schema.Enums["diffMode"]);
    }

    [Fact]
    public void SessionSlotValidation_EnforcesIsolationAndExemptsSelfReviewAndAuditConsensus()
    {
        WorkflowCompiler compiler = new();

        // 1. 独立只读评审与作者共享 sessionKey -> REVIEW_SLOT_SHARES_AUTHOR_KEY
        string conflictYaml = """
            schemaVersion: 1
            id: slot-conflict
            name: Slot Conflict
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: code
                next: rev
              - id: rev
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: author
                evidenceKind: review
                prompt: review
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult conflictRes = compiler.CompileFromYaml(conflictYaml, "global:slot-conflict");
        Assert.False(conflictRes.Succeeded);
        Assert.Contains(conflictRes.Diagnostics, d => d.Code == "REVIEW_SLOT_SHARES_AUTHOR_KEY");

        // 2. parallel 分支重复 sessionKey -> PARALLEL_DUPLICATE_SESSION_KEY
        string dupParallelYaml = """
            schemaVersion: 1
            id: parallel-dup-slot
            name: Parallel Dup Slot
            kind: workflow
            entry: par
            steps:
              - id: par
                kind: parallel
                next: done
                parallelBranches:
                  - id: rev_a
                    workspace: read_only
                    session: reuse
                    sessionKey: same_reviewer
                    evidenceKind: review
                    prompt: a
                  - id: rev_b
                    workspace: read_only
                    session: reuse
                    sessionKey: same_reviewer
                    evidenceKind: review
                    prompt: b
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult dupRes = compiler.CompileFromYaml(dupParallelYaml, "global:parallel-dup-slot");
        Assert.False(dupRes.Succeeded);
        Assert.Contains(dupRes.Diagnostics, d => d.Code == "PARALLEL_DUPLICATE_SESSION_KEY");

        // 3. parallel 分支 reuse 缺 sessionKey -> PARALLEL_BRANCH_FRESH_SESSION_REQUIRED
        string missingKeyYaml = dupParallelYaml.Replace("sessionKey: same_reviewer", string.Empty);
        WorkflowCompileResult missingKeyRes = compiler.CompileFromYaml(missingKeyYaml, "global:parallel-no-key");
        Assert.False(missingKeyRes.Succeeded);
        Assert.Contains(missingKeyRes.Diagnostics, d => d.Code == "PARALLEL_BRANCH_FRESH_SESSION_REQUIRED");

        // 4. 精准豁免：quick-bugfix/self_review（isolated）与 parent-wrapup-audit/record_audit_consensus（非独立只读评审）不误杀
        string exemptYaml = """
            schemaVersion: 1
            id: exempt-roles
            name: Exempt Roles
            kind: workflow
            entry: fix
            steps:
              - id: fix
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: fix bug
                next: self_review
              - id: self_review
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: review
                prompt: self review in isolated worktree
                next: record_audit_consensus
              - id: record_audit_consensus
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: author
                evidenceKind: artifact
                prompt: record audit consensus
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult exemptRes = compiler.CompileFromYaml(exemptYaml, "global:exempt-roles");
        Assert.True(exemptRes.Succeeded, string.Join(" | ", exemptRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.DoesNotContain(exemptRes.Diagnostics, d => d.Code == "REVIEW_SLOT_SHARES_AUTHOR_KEY");
    }

    [Fact]
    public void CheckItemWhen_SingleReviewMode_AndCarriedForwardReviewerIndependentGuard()
    {
        string yaml = """
            schemaVersion: 1
            id: review-mode-check
            name: Review Mode Check
            kind: workflow
            entry: dual_review
            inputs:
              reviewMode:
                type: string
                default: single
            steps:
              - id: dual_review
                kind: parallel
                skipPassedBranches: true
                next: gate
                parallelBranches:
                  - id: reviewer_a
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_a
                    evidenceKind: review
                    prompt: rev a
                  - id: reviewer_b
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_b
                    evidenceKind: review
                    when: "{{inputs.reviewMode}} == dual"
                    prompt: rev b
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: expression
                    when: "{{inputs.reviewMode}} == dual"
                    expression: "false"
                  - kind: reviewer_independent
                    stepIds:
                      - dual_review/reviewer_a
                      - dual_review/reviewer_b
                    requireDistinctReviewers: true
                    requireCandidateMatchMode: "true"
                maxIterations: 3
                onMaxIterations: $escalate
                onPass: done
                onFail: dual_review
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowCompiler compiler = new();
        WorkflowCompileResult compiled = compiler.CompileFromYaml(yaml, "global:review-mode-check");
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph graph = compiled.Graph!;
        CompiledWorkflowStep gateStep = graph.GetStepRequired("gate");

        // 1. single 模式：checks[0] 因 when=false 自动跳过，reviewer_independent 自动过滤 reviewer_b
        WorkflowCheckResult singleRes = WorkflowGuardEvaluator.EvaluateCheckStep(gateStep, new WorkflowCheckEvaluationContext
        {
            Graph = graph,
            TemplateContext = new WorkflowTemplateContext
            {
                Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["reviewMode"] = "single" }
            },
            CarrierKind = WorkflowCarrierKind.TaskBound,
            ImplementationSessionId = "sess-author",
            CurrentCandidateFingerprint = "fp-v1",
            StepSessionIds = new Dictionary<string, string?>(StringComparer.Ordinal)
            {
                ["dual_review/reviewer_a"] = "sess-rev-a"
            },
            StepCandidateFingerprints = new Dictionary<string, string?>(StringComparer.Ordinal)
            {
                ["dual_review/reviewer_a"] = "fp-v1"
            }
        });
        Assert.True(singleRes.Passed, singleRes.Summary);

        // 2. dual 模式结转校验：reviewer_a 从 R1(fp-v1) 结转，reviewer_b 活跃验证最新 fp-v2 -> 通过
        CompiledWorkflowCheckItem multiRevItem = gateStep.Checks[1];
        WorkflowCheckResult carriedOk = WorkflowGuardEvaluator.EvaluateCheckItems([multiRevItem], WorkflowCheckMatchMode.All, new WorkflowCheckEvaluationContext
        {
            Graph = graph,
            TemplateContext = new WorkflowTemplateContext
            {
                Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["reviewMode"] = "dual" }
            },
            CarrierKind = WorkflowCarrierKind.TaskBound,
            ImplementationSessionId = "sess-author",
            CurrentCandidateFingerprint = "fp-v2",
            StepSessionIds = new Dictionary<string, string?>(StringComparer.Ordinal)
            {
                ["dual_review/reviewer_a"] = "sess-rev-a",
                ["dual_review/reviewer_b"] = "sess-rev-b"
            },
            StepCandidateFingerprints = new Dictionary<string, string?>(StringComparer.Ordinal)
            {
                ["dual_review/reviewer_a"] = "fp-v1",
                ["dual_review/reviewer_b"] = "fp-v2"
            },
            CarriedForwardPassedBranchIds = new HashSet<string>(StringComparer.Ordinal) { "dual_review/reviewer_a" }
        });
        Assert.True(carriedOk.Passed, carriedOk.Summary);

        // 3. 若全部活跃分支均来自结转（无一验证最新 fp-v2）-> 必须拦截 REVIEW_FINGERPRINT_MISMATCH
        WorkflowCheckResult allCarriedBlocked = WorkflowGuardEvaluator.EvaluateCheckItems([multiRevItem], WorkflowCheckMatchMode.All, new WorkflowCheckEvaluationContext
        {
            Graph = graph,
            TemplateContext = new WorkflowTemplateContext
            {
                Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["reviewMode"] = "dual" }
            },
            CarrierKind = WorkflowCarrierKind.TaskBound,
            ImplementationSessionId = "sess-author",
            CurrentCandidateFingerprint = "fp-v2",
            StepSessionIds = new Dictionary<string, string?>(StringComparer.Ordinal)
            {
                ["dual_review/reviewer_a"] = "sess-rev-a",
                ["dual_review/reviewer_b"] = "sess-rev-b"
            },
            StepCandidateFingerprints = new Dictionary<string, string?>(StringComparer.Ordinal)
            {
                ["dual_review/reviewer_a"] = "fp-v1",
                ["dual_review/reviewer_b"] = "fp-v1"
            },
            CarriedForwardPassedBranchIds = new HashSet<string>(StringComparer.Ordinal)
            {
                "dual_review/reviewer_a",
                "dual_review/reviewer_b"
            }
        });
        Assert.False(allCarriedBlocked.Passed);
        Assert.Equal("REVIEW_FINGERPRINT_MISMATCH", allCarriedBlocked.FailureCode);
    }

    [Fact]
    public void AnalyzeP0Findings_CoversAllFiveHardenedBoundaryCases()
    {
        // ① 代码块内含 [P0] 不误报
        string case1 = """
            Verdict: NEEDS_CHANGES
            blockingFindings: 0
            p0Findings: 0

            ```markdown
            - [P0] 这是代码块里的示例，不应计入
            ```
            ~~~
            1. [Critical] 这也是围栏代码块里的示例
            ~~~

            - [P1] 建议补充日志上下文
            """;
        WorkflowP0FindingsAnalysis r1 = WorkflowGuardEvaluator.AnalyzeP0Findings(case1);
        Assert.Equal(0, r1.EffectiveP0Count);
        Assert.Equal(0, r1.ScannedP0Count);
        Assert.Equal(1, r1.ScannedNonP0Count);
        Assert.True(r1.CanAutoConverge);

        // ② 叙述句“无 [P0]”与空章节标题不误报
        string case2 = """
            Verdict: NEEDS_CHANGES
            blockingFindings: 0

            本次复审无 [P0] 阻塞项。

            ## [P0] 阻塞项
            无

            ## 改进建议
            - [Nit] 变量命名可更语义化
            - [P2] 可提取公共辅助函数
            """;
        WorkflowP0FindingsAnalysis r2 = WorkflowGuardEvaluator.AnalyzeP0Findings(case2);
        Assert.Equal(0, r2.EffectiveP0Count);
        Assert.Equal(0, r2.ScannedP0Count);
        Assert.Equal(2, r2.ScannedNonP0Count);
        Assert.False(r2.HasUnclassifiedBlocking);
        Assert.True(r2.CanAutoConverge);

        // ③ p0Findings: 0 但列表项含 ** [P0] ** 强制拦截（Math.Max 防造假）
        string case3 = """
            Verdict: NEEDS_CHANGES
            blockingFindings: 1
            p0Findings: 0

            - ** [P0] ** 存在并发竞态导致数据覆盖
            - [P1] 补测边界
            """;
        WorkflowP0FindingsAnalysis r3 = WorkflowGuardEvaluator.AnalyzeP0Findings(case3);
        Assert.Equal(0, r3.DeclaredP0Count);
        Assert.Equal(1, r3.ScannedP0Count);
        Assert.Equal(1, r3.EffectiveP0Count);
        Assert.False(r3.CanAutoConverge);

        // ④ Verdict: BLOCKED 强制拦截
        string case4 = """
            Verdict: BLOCKED
            p0Findings: 0
            - [P1] 依赖环境缺失，无法继续
            """;
        WorkflowP0FindingsAnalysis r4 = WorkflowGuardEvaluator.AnalyzeP0Findings(case4);
        Assert.True(r4.IsExplicitBlockedVerdict);
        Assert.True(r4.EffectiveP0Count >= 1);
        Assert.False(r4.CanAutoConverge);

        // ⑤ 老式无标签散文报告保守拦截
        string case5 = """
            Verdict: NEEDS_CHANGES
            blockingFindings: 1

            实现里有几处问题需要作者修改，特别是事务边界处理不够严谨。
            """;
        WorkflowP0FindingsAnalysis r5 = WorkflowGuardEvaluator.AnalyzeP0Findings(case5);
        Assert.True(r5.HasUnclassifiedBlocking);
        Assert.False(r5.CanAutoConverge);
    }

    [Fact]
    public void RecipeCompiler_ReplaceStep_OverrideInputs_AndDanglingStepRefGuard()
    {
        string baseWorkflowYaml = """
            schemaVersion: 1
            id: base-opt
            name: Base Opt
            kind: workflow
            entry: impl
            inputs:
              planReviewMode:
                type: string
                default: dual
              lockedFlag:
                type: string
                default: strict
            brick:
              enabled: false
              lockedInputs:
                - lockedFlag
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: implement
                next: benchmark_atomic
              - id: benchmark_atomic
                kind: agent
                workspace: read_only
                session: fresh
                prompt: legacy bench
                next: archive_round
              - id: archive_round
                kind: agent
                workspace: read_only
                session: reuse
                prompt: "archive using {{steps.benchmark_atomic.summary}}"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;

        string benchBrickYaml = """
            schemaVersion: 1
            id: perf-gate
            name: Perf Gate
            kind: subflow
            entry: run_bench
            exits:
              - passed
              - regressed
              - escalated
            steps:
              - id: run_bench
                kind: agent
                workspace: read_only
                session: fresh
                prompt: run bench
                next: check_bench
              - id: check_bench
                kind: verify
                mode: check
                checks:
                  - kind: expression
                    expression: "true"
                onPass: passed
                onFail: regressed
            """;

        InMemoryWorkflowSourceResolver resolver = new(new Dictionary<string, string>(StringComparer.Ordinal)
        {
            ["global:base-opt"] = baseWorkflowYaml,
            ["global:perf-gate"] = benchBrickYaml
        });
        RecipeCompiler recipeCompiler = new(resolver);

        // 1. 原地 replace_step（保留 ID=benchmark_atomic）+ overrideInputs + defaults.maxSlotReuseTurns -> 成功
        string inPlaceJson = """
            {
              "schemaVersion": 1,
              "id": "lean-opt-inplace",
              "mode": "extend",
              "extends": "global:base-opt",
              "defaults": {
                "maxSlotReuseTurns": 6
              },
              "overrideInputs": {
                "planReviewMode": "single"
              },
              "patches": [
                {
                  "op": "replace_step",
                  "anchorStepId": "benchmark_atomic",
                  "stage": {
                    "id": "benchmark_atomic",
                    "uses": "global:perf-gate",
                    "exits": {
                      "passed": "archive_round",
                      "regressed": "archive_round",
                      "escalated": "$escalate"
                    }
                  }
                }
              ]
            }
            """;
        // 注意：archive_round 引用了 {{steps.benchmark_atomic.summary}}，替换为 subflow 后 benchmark_atomic 自身不是叶子步，
        // 若不引用则应全绿；此处改用无悬空引用的 base 验证原地替换，再用原 base 验证改名触发 RECIPE_DANGLING_STEP_REF
        string cleanBaseYaml = baseWorkflowYaml.Replace("archive using {{steps.benchmark_atomic.summary}}", "archive from rounds/benchmark.md");
        InMemoryWorkflowSourceResolver cleanResolver = new(new Dictionary<string, string>(StringComparer.Ordinal)
        {
            ["global:base-opt"] = cleanBaseYaml,
            ["global:perf-gate"] = benchBrickYaml
        });
        RecipeCompileResult okRes = new RecipeCompiler(cleanResolver).CompileFromJson(inPlaceJson);
        Assert.True(okRes.Succeeded, string.Join(" | ", okRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Equal("single", okRes.Graph!.Inputs["planReviewMode"].Default);
        Assert.Equal(6, okRes.Graph.GetStepRequired("impl").MaxSlotReuseTurns);
        Assert.NotNull(okRes.Graph.FindStep("benchmark_atomic/run_bench"));
        Assert.Null(okRes.Graph.FindStep("benchmark_atomic"));

        // 2. 改名 replace_step 且剩余步骤引用了 {{steps.benchmark_atomic.summary}} -> RECIPE_DANGLING_STEP_REF
        string renamedDanglingJson = """
            {
              "schemaVersion": 1,
              "mode": "extend",
              "extends": "global:base-opt",
              "patches": [
                {
                  "op": "replace_step",
                  "anchorStepId": "benchmark_atomic",
                  "stage": {
                    "id": "bench_v2",
                    "kind": "agent",
                    "workspace": "read_only",
                    "prompt": "new bench"
                  }
                }
              ]
            }
            """;
        RecipeCompileResult danglingRes = recipeCompiler.CompileFromJson(renamedDanglingJson);
        Assert.False(danglingRes.Succeeded);
        Assert.Contains(danglingRes.Diagnostics, d => d.Code == "RECIPE_DANGLING_STEP_REF");

        // 3. 禁止用非 deliver 替换 deliver 终态步骤 -> RECIPE_REPLACE_TERMINAL_FORBIDDEN
        string replaceTerminalJson = """
            {
              "schemaVersion": 1,
              "mode": "extend",
              "extends": "global:base-opt",
              "patches": [
                {
                  "op": "replace_step",
                  "anchorStepId": "done",
                  "stage": {
                    "id": "done",
                    "kind": "agent",
                    "workspace": "read_only",
                    "prompt": "not deliver"
                  }
                }
              ]
            }
            """;
        RecipeCompileResult terminalRes = new RecipeCompiler(cleanResolver).CompileFromJson(replaceTerminalJson);
        Assert.False(terminalRes.Succeeded);
        Assert.Contains(terminalRes.Diagnostics, d => d.Code == "RECIPE_REPLACE_TERMINAL_FORBIDDEN");

        // 4. overrideInputs 拒绝锁定参数与未知参数
        string lockedOverrideJson = """
            {
              "schemaVersion": 1,
              "mode": "extend",
              "extends": "global:base-opt",
              "overrideInputs": {
                "lockedFlag": "relaxed",
                "doesNotExist": "1"
              }
            }
            """;
        RecipeCompileResult lockedRes = new RecipeCompiler(cleanResolver).CompileFromJson(lockedOverrideJson);
        Assert.False(lockedRes.Succeeded);
        Assert.Contains(lockedRes.Diagnostics, d => d.Code == "RECIPE_OVERRIDE_LOCKED_INPUT");
        Assert.Contains(lockedRes.Diagnostics, d => d.Code == "RECIPE_OVERRIDE_UNKNOWN_INPUT");
    }

    [Fact]
    public void SqliteWorkflowRunRepository_MigratesLegacySchema_AndHandlesNullEmptyAndRoundTripsNewFields()
    {
        string dbPath = Path.Combine(_rootDir, "legacy-wf.db");

        // 1. 构造老库（显式缺少 SessionSlotsJson / ReviewCheckpointsJson / ReviewBranchStatesJson 3 列）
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
                INSERT INTO WorkflowRuns (
                    RunId, CarrierKind, WorkflowId, WorkflowName, WorkflowSourceSha256, CompiledGraphJson,
                    InputsJson, Status, TotalStepsExecuted, StepGlobalAttemptsJson, LoopDomainIterationsJson,
                    StepOutputsJson, CreatedAtUtc, UpdatedAtUtc
                ) VALUES (
                    'wfr-legacy', 1, 'global:legacy', 'Legacy', 'sha', '{}',
                    '{}', 0, 1, '{}', '{}', '{}', '2026-01-01T00:00:00Z', '2026-01-01T00:00:00Z'
                );
                """;
            cmd.ExecuteNonQuery();
        }

        // 2. 初始化自动幂等迁移 3 列（连续调用两次验证幂等）
        SqliteWorkflowRunRepository repo = new(dbPath);
        repo.Initialize();
        repo.Initialize();

        // 将老行 3 列分别置为空串 / "null" / 默认，验证 ReadRun 零异常安全反序列化
        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand upd = conn.CreateCommand();
            upd.CommandText = """
                UPDATE WorkflowRuns
                SET SessionSlotsJson = '', ReviewCheckpointsJson = 'null', ReviewBranchStatesJson = '   '
                WHERE RunId = 'wfr-legacy';
                """;
            upd.ExecuteNonQuery();
        }

        WorkflowRunRecord? legacyLoaded = repo.GetRun("wfr-legacy");
        Assert.NotNull(legacyLoaded);
        Assert.Empty(legacyLoaded!.SessionSlots);
        Assert.Empty(legacyLoaded.ReviewCheckpoints);
        Assert.Empty(legacyLoaded.ReviewDomainCheckpoints);
        Assert.Empty(legacyLoaded.ReviewBranchStates);

        // 3. 插入新运行并更新（含 SessionSlots / ReviewDomainCheckpoints / ReviewBranchStates）完整往返
        DateTimeOffset now = DateTimeOffset.UtcNow;
        WorkflowRunRecord run = new()
        {
            RunId = "wfr-stage2",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 42,
            WorkflowId = "global:stage2",
            WorkflowName = "Stage 2",
            WorkflowSourceSha256 = "sha2",
            CompiledGraphJson = "{}",
            InputsJson = "{}",
            Status = WorkflowRunStatus.Running,
            CreatedAtUtc = now,
            UpdatedAtUtc = now,
            SessionSlots = new Dictionary<string, WorkflowSessionSlot>(StringComparer.Ordinal)
            {
                ["author"] = new WorkflowSessionSlot
                {
                    SlotKey = "author",
                    SessionId = "sess-1",
                    AdapterName = "paseo",
                    WorkingDir = "/wt/t-42",
                    WorkspaceMode = WorkflowWorkspaceMode.Isolated,
                    Model = "pro",
                    TurnCount = 2,
                    StablePrefixSha256 = "abc123",
                    IsReviewRole = false,
                    CreatedAtUtc = now,
                    LastUsedAtUtc = now
                }
            },
            ReviewCheckpoints = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["code_review"] = "cp-0005-deadbeef"
            },
            ReviewBranchStates = new Dictionary<string, WorkflowReviewBranchState>(StringComparer.Ordinal)
            {
                ["code_review/dual_review/reviewer_a"] = new WorkflowReviewBranchState
                {
                    CompiledBranchId = "code_review/dual_review/reviewer_a",
                    SubflowDomainId = "code_review",
                    RoundIndex = 1,
                    LastGlobalAttempt = 1,
                    CarriedForwardInParallelAttempt = 2,
                    Passed = true,
                    Verdict = "PASS",
                    SessionId = "sess-rev-a",
                    ArtifactPath = "reviews/a.md",
                    CandidateFingerprint = "fp-1"
                }
            }
        };

        repo.InsertRun(run);
        WorkflowRunRecord? loaded = repo.GetRun("wfr-stage2");
        Assert.NotNull(loaded);
        Assert.Equal(2, loaded!.SessionSlots["author"].TurnCount);
        Assert.Equal("abc123", loaded.SessionSlots["author"].StablePrefixSha256);
        Assert.Equal("cp-0005-deadbeef", loaded.ReviewDomainCheckpoints["code_review"]);
        Assert.Equal(2, loaded.ReviewBranchStates["code_review/dual_review/reviewer_a"].CarriedForwardInParallelAttempt);
        Assert.True(loaded.ReviewBranchStates["code_review/dual_review/reviewer_a"].Passed);

        // UpdateRun 变更校验
        loaded.SessionSlots["author"].TurnCount = 3;
        loaded.ReviewDomainCheckpoints["code_review"] = "cp-0006-cafebabe";
        repo.UpdateRun(loaded);

        WorkflowRunRecord? reloaded = repo.GetRun("wfr-stage2");
        Assert.Equal(3, reloaded!.SessionSlots["author"].TurnCount);
        Assert.Equal("cp-0006-cafebabe", reloaded.ReviewCheckpoints["code_review"]);
    }

    [Fact]
    public async Task VcsCheckpointStore_ReviewBucketProtectsMainRollbackCheckpoints()
    {
        string repoDir = Path.Combine(_rootDir, "cp-repo");
        string dataDir = Path.Combine(_rootDir, "cp-data");
        Directory.CreateDirectory(repoDir);
        string sampleFile = Path.Combine(repoDir, "app.txt");

        BoardProjectConfig config = new()
        {
            RepositoryName = "CpBucketTest",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        // 使用较小总量上限（12）+ 评审独立桶（8）快速验证两种保护场景
        VcsCheckpointStore store = new(config, Enum_VcsKind.Directory, maxCheckpoints: 12, maxReviewCheckpoints: 8);

        async Task<VcsCheckpointInfo> SaveSampleAsync(string label, string content)
        {
            await File.WriteAllTextAsync(sampleFile, content, new UTF8Encoding(false));
            FileInfo fi = new(sampleFile);
            Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = new(StringComparer.OrdinalIgnoreCase)
            {
                ["app.txt"] = new VcsCheckpointStore.CheckpointCaptureFile(
                    "app.txt",
                    VcsFileChangeKind.Modified,
                    sampleFile,
                    fi.Length,
                    fi.LastWriteTimeUtc.Ticks,
                    BaselineSha256: null)
            };
            return await store.SaveAsync(
                taskId: 900,
                label: label,
                isolationMode: Enum_WorkspaceIsolationMode.Isolated,
                baselineId: "base-0",
                gitHeadCommit: null,
                deltaFiles: delta,
                CancellationToken.None);
        }

        // 1. 先保存 5 个主回滚检查点（含 RoundStartCheckpointId）
        List<VcsCheckpointInfo> mainCps = [];
        for (int i = 1; i <= 5; i++)
        {
            mainCps.Add(await SaveSampleAsync($"round-start-{i}", $"main-{i}"));
        }

        // 2. 连续保存 15 个高频 wf:review:* 检查点
        List<VcsCheckpointInfo> reviewCps = [];
        for (int i = 1; i <= 15; i++)
        {
            reviewCps.Add(await SaveSampleAsync($"wf:review:code:a{i}", $"rev-{i}"));
        }

        IReadOnlyList<VcsCheckpointInfo> remaining = await store.ListAsync(900, CancellationToken.None);
        Assert.Equal(12, remaining.Count);

        // 全部 5 个主回滚点一个都不能被挤出！
        foreach (VcsCheckpointInfo main in mainCps)
        {
            Assert.Contains(remaining, c => c.CheckpointId == main.CheckpointId);
        }

        // 评审检查点总数受独立桶与总量约束（此处 12 - 5 = 7 <= 8，且全是最新一批 review 检查点）
        List<VcsCheckpointInfo> remainingReviews = remaining.Where(VcsCheckpointStore.IsReviewCheckpoint).ToList();
        Assert.Equal(7, remainingReviews.Count);
        Assert.Equal(reviewCps[^1].CheckpointId, remainingReviews[^1].CheckpointId);

        // 3. 单独测试纯 1 个主点 + 12 个 review 点：review 独立桶严格限制为最多 8 个
        VcsCheckpointStore store2 = new(config, Enum_VcsKind.Directory, maxCheckpoints: 30, maxReviewCheckpoints: 8);
        async Task<VcsCheckpointInfo> SaveSample2Async(string label, string content)
        {
            await File.WriteAllTextAsync(sampleFile, content, new UTF8Encoding(false));
            FileInfo fi = new(sampleFile);
            Dictionary<string, VcsCheckpointStore.CheckpointCaptureFile> delta = new(StringComparer.OrdinalIgnoreCase)
            {
                ["app.txt"] = new VcsCheckpointStore.CheckpointCaptureFile("app.txt", VcsFileChangeKind.Modified, sampleFile, fi.Length, fi.LastWriteTimeUtc.Ticks, null)
            };
            return await store2.SaveAsync(901, label, Enum_WorkspaceIsolationMode.Isolated, "base-0", null, delta, CancellationToken.None);
        }

        VcsCheckpointInfo anchor = await SaveSample2Async("wf:round:1:before", "anchor");
        for (int i = 1; i <= 12; i++)
        {
            await SaveSample2Async($"wf:review:plan:a{i}", $"plan-rev-{i}");
        }

        IReadOnlyList<VcsCheckpointInfo> list2 = await store2.ListAsync(901, CancellationToken.None);
        Assert.Equal(9, list2.Count); // 1 主点 + 8 评审点
        Assert.Contains(list2, c => c.CheckpointId == anchor.CheckpointId);
        Assert.Equal(8, list2.Count(VcsCheckpointStore.IsReviewCheckpoint));
        Assert.Contains(list2, c => c.Label == "wf:review:plan:a12");
        Assert.DoesNotContain(list2, c => c.Label == "wf:review:plan:a1");
    }

    [Fact]
    public void CoreContracts_MarkMessagesReadSubset_AndSelectUnreadMessagesWithinBudget()
    {
        // 验证 SelectUnreadMessagesWithinBudget 按条数与字节预算筛选最新消息并保持时间正序
        List<TaskMessage> msgs = [];
        DateTimeOffset t0 = DateTimeOffset.UtcNow.AddMinutes(-20);
        for (int i = 1; i <= 8; i++)
        {
            msgs.Add(new TaskMessage
            {
                Id = i,
                TaskId = 1,
                SenderRole = Enum_MessageSenderRole.User,
                Kind = Enum_MessageKind.Instruction,
                Content = $"instruction-{i}",
                CreatedAtUtc = t0.AddMinutes(i),
                ReadAtUtc = i == 7 ? t0.AddMinutes(10) : null // #7 已读，其余未读
            });
        }

        IReadOnlyList<TaskMessage> selected = TaskPromptBuilder.SelectUnreadMessagesWithinBudget(msgs, maxCount: 3, maxBytes: 2048);
        Assert.Equal([5L, 6L, 8L], selected.Select(m => m.Id).ToArray());

        // 验证 TaskMessageService.MarkMessagesRead 仅标记指定 ID，不误标其它未读消息
        string dbPath = Path.Combine(_rootDir, "msg-board.db");
        SqliteTaskRepository boardRepo = new(dbPath);
        boardRepo.Initialize();
        SqliteTaskMessageRepository msgRepo = new(dbPath);
        BoardChangeNotifier notifier = new();
        TaskMessageService svc = new(boardRepo, msgRepo, notifier);

        TaskItem createdTask = new()
        {
            Title = "Message Read Subset Test",
            Description = "desc",
            Status = Enum_TaskStatus.Queued,
            CreatedAtUtc = DateTimeOffset.UtcNow,
            UpdatedAtUtc = DateTimeOffset.UtcNow
        };
        boardRepo.InsertTask(createdTask);

        TaskMessage m1 = svc.SendMessage(createdTask.Id, new SendTaskMessageRequest { Content = "first", SenderRole = Enum_MessageSenderRole.User });
        TaskMessage m2 = svc.SendMessage(createdTask.Id, new SendTaskMessageRequest { Content = "second", SenderRole = Enum_MessageSenderRole.User });
        TaskMessage m3 = svc.SendMessage(createdTask.Id, new SendTaskMessageRequest { Content = "third", SenderRole = Enum_MessageSenderRole.User });

        int marked = svc.MarkMessagesRead(createdTask.Id, [m1.Id, m2.Id]);
        Assert.Equal(2, marked);

        IReadOnlyList<TaskMessage> remainingUnread = svc.GetMessages(createdTask.Id, unreadOnly: true);
        Assert.Single(remainingUnread);
        Assert.Equal(m3.Id, remainingUnread[0].Id);
    }

    private sealed class InMemoryWorkflowSourceResolver(IReadOnlyDictionary<string, string> docs) : IWorkflowSourceResolver
    {
        public WorkflowSourceDocument? ResolveWorkflow(string workflowRef)
        {
            if (!docs.TryGetValue(workflowRef, out string? yaml))
            {
                return null;
            }

            string bareId = workflowRef.Contains(':') ? workflowRef[(workflowRef.IndexOf(':') + 1)..] : workflowRef;
            return new WorkflowSourceDocument(
                CanonicalRef: workflowRef,
                BareId: bareId,
                Layer: WorkflowSourceLayer.Global,
                YamlContent: yaml,
                SourceSha256: WorkflowCompiler.ComputeSha256(yaml),
                RootDirectory: null,
                FilePath: null,
                IsReadOnly: false);
        }

        public WorkflowPromptFileResult ResolvePromptFile(WorkflowSourceDocument ownerDocument, string promptFileRelativePath)
        {
            return new WorkflowPromptFileResult(false, null, null, new WorkflowDiagnostic("PROMPT_FILE_NOT_FOUND", promptFileRelativePath));
        }
    }
}
