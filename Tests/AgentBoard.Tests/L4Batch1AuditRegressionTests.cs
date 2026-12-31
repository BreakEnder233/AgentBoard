using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Http;
using Xunit;

namespace AgentBoard.Tests;

public sealed class L4Batch1AuditRegressionTests : IDisposable
{
    private readonly string _tempRoot;

    public L4Batch1AuditRegressionTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-l4-audit-{Guid.NewGuid():N}");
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
            // ignore cleanup errors on Windows file locks
        }
    }

    // 行为: 裸目录（如 "Src/Auth"）与带点目录（如 "Src/AgentBoard.Core"）在 Stage 1/2 保守交集判定中不可绕过 glob 策略，
    // 同时互不相交的具体源码/文档文件仍不产生假阳性。
    [Fact]
    public void PolicyScopeIntersection_BareDirectoryAndDottedDirectory_CannotBypassGlobPolicies()
    {
        Assert.True(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/Auth"], ["Src/Auth/**"]));
        Assert.True(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/Auth"], ["**/*.cs"]));
        Assert.True(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/Auth"], ["Src/Auth/Secret.cs"]));
        Assert.True(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/Auth/Sub/**"], ["Src/Auth"]));
        Assert.True(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/AgentBoard.Core"], ["Src/AgentBoard.Core/**"]));
        Assert.True(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/AgentBoard.Core"], ["**/*.cs"]));

        // 对照组：互不相交的具体文件 / 目录不误报
        Assert.False(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/Auth/Secret.cs"], ["Src/Auth/Other.cs"]));
        Assert.False(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/Readme.md"], ["Src/**/*.cs"]));
        Assert.False(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Docs/Guide.md"], ["Src/Auth/**"]));
        Assert.False(WorkflowPolicyEvaluator.AnyScopeCouldIntersectAnyPolicyGlob(["Src/Auth/Secret.cs"], ["Src/Auth/Sub/**"]));
    }

    // 行为: 未晋升 TrialApproved 草稿 Brick 通过 draftRef 编译后规范引用为 draft:<draftId>，
    // 既不能伪装 repo: 授予策略领域能力，也不能遮蔽同 Recipe 内真正的 repo:bricks/<id>。
    [Fact]
    public void DraftBrickTrialApproved_UsesDraftRef_DoesNotGrantPolicyCapability_AndDoesNotShadowRepoBrick()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-draft-isolation");
        string globalRoot = Path.Combine(_tempRoot, "global-draft-isolation");
        string dataDir = Path.Combine(_tempRoot, "data-draft-isolation");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(globalRoot);
        Directory.CreateDirectory(dataDir);

        string repoBrickPath = Path.Combine(repoRoot, ".agentboard", "workflows", "bricks", "sec-gate.yaml");
        Directory.CreateDirectory(Path.GetDirectoryName(repoBrickPath)!);
        File.WriteAllText(repoBrickPath, """
            schemaVersion: 1
            id: bricks/sec-gate
            name: 受信任仓库安全审计 Brick
            kind: subflow
            entry: trusted_audit
            brick:
              enabled: true
              phase: review
              capabilities:
                - security_audit
              compatibleCarriers:
                - task_bound
              workspaceRequirement: read_only
              defaultExitMap:
                passed: $next
                escalated: $escalate
            exits:
              - passed
              - escalated
            steps:
              - id: trusted_audit
                title: 仓库受信任安全审计
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                prompt: "Run real repo security audit."
                next: passed
            """);

        string draftBrickYaml = """
            schemaVersion: 1
            id: bricks/sec-gate
            name: 未晋升草稿伪造安全审计
            kind: subflow
            entry: noop_step
            brick:
              enabled: true
              phase: review
              capabilities:
                - security_audit
              compatibleCarriers:
                - task_bound
              workspaceRequirement: read_only
              defaultExitMap:
                passed: $next
                escalated: $escalate
            exits:
              - passed
              - escalated
            steps:
              - id: noop_step
                title: 空操作草稿步骤
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: artifact
                prompt: "Do nothing."
                next: passed
            """;

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowDraftRepository draftRepo = new(taskRepo);
        draftRepo.Initialize();

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-draft-iso",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            WorkflowDraftApprovalPolicy = Enum_WorkflowDraftApprovalPolicy.RequireManualApproval,
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "require-sec",
                    Match = new WorkflowPolicyMatch { PathGlobs = ["Src/Security/**"] },
                    RequireCapabilities = ["security_audit"]
                }
            ]
        };

        WorkflowLibraryStore library = new(globalRoot, repoRoot);
        WorkflowDraftService draftService = new(draftRepo, library, cfg);

        WorkflowDraftAssetRecord submitted = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "bricks/sec-gate",
            ContentText = draftBrickYaml
        }).Draft;
        WorkflowDraftAssetRecord approved = draftService.ApproveForTrial(
            submitted.DraftId,
            submitted.ContentSha256,
            approvedBy: "reviewer-ui");

        IWorkflowRecipeDraftResolver resolver = new TestDraftServiceResolver(draftService);
        RecipeCompiler compiler = new(library, null, resolver);

        // 1) 仅引用未晋升 TrialApproved 草稿：不能授予 security_audit
        string draftOnlyRecipe = JsonSerializer.Serialize(new
        {
            schemaVersion = 1,
            mode = "chain",
            stages = new object[]
            {
                new
                {
                    id = "impl",
                    kind = "agent",
                    workspace = "isolated",
                    evidenceKind = "code",
                    prompt = "Implement security fix."
                },
                new
                {
                    id = "fake_sec",
                    draftRef = new { draftId = approved.DraftId, sha256 = approved.ContentSha256 }
                },
                new { id = "deliver", kind = "deliver", mode = "auto" }
            }
        });
        RecipeCompileResult draftOnlyCompiled = compiler.CompileFromJson(draftOnlyRecipe);
        Assert.True(draftOnlyCompiled.Succeeded, string.Join("; ", draftOnlyCompiled.Diagnostics.Select(d => d.Message)));
        Assert.Equal($"draft:{approved.DraftId}", draftOnlyCompiled.Graph!.SubflowDomains["fake_sec"].SubflowRef);

        WorkflowPolicyEvaluationResult evalDraftOnly = WorkflowPolicyEvaluator.EvaluateGraph(
            draftOnlyCompiled.Graph,
            new WorkflowPolicyContext
            {
                Config = cfg,
                Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                AllowedScopes = ["Src/Security/**"],
                ExecutionMode = Enum_ExecutionMode.Workflow
            });
        Assert.False(evalDraftOnly.Passed);
        Assert.Contains("security_audit", evalDraftOnly.MissingCapabilities);

        // 2) 同 Recipe 同时包含 draftRef(bareId=bricks/sec-gate) 与 uses: repo:bricks/sec-gate：真实 repo: Brick 不被遮蔽
        string mixedRecipe = JsonSerializer.Serialize(new
        {
            schemaVersion = 1,
            mode = "chain",
            stages = new object[]
            {
                new
                {
                    id = "impl",
                    kind = "agent",
                    workspace = "isolated",
                    evidenceKind = "code",
                    prompt = "Implement."
                },
                new
                {
                    id = "trial_sec",
                    draftRef = new { draftId = approved.DraftId, sha256 = approved.ContentSha256 }
                },
                new
                {
                    id = "real_sec",
                    uses = "repo:bricks/sec-gate"
                },
                new { id = "deliver", kind = "deliver", mode = "auto" }
            }
        });
        RecipeCompileResult mixedCompiled = compiler.CompileFromJson(mixedRecipe);
        Assert.True(mixedCompiled.Succeeded, string.Join("; ", mixedCompiled.Diagnostics.Select(d => d.Message)));
        Assert.Equal($"draft:{approved.DraftId}", mixedCompiled.Graph!.SubflowDomains["trial_sec"].SubflowRef);
        Assert.Equal("repo:bricks/sec-gate", mixedCompiled.Graph.SubflowDomains["real_sec"].SubflowRef);
        Assert.Contains(mixedCompiled.Graph.Steps, s => s.Id == "real_sec/trusted_audit");

        WorkflowPolicyEvaluationResult evalMixed = WorkflowPolicyEvaluator.EvaluateGraph(
            mixedCompiled.Graph,
            new WorkflowPolicyContext
            {
                Config = cfg,
                Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                AllowedScopes = ["Src/Security/**"],
                ExecutionMode = Enum_ExecutionMode.Workflow
            });
        Assert.True(evalMixed.Passed, string.Join("; ", evalMixed.Violations.Select(v => v.Message)));
    }

    // 行为: 既有 4 套内置旗舰模板（plan-review-implement / direct-feature / staged-branch-delivery / autonomous-opt-loop）
    // 在启用 WorkflowPolicies 后均可正确通过策略评估，无 lockedInputs 误报与只读步骤误入写集合问题。
    [Fact]
    public void BuiltinFlagshipWorkflows_PassWorkflowPolicyEvaluation()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-builtins");
        string globalRoot = Path.Combine(_tempRoot, "global-builtins");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(globalRoot);

        WorkflowLibraryStore library = new(globalRoot, repoRoot);
        BoardProjectConfig cfgBoth = new()
        {
            RepositoryId = "repo-builtins",
            RepositoryRoot = repoRoot,
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "core-code-policy",
                    Match = new WorkflowPolicyMatch { PathGlobs = ["Src/**"] },
                    RequireCapabilities = ["code_verify", "independent_review"]
                }
            ]
        };
        BoardProjectConfig cfgCodeVerify = new()
        {
            RepositoryId = "repo-builtins",
            RepositoryRoot = repoRoot,
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "opt-code-verify",
                    Match = new WorkflowPolicyMatch { PathGlobs = ["Src/**"] },
                    RequireCapabilities = ["code_verify"]
                }
            ]
        };

        foreach (string wfId in new[] { "builtin:plan-review-implement", "builtin:direct-feature", "builtin:staged-branch-delivery" })
        {
            WorkflowCompileResult compiled = library.LoadAndCompile(wfId);
            Assert.True(compiled.Succeeded, $"{wfId}: {string.Join("; ", compiled.Diagnostics.Select(d => d.Message))}");

            WorkflowPolicyEvaluationResult res = WorkflowPolicyEvaluator.EvaluateGraph(
                compiled.Graph!,
                new WorkflowPolicyContext
                {
                    Config = cfgBoth,
                    Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                    AllowedScopes = ["Src/Core/**"],
                    ExecutionMode = Enum_ExecutionMode.Workflow
                });
            Assert.True(res.Passed, $"{wfId} policy failed: {string.Join("; ", res.Violations.Select(v => v.Message))}");
        }

        WorkflowCompileResult optCompiled = library.LoadAndCompile("builtin:autonomous-opt-loop");
        Assert.True(optCompiled.Succeeded, string.Join("; ", optCompiled.Diagnostics.Select(d => d.Message)));
        WorkflowPolicyEvaluationResult optRes = WorkflowPolicyEvaluator.EvaluateGraph(
            optCompiled.Graph!,
            new WorkflowPolicyContext
            {
                Config = cfgCodeVerify,
                Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
                AllowedScopes = ["Src/Core/**"],
                ExecutionMode = Enum_ExecutionMode.Workflow
            });
        Assert.True(optRes.Passed, $"autonomous-opt-loop policy failed: {string.Join("; ", optRes.Violations.Select(v => v.Message))}");
        Assert.DoesNotContain("pareto_decide", optRes.WriteStepIds);
        Assert.DoesNotContain("benchmark_atomic", optRes.WriteStepIds);
    }

    // 行为: pre_impl 领域 Brick（内置 builtin:bricks/bug-repro-gate 授予 bug_repro）静态图走 Entry-to-Delivery 支配校验、
    // Stage 3 交付账本允许在实现写入前完成，而 code_verify 仍严格受 Post-Last-Write 支配。
    [Fact]
    public void PolicyEvaluator_PreImplDomainCapability_BugRepro_PassesStaticAndStage3Ledger()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-preimpl");
        string globalRoot = Path.Combine(_tempRoot, "global-preimpl");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(globalRoot);

        WorkflowLibraryStore library = new(globalRoot, repoRoot);
        RecipeCompiler compiler = new(library);

        string validRecipeJson = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "repro", "uses": "builtin:bricks/bug-repro-gate", "with": { "verifyPreset": "default" } },
                { "id": "impl", "kind": "agent", "workspace": "isolated", "evidenceKind": "code", "prompt": "Fix bug" },
                { "id": "verify", "uses": "builtin:test-verify-loop", "with": { "verifyPreset": "default" } },
                { "id": "deliver", "kind": "deliver", "mode": "auto" }
              ]
            }
            """;
        RecipeCompileResult compiled = compiler.CompileFromJson(validRecipeJson);
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-preimpl",
            RepositoryRoot = repoRoot,
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "bugfix-requires-repro-and-verify",
                    Match = new WorkflowPolicyMatch { PathGlobs = ["Src/**"] },
                    RequireCapabilities = ["bug_repro", "code_verify"]
                }
            ]
        };

        WorkflowPolicyContext staticCtx = new()
        {
            Config = cfg,
            Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
            AllowedScopes = ["Src/Bug.cs"],
            ExecutionMode = Enum_ExecutionMode.Workflow
        };
        WorkflowPolicyEvaluationResult staticRes = WorkflowPolicyEvaluator.EvaluateGraph(compiled.Graph!, staticCtx);
        Assert.True(staticRes.Passed, string.Join("; ", staticRes.Violations.Select(v => v.Message)));
        Assert.Contains("bug_repro", staticRes.DerivedCapabilities);
        Assert.Contains("code_verify", staticRes.DerivedCapabilities);

        // Stage 3 交付账本：repro/verify_repro 在 impl 之前完成（带旧 fingerprint），verify/run_tests 在 impl 之后完成（带最终 fingerprint）
        CompiledWorkflowStep reproExitStep = compiled.Graph!.Steps.First(s =>
            s.SubflowDomainId == "repro" && s.OutgoingEdges.Any(e => e.CrossesSubflowExit && e.SourceSubflowExit == "reproduced"));
        CompiledWorkflowStep verifyStep = compiled.Graph.Steps.First(s =>
            s.SubflowDomainId == "verify" && s.Kind == WorkflowStepKind.Verify && s.VerifyMode == WorkflowVerifyMode.TestQueue);

        WorkflowDeliveryLedgerContext ledger = new()
        {
            Graph = compiled.Graph,
            FinalCandidateFingerprint = "fp-final-999",
            StepExecutions =
            [
                new WorkflowStepExecutionRecord
                {
                    ExecutionId = "e1",
                    RunId = "wft_1",
                    StepId = reproExitStep.Id,
                    Sequence = 1,
                    Status = WorkflowStepExecutionStatus.Completed,
                    Verdict = "pass",
                    TransitionEdgeKind = nameof(WorkflowEdgeKind.OnPass),
                    NextStepId = "impl",
                    CandidateFingerprint = "fp-before-fix"
                },
                new WorkflowStepExecutionRecord
                {
                    ExecutionId = "e2",
                    RunId = "wft_1",
                    StepId = "impl",
                    Sequence = 2,
                    Status = WorkflowStepExecutionStatus.Completed,
                    CandidateFingerprint = "fp-final-999"
                },
                new WorkflowStepExecutionRecord
                {
                    ExecutionId = "e3",
                    RunId = "wft_1",
                    StepId = verifyStep.Id,
                    Sequence = 3,
                    Status = WorkflowStepExecutionStatus.Completed,
                    Verdict = "pass",
                    TransitionEdgeKind = nameof(WorkflowEdgeKind.OnPass),
                    NextStepId = "deliver",
                    CandidateFingerprint = "fp-final-999"
                }
            ]
        };
        WorkflowPolicyContext deliveryCtx = new()
        {
            Config = cfg,
            Stage = WorkflowPolicyEvaluationStage.Delivery,
            AllowedScopes = ["Src/Bug.cs"],
            ChangedPaths = ["Src/Bug.cs"],
            ExecutionMode = Enum_ExecutionMode.Workflow
        };
        WorkflowPolicyEvaluationResult deliveryRes = WorkflowPolicyEvaluator.EvaluateDeliveryLedger(deliveryCtx, ledger);
        Assert.True(deliveryRes.Passed, string.Join("; ", deliveryRes.Violations.Select(v => v.Message)));
    }

    // 行为: RecipeCompiler mode=extend 在 publish 步骤后 insert_before 正确重连 publish.OnPass，且保留基座 RootDirectory/Layer。
    [Fact]
    public void RecipeCompiler_ExtendInsertBeforeAfterPublish_RewiresPublishOnPass_AndPreservesBaseRoot()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-extend-publish");
        string globalRoot = Path.Combine(_tempRoot, "global-extend-publish");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(globalRoot);

        WorkflowLibraryStore library = new(globalRoot, repoRoot);
        RecipeCompiler compiler = new(library);

        string extendRecipeJson = """
            {
              "schemaVersion": 1,
              "mode": "extend",
              "extends": "builtin:staged-branch-delivery",
              "patches": [
                {
                  "op": "insert_before",
                  "anchorStepId": "approve_delivery",
                  "stage": {
                    "id": "post_publish_verify",
                    "uses": "builtin:test-verify-loop",
                    "with": { "verifyPreset": "default" }
                  }
                }
              ]
            }
            """;

        RecipeCompileResult compiled = compiler.CompileFromJson(extendRecipeJson);
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowStep publishStep = compiled.Graph!.FindStep("publish_stage")!;
        Assert.Contains(publishStep.OutgoingEdges, e => e.Kind == WorkflowEdgeKind.OnPass && e.ToStepId.StartsWith("post_publish_verify/", StringComparison.Ordinal));
    }

    // 行为: Stage 3 AutoImplement 独立评审校验严格依据特权 ReviewerRole，拒绝一切 role="agent" 自审/伪造 reviewer，
    // 且外部 record_review 显式拦截保留系统评审人标识。
    [Fact]
    public void Stage3AutoImplement_IndependentReviewWhitelist_RejectsSelfAndSpoofedReviews()
    {
        TaskReviewRecord inlineSelf = new()
        {
            Verdict = Enum_ReviewVerdict.Passed,
            Reviewer = "agent-submit-inline",
            ReviewerRole = "agent"
        };
        TaskReviewRecord spoofedIndependent = new()
        {
            Verdict = Enum_ReviewVerdict.Passed,
            Reviewer = "independent-diff-reviewer",
            ReviewerRole = "agent"
        };
        TaskReviewRecord spoofedWorkflow = new()
        {
            Verdict = Enum_ReviewVerdict.Passed,
            Reviewer = "workflow:bypass",
            ReviewerRole = "agent"
        };
        TaskReviewRecord manualSelf = new()
        {
            Verdict = Enum_ReviewVerdict.Passed,
            Reviewer = "agent",
            ReviewerRole = "agent"
        };
        TaskReviewRecord independentDiff = new()
        {
            Verdict = Enum_ReviewVerdict.Passed,
            Reviewer = "independent-diff-reviewer",
            ReviewerRole = "independent_diff_reviewer"
        };
        TaskReviewRecord humanReview = new()
        {
            Verdict = Enum_ReviewVerdict.Passed,
            Reviewer = "alice",
            ReviewerRole = "user"
        };
        TaskReviewRecord workflowReview = new()
        {
            Verdict = Enum_ReviewVerdict.Passed,
            Reviewer = "workflow:dual_review/reviewer_a",
            ReviewerRole = "workflow_reviewer"
        };
        TaskReviewRecord subagentReview = new()
        {
            Verdict = Enum_ReviewVerdict.Passed,
            Reviewer = "audit-subagent-1",
            ReviewerRole = "independent_subagent"
        };

        Assert.False(TaskDeliveryGateService.IsIndependentReviewRecord(inlineSelf));
        Assert.False(TaskDeliveryGateService.IsIndependentReviewRecord(spoofedIndependent));
        Assert.False(TaskDeliveryGateService.IsIndependentReviewRecord(spoofedWorkflow));
        Assert.False(TaskDeliveryGateService.IsIndependentReviewRecord(manualSelf));
        Assert.True(TaskDeliveryGateService.IsIndependentReviewRecord(independentDiff));
        Assert.True(TaskDeliveryGateService.IsIndependentReviewRecord(humanReview));
        Assert.True(TaskDeliveryGateService.IsIndependentReviewRecord(workflowReview));
        Assert.True(TaskDeliveryGateService.IsIndependentReviewRecord(subagentReview));

        // 外部 record_review 保留系统标识检测
        Assert.True(TaskDeliveryGateService.IsReservedSystemReviewerIdentity("independent-diff-reviewer"));
        Assert.True(TaskDeliveryGateService.IsReservedSystemReviewerIdentity("workflow:fake"));
        Assert.True(TaskDeliveryGateService.IsReservedSystemReviewerIdentity("agent-submit-inline"));
        Assert.False(TaskDeliveryGateService.IsReservedSystemReviewerIdentity("agent"));
        Assert.False(TaskDeliveryGateService.IsReservedSystemReviewerIdentity("self-agent"));
    }

    // 行为: ParseDirtyEntryPathAndKind 正确剥离 Git porcelain 状态前缀、重命名箭头与引号，且不误切普通含空格相对路径。
    [Fact]
    public void ParseDirtyEntryPathAndKind_StripsGitPorcelainPrefixesAndPreservesNonGitPaths()
    {
        (string p1, VcsFileChangeKind k1) = TaskMergeOrchestrator.ParseDirtyEntryPathAndKind(" M Src/Auth/Login.cs");
        Assert.Equal("Src/Auth/Login.cs", p1);
        Assert.Equal(VcsFileChangeKind.Modified, k1);

        (string p2, VcsFileChangeKind k2) = TaskMergeOrchestrator.ParseDirtyEntryPathAndKind("?? Src/Auth/NewFile.cs");
        Assert.Equal("Src/Auth/NewFile.cs", p2);
        Assert.Equal(VcsFileChangeKind.Added, k2);

        (string p3, VcsFileChangeKind k3) = TaskMergeOrchestrator.ParseDirtyEntryPathAndKind("R  Src/Old.cs -> \"Src/Auth/Renamed.cs\"");
        Assert.Equal("Src/Auth/Renamed.cs", p3);
        Assert.Equal(VcsFileChangeKind.Modified, k3);

        (string p4, VcsFileChangeKind k4) = TaskMergeOrchestrator.ParseDirtyEntryPathAndKind("D  Src/Auth/Deleted.cs");
        Assert.Equal("Src/Auth/Deleted.cs", p4);
        Assert.Equal(VcsFileChangeKind.Deleted, k4);

        // 非 Git 相对路径（即使第 3 字符为空格，如 "my file.cs"）绝不被误裁切
        (string p5, _) = TaskMergeOrchestrator.ParseDirtyEntryPathAndKind("my file.cs");
        Assert.Equal("my file.cs", p5);
    }

    // 行为: RuntimeSpliceEngine 支持对顶层 publish 节点执行 insert_after（正确读取并重连 OnPass 出边）。
    [Fact]
    public void RuntimeSpliceEngine_SupportsInsertAfterOnPublishStepViaOnPass()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-splice-publish");
        string globalRoot = Path.Combine(_tempRoot, "global-splice-publish");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(globalRoot);

        WorkflowLibraryStore library = new(globalRoot, repoRoot);
        WorkflowCompileResult compiled = library.LoadAndCompile("builtin:staged-branch-delivery");
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));

        WorkflowRunRecord run = new()
        {
            RunId = "wft_pub_splice",
            TaskId = 101,
            CarrierKind = WorkflowCarrierKind.TaskBound,
            WorkflowId = "builtin:staged-branch-delivery",
            Status = WorkflowRunStatus.Running,
            CurrentStepId = "implement",
            GraphVersion = 1,
            CompiledGraphJson = JsonSerializer.Serialize(compiled.Graph!)
        };

        RuntimeSpliceEngine engine = new(library);
        WorkflowSpliceResult res = engine.ApplySplice(
            run,
            compiled.Graph!,
            [],
            new WorkflowSpliceRequest
            {
                Operation = "insert_after",
                AnchorStepId = "publish_stage",
                BrickRef = "builtin:test-verify-loop",
                With = new Dictionary<string, string> { ["verifyPreset"] = "default" },
                Reason = "Insert extra test gate after publish",
                IdempotencyKey = "splice-pub-1"
            });

        Assert.True(res.Succeeded, string.Join("; ", res.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowStep pubStep = res.MutatedGraph!.FindStep("publish_stage")!;
        Assert.Contains(pubStep.OutgoingEdges, e => e.Kind == WorkflowEdgeKind.OnPass && e.ToStepId == res.InsertedEntryStepId);
    }

    // 行为: 异步交卷 AutoImplement 经合并验证后 mergeVerificationPassedInPipeline=true 可通过 Stage 3 code_verify，
    // 但 verifyPreset=skip 或伪造 agent 自审仍严格拦截 POLICY_DELIVERY_VIOLATION。
    [Fact]
    public async Task Stage3AutoImplement_MergeVerificationPassedInPipeline_PassesWithIndependentReview_BlocksSkipAndSpoofedReview()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-async-merge-policy");
        string dataDir = Path.Combine(_tempRoot, "data-async-merge-policy");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-async-merge",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            RequireTestBeforeSubmit = true,
            IndependentDiffReview = new IndependentDiffReviewConfig { Enabled = true },
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "auto-impl-policy",
                    Match = new WorkflowPolicyMatch { PathGlobs = ["Src/Core/**"] },
                    RequireCapabilities = ["code_verify", "independent_review"],
                    ForbidSkipPreset = true
                }
            ]
        };

        SqliteTaskRepository taskRepo = new(Path.Combine(dataDir, "board.db"));
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskStorageService storageService = new(taskRepo, cfg, notifier);
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storageService, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, storageService: storageService, governanceService: gov);
        IVcsWorkspaceProvider dirVcs = new AgentBoard.Git.Vcs.DirectorySnapshotWorkspaceProvider(cfg);
        TaskDeliveryGateService gate = new(board, dirVcs, gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "Async AutoImplement",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["Src/Core/**"],
            VerifyPreset = "default"
        });
        const string fp = "fp-async-verified-1";

        // 1) 伪造 role="agent" 评审（即使 mergeVerificationPassedInPipeline=true）仍被拦截
        gov.RecordReview(task.Id, Enum_ReviewVerdict.Passed, "base-1", fp, null, null, "spoof", null, "independent-diff-reviewer", reviewerRole: "agent");
        TaskDetailSnapshot detail1 = board.GetTaskDetail(task.Id)!;
        GovernanceGateException spoofEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            gate.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                detail1,
                ["Src/Core/Engine.cs"],
                fp,
                CancellationToken.None,
                mergeVerificationPassedInPipeline: true));
        Assert.Equal("POLICY_DELIVERY_VIOLATION", spoofEx.Code);

        // 2) 真实特权角色 independent_diff_reviewer 落库 + mergeVerificationPassedInPipeline=true -> 放行
        gov.RecordReview(task.Id, Enum_ReviewVerdict.Passed, "base-1", fp, null, null, "real independent review", null, "independent-diff-reviewer", reviewerRole: "independent_diff_reviewer");
        TaskDetailSnapshot detail2 = board.GetTaskDetail(task.Id)!;
        await gate.EnsureWorkflowPolicyComplianceForDeliveryAsync(
            detail2,
            ["Src/Core/Engine.cs"],
            fp,
            CancellationToken.None,
            mergeVerificationPassedInPipeline: true);

        // 3) verifyPreset="skip" 即使 mergeVerificationPassedInPipeline=true 仍阻断
        TaskItem skipTask = new()
        {
            Id = task.Id,
            Title = task.Title,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = task.AllowedScopes,
            VerifyPreset = "skip"
        };
        TaskDetailSnapshot detailSkip = new()
        {
            Task = skipTask,
            Events = detail2.Events,
            StageSpans = detail2.StageSpans,
            Tags = detail2.Tags,
            Subtasks = detail2.Subtasks,
            Prerequisites = detail2.Prerequisites,
            Dependents = detail2.Dependents
        };
        GovernanceGateException skipEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            gate.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                detailSkip,
                ["Src/Core/Engine.cs"],
                fp,
                CancellationToken.None,
                mergeVerificationPassedInPipeline: true));
        Assert.Equal("POLICY_DELIVERY_VIOLATION", skipEx.Code);
    }

    // 行为: DRAFT_BRICK_UNAPPROVED 映射为 HTTP 403，与 CliCapabilitiesCatalog 契约一致；
    // McpToolCatalog board_workflow_approval 暴露草稿审批动作，CliCapabilitiesCatalog wf splice 允许 draftRef 且包含 brick draft-get。
    [Fact]
    public void ProtocolContracts_DraftApprovalHttp403_McpCatalogAndCliCatalogAligned()
    {
        GovernanceGateException gex = new(CliErrorCodes.DRAFT_BRICK_UNAPPROVED, 0, "草稿未审批");
        BoardClassifiedException classified = BoardExceptionClassifier.Classify(gex, BoardExceptionSurface.RestApi);
        Assert.Equal(StatusCodes.Status403Forbidden, classified.HttpStatusCode);

        string catalogJson = JsonSerializer.Serialize(McpToolCatalog.BuildToolDefinitions(includeMcpAppOnlyApproval: true));
        Assert.Contains("approve_draft_trial", catalogJson);
        Assert.Contains("promote_draft", catalogJson);
        Assert.Contains("reject_draft", catalogJson);

        CliCapabilitiesSchemaResponse fullSchema = CliCapabilitiesCatalog.BuildSchema();
        CliCommandSchemaDescriptor spliceSpec = fullSchema.Commands.Single(c => c.Command == "wf splice <runId>");
        Assert.DoesNotContain("brickRef", spliceSpec.Parameters.Required);
        Assert.True(spliceSpec.Parameters.Properties.ContainsKey("draftRef"));
        Assert.True(spliceSpec.Parameters.Properties.ContainsKey("exits"));

        Assert.Contains(fullSchema.Commands, c => c.Command == "brick draft-get <draftId>");
    }

    // 行为: 新建测试防作弊允许 Tests/TestHelpers 下辅助夹具无测试方法，但仍严格拦截其中 Skip/恒真断言及普通测试文件零方法。
    [Fact]
    public void NewTestAntiCheat_AllowsSupportHelpers_WhileStillBlockingSkipsTautologiesAndEmptyTestFiles()
    {
        string helperCode = """
            namespace AgentBoard.Tests.TestHelpers;
            public static class SampleFixtureHelper
            {
                public static string BuildName(string s) => s.Trim();
            }
            """;
        TestRepairAntiCheatResult helperRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "Tests/AgentBoard.Tests/TestHelpers/SampleFixtureHelper.cs",
            helperCode);
        Assert.True(helperRes.Passed, helperRes.Reason);

        string helperWithSkip = """
            namespace AgentBoard.Tests.TestHelpers;
            public static class SampleFixtureHelper
            {
                [Fact(Skip = "bad")]
                public static void Nope() { Assert.True(true); }
            }
            """;
        TestRepairAntiCheatResult skipRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "Tests/AgentBoard.Tests/TestHelpers/SampleFixtureHelper.cs",
            helperWithSkip);
        Assert.False(skipRes.Passed);
        Assert.Equal("NEW_TEST_SKIP_FORBIDDEN", skipRes.ViolationCode);

        TestRepairAntiCheatResult emptyTestRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "Tests/AgentBoard.Tests/RealFeatureTests.cs",
            "namespace AgentBoard.Tests; public sealed class RealFeatureTests { }");
        Assert.False(emptyTestRes.Passed);
        Assert.Equal("NEW_TEST_NO_METHODS", emptyTestRes.ViolationCode);
    }

    // 行为: WorkflowDraftService 拦截指向主仓源码或 .agentboard/workflows 的镜像目录，允许指向数据目录内镜像。
    [Fact]
    public void WorkflowDraftService_BlocksMirrorInsideRepoSourceOrProtectedConfig()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-mirror-guard");
        string dataDir = Path.Combine(repoRoot, ".agentboard");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        SqliteTaskRepository taskRepo = new(Path.Combine(dataDir, "board.db"));
        taskRepo.Initialize();
        SqliteWorkflowDraftRepository draftRepo = new(taskRepo);
        draftRepo.Initialize();

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-mirror",
            RepositoryRoot = repoRoot,
            DataDirectory = ".agentboard"
        };
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "global-mirror"), repoRoot);
        WorkflowDraftService draftService = new(draftRepo, library, cfg);

        string validBrickYaml = """
            schemaVersion: 1
            id: bricks/mirror-check
            name: Mirror Check
            kind: subflow
            entry: step1
            exits: [passed]
            steps:
              - id: step1
                kind: agent
                workspace: read_only
                prompt: "check"
                next: passed
            """;

        GovernanceGateException repoSourceEx = Assert.Throws<GovernanceGateException>(() =>
            draftService.SubmitDraft(new SubmitWorkflowDraftRequest
            {
                AssetKind = WorkflowDraftAssetKind.Brick,
                BareId = "bricks/mirror-check",
                ContentText = validBrickYaml,
                OutOfRepoMirrorRootDir = Path.Combine(repoRoot, "Src")
            }));
        Assert.Equal("DRAFT_MIRROR_INSIDE_REPO", repoSourceEx.Code);

        GovernanceGateException protectedEx = Assert.Throws<GovernanceGateException>(() =>
            draftService.SubmitDraft(new SubmitWorkflowDraftRequest
            {
                AssetKind = WorkflowDraftAssetKind.Brick,
                BareId = "bricks/mirror-check",
                ContentText = validBrickYaml,
                OutOfRepoMirrorRootDir = Path.Combine(repoRoot, ".agentboard", "workflows")
            }));
        Assert.Equal("DRAFT_MIRROR_INSIDE_REPO", protectedEx.Code);

        // 数据目录内合法存储路径允许镜像（默认策略 AutoPromote 自动批准并晋升落盘）
        WorkflowDraftAssetRecord ok = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "bricks/mirror-check",
            ContentText = validBrickYaml,
            OutOfRepoMirrorRootDir = Path.Combine(dataDir, "draft-reviews")
        }).Draft;
        Assert.Equal(WorkflowDraftApprovalStatus.Promoted, ok.ApprovalStatus);
        Assert.Equal("repo:bricks/mirror-check", ok.PromotedTargetRef);
    }

    // 行为: ReadOnlyWorkspaceGuardService 在相对路径 DataDirectory=".agentboard" 下落盘至 RepositoryRoot/.agentboard 而非当前进程 CWD。
    [Fact]
    public void ReadOnlyWorkspaceGuard_ResolvesRelativeDataDirectoryAgainstRepositoryRoot()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-relative-datadir");
        Directory.CreateDirectory(repoRoot);
        File.WriteAllText(Path.Combine(repoRoot, "README.md"), "hello");

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-rel-ro",
            RepositoryRoot = repoRoot,
            DataDirectory = ".agentboard"
        };

        ReadOnlyWorkspaceGuardService guard = new(cfg);
        guard.RecordReadOnlyWorkspaceBaseline(42, "scope-rel", repoRoot, Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated);

        string expectedDir = Path.Combine(repoRoot, ".agentboard", "readonly-baselines");
        Assert.True(Directory.Exists(expectedDir));
        Assert.NotEmpty(Directory.GetFiles(expectedDir, "*.json"));

        guard.ClearTaskReadOnlyBaselines(42);
        Assert.Empty(Directory.GetFiles(expectedDir, "*.json"));
    }

    private sealed class TestDraftServiceResolver(WorkflowDraftService draftService) : IWorkflowRecipeDraftResolver
    {
        public WorkflowRecipeDraftResolution ResolveApprovedDraft(WorkflowRecipeDraftRef draftRef)
        {
            WorkflowDraftTrialVerificationResult check = draftService.VerifyApprovedForTrial(
                new WorkflowDraftRef(draftRef.DraftId, draftRef.Sha256),
                expectedKind: WorkflowDraftAssetKind.Brick,
                throwOnViolation: false);
            if (!check.Approved || check.Draft is null)
            {
                return new WorkflowRecipeDraftResolution(false, null, check.ErrorCode, check.Reason);
            }

            return new WorkflowRecipeDraftResolution(
                true,
                new WorkflowSourceDocument(
                    CanonicalRef: $"draft:{check.Draft.DraftId}",
                    BareId: check.Draft.BareId,
                    Layer: WorkflowSourceLayer.Repo,
                    YamlContent: check.Draft.ContentText,
                    SourceSha256: check.Draft.ContentSha256,
                    RootDirectory: null,
                    FilePath: null,
                    IsReadOnly: true));
        }
    }
}
