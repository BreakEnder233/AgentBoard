using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class DeliveryQualityGuardsIntegrationTests : IDisposable
{
    private static readonly JsonSerializerOptions CamelJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    private readonly string _tempRoot;
    private readonly ProcessRunner _processRunner = new();

    public DeliveryQualityGuardsIntegrationTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-delivery-guards-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理占用
        }
    }

    // 行为: 交卷期 Advisory 模式不阻断交付，MCP 返回 advisoryWarnings，HTTP 保持顶层 TaskItem 并透出纯 ASCII <=2KB 的 X-AgentBoard-Advisory-Warnings 头
    [Fact]
    public async Task SubmitDeliverable_AdvisoryMode_DoesNotBlock_EmitsMcpAdvisoryWarnings_AndAsciiHttpHeader()
    {
        string userHome = Path.Combine(_tempRoot, "home-advisory");
        string repoPath = await CreateGitRepoAsync("repo-advisory");
        (BoardRepositoryManager repoManager, MultiRepoMcpDispatcher multiMcp) = CreateManagerAndDispatcher(userHome);
        BoardRepositorySummary repo = await repoManager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "AdvisoryGuardsRepo",
            vcsKind: Enum_VcsKind.Git,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = repoManager.ResolveRequiredContext(repo.Id);
        ConfigureAdvisoryGuards(ctx.BoardService.Config);

        // 1) MCP 交卷路径：不阻断、返回 advisoryWarnings、记录 Warning 级 SystemNotice
        TaskItem mcpTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Advisory MCP 交卷告警验证",
            AutoMerge = false,
            PublishImmediately = true,
            AllowedScopes = ["Src/**", "Tests/**"]
        });
        ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == mcpTask.Id);
        VcsWorkspaceLease mcpLease = await ctx.VcsProvider.IsolateAsync(
            ctx.BoardService.GetTaskDetail(mcpTask.Id)!.Task,
            CancellationToken.None);
        ctx.BoardService.BindExecutionContext(mcpTask.Id, "sess-mcp", mcpTask.Title, mcpLease.BranchName, mcpLease.WorkspacePath);
        await WriteViolatingChangesAndCommitAsync(mcpLease.WorkspacePath, "Mcp");

        string mcpRpc = BuildToolCallJsonRpc(1, "board_submit_for_merge", new
        {
            repoId = repo.Id,
            taskId = mcpTask.Id,
            summary = "完成 MCP Advisory 验证提交",
            skipTestCheck = true
        });
        string? mcpRaw = await multiMcp.HandleJsonRpcAsync(mcpRpc, CancellationToken.None);
        Assert.NotNull(mcpRaw);
        using (JsonDocument rpcDoc = JsonDocument.Parse(mcpRaw!))
        {
            JsonElement resultEl = rpcDoc.RootElement.GetProperty("result");
            Assert.False(resultEl.TryGetProperty("isError", out JsonElement isErr) && isErr.GetBoolean(), mcpRaw);
            string textPayload = resultEl.GetProperty("content")[0].GetProperty("text").GetString()!;
            using JsonDocument bodyDoc = JsonDocument.Parse(textPayload);
            Assert.Equal("Done", bodyDoc.RootElement.GetProperty("status").GetString());
            JsonElement warningsEl = bodyDoc.RootElement.GetProperty("advisoryWarnings");
            Assert.Equal(JsonValueKind.Array, warningsEl.ValueKind);
            List<string> warnings = warningsEl.EnumerateArray().Select(e => e.GetString() ?? string.Empty).ToList();
            Assert.Contains(warnings, w => w.Contains("[ScalePolicyWarning]", StringComparison.Ordinal));
            Assert.Contains(warnings, w => w.Contains("[CodeComplexityAdvisory]", StringComparison.Ordinal));
        }

        TaskDetailSnapshot mcpAfter = ctx.BoardService.GetTaskDetail(mcpTask.Id)!;
        Assert.Contains(mcpAfter.Events, e =>
            e.Kind == Enum_EventKind.SystemNotice &&
            string.Equals(e.Detail, "Warning", StringComparison.Ordinal) &&
            e.Message.Contains("[ScalePolicyWarning]", StringComparison.Ordinal));
        Assert.Contains(mcpAfter.Events, e =>
            e.Kind == Enum_EventKind.SystemNotice &&
            string.Equals(e.Detail, "Warning", StringComparison.Ordinal) &&
            e.Message.Contains("[CodeComplexityAdvisory]", StringComparison.Ordinal));

        // 2) HTTP /api/tasks/{taskId}/submit-merge 路径：响应体保持顶层 TaskItem，响应头为纯 ASCII <=2KB 编码
        TaskItem httpTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Advisory HTTP 交卷告警验证",
            AutoMerge = false,
            PublishImmediately = true,
            AllowedScopes = ["Src/**", "Tests/**"]
        });
        ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == httpTask.Id);
        VcsWorkspaceLease httpLease = await ctx.VcsProvider.IsolateAsync(
            ctx.BoardService.GetTaskDetail(httpTask.Id)!.Task,
            CancellationToken.None);
        ctx.BoardService.BindExecutionContext(httpTask.Id, "sess-http", httpTask.Title, httpLease.BranchName, httpLease.WorkspacePath);
        await WriteViolatingChangesAndCommitAsync(httpLease.WorkspacePath, "Http");

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(repoManager);
        builder.Services.AddSingleton(repoManager.AdapterRegistry);
        builder.Services.AddSingleton(repoManager.Notifier);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "antigravity-connection.json")));

        await using WebApplication app = builder.Build();
        app.MapBoardApi();
        await app.StartAsync();

        try
        {
            using HttpClient client = new() { BaseAddress = new Uri(app.Urls.First()) };
            using HttpResponseMessage resp = await client.PostAsJsonAsync(
                $"/api/tasks/{httpTask.Id}/submit-merge?repoId={Uri.EscapeDataString(repo.Id)}",
                new
                {
                    completionSummary = "完成 HTTP Advisory 验证提交",
                    skipTestCheck = true
                });

            string body = await resp.Content.ReadAsStringAsync();
            Assert.True(resp.StatusCode == HttpStatusCode.OK, $"Expected 200 OK, got {resp.StatusCode}: {body}");

            // 顶层 JSON 必须保持为 TaskItem 契约
            using (JsonDocument bodyDoc = JsonDocument.Parse(body))
            {
                Assert.Equal(httpTask.Id, bodyDoc.RootElement.GetProperty("id").GetInt64());
                Assert.Equal("Done", bodyDoc.RootElement.GetProperty("status").GetString());
                Assert.Equal(httpTask.Title, bodyDoc.RootElement.GetProperty("title").GetString());
                Assert.False(bodyDoc.RootElement.TryGetProperty("task", out _));
            }

            Assert.True(resp.Headers.TryGetValues(BoardApiEndpoints.HEADER_ADVISORY_WARNINGS, out IEnumerable<string>? headerValues));
            string rawHeader = Assert.Single(headerValues);
            Assert.False(string.IsNullOrWhiteSpace(rawHeader));
            Assert.True(rawHeader.Length <= BoardApiEndpoints.MAX_ADVISORY_WARNINGS_HEADER_BYTES);
            Assert.All(rawHeader, c => Assert.True(c <= 0x7F, $"响应头包含非 ASCII 字符: U+{(int)c:X4}"));

            string decoded = Uri.UnescapeDataString(rawHeader);
            Assert.Contains("[ScalePolicyWarning]", decoded, StringComparison.Ordinal);
            Assert.Contains("[CodeComplexityAdvisory]", decoded, StringComparison.Ordinal);
        }
        finally
        {
            await app.StopAsync();
        }

        // 3) 超长中文 + 代理对告警截断测试：严格 <=2048 ASCII 字节且可无损解码
        string hugeChineseWarning = string.Concat(Enumerable.Repeat("中文告警🚀复杂度超阈值；", 120));
        string encodedHuge = BoardApiEndpoints.EncodeAdvisoryWarningsHeaderValue([hugeChineseWarning]);
        Assert.True(encodedHuge.Length <= BoardApiEndpoints.MAX_ADVISORY_WARNINGS_HEADER_BYTES);
        Assert.All(encodedHuge, c => Assert.True(c <= 0x7F));
        string decodedHuge = Uri.UnescapeDataString(encodedHuge);
        Assert.EndsWith("...", decodedHuge, StringComparison.Ordinal);
        Assert.StartsWith("中文告警", decodedHuge, StringComparison.Ordinal);
    }

    // 行为: 交卷期 Strict 模式对测试体量违规抛出 TEST_SCALE_POLICY_VIOLATION，对生产代码复杂度违规抛出 CODE_COMPLEXITY_VIOLATION
    [Fact]
    public async Task SubmitDeliverable_StrictMode_BlocksScaleAndComplexityViolations()
    {
        string userHome = Path.Combine(_tempRoot, "home-strict");
        string repoPath = await CreateGitRepoAsync("repo-strict");
        (BoardRepositoryManager repoManager, _) = CreateManagerAndDispatcher(userHome);
        BoardRepositorySummary repo = await repoManager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "StrictGuardsRepo",
            vcsKind: Enum_VcsKind.Git,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = repoManager.ResolveRequiredContext(repo.Id);
        ctx.BoardService.Config.RequireTestBeforeSubmit = false;
        ctx.BoardService.Config.ReviewPolicy = Enum_ReviewPolicy.None;
        ctx.BoardService.Config.RequireParentAuditRound = false;
        ctx.BoardService.Config.ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared;

        // A) VerifyScalePolicy = Strict 阻断
        ctx.BoardService.Config.VerifyScalePolicy = new VerifyScalePolicyConfig
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            MaxAddedTestMethods = 1,
            MaxAddedTestLines = 500,
            MaxTotalAddedTestFiles = 5
        };
        ctx.BoardService.Config.CodeComplexityPolicy = new CodeComplexityPolicyConfig { Enabled = false };

        TaskItem scaleTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Strict 体量阻断工单",
            AutoMerge = false,
            PublishImmediately = true,
            AllowedScopes = ["Tests/**"]
        });
        ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == scaleTask.Id);
        VcsWorkspaceLease scaleLease = await ctx.VcsProvider.IsolateAsync(
            ctx.BoardService.GetTaskDetail(scaleTask.Id)!.Task,
            CancellationToken.None);
        ctx.BoardService.BindExecutionContext(scaleTask.Id, "sess-strict-scale", scaleTask.Title, scaleLease.BranchName, scaleLease.WorkspacePath);
        await WriteFileAndCommitAsync(scaleLease.WorkspacePath, "Tests/StrictScaleTests.cs", """
            public sealed class StrictScaleTests
            {
                [Fact] public void Case1() {}
                [Fact] public void Case2() {}
            }
            """, "add oversized tests");

        GovernanceGateException scaleEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            ctx.Coordinator.SubmitTaskDeliverableWithOutcomeAsync(scaleTask.Id, "strict scale", CancellationToken.None, skipTestCheck: true));
        Assert.Equal("TEST_SCALE_POLICY_VIOLATION", scaleEx.Code);

        // B) CodeComplexityPolicy = Strict 阻断
        ctx.BoardService.Config.VerifyScalePolicy = new VerifyScalePolicyConfig { Enabled = false };
        ctx.BoardService.Config.CodeComplexityPolicy = new CodeComplexityPolicyConfig
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
            MaxCyclomaticComplexity = 2,
            MaxNestingDepth = 1,
            MaxConstructorParameters = 2
        };

        TaskItem complexityTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Strict 复杂度阻断工单",
            AutoMerge = false,
            PublishImmediately = true,
            AllowedScopes = ["Src/**"]
        });
        ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == complexityTask.Id);
        VcsWorkspaceLease complexityLease = await ctx.VcsProvider.IsolateAsync(
            ctx.BoardService.GetTaskDetail(complexityTask.Id)!.Task,
            CancellationToken.None);
        ctx.BoardService.BindExecutionContext(complexityTask.Id, "sess-strict-cc", complexityTask.Title, complexityLease.BranchName, complexityLease.WorkspacePath);
        await WriteFileAndCommitAsync(complexityLease.WorkspacePath, "Src/StrictComplex.cs", BuildComplexCSharpSource("StrictComplex"), "add complex prod code");

        GovernanceGateException ccEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            ctx.Coordinator.SubmitTaskDeliverableWithOutcomeAsync(complexityTask.Id, "strict complexity", CancellationToken.None, skipTestCheck: true));
        Assert.Equal("CODE_COMPLEXITY_VIOLATION", ccEx.Code);
    }

    // 行为: 当 SkippedBaselineUnavailableFiles 非空时，无论 Advisory 还是 Strict 模式均写入 Warning 级 SystemNotice 并透出至 AdvisoryWarnings
    [Theory]
    [InlineData(Enum_GuardEnforcementMode.Advisory)]
    [InlineData(Enum_GuardEnforcementMode.Strict)]
    public async Task EvaluateDeliveryQualityGuards_SkippedBaselineUnavailable_AlwaysWritesWarningNotice_AndEmitsAdvisoryWarning(
        Enum_GuardEnforcementMode mode)
    {
        string workDir = Path.Combine(_tempRoot, $"skip-baseline-{mode}");
        Directory.CreateDirectory(workDir);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = $"skip-repo-{mode}",
            RepositoryRoot = workDir,
            DataDirectory = Path.Combine(workDir, ".data"),
            CodeComplexityPolicy = new CodeComplexityPolicyConfig
            {
                Enabled = true,
                EnforcementMode = mode,
                CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
                MaxCyclomaticComplexity = 15,
                MaxNestingDepth = 4,
                MaxConstructorParameters = 8
            }
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, cfg, notifier);
        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = $"基线不可用告警验证 ({mode})",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        TaskDetailSnapshot detail = board.GetTaskDetail(task.Id)!;

        // 模拟 Directory x InPlaceBackup 基线备份截断，ExportBaselineBytesAsync 抛出 InvalidOperationException
        BaselineUnavailableVcsProvider vcsStub = new(
            candidateFiles: new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                ["Src/UnbackedService.cs"] = "public sealed class UnbackedService { public int Add(int a, int b) => a + b; }"
            });

        // 同时验证 TaskDeliveryGateService 保持原 6 参构造函数签名未变
        TaskDeliveryGateService gateService = new(board, vcsStub, governanceService: null, testQueueService: null, storageService: null, knowledgeService: null);

        VcsCandidateSnapshot candidate = new()
        {
            BaselineId = "in-place-backup-truncated",
            Fingerprint = "fp-truncated-1",
            Files = new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
            {
                ["Src/UnbackedService.cs"] = new VcsFileEntry
                {
                    RelativePath = "Src/UnbackedService.cs",
                    ChangeKind = VcsFileChangeKind.Modified
                }
            },
            ChangedPaths = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "Src/UnbackedService.cs" }
        };

        DeliveryQualityGuardsEvaluationOutcome outcome = await gateService.EvaluateDeliveryQualityGuardsAsync(
            detail,
            candidate,
            candidate.Files,
            _processRunner,
            NullLogger.Instance,
            CancellationToken.None);

        Assert.NotNull(outcome.CodeComplexityResult);
        Assert.Contains("Src/UnbackedService.cs", outcome.CodeComplexityResult!.SkippedBaselineUnavailableFiles);
        Assert.Contains(outcome.AdvisoryWarnings, w =>
            w.Contains("[CodeComplexityWarning]", StringComparison.Ordinal) &&
            w.Contains("Src/UnbackedService.cs", StringComparison.Ordinal));

        TaskDetailSnapshot updatedDetail = board.GetTaskDetail(task.Id)!;
        Assert.Contains(updatedDetail.Events, e =>
            e.Kind == Enum_EventKind.SystemNotice &&
            string.Equals(e.Detail, "Warning", StringComparison.Ordinal) &&
            e.Message.Contains("Src/UnbackedService.cs", StringComparison.Ordinal));
    }

    // 行为: BoardSnapshotPayloadBuilder.Build 应自动热重载主配置并在 config.governanceGuards 中投影 verifyScale 与 codeComplexity 摘要
    [Fact]
    public void BoardSnapshotPayloadBuilder_HotReloadsMainConfig_AndProjectsGovernanceGuards()
    {
        string repoRoot = Path.Combine(_tempRoot, "snapshot-hotreload");
        Directory.CreateDirectory(repoRoot);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "snapshot-hotreload-repo",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(repoRoot, ".data")
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, cfg, notifier);
        BoardSnapshotPayloadBuilder builder = new(
            board,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier));

        // 1) 初始无 .agentboard.json -> 默认关闭
        using (JsonDocument beforeDoc = JsonDocument.Parse(JsonSerializer.Serialize(builder.Build(null), CamelJsonOptions)))
        {
            JsonElement guards = beforeDoc.RootElement.GetProperty("config").GetProperty("governanceGuards");
            Assert.False(guards.GetProperty("verifyScale").GetProperty("enabled").GetBoolean());
            Assert.False(guards.GetProperty("codeComplexity").GetProperty("enabled").GetBoolean());
        }

        // 2) 磁盘写入新 .agentboard.json -> 再次 Build 自动热重载并投影
        string configPath = Path.Combine(repoRoot, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME);
        File.WriteAllText(configPath, """
            {
              "repositoryName": "HotReloadSnapshotTest",
              "verifyScalePolicy": {
                "enabled": true,
                "enforcementMode": "Advisory",
                "maxAddedTestMethods": 25,
                "maxAddedTestLines": 500,
                "maxTotalAddedTestFiles": 8
              },
              "codeComplexityPolicy": {
                "enabled": true,
                "enforcementMode": "Advisory",
                "checkMode": "IncrementalOnly",
                "maxCyclomaticComplexity": 18,
                "maxNestingDepth": 4,
                "maxConstructorParameters": 8,
                "excludePositionalRecords": true
              }
            }
            """, Encoding.UTF8);

        using (JsonDocument afterDoc = JsonDocument.Parse(JsonSerializer.Serialize(builder.Build(null), CamelJsonOptions)))
        {
            JsonElement guards = afterDoc.RootElement.GetProperty("config").GetProperty("governanceGuards");
            JsonElement verifyScale = guards.GetProperty("verifyScale");
            Assert.True(verifyScale.GetProperty("enabled").GetBoolean());
            Assert.Equal("Advisory", verifyScale.GetProperty("enforcementMode").GetString());
            Assert.Equal(25, verifyScale.GetProperty("maxAddedTestMethods").GetInt32());

            JsonElement codeComplexity = guards.GetProperty("codeComplexity");
            Assert.True(codeComplexity.GetProperty("enabled").GetBoolean());
            Assert.Equal("Advisory", codeComplexity.GetProperty("enforcementMode").GetString());
            Assert.Equal("IncrementalOnly", codeComplexity.GetProperty("checkMode").GetString());
            Assert.Equal(18, codeComplexity.GetProperty("maxCyclomaticComplexity").GetInt32());
            Assert.Equal(4, codeComplexity.GetProperty("maxNestingDepth").GetInt32());
            Assert.Equal(8, codeComplexity.GetProperty("maxConstructorParameters").GetInt32());
            Assert.True(codeComplexity.GetProperty("excludePositionalRecords").GetBoolean());
        }
    }

    // 行为: Git 模式下上游 main 推进并简化旧复杂方法后，未变基并行分支仅新增简单方法时，交卷复杂度门禁按 git merge-base 对比真实分叉点且 Strict 模式不误阻断
    [Fact]
    public async Task SubmitDeliverable_GitMainAdvancesAndSimplifiesLegacyMethod_StrictModeUsesMergeBaseAndDoesNotFalsePositive()
    {
        string userHome = Path.Combine(_tempRoot, "home-git-merge-base");
        string repoPath = await CreateGitRepoAsync("repo-git-merge-base");

        const string legacyFileRel = "Src/LegacyService.cs";
        const string legacyHeavyC0 = """
            namespace Demo;

            public sealed class LegacyService
            {
                public int LegacyHeavy(int x, bool flag1, bool flag2)
                {
                    if (x > 0)
                    {
                        if (flag1)
                        {
                            if (flag2)
                            {
                                return x + 1;
                            }
                            return x + 2;
                        }
                        return x + 3;
                    }
                    return flag1 || flag2 ? -1 : 0;
                }
            }
            """;
        await WriteFileAndCommitAsync(repoPath, legacyFileRel, legacyHeavyC0, "seed legacy heavy method at C0");

        (BoardRepositoryManager repoManager, _) = CreateManagerAndDispatcher(userHome);
        BoardRepositorySummary repo = await repoManager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "GitMergeBaseComplexityRepo",
            vcsKind: Enum_VcsKind.Git,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = repoManager.ResolveRequiredContext(repo.Id);
        ctx.BoardService.Config.RequireTestBeforeSubmit = false;
        ctx.BoardService.Config.ReviewPolicy = Enum_ReviewPolicy.None;
        ctx.BoardService.Config.RequireParentAuditRound = false;
        ctx.BoardService.Config.ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared;
        ctx.BoardService.Config.VerifyScalePolicy = new VerifyScalePolicyConfig { Enabled = false };
        ctx.BoardService.Config.CodeComplexityPolicy = new CodeComplexityPolicyConfig
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
            MaxCyclomaticComplexity = 2,
            MaxNestingDepth = 1,
            MaxConstructorParameters = 8
        };

        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "并行分支相对 merge-base 增量校验",
            AutoMerge = false,
            PublishImmediately = true,
            AllowedScopes = ["Src/**"]
        });
        ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await ctx.VcsProvider.IsolateAsync(
            ctx.BoardService.GetTaskDetail(task.Id)!.Task,
            CancellationToken.None);
        ctx.BoardService.BindExecutionContext(task.Id, "sess-mb", task.Title, lease.BranchName, lease.WorkspacePath);

        // 上游 main 推进到 C1：将 LegacyHeavy 重构简化至阈值以下
        const string simplifiedMainC1 = """
            namespace Demo;

            public sealed class LegacyService
            {
                public int LegacyHeavy(int x, bool flag1, bool flag2) => x;
            }
            """;
        await WriteFileAndCommitAsync(repoPath, legacyFileRel, simplifiedMainC1, "simplify legacy method on main at C1");

        // 并行分支仍基于 C0：保留 LegacyHeavy 未恶化，仅新增一个简单方法
        const string branchUpdated = """
            namespace Demo;

            public sealed class LegacyService
            {
                public int LegacyHeavy(int x, bool flag1, bool flag2)
                {
                    if (x > 0)
                    {
                        if (flag1)
                        {
                            if (flag2)
                            {
                                return x + 1;
                            }
                            return x + 2;
                        }
                        return x + 3;
                    }
                    return flag1 || flag2 ? -1 : 0;
                }

                public int SimpleHelper(int y) => y + 1;
            }
            """;
        await WriteFileAndCommitAsync(lease.WorkspacePath, legacyFileRel, branchUpdated, "add simple helper on task branch");

        SubmitTaskDeliverableOutcome outcome = await ctx.Coordinator.SubmitTaskDeliverableWithOutcomeAsync(
            task.Id,
            completionSummary: "仅新增简单方法，未恶化基线旧方法",
            skipTestCheck: true,
            cancellationToken: CancellationToken.None);

        Assert.Equal(Enum_TaskStatus.Done, outcome.Task.Status);
        Assert.Empty(outcome.AdvisoryWarnings);
    }

    private static void ConfigureAdvisoryGuards(BoardProjectConfig cfg)
    {
        cfg.RequireTestBeforeSubmit = false;
        cfg.ReviewPolicy = Enum_ReviewPolicy.None;
        cfg.RequireParentAuditRound = false;
        cfg.ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared;
        cfg.VerifyScalePolicy = new VerifyScalePolicyConfig
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Advisory,
            MaxAddedTestMethods = 1,
            MaxAddedTestLines = 500,
            MaxTotalAddedTestFiles = 5
        };
        cfg.CodeComplexityPolicy = new CodeComplexityPolicyConfig
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Advisory,
            CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
            MaxCyclomaticComplexity = 2,
            MaxNestingDepth = 1,
            MaxConstructorParameters = 2
        };
    }

    private async Task<string> CreateGitRepoAsync(string folderName)
    {
        string repoDir = Path.Combine(_tempRoot, folderName);
        await TestGitHelper.InitRepoAsync(_processRunner, repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "README.md"), "# Seed\n", TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, repoDir, "initial commit");
        return repoDir;
    }

    private async Task WriteViolatingChangesAndCommitAsync(string workspacePath, string suffix)
    {
        string srcPath = Path.Combine(workspacePath, "Src", $"ComplexFeature{suffix}.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(srcPath)!);
        await File.WriteAllTextAsync(srcPath, BuildComplexCSharpSource($"ComplexFeature{suffix}"), TestGitHelper.Utf8NoBom);

        string testPath = Path.Combine(workspacePath, "Tests", $"Oversized{suffix}Tests.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(testPath)!);
        await File.WriteAllTextAsync(testPath, $$"""
            public sealed class Oversized{{suffix}}Tests
            {
                [Fact] public void TestOne() {}
                [Fact] public void TestTwo() {}
            }
            """, TestGitHelper.Utf8NoBom);

        await TestGitHelper.CommitAllAsync(_processRunner, workspacePath, $"add violating changes {suffix}");
    }

    private async Task WriteFileAndCommitAsync(string workspacePath, string relativePath, string content, string message)
    {
        string fullPath = Path.Combine(workspacePath, relativePath.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(fullPath)!);
        await File.WriteAllTextAsync(fullPath, content, TestGitHelper.Utf8NoBom);
        await TestGitHelper.CommitAllAsync(_processRunner, workspacePath, message);
    }

    private static string BuildComplexCSharpSource(string className) => $$"""
        namespace Demo;

        public sealed class {{className}}
        {
            public {{className}}(int a, int b, int c)
            {
            }

            public int Compute(int x, bool flag1, bool flag2)
            {
                if (x > 0)
                {
                    if (flag1)
                    {
                        if (flag2)
                        {
                            return x + 1;
                        }
                        return x + 2;
                    }
                    return x + 3;
                }
                return flag1 || flag2 ? -1 : 0;
            }
        }
        """;

    private (BoardRepositoryManager Manager, MultiRepoMcpDispatcher Dispatcher) CreateManagerAndDispatcher(string userHome)
    {
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager manager = new(userConfigStore, notifier, registry, _processRunner, logStore, NullLoggerFactory.Instance);
        MultiRepoMcpDispatcher dispatcher = new(manager, NullLogger<MultiRepoMcpDispatcher>.Instance);
        return (manager, dispatcher);
    }

    private static string BuildToolCallJsonRpc(int id, string toolName, object arguments)
    {
        return JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, CamelJsonOptions);
    }

    private sealed class BaselineUnavailableVcsProvider : IVcsWorkspaceProvider
    {
        private readonly IReadOnlyDictionary<string, string> _candidateFiles;

        public BaselineUnavailableVcsProvider(IReadOnlyDictionary<string, string> candidateFiles)
        {
            _candidateFiles = candidateFiles;
        }

        public Enum_VcsKind Kind => Enum_VcsKind.Directory;

        public VcsCapabilities Capabilities { get; } = new()
        {
            VcsKind = Enum_VcsKind.Directory,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            UsesInPlaceWorkspace = true,
            SupportsLocalCommit = false,
            SupportsAutoStageCommit = false,
            SupportsParallelExecution = false,
            SupportsParallelTest = false
        };

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
            => throw new NotSupportedException();

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<string?> GetBaselineIdAsync(bool refreshFromRemote = false, CancellationToken cancellationToken = default)
            => Task.FromResult<string?>("base-0");

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(_candidateFiles.Keys, StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => throw new NotSupportedException();

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
        {
            if (_candidateFiles.TryGetValue(relativePath, out string? content))
            {
                return Task.FromResult<byte[]?>(Encoding.UTF8.GetBytes(content));
            }

            return Task.FromResult<byte[]?>(null);
        }

        public Task<byte[]?> ExportBaselineBytesAsync(
            TaskItem task,
            string relativePath,
            string? baselineRefOverride = null,
            CancellationToken cancellationToken = default)
        {
            throw new InvalidOperationException($"模拟 Directory InPlaceBackup 基线备份不可用：{relativePath}");
        }

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => throw new NotSupportedException();

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);
    }

    private sealed class StubHarnessAdapter : IHarnessAdapter
    {
        public StubHarnessAdapter(string name, bool isAvailable)
        {
            Name = name;
            IsAvailable = isAvailable;
        }

        public string Name { get; }
        public bool IsAvailable { get; }
        public string StatusSummary => IsAvailable ? "就绪" : "未连接";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "stub-session", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
