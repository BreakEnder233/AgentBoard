using System.Diagnostics;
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
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowPhase4SkillsAiPrimitivesKnowledgeTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowPhase4SkillsAiPrimitivesKnowledgeTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-p4-{Guid.NewGuid():N}");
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

    // 行为: WorkflowSkillStore 应按 5 级优先级（repo:.agentboard > repo第三方.agents/.claude > global:.agentboard > user主目录.agents/.gemini/.claude > builtin）解析技能并支持显式前缀隔离
    [Fact]
    public void WorkflowSkillStore_ResolvesFiveTierPriority_AndExplicitPrefixes_AndBuiltins()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo");
        string globalSkills = Path.Combine(_tempRoot, "global-skills");
        string userHome = Path.Combine(_tempRoot, "user-home");

        // 1. 先验证 5 套内置技能均可加载
        WorkflowSkillStore emptyDiskStore = new(globalSkills, repoRoot, userHome);
        IReadOnlyList<WorkflowSkillSummary> builtinList = emptyDiskStore.List(layerFilter: WorkflowSkillLayer.Builtin);
        string[] expectedBuiltins = ["plan-architect", "code-review", "bug-reproducer", "test-fixer", "lesson-distiller"];
        foreach (string id in expectedBuiltins)
        {
            Assert.Contains(builtinList, s => s.BareId == id && s.CanonicalRef == $"builtin:{id}" && s.IsReadOnly);
            WorkflowSkillResolveResult resolved = emptyDiskStore.ResolveSkill($"builtin:{id}");
            Assert.True(resolved.Succeeded, resolved.Error?.Message);
            Assert.NotNull(resolved.Skill);
            Assert.False(string.IsNullOrWhiteSpace(resolved.Skill!.Content));
        }

        // 2. 从低到高逐级放入同名 skill "code-review" 验证严格 5 级覆盖优先级与同级内部顺序
        // Tier 4c: ~/.claude/skills/code-review/SKILL.md
        WriteSkill(Path.Combine(userHome, ".claude", "skills"), "code-review", "UserClaude", "from-user-claude");
        WorkflowSkillResolveResult r4c = emptyDiskStore.ResolveSkill("code-review");
        Assert.True(r4c.Succeeded);
        Assert.Equal("user:code-review", r4c.Skill!.CanonicalRef);
        Assert.Equal("user:.claude/skills", r4c.Skill.DiscoverySource);
        Assert.True(r4c.Skill.IsReadOnly);

        // Tier 4b: ~/.gemini/config/skills/code-review/SKILL.md 覆盖 ~/.claude/skills
        WriteSkill(Path.Combine(userHome, ".gemini", "config", "skills"), "code-review", "UserGemini", "from-user-gemini");
        WorkflowSkillResolveResult r4b = emptyDiskStore.ResolveSkill("code-review");
        Assert.True(r4b.Succeeded);
        Assert.Equal("user:.gemini/config/skills", r4b.Skill!.DiscoverySource);

        // Tier 4a: ~/.agents/skills/code-review/SKILL.md 覆盖 ~/.gemini/config/skills
        WriteSkill(Path.Combine(userHome, ".agents", "skills"), "code-review", "UserAgents", "from-user-agents");
        WorkflowSkillResolveResult r4a = emptyDiskStore.ResolveSkill("code-review");
        Assert.True(r4a.Succeeded);
        Assert.Equal("user:.agents/skills", r4a.Skill!.DiscoverySource);
        Assert.Contains("from-user-agents", r4a.Skill.Content);

        // Tier 3: global:~/.agentboard/skills/code-review/SKILL.md 覆盖 user 主目录第三方
        WriteSkill(globalSkills, "code-review", "GlobalBoard", "from-global-board");
        WorkflowSkillResolveResult r3 = emptyDiskStore.ResolveSkill("code-review");
        Assert.True(r3.Succeeded);
        Assert.Equal("global:code-review", r3.Skill!.CanonicalRef);
        Assert.Equal("global:.agentboard/skills", r3.Skill.DiscoverySource);
        Assert.False(r3.Skill.IsReadOnly);

        // Tier 2b: <repo>/.claude/skills/code-review/SKILL.md 覆盖 global
        WriteSkill(Path.Combine(repoRoot, ".claude", "skills"), "code-review", "RepoClaude", "from-repo-claude");
        WorkflowSkillResolveResult r2b = emptyDiskStore.ResolveSkill("code-review");
        Assert.True(r2b.Succeeded);
        Assert.Equal("repo:code-review", r2b.Skill!.CanonicalRef);
        Assert.Equal("repo:.claude/skills", r2b.Skill.DiscoverySource);
        Assert.True(r2b.Skill.IsReadOnly);

        // Tier 2a: <repo>/.agents/skills/code-review/SKILL.md 覆盖 <repo>/.claude/skills
        WriteSkill(Path.Combine(repoRoot, ".agents", "skills"), "code-review", "RepoAgents", "from-repo-agents");
        WorkflowSkillResolveResult r2a = emptyDiskStore.ResolveSkill("code-review");
        Assert.True(r2a.Succeeded);
        Assert.Equal("repo:.agents/skills", r2a.Skill!.DiscoverySource);

        // Tier 1: <repo>/.agentboard/skills/code-review/SKILL.md 最高优先级
        WriteSkill(Path.Combine(repoRoot, ".agentboard", "skills"), "code-review", "RepoBoard", "from-repo-board");
        WorkflowSkillResolveResult r1 = emptyDiskStore.ResolveSkill("code-review");
        Assert.True(r1.Succeeded);
        Assert.Equal("repo:code-review", r1.Skill!.CanonicalRef);
        Assert.Equal("repo:.agentboard/skills", r1.Skill.DiscoverySource);
        Assert.False(r1.Skill.IsReadOnly);

        // 3. 验证显式前缀隔离：user: / global: / builtin: / repo:
        Assert.Equal("user:.agents/skills", emptyDiskStore.ResolveSkill("user:code-review").Skill!.DiscoverySource);
        Assert.Equal("global:.agentboard/skills", emptyDiskStore.ResolveSkill("global:code-review").Skill!.DiscoverySource);
        Assert.Equal("builtin", emptyDiskStore.ResolveSkill("builtin:code-review").Skill!.DiscoverySource);
        Assert.Equal("repo:.agentboard/skills", emptyDiskStore.ResolveSkill("repo:code-review").Skill!.DiscoverySource);

        // 4. 验证 List(includeShadowed: false vs true)
        IReadOnlyList<WorkflowSkillSummary> activeOnly = emptyDiskStore.List(includeShadowed: false);
        Assert.Single(activeOnly, s => s.BareId == "code-review");
        Assert.Equal("repo:.agentboard/skills", activeOnly.Single(s => s.BareId == "code-review").DiscoverySource);

        IReadOnlyList<WorkflowSkillSummary> withShadowed = emptyDiskStore.List(includeShadowed: true);
        Assert.True(withShadowed.Count(s => s.BareId == "code-review") >= 7);
        Assert.All(
            withShadowed.Where(s => s.BareId == "code-review" && s.DiscoverySource != "repo:.agentboard/skills"),
            s => Assert.NotNull(s.ShadowedBy));
    }

    // 行为: Skill 内容须严格字面量注入（不展开 {{...}}），图级去重冻结并计入复合 SHA-256，且注入位置在系统约束/StepToken/退出门禁之下
    [Fact]
    public void WorkflowCompilerAndPromptComposer_FreezeSkillsLiterally_DeduplicateInGraph_IncludeInSha256_AndPlaceBelowConstraints()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-literal");
        string globalSkills = Path.Combine(_tempRoot, "global-literal");
        string userHome = Path.Combine(_tempRoot, "user-literal");

        string literalBody = "示例模板代码必须原样保留：{{inputs.secret}} 与 {{steps.missing.output}} 与 {{unclosed_brace 与 {{handlebars}}。";
        WriteSkill(Path.Combine(repoRoot, ".agentboard", "skills"), "literal-sample", "Literal Sample", literalBody);

        WorkflowSkillStore skillStore = new(globalSkills, repoRoot, userHome);
        WorkflowCompiler compiler = new(skillResolver: skillStore);

        const string yaml = """
            schemaVersion: 1
            id: skill-literal-test
            name: Skill Literal Test
            entry: step_a
            inputs:
              secret:
                type: string
                default: TOP_SECRET_VALUE
            defaults:
              skills:
                - literal-sample
            steps:
              - id: step_a
                kind: agent
                skills:
                  - repo:literal-sample
                  - builtin:code-review
                prompt: "正常提示词模板：{{inputs.secret}}"
                outputs:
                  - path: report.md
                    required: true
                exitConditions:
                  checks:
                    - kind: required_outputs
                next: step_b
              - id: step_b
                kind: agent
                skills:
                  - builtin:code-review
                prompt: "步骤 B"
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;

        WorkflowCompileResult compiled1 = compiler.CompileFromYaml(yaml);
        Assert.True(compiled1.Succeeded, string.Join("; ", compiled1.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        CompiledWorkflowGraph graph1 = compiled1.Graph!;

        // 图级按 canonicalRef 去重冻结（仅 2 个唯一 Skill）
        Assert.Equal(2, graph1.Skills.Count);
        Assert.True(graph1.Skills.ContainsKey("repo:literal-sample"));
        Assert.True(graph1.Skills.ContainsKey("builtin:code-review"));

        // step_a 同时继承 defaults 的 literal-sample 和显式 repo:literal-sample，须去重为 1 次
        CompiledWorkflowStep stepA = graph1.GetStepRequired("step_a");
        Assert.Equal(["repo:literal-sample", "builtin:code-review"], stepA.SkillRefs);

        // 组装提示词：验证主 Prompt 正常展开 {{inputs.secret}}，但 Skill 块内 {{inputs.secret}} / {{unclosed_brace 原样保留！
        WorkflowRuntimeEngine engine = new();
        WorkflowStartResult started = engine.StartRun(graph1, new WorkflowStartOptions
        {
            CarrierKind = WorkflowCarrierKind.SessionLocal
        });
        Assert.True(started.Succeeded);

        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(started.Run!, graph1, stepA);
        Assert.Contains("正常提示词模板：TOP_SECRET_VALUE", composed.FullPrompt);
        Assert.Contains("{{inputs.secret}}", composed.FullPrompt);
        Assert.Contains("{{steps.missing.output}}", composed.FullPrompt);
        Assert.Contains("{{unclosed_brace", composed.FullPrompt);
        Assert.Equal(["repo:literal-sample", "builtin:code-review"], composed.SkillsUsed);

        // 验证 Prefix Cache 分层顺序：
        // 1) StablePrefix 含防覆盖声明与 defaults.skills（literal-sample），位于 StepToken 之前
        Assert.Contains("工作流稳定上下文前缀", composed.StablePrefix);
        Assert.Contains("repo:literal-sample", composed.StablePrefix);
        Assert.Contains("{{inputs.secret}}", composed.StablePrefix);
        // 2) VolatileStepPrompt 含步级独有 Skill（builtin:code-review），严格位于 StepToken / 期望产物 / 退出门禁之下
        int idxStable = composed.FullPrompt.IndexOf("工作流稳定上下文前缀", StringComparison.Ordinal);
        int idxToken = composed.FullPrompt.IndexOf("StepToken", StringComparison.Ordinal);
        int idxOutputs = composed.FullPrompt.IndexOf("期望产物", StringComparison.Ordinal);
        int idxExit = composed.FullPrompt.IndexOf("### 退出门禁（", StringComparison.Ordinal);
        int idxStepSkills = composed.FullPrompt.IndexOf("挂载领域技能", StringComparison.Ordinal);
        Assert.True(idxStable >= 0 && idxToken > idxStable && idxOutputs > idxToken && idxExit > idxOutputs && idxStepSkills > idxExit);
        Assert.Contains("builtin:code-review", composed.VolatileStepPrompt);
        Assert.DoesNotContain("repo:literal-sample", composed.VolatileStepPrompt);

        // 修改 Skill 文件内容后重新编译，复合 SHA-256 必须改变
        WriteSkill(Path.Combine(repoRoot, ".agentboard", "skills"), "literal-sample", "Literal Sample", literalBody + " v2");
        WorkflowCompileResult compiled2 = compiler.CompileFromYaml(yaml);
        Assert.True(compiled2.Succeeded);
        Assert.NotEqual(graph1.SourceSha256, compiled2.Graph!.SourceSha256);
    }

    // 行为: Skill 必须强制拦截符号链接逃逸、单文件超 32KB、单步总超 64KB、单步超 5 个与非 AI 步骤挂载
    [Fact]
    public void WorkflowSkillStoreAndCompiler_EnforceSymlinkEscape_AndSizeAndCountLimits()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-limits");
        string globalSkills = Path.Combine(_tempRoot, "global-limits");
        string userHome = Path.Combine(_tempRoot, "user-limits");
        string outsideDir = Path.Combine(_tempRoot, "outside-secret");
        Directory.CreateDirectory(outsideDir);
        File.WriteAllText(Path.Combine(outsideDir, "SKILL.md"), "---\nname: Escaped\n---\nSecret outside root", Encoding.UTF8);

        string repoSkillRoot = Path.Combine(repoRoot, ".agentboard", "skills");
        Directory.CreateDirectory(repoSkillRoot);

        // 1. 防符号链接/目录联接逃逸（Windows 下目录联接 mklink /J 无需管理员权限）
        string escapedSkillDir = Path.Combine(repoSkillRoot, "escaped-link");
        bool linkCreated = TryCreateDirectoryLink(escapedSkillDir, outsideDir);
        if (linkCreated)
        {
            // 即使在低优先级 builtin/global 存在同名文件，命中逃逸链接也必须硬拒绝而不可静默降级
            WriteSkill(globalSkills, "escaped-link", "LegitGlobal", "safe");
            WorkflowSkillStore linkStore = new(globalSkills, repoRoot, userHome);
            WorkflowSkillResolveResult linkRes = linkStore.ResolveSkill("escaped-link");
            Assert.False(linkRes.Succeeded);
            Assert.Equal("SKILL_SANDBOX_VIOLATION", linkRes.Error?.Code);
        }

        // 2. 单 Skill 超过 32 KB 被拒（且不静默降级至低优先级）
        string oversized = new('A', WorkflowLimits.MaxSkillBytes + 100);
        WriteSkill(repoSkillRoot, "too-big", "TooBig", oversized);
        WriteSkill(globalSkills, "too-big", "SmallFallback", "small");
        WorkflowSkillStore store = new(globalSkills, repoRoot, userHome);
        WorkflowSkillResolveResult bigRes = store.ResolveSkill("too-big");
        Assert.False(bigRes.Succeeded);
        Assert.Equal("SKILL_TOO_LARGE", bigRes.Error?.Code);

        // 3. 单步总大小超过 64 KB（3 个各 24 KB = 72 KB > 64 KB）被拒
        string medium = new('B', 24 * 1024);
        WriteSkill(repoSkillRoot, "med-1", "Med1", medium);
        WriteSkill(repoSkillRoot, "med-2", "Med2", medium);
        WriteSkill(repoSkillRoot, "med-3", "Med3", medium);
        WorkflowCompiler compiler = new(skillResolver: store);
        const string totalTooBigYaml = """
            schemaVersion: 1
            id: total-too-big
            entry: work
            steps:
              - id: work
                kind: agent
                skills: [med-1, med-2, med-3]
                prompt: "work"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult totalRes = compiler.CompileFromYaml(totalTooBigYaml);
        Assert.False(totalRes.Succeeded);
        Assert.Contains(totalRes.Diagnostics, d => d.Code == "SKILL_TOTAL_SIZE_EXCEEDED");

        // 4. 单步超过 8 个 Skill（WorkflowLimits.MaxSkillsPerStep）被拒（defaults 2 + step 7 = 9）
        for (int i = 1; i <= 9; i++)
        {
            WriteSkill(repoSkillRoot, $"s{i}", $"S{i}", $"body {i}");
        }
        const string tooManyYaml = """
            schemaVersion: 1
            id: too-many-skills
            entry: work
            defaults:
              skills: [s1, s2]
            steps:
              - id: work
                kind: agent
                skills: [s3, s4, s5, s6, s7, s8, s9]
                prompt: "work"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowCompileResult countRes = compiler.CompileFromYaml(tooManyYaml);
        Assert.False(countRes.Succeeded);
        Assert.Contains(countRes.Diagnostics, d => d.Code == "SKILL_COUNT_EXCEEDED");

        // 5. 非 AI 步骤（deliver）禁止声明 skills
        const string badKindYaml = """
            schemaVersion: 1
            id: bad-kind-skills
            entry: work
            steps:
              - id: work
                kind: agent
                prompt: "work"
                next: done
              - id: done
                kind: deliver
                mode: complete
                skills: [s1]
            """;
        WorkflowCompileResult badKindRes = compiler.CompileFromYaml(badKindYaml);
        Assert.False(badKindRes.Succeeded);
        Assert.Contains(badKindRes.Diagnostics, d => d.Code == "SKILLS_STEP_KIND_FORBIDDEN");
    }

    // 行为: describe_schema 应返回紧凑权威元数据（含全部原语/模板/Skill/模型档位/预设），simulate 应零副作用干跑演练循环、when跳过与路由且绝不泄露 ApprovalNonce
    [Fact]
    public void WorkflowSchemaDescriber_AndSimulator_WorkWithoutSideEffects_AndNeverLeakNonce()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-sim");
        string globalWf = Path.Combine(_tempRoot, "global-sim", "workflows");
        string userHome = Path.Combine(_tempRoot, "user-sim");
        Directory.CreateDirectory(repoRoot);
        WriteSkill(Path.Combine(repoRoot, ".agentboard", "skills"), "domain-rule", "Domain Rule", "Always check invariants.");

        WorkflowSkillStore skillStore = new(Path.Combine(_tempRoot, "global-sim", "skills"), repoRoot, userHome);
        WorkflowLibraryStore library = new(globalWf, repoRoot, skillStore: skillStore);

        // 1. describe_schema 紧凑性与权威内容验证
        WorkflowSchemaDescription schema = WorkflowSchemaDescriber.Describe(new WorkflowSchemaContext
        {
            Library = library,
            SkillStore = skillStore,
            RepoId = "repo-sim",
            ModelTiers = new Dictionary<string, WorkflowSchemaModelTier>
            {
                ["lite"] = new("antigravity", "gemini-flash-lite"),
                ["flash"] = new("antigravity", "gemini-flash"),
                ["pro"] = new("antigravity", "gemini-pro")
            },
            AvailableAdapters = ["antigravity", "codex"],
            VerifyPresets = ["default", "fast"],
            CheckPresets = [new WorkflowSchemaCheckPreset("lint", "Run lint checks", 60)]
        });

        string schemaJson = JsonSerializer.Serialize(schema, BoardJsonOptions.McpCompact);
        int schemaBytes = Encoding.UTF8.GetByteCount(schemaJson);
        Assert.True(schemaBytes < 12 * 1024, $"describe_schema 体积 {schemaBytes} 字节过大，应保持紧凑。");
        Assert.Equal(16, schema.BuiltinTemplates.Count);
        Assert.Contains(schema.Enums["governanceBridge"], v => v == "record_lesson");
        Assert.Equal(9, schema.ExitConditionPrimitives.Count);
        Assert.Contains(schema.AvailableSkills, s => s.Ref == "repo:domain-rule");
        Assert.Contains(schema.AvailableSkills, s => s.Ref == "builtin:lesson-distiller");
        Assert.Single(schema.CheckPresets, p => p.Name == "lint");

        // 2. simulate：含 when 跳过、审批、验证失败循环触发 maxIterations -> $escalate
        const string simYaml = """
            schemaVersion: 1
            id: sim-loop-test
            name: Simulation Loop Test
            entry: optional_plan
            inputs:
              skipPlan:
                type: string
                default: "true"
              devModel:
                type: string
                default: flash
            steps:
              - id: optional_plan
                kind: agent
                when: "{{inputs.skipPlan}} != 'true'"
                model: pro
                prompt: "plan"
                next: approve_plan
              - id: approve_plan
                kind: approval
                onApprove: implement
                onReject: $fail
              - id: implement
                kind: agent
                model: "{{inputs.devModel}}"
                skills: [domain-rule, builtin:test-fixer]
                prompt: "code"
                next: verify_code
              - id: verify_code
                kind: verify
                mode: check
                check:
                  expression: "true"
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: done
                onFail: implement
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowCompileResult compiled = library.ValidateYaml(simYaml, "sim-loop-test");
        Assert.True(compiled.Succeeded, string.Join("; ", compiled.Diagnostics.Select(d => d.Message)));

        // Case A: verify_code 持续失败，第 2 次触发 maxIterations -> Escalated；optional_plan 被 when 跳过
        WorkflowSimulationResult simEsc = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = compiled.Graph!,
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            Inputs = new Dictionary<string, string> { ["skipPlan"] = "true", ["devModel"] = "flash" },
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>
            {
                ["verify_code"] = [new WorkflowScriptedOutcome { Succeeded = false, Verdict = "fail" }]
            },
            StepRoutingResolver = (step, adapter, model) => new WorkflowSimulatedRouting(
                step.Id, step.Kind, adapter ?? "antigravity", model == "flash" ? "gemini-flash" : model, [.. step.SkillRefs])
        });

        Assert.True(simEsc.Succeeded);
        Assert.Equal(WorkflowRunStatus.Escalated, simEsc.FinalStatus);
        Assert.Single(simEsc.LoopTriggers);
        Assert.Equal("verify_code", simEsc.LoopTriggers[0].StepId);
        Assert.Equal("$escalate", simEsc.LoopTriggers[0].RedirectedTo);
        Assert.Equal(WorkflowStepExecutionStatus.Skipped, simEsc.Steps[0].Status);
        Assert.False(simEsc.Steps[0].WhenEvaluatedTo);
        Assert.Contains(simEsc.ResolvedRouting, r => r.StepId == "implement" && r.Model == "gemini-flash");
        Assert.Contains(simEsc.Steps, s => s.StepId == "implement" && s.SkillsUsed.Contains("repo:domain-rule"));

        // 严禁在 simulate 结果中泄露 approvalNonce 或 stepToken
        string simJson = JsonSerializer.Serialize(simEsc, BoardJsonOptions.McpCompact);
        Assert.DoesNotContain("approvalNonce", simJson, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("stepToken", simJson, StringComparison.OrdinalIgnoreCase);

        // Case B: verify_code 第 1 次失败、第 2 次通过 -> Completed
        WorkflowSimulationResult simOk = WorkflowSimulator.Simulate(new WorkflowSimulationRequest
        {
            Graph = compiled.Graph!,
            CarrierKind = WorkflowCarrierKind.SessionLocal,
            Inputs = new Dictionary<string, string> { ["skipPlan"] = "false" },
            ScriptedOutcomes = new Dictionary<string, IReadOnlyList<WorkflowScriptedOutcome>>
            {
                ["verify_code"] =
                [
                    new WorkflowScriptedOutcome { Succeeded = false, Verdict = "fail" },
                    new WorkflowScriptedOutcome { Succeeded = true, Verdict = "pass" }
                ]
            }
        });
        Assert.True(simOk.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, simOk.FinalStatus);
        Assert.Empty(simOk.LoopTriggers);
        Assert.Equal(WorkflowStepExecutionStatus.Completed, simOk.Steps[0].Status);
    }

    // 行为: WorkflowTraceExporter 须补齐步骤执行模型/耗时/Token/Skill/拒绝次数，WorkflowAnalyticsAggregator 须准确聚合多运行步骤与分模型统计
    [Fact]
    public void WorkflowTraceExporter_AndAnalyticsAggregator_ReportDetailedMetricsAndModelUsage()
    {
        WorkflowCompiler compiler = new();
        const string yaml = """
            schemaVersion: 1
            id: metrics-demo
            name: Metrics Demo
            entry: dev
            steps:
              - id: dev
                kind: agent
                skills: [builtin:bug-reproducer]
                prompt: "fix"
                next: verify
              - id: verify
                kind: verify
                mode: check
                check:
                  expression: "true"
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: done
                onFail: dev
              - id: done
                kind: deliver
                mode: complete
            """;
        CompiledWorkflowGraph graph = compiler.CompileFromYaml(yaml, "global:metrics-demo").Graph!;
        string graphJson = JsonSerializer.Serialize(graph, BoardJsonOptions.McpCompact);

        DateTimeOffset t0 = new(2026, 12, 20, 10, 0, 0, TimeSpan.Zero);

        // Run 1: dev -> verify(fail) -> dev -> verify(pass) -> done(Completed)
        WorkflowRunRecord run1 = new()
        {
            RunId = "wft_run1",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            WorkflowId = "global:metrics-demo",
            WorkflowName = "Metrics Demo",
            CompiledGraphJson = graphJson,
            Status = WorkflowRunStatus.Completed,
            CreatedAtUtc = t0,
            CompletedAtUtc = t0.AddSeconds(30)
        };
        List<WorkflowStepExecutionRecord> execs1 =
        [
            new()
            {
                ExecutionId = "ex1", RunId = "wft_run1", Sequence = 1, StepId = "dev", StepKind = WorkflowStepKind.Agent,
                GlobalAttempt = 1, LoopIteration = 0, Status = WorkflowStepExecutionStatus.Completed,
                AdapterName = "antigravity", Model = "gemini-flash", Verdict = "pass", NextStepId = "verify", TransitionEdgeKind = "Next",
                InputTokens = 1000, OutputTokens = 300, CachedTokens = 200, EstimatedCostUsd = 0.01m, AdvanceRejectionCount = 1,
                StartedAtUtc = t0, EndedAtUtc = t0.AddSeconds(10)
            },
            new()
            {
                ExecutionId = "ex2", RunId = "wft_run1", Sequence = 2, StepId = "verify", StepKind = WorkflowStepKind.Verify,
                GlobalAttempt = 1, LoopIteration = 1, Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "fail", NextStepId = "dev", TransitionEdgeKind = "OnFail",
                StartedAtUtc = t0.AddSeconds(10), EndedAtUtc = t0.AddSeconds(14)
            },
            new()
            {
                ExecutionId = "ex3", RunId = "wft_run1", Sequence = 3, StepId = "dev", StepKind = WorkflowStepKind.Agent,
                GlobalAttempt = 2, LoopIteration = 0, Status = WorkflowStepExecutionStatus.Completed,
                AdapterName = "antigravity", Model = "gemini-pro", Verdict = "pass", NextStepId = "verify", TransitionEdgeKind = "Next",
                InputTokens = 2000, OutputTokens = 500, CachedTokens = 400, EstimatedCostUsd = 0.05m, AdvanceRejectionCount = 0,
                StartedAtUtc = t0.AddSeconds(14), EndedAtUtc = t0.AddSeconds(26)
            },
            new()
            {
                ExecutionId = "ex4", RunId = "wft_run1", Sequence = 4, StepId = "verify", StepKind = WorkflowStepKind.Verify,
                GlobalAttempt = 2, LoopIteration = 1, Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "pass", NextStepId = "done", TransitionEdgeKind = "OnPass",
                StartedAtUtc = t0.AddSeconds(26), EndedAtUtc = t0.AddSeconds(30)
            }
        ];

        // Run 2: dev -> verify(OnMaxIterations -> $escalate)
        WorkflowRunRecord run2 = new()
        {
            RunId = "wft_run2",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            WorkflowId = "global:metrics-demo",
            WorkflowName = "Metrics Demo",
            CompiledGraphJson = graphJson,
            Status = WorkflowRunStatus.Escalated,
            CreatedAtUtc = t0.AddMinutes(5),
            CompletedAtUtc = t0.AddMinutes(5).AddSeconds(20)
        };
        List<WorkflowStepExecutionRecord> execs2 =
        [
            new()
            {
                ExecutionId = "ex5", RunId = "wft_run2", Sequence = 1, StepId = "dev", StepKind = WorkflowStepKind.Agent,
                GlobalAttempt = 1, LoopIteration = 0, Status = WorkflowStepExecutionStatus.Completed,
                AdapterName = "antigravity", Model = "gemini-flash", Verdict = "pass", NextStepId = "verify", TransitionEdgeKind = "Next",
                InputTokens = 1500, OutputTokens = 400, CachedTokens = 100, EstimatedCostUsd = 0.02m,
                StartedAtUtc = t0.AddMinutes(5), EndedAtUtc = t0.AddMinutes(5).AddSeconds(12)
            },
            new()
            {
                ExecutionId = "ex6", RunId = "wft_run2", Sequence = 2, StepId = "verify", StepKind = WorkflowStepKind.Verify,
                GlobalAttempt = 1, LoopIteration = 2, Status = WorkflowStepExecutionStatus.Completed,
                Verdict = "fail", NextStepId = "$escalate", TransitionEdgeKind = "OnMaxIterations",
                StartedAtUtc = t0.AddMinutes(5).AddSeconds(12), EndedAtUtc = t0.AddMinutes(5).AddSeconds(20)
            }
        ];

        // 1. 验证增强后的 WorkflowTraceExporter 字段
        WorkflowTraceResult trace = WorkflowTraceExporter.Export(new WorkflowTraceExportInput
        {
            WorkflowRun = run1,
            StepExecutions = execs1
        });
        WorkflowTraceStepExecution firstStep = trace.WorkflowStepExecutions[0];
        Assert.Equal("antigravity", firstStep.AdapterName);
        Assert.Equal("gemini-flash", firstStep.Model);
        Assert.Equal(10d, firstStep.DurationSeconds);
        Assert.Equal(1000, firstStep.InputTokens);
        Assert.Equal(300, firstStep.OutputTokens);
        Assert.Equal(200, firstStep.CachedTokens);
        Assert.Equal(0.01m, firstStep.EstimatedCostUsd);
        Assert.Equal(1, firstStep.AdvanceRejectionCount);
        Assert.Equal(["builtin:bug-reproducer"], firstStep.SkillsUsed);

        // 2. 验证 WorkflowAnalyticsAggregator 多运行聚合统计
        WorkflowAnalyticsResult analytics = WorkflowAnalyticsAggregator.Aggregate(
            [new(run1, execs1), new(run2, execs2)],
            workflowIdFilter: "metrics-demo");

        Assert.Equal(2, analytics.TotalRuns);
        Assert.Equal(1, analytics.CompletedRuns);
        Assert.Equal(1, analytics.EscalatedRuns);
        Assert.Equal(0.5, analytics.CompletionRate);
        Assert.Equal(0.5, analytics.EscalationRate);
        Assert.Equal(25d, analytics.AverageDurationSeconds);
        Assert.Equal(4500, analytics.TotalInputTokens);
        Assert.Equal(1200, analytics.TotalOutputTokens);
        Assert.Equal(700, analytics.TotalCachedTokens);
        Assert.Equal(0.08m, analytics.TotalEstimatedCostUsd);

        WorkflowStepAnalytics devStats = analytics.Steps.Single(s => s.StepId == "dev");
        Assert.Equal(2, devStats.RunCount);
        Assert.Equal(3, devStats.ExecutionCount);
        Assert.Equal(1.5, devStats.AverageAttempts);
        Assert.Equal(1.0, devStats.PassRate);
        Assert.Equal(1, devStats.TotalAdvanceRejections);

        WorkflowStepAnalytics verifyStats = analytics.Steps.Single(s => s.StepId == "verify");
        Assert.Equal(2, verifyStats.RunCount);
        Assert.Equal(3, verifyStats.ExecutionCount);
        Assert.Equal(1, verifyStats.PassCount);
        Assert.Equal(1, verifyStats.MaxIterationsHitCount);
        Assert.Equal(1, verifyStats.EscalationCount);
        Assert.Equal(0.5, verifyStats.EscalationRate);
        Assert.Equal(1.0, verifyStats.LoopTriggerRate);

        Assert.Equal(2, analytics.ModelUsage.Count);
        WorkflowModelUsageSummary flashUsage = analytics.ModelUsage.Single(m => m.Model == "gemini-flash");
        Assert.Equal(2500, flashUsage.InputTokens);
        Assert.Equal(700, flashUsage.OutputTokens);
        Assert.Equal(0.03m, flashUsage.EstimatedCostUsd);
    }

    // 行为: governanceBridge=record_lesson 应写入 RepoLessons，终态工作流运行摘要应索引至 TaskKnowledgeFts（不写入 RepoLessons），knowledge 配置应按预算检索并字面量注入提示词
    [Fact]
    public async Task BidirectionalKnowledgeLoop_RecordLesson_TerminalFtsIndex_AndBudgetedInjection()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-knowledge");
        string dataDir = Path.Combine(_tempRoot, "data-knowledge");
        string globalWfRoot = Path.Combine(_tempRoot, "global-knowledge", "workflows");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(globalWfRoot);

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-knowledge-test",
            RepositoryName = "knowledge-test",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            BaseBranch = "main",
            DefaultAdapter = "fake",
            DefaultModel = "fake-default",
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireTestBeforeSubmit = false
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        SqliteWorkflowRunRepository wfRepo = new(taskRepo);
        wfRepo.Initialize();

        BoardChangeNotifier notifier = new();
        TaskStorageService storage = new(taskRepo, config, notifier);
        RepoKnowledgeService knowledgeService = new(taskRepo, taskRepo, govRepo, storage, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, storageService: storage);
        TaskGovernanceService govService = new(taskRepo, govRepo, config, storage, notifier);
        FakeVcsProvider vcs = new(repoRoot);
        FakeHarnessAdapter adapter = new("fake");
        HarnessAdapterRegistry registry = new([adapter]);
        AdapterPromptProfileResolver profileResolver = new(registry, board);
        TaskDeliveryGateService gateService = new(board, vcs, govService, testQueueService: null, storageService: storage, knowledgeService: knowledgeService);
        ProcessRunner processRunner = new();
        TaskMessageService msgService = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskExecutionCoordinator taskCoordinator = new(
            board,
            gitManager: null!,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            tagService: null,
            collaborationWaitHub: new CollaborationWaitHub(board, msgService, notifier),
            mergeWaitHub: new MergeWaitHub(board, notifier),
            messageService: msgService,
            mergeProgressObserver: null,
            promptProfileResolver: profileResolver,
            vcsProvider: vcs,
            governanceService: govService,
            processRunner: processRunner,
            deliveryGateService: gateService);
        WorkflowCoordinator coordinator = new(
            board,
            wfRepo,
            vcs,
            registry,
            profileResolver,
            gateService,
            new WorkflowWaitHub(notifier),
            processRunner,
            globalWfRoot,
            NullLogger<WorkflowCoordinator>.Instance,
            governanceService: govService,
            storageService: storage,
            knowledgeService: knowledgeService);
        taskCoordinator.AttachWorkflowCoordinator(coordinator);
        coordinator.AttachTaskCoordinator(taskCoordinator);

        // 预先写入两条历史教训：一条精准短教训（含 {{inputs.doNotExpand}} 字面量），一条较长多词教训用于验证 maxBytes 预算截断
        string longWords = string.Join(' ', Enumerable.Repeat("sqlite transaction note detail", 35));
        knowledgeService.RecordLesson(new RecordRepoLessonRequest
        {
            Category = "concurrency",
            Title = "SQLite 事务超长复盘补充",
            Content = $"超长补充说明：{longWords}",
            Tags = ["extra"]
        });
        knowledgeService.RecordLesson(new RecordRepoLessonRequest
        {
            Category = "concurrency",
            Title = "SQLite 锁序规范",
            Content = "SQLite 单向锁序 TaskBoardService._mutationLock -> Repository._syncRoot，切勿在事务内调用外部 HTTP。示例 {{inputs.doNotExpand}}。",
            Tags = ["sqlite", "lock"]
        });

        // 写入带 knowledge 注入（maxBytes=420）与 governanceBridge: record_lesson 的工作流
        const string wfYaml = """
            schemaVersion: 1
            id: knowledge-loop
            name: Knowledge Loop Workflow
            entry: investigate
            defaults:
              knowledge:
                enabled: true
                sourceKind: lesson
                maxItems: 5
                maxBytes: 420
                query: "SQLite lock"
            steps:
              - id: investigate
                kind: agent
                workspace: read_only
                prompt: "调查 SQLite 锁序问题"
                next: distill
              - id: distill
                kind: agent
                workspace: read_only
                knowledge:
                  enabled: false
                skills: [builtin:lesson-distiller]
                governanceBridge: record_lesson
                prompt: "提炼长期教训"
                next: finish
              - id: finish
                kind: deliver
                mode: complete
                summaryTemplate: "完成 SQLite 锁序排查与经验闭环沉淀"
            """;
        File.WriteAllText(Path.Combine(globalWfRoot, "knowledge-loop.yaml"), wfYaml, Encoding.UTF8);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "SQLite 排查任务",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "global:knowledge-loop",
            PublishImmediately = true
        });

        // 1. 认领并启动工作流，验证 investigate 步骤注入了预算受限的 Knowledge，且 {{inputs.doNotExpand}} 字面量未误展开
        TaskItem? claimedTask = board.TryClaimNextQueuedTask();
        Assert.NotNull(claimedTask);
        WorkflowTaskOperationResult started = await coordinator.DispatchClaimedWorkflowTaskAsync(claimedTask!, CancellationToken.None);
        Assert.True(started.Succeeded, string.Join("; ", started.Diagnostics.Select(d => d.Message)));
        Assert.NotNull(started.CurrentPrompt);
        Assert.True(started.CurrentPrompt!.InjectedKnowledgeCount >= 1);
        Assert.Contains("仓库相关历史经验", started.CurrentPrompt.FullPrompt);
        Assert.Contains("SQLite 锁序规范", started.CurrentPrompt.FullPrompt);
        Assert.Contains("{{inputs.doNotExpand}}", started.CurrentPrompt.FullPrompt);
        // 预算 maxBytes=420 应严格限制知识区字节数
        (string budgetedMd, int budgetedCount) = WorkflowPromptComposer.FormatKnowledgeWithinBudget(
            [
                new WorkflowInjectedKnowledgeItem("lesson", "lesson:1", "SQLite 锁序规范", "short"),
                new WorkflowInjectedKnowledgeItem("lesson", "lesson:2", "SQLite 事务超长复盘补充", longWords)
            ],
            maxBytes: 300);
        Assert.True(budgetedCount >= 1);
        Assert.True(Encoding.UTF8.GetByteCount(budgetedMd) <= 300);

        // 2. 推进 investigate -> distill（验证 step 级 knowledge.enabled=false 覆盖关闭了继承注入）
        WorkflowTaskOperationResult adv1 = await coordinator.AdvanceFromAgentAsync(
            started.Run!.RunId,
            new WorkflowAdvanceRequest
            {
                StepToken = started.Run.CurrentStepToken!,
                Summary = "定位了锁序根因"
            },
            CancellationToken.None);
        Assert.True(adv1.Succeeded, string.Join("; ", adv1.Diagnostics.Select(d => d.Message)));
        Assert.Equal("distill", adv1.Run!.CurrentStepId);
        Assert.Equal(0, adv1.CurrentPrompt!.InjectedKnowledgeCount);
        Assert.DoesNotContain("仓库相关历史经验", adv1.CurrentPrompt.FullPrompt);
        Assert.Equal(["builtin:lesson-distiller"], adv1.CurrentPrompt.SkillsUsed);

        // 3. 推进 distill（触发 governanceBridge: record_lesson）-> 自动完成 deliver(complete)
        int lessonsBefore = knowledgeService.ListLessons().Count;
        WorkflowTaskOperationResult adv2 = await coordinator.AdvanceFromAgentAsync(
            adv1.Run.RunId,
            new WorkflowAdvanceRequest
            {
                StepToken = adv1.Run.CurrentStepToken!,
                Summary = "已提炼复盘教训",
                Fields = new Dictionary<string, string>
                {
                    ["title"] = "工作流桥接沉淀：禁止持锁等待外部适配器",
                    ["category"] = "workflow-concurrency",
                    ["tags"] = "workflow,lock,best-practice",
                    ["content"] = "采集会话 Token 用量必须在进入单事务前限时执行，避免阻塞仓库写锁。"
                }
            },
            CancellationToken.None);
        Assert.True(adv2.Succeeded, string.Join("; ", adv2.Diagnostics.Select(d => d.Message)));
        Assert.Equal(WorkflowRunStatus.Completed, adv2.Run!.Status);

        // 验证 RepoLessons 恰好新增 1 条教训（终态工作流运行摘要不会多写入 RepoLessons！）
        IReadOnlyList<RepoLesson> lessonsAfter = knowledgeService.ListLessons();
        Assert.Equal(lessonsBefore + 1, lessonsAfter.Count);
        RepoLesson recorded = lessonsAfter.First();
        Assert.Equal("工作流桥接沉淀：禁止持锁等待外部适配器", recorded.Title);
        Assert.Equal("workflow-concurrency", recorded.Category);
        Assert.Equal(task.Id, recorded.SourceTaskId);
        Assert.Contains("workflow:knowledge-loop", recorded.Tags);

        // 验证终态工作流运行摘要已索引进 TaskKnowledgeFts（sourceKind = "workflow"）
        KnowledgeSearchResult wfFts = knowledgeService.Search("经验闭环沉淀", sourceKind: "workflow");
        Assert.True(wfFts.TotalHits >= 1);
        Assert.Contains(wfFts.Hits, h => h.SourceKind == "workflow" && h.SourceId == $"workflow:{adv2.Run.RunId}");
    }

    // 行为: MCP board_manage_workflows 应支持 list_skills / describe_schema / simulate / analytics 且在零仓库模式可用
    [Fact]
    public async Task McpBoardManageWorkflows_SupportsListSkills_DescribeSchema_Simulate_AndAnalytics()
    {
        string userHome = Path.Combine(_tempRoot, "mcp-user-home");
        Directory.CreateDirectory(userHome);
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new FakeHarnessAdapter("antigravity")]);
        BoardLogStore logStore = new(Path.Combine(userHome, "server-logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager repoManager = new(
            userConfigStore,
            notifier,
            registry,
            new ProcessRunner(),
            logStore,
            NullLoggerFactory.Instance);
        SessionLocalWorkflowService sessionService = new(userConfigStore, notifier, adapterRegistry: registry);
        BoardMcpWorkflowHandler handler = new(repoManager, sessionService);

        // 1. list_skills
        object listSkillsObj = await handler.HandleManageWorkflowsAsync(
            JsonDocument.Parse("""{"action":"list_skills","layer":"builtin"}""").RootElement,
            repoSelector: null,
            CancellationToken.None);
        using JsonDocument skillsDoc = JsonDocument.Parse(JsonSerializer.Serialize(listSkillsObj, BoardJsonOptions.McpCompact));
        Assert.Equal(5, skillsDoc.RootElement.GetProperty("skills").GetArrayLength());

        // 2. describe_schema
        object schemaObj = await handler.HandleManageWorkflowsAsync(
            JsonDocument.Parse("""{"action":"describe_schema"}""").RootElement,
            repoSelector: null,
            CancellationToken.None);
        using JsonDocument schemaDoc = JsonDocument.Parse(JsonSerializer.Serialize(schemaObj, BoardJsonOptions.McpCompact));
        Assert.Equal(1, schemaDoc.RootElement.GetProperty("schemaVersion").GetInt32());
        Assert.True(schemaDoc.RootElement.GetProperty("builtinTemplates").GetArrayLength() >= 9);

        // 3. simulate（验证零副作用：sessionService 运行数保持为 0）
        const string simpleYaml = """
            schemaVersion: 1
            id: mcp-sim
            name: MCP Sim
            entry: work
            steps:
              - id: work
                kind: agent
                skills: [builtin:plan-architect]
                prompt: "do work"
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        string simReqJson = JsonSerializer.Serialize(new
        {
            action = "simulate",
            yamlContent = simpleYaml,
            carrier = "session_local"
        });
        object simObj = await handler.HandleManageWorkflowsAsync(
            JsonDocument.Parse(simReqJson).RootElement,
            repoSelector: null,
            CancellationToken.None);
        using JsonDocument simDoc = JsonDocument.Parse(JsonSerializer.Serialize(simObj, BoardJsonOptions.McpCompact));
        Assert.True(simDoc.RootElement.GetProperty("succeeded").GetBoolean());
        Assert.Equal("Completed", simDoc.RootElement.GetProperty("finalStatus").GetString());
        Assert.Empty(sessionService.ListRuns());

        // 4. 启动一次真实 session_local 运行并完成后调用 analytics 验证聚合结果
        Directory.CreateDirectory(sessionService.GlobalWorkflowsRoot);
        File.WriteAllText(Path.Combine(sessionService.GlobalWorkflowsRoot, "mcp-sim.yaml"), simpleYaml, Encoding.UTF8);
        SessionLocalWorkflowOperationResult started = sessionService.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:mcp-sim",
            AdapterName = "antigravity",
            Model = "gemini-flash"
        });
        Assert.True(started.Succeeded);
        SessionLocalWorkflowOperationResult finished = sessionService.AdvanceFromAgent(
            started.Run!.RunId,
            new SessionLocalWorkflowAdvanceRequest
            {
                StepToken = started.Run.CurrentStepToken!,
                Summary = "done"
            });
        Assert.True(finished.Succeeded);

        object analyticsObj = await handler.HandleManageWorkflowsAsync(
            JsonDocument.Parse("""{"action":"analytics","workflowId":"mcp-sim","limit":10}""").RootElement,
            repoSelector: null,
            CancellationToken.None);
        using JsonDocument analyticsDoc = JsonDocument.Parse(JsonSerializer.Serialize(analyticsObj, BoardJsonOptions.McpCompact));
        Assert.Equal(1, analyticsDoc.RootElement.GetProperty("totalRuns").GetInt32());
        Assert.Equal(1, analyticsDoc.RootElement.GetProperty("completedRuns").GetInt32());
        Assert.True(analyticsDoc.RootElement.GetProperty("steps").GetArrayLength() >= 1);
    }

    private static void WriteSkill(string skillsRoot, string bareId, string name, string body)
    {
        string dir = Path.Combine(skillsRoot, bareId);
        Directory.CreateDirectory(dir);
        string content = $"""
            ---
            name: {name}
            description: Test skill {name}
            tags:
              - test
              - {bareId}
            ---
            {body}
            """;
        File.WriteAllText(Path.Combine(dir, "SKILL.md"), content, new UTF8Encoding(false));
    }

    private static bool TryCreateDirectoryLink(string linkPath, string targetPath)
    {
        try
        {
            if (OperatingSystem.IsWindows())
            {
                TestAsyncWaitHelper.ProcessRunResult result = TestAsyncWaitHelper.RunProcessWithTimeout(
                    new ProcessStartInfo
                    {
                        FileName = "cmd.exe",
                        Arguments = $"/c mklink /J \"{linkPath}\" \"{targetPath}\"",
                        CreateNoWindow = true,
                        UseShellExecute = false,
                        RedirectStandardOutput = true,
                        RedirectStandardError = true
                    },
                    TimeSpan.FromSeconds(15));
                return result.Succeeded;
            }

            Directory.CreateSymbolicLink(linkPath, targetPath);
            return true;
        }
        catch
        {
            return false;
        }
    }

    private sealed class FakeHarnessAdapter : IHarnessAdapter
    {
        private int _seq;
        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public HarnessCapabilities Capabilities { get; }

        public FakeHarnessAdapter(string name)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                PromptProfile = new HarnessPromptProfile { WaitCommandGuidance = "wait" }
            };
        }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string sid = $"sess-{Interlocked.Increment(ref _seq)}";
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

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class FakeVcsProvider(string repoRoot) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Directory,
            UsesInPlaceWorkspace = true,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            SupportsRemoteBranchPush = false,
            SupportsMultiBranchMerge = false
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("baseline-0001");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsWorkspaceLease { WorkspacePath = repoRoot, BaselineId = "baseline-0001" });

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>());

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot { BaselineId = "baseline-0001", Fingerprint = "fp-0001" });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "delivered-0001" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(false);
    }
}
