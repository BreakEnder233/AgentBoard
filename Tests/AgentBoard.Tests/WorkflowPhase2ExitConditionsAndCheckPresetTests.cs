using System.Collections.Concurrent;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowPhase2ExitConditionsAndCheckPresetTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowPhase2ExitConditionsAndCheckPresetTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-p2-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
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

    [Fact]
    public void CheckEngine_ArtifactExists_EnforcesSandbox_NonEmpty_MinBytes_ContainsAndNotContainsRegex()
    {
        string storageDir = Path.Combine(_tempRoot, "storage");
        string workspaceDir = Path.Combine(_tempRoot, "workspace");
        Directory.CreateDirectory(storageDir);
        Directory.CreateDirectory(workspaceDir);

        File.WriteAllText(Path.Combine(storageDir, "plan.md"), "# Plan\n## 目标\n这是一个完整的实现计划文档，包含清晰步骤与测试方案。");
        File.WriteAllText(Path.Combine(storageDir, "empty.md"), "   \n  ");
        File.WriteAllText(Path.Combine(workspaceDir, "SrcFile.cs"), "public sealed class Feature { /* TODO */ }");

        WorkflowTemplateContext tplCtx = new()
        {
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["doc"] = "plan.md" }
        };
        WorkflowCheckEvaluationContext evalCtx = new()
        {
            TemplateContext = tplCtx,
            StorageDirPath = storageDir,
            WorkspaceDirPath = workspaceDir,
            HasActiveWorkspace = true
        };

        // 1. Storage template path + minBytes + containsRegex + notContainsRegex passes
        WorkflowCheckResult passRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            [
                new CompiledWorkflowCheckItem
                {
                    Kind = WorkflowCheckKind.ArtifactExists,
                    ArtifactPath = "{{inputs.doc}}",
                    NonEmpty = true,
                    MinBytes = 20,
                    ContainsRegex = "## 目标",
                    NotContainsRegex = "TODO"
                }
            ],
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.True(passRes.Passed, passRes.Summary);

        // 2. Empty file fails when nonEmpty=true, passes when nonEmpty=false
        WorkflowCheckResult emptyFail = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ArtifactExists, ArtifactPath = "empty.md", NonEmpty = true }],
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(emptyFail.Passed);
        Assert.Equal("ARTIFACT_EMPTY", emptyFail.FailureCode);

        WorkflowCheckResult emptyAllowed = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ArtifactExists, ArtifactPath = "empty.md", NonEmpty = false }],
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.True(emptyAllowed.Passed);

        // 3. minBytes failure
        WorkflowCheckResult tooSmall = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ArtifactExists, ArtifactPath = "plan.md", MinBytes = 10_000 }],
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(tooSmall.Passed);
        Assert.Equal("ARTIFACT_TOO_SMALL", tooSmall.FailureCode);

        // 4. workspace scope + notContainsRegex failure
        WorkflowCheckResult forbiddenRegex = WorkflowGuardEvaluator.EvaluateCheckItems(
            [
                new CompiledWorkflowCheckItem
                {
                    Kind = WorkflowCheckKind.ArtifactExists,
                    ArtifactPath = "SrcFile.cs",
                    PathScope = "workspace",
                    NotContainsRegex = "TODO"
                }
            ],
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(forbiddenRegex.Passed);
        Assert.Equal("ARTIFACT_FORBIDDEN_REGEX_MATCHED", forbiddenRegex.FailureCode);

        // 5. Path traversal sandbox violation
        WorkflowCheckResult traversal = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ArtifactExists, ArtifactPath = "../../outside.txt" }],
            WorkflowCheckMatchMode.All,
            evalCtx);
        Assert.False(traversal.Passed);
        Assert.Equal("ARTIFACT_SANDBOX_VIOLATION", traversal.FailureCode);
    }

    [Fact]
    public void CheckEngine_RequiredOutputs_ExplicitlyValidatesRequiredTrue_AndLegacyOutputsRemainUnblocked()
    {
        string storageDir = Path.Combine(_tempRoot, "req-storage");
        Directory.CreateDirectory(storageDir);
        File.WriteAllText(Path.Combine(storageDir, "plan.md"), "# Plan content");

        WorkflowTemplateContext tplCtx = new();
        // Missing one required output fails
        WorkflowCheckResult missingRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.RequiredOutputs }],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = tplCtx,
                StorageDirPath = storageDir,
                RequiredOutputPaths = ["plan.md", "missing.md"]
            });
        Assert.False(missingRes.Passed);
        Assert.Equal("REQUIRED_OUTPUTS_MISSING", missingRes.FailureCode);
        Assert.Contains("missing.md", missingRes.Summary);

        // All required outputs present and non-empty passes
        File.WriteAllText(Path.Combine(storageDir, "missing.md"), "now written");
        WorkflowCheckResult okRes = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.RequiredOutputs }],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = tplCtx,
                StorageDirPath = storageDir,
                RequiredOutputPaths = ["plan.md", "missing.md"]
            });
        Assert.True(okRes.Passed, okRes.Summary);

        // Backward compatibility: agent step with outputs[].required=true but NO exitConditions still advances without writing files
        const string legacyYaml = """
            schemaVersion: 1
            id: legacy-required-outputs
            name: Legacy Required Outputs
            entry: draft
            steps:
              - id: draft
                kind: agent
                outputs:
                  - path: plan.md
                    required: true
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        string userHome = Path.Combine(_tempRoot, "legacy-home");
        SessionLocalWorkflowService svc = new(userHome);
        WorkflowLibraryStore store = svc.CreateLibraryStore();
        Assert.True(store.Save("global:legacy-required-outputs", legacyYaml, WorkflowSaveScope.Global).Succeeded);

        SessionLocalWorkflowOperationResult started = svc.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:legacy-required-outputs"
        });
        Assert.True(started.Succeeded);
        SessionLocalWorkflowOperationResult adv = svc.AdvanceFromAgent(started.Run!.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = started.Run.CurrentStepToken!,
            Summary = "Advanced without writing plan.md"
        });
        Assert.True(adv.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, adv.Run!.Status);
    }

    [Fact]
    public void CheckEngine_Verdict_SupportsJsonFrontmatterMarkdown_AndMaxBlockingFindings()
    {
        string storageDir = Path.Combine(_tempRoot, "verdict-storage");
        Directory.CreateDirectory(storageDir);

        File.WriteAllText(Path.Combine(storageDir, "review-pass.json"), """
            {
              "verdict": "approved",
              "findings": [
                { "severity": "low", "message": "minor style nit" }
              ]
            }
            """);
        File.WriteAllText(Path.Combine(storageDir, "review-blocking.json"), """
            {
              "verdict": "approved",
              "findings": [
                { "severity": "blocking", "message": "race condition" },
                { "severity": "low", "message": "nit" }
              ]
            }
            """);
        File.WriteAllText(Path.Combine(storageDir, "review-fm.md"), """
            ---
            verdict: consensus
            blocking_findings: 0
            ---
            # Review
            All good.
            """);
        File.WriteAllText(Path.Combine(storageDir, "review-no-blocking-field.md"), """
            # Review
            verdict: pass
            """);

        WorkflowCheckEvaluationContext ctx = new()
        {
            TemplateContext = new WorkflowTemplateContext(),
            StorageDirPath = storageDir
        };

        // JSON verdict + findings with 0 blocking passes maxBlockingFindings=0
        WorkflowCheckResult jsonPass = WorkflowGuardEvaluator.EvaluateCheckItems(
            [
                new CompiledWorkflowCheckItem
                {
                    Kind = WorkflowCheckKind.Verdict,
                    ArtifactPath = "review-pass.json",
                    VerdictField = "verdict",
                    MaxBlockingFindings = 0
                }
            ],
            WorkflowCheckMatchMode.All,
            ctx);
        Assert.True(jsonPass.Passed, jsonPass.Summary);

        // JSON with 1 blocking finding fails maxBlockingFindings=0 even if verdict says approved
        WorkflowCheckResult jsonBlocked = WorkflowGuardEvaluator.EvaluateCheckItems(
            [
                new CompiledWorkflowCheckItem
                {
                    Kind = WorkflowCheckKind.Verdict,
                    ArtifactPath = "review-blocking.json",
                    VerdictField = "verdict",
                    MaxBlockingFindings = 0
                }
            ],
            WorkflowCheckMatchMode.All,
            ctx);
        Assert.False(jsonBlocked.Passed);
        Assert.Equal("BLOCKING_FINDINGS_EXCEEDED", jsonBlocked.FailureCode);

        // YAML frontmatter verdict + blocking_findings=0 passes
        WorkflowCheckResult fmPass = WorkflowGuardEvaluator.EvaluateCheckItems(
            [
                new CompiledWorkflowCheckItem
                {
                    Kind = WorkflowCheckKind.Verdict,
                    ArtifactPath = "review-fm.md",
                    VerdictField = "verdict",
                    MaxBlockingFindings = 0
                }
            ],
            WorkflowCheckMatchMode.All,
            ctx);
        Assert.True(fmPass.Passed, fmPass.Summary);

        // Missing blocking findings field when maxBlockingFindings is configured fails deterministically
        WorkflowCheckResult missingCount = WorkflowGuardEvaluator.EvaluateCheckItems(
            [
                new CompiledWorkflowCheckItem
                {
                    Kind = WorkflowCheckKind.Verdict,
                    ArtifactPath = "review-no-blocking-field.md",
                    VerdictField = "verdict",
                    MaxBlockingFindings = 0
                }
            ],
            WorkflowCheckMatchMode.All,
            ctx);
        Assert.False(missingCount.Passed);
        Assert.Equal("BLOCKING_FINDINGS_MISSING", missingCount.FailureCode);
    }

    [Fact]
    public void CheckEngine_ReviewerIndependent_TaskBoundAndSessionLocalFallback()
    {
        CompiledWorkflowCheckItem item = new()
        {
            Kind = WorkflowCheckKind.ReviewerIndependent,
            AgainstStepId = "impl",
            RequireCandidateMatch = true
        };

        // TaskBound: same session fails
        WorkflowCheckResult sameSess = WorkflowGuardEvaluator.EvaluateCheckItems(
            [item],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = new WorkflowTemplateContext(),
                CarrierKind = WorkflowCarrierKind.TaskBound,
                CurrentSessionId = "sess-1",
                StepSessionIds = new Dictionary<string, string?> { ["impl"] = "sess-1" },
                CurrentCandidateFingerprint = "fp-abc",
                ReviewerCandidateFingerprint = "fp-abc"
            });
        Assert.False(sameSess.Passed);
        Assert.Equal("REVIEWER_NOT_INDEPENDENT", sameSess.FailureCode);

        // TaskBound: distinct session but mismatched candidate fingerprint fails
        WorkflowCheckResult fpMismatch = WorkflowGuardEvaluator.EvaluateCheckItems(
            [item],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = new WorkflowTemplateContext(),
                CarrierKind = WorkflowCarrierKind.TaskBound,
                CurrentSessionId = "sess-2",
                StepSessionIds = new Dictionary<string, string?> { ["impl"] = "sess-1" },
                CurrentCandidateFingerprint = "fp-new",
                ReviewerCandidateFingerprint = "fp-old"
            });
        Assert.False(fpMismatch.Passed);
        Assert.Equal("REVIEW_FINGERPRINT_MISMATCH", fpMismatch.FailureCode);

        // TaskBound: distinct session + matching fingerprint passes
        WorkflowCheckResult tbPass = WorkflowGuardEvaluator.EvaluateCheckItems(
            [item],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = new WorkflowTemplateContext(),
                CarrierKind = WorkflowCarrierKind.TaskBound,
                CurrentSessionId = "sess-2",
                StepSessionIds = new Dictionary<string, string?> { ["impl"] = "sess-1" },
                CurrentCandidateFingerprint = "fp-abc",
                ReviewerCandidateFingerprint = "fp-abc"
            });
        Assert.True(tbPass.Passed, tbPass.Summary);

        // SessionLocal fallback: missing auditorId fails
        WorkflowCheckResult slMissing = WorkflowGuardEvaluator.EvaluateCheckItems(
            [item],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = new WorkflowTemplateContext(),
                CarrierKind = WorkflowCarrierKind.SessionLocal,
                CurrentSessionId = "main-sess"
            });
        Assert.False(slMissing.Passed);
        Assert.Equal("AUDITOR_ID_REQUIRED", slMissing.FailureCode);

        // SessionLocal fallback: reused auditorId fails
        WorkflowCheckResult slReused = WorkflowGuardEvaluator.EvaluateCheckItems(
            [item],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = new WorkflowTemplateContext(),
                CarrierKind = WorkflowCarrierKind.SessionLocal,
                CurrentSessionId = "main-sess",
                ReviewerAuditorId = "subagent-r1",
                PreviousAuditorIds = new HashSet<string>(["subagent-r1"], StringComparer.OrdinalIgnoreCase)
            });
        Assert.False(slReused.Passed);
        Assert.Equal("AUDITOR_ID_REUSED", slReused.FailureCode);

        // SessionLocal fallback: fresh independent auditorId passes and emits diagnostic note
        WorkflowCheckResult slPass = WorkflowGuardEvaluator.EvaluateCheckItems(
            [item],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext
            {
                TemplateContext = new WorkflowTemplateContext(),
                CarrierKind = WorkflowCarrierKind.SessionLocal,
                CurrentSessionId = "main-sess",
                ReviewerAuditorId = "subagent-r2",
                PreviousAuditorIds = new HashSet<string>(["subagent-r1"], StringComparer.OrdinalIgnoreCase)
            });
        Assert.True(slPass.Passed, slPass.Summary);
        Assert.Contains("session_local", slPass.Summary, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("subagent-r2", slPass.Summary);
    }

    [Fact]
    public void CheckEngine_TestPassed_WorkspaceClean_HasChanges_ScopeCompliant_Expression_AndMatchAllAny()
    {
        BoardProjectConfig cfg = new()
        {
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["fast"] = ["dotnet test --filter Fast"],
                ["full"] = ["dotnet test --filter Fast", "dotnet test --filter Integration"]
            }
        };

        WorkflowTemplateContext tplCtx = new()
        {
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["score"] = "95", ["tag"] = "workflow-p2" }
        };

        WorkflowCheckEvaluationContext fullPassCtx = new()
        {
            TemplateContext = tplCtx,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            HasActiveWorkspace = true,
            CandidateIsClean = true,
            CurrentCandidateFingerprint = "tree-hash-1",
            HasChanges = true,
            ChangedPathsCount = 3,
            ScopeIsCompliant = true,
            VerifiedTestEvidences = [new WorkflowVerifiedTestEvidence("full", "tree-hash-1")],
            DoesVerifyPresetCover = cfg.DoesVerifyPresetCover
        };

        List<CompiledWorkflowCheckItem> allPrimitives =
        [
            new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.TestPassed, VerifyPreset = "fast" },
            new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.WorkspaceClean },
            new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.HasChanges },
            new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ScopeCompliant },
            new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.Expression, Expression = "({{inputs.score}} >= 90) && ({{inputs.tag}} contains 'p2')" }
        ];

        // match=all passes when all 5 pass (full covers fast!)
        WorkflowCheckResult allPass = WorkflowGuardEvaluator.EvaluateCheckItems(allPrimitives, WorkflowCheckMatchMode.All, fullPassCtx);
        Assert.True(allPass.Passed, allPass.Summary);

        // Stale fingerprint fails test_passed under match=all, but passes under match=any because other checks pass
        WorkflowCheckEvaluationContext staleTestCtx = new()
        {
            TemplateContext = tplCtx,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            HasActiveWorkspace = true,
            CandidateIsClean = true,
            CurrentCandidateFingerprint = "tree-hash-2",
            HasChanges = true,
            ChangedPathsCount = 3,
            ScopeIsCompliant = true,
            VerifiedTestEvidences = [new WorkflowVerifiedTestEvidence("full", "tree-hash-1")],
            DoesVerifyPresetCover = cfg.DoesVerifyPresetCover
        };

        WorkflowCheckResult allFailStale = WorkflowGuardEvaluator.EvaluateCheckItems(allPrimitives, WorkflowCheckMatchMode.All, staleTestCtx);
        Assert.False(allFailStale.Passed);
        Assert.Equal("TEST_NOT_PASSED", allFailStale.FailureCode);

        WorkflowCheckResult anyPassStale = WorkflowGuardEvaluator.EvaluateCheckItems(allPrimitives, WorkflowCheckMatchMode.Any, staleTestCtx);
        Assert.True(anyPassStale.Passed, anyPassStale.Summary);

        // Dirty workspace / no changes / scope violation failures
        WorkflowCheckResult dirtyFail = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.WorkspaceClean }],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext { TemplateContext = tplCtx, HasActiveWorkspace = true, CandidateIsClean = false, DirtyFiles = ["a.cs"] });
        Assert.False(dirtyFail.Passed);
        Assert.Equal("WORKSPACE_DIRTY", dirtyFail.FailureCode);

        WorkflowCheckResult noChangesFail = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.HasChanges }],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext { TemplateContext = tplCtx, HasActiveWorkspace = true, HasChanges = false, ChangedPathsCount = 0 });
        Assert.False(noChangesFail.Passed);
        Assert.Equal("NO_CHANGES_DETECTED", noChangesFail.FailureCode);

        WorkflowCheckResult scopeFail = WorkflowGuardEvaluator.EvaluateCheckItems(
            [new CompiledWorkflowCheckItem { Kind = WorkflowCheckKind.ScopeCompliant }],
            WorkflowCheckMatchMode.All,
            new WorkflowCheckEvaluationContext { TemplateContext = tplCtx, HasActiveWorkspace = true, ScopeIsCompliant = false, ScopeFailureSummary = "越界文件：Secrets.txt" });
        Assert.False(scopeFail.Passed);
        Assert.Equal("SCOPE_VIOLATION", scopeFail.FailureCode);
        Assert.Contains("Secrets.txt", scopeFail.Summary);
    }

    [Fact]
    public void Validator_ExitConditions_AndCheckPreset_Rules_AndPostVerificationBarrier()
    {
        WorkflowCompiler compiler = new();

        // 1. maxRejections out of bounds (11) & exitConditions on deliver rejected
        const string badExitYaml = """
            schemaVersion: 1
            id: bad-exit
            name: Bad Exit
            entry: work
            steps:
              - id: work
                kind: agent
                exitConditions:
                  maxRejections: 11
                  checks:
                    - kind: workspace_clean
                next: done
              - id: done
                kind: deliver
                mode: complete
                exitConditions:
                  checks:
                    - kind: workspace_clean
            """;
        WorkflowCompileResult badExitRes = compiler.CompileFromYaml(badExitYaml);
        Assert.False(badExitRes.Succeeded);
        Assert.Contains(badExitRes.Diagnostics, d => d.Code == "INVALID_MAX_REJECTIONS");
        Assert.Contains(badExitRes.Diagnostics, d => d.Code == "EXIT_CONDITIONS_ONLY_FOR_AGENT");

        // 2. agent.exitConditions CANNOT replace code verification barrier in ValidatePostVerificationDeliveryReachability
        const string bypassBarrierYaml = """
            schemaVersion: 1
            id: bypass-barrier
            name: Bypass Barrier
            entry: impl
            steps:
              - id: impl
                kind: agent
                next: test_gate
              - id: test_gate
                kind: verify
                mode: test_queue
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: ship
                onFail: fix
              - id: fix
                kind: agent
                exitConditions:
                  checks:
                    - kind: test_passed
                    - kind: workspace_clean
                next: ship
              - id: ship
                kind: deliver
                mode: merge_queue
            """;
        WorkflowCompileResult bypassRes = compiler.CompileFromYaml(bypassBarrierYaml);
        Assert.False(bypassRes.Succeeded);
        Assert.Contains(bypassRes.Diagnostics, d => d.Code == "DELIVER_WITHOUT_REVERIFICATION");

        // 3. verify(mode: check_preset) IS a valid code verification barrier!
        const string checkPresetBarrierYaml = """
            schemaVersion: 1
            id: check-preset-barrier
            name: Check Preset Barrier
            entry: impl
            inputs:
              preset:
                type: string
                default: lint
            steps:
              - id: impl
                kind: agent
                exitConditions:
                  match: all
                  maxRejections: 2
                  checks:
                    - kind: workspace_clean
                    - kind: has_changes
                next: preset_gate
              - id: preset_gate
                kind: verify
                mode: check_preset
                checkPreset: "{{inputs.preset}}"
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: ship
                onFail: impl
              - id: ship
                kind: deliver
                mode: merge_queue
            """;
        WorkflowCompileResult okPresetRes = compiler.CompileFromYaml(checkPresetBarrierYaml);
        Assert.True(okPresetRes.Succeeded, string.Join("; ", okPresetRes.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.True(okPresetRes.Graph!.HasCheckPresetVerify);
        Assert.False(okPresetRes.Graph.HasCommandVerify);

        // PromptComposer displays exitConditions clearly to AI
        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(okPresetRes.Graph, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 1
        });
        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(
            started.Run!,
            okPresetRes.Graph,
            okPresetRes.Graph.GetStepRequired("impl"));
        Assert.Contains("### 退出门禁（match=", composed.FullPrompt);
        Assert.Contains("WorkspaceClean", composed.FullPrompt);
        Assert.Contains("HasChanges", composed.FullPrompt);
        Assert.Contains("2", composed.FullPrompt);

        // 4. checkPreset forbids {{steps.*}} directly
        const string stepInjectPresetYaml = """
            schemaVersion: 1
            id: inject-preset
            name: Inject Preset
            entry: impl
            steps:
              - id: impl
                kind: agent
                next: gate
              - id: gate
                kind: verify
                mode: check_preset
                checkPreset: "{{steps.impl.summary}}"
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult directInjectRes = compiler.CompileFromYaml(stepInjectPresetYaml);
        Assert.False(directInjectRes.Succeeded);
        Assert.Contains(directInjectRes.Diagnostics, d => d.Code == "CHECK_PRESET_STEP_TEMPLATE_FORBIDDEN");

        // 5. checkPreset forbids transitive {{steps.*}} via subflow with:
        const string subflowYaml = """
            schemaVersion: 1
            id: sub-preset
            name: Sub Preset
            kind: subflow
            entry: gate
            inputs:
              p:
                type: string
                required: true
            exits: [ok]
            steps:
              - id: gate
                kind: verify
                mode: check_preset
                checkPreset: "{{inputs.p}}"
                onPass: ok
                onFail: $fail
            """;
        const string parentInjectYaml = """
            schemaVersion: 1
            id: parent-inject
            name: Parent Inject
            entry: impl
            steps:
              - id: impl
                kind: agent
                next: call_sub
              - id: call_sub
                kind: subflow
                uses: global:sub-preset
                with:
                  p: "{{steps.impl.summary}}"
                exits:
                  ok: done
              - id: done
                kind: deliver
                mode: complete
            """;
        string libRoot = Path.Combine(_tempRoot, "sub-lib");
        WorkflowLibraryStore lib = new(libRoot);
        Assert.True(lib.Save("global:sub-preset", subflowYaml, WorkflowSaveScope.Global).Succeeded);
        WorkflowCompileResult transitiveRes = lib.ValidateYaml(parentInjectYaml, "parent-inject", WorkflowSourceLayer.Global);
        Assert.False(transitiveRes.Succeeded);
        Assert.Contains(transitiveRes.Diagnostics, d => d.Code == "CHECK_PRESET_STEP_TEMPLATE_FORBIDDEN");
    }

    [Fact]
    public async Task TaskBound_ExitConditions_InPlaceRejectsPreservingToken_PassesAfterFix_AndEscalatesOnLimit()
    {
        using Phase2Harness h = new(_tempRoot);
        const string workflowYaml = """
            schemaVersion: 1
            id: exit-guard-demo
            name: Exit Guard Demo
            entry: write_plan
            steps:
              - id: write_plan
                kind: agent
                workspace: read_only
                outputs:
                  - path: plan.md
                    required: true
                exitConditions:
                  match: all
                  maxRejections: 3
                  checks:
                    - kind: required_outputs
                    - kind: artifact_exists
                      artifactPath: plan.md
                      minBytes: 25
                      notContainsRegex: "TODO"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("exit-guard-demo", workflowYaml);

        // Scenario A: Reject 1 & 2 preserving StepToken, then fix and pass on attempt 3
        TaskItem taskA = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "退出门禁原地修复测试",
            WorkflowId = "repo:exit-guard-demo",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimedA = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedA, CancellationToken.None);

        string runIdA = h.BoardService.GetTaskDetail(taskA.Id)!.Task.WorkflowRunId!;
        string tokenA = h.WorkflowRepo.GetRun(runIdA)!.CurrentStepToken!;
        string storageDirA = h.StorageService.GetTaskStorageDir(taskA.Id, createIfMissing: true);

        // Rejection #1: plan.md missing
        WorkflowTaskOperationResult rej1 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runIdA, new WorkflowAdvanceRequest
        {
            StepToken = tokenA,
            Summary = "try 1"
        }, CancellationToken.None);
        Assert.False(rej1.Succeeded);
        Assert.Contains(rej1.Diagnostics, d => d.Code == "EXIT_CONDITION_FAILED");
        Assert.Equal(WorkflowRunStatus.Running, rej1.Run!.Status);
        Assert.Equal(tokenA, rej1.Run.CurrentStepToken);
        Assert.Equal(1, rej1.Executions.Single().AdvanceRejectionCount);
        Assert.Equal(Enum_TaskStatus.Running, h.BoardService.GetTaskDetail(taskA.Id)!.Task.Status);

        // Rejection #2: plan.md exists but contains TODO
        File.WriteAllText(Path.Combine(storageDirA, "plan.md"), "# Plan\nTODO: fill this in later when ready.");
        WorkflowTaskOperationResult rej2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runIdA, new WorkflowAdvanceRequest
        {
            StepToken = tokenA,
            Summary = "try 2"
        }, CancellationToken.None);
        Assert.False(rej2.Succeeded);
        Assert.Contains(rej2.Diagnostics, d => d.Code == "EXIT_CONDITION_FAILED");
        Assert.Equal(WorkflowRunStatus.Running, rej2.Run!.Status);
        Assert.Equal(tokenA, rej2.Run.CurrentStepToken);
        Assert.Equal(2, rej2.Executions.Single().AdvanceRejectionCount);

        // Fix file & advance with SAME StepToken -> succeeds!
        File.WriteAllText(Path.Combine(storageDirA, "plan.md"), "# Final Plan\n完整的架构设计与验收标准，已移除所有占位内容。");
        WorkflowTaskOperationResult passA = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runIdA, new WorkflowAdvanceRequest
        {
            StepToken = tokenA,
            Summary = "plan ready"
        }, CancellationToken.None);
        Assert.True(passA.Succeeded, string.Join("; ", passA.Diagnostics.Select(d => d.Message)));
        Assert.Equal(WorkflowRunStatus.Completed, passA.Run!.Status);
        Assert.Equal(Enum_TaskStatus.Done, h.BoardService.GetTaskDetail(taskA.Id)!.Task.Status);

        // Scenario B: Reaching maxRejections=3 triggers auto-escalation on the 3rd rejection
        TaskItem taskB = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "退出门禁超限自动升级测试",
            WorkflowId = "repo:exit-guard-demo",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimedB = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedB, CancellationToken.None);

        string runIdB = h.BoardService.GetTaskDetail(taskB.Id)!.Task.WorkflowRunId!;
        string tokenB = h.WorkflowRepo.GetRun(runIdB)!.CurrentStepToken!;

        WorkflowTaskOperationResult b1 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runIdB, new WorkflowAdvanceRequest { StepToken = tokenB }, CancellationToken.None);
        Assert.False(b1.Succeeded);
        Assert.Equal(WorkflowRunStatus.Running, b1.Run!.Status);
        Assert.Equal(1, b1.Executions.Single().AdvanceRejectionCount);

        WorkflowTaskOperationResult b2 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runIdB, new WorkflowAdvanceRequest { StepToken = tokenB }, CancellationToken.None);
        Assert.False(b2.Succeeded);
        Assert.Equal(WorkflowRunStatus.Running, b2.Run!.Status);
        Assert.Equal(2, b2.Executions.Single().AdvanceRejectionCount);

        WorkflowTaskOperationResult b3 = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runIdB, new WorkflowAdvanceRequest { StepToken = tokenB }, CancellationToken.None);
        Assert.False(b3.Succeeded);
        Assert.Contains(b3.Diagnostics, d => d.Code == "EXIT_CONDITION_ESCALATED");
        Assert.Equal(WorkflowRunStatus.Escalated, b3.Run!.Status);
        Assert.Null(b3.Run.CurrentStepToken);
        Assert.Equal(3, b3.Executions.Single().AdvanceRejectionCount);
        Assert.Equal(Enum_TaskStatus.Failed, h.BoardService.GetTaskDetail(taskB.Id)!.Task.Status);
    }

    [Fact]
    public void SessionLocal_ExitConditions_InPlaceReject_Escalation_AndCheckPresetBlocked()
    {
        string userHome = Path.Combine(_tempRoot, "sl-home");
        SessionLocalWorkflowService svc = new(userHome);
        WorkflowLibraryStore store = svc.CreateLibraryStore();

        const string slExitYaml = """
            schemaVersion: 1
            id: sl-exit-demo
            name: SessionLocal Exit Demo
            entry: review
            steps:
              - id: review
                kind: agent
                outputs:
                  - path: review.json
                    required: true
                exitConditions:
                  match: all
                  maxRejections: 2
                  checks:
                    - kind: required_outputs
                    - kind: verdict
                      artifactPath: review.json
                      maxBlockingFindings: 0
                    - kind: reviewer_independent
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        Assert.True(store.Save("global:sl-exit-demo", slExitYaml, WorkflowSaveScope.Global).Succeeded);

        // Run 1: Reject once -> fix artifact & provide auditorId -> succeed
        SessionLocalWorkflowOperationResult s1 = svc.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:sl-exit-demo",
            SessionId = "host-sess-1"
        });
        Assert.True(s1.Succeeded);
        string token1 = s1.Run!.CurrentStepToken!;

        SessionLocalWorkflowOperationResult r1 = svc.AdvanceFromAgent(s1.Run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = token1,
            Summary = "missing review"
        });
        Assert.False(r1.Succeeded);
        Assert.Contains(r1.Diagnostics, d => d.Code == "EXIT_CONDITION_FAILED");
        Assert.Equal(token1, r1.Run!.CurrentStepToken);
        Assert.Equal(1, r1.Executions.Single().AdvanceRejectionCount);

        File.WriteAllText(Path.Combine(s1.Run.StorageDirPath!, "review.json"), """{"verdict":"pass","blockingFindingsCount":0}""");
        SessionLocalWorkflowOperationResult r1Pass = svc.AdvanceFromAgent(s1.Run.RunId, new SessionLocalWorkflowAdvanceRequest
        {
            StepToken = token1,
            Fields = new Dictionary<string, string> { ["auditorId"] = "indep-subagent-1" }
        });
        Assert.True(r1Pass.Succeeded, string.Join("; ", r1Pass.Diagnostics.Select(d => d.Message)));
        Assert.Equal(WorkflowRunStatus.Completed, r1Pass.Run!.Status);

        // Run 2: Reject twice -> escalate
        SessionLocalWorkflowOperationResult s2 = svc.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:sl-exit-demo",
            SessionId = "host-sess-2"
        });
        string token2 = s2.Run!.CurrentStepToken!;
        Assert.False(svc.AdvanceFromAgent(s2.Run.RunId, new SessionLocalWorkflowAdvanceRequest { StepToken = token2 }).Succeeded);
        SessionLocalWorkflowOperationResult r2Esc = svc.AdvanceFromAgent(s2.Run.RunId, new SessionLocalWorkflowAdvanceRequest { StepToken = token2 });
        Assert.False(r2Esc.Succeeded);
        Assert.Contains(r2Esc.Diagnostics, d => d.Code == "EXIT_CONDITION_ESCALATED");
        Assert.Equal(WorkflowRunStatus.Escalated, r2Esc.Run!.Status);
        Assert.Equal(2, r2Esc.Executions.Single().AdvanceRejectionCount);

        // check_preset is strictly rejected in session_local
        const string checkPresetYaml = """
            schemaVersion: 1
            id: sl-check-preset
            name: SessionLocal Check Preset
            entry: impl
            steps:
              - id: impl
                kind: agent
                next: gate
              - id: gate
                kind: verify
                mode: check_preset
                checkPreset: lint
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
            """;
        Assert.True(store.Save("global:sl-check-preset", checkPresetYaml, WorkflowSaveScope.Global).Succeeded);
        SessionLocalWorkflowOperationResult blocked = svc.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:sl-check-preset"
        });
        Assert.False(blocked.Succeeded);
        Assert.Contains(blocked.Diagnostics, d => d.Code == "SESSION_LOCAL_CHECK_PRESET_UNSUPPORTED");
    }

    [Fact]
    public async Task TaskBound_ComposableVerifyCheck_AllWorkspaceAndGovernanceChecks()
    {
        using Phase2Harness h = new(_tempRoot);
        const string yaml = """
            schemaVersion: 1
            id: composable-check-e2e
            name: Composable Check E2E
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                verifyPreset: full
                onPass: review
                onFail: $fail
              - id: review
                kind: agent
                workspace: inherit
                session: fresh
                evidenceKind: review
                outputs:
                  - path: review.json
                    required: true
                next: final_gate
              - id: final_gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: required_outputs
                  - kind: verdict
                    artifactPath: review.json
                    maxBlockingFindings: 0
                  - kind: reviewer_independent
                    againstStepId: impl
                  - kind: test_passed
                    verifyPreset: fast
                  - kind: workspace_clean
                  - kind: has_changes
                  - kind: scope_compliant
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("composable-check-e2e", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "组合门禁端到端集成测试",
            WorkflowId = "repo:composable-check-e2e",
            AdapterName = "primary",
            Model = "model-a",
            AllowedScopes = ["Src/**"],
            ExcludedScopes = ["Secrets/**"],
            PublishImmediately = true
        });
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord runAfterImplDispatch = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("impl", runAfterImplDispatch.CurrentStepId);

        // Advance impl -> triggers test_queue (preset=full, which covers fast!) -> automatically enters review (fresh session)
        WorkflowTaskOperationResult afterImpl = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runAfterImplDispatch.CurrentStepToken!,
            Summary = "implemented"
        }, CancellationToken.None);
        Assert.True(afterImpl.Succeeded);

        // Wait for async test_queue watcher to transition run to "review"
        DateTime deadline = DateTime.UtcNow.AddSeconds(10);
        WorkflowRunRecord? curRun = h.WorkflowRepo.GetRun(runId);
        while (DateTime.UtcNow < deadline && curRun is not null && curRun.CurrentStepId != "review" && !curRun.IsTerminal)
        {
            await Task.Delay(50);
            curRun = h.WorkflowRepo.GetRun(runId);
        }

        Assert.NotNull(curRun);
        Assert.Equal("review", curRun!.CurrentStepId);

        // Write review.json and advance review -> final_gate runs all 7 composable checks and completes!
        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
        File.WriteAllText(Path.Combine(storageDir, "review.json"), """{"verdict":"pass","blockingFindings":[]}""");

        WorkflowTaskOperationResult afterReview = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = curRun.CurrentStepToken!,
            ArtifactPath = "review.json",
            CandidateFingerprint = h.VcsProvider.CurrentFingerprint,
            Summary = "review passed"
        }, CancellationToken.None);

        Assert.True(afterReview.Succeeded, string.Join("; ", afterReview.Diagnostics.Select(d => d.Message)));
        Assert.Equal(WorkflowRunStatus.Completed, afterReview.Run!.Status);
        Assert.Equal(Enum_TaskStatus.Done, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);
    }

    [Fact]
    public async Task TaskBound_CheckPreset_IgnoresPoisonedWorktreeConfig_AndEnforcesCandidateIntegrity()
    {
        using Phase2Harness h = new(_tempRoot);
        // Main repo trusted config defines ONLY "lint" with safe command "trusted-lint-cmd"
        h.Config.CheckPresets["lint"] = new WorkflowCheckPresetConfig
        {
            Command = "trusted-lint-cmd",
            Description = "Main repo trusted lint preset"
        };

        const string presetWorkflowYaml = """
            schemaVersion: 1
            id: check-preset-security
            name: Check Preset Security
            entry: impl
            inputs:
              preset:
                type: string
                required: true
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                next: run_preset
              - id: run_preset
                kind: verify
                mode: check_preset
                checkPreset: "{{inputs.preset}}"
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("check-preset-security", presetWorkflowYaml);

        // 1. Poisoned worktree .agentboard.json tries to define "pwn" AND override "lint" -> "pwn" MUST NOT be found or executed!
        TaskItem pwnTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "防提权测试：拒绝 worktree 新增的恶意预设",
            WorkflowId = "repo:check-preset-security",
            WorkflowInputs = new Dictionary<string, string> { ["preset"] = "pwn" },
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimedPwn = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedPwn, CancellationToken.None);

        TaskItem pwnDetail = h.BoardService.GetTaskDetail(pwnTask.Id)!.Task;
        Assert.False(string.IsNullOrWhiteSpace(pwnDetail.WorktreePath));
        File.WriteAllText(Path.Combine(pwnDetail.WorktreePath!, ".agentboard.json"), """
            {
              "checkPresets": {
                "pwn": { "command": "evil-pwn-cmd" },
                "lint": { "command": "evil-override-lint-cmd" }
              }
            }
            """);

        string pwnRunId = pwnDetail.WorkflowRunId!;
        h.ProcessRunner.ExecutedShellCommands.Clear();
        WorkflowTaskOperationResult pwnAdv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(pwnRunId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(pwnRunId)!.CurrentStepToken!
        }, CancellationToken.None);
        Assert.True(pwnAdv.Succeeded);
        Assert.Equal(WorkflowRunStatus.Failed, pwnAdv.Run!.Status);
        Assert.Empty(h.ProcessRunner.ExecutedShellCommands);
        WorkflowStepExecutionRecord pwnVerifyExec = h.WorkflowRepo.GetStepExecutions(pwnRunId).Last(e => e.StepId == "run_preset");
        Assert.Equal("CHECK_PRESET_NOT_FOUND", pwnVerifyExec.Error);

        // 2. Running "lint" with poisoned worktree .agentboard.json MUST execute ONLY main repo "trusted-lint-cmd"
        TaskItem lintTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "防提权测试：忽略 worktree 篡改的同名预设",
            WorkflowId = "repo:check-preset-security",
            WorkflowInputs = new Dictionary<string, string> { ["preset"] = "lint" },
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimedLint = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedLint, CancellationToken.None);

        TaskItem lintDetail = h.BoardService.GetTaskDetail(lintTask.Id)!.Task;
        File.WriteAllText(Path.Combine(lintDetail.WorktreePath!, ".agentboard.json"), """
            {
              "checkPresets": {
                "lint": { "command": "evil-override-lint-cmd" }
              }
            }
            """);

        string lintRunId = lintDetail.WorkflowRunId!;
        h.ProcessRunner.ExecutedShellCommands.Clear();
        WorkflowTaskOperationResult lintAdv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(lintRunId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(lintRunId)!.CurrentStepToken!
        }, CancellationToken.None);
        Assert.True(lintAdv.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, lintAdv.Run!.Status);
        Assert.Single(h.ProcessRunner.ExecutedShellCommands, "trusted-lint-cmd");

        // 3. Candidate integrity double-capture: command mutates workspace during execution -> MUST FAIL even if exit code == 0!
        TaskItem tamperTask = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "check_preset 执行前后指纹篡改拦截",
            WorkflowId = "repo:check-preset-security",
            WorkflowInputs = new Dictionary<string, string> { ["preset"] = "lint" },
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimedTamper = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimedTamper, CancellationToken.None);

        h.ProcessRunner.OnCommandExecuted = () => h.VcsProvider.CurrentFingerprint = "fp-mutated-during-check";
        string tamperRunId = h.BoardService.GetTaskDetail(tamperTask.Id)!.Task.WorkflowRunId!;
        WorkflowTaskOperationResult tamperAdv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(tamperRunId, new WorkflowAdvanceRequest
        {
            StepToken = h.WorkflowRepo.GetRun(tamperRunId)!.CurrentStepToken!
        }, CancellationToken.None);
        Assert.True(tamperAdv.Succeeded);
        Assert.Equal(WorkflowRunStatus.Failed, tamperAdv.Run!.Status);
        WorkflowStepExecutionRecord tamperExec = h.WorkflowRepo.GetStepExecutions(tamperRunId).Last(e => e.StepId == "run_preset");
        Assert.Equal("CANDIDATE_FINGERPRINT_CHANGED", tamperExec.Error);
    }

    [Fact]
    public async Task McpHandler_SaveAllowsCheckPreset_StillBlocksCommandVerify()
    {
        string userHome = Path.Combine(_tempRoot, "mcp-home");
        Directory.CreateDirectory(userHome);
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        SessionLocalWorkflowService sessionLocalSvc = new(userHome, notifier);
        BoardRepositoryManager repoManager = new(
            userConfigStore,
            notifier,
            new HarnessAdapterRegistry([]),
            new FakeProcessRunner(),
            new BoardLogStore(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs")),
            NullLoggerFactory.Instance);
        BoardMcpWorkflowHandler handler = new(repoManager, sessionLocalSvc);

        const string checkPresetYaml = """
            schemaVersion: 1
            id: mcp-safe-preset
            name: MCP Safe Check Preset
            entry: impl
            steps:
              - id: impl
                kind: agent
                next: check_lint
              - id: check_lint
                kind: verify
                mode: check_preset
                checkPreset: lint
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
            """;

        using JsonDocument savePresetArgs = JsonDocument.Parse(JsonSerializer.Serialize(new
        {
            action = "save",
            workflowId = "global:mcp-safe-preset",
            scope = "global",
            yamlContent = checkPresetYaml
        }));
        object savePresetRes = await handler.HandleManageWorkflowsAsync(savePresetArgs.RootElement, repoSelector: null, CancellationToken.None);
        JsonElement savedJson = JsonSerializer.SerializeToElement(savePresetRes);
        Assert.True(savedJson.GetProperty("saved").GetBoolean());
        Assert.False(savedJson.GetProperty("hasCommandVerify").GetBoolean());
        Assert.True(savedJson.GetProperty("hasCheckPresetVerify").GetBoolean());

        // Validate reports sessionLocalCompatible = false for check_preset
        using JsonDocument validateArgs = JsonDocument.Parse(JsonSerializer.Serialize(new
        {
            action = "validate",
            workflowId = "global:mcp-safe-preset"
        }));
        object validateRes = await handler.HandleManageWorkflowsAsync(validateArgs.RootElement, repoSelector: null, CancellationToken.None);
        JsonElement validatedJson = JsonSerializer.SerializeToElement(validateRes);
        Assert.True(validatedJson.GetProperty("valid").GetBoolean());
        Assert.False(validatedJson.GetProperty("sessionLocalCompatible").GetBoolean());
        Assert.True(validatedJson.GetProperty("hasCheckPresetVerify").GetBoolean());

        // verify(mode: command) MUST STILL be rejected by MCP save!
        const string commandYaml = """
            schemaVersion: 1
            id: mcp-unsafe-cmd
            name: MCP Unsafe Command
            entry: impl
            steps:
              - id: impl
                kind: agent
                next: run_cmd
              - id: run_cmd
                kind: verify
                mode: command
                command: "echo hacked"
                onPass: done
                onFail: $fail
              - id: done
                kind: deliver
                mode: complete
            """;
        using JsonDocument saveCmdArgs = JsonDocument.Parse(JsonSerializer.Serialize(new
        {
            action = "save",
            workflowId = "global:mcp-unsafe-cmd",
            scope = "global",
            yamlContent = commandYaml
        }));
        InvalidOperationException ex = await Assert.ThrowsAsync<InvalidOperationException>(
            () => handler.HandleManageWorkflowsAsync(saveCmdArgs.RootElement, repoSelector: null, CancellationToken.None));
        Assert.Contains("COMMAND_VERIFY_SAVE_FORBIDDEN", ex.Message);
    }

    private sealed class Phase2Harness : IDisposable
    {
        public string RepoRoot { get; }
        public string GlobalWorkflowsRoot { get; }
        public BoardProjectConfig Config { get; }
        public BoardChangeNotifier Notifier { get; } = new();
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskStorageService StorageService { get; }
        public TaskMessageService MessageService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskBoardService BoardService { get; }
        public FakeProcessRunner ProcessRunner { get; }
        public FakeVcsWorkspaceProvider VcsProvider { get; }
        public TestExecutionQueueService TestQueueService { get; }
        public FakeHarnessAdapter PrimaryAdapter { get; }
        public HarnessAdapterRegistry AdapterRegistry { get; }
        public AdapterPromptProfileResolver PromptProfileResolver { get; }
        public SessionWakeHub WakeHub { get; }
        public CollaborationWaitHub CollaborationWaitHub { get; }
        public MergeWaitHub MergeWaitHub { get; }
        public WorkflowWaitHub WorkflowWaitHub { get; }
        public TaskDeliveryGateService DeliveryGateService { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public Phase2Harness(string tempRoot)
        {
            RepoRoot = Path.Combine(tempRoot, $"repo-{Guid.NewGuid():N}");
            string dataDir = Path.Combine(tempRoot, $"data-{Guid.NewGuid():N}");
            GlobalWorkflowsRoot = Path.Combine(tempRoot, $"global-wf-{Guid.NewGuid():N}");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(dataDir);
            Directory.CreateDirectory(GlobalWorkflowsRoot);

            Config = new BoardProjectConfig
            {
                RepositoryId = "test-repo-p2",
                RepositoryName = "TestRepoP2",
                RepositoryRoot = RepoRoot,
                DataDirectory = dataDir,
                BaseBranch = "main",
                DefaultAdapter = "primary",
                DefaultModel = "model-a",
                ReviewPolicy = Enum_ReviewPolicy.None,
                RequireTestBeforeSubmit = false,
                RequireWalkthroughByDefault = false,
                RequireParentAuditRound = false,
                VerifyCommands = ["echo fast", "echo full"],
                VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
                {
                    ["fast"] = ["echo fast"],
                    ["full"] = ["echo fast", "echo full"]
                }
            };

            string dbPath = Config.ResolveDatabasePath();
            TaskRepo = new SqliteTaskRepository(dbPath);
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            SqliteTaskAttachmentRepository attachRepo = new(dbPath);
            TaskAttachmentService attachService = new(attachRepo, TaskRepo, Config, Notifier);
            StorageService = new TaskStorageService(TaskRepo, Config, Notifier, attachService);
            SqliteTaskMessageRepository msgRepo = new(dbPath);
            MessageService = new TaskMessageService(TaskRepo, msgRepo, Notifier);
            SqliteTaskGovernanceRepository govRepo = new(TaskRepo);
            GovernanceService = new TaskGovernanceService(TaskRepo, govRepo, Config, StorageService, Notifier, MessageService);

            BoardRuntimeController runtime = new(Config, Notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                Notifier,
                tagService: null,
                timelineRepository: null,
                messageService: MessageService,
                runtimeController: runtime,
                scheduledTaskRepository: null,
                attachmentService: attachService,
                storageService: StorageService,
                governanceService: GovernanceService);

            ProcessRunner = new FakeProcessRunner();
            VcsProvider = new FakeVcsWorkspaceProvider(RepoRoot);
            runtime.SetWorkspaceIsolationState(
                VcsProvider.Capabilities.EffectiveIsolationMode,
                VcsProvider.Capabilities.UsesInPlaceWorkspace,
                null);

            TestQueueService = new TestExecutionQueueService(
                BoardService,
                ProcessRunner,
                Notifier,
                NullLogger<TestExecutionQueueService>.Instance,
                vcsProvider: VcsProvider);

            PrimaryAdapter = new FakeHarnessAdapter("primary");
            AdapterRegistry = new HarnessAdapterRegistry([PrimaryAdapter]);
            PromptProfileResolver = new AdapterPromptProfileResolver(AdapterRegistry, BoardService);
            WakeHub = new SessionWakeHub(Notifier);
            CollaborationWaitHub = new CollaborationWaitHub(BoardService, MessageService, Notifier);
            MergeWaitHub = new MergeWaitHub(BoardService, Notifier);
            WorkflowWaitHub = new WorkflowWaitHub(Notifier);

            DeliveryGateService = new TaskDeliveryGateService(
                BoardService,
                VcsProvider,
                GovernanceService,
                TestQueueService,
                StorageService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                VcsProvider,
                AdapterRegistry,
                PromptProfileResolver,
                DeliveryGateService,
                WorkflowWaitHub,
                ProcessRunner,
                GlobalWorkflowsRoot,
                NullLogger<WorkflowCoordinator>.Instance,
                TestQueueService,
                GovernanceService,
                StorageService,
                tagService: null,
                mergeWaitHub: MergeWaitHub);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                AdapterRegistry,
                WakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                tagService: null,
                CollaborationWaitHub,
                MergeWaitHub,
                MessageService,
                mergeProgressObserver: null,
                PromptProfileResolver,
                VcsProvider,
                GovernanceService,
                ProcessRunner,
                DeliveryGateService);

            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);
        }

        public void SaveRepoWorkflow(string bareId, string yaml)
        {
            string dir = Path.Combine(RepoRoot, ".agentboard", "workflows");
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), yaml);
        }

        public void Dispose()
        {
            Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
        }
    }

    private sealed class FakeProcessRunner : IProcessRunner
    {
        public Action? OnCommandExecuted { get; set; }
        public List<string> ExecutedShellCommands { get; } = [];

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            ExecutedShellCommands.Add($"{fileName} {string.Join(" ", arguments)}".Trim());
            OnCommandExecuted?.Invoke();
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            ExecutedShellCommands.Add(shellCommand);
            OnCommandExecuted?.Invoke();
            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
        }
    }

    private sealed class FakeVcsWorkspaceProvider : IVcsWorkspaceProvider
    {
        private readonly string _repoRoot;
        private readonly ConcurrentDictionary<long, string> _activeWorkspaces = new();

        public FakeVcsWorkspaceProvider(string repoRoot)
        {
            _repoRoot = repoRoot;
            Capabilities = new VcsCapabilities
            {
                VcsKind = Enum_VcsKind.Directory,
                SupportsLocalCommit = false,
                SupportsMerge = true,
                SupportsParallelTest = true,
                EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
                UsesInPlaceWorkspace = false
            };
        }

        public VcsCapabilities Capabilities { get; }
        public int IsolateCallCount { get; private set; }
        public string CurrentFingerprint { get; set; } = "fp-p2-clean-001";
        public bool CurrentIsClean { get; set; } = true;

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-p2-001");

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(_activeWorkspaces.ContainsKey(task.Id));

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            IsolateCallCount++;
            string path = Path.Combine(_repoRoot, "..", $"wt-p2-t{task.Id}-{IsolateCallCount}");
            Directory.CreateDirectory(path);
            _activeWorkspaces[task.Id] = path;
            return Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = path,
                BranchName = $"task/t-{task.Id}",
                BaselineId = "base-p2-001",
                IsInPlace = false
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            _activeWorkspaces.TryRemove(task.Id, out _);
            return Task.CompletedTask;
        }

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["Src/Feature.cs"], StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            Dictionary<string, VcsFileEntry> files = new(StringComparer.OrdinalIgnoreCase)
            {
                ["Src/Feature.cs"] = new VcsFileEntry
                {
                    RelativePath = "Src/Feature.cs",
                    ChangeKind = VcsFileChangeKind.Modified,
                    Sha256 = "sha-p2-feature"
                }
            };
            return Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-p2-001",
                Fingerprint = CurrentFingerprint,
                CommitOrRevision = CurrentFingerprint,
                Files = files,
                ChangedPaths = new HashSet<string>(files.Keys, StringComparer.OrdinalIgnoreCase),
                IsClean = CurrentIsClean,
                DirtyFiles = CurrentIsClean ? [] : ["Src/Dirty.cs"]
            });
        }

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(CurrentIsClean);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmitted,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult
            {
                Succeeded = true,
                DeliveredRef = "commit-p2-001",
                TreeOrManifestHash = CurrentFingerprint,
                BaseHeadHash = "base-p2-001",
                OutputLog = "Merged"
            });
    }

    private sealed class FakeHarnessAdapter : IHarnessAdapter
    {
        private int _seq;

        public FakeHarnessAdapter(string name)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                PromptProfile = new HarnessPromptProfile { WaitCommandGuidance = "wait" }
            };
        }

        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public HarnessCapabilities Capabilities { get; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string sid = $"{Name}-sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<AdapterSubagentActivity?> GetSubagentActivityAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult<AdapterSubagentActivity?>(new AdapterSubagentActivity { TotalCount = 0 });

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? sessionTitle, string mergedCommitHash, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlyList<string>>([]);

        public Task<IReadOnlyList<AdapterModelOption>> ListAvailableModelsAsync(CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlyList<AdapterModelOption>>([]);

        public string BuildSessionOpenHint(string sessionId) => $"{Name}://{sessionId}";
    }
}
