using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class L4BoardUiContractTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public L4BoardUiContractTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-l4-ui-contract-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略 Windows 临时目录瞬时文件锁
        }
    }

    // 行为: 工单详情投影（TaskDetailPayloadBuilder）与看板快照（BoardSnapshotPayloadBuilder）保持热表轻量不含 CompiledGraphJson，
    // 而 task_bound 工作流详情（HTTP 与 MCP）投影轻量 graphPreview、graphVersion 与 spliceHistory 且包含运行期热插桩动态节点（不含 CompiledGraphJson）。
    [Fact]
    public async Task TaskDetail_BoardSnapshot_And_TaskBoundRunDetail_ProjectSpliceAndGraphPreview_WithoutCompiledGraphJson()
    {
        string userHome = Path.Combine(_tempRoot, "home-splice-ui");
        string repoRoot = Path.Combine(_tempRoot, "repo-splice-ui");
        await InitGitRepoAsync(repoRoot);

        // 写入仓库层受信任 Brick，供运行期 wf splice 插入
        string repoBrickDir = Path.Combine(repoRoot, ".agentboard", "workflows", "bricks");
        Directory.CreateDirectory(repoBrickDir);
        File.WriteAllText(
            Path.Combine(repoBrickDir, "ui-splice-check.yaml"),
            """
            schemaVersion: 1
            id: bricks/ui-splice-check
            name: 运行期插桩观测检查 Brick
            kind: subflow
            entry: splice_probe_step
            brick:
              enabled: true
              phase: verify
              tags:
                - ui-test
                - splice
              capabilities:
                - ui_probe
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
              - id: splice_probe_step
                title: 热插桩观测检查
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                prompt: "Inspect workspace for UI splice contract verification."
                next: passed
            """,
            new UTF8Encoding(false));

        await using UiContractTestHost host = await StartTestHostAsync(userHome, repoRoot);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(null);

        // 1) 创建绑定标准工作流并附加冷表 Recipe 标记的工单，并启动 task_bound 运行
        TaskItem created = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "验证 L4 拓扑图 Splice 高亮与热表轻量",
            Description = "Contract test task for Runtime Splice projection.",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:direct-feature",
            PublishImmediately = true
        });

        // 写入冷表 Recipe 记录，验证热表投影不会回传大体积 CompiledGraphJson
        WorkflowLibraryStore library = new(Path.Combine(userHome, "workflows"), repoRoot);
        WorkflowCompileResult compiledForColdTable = library.LoadAndCompile("builtin:direct-feature");
        Assert.True(compiledForColdTable.Succeeded, WorkflowApplicationService.FormatDiagnostics(compiledForColdTable.Diagnostics));
        string compiledJson = JsonSerializer.Serialize(compiledForColdTable.Graph, WebJsonOptions);
        ctx.TaskRepository.UpsertTaskWorkflowRecipe(new TaskWorkflowRecipeRecord(
            created.Id,
            """{"schemaVersion":1,"base":"builtin:direct-feature","stages":[]}""",
            compiledJson,
            "sha256-cold-recipe-test",
            DateTimeOffset.UtcNow));

        TaskItem claimed = ctx.BoardService.ClaimSpecificQueuedTask(created.Id);
        Assert.Equal(created.Id, claimed.Id);

        WorkflowTaskOperationResult started = await ctx.WorkflowCoordinator.DispatchClaimedWorkflowTaskAsync(claimed, CancellationToken.None);
        Assert.True(started.Succeeded, WorkflowApplicationService.FormatDiagnostics(started.Diagnostics));
        Assert.NotNull(started.Run);
        string runId = started.Run!.RunId;

        // 2) 执行运行期热插桩（wf splice）：在下游非活跃步骤之前插入 repo:bricks/ui-splice-check
        string anchorStepId = started.Graph!.Steps
            .First(s => !string.Equals(s.Id, started.Run.CurrentStepId, StringComparison.Ordinal))
            .Id;
        WorkflowSpliceOperationResult spliced = await ctx.WorkflowCoordinator.SpliceAsync(
            runId,
            new WorkflowSpliceRequest
            {
                ExpectedGraphVersion = 1,
                Operation = "insert_before",
                AnchorStepId = anchorStepId,
                BrickRef = "repo:bricks/ui-splice-check",
                Reason = "Need extra read-only UI contract check before delivery",
                IdempotencyKey = "splice-ui-contract-1",
                Actor = "orchestrator"
            },
            CancellationToken.None);
        Assert.True(spliced.Succeeded, WorkflowApplicationService.FormatDiagnostics(spliced.Diagnostics));
        Assert.Equal(2, spliced.GraphVersionAfter);
        Assert.NotEmpty(spliced.InsertedStepIds);
        string insertedStepId = spliced.InsertedStepIds[0];

        // 3) 验证 TaskDetailPayloadBuilder（compact 与 full）和 BoardSnapshotPayloadBuilder 不泄露 CompiledGraphJson
        TaskDetailSnapshot detailSnap = ctx.BoardService.GetTaskDetail(created.Id)!;
        object fullDetailPayload = await TaskDetailPayloadBuilder.BuildAsync(
            ctx,
            detailSnap,
            host.AdapterRegistry,
            includeFull: true,
            includeCompactEnvelope: true,
            CancellationToken.None);
        object compactDetailPayload = await TaskDetailPayloadBuilder.BuildAsync(
            ctx,
            detailSnap,
            host.AdapterRegistry,
            includeFull: false,
            includeCompactEnvelope: true,
            CancellationToken.None);
        string fullDetailJson = JsonSerializer.Serialize(fullDetailPayload, WebJsonOptions);
        string compactDetailJson = JsonSerializer.Serialize(compactDetailPayload, WebJsonOptions);
        Assert.DoesNotContain("compiledGraphJson", fullDetailJson, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("compiledGraphJson", compactDetailJson, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("recipeJson", fullDetailJson, StringComparison.OrdinalIgnoreCase);

        BoardSnapshotPayloadBuilder snapshotBuilder = new(
            ctx.BoardService,
            host.AdapterRegistry,
            ctx.WakeHub,
            workflowStateProbe: ctx.WorkflowCoordinator.StateProbe);
        string boardSnapshotJson = JsonSerializer.Serialize(snapshotBuilder.Build(null), WebJsonOptions);
        Assert.DoesNotContain("compiledGraphJson", boardSnapshotJson, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("recipeJson", boardSnapshotJson, StringComparison.OrdinalIgnoreCase);

        // 4) 验证 HTTP GET /api/workflows/runs/{wft_*} 投影 graphPreview（含动态插桩节点）、graphVersion、spliceHistory 且不含 CompiledGraphJson
        using HttpResponseMessage httpRunResp = await host.Client.GetAsync($"/api/workflows/runs/{runId}");
        string httpRunBody = await httpRunResp.Content.ReadAsStringAsync();
        Assert.True(httpRunResp.IsSuccessStatusCode, httpRunBody);
        Assert.DoesNotContain("compiledGraphJson", httpRunBody, StringComparison.OrdinalIgnoreCase);

        using JsonDocument httpRunDoc = JsonDocument.Parse(httpRunBody);
        JsonElement runEl = httpRunDoc.RootElement.GetProperty("run");
        Assert.Equal(2, runEl.GetProperty("graphVersion").GetInt32());
        Assert.Equal(1, runEl.GetProperty("spliceCount").GetInt32());
        JsonElement spliceHistoryEl = runEl.GetProperty("spliceHistory");
        Assert.Equal(1, spliceHistoryEl.GetArrayLength());
        Assert.Equal("insert_before", spliceHistoryEl[0].GetProperty("operation").GetString());
        Assert.Equal(anchorStepId, spliceHistoryEl[0].GetProperty("anchorStepId").GetString());
        Assert.Equal("repo:bricks/ui-splice-check", spliceHistoryEl[0].GetProperty("brickRef").GetString());

        JsonElement previewNodesEl = httpRunDoc.RootElement.GetProperty("graphPreview").GetProperty("nodes");
        Assert.Contains(previewNodesEl.EnumerateArray(), n => string.Equals(n.GetProperty("id").GetString(), insertedStepId, StringComparison.Ordinal));

        // 5) 验证 MCP board_workflow_run(action: "status", runId: wft_*) 与 HTTP 投影一致
        JsonElement mcpRunArgs = JsonSerializer.SerializeToElement(new { action = "status", runId });
        object mcpRunObj = await host.McpWorkflowHandler.HandleWorkflowRunAsync(mcpRunArgs, ctx.RepoId, CancellationToken.None);
        string mcpRunJson = JsonSerializer.Serialize(mcpRunObj, WebJsonOptions);
        Assert.DoesNotContain("compiledGraphJson", mcpRunJson, StringComparison.OrdinalIgnoreCase);
        using JsonDocument mcpRunDoc = JsonDocument.Parse(mcpRunJson);
        Assert.Equal(2, mcpRunDoc.RootElement.GetProperty("run").GetProperty("graphVersion").GetInt32());
        Assert.Contains(
            mcpRunDoc.RootElement.GetProperty("graphPreview").GetProperty("nodes").EnumerateArray(),
            n => string.Equals(n.GetProperty("id").GetString(), insertedStepId, StringComparison.Ordinal));
    }

    // 行为: 三层 Brick 目录、SplicePromotionCandidates 与 Draft 轻量独立审批在 HTTP 与 MCP 间契约一致，
    // 且 MCP board_workflow_approval 严格强制 SupportsMcpAppUi 护栏（非 UI 会话禁止自批草稿）。
    [Fact]
    public async Task BrickCatalog_DraftLightweightApproval_And_SplicePromotionCandidates_HttpAndMcpParity()
    {
        string userHome = Path.Combine(_tempRoot, "home-brick-draft-ui");
        string repoRoot = Path.Combine(_tempRoot, "repo-brick-draft-ui");
        await InitGitRepoAsync(repoRoot);

        await using UiContractTestHost host = await StartTestHostAsync(userHome, repoRoot);
        BoardRepositoryContext ctx = host.Manager.ResolveRequiredContext(null);

        // 1) HTTP 与 MCP Brick 目录契约一致性（包含内置 Brick 元数据与 analytics 字段）
        using HttpResponseMessage httpBricksResp = await host.Client.GetAsync("/api/workflows/bricks");
        string httpBricksBody = await httpBricksResp.Content.ReadAsStringAsync();
        Assert.True(httpBricksResp.IsSuccessStatusCode, httpBricksBody);
        using JsonDocument httpBricksDoc = JsonDocument.Parse(httpBricksBody);
        Assert.True(httpBricksDoc.RootElement.GetProperty("count").GetInt32() >= 2);
        Assert.Contains(
            httpBricksDoc.RootElement.GetProperty("bricks").EnumerateArray(),
            b => b.GetProperty("canonicalRef").GetString() == "builtin:bricks/explore-and-adversarial-design"
                 && b.GetProperty("trustLevel").GetString() == "builtin");

        JsonElement mcpBricksArgs = JsonSerializer.SerializeToElement(new { action = "list_bricks" });
        object mcpBricksObj = await host.McpWorkflowHandler.HandleManageWorkflowsAsync(mcpBricksArgs, ctx.RepoId, CancellationToken.None);
        using JsonDocument mcpBricksDoc = JsonDocument.Parse(JsonSerializer.Serialize(mcpBricksObj, WebJsonOptions));
        Assert.Equal(
            httpBricksDoc.RootElement.GetProperty("count").GetInt32(),
            mcpBricksDoc.RootElement.GetProperty("count").GetInt32());

        // 2) 将仓库草稿审批策略切换为 RequireManualApproval，测试两条草稿：一条 Draft Brick（走 HTTP 批准试用 + MCP UI 晋升），一条 CheckPresetProposal（走 MCP 非 UI 拒绝 + MCP UI 驳回）
        ctx.Config.WorkflowDraftApprovalPolicy = Enum_WorkflowDraftApprovalPolicy.RequireManualApproval;
        string draftBrickYaml = """
            schemaVersion: 1
            id: bricks/ui-promoted-brick
            name: 轻量审批晋升验证 Brick
            kind: subflow
            entry: check_step
            brick:
              enabled: true
              phase: review
              tags:
                - l4-ui
              capabilities:
                - l4_ui_check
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
              - id: check_step
                title: 轻量审查步骤
                kind: agent
                workspace: read_only
                session: fresh
                evidenceKind: review
                prompt: "Verify UI contract."
                next: passed
            """;

        using HttpResponseMessage submitBrickResp = await host.Client.PostAsync(
            "/api/workflows/drafts",
            new StringContent(
                JsonSerializer.Serialize(new
                {
                    assetKind = "Brick",
                    bareId = "bricks/ui-promoted-brick",
                    contentText = draftBrickYaml
                }, WebJsonOptions),
                Encoding.UTF8,
                "application/json"));
        string submitBrickBody = await submitBrickResp.Content.ReadAsStringAsync();
        Assert.True(submitBrickResp.IsSuccessStatusCode, submitBrickBody);
        using JsonDocument submittedBrickDoc = JsonDocument.Parse(submitBrickBody);
        string brickDraftId = submittedBrickDoc.RootElement.GetProperty("draft").GetProperty("draftId").GetString()!;
        string brickDraftSha = submittedBrickDoc.RootElement.GetProperty("draft").GetProperty("contentSha256").GetString()!;

        using HttpResponseMessage submitPresetResp = await host.Client.PostAsync(
            "/api/workflows/drafts",
            new StringContent(
                JsonSerializer.Serialize(new
                {
                    assetKind = "CheckPresetProposal",
                    bareId = "ui-lint-check",
                    contentText = """{"name":"ui-lint-check","command":"npm run typecheck","description":"Typecheck proposal"}"""
                }, WebJsonOptions),
                Encoding.UTF8,
                "application/json"));
        Assert.True(submitPresetResp.IsSuccessStatusCode, await submitPresetResp.Content.ReadAsStringAsync());
        using JsonDocument submittedPresetDoc = JsonDocument.Parse(await submitPresetResp.Content.ReadAsStringAsync());
        string presetDraftId = submittedPresetDoc.RootElement.GetProperty("draft").GetProperty("draftId").GetString()!;

        // 3) 非 MCP App UI 会话（SupportsMcpAppUi = false）尝试审批草稿 -> 必须被拒绝！
        McpSessionState aiOnlySession = new(
            SessionId: "ai-no-ui-session",
            SupportsMcpAppUi: false,
            ProtocolVersion: "2025-03-26",
            ClientName: "agent-cli",
            ClientVersion: "1.0.0",
            CreatedAtUtc: DateTimeOffset.UtcNow,
            LastAccessedAtUtc: DateTimeOffset.UtcNow);
        InvalidOperationException deniedEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            host.McpWorkflowHandler.HandleWorkflowApprovalAsync(
                JsonSerializer.SerializeToElement(new
                {
                    action = "approve_draft_trial",
                    draftId = brickDraftId,
                    expectedContentSha256 = brickDraftSha
                }),
                ctx.RepoId,
                aiOnlySession,
                CancellationToken.None));
        Assert.Contains("APPROVAL_UI_CAPABILITY_REQUIRED", deniedEx.Message, StringComparison.Ordinal);

        // 4) HTTP 轻量审批：批准试用 -> MCP App UI（SupportsMcpAppUi = true）晋升至 Repo 层
        using HttpResponseMessage trialResp = await host.Client.PostAsync(
            $"/api/workflows/drafts/{brickDraftId}/approve-trial",
            new StringContent(
                JsonSerializer.Serialize(new { expectedContentSha256 = brickDraftSha }, WebJsonOptions),
                Encoding.UTF8,
                "application/json"));
        Assert.True(trialResp.IsSuccessStatusCode, await trialResp.Content.ReadAsStringAsync());

        McpSessionState uiSession = new(
            SessionId: "mcp-app-ui-session",
            SupportsMcpAppUi: true,
            ProtocolVersion: "2025-03-26",
            ClientName: "antigravity-mcp-app",
            ClientVersion: "1.0.0",
            CreatedAtUtc: DateTimeOffset.UtcNow,
            LastAccessedAtUtc: DateTimeOffset.UtcNow);
        object promotedObj = await host.McpWorkflowHandler.HandleWorkflowApprovalAsync(
            JsonSerializer.SerializeToElement(new
            {
                action = "promote_draft",
                draftId = brickDraftId,
                expectedContentSha256 = brickDraftSha,
                targetLayer = "repo"
            }),
            ctx.RepoId,
            uiSession,
            CancellationToken.None);
        using JsonDocument promotedDoc = JsonDocument.Parse(JsonSerializer.Serialize(promotedObj, WebJsonOptions));
        Assert.True(promotedDoc.RootElement.GetProperty("promoted").GetBoolean());
        Assert.Equal("repo:bricks/ui-promoted-brick", promotedDoc.RootElement.GetProperty("promotedTargetRef").GetString());

        // 5) MCP App UI 轻量拒绝 CheckPresetProposal 草稿
        object rejectedObj = await host.McpWorkflowHandler.HandleWorkflowApprovalAsync(
            JsonSerializer.SerializeToElement(new
            {
                action = "reject_draft",
                draftId = presetDraftId
            }),
            ctx.RepoId,
            uiSession,
            CancellationToken.None);
        using JsonDocument rejectedDoc = JsonDocument.Parse(JsonSerializer.Serialize(rejectedObj, WebJsonOptions));
        Assert.True(rejectedDoc.RootElement.GetProperty("rejected").GetBoolean());
        Assert.Equal("Rejected", rejectedDoc.RootElement.GetProperty("draft").GetProperty("approvalStatus").GetString());

        // 6) Analytics 端点包含 splicePromotionCandidates 与 bricks 字段（HTTP & MCP）
        using HttpResponseMessage analyticsResp = await host.Client.GetAsync("/api/workflows/analytics?carrier=all&limit=50");
        string analyticsBody = await analyticsResp.Content.ReadAsStringAsync();
        Assert.True(analyticsResp.IsSuccessStatusCode, analyticsBody);
        using JsonDocument analyticsDoc = JsonDocument.Parse(analyticsBody);
        Assert.True(analyticsDoc.RootElement.TryGetProperty("splicePromotionCandidates", out JsonElement promoEl));
        Assert.Equal(JsonValueKind.Array, promoEl.ValueKind);
    }

    // 行为: 只读委派（wfd_*）在 HTTP 与 MCP（board_workflow_run）均支持多级树列表、详情、bounded Decision Brief 预览与级联取消，
    // 且不泄露 CompiledGraphJson、严格限制在 StorageDirPath 内并按上限截断超大产物。
    [Fact]
    public async Task DelegatedWorkflow_MultiLevelTree_BoundedDecisionBrief_And_McpHttpParity()
    {
        string userHome = Path.Combine(_tempRoot, "home-wfd-ui");
        string repoRoot = Path.Combine(_tempRoot, "repo-wfd-ui");
        await InitGitRepoAsync(repoRoot);

        await using UiContractTestHost host = await StartTestHostAsync(userHome, repoRoot);

        // 1) 创建 Depth 1 根委派与 Depth 2 子委派
        DelegatedWorkflowOperationResult d1 = await host.DelegatedService.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "builtin:bricks/explore-and-adversarial-design",
            Inputs = new Dictionary<string, string> { ["conceptPath"] = "concept.md" },
            MaxTokens = 60_000,
            MaxCostUsd = 1.5m,
            ForceCallerDriven = true
        });
        Assert.True(d1.Succeeded, WorkflowApplicationService.FormatDiagnostics(d1.Diagnostics));
        string d1Id = d1.Run!.RunId;
        string d1Artifacts = d1.Run.StorageDirPath!;

        DelegatedWorkflowOperationResult d2 = await host.DelegatedService.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "builtin:bricks/adversarial-design-critic",
            ParentRunId = d1Id,
            Inputs = new Dictionary<string, string> { ["round"] = "1" },
            MaxTokens = 20_000,
            ForceCallerDriven = true
        });
        Assert.True(d2.Succeeded, WorkflowApplicationService.FormatDiagnostics(d2.Diagnostics));
        string d2Id = d2.Run!.RunId;

        // 2) 写入 Decision Brief（JSON + Markdown）并验证 bounded 截断与目录边界
        File.WriteAllText(
            Path.Combine(d1Artifacts, "decision-brief.json"),
            """
            {
              "consensusSummary": "Use lightweight independent approval UI without chat box.",
              "openDecisions": ["Confirm default target layer"],
              "testStrategy": "L4BoardUiContractTests + npm run check:wwwroot",
              "proposedBatchFile": "batch-b2.json"
            }
            """,
            new UTF8Encoding(false));
        File.WriteAllText(
            Path.Combine(d1Artifacts, "decision-brief.md"),
            "# Decision Brief\n\n- Keep hot tables lightweight.\n- Show multi-level wfd_* tree.\n",
            new UTF8Encoding(false));

        // 边界测试：超大文件触发截断上限且不存在目录返回 null
        string oversizedDir = Path.Combine(_tempRoot, "oversized-brief");
        Directory.CreateDirectory(oversizedDir);
        File.WriteAllText(Path.Combine(oversizedDir, "decision-brief.md"), new string('X', 20_000), new UTF8Encoding(false));
        object? truncatedObj = WorkflowApplicationService.BuildBoundedDecisionBriefPreview(oversizedDir, maxPreviewBytes: 512);
        Assert.NotNull(truncatedObj);
        using JsonDocument truncatedDoc = JsonDocument.Parse(JsonSerializer.Serialize(truncatedObj, WebJsonOptions));
        Assert.True(truncatedDoc.RootElement.GetProperty("markdownTruncated").GetBoolean());
        Assert.Equal(512, truncatedDoc.RootElement.GetProperty("markdownPreview").GetString()!.Length);
        Assert.Null(WorkflowApplicationService.BuildBoundedDecisionBriefPreview(Path.Combine(_tempRoot, "nonexistent-dir")));

        // 3) HTTP 与 MCP 列出只读委派多级树并获取详情（含 Decision Brief 与 graphPreview，不含 CompiledGraphJson）
        using HttpResponseMessage httpListResp = await host.Client.GetAsync("/api/workflows/delegations?activeOnly=true");
        string httpListBody = await httpListResp.Content.ReadAsStringAsync();
        Assert.True(httpListResp.IsSuccessStatusCode, httpListBody);
        Assert.DoesNotContain("compiledGraphJson", httpListBody, StringComparison.OrdinalIgnoreCase);

        object mcpListObj = await host.McpWorkflowHandler.HandleWorkflowRunAsync(
            JsonSerializer.SerializeToElement(new { action = "status", carrier = "delegated", activeOnly = true }),
            repoSelector: null,
            CancellationToken.None);
        using JsonDocument mcpListDoc = JsonDocument.Parse(JsonSerializer.Serialize(mcpListObj, WebJsonOptions));
        Assert.Equal(2, mcpListDoc.RootElement.GetProperty("count").GetInt32());

        object mcpDetailObj = await host.McpWorkflowHandler.HandleWorkflowRunAsync(
            JsonSerializer.SerializeToElement(new { action = "status", runId = d1Id }),
            repoSelector: null,
            CancellationToken.None);
        string mcpDetailJson = JsonSerializer.Serialize(mcpDetailObj, WebJsonOptions);
        Assert.DoesNotContain("compiledGraphJson", mcpDetailJson, StringComparison.OrdinalIgnoreCase);
        using JsonDocument mcpDetailDoc = JsonDocument.Parse(mcpDetailJson);
        Assert.Equal(1, mcpDetailDoc.RootElement.GetProperty("delegationDepth").GetInt32());
        Assert.Single(mcpDetailDoc.RootElement.GetProperty("descendants").EnumerateArray());
        Assert.Equal(d2Id, mcpDetailDoc.RootElement.GetProperty("descendants")[0].GetProperty("runId").GetString());
        Assert.True(mcpDetailDoc.RootElement.GetProperty("graphPreview").GetProperty("nodes").GetArrayLength() >= 1);

        JsonElement briefEl = mcpDetailDoc.RootElement.GetProperty("decisionBrief");
        Assert.True(briefEl.GetProperty("hasMarkdown").GetBoolean());
        Assert.True(briefEl.GetProperty("hasJson").GetBoolean());
        Assert.False(briefEl.GetProperty("markdownTruncated").GetBoolean());
        Assert.Contains("Keep hot tables lightweight", briefEl.GetProperty("markdownPreview").GetString()!);
        Assert.Equal(
            "batch-b2.json",
            briefEl.GetProperty("parsedJson").GetProperty("proposedBatchFile").GetString());

        // 4) MCP 级联取消根委派，子委派同步中止
        object mcpCancelObj = await host.McpWorkflowHandler.HandleWorkflowRunAsync(
            JsonSerializer.SerializeToElement(new { action = "cancel", runId = d1Id, reason = "Cancelled via MCP App UI drawer" }),
            repoSelector: null,
            CancellationToken.None);
        using JsonDocument mcpCancelDoc = JsonDocument.Parse(JsonSerializer.Serialize(mcpCancelObj, WebJsonOptions));
        Assert.True(mcpCancelDoc.RootElement.GetProperty("succeeded").GetBoolean());
        Assert.Equal(2, mcpCancelDoc.RootElement.GetProperty("cancelledCount").GetInt32());
    }

    // 行为: Web 看板与 MCP App 侧边栏源码与构建产物包含 L4 观测/轻量审批入口（Brick 目录、Draft 审批、wfd_* 只读抽屉），且不含通用聊天输入框。
    [Fact]
    public void McpAppUi_BuiltArtifacts_ContainL4Panels_And_NoChatUi()
    {
        string repoRoot = LocateRepositoryRoot();
        string templateHtml = File.ReadAllText(Path.Combine(repoRoot, "McpAppUi", "src", "template.html"), Encoding.UTF8);
        string webHtml = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Server", "wwwroot", "index.html"), Encoding.UTF8);
        string mcpHtml = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Server", "wwwroot", "mcp-app.html"), Encoding.UTF8);

        string[] requiredIds =
        [
            "brickDraftModal",
            "brickTabCatalogBtn",
            "brickTabDraftsBtn",
            "brickTabPromotionsBtn",
            "delegatedWorkflowModal",
            "wfdTreeList",
            "wfdDetailHost"
        ];

        foreach (string id in requiredIds)
        {
            Assert.Contains($"id=\"{id}\"", templateHtml, StringComparison.Ordinal);
            Assert.Contains($"id=\"{id}\"", webHtml, StringComparison.Ordinal);
            Assert.Contains($"id=\"{id}\"", mcpHtml, StringComparison.Ordinal);
        }

        // 严禁在只读委派抽屉或全局引入通用聊天输入 UI
        Assert.DoesNotContain("chatComposer", templateHtml, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("chatInput", templateHtml, StringComparison.OrdinalIgnoreCase);
    }

    private static string LocateRepositoryRoot()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "AgentBoard.sln")))
            {
                return dir.FullName;
            }

            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException("未能定位仓库根目录 AgentBoard.sln。");
    }

    private static async Task InitGitRepoAsync(string repoDir)
    {
        ProcessRunner runner = new();
        await TestGitHelper.InitRepoAsync(runner, repoDir);
        File.WriteAllText(Path.Combine(repoDir, "README.md"), "# L4 UI Contract Test Repo\n", new UTF8Encoding(false));
        await TestGitHelper.CommitAllAsync(runner, repoDir, "init");
    }

    private static async Task<UiContractTestHost> StartTestHostAsync(string userHome, string repoRoot)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubUiContractAdapter()]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        IProcessRunner processRunner = new ProcessRunner();
        ILoggerFactory loggerFactory = NullLoggerFactory.Instance;

        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, processRunner, logStore, loggerFactory);
        BoardRepositorySummary added = await manager.AddOrCreateRepositoryAsync(
            repoRoot,
            name: "L4UiContractRepo",
            activate: true,
            cancellationToken: CancellationToken.None);
        Assert.NotNull(added);

        SessionLocalWorkflowService sessionLocal = new(
            userConfigStore,
            notifier,
            NullLogger<SessionLocalWorkflowService>.Instance);
        DelegatedWorkflowWaitHub waitHub = new(notifier);
        DelegatedWorkflowService delegated = new(
            userConfigStore,
            waitHub,
            processRunner,
            manager,
            registry,
            notifier,
            NullLogger<DelegatedWorkflowService>.Instance);
        WorkflowApplicationService workflowApp = new(manager, sessionLocal, delegated);
        BoardMcpWorkflowHandler mcpWorkflowHandler = new(workflowApp, NullLogger.Instance);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddHttpClient();
        builder.Services.AddSingleton(userConfigStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(processRunner);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(sessionLocal);
        builder.Services.AddSingleton(waitHub);
        builder.Services.AddSingleton(delegated);
        builder.Services.AddSingleton(workflowApp);

        WebApplication app = builder.Build();
        app.MapWorkflowApi();
        await app.StartAsync();

        string baseUrl = app.Urls.First();
        HttpClient client = new() { BaseAddress = new Uri(baseUrl) };
        return new UiContractTestHost(app, client, manager, registry, delegated, mcpWorkflowHandler);
    }

    private sealed class UiContractTestHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        HarnessAdapterRegistry adapterRegistry,
        DelegatedWorkflowService delegatedService,
        BoardMcpWorkflowHandler mcpWorkflowHandler) : IAsyncDisposable
    {
        public HttpClient Client => client;
        public BoardRepositoryManager Manager => manager;
        public HarnessAdapterRegistry AdapterRegistry => adapterRegistry;
        public DelegatedWorkflowService DelegatedService => delegatedService;
        public BoardMcpWorkflowHandler McpWorkflowHandler => mcpWorkflowHandler;

        public async ValueTask DisposeAsync()
        {
            client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await manager.DisposeAsync();
        }
    }

    private sealed class StubUiContractAdapter : IHarnessAdapter
    {
        public string Name => AdapterConsts.ADAPTER_PASEO;
        public bool IsAvailable => true;
        public string StatusSummary => "Stub available";
        public string BuildSessionOpenHint(string sessionId) => $"stub:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = $"stub-{Guid.NewGuid():N}", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }
}
