using System.Text;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Tests;

public sealed class WorkflowEngineTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowEngineTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "agentboard-wf-tests-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    [Theory]
    [InlineData("builtin:independent-review-loop", WorkflowKind.Subflow)]
    [InlineData("builtin:dual-review-loop", WorkflowKind.Subflow)]
    [InlineData("builtin:test-verify-loop", WorkflowKind.Subflow)]
    [InlineData("builtin:code-verify-review-loop", WorkflowKind.Subflow)]
    [InlineData("builtin:plan-review-implement", WorkflowKind.Workflow)]
    [InlineData("builtin:quick-bugfix", WorkflowKind.Workflow)]
    [InlineData("builtin:parent-wrapup-audit", WorkflowKind.Workflow)]
    [InlineData("builtin:parent-wrapup-audit-codefix", WorkflowKind.Workflow)]
    [InlineData("builtin:direct-feature", WorkflowKind.Workflow)]
    [InlineData("builtin:staged-branch-delivery", WorkflowKind.Workflow)]
    [InlineData("builtin:autonomous-opt-loop", WorkflowKind.Workflow)]
    public void BuiltinTemplates_AllCompileAndPassValidator(string workflowRef, WorkflowKind expectedKind)
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "global-wf"));

        WorkflowCompileResult result = store.LoadAndCompile(workflowRef);

        Assert.True(result.Succeeded, string.Join(" | ", result.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
        Assert.NotNull(result.Graph);
        Assert.Equal(expectedKind, result.Graph!.Kind);
        Assert.Equal(workflowRef, result.Graph.WorkflowId);
        Assert.False(string.IsNullOrWhiteSpace(result.Graph.SourceSha256));
        Assert.False(result.Graph.HasCommandVerify);

        WorkflowGraphPreview preview = result.Graph.BuildPreview();
        Assert.NotEmpty(preview.Nodes);
        Assert.NotEmpty(preview.Edges);
        Assert.StartsWith("flowchart TD", preview.Mermaid, StringComparison.Ordinal);
    }

    [Fact]
    public void BuiltinPlanReviewImplement_FlattensSubflowsAndRewritesStepTemplates()
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "global-wf"));
        WorkflowCompileResult result = store.LoadAndCompile("builtin:plan-review-implement");

        Assert.True(result.Succeeded, string.Join(" | ", result.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
        CompiledWorkflowGraph graph = result.Graph!;

        Assert.Equal("explore", graph.EntryStepId);
        Assert.DoesNotContain(graph.Steps, s => s.Kind == WorkflowStepKind.Subflow);

        CompiledWorkflowStep planReviewStep = graph.GetStepRequired("plan_review/review");
        Assert.Equal("plan_review", planReviewStep.SubflowInstanceId);
        Assert.Equal("plan_review", planReviewStep.SubflowDomainId);
        Assert.Equal(["plan_review"], planReviewStep.SubflowStack);

        CompiledWorkflowStep planVerdictGate = graph.GetStepRequired("plan_review/verdict_gate");
        Assert.Equal("reviews/{{subflow.instanceId}}-r{{steps.plan_review/review.globalAttempt}}.md", planVerdictGate.Check?.ArtifactPath);
        Assert.Equal("approve_plan", planVerdictGate.OnPass);
        Assert.Equal("plan_review/fix", planVerdictGate.OnFail);
        Assert.Equal(WorkflowTargets.Escalate, planVerdictGate.OnMaxIterations);

        CompiledWorkflowStep codeReviewStep = graph.GetStepRequired("verify_and_review/review");
        Assert.Equal(WorkflowGovernanceBridge.RecordReview, codeReviewStep.GovernanceBridge);
        Assert.Contains("{{steps.verify_and_review/run_tests.candidateFingerprint}}", codeReviewStep.Prompt);

        CompiledWorkflowStep codeVerdictGate = graph.GetStepRequired("verify_and_review/verdict_gate");
        Assert.Equal("deliver", codeVerdictGate.OnPass);
        Assert.Equal("verify_and_review/fix_review", codeVerdictGate.OnFail);
        Assert.Contains(codeVerdictGate.Checks, c => c.Kind == WorkflowCheckKind.Verdict);
        Assert.Contains(codeVerdictGate.Checks, c => c.Kind == WorkflowCheckKind.WorkspaceClean);
        Assert.Contains(codeVerdictGate.Checks, c => c.Kind == WorkflowCheckKind.ReviewerIndependent && c.RequireCandidateMatch);
    }

    [Fact]
    public void YamlParser_RejectsAnchorsAliasesMergeKeysOversizeAndUnknownFields()
    {
        // Anchor + Alias (Billion Laughs guard)
        string anchorYaml = """
            schemaVersion: 1
            id: bad-anchor
            kind: workflow
            entry: a
            steps:
              - id: a
                kind: agent
                prompt: &p "hello"
                next: d
              - id: d
                kind: deliver
                mode: complete
                summaryTemplate: *p
            """;
        WorkflowParseResult anchorRes = WorkflowYamlParser.Parse(anchorYaml);
        Assert.False(anchorRes.Succeeded);
        Assert.Equal("YAML_ANCHOR_FORBIDDEN", anchorRes.Error?.Code);

        // Merge key <<
        string mergeKeyYaml = """
            schemaVersion: 1
            id: bad-merge
            kind: workflow
            entry: d
            defaults:
              <<: {}
            steps:
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowParseResult mergeRes = WorkflowYamlParser.Parse(mergeKeyYaml);
        Assert.False(mergeRes.Succeeded);
        Assert.Equal("YAML_MERGE_KEY_FORBIDDEN", mergeRes.Error?.Code);

        // Oversize (>256KB)
        string oversizedYaml = "id: big\nprompt: \"" + new string('x', WorkflowLimits.MaxYamlBytes + 64) + "\"\n";
        WorkflowParseResult sizeRes = WorkflowYamlParser.Parse(oversizedYaml);
        Assert.False(sizeRes.Succeeded);
        Assert.Equal("YAML_TOO_LARGE", sizeRes.Error?.Code);

        // Unknown field
        string unknownFieldYaml = """
            schemaVersion: 1
            id: typo
            kind: workflow
            entry: d
            unknownTopLevelField: 123
            steps:
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowParseResult unknownRes = WorkflowYamlParser.Parse(unknownFieldYaml);
        Assert.False(unknownRes.Succeeded);
        Assert.Equal("YAML_PARSE_ERROR", unknownRes.Error?.Code);
    }

    [Fact]
    public void TemplateRenderer_IsStrictlySinglePassAndNeverDoubleExpands()
    {
        WorkflowTemplateContext ctx = new()
        {
            RunId = "wfl_test",
            StorageDir = "/secret/storage/dir",
            SubflowInstanceId = "review_1",
            StepGlobalAttempt = 3,
            StepLoopIteration = 2,
            AuditSubagentGuidance = "SPAWN_FRESH_SUBAGENT",
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["userText"] = "Attempted injection: {{run.storageDir}} and {{inputs.secret}}",
                ["secret"] = "TOP_SECRET_VALUE"
            },
            Steps = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal)
            {
                ["prev"] = new WorkflowStepOutput { StepId = "prev", Summary = "Output {{inputs.secret}}" }
            }
        };

        string rendered = WorkflowTemplateRenderer.Render(
            "Input={{inputs.userText}} | Prev={{steps.prev.summary}} | Inst={{subflow.instanceId}} | Attempt={{step.globalAttempt}} | Loop={{step.loopIteration}} | Audit={{harness.auditSubagentGuidance}}",
            ctx);

        Assert.Contains("Input=Attempted injection: {{run.storageDir}} and {{inputs.secret}}", rendered);
        Assert.Contains("Prev=Output {{inputs.secret}}", rendered);
        Assert.DoesNotContain("TOP_SECRET_VALUE", rendered);
        Assert.DoesNotContain("/secret/storage/dir", rendered);
        Assert.Contains("Inst=review_1", rendered);
        Assert.Contains("Attempt=3", rendered);
        Assert.Contains("Loop=2", rendered);
        Assert.Contains("Audit=SPAWN_FRESH_SUBAGENT", rendered);
    }

    [Fact]
    public void Compiler_DetectsSubflowRecursionAndDepthLimitAndParentVariableIsolation()
    {
        // 1. Recursive subflow cycle (sub_a -> sub_b -> sub_a)
        Dictionary<string, string> recursiveBuiltins = new(StringComparer.Ordinal)
        {
            ["sub-a"] = """
                schemaVersion: 1
                id: sub-a
                kind: subflow
                entry: call_b
                exits: [done]
                steps:
                  - id: call_b
                    kind: subflow
                    uses: builtin:sub-b
                    exits: { done: done }
                """,
            ["sub-b"] = """
                schemaVersion: 1
                id: sub-b
                kind: subflow
                entry: call_a
                exits: [done]
                steps:
                  - id: call_a
                    kind: subflow
                    uses: builtin:sub-a
                    exits: { done: done }
                """,
            ["root-rec"] = """
                schemaVersion: 1
                id: root-rec
                kind: workflow
                entry: start
                steps:
                  - id: start
                    kind: subflow
                    uses: builtin:sub-a
                    exits: { done: finish }
                  - id: finish
                    kind: deliver
                    mode: complete
                """
        };
        WorkflowLibraryStore recStore = new(Path.Combine(_tempRoot, "rec"), customBuiltinsOverride: recursiveBuiltins);
        WorkflowCompileResult recResult = recStore.LoadAndCompile("builtin:root-rec");
        Assert.False(recResult.Succeeded);
        Assert.Contains(recResult.Errors, e => e.Code == "SUBFLOW_RECURSION_DETECTED");

        // 2. Depth 6 exceeds limit of 5, while depth 5 succeeds
        Dictionary<string, string> deepBuiltins = new(StringComparer.Ordinal);
        deepBuiltins["leaf"] = """
            schemaVersion: 1
            id: leaf
            kind: subflow
            entry: work
            exits: [done]
            steps:
              - id: work
                kind: agent
                prompt: leaf
                next: done
            """;
        for (int level = 5; level >= 1; level--)
        {
            string target = level == 5 ? "builtin:leaf" : $"builtin:lvl-{level + 1}";
            deepBuiltins[$"lvl-{level}"] = $"""
                schemaVersion: 1
                id: lvl-{level}
                kind: subflow
                entry: sub
                exits: [done]
                steps:
                  - id: sub
                    kind: subflow
                    uses: {target}
                    exits:
                      done: done
                """;
        }
        deepBuiltins["depth-6-root"] = """
            schemaVersion: 1
            id: depth-6-root
            kind: workflow
            entry: top
            steps:
              - id: top
                kind: subflow
                uses: builtin:lvl-1
                exits: { done: finish }
              - id: finish
                kind: deliver
                mode: complete
            """;
        deepBuiltins["depth-5-root"] = """
            schemaVersion: 1
            id: depth-5-root
            kind: workflow
            entry: top
            steps:
              - id: top
                kind: subflow
                uses: builtin:lvl-2
                exits: { done: finish }
              - id: finish
                kind: deliver
                mode: complete
            """;

        WorkflowLibraryStore deepStore = new(Path.Combine(_tempRoot, "deep"), customBuiltinsOverride: deepBuiltins);
        WorkflowCompileResult depth6 = deepStore.LoadAndCompile("builtin:depth-6-root");
        Assert.False(depth6.Succeeded);
        Assert.Contains(depth6.Errors, e => e.Code == "SUBFLOW_DEPTH_EXCEEDED");

        WorkflowCompileResult depth5 = deepStore.LoadAndCompile("builtin:depth-5-root");
        Assert.True(depth5.Succeeded, string.Join(" | ", depth5.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));

        // 3. Parent variable isolation: subflow reading undeclared parent input or parent step is rejected
        Dictionary<string, string> isolationBuiltins = new(StringComparer.Ordinal)
        {
            ["leaky-sub"] = """
                schemaVersion: 1
                id: leaky-sub
                kind: subflow
                entry: s1
                inputs:
                  allowed:
                    type: string
                    required: true
                exits: [done]
                steps:
                  - id: s1
                    kind: agent
                    prompt: "Allowed={{inputs.allowed}}, Secret={{inputs.parentSecret}}, ParentStep={{steps.prep.summary}}"
                    next: done
                """,
            ["parent-wf"] = """
                schemaVersion: 1
                id: parent-wf
                kind: workflow
                entry: prep
                inputs:
                  parentSecret:
                    type: string
                    default: hidden
                steps:
                  - id: prep
                    kind: agent
                    prompt: prepare
                    next: call_sub
                  - id: call_sub
                    kind: subflow
                    uses: builtin:leaky-sub
                    with:
                      allowed: ok
                    exits: { done: finish }
                  - id: finish
                    kind: deliver
                    mode: complete
                """
        };
        WorkflowLibraryStore isoStore = new(Path.Combine(_tempRoot, "iso"), customBuiltinsOverride: isolationBuiltins);
        WorkflowCompileResult isoResult = isoStore.LoadAndCompile("builtin:parent-wf");
        Assert.False(isoResult.Succeeded);
        Assert.Contains(isoResult.Errors, e => e.Code == "TEMPLATE_UNDECLARED_INPUT");
        Assert.Contains(isoResult.Errors, e => e.Code == "TEMPLATE_UNDECLARED_STEP");
    }

    [Fact]
    public void Validator_EnforcesSubflowDomainClosureAndKahnDagOnUnboundedSubgraph()
    {
        // 1. Bounded loop edge inside subflow domain crossing subflow exit -> MUST FAIL
        Dictionary<string, string> escapeBuiltins = new(StringComparer.Ordinal)
        {
            ["bad-sub"] = """
                schemaVersion: 1
                id: bad-sub
                kind: subflow
                entry: chk
                exits: [ok, retry_outside]
                steps:
                  - id: chk
                    kind: verify
                    mode: check
                    check:
                      expression: "true"
                    maxIterations: 3
                    onMaxIterations: ok
                    onPass: ok
                    onFail: retry_outside
                """,
            ["caller-wf"] = """
                schemaVersion: 1
                id: caller-wf
                kind: workflow
                entry: run_sub
                steps:
                  - id: run_sub
                    kind: subflow
                    uses: builtin:bad-sub
                    exits:
                      ok: finish
                      retry_outside: run_sub
                  - id: finish
                    kind: deliver
                    mode: complete
                """
        };
        WorkflowLibraryStore escapeStore = new(Path.Combine(_tempRoot, "escape"), customBuiltinsOverride: escapeBuiltins);
        WorkflowCompileResult escapeRes = escapeStore.LoadAndCompile("builtin:caller-wf");
        Assert.False(escapeRes.Succeeded);
        Assert.Contains(escapeRes.Errors, e => e.Code == "BOUNDED_LOOP_CROSSES_SUBFLOW_EXIT");

        // 2. Unbounded cycle (verify.onFail without maxIterations) -> Kahn DAG MUST FAIL
        string unboundedCycleYaml = """
            schemaVersion: 1
            id: unbounded-cycle
            kind: workflow
            entry: v
            steps:
              - id: v
                kind: verify
                mode: check
                check:
                  expression: "true"
                onPass: d
                onFail: fix
              - id: fix
                kind: agent
                prompt: fix
                next: v
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowCompiler compiler = new();
        WorkflowCompileResult unboundedRes = compiler.CompileFromYaml(unboundedCycleYaml);
        Assert.False(unboundedRes.Succeeded);
        Assert.Contains(unboundedRes.Errors, e => e.Code == "UNBOUNDED_CYCLE_DETECTED");

        // 3. onMaxIterations looping back into cycle -> stays in G_unbounded -> Kahn DAG MUST FAIL
        string maxLoopBackYaml = """
            schemaVersion: 1
            id: max-loop-back
            kind: workflow
            entry: v
            steps:
              - id: v
                kind: verify
                mode: check
                check:
                  expression: "true"
                maxIterations: 3
                onMaxIterations: fix
                onPass: d
                onFail: fix
              - id: fix
                kind: agent
                prompt: fix
                next: v
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult maxLoopRes = compiler.CompileFromYaml(maxLoopBackYaml);
        Assert.False(maxLoopRes.Succeeded);
        Assert.Contains(maxLoopRes.Errors, e => e.Code == "UNBOUNDED_CYCLE_DETECTED");
    }

    [Fact]
    public void Validator_EnforcesAgentNoTerminationDecisionIncomingAndVerifyCommandZeroInterpolation()
    {
        WorkflowCompiler compiler = new();

        // 1. Agent pointing to $escalate or missing next -> REJECTED
        string badAgentYaml = """
            schemaVersion: 1
            id: bad-agent
            kind: workflow
            entry: a
            steps:
              - id: a
                kind: agent
                prompt: do work
                next: $escalate
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badAgent = compiler.CompileFromYaml(badAgentYaml);
        Assert.False(badAgent.Succeeded);
        Assert.Contains(badAgent.Errors, e => e.Code == "AGENT_TERMINAL_FORBIDDEN");

        // 2. Decision with incoming edge from plain agent (not review/verify) -> REJECTED
        string badDecisionYaml = """
            schemaVersion: 1
            id: bad-decision
            kind: workflow
            entry: coder
            steps:
              - id: coder
                kind: agent
                evidenceKind: code
                prompt: write code
                next: decide
              - id: decide
                kind: decision
                branches:
                  - name: ok
                    target: d
                    role: pass
                  - name: stop
                    target: $escalate
                    role: escalate
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badDecision = compiler.CompileFromYaml(badDecisionYaml);
        Assert.False(badDecision.Succeeded);
        Assert.Contains(badDecision.Errors, e => e.Code == "DECISION_INVALID_INCOMING_EDGE");

        // 3. Decision with incoming edge from agent(evidenceKind: review) -> VALID
        string goodDecisionYaml = """
            schemaVersion: 1
            id: good-decision
            kind: workflow
            entry: reviewer
            steps:
              - id: reviewer
                kind: agent
                evidenceKind: review
                prompt: review plan
                next: decide
              - id: decide
                kind: decision
                maxIterations: 2
                onMaxIterations: $escalate
                branches:
                  - name: pass
                    target: d
                    role: pass
                  - name: fail
                    target: revise
                    role: fail
                    countsTowardLoop: true
              - id: revise
                kind: agent
                prompt: revise
                next: reviewer
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult goodDecision = compiler.CompileFromYaml(goodDecisionYaml);
        Assert.True(goodDecision.Succeeded, string.Join(" | ", goodDecision.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));

        // 4. verify(mode: command) with {{...}} interpolation in command/args -> REJECTED
        string badCmdYaml = """
            schemaVersion: 1
            id: bad-cmd
            kind: workflow
            entry: v
            inputs:
              target:
                type: string
                default: all
            steps:
              - id: v
                kind: verify
                mode: command
                executable: dotnet
                args:
                  - test
                  - "{{inputs.target}}"
                onPass: d
                onFail: $fail
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult badCmd = compiler.CompileFromYaml(badCmdYaml);
        Assert.False(badCmd.Succeeded);
        Assert.Contains(badCmd.Errors, e => e.Code == "VERIFY_COMMAND_INTERPOLATION_FORBIDDEN");
    }

    [Fact]
    public void Validator_EnforcesCodeReverificationBeforeCodeDelivery()
    {
        WorkflowCompiler compiler = new();

        // 1. verify(check).onFail -> fix -> verify(check) -> deliver(auto): check is NOT code verification! -> REJECTED
        string checkBypassYaml = """
            schemaVersion: 1
            id: check-bypass
            kind: workflow
            entry: gate
            steps:
              - id: gate
                kind: verify
                mode: check
                check:
                  expression: "true"
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: d
                onFail: fix
              - id: fix
                kind: agent
                prompt: edit code
                next: gate
              - id: d
                kind: deliver
                mode: auto
            """;
        WorkflowCompileResult checkBypass = compiler.CompileFromYaml(checkBypassYaml);
        Assert.False(checkBypass.Succeeded);
        Assert.Contains(checkBypass.Errors, e => e.Code == "DELIVER_WITHOUT_REVERIFICATION");

        // 2. deliver(auto).onMergeFail -> fix_conflict -> deliver(auto) without re-passing verify(test_queue|command) -> REJECTED
        string mergeBypassYaml = """
            schemaVersion: 1
            id: merge-bypass
            kind: workflow
            entry: run_tests
            steps:
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: d
                onFail: $fail
              - id: d
                kind: deliver
                mode: auto
                maxIterations: 2
                onMaxIterations: $escalate
                onMergeFail: fix_conflict
              - id: fix_conflict
                kind: agent
                prompt: resolve conflict
                next: d
            """;
        WorkflowCompileResult mergeBypass = compiler.CompileFromYaml(mergeBypassYaml);
        Assert.False(mergeBypass.Succeeded);
        Assert.Contains(mergeBypass.Errors, e => e.Code == "DELIVER_WITHOUT_REVERIFICATION");

        // 3. deliver(auto).onMergeFail -> fix_conflict -> verify(command) -> deliver(auto) -> VALID
        string validMergeReverifyYaml = """
            schemaVersion: 1
            id: valid-merge-reverify
            kind: workflow
            entry: run_cmd
            steps:
              - id: run_cmd
                kind: verify
                mode: command
                executable: dotnet
                args: ["test", "AgentBoard.sln", "-c", "Debug"]
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: d
                onFail: fix_code
              - id: fix_code
                kind: agent
                prompt: fix
                next: run_cmd
              - id: d
                kind: deliver
                mode: auto
                maxIterations: 2
                onMaxIterations: $escalate
                onMergeFail: fix_conflict
              - id: fix_conflict
                kind: agent
                prompt: resolve conflict
                next: run_cmd
            """;
        WorkflowCompileResult validRes = compiler.CompileFromYaml(validMergeReverifyYaml);
        Assert.True(validRes.Succeeded, string.Join(" | ", validRes.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
    }

    [Fact]
    public void LibraryStore_EnforcesThreeLayerPrecedencePrefixIsolationPromptSandboxAndSaveGuards()
    {
        string globalDir = Path.Combine(_tempRoot, "global-workflows");
        string repoRoot = Path.Combine(_tempRoot, "sample-repo");
        string worktreeRoot = Path.Combine(_tempRoot, "sample-worktree");
        Directory.CreateDirectory(globalDir);
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(worktreeRoot);

        WorkflowLibraryStore store = new(globalDir, repoRoot);

        string simpleYaml(string id, string name, string? promptFile = null) => $"""
            schemaVersion: 1
            id: {id}
            name: {name}
            kind: workflow
            entry: s1
            steps:
              - id: s1
                kind: agent
                {(promptFile is not null ? $"promptFile: {promptFile}" : "prompt: hello")}
                next: d
              - id: d
                kind: deliver
                mode: complete
            """;

        // Save same ID in global and repo
        WorkflowSaveResult globalSave = store.Save("my-flow", simpleYaml("my-flow", "Global Flow"), WorkflowSaveScope.Global);
        Assert.True(globalSave.Succeeded);
        WorkflowSaveResult repoSave = store.Save("my-flow", simpleYaml("my-flow", "Repo Flow"), WorkflowSaveScope.Repo);
        Assert.True(repoSave.Succeeded);

        // Unprefixed resolves repo > global > builtin
        WorkflowSourceDocument unprefixed = store.GetRequired("my-flow");
        Assert.Equal("repo:my-flow", unprefixed.CanonicalRef);
        Assert.Contains("Repo Flow", unprefixed.YamlContent);

        // Explicit global: resolves global
        WorkflowSourceDocument globalDoc = store.GetRequired("global:my-flow");
        Assert.Equal("global:my-flow", globalDoc.CanonicalRef);
        Assert.Contains("Global Flow", globalDoc.YamlContent);

        // Cannot shadow builtin:* when prefixed with builtin:
        WorkflowSaveResult shadowGlobal = store.Save("plan-review-implement", simpleYaml("plan-review-implement", "Custom Override"), WorkflowSaveScope.Global);
        Assert.True(shadowGlobal.Succeeded);
        WorkflowSourceDocument builtinStrict = store.GetRequired("builtin:plan-review-implement");
        Assert.Equal(WorkflowSourceLayer.Builtin, builtinStrict.Layer);
        Assert.DoesNotContain("Custom Override", builtinStrict.YamlContent);

        // Saving or deleting builtin:* is rejected
        WorkflowSaveResult saveBuiltin = store.Save("builtin:plan-review-implement", simpleYaml("plan-review-implement", "Hack"), WorkflowSaveScope.Global);
        Assert.False(saveBuiltin.Succeeded);
        Assert.Contains(saveBuiltin.Diagnostics, d => d.Code == "BUILTIN_READ_ONLY");
        Assert.False(store.Delete("builtin:plan-review-implement", WorkflowSourceLayer.Builtin, out _));

        // Saving verify(mode: command) via default RejectCommandVerify=true is rejected
        string commandYaml = """
            schemaVersion: 1
            id: cmd-flow
            kind: workflow
            entry: v
            steps:
              - id: v
                kind: verify
                mode: command
                command: dotnet --version
                onPass: d
                onFail: $fail
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowSaveResult cmdSave = store.Save("cmd-flow", commandYaml, WorkflowSaveScope.Global, new WorkflowSaveOptions { RejectCommandVerify = true });
        Assert.False(cmdSave.Succeeded);
        Assert.Contains(cmdSave.Diagnostics, d => d.Code == "COMMAND_VERIFY_SAVE_FORBIDDEN");

        // TaskWorktree scope writes into worktree/.agentboard/workflows
        WorkflowSaveResult wtSave = store.Save("wt-flow", simpleYaml("wt-flow", "WT Flow"), WorkflowSaveScope.TaskWorktree, new WorkflowSaveOptions { WorktreeRoot = worktreeRoot });
        Assert.True(wtSave.Succeeded);
        Assert.True(File.Exists(Path.Combine(worktreeRoot, ".agentboard", "workflows", "wt-flow.yaml")));

        // promptFile inside global root works; ../ escape is rejected!
        Directory.CreateDirectory(Path.Combine(globalDir, "prompts"));
        File.WriteAllText(Path.Combine(globalDir, "prompts", "step1.md"), "Prompt loaded from sandboxed file.");
        File.WriteAllText(Path.Combine(_tempRoot, "outside-secret.md"), "SECRET");

        WorkflowSaveResult validPromptFile = store.Save("with-prompt", simpleYaml("with-prompt", "With Prompt", "prompts/step1.md"), WorkflowSaveScope.Global);
        Assert.True(validPromptFile.Succeeded);
        Assert.Contains("Prompt loaded from sandboxed file.", validPromptFile.CompiledGraph!.GetStepRequired("s1").Prompt);

        WorkflowSaveResult escapePromptFile = store.Save("bad-prompt", simpleYaml("bad-prompt", "Bad Prompt", "../outside-secret.md"), WorkflowSaveScope.Global);
        Assert.False(escapePromptFile.Succeeded);
        Assert.Contains(escapePromptFile.Diagnostics, d => d.Code == "PROMPT_FILE_SANDBOX_VIOLATION");

        // ID whitelist rejects uppercase / path traversal
        WorkflowSaveResult badId = store.Save("../Evil", simpleYaml("ok", "Bad"), WorkflowSaveScope.Global);
        Assert.False(badId.Succeeded);
        Assert.Contains(badId.Diagnostics, d => d.Code == "INVALID_WORKFLOW_ID");
    }

    [Fact]
    public void RuntimeEngine_ExecutesFullPlanReviewImplementLifecycleWithDualCountersAndDomainReset()
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "rt-global"));
        WorkflowCompileResult compiled = store.LoadAndCompile("builtin:plan-review-implement");
        Assert.True(compiled.Succeeded);
        CompiledWorkflowGraph graph = compiled.Graph!;

        string storageDir = Path.Combine(_tempRoot, "run-storage");
        Directory.CreateDirectory(storageDir);

        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult start = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 42,
            RepoId = "repo-1",
            StorageDirPath = storageDir,
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["planPath"] = "plan.md" }
        });
        Assert.True(start.Succeeded);
        WorkflowRunRecord run = start.Run!;
        WorkflowStepExecutionRecord exec = start.InitialExecution!;
        Assert.StartsWith("wft_", run.RunId, StringComparison.Ordinal);
        Assert.Equal("explore", run.CurrentStepId);

        // Stale token rejected
        WorkflowAdvanceResult staleRes = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = "wrong-token" });
        Assert.False(staleRes.Succeeded);
        Assert.Equal("STALE_STEP_TOKEN", staleRes.Error?.Code);

        // 1. explore -> draft_plan
        WorkflowAdvanceResult r1 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Summary = "Research complete" });
        Assert.True(r1.Succeeded);
        exec = r1.NextExecution!;
        Assert.Equal("draft_plan", run.CurrentStepId);

        // 2. draft_plan -> plan_review/review (attempt 1)
        WorkflowAdvanceResult r2 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, ArtifactPath = "plan.md", Summary = "Drafted plan" });
        Assert.True(r2.Succeeded);
        exec = r2.NextExecution!;
        Assert.Equal("plan_review/review", run.CurrentStepId);
        Assert.Equal(1, run.StepGlobalAttempts["plan_review/review"]);

        // 3. plan_review/review (attempt 1) -> plan_review/verdict_gate
        WorkflowAdvanceResult r3 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, ArtifactPath = "reviews/plan_review-r1.md" });
        Assert.True(r3.Succeeded);
        exec = r3.NextExecution!;
        Assert.Equal("plan_review/verdict_gate", run.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingVerify, run.Status);

        // 4. verdict_gate FAILS -> increments LoopDomainIterations to 1 -> plan_review/fix
        WorkflowAdvanceResult r4 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = false, Verdict = "needs_changes", Summary = "Missing edge case" });
        Assert.True(r4.Succeeded);
        exec = r4.NextExecution!;
        Assert.Equal("plan_review/fix", run.CurrentStepId);
        Assert.Equal(1, run.LoopDomainIterations[WorkflowRuntimeEngine.BuildLoopKey("plan_review", "plan_review/verdict_gate")]);

        // 5. fix -> review (attempt 2) -> verdict_gate PASSES (must NOT increment loop counter!)
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Summary = "Fixed plan" }).NextExecution!;
        Assert.Equal("plan_review/review", run.CurrentStepId);
        Assert.Equal(2, run.StepGlobalAttempts["plan_review/review"]);

        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, ArtifactPath = "reviews/plan_review-r2.md" }).NextExecution!;
        Assert.Equal("plan_review/verdict_gate", run.CurrentStepId);

        WorkflowAdvanceResult rPass = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, Verdict = "pass" });
        Assert.True(rPass.Succeeded);
        exec = rPass.NextExecution!;
        Assert.Equal("approve_plan", run.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, run.Status);
        Assert.False(string.IsNullOrWhiteSpace(run.ApprovalNonce));
        // Loop count NOT incremented on onPass!
        Assert.Equal(1, run.LoopDomainIterations[WorkflowRuntimeEngine.BuildLoopKey("plan_review", "plan_review/verdict_gate")]);

        // 6. Wrong ApprovalNonce rejected
        WorkflowAdvanceResult badNonce = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Approved = true, ApprovalNonce = "forged" });
        Assert.False(badNonce.Succeeded);
        Assert.Equal("INVALID_APPROVAL_NONCE", badNonce.Error?.Code);

        // 7. Reject approval -> revise_plan -> re-enter plan_review from OUTSIDE!
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Approved = false, ApprovalNonce = run.ApprovalNonce, Summary = "Need clearer scope" }).NextExecution!;
        Assert.Equal("revise_plan", run.CurrentStepId);
        Assert.Equal(1, run.LoopDomainIterations[WorkflowRuntimeEngine.BuildLoopKey(null, "approve_plan")]);

        WorkflowAdvanceResult reenter = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Summary = "Revised scope" });
        Assert.True(reenter.Succeeded);
        exec = reenter.NextExecution!;
        Assert.Equal("plan_review/review", run.CurrentStepId);
        // Domain loop counter for plan_review MUST be reset on external re-entry, while StepGlobalAttempts keeps incrementing to 3!
        Assert.Contains("plan_review", reenter.ResetDomains!);
        Assert.False(run.LoopDomainIterations.ContainsKey(WorkflowRuntimeEngine.BuildLoopKey("plan_review", "plan_review/verdict_gate")));
        Assert.Equal(3, run.StepGlobalAttempts["plan_review/review"]);
        // Root approve_plan loop counter is preserved!
        Assert.Equal(1, run.LoopDomainIterations[WorkflowRuntimeEngine.BuildLoopKey(null, "approve_plan")]);

        // 8. Pass review -> approve plan -> implement
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken! }).NextExecution!;
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true }).NextExecution!;
        Assert.Equal("approve_plan", run.CurrentStepId);

        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Approved = true, ApprovalNonce = run.ApprovalNonce }).NextExecution!;
        Assert.Equal("implement", run.CurrentStepId);

        // Verify PromptComposer auto-upgrades first transition from WorktreePath==null into isolated (non-InPlace) to Fresh!
        CompiledWorkflowStep implStep = graph.GetStepRequired("implement");
        ComposedWorkflowStepPrompt composedFirstIsolated = WorkflowPromptComposer.Compose(run, graph, implStep, new WorkflowPromptComposeOptions
        {
            TaskWorktreePath = null,
            IsInPlaceWorkspace = false
        });
        Assert.True(composedFirstIsolated.AutoUpgradedToFreshForFirstIsolated);
        Assert.Equal(WorkflowSessionMode.Fresh, composedFirstIsolated.EffectiveSessionMode);

        // InPlace does NOT auto-upgrade to Fresh
        ComposedWorkflowStepPrompt composedInPlace = WorkflowPromptComposer.Compose(run, graph, implStep, new WorkflowPromptComposeOptions
        {
            TaskWorktreePath = null,
            IsInPlaceWorkspace = true
        });
        Assert.False(composedInPlace.AutoUpgradedToFreshForFirstIsolated);
        Assert.Equal(WorkflowSessionMode.Reuse, composedInPlace.EffectiveSessionMode);

        // 9. implement -> verify_and_review -> deliver -> merge fail -> fix_merge_conflict -> re-enter verify_and_review -> deliver success
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken! }).NextExecution!;
        Assert.Equal("verify_and_review/run_tests", run.CurrentStepId);
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, CandidateFingerprint = "fp_v1" }).NextExecution!;
        Assert.Equal("verify_and_review/review", run.CurrentStepId);
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, CandidateFingerprint = "fp_v1" }).NextExecution!;
        Assert.Equal("verify_and_review/verdict_gate", run.CurrentStepId);
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, CandidateFingerprint = "fp_v1" }).NextExecution!;
        Assert.Equal("deliver", run.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingMerge, run.Status);

        // Merge fails once -> fix_merge_conflict -> re-enters verify_and_review
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = false, Error = "merge conflict" }).NextExecution!;
        Assert.Equal("fix_merge_conflict", run.CurrentStepId);
        Assert.Equal(1, run.LoopDomainIterations[WorkflowRuntimeEngine.BuildLoopKey(null, "deliver")]);

        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken! }).NextExecution!;
        Assert.Equal("verify_and_review/run_tests", run.CurrentStepId);
        Assert.Equal(2, run.StepGlobalAttempts["verify_and_review/run_tests"]);
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, CandidateFingerprint = "fp_v2" }).NextExecution!;
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, CandidateFingerprint = "fp_v2" }).NextExecution!;
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, CandidateFingerprint = "fp_v2" }).NextExecution!;
        Assert.Equal("deliver", run.CurrentStepId);

        WorkflowAdvanceResult finalRes = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true, Summary = "Merged commit abc123" });
        Assert.True(finalRes.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, run.Status);
        Assert.Equal(WorkflowDirectiveKind.Completed, finalRes.Directive.Kind);
    }

    [Fact]
    public void RuntimeEngine_EnforcesMaxIterationsMaxTotalStepsAndResumeWithoutConsumingLoop()
    {
        string yaml = """
            schemaVersion: 1
            id: bounded-loop
            kind: workflow
            entry: chk
            maxTotalSteps: 10
            steps:
              - id: chk
                kind: verify
                mode: check
                check:
                  expression: "true"
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: d
                onFail: fix
              - id: fix
                kind: agent
                prompt: fix
                next: chk
              - id: d
                kind: deliver
                mode: complete
            """;
        WorkflowCompiler compiler = new();
        CompiledWorkflowGraph graph = compiler.CompileFromYaml(yaml).Graph!;
        WorkflowRuntimeEngine engine = new();

        WorkflowStartResult start = engine.StartRun(graph, new WorkflowStartOptions { CarrierKind = WorkflowCarrierKind.SessionLocal });
        Assert.True(start.Succeeded);
        WorkflowRunRecord run = start.Run!;
        WorkflowStepExecutionRecord exec = start.InitialExecution!;
        Assert.StartsWith("wfl_", run.RunId, StringComparison.Ordinal);

        // MarkFailedWithoutConsumingLoop + ResumeFailedStep
        engine.MarkFailedWithoutConsumingLoop(run, exec, "User cancelled verify");
        Assert.Equal(WorkflowRunStatus.Failed, run.Status);
        Assert.Empty(run.LoopDomainIterations);

        WorkflowStartResult resumed = engine.ResumeFailedStep(run, graph, nextSequence: 2);
        Assert.True(resumed.Succeeded);
        exec = resumed.InitialExecution!;
        Assert.Equal(2, run.StepGlobalAttempts["chk"]);
        Assert.Empty(run.LoopDomainIterations);

        // Fail 1 -> loop=1 (<2) -> fix -> chk
        WorkflowAdvanceResult f1 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = false });
        Assert.True(f1.Succeeded);
        Assert.False(f1.LoopLimitTriggered);
        exec = f1.NextExecution!;
        Assert.Equal("fix", run.CurrentStepId);

        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken! }).NextExecution!;
        Assert.Equal("chk", run.CurrentStepId);

        // Fail 2 -> loop=2 (>=2) -> triggers onMaxIterations ($escalate)!
        WorkflowAdvanceResult f2 = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = false });
        Assert.True(f2.Succeeded);
        Assert.True(f2.LoopLimitTriggered);
        Assert.Equal(WorkflowRunStatus.Escalated, run.Status);
        Assert.Equal(WorkflowDirectiveKind.Escalated, f2.Directive.Kind);

        // Escalated 无损恢复：清零 chk 循环计数并直接切入 onFail 修订节点 fix，完成后可继续回流 chk 并正常收官
        WorkflowStartResult resumedEsc = engine.ResumeFailedStep(run, graph, nextSequence: 6);
        Assert.True(resumedEsc.Succeeded);
        Assert.Equal(WorkflowRunStatus.Running, run.Status);
        Assert.Equal("fix", run.CurrentStepId);
        Assert.All(run.LoopDomainIterations.Values, v => Assert.Equal(0, v));
        Assert.Null(run.CompletedAtUtc);
        Assert.Null(run.OutcomeSummary);
        WorkflowAdvanceResult afterFix = engine.Advance(run, resumedEsc.InitialExecution!, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken! });
        Assert.True(afterFix.Succeeded);
        Assert.Equal("chk", run.CurrentStepId);
        WorkflowAdvanceResult afterPass = engine.Advance(run, afterFix.NextExecution!, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, Succeeded = true });
        Assert.True(afterPass.Succeeded);
        Assert.Equal("d", run.CurrentStepId);

        // Test maxTotalSteps global hard circuit breaker
        string tinyBudgetYaml = """
            schemaVersion: 1
            id: tiny-budget
            kind: workflow
            entry: chk
            maxTotalSteps: 2
            steps:
              - id: chk
                kind: verify
                mode: check
                check:
                  expression: "true"
                maxIterations: 10
                onMaxIterations: $escalate
                onPass: d
                onFail: fix
              - id: fix
                kind: agent
                prompt: fix
                next: chk
              - id: d
                kind: deliver
                mode: complete
            """;
        CompiledWorkflowGraph tinyGraph = compiler.CompileFromYaml(tinyBudgetYaml).Graph!;
        WorkflowStartResult tinyStart = engine.StartRun(tinyGraph, new WorkflowStartOptions { CarrierKind = WorkflowCarrierKind.SessionLocal });
        WorkflowRunRecord tinyRun = tinyStart.Run!;
        WorkflowStepExecutionRecord tinyExec = tinyStart.InitialExecution!;
        tinyExec = engine.Advance(tinyRun, tinyExec, tinyGraph, new WorkflowAdvanceRequest { StepToken = tinyRun.CurrentStepToken!, Succeeded = false }).NextExecution!;
        // TotalStepsExecuted is now 2 == maxTotalSteps; advancing again triggers hard circuit breaker!
        WorkflowAdvanceResult tripped = engine.Advance(tinyRun, tinyExec, tinyGraph, new WorkflowAdvanceRequest { StepToken = tinyRun.CurrentStepToken! });
        Assert.True(tripped.Succeeded);
        Assert.True(tripped.MaxTotalStepsTriggered);
        Assert.Equal(WorkflowRunStatus.Escalated, tinyRun.Status);
    }

    [Fact]
    public void GuardEvaluator_ValidatesSessionLocalCarrierCheckArtifactsAndCommandCandidateIntegrity()
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "guard-global"));
        CompiledWorkflowGraph fullGraph = store.LoadAndCompile("builtin:plan-review-implement").Graph!;

        // session_local rejects test_queue and isolated workspace from plan-review-implement
        IReadOnlyList<WorkflowDiagnostic> carrierErrors = WorkflowGuardEvaluator.ValidateCarrierCompatibility(fullGraph, WorkflowCarrierKind.SessionLocal);
        Assert.Contains(carrierErrors, e => e.Code == "SESSION_LOCAL_TEST_QUEUE_UNSUPPORTED");
        Assert.Contains(carrierErrors, e => e.Code == "SESSION_LOCAL_ISOLATED_WORKSPACE_UNSUPPORTED");

        // Command candidate double-capture integrity
        Assert.False(WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(false, true, "fp1", true, "fp1").Valid);
        Assert.False(WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(true, false, "fp1", true, "fp1").Valid);
        Assert.False(WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(true, true, "fp1", false, "fp1").Valid);
        Assert.False(WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(true, true, "fp1", true, "fp2").Valid);
        Assert.True(WorkflowGuardEvaluator.VerifyCommandCandidateIntegrity(true, true, "fp1", true, "fp1").Valid);

        // Check step evaluation with markdown verdict + candidate match
        string storageDir = Path.Combine(_tempRoot, "check-storage");
        Directory.CreateDirectory(Path.Combine(storageDir, "reviews"));
        File.WriteAllText(
            Path.Combine(storageDir, "reviews", "verify_and_review-r1.md"),
            "# Code Review Round 1\n\nLooks solid.\n\n**Verdict**: PASS\n");

        CompiledWorkflowStep verdictGate = fullGraph.GetStepRequired("verify_and_review/verdict_gate");
        WorkflowTemplateContext tplCtx = new()
        {
            SubflowInstanceId = "verify_and_review",
            Steps = new Dictionary<string, WorkflowStepOutput>(StringComparer.Ordinal)
            {
                ["verify_and_review/review"] = new WorkflowStepOutput { StepId = "verify_and_review/review", GlobalAttempt = 1 }
            }
        };

        WorkflowCheckResult passCheck = WorkflowGuardEvaluator.EvaluateCheckStep(verdictGate, new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            StorageDirPath = storageDir,
            HasActiveWorkspace = true,
            CandidateIsClean = true,
            CurrentSessionId = "sess-reviewer",
            ImplementationSessionId = "sess-impl",
            CurrentCandidateFingerprint = "abc123",
            VerifiedCandidateFingerprint = "abc123",
            ReviewedCandidateFingerprint = "abc123",
            ReviewerCandidateFingerprint = "abc123"
        });
        Assert.True(passCheck.Passed, passCheck.Summary);
        Assert.Equal("pass", passCheck.Verdict);

        // Same session fails reviewer_independent check
        WorkflowCheckResult sameSessionCheck = WorkflowGuardEvaluator.EvaluateCheckStep(verdictGate, new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            StorageDirPath = storageDir,
            HasActiveWorkspace = true,
            CandidateIsClean = true,
            CurrentSessionId = "sess-impl",
            ImplementationSessionId = "sess-impl",
            CurrentCandidateFingerprint = "abc123",
            VerifiedCandidateFingerprint = "abc123",
            ReviewedCandidateFingerprint = "abc123",
            ReviewerCandidateFingerprint = "abc123"
        });
        Assert.False(sameSessionCheck.Passed);
        Assert.Equal("REVIEWER_NOT_INDEPENDENT", sameSessionCheck.FailureCode);

        // Candidate mismatch fails check
        WorkflowCheckResult mismatchCheck = WorkflowGuardEvaluator.EvaluateCheckStep(verdictGate, new WorkflowCheckEvaluationContext
        {
            TemplateContext = tplCtx,
            StorageDirPath = storageDir,
            HasActiveWorkspace = true,
            CandidateIsClean = true,
            CurrentSessionId = "sess-reviewer",
            ImplementationSessionId = "sess-impl",
            CurrentCandidateFingerprint = "abc999",
            VerifiedCandidateFingerprint = "abc123",
            ReviewedCandidateFingerprint = "abc123",
            ReviewerCandidateFingerprint = "abc123"
        });
        Assert.False(mismatchCheck.Passed);
        Assert.Equal("REVIEW_FINGERPRINT_MISMATCH", mismatchCheck.FailureCode);
    }

    [Fact]
    public void SqliteWorkflowRunRepository_SupportsStandaloneAndSharedTransactionScope()
    {
        // 1. Standalone DB (session_local)
        string standaloneDb = Path.Combine(_tempRoot, "workflow-runs.db");
        SqliteWorkflowRunRepository standaloneRepo = new(standaloneDb);
        standaloneRepo.Initialize();

        WorkflowCompiler compiler = new();
        CompiledWorkflowGraph graph = compiler.CompileFromYaml("""
            schemaVersion: 1
            id: solo
            kind: workflow
            entry: a
            steps:
              - id: a
                kind: agent
                prompt: do
                next: d
              - id: d
                kind: deliver
                mode: complete
            """).Graph!;

        WorkflowRuntimeEngine engine = new();
        DateTimeOffset t0 = new(2026, 12, 1, 0, 0, 0, TimeSpan.Zero);
        WorkflowStartResult s1 = engine.StartRun(graph, new WorkflowStartOptions { CarrierKind = WorkflowCarrierKind.SessionLocal, NowUtc = t0 });
        standaloneRepo.ExecuteInTransaction(() =>
        {
            standaloneRepo.InsertRun(s1.Run!);
            standaloneRepo.InsertStepExecution(s1.InitialExecution!);
            return 0;
        });

        WorkflowRunRecord? loaded = standaloneRepo.GetRun(s1.Run!.RunId);
        Assert.NotNull(loaded);
        Assert.Equal(s1.Run.WorkflowSourceSha256, loaded!.WorkflowSourceSha256);
        Assert.Equal(1, loaded.StepGlobalAttempts["a"]);
        Assert.Single(standaloneRepo.GetStepExecutions(s1.Run.RunId));

        // Complete and prune by TTL
        engine.Cancel(loaded, standaloneRepo.GetStepExecution(s1.InitialExecution!.ExecutionId), "done", t0);
        standaloneRepo.UpdateRun(loaded);
        IReadOnlyList<string> pruned = standaloneRepo.PruneTerminalRuns(WorkflowCarrierKind.SessionLocal, maxKeepCount: 200, maxAge: TimeSpan.FromDays(30), nowUtc: t0.AddDays(31));
        Assert.Contains(loaded.RunId, pruned);
        Assert.Null(standaloneRepo.GetRun(loaded.RunId));

        // 2. Shared ISqliteTransactionScope with SqliteTaskRepository (task_bound, single atomic transaction!)
        string boardDb = Path.Combine(_tempRoot, "agent-board.db");
        SqliteTaskRepository taskRepo = new(boardDb);
        taskRepo.Initialize();
        SqliteWorkflowRunRepository sharedRepo = new(taskRepo);
        sharedRepo.Initialize();

        long taskId = 0;
        taskRepo.ExecuteInTransaction(() =>
        {
            taskId = taskRepo.InsertTask(new TaskItem
            {
                Title = "Workflow Task",
                Description = "Atomic test",
                CreatedAtUtc = t0,
                UpdatedAtUtc = t0
            });
            WorkflowStartResult taskRun = engine.StartRun(graph, new WorkflowStartOptions
            {
                CarrierKind = WorkflowCarrierKind.TaskBound,
                TaskId = taskId,
                NowUtc = t0
            });
            sharedRepo.InsertRun(taskRun.Run!);
            sharedRepo.InsertStepExecution(taskRun.InitialExecution!);
        });

        WorkflowRunRecord? activeRun = sharedRepo.GetActiveRunByTaskId(taskId);
        Assert.NotNull(activeRun);
        Assert.Equal(taskId, activeRun!.TaskId);
        Assert.StartsWith("wft_", activeRun.RunId, StringComparison.Ordinal);

        // Verify rollback atomicity
        Assert.Throws<InvalidOperationException>(() =>
        {
            taskRepo.ExecuteInTransaction(() =>
            {
                WorkflowStartResult rolledBackRun = engine.StartRun(graph, new WorkflowStartOptions
                {
                    CarrierKind = WorkflowCarrierKind.TaskBound,
                    TaskId = taskId,
                    NowUtc = t0.AddMinutes(1)
                });
                sharedRepo.InsertRun(rolledBackRun.Run!);
                throw new InvalidOperationException("Simulated failure");
            });
        });
        Assert.Single(sharedRepo.ListRuns(WorkflowCarrierKind.TaskBound));
    }

    [Fact]
    public void PromptComposer_SinglePassAcrossSubflowWithBindingsAndSessionLocalFreshDowngrade()
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "compose-global"));
        string dualSubflowYaml = """
            schemaVersion: 1
            id: dual-review
            kind: workflow
            entry: review_a
            inputs:
              docPath:
                type: string
                required: true
            steps:
              - id: review_a
                kind: subflow
                uses: builtin:independent-review-loop
                with:
                  artifact: "{{inputs.docPath}}"
                exits:
                  consensus: review_b
                  escalated: $escalate
              - id: review_b
                kind: subflow
                uses: builtin:independent-review-loop
                with:
                  artifact: "{{inputs.docPath}}"
                exits:
                  consensus: finish
                  escalated: $escalate
              - id: finish
                kind: deliver
                mode: complete
            """;

        WorkflowCompileResult compiled = store.ValidateYaml(dualSubflowYaml, "dual-review", WorkflowSourceLayer.Global);
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}: {d.Message}")));
        CompiledWorkflowGraph graph = compiled.Graph!;

        // Verify sequential reuse of same subflow creates distinct domains & step IDs
        Assert.NotNull(graph.FindStep("review_a/review"));
        Assert.NotNull(graph.FindStep("review_b/review"));

        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult start = engine.StartRun(graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            StorageDirPath = "/sensitive/storage/path",
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["docPath"] = "plan-{{run.storageDir}}.md"
            }
        });
        Assert.True(start.Succeeded);

        CompiledWorkflowStep stepA = graph.GetStepRequired("review_a/review");
        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(start.Run!, graph, stepA, new WorkflowPromptComposeOptions
        {
            AuditSubagentGuidance = "INDEPENDENT_SUBAGENT_RULE"
        });

        // Single-pass across subflow `with:` binding: {{run.storageDir}} inside root input MUST NOT expand!
        Assert.Contains("plan-{{run.storageDir}}.md", composed.RenderedPrompt);
        Assert.DoesNotContain("/sensitive/storage/path", composed.RenderedPrompt);

        // session_local downgrades session=fresh according to sessionLocalFallback=subagent
        Assert.Equal(WorkflowSessionMode.Reuse, composed.EffectiveSessionMode);
        Assert.Equal(WorkflowSessionLocalFallback.Subagent, composed.AppliedSessionLocalFallback);
        Assert.Contains("INDEPENDENT_SUBAGENT_RULE", composed.FullPrompt);
        Assert.Contains(composed.RenderedOutputs, o => o.Path == "reviews/review_a-r1.md");
    }

    [Fact]
    public void RuntimeEngine_DecisionStepCountsLoopOnlyWhenCountsTowardLoopIsTrue()
    {
        string yaml = """
            schemaVersion: 1
            id: decision-flow
            kind: workflow
            entry: review
            steps:
              - id: review
                kind: agent
                evidenceKind: review
                prompt: review artifact
                next: decide
              - id: decide
                kind: decision
                maxIterations: 2
                onMaxIterations: $escalate
                branches:
                  - name: approve
                    target: deliver_done
                    role: pass
                    description: 达成共识
                  - name: revise
                    target: fix
                    role: fail
                    countsTowardLoop: true
                    description: 需要修订
                  - name: abort
                    target: $fail
                    role: escalate
                    description: 发现致命风险
              - id: fix
                kind: agent
                prompt: fix findings
                next: review
              - id: deliver_done
                kind: deliver
                mode: complete
            """;

        WorkflowCompiler compiler = new();
        CompiledWorkflowGraph graph = compiler.CompileFromYaml(yaml).Graph!;
        WorkflowRuntimeEngine engine = new();

        WorkflowStartResult start = engine.StartRun(graph, new WorkflowStartOptions { CarrierKind = WorkflowCarrierKind.SessionLocal });
        Assert.True(start.Succeeded);
        WorkflowRunRecord run = start.Run!;
        WorkflowStepExecutionRecord exec = start.InitialExecution!;

        // review -> decide
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken! }).NextExecution!;
        Assert.Equal("decide", run.CurrentStepId);

        // Prompt composer exposes structured decision branches
        ComposedWorkflowStepPrompt decisionPrompt = WorkflowPromptComposer.Compose(run, graph, graph.GetStepRequired("decide"));
        Assert.Contains("approve", decisionPrompt.FullPrompt);
        Assert.Contains("revise", decisionPrompt.FullPrompt);
        Assert.Contains("countsTowardLoop=true", decisionPrompt.FullPrompt);

        // Unknown branch rejected
        WorkflowAdvanceResult unknown = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, BranchName = "nonexistent" });
        Assert.False(unknown.Succeeded);
        Assert.Equal("DECISION_UNKNOWN_BRANCH", unknown.Error?.Code);

        // First fail -> loop=1 -> fix -> review -> decide
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, BranchName = "revise" }).NextExecution!;
        Assert.Equal("fix", run.CurrentStepId);
        Assert.Equal(1, run.LoopDomainIterations[WorkflowRuntimeEngine.BuildLoopKey(null, "decide")]);

        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken! }).NextExecution!;
        exec = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken! }).NextExecution!;
        Assert.Equal("decide", run.CurrentStepId);

        // Pass branch does NOT increment loop counter -> deliver_done
        WorkflowAdvanceResult approved = engine.Advance(run, exec, graph, new WorkflowAdvanceRequest { StepToken = run.CurrentStepToken!, BranchName = "approve" });
        Assert.True(approved.Succeeded);
        Assert.Equal("deliver_done", run.CurrentStepId);
        Assert.Equal(1, run.LoopDomainIterations[WorkflowRuntimeEngine.BuildLoopKey(null, "decide")]);
    }
}
