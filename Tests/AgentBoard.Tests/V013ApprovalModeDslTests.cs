using System.Text;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Tests;

public sealed class V013ApprovalModeDslTests : IDisposable
{
    private readonly string _tempRoot;

    public V013ApprovalModeDslTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v013-approval-mode-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: approval 步骤省略 approvalMode 时默认编译为 RequiredHuman，保持 100% 向后兼容与“仅人类 UI 可批”铁律
    [Fact]
    public void ApprovalStep_OmittingApprovalMode_DefaultsToRequiredHuman()
    {
        const string yaml = """
            schemaVersion: 1
            id: approval-default-test
            name: Approval Default Test
            entry: draft
            steps:
              - id: draft
                kind: agent
                prompt: "起草方案"
                next: human_gate
              - id: human_gate
                kind: approval
                onApprove: done
                onReject: $fail
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowCompiler compiler = new();
        WorkflowCompileResult result = compiler.CompileFromYaml(yaml);

        Assert.True(result.Succeeded, FormatDiagnostics(result.Diagnostics));
        CompiledWorkflowStep gate = result.Graph!.GetStepRequired("human_gate");
        Assert.Equal(WorkflowApprovalMode.RequiredHuman, gate.ApprovalMode);

        // JSON 冻结反序列化后同样保持 RequiredHuman
        string json = JsonSerializer.Serialize(result.Graph, BoardJsonOptions.McpCompact);
        CompiledWorkflowGraph? roundTripped = JsonSerializer.Deserialize<CompiledWorkflowGraph>(json, BoardJsonOptions.McpCompact);
        Assert.NotNull(roundTripped);
        Assert.Equal(WorkflowApprovalMode.RequiredHuman, roundTripped!.GetStepRequired("human_gate").ApprovalMode);
    }

    // 行为: approvalMode 大小写不敏感且兼容 snake_case / kebab-case / camelCase / PascalCase
    [Theory]
    [InlineData("required_human", WorkflowApprovalMode.RequiredHuman)]
    [InlineData("REQUIRED_HUMAN", WorkflowApprovalMode.RequiredHuman)]
    [InlineData("required-human", WorkflowApprovalMode.RequiredHuman)]
    [InlineData("requiredHuman", WorkflowApprovalMode.RequiredHuman)]
    [InlineData("RequiredHuman", WorkflowApprovalMode.RequiredHuman)]
    [InlineData("orchestrator_or_human", WorkflowApprovalMode.OrchestratorOrHuman)]
    [InlineData("ORCHESTRATOR_OR_HUMAN", WorkflowApprovalMode.OrchestratorOrHuman)]
    [InlineData("orchestrator-or-human", WorkflowApprovalMode.OrchestratorOrHuman)]
    [InlineData("orchestratorOrHuman", WorkflowApprovalMode.OrchestratorOrHuman)]
    [InlineData("OrchestratorOrHuman", WorkflowApprovalMode.OrchestratorOrHuman)]
    public void ApprovalStep_ParsesAllCaseAndSeparatorVariants(string rawMode, WorkflowApprovalMode expected)
    {
        string yaml = $"""
            schemaVersion: 1
            id: approval-variant-test
            name: Approval Variant Test
            entry: draft
            steps:
              - id: draft
                kind: agent
                prompt: "起草方案"
                next: gate
              - id: gate
                kind: approval
                approvalMode: {rawMode}
                onApprove: done
                onReject: $fail
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowCompiler compiler = new();
        WorkflowCompileResult result = compiler.CompileFromYaml(yaml);

        Assert.True(result.Succeeded, FormatDiagnostics(result.Diagnostics));
        CompiledWorkflowStep gate = result.Graph!.GetStepRequired("gate");
        Assert.Equal(expected, gate.ApprovalMode);
    }

    // 行为: orchestrator_or_human 在 YAML 序列化/解析/编译往返中无损且规范输出 snake_case，默认 required_human 省略冗余输出并幂等
    [Fact]
    public void ApprovalMode_YamlSerializer_RoundTripsOrchestratorOrHuman_AndOmitsDefaultRequiredHuman()
    {
        const string yaml = """
            schemaVersion: 1
            id: approval-roundtrip-test
            name: Approval Roundtrip Test
            entry: draft
            steps:
              - id: draft
                kind: agent
                prompt: "起草方案"
                next: stage_gate
              - id: stage_gate
                kind: approval
                approvalMode: Orchestrator-Or-Human
                artifactPaths:
                  - plan.md
                requireNoteOnReject: true
                onApprove: final_gate
                onReject: draft
                maxIterations: 3
                onMaxIterations: $escalate
              - id: final_gate
                kind: approval
                approvalMode: required_human
                onApprove: done
                onReject: $fail
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(yaml);
        Assert.True(parsed.Succeeded, parsed.Error?.Message);

        string serialized = WorkflowYamlSerializer.Serialize(parsed.Definition!);
        Assert.Contains("approvalMode: orchestrator_or_human", serialized, StringComparison.Ordinal);
        Assert.DoesNotContain("approvalMode: required_human", serialized, StringComparison.Ordinal);

        // 规范字段顺序：approvalMode 应位于 artifactPaths 与 requireNoteOnReject 之前
        int idxApprovalMode = serialized.IndexOf("approvalMode: orchestrator_or_human", StringComparison.Ordinal);
        int idxArtifactPaths = serialized.IndexOf("artifactPaths:", StringComparison.Ordinal);
        int idxRequireNote = serialized.IndexOf("requireNoteOnReject:", StringComparison.Ordinal);
        Assert.True(idxApprovalMode >= 0 && idxArtifactPaths > idxApprovalMode && idxRequireNote > idxArtifactPaths);

        // 二次解析与序列化幂等
        WorkflowParseResult reparsed = WorkflowYamlParser.Parse(serialized);
        Assert.True(reparsed.Succeeded, reparsed.Error?.Message);
        string reserialized = WorkflowYamlSerializer.Serialize(reparsed.Definition!);
        Assert.Equal(serialized, reserialized);

        // 往返编译图语义一致（含 JSON 冻结往返）
        WorkflowCompiler compiler = new();
        WorkflowCompileResult compiled = compiler.CompileFromYaml(serialized);
        Assert.True(compiled.Succeeded, FormatDiagnostics(compiled.Diagnostics));
        Assert.Equal(WorkflowApprovalMode.OrchestratorOrHuman, compiled.Graph!.GetStepRequired("stage_gate").ApprovalMode);
        Assert.Equal(WorkflowApprovalMode.RequiredHuman, compiled.Graph.GetStepRequired("final_gate").ApprovalMode);

        string json = JsonSerializer.Serialize(compiled.Graph, BoardJsonOptions.McpCompact);
        CompiledWorkflowGraph? jsonRoundTrip = JsonSerializer.Deserialize<CompiledWorkflowGraph>(json, BoardJsonOptions.McpCompact);
        Assert.NotNull(jsonRoundTrip);
        Assert.Equal(WorkflowApprovalMode.OrchestratorOrHuman, jsonRoundTrip!.GetStepRequired("stage_gate").ApprovalMode);
        Assert.Equal(WorkflowApprovalMode.RequiredHuman, jsonRoundTrip.GetStepRequired("final_gate").ApprovalMode);
    }

    // 行为: approval 步骤声明非法 approvalMode 值必须报明确编译错误 INVALID_APPROVAL_MODE
    [Theory]
    [InlineData("auto")]
    [InlineData("ai_only")]
    [InlineData("human")]
    [InlineData("{{inputs.mode}}")]
    public void ApprovalStep_InvalidApprovalMode_ReportsInvalidApprovalModeError(string invalidMode)
    {
        string yaml = $"""
            schemaVersion: 1
            id: approval-invalid-mode-test
            name: Approval Invalid Mode Test
            entry: gate
            inputs:
              mode:
                type: string
                default: orchestrator_or_human
            steps:
              - id: gate
                kind: approval
                approvalMode: "{invalidMode}"
                onApprove: done
                onReject: $fail
              - id: done
                kind: deliver
                mode: complete
            """;

        WorkflowCompiler compiler = new();
        WorkflowCompileResult result = compiler.CompileFromYaml(yaml);

        Assert.False(result.Succeeded);
        Assert.Contains(
            result.Errors,
            d => d.Code == "INVALID_APPROVAL_MODE" && d.StepId == "gate");
    }

    // 行为: 非 approval 步骤声明 approvalMode 必须报编译错误 UNEXPECTED_APPROVAL_MODE_FIELD，且序列化不得静默擦除非法草稿中的该字段
    [Theory]
    [InlineData("agent", "orchestrator_or_human")]
    [InlineData("agent", "required_human")]
    [InlineData("verify", "orchestrator_or_human")]
    [InlineData("deliver", "required_human")]
    public void NonApprovalStep_DeclaringApprovalMode_ReportsUnexpectedApprovalModeFieldError(string kind, string modeValue)
    {
        string stepBody = kind switch
        {
            "agent" => $"""
                  - id: target_step
                    kind: agent
                    approvalMode: {modeValue}
                    prompt: "work"
                    next: done
                  - id: done
                    kind: deliver
                    mode: complete
                """,
            "verify" => $"""
                  - id: target_step
                    kind: verify
                    mode: test_queue
                    approvalMode: {modeValue}
                    onPass: done
                    onFail: $fail
                  - id: done
                    kind: deliver
                    mode: complete
                """,
            "deliver" => $"""
                  - id: work
                    kind: agent
                    prompt: "work"
                    next: target_step
                  - id: target_step
                    kind: deliver
                    mode: complete
                    approvalMode: {modeValue}
                """,
            _ => throw new ArgumentOutOfRangeException(nameof(kind))
        };

        string entry = kind == "deliver" ? "work" : "target_step";
        string yaml = $"""
            schemaVersion: 1
            id: non-approval-mode-test
            name: Non Approval Mode Test
            entry: {entry}
            steps:
            {stepBody}
            """;

        WorkflowParseResult parsed = WorkflowYamlParser.Parse(yaml);
        Assert.True(parsed.Succeeded, parsed.Error?.Message);

        // 序列化非 approval 草稿时不静默吞掉 approvalMode，以便后续编译校验能可靠拦截
        string serialized = WorkflowYamlSerializer.Serialize(parsed.Definition!);
        Assert.Contains($"approvalMode: {modeValue}", serialized, StringComparison.Ordinal);

        WorkflowCompiler compiler = new();
        WorkflowCompileResult result = compiler.CompileFromYaml(serialized);

        Assert.False(result.Succeeded);
        Assert.Contains(
            result.Errors,
            d => d.Code == "UNEXPECTED_APPROVAL_MODE_FIELD" && d.StepId == "target_step");
    }

    // 行为: WorkflowSchemaDescriber 紧凑登记 approvalMode（stepKinds["approval"] 与 enums["approvalMode"]）并严格守住 <= 12,288 B 红线
    [Fact]
    public void WorkflowSchemaDescriber_RegistersApprovalMode_AndStaysWithin12288ByteBudget()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-schema");
        string globalWf = Path.Combine(_tempRoot, "global-schema", "workflows");
        string globalSkills = Path.Combine(_tempRoot, "global-schema", "skills");
        string userHome = Path.Combine(_tempRoot, "user-schema");
        Directory.CreateDirectory(repoRoot);

        WorkflowSkillStore skillStore = new(globalSkills, repoRoot, userHome);
        WorkflowLibraryStore library = new(globalWf, repoRoot, skillStore: skillStore);

        WorkflowSchemaDescription schema = WorkflowSchemaDescriber.Describe(new WorkflowSchemaContext
        {
            Library = library,
            SkillStore = skillStore,
            RepoId = "repo-schema",
            ModelTiers = new Dictionary<string, WorkflowSchemaModelTier>(StringComparer.Ordinal)
            {
                ["lite"] = new("antigravity", "gemini-flash-lite"),
                ["flash"] = new("antigravity", "gemini-flash"),
                ["pro"] = new("antigravity", "gemini-pro")
            },
            AvailableAdapters = ["antigravity", "paseo", "codex"],
            VerifyPresets = ["default", "fast"],
            CheckPresets = [new WorkflowSchemaCheckPreset("lint", "Run lint checks", 60)]
        });

        Assert.True(schema.StepKinds.TryGetValue("approval", out string? approvalDesc));
        Assert.Contains("approvalMode", approvalDesc, StringComparison.Ordinal);
        Assert.Contains("required_human|orchestrator_or_human", approvalDesc, StringComparison.Ordinal);

        Assert.True(schema.Enums.TryGetValue("approvalMode", out IReadOnlyList<string>? approvalModeEnum));
        Assert.Equal(["required_human", "orchestrator_or_human"], approvalModeEnum);

        string json = JsonSerializer.Serialize(schema, BoardJsonOptions.McpCompact);
        int byteCount = Encoding.UTF8.GetByteCount(json);
        Assert.True(byteCount <= 12 * 1024, $"describe_schema 体积 {byteCount} 字节超过 12,288 B 红线。");
    }

    private static string FormatDiagnostics(IReadOnlyList<WorkflowDiagnostic> diagnostics)
    {
        return string.Join("; ", diagnostics.Select(d => $"{d.Code}({d.StepId}):{d.Message}"));
    }
}
