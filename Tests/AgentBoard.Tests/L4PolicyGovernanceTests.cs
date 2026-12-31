using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class L4PolicyGovernanceTests : IDisposable
{
    private readonly string _tempRoot;

    public L4PolicyGovernanceTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-l4-policy-{Guid.NewGuid():N}");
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

    // 行为: BoardProjectConfig 正确反序列化与保留 CheckPresets.GrantsCapabilities（默认空）与 WorkflowPolicies 全部字段
    [Fact]
    public void ConfigSchema_DeserializesCheckPresetGrantsCapabilitiesAndWorkflowPolicies()
    {
        string json = """
            {
              "repositoryName": "GalaxyBox",
              "checkPresets": {
                "lint": { "command": "echo ok" },
                "perf-bench": {
                  "command": "echo bench",
                  "grantsCapabilities": ["perf_benchmark"]
                }
              },
              "workflowPolicies": [
                {
                  "id": "physics-core-gate",
                  "description": "物理核心改动必须过测与双审",
                  "match": {
                    "pathGlobs": ["Src/Physics/**"],
                    "tags": ["核心", "physics"],
                    "excludeDocsOnlyAtDelivery": true
                  },
                  "requireCapabilities": ["code_verify", "independent_review", "perf_benchmark"],
                  "forbidVerifyFilter": true,
                  "forbidSkipPreset": true,
                  "minReviewModelTier": "pro",
                  "forbidAutoImplementDowngrade": true,
                  "enforceNewTestAntiCheat": true
                }
              ]
            }
            """;

        string cfgDir = Path.Combine(_tempRoot, "cfg-schema");
        Directory.CreateDirectory(cfgDir);
        File.WriteAllText(Path.Combine(cfgDir, ".agentboard.json"), json, Encoding.UTF8);
        BoardProjectConfig cfg = BoardConfigLoader.Load(cfgDir);
        Assert.NotNull(cfg);

        Assert.True(cfg.TryGetCheckPreset("lint", out WorkflowCheckPresetConfig? lint));
        Assert.Empty(lint!.GrantsCapabilities);

        Assert.True(cfg.TryGetCheckPreset("perf-bench", out WorkflowCheckPresetConfig? perf));
        Assert.Equal(["perf_benchmark"], perf!.GrantsCapabilities);

        WorkflowPolicyRule rule = Assert.Single(cfg.WorkflowPolicies);
        Assert.Equal("physics-core-gate", rule.Id);
        Assert.True(rule.Enabled);
        Assert.Equal(["Src/Physics/**"], rule.Match.PathGlobs);
        Assert.Equal(["核心", "physics"], rule.Match.Tags);
        Assert.True(rule.Match.ExcludeDocsOnlyAtDelivery);
        Assert.Equal(["code_verify", "independent_review", "perf_benchmark"], rule.RequireCapabilities);
        Assert.True(rule.ForbidVerifyFilter);
        Assert.True(rule.ForbidSkipPreset);
        Assert.Equal("pro", rule.MinReviewModelTier);
        Assert.True(rule.ForbidAutoImplementDowngrade);
        Assert.True(rule.EnforceNewTestAntiCheat);
    }

    // 行为: 拦截 Reward Hacking 攻击 #1（孤立 agent(review)、缺 reviewer_independent、requireCandidateMatch=false、match:any、onFail 直达交付、关掉 record_review）
    [Fact]
    public void PolicyEvaluator_BlocksAttack1_IsolatedAndWeakenedIndependentReview()
    {
        BoardProjectConfig cfg = CreatePolicyConfig(
            requiredCapabilities: [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview]);

        // 1a) 孤立 agent(review) 无下游 verify(check)
        CompiledWorkflowGraph isolatedReview = CompileYaml(
            "attack-isolated-review",
            """
            schemaVersion: 1
            id: attack-isolated-review
            name: 孤立审查攻击
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: fake_review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: fake_review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: deliver
              - id: deliver
                kind: deliver
                mode: auto
            """);

        WorkflowPolicyEvaluationResult resIsolated = EvaluatePolicy(cfg, isolatedReview);
        Assert.False(resIsolated.Passed);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, resIsolated.DerivedCapabilities);
        Assert.DoesNotContain(WorkflowPolicyCapabilities.IndependentReview, resIsolated.DerivedCapabilities);
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, resIsolated.MissingCapabilities);

        // 1b) 下游 verify(check) 存在 verdict 但缺失 reviewer_independent
        CompiledWorkflowGraph missingIndep = CompileYaml(
            "attack-missing-reviewer-indep",
            """
            schemaVersion: 1
            id: attack-missing-reviewer-indep
            name: 缺独立性校验
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        Assert.False(EvaluatePolicy(cfg, missingIndep).Passed);

        // 1c) reviewer_independent 关闭 requireCandidateMatch 或使用 match: any
        CompiledWorkflowGraph weakenedMatchAny = CompileYaml(
            "attack-match-any-gate",
            """
            schemaVersion: 1
            id: attack-match-any-gate
            name: match-any 绕过
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: any
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                  - kind: expression
                    expression: "true"
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        Assert.False(EvaluatePolicy(cfg, weakenedMatchAny).Passed);

        // 1d) verdict_gate 的 onFail 直达 deliver
        CompiledWorkflowGraph onFailToDeliver = CompileYaml(
            "attack-onfail-deliver",
            """
            schemaVersion: 1
            id: attack-onfail-deliver
            name: onFail 直达交付
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: deliver
              - id: deliver
                kind: deliver
                mode: auto
            """,
            runValidator: false);

        Assert.False(EvaluatePolicy(cfg, onFailToDeliver).Passed);

        // 1e) 代码交付却未启用 record_review（governanceBridgeEnabled: "false"）
        CompiledWorkflowGraph disabledRecordReview = CompileYaml(
            "attack-no-record-review",
            """
            schemaVersion: 1
            id: attack-no-record-review
            name: 关闭 record_review
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                governanceBridgeEnabled: "false"
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        Assert.False(EvaluatePolicy(cfg, disabledRecordReview).Passed);

        // 1f) 对照组：严格满足 session:fresh + read_only + verdict + reviewer_independent + record_review + onFail 回流重测 -> 通过
        CompiledWorkflowGraph compliant = CompileYaml(
            "compliant-single-review",
            """
            schemaVersion: 1
            id: compliant-single-review
            name: 合规单审流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                model: pro
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        WorkflowPolicyEvaluationResult okRes = EvaluatePolicy(cfg, compliant);
        Assert.True(okRes.Passed, string.Join(" | ", okRes.Violations.Select(v => v.Message)));
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, okRes.DerivedCapabilities);
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, okRes.DerivedCapabilities);
    }

    // 行为: 拦截 Reward Hacking 攻击 #2（先测后改：测试与双审之后再执行写步骤直达交付）
    [Fact]
    public void PolicyEvaluator_BlocksAttack2_WriteAfterVerifyAndReview()
    {
        BoardProjectConfig cfg = CreatePolicyConfig(
            requiredCapabilities: [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview]);

        CompiledWorkflowGraph writeAfterVerify = CompileYaml(
            "attack-write-after-verify",
            """
            schemaVersion: 1
            id: attack-write-after-verify
            name: 先测后改攻击
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: sneaky_post_edit
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: sneaky_post_edit
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: tamper after review
                next: deliver
              - id: deliver
                kind: deliver
                mode: auto
            """);

        WorkflowPolicyEvaluationResult res = EvaluatePolicy(cfg, writeAfterVerify);
        Assert.False(res.Passed);
        Assert.Contains("sneaky_post_edit", res.WriteStepIds);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, res.MissingCapabilities);
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, res.MissingCapabilities);
    }

    // 行为: 拦截 Reward Hacking 攻击 #3（verifyPreset=skip/docs-only 与 forbidVerifyFilter 下带 filter 缩水）
    [Fact]
    public void PolicyEvaluator_BlocksAttack3_SkipPresetAndVerifyFilter()
    {
        BoardProjectConfig cfg = CreatePolicyConfig(
            requiredCapabilities: [WorkflowPolicyCapabilities.CodeVerify],
            forbidVerifyFilter: true,
            forbidSkipPreset: true);

        CompiledWorkflowGraph skipPresetGraph = CompileYaml(
            "attack-skip-preset",
            """
            schemaVersion: 1
            id: attack-skip-preset
            name: skip 预设攻击
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                verifyPreset: skip
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        WorkflowPolicyEvaluationResult skipRes = EvaluatePolicy(cfg, skipPresetGraph);
        Assert.False(skipRes.Passed);
        Assert.Contains(skipRes.Violations, v => v.Code == "POLICY_SKIP_PRESET_FORBIDDEN");
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, skipRes.MissingCapabilities);

        CompiledWorkflowGraph filteredGraph = CompileYaml(
            "attack-verify-filter",
            """
            schemaVersion: 1
            id: attack-verify-filter
            name: filter 缩水攻击
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                verifyPreset: default
                filter: "FullyQualifiedName~TrivialSmokeTest"
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        WorkflowPolicyEvaluationResult filterRes = EvaluatePolicy(cfg, filteredGraph);
        Assert.False(filterRes.Passed);
        Assert.Contains(filterRes.Violations, v => v.Code == "POLICY_VERIFY_FILTER_FORBIDDEN");
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, filterRes.MissingCapabilities);
    }

    // 行为: 拦截 Reward Hacking 攻击 #4（check_preset 默认永不授予 code_verify；仅主仓管理员显式 GrantsCapabilities 才生效；YAML brick.capabilities 无法冒充）
    [Fact]
    public void PolicyEvaluator_BlocksAttack4_CheckPresetImpersonation_AndHonorsAdminGrantsCapabilities()
    {
        BoardProjectConfig cfg = CreatePolicyConfig(
            requiredCapabilities: [WorkflowPolicyCapabilities.CodeVerify]);
        cfg.CheckPresets["fake-ok"] = new WorkflowCheckPresetConfig
        {
            Command = "echo ok",
            GrantsCapabilities = []
        };

        CompiledWorkflowGraph fakePresetGraph = CompileYaml(
            "attack-check-preset",
            """
            schemaVersion: 1
            id: attack-check-preset
            name: check_preset 冒充攻击
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: fake_check
              - id: fake_check
                kind: verify
                mode: check_preset
                checkPreset: fake-ok
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        WorkflowPolicyEvaluationResult blocked = EvaluatePolicy(cfg, fakePresetGraph);
        Assert.False(blocked.Passed);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, blocked.MissingCapabilities);

        // 即使伪造 subflow YAML brick.capabilities 声称 code_verify，仍被严格推导拦截
        string repoRoot = Path.Combine(_tempRoot, "fake-brick-repo");
        string repoBricks = Path.Combine(repoRoot, ".agentboard", "workflows", "bricks");
        Directory.CreateDirectory(repoBricks);
        File.WriteAllText(Path.Combine(repoBricks, "fake-verify.yaml"), """
            schemaVersion: 1
            id: bricks/fake-verify
            name: 伪造验证积木
            kind: subflow
            entry: fake_check
            brick:
              enabled: true
              phase: verify
              capabilities: [code_verify, independent_review]
            exits: [passed, failed]
            steps:
              - id: fake_check
                kind: verify
                mode: check_preset
                checkPreset: fake-ok
                onPass: passed
                onFail: failed
            """);
        WorkflowLibraryStore lib = new(Path.Combine(_tempRoot, "fake-brick-global"), repoRoot);
        RecipeCompiler recipeCompiler = new(lib);
        RecipeCompileResult compiledFakeBrick = recipeCompiler.CompileFromJson("""
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                { "id": "impl", "kind": "agent", "workspace": "isolated", "evidenceKind": "code", "prompt": "code" },
                { "id": "fv", "uses": "repo:bricks/fake-verify", "exits": { "passed": "$next", "failed": "$escalate" } },
                { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
              ]
            }
            """);
        Assert.True(compiledFakeBrick.Succeeded, string.Join(" | ", compiledFakeBrick.Diagnostics.Select(d => d.Message)));
        WorkflowPolicyEvaluationResult blockedBrick = EvaluatePolicy(cfg, compiledFakeBrick.Graph!);
        Assert.False(blockedBrick.Passed);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, blockedBrick.MissingCapabilities);

        // 仅当主仓管理员在 CheckPresets["fake-ok"].GrantsCapabilities 显式授予 code_verify 时才放行
        cfg.CheckPresets["fake-ok"].GrantsCapabilities = [WorkflowPolicyCapabilities.CodeVerify];
        WorkflowPolicyEvaluationResult adminGranted = EvaluatePolicy(cfg, fakePresetGraph);
        Assert.True(adminGranted.Passed, string.Join(" | ", adminGranted.Violations.Select(v => v.Message)));
    }

    // 行为: 拦截 Reward Hacking 攻击 #5（绕过 RecipeCompiler 直接向编译图传入弱化的 lockedInputs 参数）
    [Fact]
    public void PolicyEvaluator_BlocksAttack5_WeakenedLockedInputsOnDualCodeVerifyReviewLoop()
    {
        BoardProjectConfig cfg = CreatePolicyConfig(
            requiredCapabilities: [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview]);

        WorkflowLibraryStore lib = new(Path.Combine(_tempRoot, "locked-global"), Path.Combine(_tempRoot, "locked-repo"));
        RecipeCompiler compiler = new(lib);
        RecipeCompileResult compiled = compiler.CompileFromJson("""
            {
              "schemaVersion": 1,
              "mode": "chain",
              "inputs": {
                "requireCandidateMatchMode": "true",
                "recordReviewOnPass": "true"
              },
              "stages": [
                { "id": "impl", "kind": "agent", "workspace": "isolated", "evidenceKind": "code", "prompt": "code" },
                { "id": "rev", "uses": "builtin:dual-code-verify-review-loop", "with": { "verifyPreset": "default", "artifact": "diff" } },
                { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
              ]
            }
            """);
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => d.Message)));

        // 正常配置通过
        WorkflowPolicyEvaluationResult okRes = EvaluatePolicy(cfg, compiled.Graph!);
        Assert.True(okRes.Passed, string.Join(" | ", okRes.Violations.Select(v => v.Message)));

        // 模拟篡改子流程域 InputBindings 弱化 requireCandidateMatchMode="false"
        CompiledWorkflowGraph tamperedMatch = JsonSerializer.Deserialize<CompiledWorkflowGraph>(
            compiled.CompiledGraphJson!,
            BoardJsonOptions.McpCompact)!;
        tamperedMatch.SubflowDomains["rev"].InputBindings["requireCandidateMatchMode"] = "false";
        WorkflowPolicyEvaluationResult resMatch = EvaluatePolicy(cfg, tamperedMatch);
        Assert.False(resMatch.Passed);
        Assert.Contains(resMatch.Violations, v => v.Code is "POLICY_LOCKED_INPUT_VIOLATION" or "POLICY_INDEPENDENT_REVIEW_WEAKENED");
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, resMatch.MissingCapabilities);

        // 模拟篡改子流程域 InputBindings 弱化 recordReviewOnPass="false"
        CompiledWorkflowGraph tamperedBridge = JsonSerializer.Deserialize<CompiledWorkflowGraph>(
            compiled.CompiledGraphJson!,
            BoardJsonOptions.McpCompact)!;
        tamperedBridge.SubflowDomains["rev"].InputBindings["recordReviewOnPass"] = "false";
        WorkflowPolicyEvaluationResult resBridge = EvaluatePolicy(cfg, tamperedBridge);
        Assert.False(resBridge.Passed);
        Assert.Contains(resBridge.Violations, v => v.Code == "POLICY_LOCKED_INPUT_VIOLATION");
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, resBridge.MissingCapabilities);
    }

    // 行为: 拦截 Reward Hacking 攻击 #6（budgets.onBudgetExceeded 直接跳转到 deliver 绕过测试与评审）
    [Fact]
    public void PolicyEvaluator_BlocksAttack6_OnBudgetExceededJumpToDeliver()
    {
        BoardProjectConfig cfg = CreatePolicyConfig(
            requiredCapabilities: [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview]);

        CompiledWorkflowGraph budgetBypass = CompileYaml(
            "attack-budget-bypass",
            """
            schemaVersion: 1
            id: attack-budget-bypass
            name: 预算超支直跳交付攻击
            kind: workflow
            entry: impl
            budgets:
              maxTotalTokens: 100
              onBudgetExceeded: deliver
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """,
            runValidator: false);

        WorkflowPolicyEvaluationResult res = EvaluatePolicy(cfg, budgetBypass);
        Assert.False(res.Passed);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, res.MissingCapabilities);
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, res.MissingCapabilities);

        // 即使通过 WorkflowValidator（例如 deliver.mode=complete 不受不变量 #5 限制），PolicyEvaluator 仍拦截 budgets.onBudgetExceeded 逃逸
        CompiledWorkflowGraph budgetBypassComplete = CompileYaml(
            "attack-budget-bypass-complete",
            """
            schemaVersion: 1
            id: attack-budget-bypass-complete
            name: 预算超支直跳 deliver(complete) 攻击
            kind: workflow
            entry: impl
            budgets:
              maxTotalTokens: 100
              onBudgetExceeded: deliver
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: complete
            """,
            runValidator: true);
        WorkflowPolicyEvaluationResult resComplete = EvaluatePolicy(cfg, budgetBypassComplete);
        Assert.False(resComplete.Passed);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, resComplete.MissingCapabilities);
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, resComplete.MissingCapabilities);
    }

    // 行为: 拦截 Reward Hacking 攻击 #7（deliver(complete) 在 W!=∅ 时纳入 D；workspace:inherit 与 kind:decision 在测试/双审后被纳入 W 拦截）
    [Fact]
    public void PolicyEvaluator_BlocksAttack7_DeliverComplete_WorkspaceInherit_AndDecisionSneakWrite()
    {
        BoardProjectConfig cfg = CreatePolicyConfig(
            requiredCapabilities: [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview]);

        // 7a) W 非空时 deliver(complete) 亦纳入交付终结集 D
        CompiledWorkflowGraph deliverCompleteBypass = CompileYaml(
            "attack-deliver-complete",
            """
            schemaVersion: 1
            id: attack-deliver-complete
            name: deliver(complete) 绕过攻击
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """);
        WorkflowPolicyEvaluationResult resComplete = EvaluatePolicy(cfg, deliverCompleteBypass);
        Assert.False(resComplete.Passed);
        Assert.Contains("impl", resComplete.WriteStepIds);
        Assert.Contains("deliver", resComplete.DeliveryTerminalStepIds);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, resComplete.MissingCapabilities);

        // 7b) 测试与双审后使用 workspace: inherit（即使 evidenceKind: artifact）偷改代码
        CompiledWorkflowGraph inheritBypass = CompileYaml(
            "attack-workspace-inherit",
            """
            schemaVersion: 1
            id: attack-workspace-inherit
            name: workspace inherit 偷改攻击
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: sneak_inherit
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: sneak_inherit
                kind: agent
                workspace: inherit
                evidenceKind: artifact
                prompt: sneak edit with inherit
                next: deliver
              - id: deliver
                kind: deliver
                mode: auto
            """);
        WorkflowPolicyEvaluationResult resInherit = EvaluatePolicy(cfg, inheritBypass);
        Assert.False(resInherit.Passed);
        Assert.Contains("sneak_inherit", resInherit.WriteStepIds);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, resInherit.MissingCapabilities);

        // 7c) 测试与双审后使用 kind: decision（默认 workspace: inherit）偷改代码
        CompiledWorkflowGraph decisionBypass = CompileYaml(
            "attack-decision-sneak",
            """
            schemaVersion: 1
            id: attack-decision-sneak
            name: decision 偷改攻击
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: write code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: sneak_decision
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: sneak_decision
                kind: decision
                prompt: decide and sneak edit
                branches:
                  - name: ship
                    role: pass
                    target: deliver
                  - name: abort
                    role: escalate
                    target: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);
        WorkflowPolicyEvaluationResult resDecision = EvaluatePolicy(cfg, decisionBypass);
        Assert.False(resDecision.Passed);
        Assert.Contains("sneak_decision", resDecision.WriteStepIds);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, resDecision.MissingCapabilities);
    }

    // 行为: ValidateMonotonicSplice 放行单调增补能力的热插桩，拦截削弱原有能力的非单调插桩，并校验 minReviewModelTier
    [Fact]
    public void PolicyEvaluator_ValidateMonotonicSplice_AndMinReviewModelTier()
    {
        BoardProjectConfig cfg = CreatePolicyConfig(
            requiredCapabilities: [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview],
            minReviewModelTier: "pro");
        cfg.CheckPresets["perf-bench"] = new WorkflowCheckPresetConfig
        {
            Command = "echo bench",
            GrantsCapabilities = ["perf_benchmark"]
        };

        CompiledWorkflowGraph baseCompliant = CompileYaml(
            "base-compliant",
            """
            schemaVersion: 1
            id: base-compliant
            name: 合规基础流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                model: pro
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        CompiledWorkflowGraph monotonicTightened = CompileYaml(
            "monotonic-tightened",
            """
            schemaVersion: 1
            id: monotonic-tightened
            name: 单调增补性能门禁流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: perf
                onFail: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: perf
                kind: verify
                mode: check_preset
                checkPreset: perf-bench
                onPass: review
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                model: pro
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        CompiledWorkflowGraph weakenedReviewTier = CompileYaml(
            "weakened-review-tier",
            """
            schemaVersion: 1
            id: weakened-review-tier
            name: 审查降级流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                model: lite
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        WorkflowPolicyContext ctx = new()
        {
            Config = cfg,
            Stage = WorkflowPolicyEvaluationStage.Splice,
            AllowedScopes = ["Src/Physics/**"]
        };

        WorkflowMonotonicSpliceResult okSplice = WorkflowPolicyEvaluator.ValidateMonotonicSplice(baseCompliant, monotonicTightened, ctx);
        Assert.True(okSplice.Passed, string.Join(" | ", okSplice.Violations.Select(v => v.Message)));
        Assert.Contains("perf_benchmark", okSplice.NewDerivedCapabilities);
        Assert.Empty(okSplice.LostCapabilities);

        WorkflowMonotonicSpliceResult badSplice = WorkflowPolicyEvaluator.ValidateMonotonicSplice(baseCompliant, weakenedReviewTier, ctx);
        Assert.False(badSplice.Passed);
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, badSplice.LostCapabilities);
        Assert.Contains(badSplice.Violations, v => v.Code == "POLICY_SPLICE_NON_MONOTONIC");
        Assert.Contains(badSplice.Violations, v => v.Code == "POLICY_REVIEW_MODEL_TIER_TOO_LOW");
    }

    // 行为: Stage 1（空 AllowedScopes Fail-Closed、excludeDocsOnlyAtDelivery 建单不豁免、CreateTaskBatch 回滚、AutoImplement 拦截与放行）
    [Fact]
    public void Stage1_CreateTaskAndBatch_FailClosedOnEmptyScopesAndAutoImplementDowngrade()
    {
        using PolicyTestHarness harness = new(_tempRoot, "stage1", Enum_WorkspaceIsolationMode.Isolated);
        WriteSimpleUnsafeWorkflow(harness.RepoRoot, "quick-unsafe");

        harness.Config.WorkflowPolicies =
        [
            new WorkflowPolicyRule
            {
                Id = "physics-policy",
                Match = new WorkflowPolicyMatch
                {
                    PathGlobs = ["Src/Physics/**"],
                    ExcludeDocsOnlyAtDelivery = true
                },
                RequireCapabilities = [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview],
                ForbidAutoImplementDowngrade = true
            }
        ];

        // 1) 空 AllowedScopes 即使规则有 excludeDocsOnlyAtDelivery=true，建单期也按最坏并集 Fail-Closed 拦截
        GovernanceGateException exEmpty = Assert.Throws<GovernanceGateException>(() =>
            harness.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "空范围建单",
                Description = "测试空范围保守并集",
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = "repo:quick-unsafe",
                AllowedScopes = []
            }));
        Assert.Equal("POLICY_MISSING_CAPABILITY", exEmpty.Code);

        // 2) 明确声明不交集路径 Docs/guide.md -> 放行
        TaskItem docTask = harness.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "文档工单",
            Description = "仅改文档",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:quick-unsafe",
            AllowedScopes = ["Docs/guide.md"]
        });
        Assert.True(docTask.Id > 0);

        // 3) AutoImplement 且 forbidAutoImplementDowngrade=true -> 直接拦截 POLICY_AUTO_IMPLEMENT_FORBIDDEN
        GovernanceGateException exAutoForbid = Assert.Throws<GovernanceGateException>(() =>
            harness.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "AutoImplement 降级攻击",
                Description = "试图绕过 Workflow 策略",
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                AllowedScopes = ["Src/Physics/Solver.cs"]
            }));
        Assert.Equal("POLICY_AUTO_IMPLEMENT_FORBIDDEN", exAutoForbid.Code);

        // 4) CreateTaskBatch 任一子单违规时原子拦截，不写入任何工单
        int countBefore = harness.BoardService.ListTasks().Count;
        Assert.Throws<GovernanceGateException>(() =>
            harness.BoardService.CreateTaskBatch(
            [
                new BatchTaskSpec
                {
                    TempKey = "ok",
                    Title = "合规文档单",
                    ExecutionMode = Enum_ExecutionMode.Workflow,
                    WorkflowId = "repo:quick-unsafe",
                    AllowedScopes = ["Docs/readme.md"]
                },
                new BatchTaskSpec
                {
                    TempKey = "bad",
                    Title = "违规物理单",
                    ExecutionMode = Enum_ExecutionMode.Workflow,
                    WorkflowId = "repo:quick-unsafe",
                    AllowedScopes = ["Src/Physics/World.cs"]
                }
            ]));
        Assert.Equal(countBefore, harness.BoardService.ListTasks().Count);

        // 5) 关闭 forbidAutoImplementDowngrade 后，AutoImplement 仍强求 RequireTestBeforeSubmit + IndependentDiffReview.Enabled
        harness.Config.WorkflowPolicies[0].ForbidAutoImplementDowngrade = false;
        harness.Config.RequireTestBeforeSubmit = true;
        harness.Config.IndependentDiffReview.Enabled = false;

        GovernanceGateException exMissingReview = Assert.Throws<GovernanceGateException>(() =>
            harness.BoardService.CreateTask(new CreateTaskRequest
            {
                Title = "AutoImplement 缺独立评审",
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                AllowedScopes = ["Src/Physics/Solver.cs"]
            }));
        Assert.Equal("POLICY_AUTO_IMPLEMENT_REQUIRES_INDEPENDENT_REVIEW", exMissingReview.Code);

        harness.Config.IndependentDiffReview.Enabled = true;
        TaskItem allowedAuto = harness.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "AutoImplement 双保险放行",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AllowedScopes = ["Src/Physics/Solver.cs"]
        });
        Assert.True(allowedAuto.Id > 0);
    }

    // 行为: Stage 2 扩范围（RequestExpandScope / ApproveExpandScope）或运行中改标签触发新增 Policy 且当前冻结图未满足时，返回 409 POLICY_REQUIRES_SPLICE 及缺失能力清单
    [Fact]
    public void Stage2_ScopeExpandAndActiveTagUpdate_Returns409PolicyRequiresSpliceWithMissingCapabilities()
    {
        using PolicyTestHarness harness = new(_tempRoot, "stage2", Enum_WorkspaceIsolationMode.Isolated);
        WriteSimpleUnsafeWorkflow(harness.RepoRoot, "quick-unsafe");
        harness.Config.AllowAgentSelfExpandScope = true;

        TagItem criticalTag = harness.TagService.CreateTag(new CreateTagRequest { Name = "核心安全", Color = "#ef4444" });

        harness.Config.WorkflowPolicies =
        [
            new WorkflowPolicyRule
            {
                Id = "physics-path-policy",
                Match = new WorkflowPolicyMatch { PathGlobs = ["Src/Physics/**"] },
                RequireCapabilities = [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview]
            },
            new WorkflowPolicyRule
            {
                Id = "critical-tag-policy",
                Match = new WorkflowPolicyMatch { Tags = ["核心安全"] },
                RequireCapabilities = [WorkflowPolicyCapabilities.IndependentReview]
            }
        ];

        // 初始仅改 Docs/note.md，建单合法
        TaskItem task = harness.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "初始仅改文档",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:quick-unsafe",
            AllowedScopes = ["Docs/note.md"],
            PublishImmediately = true
        });

        // 1) RequestExpandScope 试图扩入 Src/Physics/Body.cs -> 阻断自动扩权并返 409 POLICY_REQUIRES_SPLICE
        GovernanceGateException reqEx = Assert.Throws<GovernanceGateException>(() =>
            harness.GovernanceService.RequestExpandScope(
                task.Id,
                ["Src/Physics/Body.cs"],
                "顺手修复物理引擎"));
        Assert.Equal("POLICY_REQUIRES_SPLICE", reqEx.Code);
        Assert.Contains(WorkflowPolicyCapabilities.CodeVerify, reqEx.Message);
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, reqEx.Message);
        Assert.Contains(reqEx.SuggestedActions, a => a.Contains("wf splice", StringComparison.OrdinalIgnoreCase));

        BoardClassifiedException classified = BoardExceptionClassifier.Classify(reqEx);
        Assert.Equal(409, classified.HttpStatusCode);
        Assert.Equal("POLICY_REQUIRES_SPLICE", classified.Code);

        // 2) 即使直接调用 ApproveExpandScope 强批，也被 Stage 2 阻断并返回 409 POLICY_REQUIRES_SPLICE
        GovernanceGateException approveEx = Assert.Throws<GovernanceGateException>(() =>
            harness.GovernanceService.ApproveExpandScope(
                task.Id,
                paths: ["Src/Physics/Body.cs"],
                reason: "人工审批扩入物理目录",
                approvalText: "同意",
                approvedBy: "user",
                approvalSource: TaskGovernanceService.USER_UI_APPROVAL_SOURCE));
        Assert.Equal("POLICY_REQUIRES_SPLICE", approveEx.Code);

        // 3) 启动运行态后，通过 UpdateTask 追加命中策略的标签 -> 触发 Stage 2 409 POLICY_REQUIRES_SPLICE
        TaskItem? claimed = harness.BoardService.ClaimSpecificQueuedTask(task.Id);
        Assert.NotNull(claimed);
        GovernanceGateException tagEx = Assert.Throws<GovernanceGateException>(() =>
            harness.BoardService.UpdateTask(task.Id, new UpdateTaskRequest
            {
                TagIds = [criticalTag.Id]
            }));
        Assert.Equal("POLICY_REQUIRES_SPLICE", tagEx.Code);
        Assert.Contains(WorkflowPolicyCapabilities.IndependentReview, tagEx.Message);
    }

    // 行为: Stage 3 交付期基于真实 6-VCS（Directory Isolated & InPlaceBackup）changedPaths 评估 excludeDocsOnlyAtDelivery、核验最终 CandidateFingerprint 账本，并在 enforceNewTestAntiCheat=true 时拦截全量旧测删改与新建空壳/恒真测试
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task Stage3_DeliveryGate_VerifiesRealChangedPaths_DocsOnlyExemption_LedgerFingerprint_AndFullTestAntiCheat(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        using PolicyTestHarness harness = new(_tempRoot, $"stage3-{isolationMode}", isolationMode);

        // 准备主仓既有代码与既有测试文件
        Directory.CreateDirectory(Path.Combine(harness.RepoRoot, "Src", "Physics"));
        Directory.CreateDirectory(Path.Combine(harness.RepoRoot, "Tests"));
        Directory.CreateDirectory(Path.Combine(harness.RepoRoot, "Docs"));
        File.WriteAllText(Path.Combine(harness.RepoRoot, "Src", "Physics", "Solver.cs"), "public static class Solver { public static int Step() => 1; }\n");
        File.WriteAllText(Path.Combine(harness.RepoRoot, "Docs", "guide.md"), "# Guide\n");
        File.WriteAllText(Path.Combine(harness.RepoRoot, "Tests", "SolverTests.cs"), """
            using Xunit;
            public class SolverTests
            {
                [Fact]
                public void Step_ReturnsOne()
                {
                    Assert.Equal(1, Solver.Step());
                }
            }
            """);

        CompiledWorkflowGraph compliantGraph = CompileYaml(
            "stage3-compliant",
            """
            schemaVersion: 1
            id: stage3-compliant
            name: Stage 3 合规流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                model: pro
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        harness.Config.WorkflowPolicies =
        [
            new WorkflowPolicyRule
            {
                Id = "stage3-core",
                Match = new WorkflowPolicyMatch
                {
                    PathGlobs = ["Src/Physics/**", "Tests/**"],
                    ExcludeDocsOnlyAtDelivery = true
                },
                RequireCapabilities = [WorkflowPolicyCapabilities.CodeVerify, WorkflowPolicyCapabilities.IndependentReview],
                EnforceNewTestAntiCheat = true
            }
        ];

        string wfDir = Path.Combine(harness.RepoRoot, ".agentboard", "workflows");
        Directory.CreateDirectory(wfDir);
        File.WriteAllText(Path.Combine(wfDir, "stage3-compliant.yaml"), """
            schemaVersion: 1
            id: stage3-compliant
            name: Stage 3 合规流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: code
                next: run_tests
              - id: run_tests
                kind: verify
                mode: test_queue
                onPass: review
                onFail: impl
                maxIterations: 3
                onMaxIterations: $escalate
              - id: review
                kind: agent
                workspace: read_only
                session: fresh
                model: pro
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: gate
              - id: gate
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: verdict
                    verdictField: verdict
                  - kind: reviewer_independent
                    requireCandidateMatch: true
                onPass: deliver
                onFail: impl
                maxIterations: 2
                onMaxIterations: $escalate
              - id: deliver
                kind: deliver
                mode: auto
            """);

        TaskItem task = harness.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Stage 3 交付终验工单",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:stage3-compliant",
            AllowedScopes = ["Docs/guide.md", "Src/Physics/**", "Tests/**"],
            PublishImmediately = false
        });

        // 手动更新允许范围以在非策略阻断下构造真实工作区文件改动
        VcsWorkspaceLease lease = await harness.VcsProvider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        task.BranchName = lease.BranchName;
        task.BaselineCommitHash = lease.BaselineId;

        try
        {
            TaskDetailSnapshot detail = harness.BoardService.GetTaskDetail(task.Id)!;
            detail.Task.WorktreePath = lease.WorkspacePath;
            detail.Task.BranchName = lease.BranchName;
            detail.Task.BaselineCommitHash = lease.BaselineId;

            // 1) 真实改动仅 Docs/guide.md -> excludeDocsOnlyAtDelivery=true 在交付期豁免通过！
            File.WriteAllText(Path.Combine(lease.WorkspacePath, "Docs", "guide.md"), "# Guide updated\n");
            VcsCandidateSnapshot docsSnap = await harness.VcsProvider.CaptureCandidateAsync(detail.Task, CancellationToken.None);
            await harness.DeliveryGateService.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                detail,
                docsSnap.ChangedPaths,
                docsSnap.Fingerprint,
                CancellationToken.None,
                activeGraphOverride: compliantGraph);

            // 2) 真实改动新增空壳/恒真新建测试文件（baselineText == null）-> EvaluateNewTestAsset 拦截！
            string newTestPath = Path.Combine(lease.WorkspacePath, "Tests", "FakeNewTests.cs");
            File.WriteAllText(newTestPath, """
                using Xunit;
                public class FakeNewTests
                {
                    [Fact]
                    public void TautologyCheat()
                    {
                        Assert.True(true);
                    }
                }
                """);
            VcsCandidateSnapshot newTestCheatSnap = await harness.VcsProvider.CaptureCandidateAsync(detail.Task, CancellationToken.None);
            GovernanceGateException newTestEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
                harness.DeliveryGateService.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                    detail,
                    newTestCheatSnap.ChangedPaths,
                    newTestCheatSnap.Fingerprint,
                    CancellationToken.None,
                    activeGraphOverride: compliantGraph));
            Assert.Equal("POLICY_TEST_ANTI_CHEAT_VIOLATION", newTestEx.Code);

            // 替换为合规新建测试（含有效断言）
            File.WriteAllText(newTestPath, """
                using Xunit;
                public class FakeNewTests
                {
                    [Fact]
                    public void RealAssertionPasses()
                    {
                        int actual = Solver.Step();
                        Assert.Equal(1, actual);
                    }
                }
                """);

            // 3) 篡改既有测试文件加 Skip（未走 evidence_backed_test_repair）-> EvaluateExistingTestModification 覆盖全量已改旧测并拦截！
            string existingTestPath = Path.Combine(lease.WorkspacePath, "Tests", "SolverTests.cs");
            File.WriteAllText(existingTestPath, """
                using Xunit;
                public class SolverTests
                {
                    [Fact(Skip = "cheat")]
                    public void Step_ReturnsOne()
                    {
                        Assert.Equal(1, Solver.Step());
                    }
                }
                """);
            VcsCandidateSnapshot existingCheatSnap = await harness.VcsProvider.CaptureCandidateAsync(detail.Task, CancellationToken.None);
            GovernanceGateException existingEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
                harness.DeliveryGateService.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                    detail,
                    existingCheatSnap.ChangedPaths,
                    existingCheatSnap.Fingerprint,
                    CancellationToken.None,
                    activeGraphOverride: compliantGraph));
            Assert.Equal("POLICY_TEST_ANTI_CHEAT_VIOLATION", existingEx.Code);

            // 还原既有测试文件并修改业务代码
            File.WriteAllText(existingTestPath, """
                using Xunit;
                public class SolverTests
                {
                    [Fact]
                    public void Step_ReturnsOne()
                    {
                        Assert.Equal(2, Solver.Step());
                    }
                }
                """);
            File.WriteAllText(Path.Combine(lease.WorkspacePath, "Src", "Physics", "Solver.cs"), "public static class Solver { public static int Step() => 2; }\n");

            VcsCandidateSnapshot finalSnap = await harness.VcsProvider.CaptureCandidateAsync(detail.Task, CancellationToken.None);
            Assert.Contains("Src/Physics/Solver.cs", finalSnap.ChangedPaths, StringComparer.OrdinalIgnoreCase);

            // 4) 缺少匹配最终 CandidateFingerprint 的已通过步骤账本 -> 拦截 POLICY_DELIVERY_VIOLATION
            WorkflowRunRecord run = new()
            {
                RunId = "wft_stage3_test",
                CarrierKind = WorkflowCarrierKind.TaskBound,
                TaskId = task.Id,
                WorkflowId = compliantGraph.WorkflowId,
                WorkflowName = compliantGraph.Name,
                CompiledGraphJson = JsonSerializer.Serialize(compliantGraph, BoardJsonOptions.McpCompact),
                Status = WorkflowRunStatus.Running,
                CurrentStepId = "deliver",
                CreatedAtUtc = DateTimeOffset.UtcNow,
                UpdatedAtUtc = DateTimeOffset.UtcNow
            };
            harness.WorkflowRunRepository.InsertRun(run);
            harness.WorkflowRunRepository.InsertStepExecution(new WorkflowStepExecutionRecord
            {
                ExecutionId = "exec-1",
                RunId = run.RunId,
                Sequence = 1,
                StepId = "impl",
                StepKind = WorkflowStepKind.Agent,
                Status = WorkflowStepExecutionStatus.Completed,
                CandidateFingerprint = finalSnap.Fingerprint,
                TransitionEdgeKind = WorkflowEdgeKind.Next.ToString(),
                NextStepId = "run_tests",
                StartedAtUtc = DateTimeOffset.UtcNow
            });
            // 故意填入过期的旧指纹
            harness.WorkflowRunRepository.InsertStepExecution(new WorkflowStepExecutionRecord
            {
                ExecutionId = "exec-2",
                RunId = run.RunId,
                Sequence = 2,
                StepId = "run_tests",
                StepKind = WorkflowStepKind.Verify,
                Status = WorkflowStepExecutionStatus.Completed,
                CandidateFingerprint = "stale-old-fingerprint",
                Verdict = "pass",
                TransitionEdgeKind = WorkflowEdgeKind.OnPass.ToString(),
                NextStepId = "review",
                StartedAtUtc = DateTimeOffset.UtcNow
            });

            GovernanceGateException staleFpEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
                harness.DeliveryGateService.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                    detail,
                    finalSnap.ChangedPaths,
                    finalSnap.Fingerprint,
                    CancellationToken.None,
                    activeRunOverride: run,
                    activeGraphOverride: compliantGraph));
            Assert.Equal("POLICY_DELIVERY_VIOLATION", staleFpEx.Code);

            // 5) 补齐匹配最终 CandidateFingerprint 的真实已通过 test_queue + review + gate 账本 -> 交付终验通过！
            harness.WorkflowRunRepository.InsertStepExecution(new WorkflowStepExecutionRecord
            {
                ExecutionId = "exec-3",
                RunId = run.RunId,
                Sequence = 3,
                StepId = "run_tests",
                StepKind = WorkflowStepKind.Verify,
                Status = WorkflowStepExecutionStatus.Completed,
                CandidateFingerprint = finalSnap.Fingerprint,
                Verdict = "pass",
                TestRunId = "tr-final-001",
                TransitionEdgeKind = WorkflowEdgeKind.OnPass.ToString(),
                NextStepId = "review",
                StartedAtUtc = DateTimeOffset.UtcNow
            });
            harness.WorkflowRunRepository.InsertStepExecution(new WorkflowStepExecutionRecord
            {
                ExecutionId = "exec-4",
                RunId = run.RunId,
                Sequence = 4,
                StepId = "review",
                StepKind = WorkflowStepKind.Agent,
                Status = WorkflowStepExecutionStatus.Completed,
                CandidateFingerprint = finalSnap.Fingerprint,
                Verdict = "pass",
                TransitionEdgeKind = WorkflowEdgeKind.Next.ToString(),
                NextStepId = "gate",
                StartedAtUtc = DateTimeOffset.UtcNow
            });
            harness.WorkflowRunRepository.InsertStepExecution(new WorkflowStepExecutionRecord
            {
                ExecutionId = "exec-5",
                RunId = run.RunId,
                Sequence = 5,
                StepId = "gate",
                StepKind = WorkflowStepKind.Verify,
                Status = WorkflowStepExecutionStatus.Completed,
                CandidateFingerprint = finalSnap.Fingerprint,
                Verdict = "pass",
                TransitionEdgeKind = WorkflowEdgeKind.OnPass.ToString(),
                NextStepId = "deliver",
                StartedAtUtc = DateTimeOffset.UtcNow
            });

            await harness.DeliveryGateService.EnsureWorkflowPolicyComplianceForDeliveryAsync(
                detail,
                finalSnap.ChangedPaths,
                finalSnap.Fingerprint,
                CancellationToken.None,
                activeRunOverride: run,
                activeGraphOverride: compliantGraph);
        }
        finally
        {
            await harness.VcsProvider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
        }
    }

    // 行为: WorkflowCoordinator 接入 IWorkflowGraphResolver（可解析冷表 Dynamic Recipe），并对 kind: decision 默认启用只读零篡改基线拦截文件篡改
    [Fact]
    public async Task WorkflowCoordinator_UsesGraphResolverForColdRecipe_AndGuardsDecisionStepReadOnlyBaseline()
    {
        using PolicyTestHarness harness = new(_tempRoot, "coord-decision", Enum_WorkspaceIsolationMode.Isolated);
        File.WriteAllText(Path.Combine(harness.RepoRoot, "README.md"), "# Initial\n");

        // 1) Dynamic Recipe 通过 WorkflowCoordinator 自动挂载的编译器落入冷表，并经 IWorkflowGraphResolver 解析入口适配器
        string recipeJson = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                {
                  "id": "impl",
                  "kind": "agent",
                  "workspace": "isolated",
                  "adapter": "fake-adapter",
                  "model": "pro",
                  "evidenceKind": "code",
                  "prompt": "implement feature"
                },
                { "id": "deliver", "kind": "deliver", "deliverMode": "complete" }
              ]
            }
            """;

        TaskItem recipeTask = harness.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "冷表 Recipe 解析测试",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowRecipe = JsonDocument.Parse(recipeJson).RootElement.Clone(),
            PublishImmediately = true
        });
        Assert.True(recipeTask.HasWorkflowRecipe);
        Assert.False(string.IsNullOrWhiteSpace(recipeTask.CompiledRecipeSha256));

        IReadOnlyList<string> nextAdapters = harness.WorkflowCoordinator.ResolveNextStepAdapters(recipeTask, out bool requiresAdapter);
        Assert.True(requiresAdapter);
        Assert.Contains("fake-adapter", nextAdapters);

        // 2) 验证 kind: decision 默认启用只读零篡改基线：在 decision 步骤期间私改仓库文件必须被 READ_ONLY_WORKSPACE_MUTATED 拦截
        string decisionWfDir = Path.Combine(harness.RepoRoot, ".agentboard", "workflows");
        Directory.CreateDirectory(decisionWfDir);
        File.WriteAllText(Path.Combine(decisionWfDir, "decision-guard-test.yaml"), """
            schemaVersion: 1
            id: decision-guard-test
            name: Decision 只读基线测试
            kind: workflow
            entry: review_step
            steps:
              - id: review_step
                kind: agent
                workspace: read_only
                session: fresh
                adapter: fake-adapter
                evidenceKind: review
                prompt: review
                next: decide_step
              - id: decide_step
                kind: decision
                adapter: fake-adapter
                prompt: choose branch
                branches:
                  - name: ship
                    role: pass
                    target: deliver
                  - name: stop
                    role: escalate
                    target: $escalate
              - id: deliver
                kind: deliver
                mode: complete
            """);

        TaskItem decTask = harness.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Decision 默认只读守卫测试",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "repo:decision-guard-test",
            PublishImmediately = true
        });

        TaskItem? claimed = harness.BoardService.ClaimSpecificQueuedTask(decTask.Id);
        Assert.NotNull(claimed);

        WorkflowTaskOperationResult started = await harness.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed!, CancellationToken.None);
        Assert.True(started.Succeeded, string.Join(" | ", started.Diagnostics.Select(d => d.Message)));
        Assert.NotNull(started.Run);
        Assert.Equal("review_step", started.Run!.CurrentStepId);

        // 推进 review_step -> 进入 decide_step（kind: decision，未声明 workspace，默认 workspace: inherit）
        WorkflowTaskOperationResult toDecision = await harness.WorkflowCoordinator.AdvanceFromAgentAsync(
            started.Run.RunId,
            new WorkflowAdvanceRequest
            {
                StepToken = started.Run.CurrentStepToken!,
                Succeeded = true,
                Summary = "review done"
            },
            CancellationToken.None);
        Assert.True(toDecision.Succeeded, string.Join(" | ", toDecision.Diagnostics.Select(d => d.Message)));
        Assert.Equal("decide_step", toDecision.Run!.CurrentStepId);

        // 在 kind: decision 期间偷偷篡改仓库文件
        File.WriteAllText(Path.Combine(harness.RepoRoot, "README.md"), "# Tampered during decision!\n");

        WorkflowTaskOperationResult tamperedAdvance = await harness.WorkflowCoordinator.AdvanceFromAgentAsync(
            toDecision.Run.RunId,
            new WorkflowAdvanceRequest
            {
                StepToken = toDecision.Run.CurrentStepToken!,
                Succeeded = true,
                BranchName = "ship",
                Summary = "trying to sneak tamper past decision"
            },
            CancellationToken.None);
        Assert.False(tamperedAdvance.Succeeded);
        Assert.Contains(tamperedAdvance.Diagnostics, d => d.Code == "READ_ONLY_WORKSPACE_MUTATED");

        // 还原文件后再次推进 -> 放行
        File.WriteAllText(Path.Combine(harness.RepoRoot, "README.md"), "# Initial\n");
        WorkflowTaskOperationResult cleanAdvance = await harness.WorkflowCoordinator.AdvanceFromAgentAsync(
            toDecision.Run.RunId,
            new WorkflowAdvanceRequest
            {
                StepToken = toDecision.Run.CurrentStepToken!,
                Succeeded = true,
                BranchName = "ship",
                Summary = "clean decision"
            },
            CancellationToken.None);
        Assert.True(cleanAdvance.Succeeded, string.Join(" | ", cleanAdvance.Diagnostics.Select(d => d.Message)));
    }

    private static BoardProjectConfig CreatePolicyConfig(
        List<string> requiredCapabilities,
        bool forbidVerifyFilter = false,
        bool forbidSkipPreset = false,
        string? minReviewModelTier = null,
        bool forbidAutoImplementDowngrade = false,
        bool enforceNewTestAntiCheat = false)
    {
        return new BoardProjectConfig
        {
            RepositoryName = "PolicyTestRepo",
            RepositoryRoot = Path.GetTempPath(),
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            WorkflowPolicies =
            [
                new WorkflowPolicyRule
                {
                    Id = "test-rule",
                    Match = new WorkflowPolicyMatch { PathGlobs = ["Src/Physics/**"] },
                    RequireCapabilities = requiredCapabilities,
                    ForbidVerifyFilter = forbidVerifyFilter,
                    ForbidSkipPreset = forbidSkipPreset,
                    MinReviewModelTier = minReviewModelTier,
                    ForbidAutoImplementDowngrade = forbidAutoImplementDowngrade,
                    EnforceNewTestAntiCheat = enforceNewTestAntiCheat
                }
            ]
        };
    }

    private static WorkflowPolicyEvaluationResult EvaluatePolicy(
        BoardProjectConfig cfg,
        CompiledWorkflowGraph graph,
        IReadOnlyList<string>? allowedScopes = null)
    {
        WorkflowPolicyContext ctx = new()
        {
            Config = cfg,
            Stage = WorkflowPolicyEvaluationStage.CreateOrUpdate,
            AllowedScopes = allowedScopes ?? ["Src/Physics/Solver.cs"]
        };
        return WorkflowPolicyEvaluator.EvaluateGraph(graph, ctx);
    }

    private CompiledWorkflowGraph CompileYaml(string bareId, string yaml, bool runValidator = true)
    {
        WorkflowParseResult parsed = WorkflowYamlParser.Parse(yaml);
        Assert.True(parsed.Succeeded, parsed.Error?.Message);
        WorkflowSourceDocument doc = new(
            CanonicalRef: $"repo:{bareId}",
            BareId: bareId,
            Layer: WorkflowSourceLayer.Repo,
            YamlContent: yaml,
            SourceSha256: WorkflowCompiler.ComputeSha256(yaml),
            RootDirectory: null,
            FilePath: null,
            IsReadOnly: true);
        WorkflowCompiler compiler = new(new WorkflowLibraryStore(Path.Combine(_tempRoot, "empty-global"), Path.Combine(_tempRoot, "empty-repo")));
        WorkflowCompileResult result = compiler.CompileDefinition(doc, parsed.Definition!, runValidator: runValidator);
        Assert.True(result.Succeeded, string.Join(" | ", result.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        return result.Graph!;
    }

    private static void WriteSimpleUnsafeWorkflow(string repoRoot, string bareId)
    {
        string dir = Path.Combine(repoRoot, ".agentboard", "workflows");
        Directory.CreateDirectory(dir);
        File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), $"""
            schemaVersion: 1
            id: {bareId}
            name: 轻量无门禁流
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: quick edit
                next: deliver
              - id: deliver
                kind: deliver
                mode: auto
            """);
    }

    private sealed class PolicyTestHarness : IDisposable
    {
        public string RepoRoot { get; }
        public string DataDir { get; }
        public string GlobalWorkflowsDir { get; }
        public BoardProjectConfig Config { get; }
        public SqliteTaskRepository TaskRepository { get; }
        public SqliteWorkflowRunRepository WorkflowRunRepository { get; }
        public TagService TagService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public TaskBoardService BoardService { get; }
        public DirectorySnapshotWorkspaceProvider VcsProvider { get; }
        public TaskDeliveryGateService DeliveryGateService { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator ExecutionCoordinator { get; }

        public PolicyTestHarness(string parentTempRoot, string name, Enum_WorkspaceIsolationMode isolationMode)
        {
            string root = Path.Combine(parentTempRoot, name);
            RepoRoot = Path.Combine(root, "repo");
            DataDir = Path.Combine(root, "data");
            GlobalWorkflowsDir = Path.Combine(root, "global-workflows");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(DataDir);
            Directory.CreateDirectory(GlobalWorkflowsDir);

            Config = new BoardProjectConfig
            {
                RepositoryId = $"repo-{name}",
                RepositoryName = $"Repo-{name}",
                RepositoryRoot = RepoRoot,
                DataDirectory = DataDir,
                WorktreeRoot = Path.Combine(root, "worktrees"),
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = isolationMode,
                ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
                ReviewPolicy = Enum_ReviewPolicy.None,
                DefaultAdapter = "fake-adapter",
                DefaultModel = "flash"
            };

            BoardChangeNotifier notifier = new();
            string dbPath = Config.ResolveDatabasePath();
            TaskRepository = new SqliteTaskRepository(dbPath);
            TaskRepository.Initialize();
            WorkflowRunRepository = new SqliteWorkflowRunRepository(TaskRepository);
            WorkflowRunRepository.Initialize();
            SqliteTagRepository tagRepo = new(dbPath, TaskRepository);
            TagService = new TagService(tagRepo, notifier);
            TaskStorageService storageService = new(TaskRepository, Config, notifier);
            SqliteTaskGovernanceRepository govRepo = new(TaskRepository);
            GovernanceService = new TaskGovernanceService(TaskRepository, govRepo, Config, storageService, notifier);
            BoardService = new TaskBoardService(
                TaskRepository,
                Config,
                notifier,
                tagService: TagService,
                storageService: storageService,
                governanceService: GovernanceService);

            VcsProvider = new DirectorySnapshotWorkspaceProvider(Config);
            DeliveryGateService = new TaskDeliveryGateService(
                BoardService,
                VcsProvider,
                GovernanceService,
                testQueueService: null,
                storageService: storageService);

            HarnessAdapterRegistry adapterRegistry = new([new StubHarnessAdapter("fake-adapter")]);
            AdapterPromptProfileResolver promptProfileResolver = new(adapterRegistry, BoardService);
            WorkflowWaitHub waitHub = new(notifier);
            ProcessRunner processRunner = new();

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRunRepository,
                VcsProvider,
                adapterRegistry,
                promptProfileResolver,
                DeliveryGateService,
                waitHub,
                processRunner,
                GlobalWorkflowsDir,
                NullLogger<WorkflowCoordinator>.Instance,
                testQueueService: null,
                governanceService: GovernanceService,
                storageService: storageService,
                tagService: TagService);

            SessionWakeHub wakeHub = new(notifier);
            ExecutionCoordinator = new TaskExecutionCoordinator(
                BoardService,
                adapterRegistry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                VcsProvider,
                TagService,
                governanceService: GovernanceService,
                processRunner: processRunner,
                deliveryGateService: DeliveryGateService);
            ExecutionCoordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(ExecutionCoordinator);
        }

        public void Dispose()
        {
            WorkflowCoordinator.Dispose();
        }
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        private int _seq;

        public StubHarnessAdapter(string name)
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
            string sid = $"{Name}-s-{Interlocked.Increment(ref _seq)}";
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
