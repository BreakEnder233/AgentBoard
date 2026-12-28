using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class L4RecipeValidationAndPerfBrickTests : IDisposable
{
    private readonly string _tempRoot;

    public L4RecipeValidationAndPerfBrickTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-l4-valrecipe-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // ignore cleanup errors on Windows
        }
    }

    // 行为: builtin:bricks/perf-bench-gate 内置性能基准积木应出现在 perf 目录、通过编译校验且声明 perf_benchmark 能力
    [Fact]
    public void BuiltinPerfBenchGateBrick_ListsCompilesAndDeclaresPerfCapability()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "global-wf"));
        IReadOnlyList<WorkflowBrickSummary> perfBricks = library.ListBricks(tagFilter: "perf");

        Assert.Contains(perfBricks, b =>
            b.CanonicalRef == "builtin:bricks/perf-bench-gate"
            && b.TrustLevel == "builtin"
            && b.Brick.Capabilities.Contains("perf_benchmark", StringComparer.OrdinalIgnoreCase));

        WorkflowCompileResult compiled = library.LoadAndCompile("builtin:bricks/perf-bench-gate");
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.NotNull(compiled.Graph);
        Assert.False(compiled.Graph!.HasCommandVerify);
        Assert.Contains("passed", compiled.Graph.Exits);
        Assert.Contains("regressed", compiled.Graph.Exits);
        Assert.Contains("escalated", compiled.Graph.Exits);
    }

    // 行为: 对内置有界循环 Brick 的 escalated 出口套挂 onExitRetry 时，RecipeCompiler 应发出 NESTED_ESCALATED_RETRY_WARNING 告警
    [Fact]
    public void RecipeCompiler_OnExitRetryOnEscalatedOfBoundedLoopBrick_EmitsWarning()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "global-wf"));
        RecipeCompiler compiler = new(library, library);

        const string recipeJson = """
            {
              "schemaVersion": 1,
              "mode": "chain",
              "stages": [
                {
                  "id": "impl",
                  "kind": "agent",
                  "workspace": "isolated",
                  "evidenceKind": "code",
                  "prompt": "实现改动"
                },
                {
                  "id": "verify_unit",
                  "uses": "builtin:test-verify-loop",
                  "with": { "verifyPreset": "default" }
                },
                {
                  "id": "dual_rev",
                  "uses": "builtin:dual-code-verify-review-loop",
                  "with": { "verifyPreset": "default" },
                  "onExitRetry": {
                    "exit": "escalated",
                    "fixPrompt": "继续修复",
                    "reverifyFromStage": "verify_unit",
                    "maxRetries": 2
                  }
                },
                { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
              ]
            }
            """;

        RecipeCompileResult compiled = compiler.CompileFromJson(recipeJson);
        Assert.True(compiled.Succeeded, string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.Contains(compiled.Diagnostics, d => d.IsWarning && d.Code == "NESTED_ESCALATED_RETRY_WARNING");
    }

    // 行为: ValidateRecipe 支持单配方与 batch.json + inlineDrafts 干跑校验，能够在建单前提前捕获不变量 #5 (DELIVER_WITHOUT_REVERIFICATION)
    [Fact]
    public async Task ValidateRecipe_BatchWithInlineDraftMissingReverificationBeforeDeliver_CatchesInvariant5()
    {
        string userHome = Path.Combine(_tempRoot, "user-home");
        Directory.CreateDirectory(userHome);
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        SessionLocalWorkflowService sessionLocal = new(userHome);
        await using BoardRepositoryManager repoManager = new(
            userConfigStore,
            notifier,
            registry,
            processRunner,
            logStore,
            NullLoggerFactory.Instance);
        WorkflowApplicationService app = new(repoManager, sessionLocal);

        const string buggyVisualBrickYaml = """
            schemaVersion: 1
            id: bricks/visual-buggy
            name: 未重验即交付的视觉门禁反例
            kind: subflow
            entry: capture
            maxTotalSteps: 12
            brick:
              enabled: true
              phase: verify
              tags: [visual]
              capabilities: [visual_diff]
              compatibleCarriers: [task_bound]
              workspaceRequirement: isolated
              defaultExitMap:
                passed: $next
                escalated: $escalate
            exits: [passed, escalated]
            steps:
              - id: capture
                kind: agent
                workspace: isolated
                evidenceKind: artifact
                prompt: 采帧
                next: approve_vis
              - id: approve_vis
                kind: approval
                maxIterations: 2
                onMaxIterations: escalated
                onApprove: passed
                onReject: revise_vis
              - id: revise_vis
                kind: agent
                workspace: isolated
                evidenceKind: code
                prompt: 改渲染代码但不跑 test_queue
                next: capture
            """;

        const string batchJson = """
            {
              "tasks": [
                {
                  "tempKey": "valid_perf_task",
                  "title": "合规性能基准流",
                  "workflowRecipe": {
                    "schemaVersion": 1,
                    "mode": "chain",
                    "stages": [
                      {
                        "id": "impl",
                        "kind": "agent",
                        "workspace": "isolated",
                        "evidenceKind": "code",
                        "prompt": "优化热点"
                      },
                      { "id": "unit", "uses": "builtin:test-verify-loop", "with": { "verifyPreset": "default" } },
                      {
                        "id": "bench",
                        "uses": "builtin:bricks/perf-bench-gate",
                        "with": { "resourceLock": "host-cpu-bench" },
                        "onExitRetry": {
                          "exit": "regressed",
                          "fixPrompt": "基准退化请优化",
                          "reverifyFromStage": "unit",
                          "maxRetries": 2
                        }
                      },
                      { "id": "review", "uses": "builtin:dual-code-verify-review-loop", "with": { "verifyPreset": "default" } },
                      { "id": "deliver", "kind": "deliver", "deliverMode": "auto" }
                    ]
                  }
                },
                {
                  "tempKey": "invalid_visual_task",
                  "title": "视觉门禁缺重验反例",
                  "workflowRecipe": {
                    "schemaVersion": 1,
                    "mode": "extend",
                    "extends": "builtin:autonomous-opt-loop",
                    "patches": [
                      {
                        "op": "insert_before",
                        "anchorStepId": "deliver",
                        "stage": {
                          "id": "vis_gate",
                          "draftRef": { "draftId": "visual-buggy", "sha256": "<placeholder>" }
                        }
                      }
                    ]
                  }
                }
              ]
            }
            """;

        using JsonDocument batchDoc = JsonDocument.Parse(batchJson);
        object result = app.ValidateRecipe(
            recipeJson: null,
            recipeElement: null,
            batchElement: batchDoc.RootElement,
            allowedScopes: null,
            tagIds: null,
            verifyPreset: null,
            allowUnapprovedDrafts: true,
            inlineDrafts: new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["visual-buggy"] = buggyVisualBrickYaml
            },
            ctx: null);

        string json = JsonSerializer.Serialize(result);
        using JsonDocument outDoc = JsonDocument.Parse(json);
        JsonElement root = outDoc.RootElement;

        Assert.Equal("batch", root.GetProperty("mode").GetString());
        Assert.False(root.GetProperty("valid").GetBoolean());
        Assert.Equal(2, root.GetProperty("validatedRecipeCount").GetInt32());

        JsonElement results = root.GetProperty("results");
        Assert.True(results[0].GetProperty("valid").GetBoolean());
        Assert.False(results[1].GetProperty("valid").GetBoolean());

        string invalidDiags = results[1].GetProperty("diagnostics").GetRawText();
        Assert.Contains("DELIVER_WITHOUT_REVERIFICATION", invalidDiags, StringComparison.Ordinal);
        Assert.Contains("DRY_RUN_INLINE_DRAFT", invalidDiags, StringComparison.Ordinal);
    }
}
