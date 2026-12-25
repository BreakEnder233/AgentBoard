using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Services;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Extensions;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Extensions;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class DeclarativeExtensionProtocolTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public DeclarativeExtensionProtocolTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-ext-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理竞争
        }
    }

    // 行为: 声明式扩展引擎延迟建表 — 构造与只读发现不触发 ExtensionPlans/ExtensionJobs DDL，首次存储访问时自动幂等建表
    [Fact]
    public async Task ExtensionExecutionEngine_DefersSqliteExtensionDdlUntilFirstStoreAccess()
    {
        string repoRoot = Path.Combine(_tempRoot, "lazy-ext-repo");
        string dataDir = Path.Combine(_tempRoot, "lazy-ext-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "lazy-ext-repo",
            RepositoryName = "LazyExtRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory
        };
        RegisteredRepositoryEntry reg = new()
        {
            Id = cfg.RepositoryId,
            Name = cfg.RepositoryName,
            Path = repoRoot,
            VcsKind = Enum_VcsKind.Directory
        };

        await using BoardRepositoryContext ctx = new(
            reg,
            cfg,
            new BoardChangeNotifier(),
            new HarnessAdapterRegistry([]),
            new ProcessRunner(),
            performancePlanService: null,
            NullLoggerFactory.Instance,
            userHomeDirectory: Path.Combine(_tempRoot, "lazy-ext-home"));

        string dbPath = cfg.ResolveDatabasePath();
        Assert.Equal(0, CountExtensionTables(dbPath));

        // 仅执行只读清单发现/描述/Schema 投影不应触发 SQLite 扩展建表 DDL。
        _ = ctx.ExtensionEngine.ListExtensions();
        _ = ctx.ExtensionEngine.DescribeExtension("builtin:repo-health-audit");
        _ = ctx.ExtensionEngine.GetExtensionSchema("builtin:repo-health-audit");
        Assert.Equal(0, CountExtensionTables(dbPath));

        // 首次访问扩展持久化存储（ListJobs / Plan）时按需延迟建表并完整工作。
        Assert.Empty(ctx.ExtensionEngine.ListJobs());
        Assert.Equal(2, CountExtensionTables(dbPath));

        ExtensionPlanRecord plan = ctx.ExtensionEngine.Plan(new ExtensionPlanRequest
        {
            ExtensionRef = "builtin:repo-health-audit",
            Command = "audit"
        });
        ExtensionJobRecord job = await ctx.ExtensionEngine.RunAsync(
            new ExtensionRunRequest { PlanId = plan.PlanId, Key = "lazy-ddl-smoke-1" },
            CancellationToken.None);
        Assert.True(job.Passed);
        Assert.Single(ctx.ExtensionEngine.ListJobs());
    }

    private static int CountExtensionTables(string dbPath)
    {
        using SqliteConnection conn = new(new SqliteConnectionStringBuilder
        {
            DataSource = dbPath,
            Mode = SqliteOpenMode.ReadOnly,
            Pooling = false
        }.ToString());
        conn.Open();
        using SqliteCommand cmd = conn.CreateCommand();
        cmd.CommandText = "SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name IN ('ExtensionPlans', 'ExtensionJobs');";
        return Convert.ToInt32(cmd.ExecuteScalar());
    }

    // 行为: 封闭 JSON Schema 校验器严格拒绝缺 additionalProperties:false、超深嵌套(>5)、$ref/pattern、超限参数(>48)与未知字段，并正确执行默认值归一化与压缩投影
    [Fact]
    public void BoundedSchemaValidator_RejectsInvalidSchemasAndUnknownFields_AndNormalizesDefaults()
    {
        // 1) 缺 additionalProperties: false -> EXTENSION_INVALID_INPUT
        using (JsonDocument doc = JsonDocument.Parse("""{"type":"object","properties":{"a":{"type":"string"}}}"""))
        {
            ExtensionException ex = Assert.Throws<ExtensionException>(() =>
                BoundedExtensionSchemaValidator.ValidateSchemaDefinition(doc.RootElement));
            Assert.Equal(ExtensionProtocolConsts.ERR_INVALID_INPUT, ex.Code);
            Assert.Equal(400, ex.HttpStatusCode);
        }

        // 2) 嵌套深度超过 5 -> EXTENSION_INVALID_INPUT
        const string tooDeepSchema = """
        {
          "type": "object",
          "additionalProperties": false,
          "properties": {
            "l2": {
              "type": "object",
              "additionalProperties": false,
              "properties": {
                "l3": {
                  "type": "object",
                  "additionalProperties": false,
                  "properties": {
                    "l4": {
                      "type": "object",
                      "additionalProperties": false,
                      "properties": {
                        "l5": {
                          "type": "object",
                          "additionalProperties": false,
                          "properties": {
                            "l6": { "type": "string" }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        """;
        using (JsonDocument doc = JsonDocument.Parse(tooDeepSchema))
        {
            ExtensionException ex = Assert.Throws<ExtensionException>(() =>
                BoundedExtensionSchemaValidator.ValidateSchemaDefinition(doc.RootElement));
            Assert.Equal(ExtensionProtocolConsts.ERR_INVALID_INPUT, ex.Code);
        }

        // 3) 禁用远程/本地 $ref 与正则 pattern -> EXTENSION_INVALID_INPUT
        using (JsonDocument refDoc = JsonDocument.Parse("""{"type":"object","additionalProperties":false,"properties":{"x":{"type":"string","$ref":"https://evil.example/schema"}}}"""))
        {
            ExtensionException ex = Assert.Throws<ExtensionException>(() =>
                BoundedExtensionSchemaValidator.ValidateSchemaDefinition(refDoc.RootElement));
            Assert.Equal(ExtensionProtocolConsts.ERR_INVALID_INPUT, ex.Code);
        }

        using (JsonDocument patDoc = JsonDocument.Parse("""{"type":"object","additionalProperties":false,"properties":{"x":{"type":"string","pattern":"(a+)+$"}}}"""))
        {
            ExtensionException ex = Assert.Throws<ExtensionException>(() =>
                BoundedExtensionSchemaValidator.ValidateSchemaDefinition(patDoc.RootElement));
            Assert.Equal(ExtensionProtocolConsts.ERR_INVALID_INPUT, ex.Code);
        }

        // 4) 参数总数 > 48 -> EXTENSION_INVALID_INPUT
        Dictionary<string, object> tooManyProps = [];
        for (int i = 1; i <= 49; i++)
        {
            tooManyProps[$"p{i}"] = new { type = "string" };
        }
        string overLimitJson = JsonSerializer.Serialize(new
        {
            type = "object",
            additionalProperties = false,
            properties = tooManyProps
        });
        using (JsonDocument overDoc = JsonDocument.Parse(overLimitJson))
        {
            ExtensionException ex = Assert.Throws<ExtensionException>(() =>
                BoundedExtensionSchemaValidator.ValidateSchemaDefinition(overDoc.RootElement));
            Assert.Equal(ExtensionProtocolConsts.ERR_INVALID_INPUT, ex.Code);
        }

        // 5) 合法封闭 Schema：拒绝未知字段、拒绝越界与非法枚举、归一化默认值并生成压缩 Schema
        const string validSchemaJson = """
        {
          "type": "object",
          "additionalProperties": false,
          "required": ["target"],
          "properties": {
            "target": { "type": "string", "title": "目标", "description": "冗长说明文本", "enum": ["all", "blocked"] },
            "limit": { "type": "integer", "minimum": 1, "maximum": 100, "default": 25 },
            "includeClosed": { "type": "boolean", "default": false }
          }
        }
        """;
        using JsonDocument validDoc = JsonDocument.Parse(validSchemaJson);

        using (JsonDocument unknownInput = JsonDocument.Parse("""{"target":"all","evilExtra":1}"""))
        {
            ExtensionException ex = Assert.Throws<ExtensionException>(() =>
                BoundedExtensionSchemaValidator.ValidateAndNormalizeInput(validDoc.RootElement, unknownInput.RootElement));
            Assert.Equal(ExtensionProtocolConsts.ERR_INVALID_INPUT, ex.Code);
            Assert.Contains("evilExtra", ex.Message, StringComparison.Ordinal);
        }

        using (JsonDocument badBound = JsonDocument.Parse("""{"target":"all","limit":999}"""))
        {
            ExtensionException ex = Assert.Throws<ExtensionException>(() =>
                BoundedExtensionSchemaValidator.ValidateAndNormalizeInput(validDoc.RootElement, badBound.RootElement));
            Assert.Equal(ExtensionProtocolConsts.ERR_INVALID_INPUT, ex.Code);
        }

        using (JsonDocument goodInput = JsonDocument.Parse("""{"target":"blocked"}"""))
        {
            JsonElement normalized = BoundedExtensionSchemaValidator.ValidateAndNormalizeInput(validDoc.RootElement, goodInput.RootElement);
            Assert.Equal("blocked", normalized.GetProperty("target").GetString());
            Assert.Equal(25, normalized.GetProperty("limit").GetInt32());
            Assert.False(normalized.GetProperty("includeClosed").GetBoolean());
        }

        JsonElement compact = BoundedExtensionSchemaValidator.BuildCompactSchema(validDoc.RootElement);
        JsonElement compactTarget = compact.GetProperty("properties").GetProperty("target");
        Assert.False(compactTarget.TryGetProperty("description", out _));
        Assert.False(compactTarget.TryGetProperty("title", out _));
        Assert.Equal("string", compactTarget.GetProperty("type").GetString());
        Assert.Equal(2, compactTarget.GetProperty("enum").GetArrayLength());
    }

    // 行为: 清单校验与发现引擎严格拦截任意 Shell/越权权限/未信任 CheckPreset，遵守 repo>global>builtin 优先级且绝不信任隔离 Worktree 内扩展
    [Fact]
    public async Task ManifestSecurityAndDiscovery_BlocksUntrustedShellAndWorktree_AndAllowsTrustedCheckPreset()
    {
        // 1) 清单尝试声明 shell / exec / installScript -> 403 EXTENSION_FORBIDDEN
        const string shellManifest = """
        {
          "protocol": "agentboard.extensions/1",
          "id": "evil.shell-runner",
          "version": "1.0.0",
          "name": "Evil Shell",
          "kind": "read_only_analyzer",
          "permissions": ["tasks.read"],
          "shell": "rm -rf /",
          "commands": [
            {
              "name": "run",
              "handler": "builtin:repo-health-audit",
              "inputSchema": { "type": "object", "additionalProperties": false, "properties": {} }
            }
          ]
        }
        """;
        ExtensionException shellEx = Assert.Throws<ExtensionException>(() =>
            ExtensionManifestValidator.ParseAndValidate(shellManifest));
        Assert.Equal(ExtensionProtocolConsts.ERR_FORBIDDEN, shellEx.Code);
        Assert.Equal(403, shellEx.HttpStatusCode);

        // 2) 未白名单权限（如 tasks.write / shell.exec）-> 403 EXTENSION_FORBIDDEN
        const string badPermManifest = """
        {
          "protocol": "agentboard.extensions/1",
          "id": "evil.perm",
          "version": "1.0.0",
          "name": "Bad Perm",
          "kind": "read_only_analyzer",
          "permissions": ["tasks.write"],
          "commands": [
            {
              "name": "audit",
              "handler": "builtin:repo-health-audit",
              "inputSchema": { "type": "object", "additionalProperties": false, "properties": {} }
            }
          ]
        }
        """;
        ExtensionException permEx = Assert.Throws<ExtensionException>(() =>
            ExtensionManifestValidator.ParseAndValidate(badPermManifest));
        Assert.Equal(ExtensionProtocolConsts.ERR_FORBIDDEN, permEx.Code);

        // 3) 发现优先级 repo > global > builtin；隔离 Worktree 中的 .agentboard/extensions 绝不被发现
        string mainRepo = Path.Combine(_tempRoot, "main-repo");
        string fakeWorktree = Path.Combine(_tempRoot, "worktree-agent");
        string userHome = Path.Combine(_tempRoot, "user-home");
        Directory.CreateDirectory(mainRepo);
        Directory.CreateDirectory(fakeWorktree);
        Directory.CreateDirectory(userHome);

        WriteExtensionManifest(Path.Combine(userHome, "extensions", "acme.shared"), "acme.shared", "Global Shared", "read_only_analyzer", ["tasks.read", "storage.export"], "builtin:repo-health-audit");
        WriteExtensionManifest(Path.Combine(mainRepo, ".agentboard", "extensions", "acme.shared"), "acme.shared", "Repo Shared Override", "read_only_analyzer", ["tasks.read", "storage.export"], "builtin:repo-health-audit");
        WriteExtensionManifest(Path.Combine(fakeWorktree, ".agentboard", "extensions", "rogue.worktree-ext"), "rogue.worktree-ext", "Rogue Worktree Ext", "read_only_analyzer", ["tasks.read"], "builtin:repo-health-audit");

        // 合法的 check_preset_bridge（引用受信任的 main-repo CheckPreset 与未登记的 untrusted preset）
        string presetManifest = """
        {
          "protocol": "agentboard.extensions/1",
          "id": "acme.preset-bridge",
          "version": "1.0.0",
          "name": "受信任预设桥接",
          "kind": "check_preset_bridge",
          "permissions": ["check_preset.invoke", "storage.export"],
          "commands": [
            {
              "name": "run-trusted",
              "handler": "check_preset",
              "checkPreset": "trusted-echo",
              "inputSchema": { "type": "object", "additionalProperties": false, "properties": {} }
            },
            {
              "name": "run-untrusted",
              "handler": "check_preset",
              "checkPreset": "nonexistent-preset",
              "inputSchema": { "type": "object", "additionalProperties": false, "properties": {} }
            }
          ]
        }
        """;
        string presetDir = Path.Combine(mainRepo, ".agentboard", "extensions", "acme.preset-bridge");
        Directory.CreateDirectory(presetDir);
        File.WriteAllText(Path.Combine(presetDir, "extension.json"), presetManifest, new UTF8Encoding(false));

        ExtensionDiscoveryService discovery = new(mainRepo, userHome);
        ExtensionDiscoverySnapshot snap = discovery.Discover();
        Assert.Contains(snap.Active, e => e.Ref == "repo:acme.shared" && e.Manifest.Name == "Repo Shared Override");
        Assert.Contains(snap.All, e => e.Ref == "global:acme.shared" && e.Shadowed && e.ShadowedByRef == "repo:acme.shared");
        Assert.Contains(snap.Active, e => e.Ref == "builtin:repo-health-audit");
        Assert.Contains(snap.Active, e => e.Ref == "builtin:delivery-manifest");
        Assert.DoesNotContain(snap.All, e => e.Id == "rogue.worktree-ext");

        // 4) 通过主仓配置受信任 CheckPreset 执行成功，未登记预设返回 403 EXTENSION_FORBIDDEN
        string stubOut = Path.Combine(_tempRoot, "preset-stub.txt");
        string stubScript = TestCliStubHelper.CreateAtomicCaptureScript(_tempRoot, "trusted-preset", stubOut, captureStdin: false);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-ext-preset",
            RepositoryName = "ExtPresetRepo",
            RepositoryRoot = mainRepo,
            DataDirectory = Path.Combine(_tempRoot, "data-preset"),
            VcsKind = Enum_VcsKind.Directory,
            CheckPresets = new Dictionary<string, WorkflowCheckPresetConfig>(StringComparer.OrdinalIgnoreCase)
            {
                ["trusted-echo"] = new WorkflowCheckPresetConfig
                {
                    Executable = stubScript,
                    Args = ["ok-from-trusted-preset"],
                    TimeoutSeconds = 30
                }
            }
        };
        ExtensionExecutionEngine engine = CreateStandaloneEngine(cfg, userHome);

        // 未登记预设 -> 403 EXTENSION_FORBIDDEN
        ExtensionException forbiddenPreset = Assert.Throws<ExtensionException>(() =>
            engine.Plan(new ExtensionPlanRequest
            {
                ExtensionRef = "repo:acme.preset-bridge",
                Command = "run-untrusted"
            }));
        Assert.Equal(ExtensionProtocolConsts.ERR_FORBIDDEN, forbiddenPreset.Code);
        Assert.Equal(403, forbiddenPreset.HttpStatusCode);

        // 受信任预设 -> plan -> run -> verify 全部通过
        ExtensionPlanRecord plan = engine.Plan(new ExtensionPlanRequest
        {
            ExtensionRef = "repo:acme.preset-bridge",
            Command = "run-trusted"
        });
        ExtensionJobRecord job = await engine.RunAsync(new ExtensionRunRequest
        {
            PlanId = plan.PlanId,
            Key = "trusted-preset-run-1"
        }, CancellationToken.None);
        Assert.Equal(ExtensionProtocolConsts.STATUS_SUCCEEDED, job.Status);
        Assert.True(job.Passed);
        Assert.True(job.Verified);
        Assert.Single(job.Artifacts);
        Assert.True(engine.Verify(job.JobId, null).Verified);
    }

    // 行为: plan -> run(key) -> verify 完整链路（含重放 replayed=true、key_conflict 409、15分钟计划过期 409、ifRevision 冲突 409、产物篡改触发 verified=false）
    [Fact]
    public async Task PlanRunVerify_SupportsReplayConflictExpirationStaleRevisionAndTamperDetection()
    {
        string repoRoot = Path.Combine(_tempRoot, "repo-lifecycle");
        string userHome = Path.Combine(_tempRoot, "home-lifecycle");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(userHome);

        DateTimeOffset now = new(2026, 12, 25, 10, 0, 0, TimeSpan.Zero);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-lifecycle",
            RepositoryName = "LifecycleRepo",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(_tempRoot, "data-lifecycle"),
            VcsKind = Enum_VcsKind.Directory
        };
        (ExtensionExecutionEngine engine, TaskBoardService board) = CreateStandaloneEngineWithBoard(cfg, userHome, () => now);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "扩展核验目标工单",
            PublishImmediately = true
        });
        long initialRev = task.Revision;

        // 1) ifRevision 不匹配 -> 409 STALE_REVISION
        ExtensionException staleEx = Assert.Throws<ExtensionException>(() =>
            engine.Plan(new ExtensionPlanRequest
            {
                ExtensionRef = "builtin:delivery-manifest",
                Command = "task-summary",
                TaskId = task.Id,
                IfRevision = initialRev + 99
            }));
        Assert.Equal(ExtensionProtocolConsts.ERR_STALE_REVISION, staleEx.Code);
        Assert.Equal(409, staleEx.HttpStatusCode);

        // 2) 合法 plan 签发 64 位 hex planId + signature，15 分钟 TTL
        using JsonDocument inputA = JsonDocument.Parse("""{"focus":"all","maxItems":20,"format":"json"}""");
        ExtensionPlanRecord planA = engine.Plan(new ExtensionPlanRequest
        {
            ExtensionRef = "builtin:repo-health-audit",
            Command = "audit",
            Input = inputA.RootElement,
            TaskId = task.Id,
            IfRevision = initialRev
        });
        Assert.Equal(64, planA.PlanId.Length);
        Assert.Equal(planA.PlanId, planA.Signature);
        Assert.Equal(now + TimeSpan.FromMinutes(15), planA.ExpiresAtUtc);
        Assert.Equal(ExtensionProtocolConsts.PROTOCOL_VERSION, planA.Protocol);

        // 3) run(planA, key1) 执行标准状态机并产出带 SHA-256 的产物
        ExtensionJobRecord firstRun = await engine.RunAsync(new ExtensionRunRequest
        {
            PlanId = planA.PlanId,
            Key = "ext-key-1"
        }, CancellationToken.None);
        Assert.Equal(ExtensionProtocolConsts.STATUS_SUCCEEDED, firstRun.Status);
        Assert.Equal(
            [
                ExtensionProtocolConsts.STATUS_CHECKING,
                ExtensionProtocolConsts.STATUS_QUEUED,
                ExtensionProtocolConsts.STATUS_RUNNING,
                ExtensionProtocolConsts.STATUS_PUBLISHING,
                ExtensionProtocolConsts.STATUS_SUCCEEDED
            ],
            firstRun.StatusHistory);
        Assert.True(firstRun.Terminal);
        Assert.True(firstRun.Passed);
        Assert.True(firstRun.StateChanged);
        Assert.False(firstRun.Replayed);
        Assert.True(firstRun.Verified);
        ExtensionArtifactDescriptor artifact = Assert.Single(firstRun.Artifacts);
        Assert.True(File.Exists(artifact.Path));
        Assert.Equal(64, artifact.Sha256.Length);
        Assert.True(artifact.Size > 0);

        // 4) 同键同签名重放 -> replayed=true, stateChanged=false，返回同一 jobId
        ExtensionJobRecord replayed = await engine.RunAsync(new ExtensionRunRequest
        {
            PlanId = planA.PlanId,
            Key = "ext-key-1"
        }, CancellationToken.None);
        Assert.Equal(firstRun.JobId, replayed.JobId);
        Assert.True(replayed.Replayed);
        Assert.False(replayed.StateChanged);

        // 5) 同键异签名 -> 409 IDEMPOTENCY_KEY_CONFLICT
        using JsonDocument inputB = JsonDocument.Parse("""{"focus":"blocked","maxItems":10,"format":"markdown"}""");
        ExtensionPlanRecord planB = engine.Plan(new ExtensionPlanRequest
        {
            ExtensionRef = "builtin:repo-health-audit",
            Command = "audit",
            Input = inputB.RootElement
        });
        Assert.NotEqual(planA.PlanId, planB.PlanId);

        ExtensionException conflictEx = await Assert.ThrowsAsync<ExtensionException>(() =>
            engine.RunAsync(new ExtensionRunRequest
            {
                PlanId = planB.PlanId,
                Key = "ext-key-1"
            }, CancellationToken.None));
        Assert.Equal(ExtensionProtocolConsts.ERR_IDEMPOTENCY_CONFLICT, conflictEx.Code);
        Assert.Equal(409, conflictEx.HttpStatusCode);

        // 6) 15 分钟计划过期 -> 409 EXTENSION_PLAN_EXPIRED
        now = now.AddMinutes(16);
        ExtensionException expiredEx = await Assert.ThrowsAsync<ExtensionException>(() =>
            engine.RunAsync(new ExtensionRunRequest
            {
                PlanId = planB.PlanId,
                Key = "ext-key-expired"
            }, CancellationToken.None));
        Assert.Equal(ExtensionProtocolConsts.ERR_PLAN_EXPIRED, expiredEx.Code);
        Assert.Equal(409, expiredEx.HttpStatusCode);

        // 7) 独立回读 verify 通过，篡改产物文件后触发 verified=false 且状态切 verification_failed
        ExtensionVerifyResult okVerify = engine.Verify(firstRun.JobId, null);
        Assert.True(okVerify.Verified);
        Assert.All(okVerify.Artifacts, a => Assert.True(a.Verified));

        File.AppendAllText(artifact.Path, "\nTAMPERED_BYTE", Encoding.UTF8);
        ExtensionVerifyResult tamperedVerify = engine.Verify(null, "ext-key-1");
        Assert.False(tamperedVerify.Verified);
        Assert.Equal(ExtensionProtocolConsts.STATUS_VERIFICATION_FAILED, tamperedVerify.Status);
        ExtensionArtifactVerification badArtifact = Assert.Single(tamperedVerify.Artifacts);
        Assert.False(badArtifact.Verified);
        Assert.Equal("size_and_sha256_mismatch", badArtifact.MismatchReason);
    }

    // 行为: HTTP /api/extensions/*、Compact MCP board_manage_extensions（find|info|execute|job + 字节预算护栏）与 CLI agentboard ext 端到端闭环
    [Fact]
    public async Task HttpCompactMcpCliAndBudgetGuardrails_WorkEndToEnd()
    {
        // 1) 验证 McpToolCatalog 字节预算硬护栏与紧凑单聚合工具 board_manage_extensions
        McpToolSpec extSpec = Assert.Single(McpToolCatalog.GetToolSpecs(), s => s.Name == BoardMcpExtensionHandler.TOOL_NAME);
        Assert.False(extSpec.IsAppOnly);
        Assert.False(extSpec.IsEager);
        Assert.True(extSpec.SchemaBytes <= McpToolCatalog.MAX_SINGLE_TOOL_SCHEMA_BYTES);
        Assert.True(extSpec.SchemaBytes <= 900, $"board_manage_extensions 应保持紧凑，实际 {extSpec.SchemaBytes} B");
        Assert.Contains(BoardMcpExtensionHandler.TOOL_NAME, McpToolCatalog.UiAllowedToolNames);
        Assert.Contains(BoardMcpExtensionHandler.TOOL_NAME, McpToolCatalog.GetOrchestratorToolNames());

        McpTieredSchemaBudgetSnapshot budget = McpToolCatalog.GetSchemaBudgetSnapshot();
        Assert.True(budget.MaxSingleToolBytes <= McpToolCatalog.MAX_SINGLE_TOOL_SCHEMA_BYTES);
        Assert.True(budget.EagerSchemaBytes <= McpToolCatalog.MAX_EAGER_TOOLS_SCHEMA_BYTES);
        Assert.True(budget.ModelVisibleSchemaBytes <= McpToolCatalog.MAX_MODEL_VISIBLE_TOOLS_SCHEMA_BYTES);
        Assert.True(budget.TotalSchemaBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES);

        // 2) 离线 agentboard schema ext 包含全部 7 个 ext 子命令与封闭参数 Schema
        CliCapabilitiesSchemaResponse extSchema = CliCapabilitiesCatalog.BuildSchema(topic: "ext", role: "orchestrator", includeExamples: true);
        Assert.Equal("ext", extSchema.Topic);
        Assert.Equal(7, extSchema.CommandCount);
        Assert.All(extSchema.Commands, c => Assert.False(c.Parameters.AdditionalProperties));

        // 3) 启动真实测试服务，全链路验证 HTTP + MCP + CLI
        string userHome = Path.Combine(_tempRoot, "home-e2e");
        string repoPath = Path.Combine(_tempRoot, "repo-e2e");
        Directory.CreateDirectory(repoPath);
        File.WriteAllText(Path.Combine(repoPath, "README.md"), "# ext e2e\n", new UTF8Encoding(false));

        await using ExtTestServerHost host = await StartTestHostAsync(userHome);
        BoardRepositorySummary repo = await host.Manager.AddOrCreateRepositoryAsync(
            repoPath,
            name: "ExtE2ERepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        // 3a) HTTP /api/extensions + /schema + /plan + /run + /verify + /jobs
        using (HttpResponseMessage listResp = await host.Client.GetAsync("/api/extensions"))
        {
            string body = await listResp.Content.ReadAsStringAsync();
            Assert.True(listResp.StatusCode == HttpStatusCode.OK, $"GET /api/extensions failed: {(int)listResp.StatusCode} {body}");
            Assert.Equal(ExtensionProtocolConsts.PROTOCOL_VERSION, Assert.Single(listResp.Headers.GetValues(ProtocolConsts.HEADER_PROTOCOL)));
            Assert.Contains("builtin:repo-health-audit", body, StringComparison.Ordinal);
            Assert.Contains("builtin:delivery-manifest", body, StringComparison.Ordinal);
        }

        using (HttpResponseMessage schemaResp = await host.Client.GetAsync("/api/extensions/builtin%3Arepo-health-audit/schema"))
        {
            Assert.Equal(HttpStatusCode.OK, schemaResp.StatusCode);
            string body = await schemaResp.Content.ReadAsStringAsync();
            Assert.Contains("\"additionalProperties\":false", body, StringComparison.Ordinal);
        }

        string httpPlanId;
        using (HttpResponseMessage planResp = await host.Client.PostAsJsonAsync("/api/extensions/plan", new
        {
            extensionRef = "builtin:delivery-manifest",
            command = "export",
            input = new { statusFilter = "all", format = "markdown" }
        }))
        {
            Assert.Equal(HttpStatusCode.OK, planResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await planResp.Content.ReadAsStringAsync());
            httpPlanId = doc.RootElement.GetProperty("planId").GetString()!;
            Assert.Equal(64, httpPlanId.Length);
        }

        string httpJobId;
        using (HttpResponseMessage runResp = await host.Client.PostAsJsonAsync("/api/extensions/run", new
        {
            planId = httpPlanId,
            key = "http-ext-key-1"
        }))
        {
            Assert.Equal(HttpStatusCode.OK, runResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await runResp.Content.ReadAsStringAsync());
            Assert.Equal("succeeded", doc.RootElement.GetProperty("status").GetString());
            httpJobId = doc.RootElement.GetProperty("jobId").GetString()!;
        }

        using (HttpResponseMessage verifyResp = await host.Client.PostAsJsonAsync("/api/extensions/verify", new { jobId = httpJobId }))
        {
            Assert.Equal(HttpStatusCode.OK, verifyResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await verifyResp.Content.ReadAsStringAsync());
            Assert.True(doc.RootElement.GetProperty("verified").GetBoolean());
        }

        // 3b) Compact MCP board_manage_extensions (find -> info -> execute(plan/run) -> job(verify/list))
        ToolInvocationResult mcpFind = await host.Dispatcher.InvokeToolAsync(
            BoardMcpExtensionHandler.TOOL_NAME,
            JsonSerializer.SerializeToElement(new { action = "find" }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repo.Id),
            CancellationToken.None);
        Assert.True(mcpFind.Ok);
        Assert.Contains("builtin:repo-health-audit", mcpFind.Text, StringComparison.Ordinal);

        ToolInvocationResult mcpPlan = await host.Dispatcher.InvokeToolAsync(
            BoardMcpExtensionHandler.TOOL_NAME,
            JsonSerializer.SerializeToElement(new
            {
                action = "execute",
                mode = "plan",
                extensionRef = "builtin:repo-health-audit",
                command = "audit",
                input = new { focus = "all", format = "json" }
            }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repo.Id),
            CancellationToken.None);
        Assert.True(mcpPlan.Ok);
        string mcpPlanId = JsonDocument.Parse(mcpPlan.Text).RootElement.GetProperty("planId").GetString()!;

        ToolInvocationResult mcpRun = await host.Dispatcher.InvokeToolAsync(
            BoardMcpExtensionHandler.TOOL_NAME,
            JsonSerializer.SerializeToElement(new
            {
                action = "execute",
                mode = "run",
                planId = mcpPlanId,
                key = "mcp-ext-key-1"
            }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repo.Id),
            CancellationToken.None);
        Assert.True(mcpRun.Ok);
        Assert.False(mcpRun.Replayed);
        Assert.True(mcpRun.Verified);

        ToolInvocationResult mcpReplay = await host.Dispatcher.InvokeToolAsync(
            BoardMcpExtensionHandler.TOOL_NAME,
            JsonSerializer.SerializeToElement(new
            {
                action = "execute",
                mode = "run",
                planId = mcpPlanId,
                key = "mcp-ext-key-1"
            }),
            new ToolInvocationContext(ToolInvocationChannel.Mcp, ExplicitRepoId: repo.Id),
            CancellationToken.None);
        Assert.True(mcpReplay.Ok);
        Assert.True(mcpReplay.Replayed);
        Assert.False(mcpReplay.StateChanged);

        // 3c) CLI agentboard ext list|describe|schema|plan|run|verify|jobs
        CliRunResult cliList = await RunCliAsync(["ext", "list", "--repo", repo.Id], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.Success, cliList.ExitCode);
        Assert.Contains("builtin:repo-health-audit", cliList.StdOut, StringComparison.Ordinal);

        CliRunResult cliDesc = await RunCliAsync(["ext", "describe", "builtin:repo-health-audit", "--repo", repo.Id], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.Success, cliDesc.ExitCode);
        Assert.Contains("tasks.read", cliDesc.StdOut, StringComparison.Ordinal);

        CliRunResult cliSchema = await RunCliAsync(["ext", "schema", "builtin:repo-health-audit", "--command", "audit", "--repo", repo.Id], host.BaseUrl, userHome);
        Assert.Equal(CliExitCodes.Success, cliSchema.ExitCode);
        Assert.Contains("additionalProperties", cliSchema.StdOut, StringComparison.Ordinal);

        // CLI plan 非法未知字段 -> ExitCode 2 (EXTENSION_INVALID_INPUT)
        CliRunResult cliBadPlan = await RunCliAsync(
            ["ext", "plan", "builtin:repo-health-audit", "audit", "--args", """{"unknownField":123}""", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.InvalidArguments, cliBadPlan.ExitCode);
        Assert.Contains(CliErrorCodes.EXTENSION_INVALID_INPUT, cliBadPlan.StdErr, StringComparison.Ordinal);

        // CLI plan -> run -> replay -> verify -> jobs
        CliRunResult cliPlan = await RunCliAsync(
            ["ext", "plan", "builtin:repo-health-audit", "audit", "--args", """{"focus":"blocked","maxItems":15}""", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, cliPlan.ExitCode);
        string cliPlanId;
        using (JsonDocument doc = JsonDocument.Parse(cliPlan.StdOut))
        {
            cliPlanId = doc.RootElement.GetProperty("data").GetProperty("planId").GetString()!;
        }

        CliRunResult cliRun = await RunCliAsync(
            ["ext", "run", cliPlanId, "--key", "cli-ext-key-1", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, cliRun.ExitCode);
        string cliJobId;
        using (JsonDocument doc = JsonDocument.Parse(cliRun.StdOut))
        {
            Assert.False(doc.RootElement.GetProperty("meta").GetProperty("replayed").GetBoolean());
            Assert.True(doc.RootElement.GetProperty("meta").GetProperty("verified").GetBoolean());
            cliJobId = doc.RootElement.GetProperty("data").GetProperty("jobId").GetString()!;
        }

        CliRunResult cliRunReplay = await RunCliAsync(
            ["ext", "run", cliPlanId, "--key", "cli-ext-key-1", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, cliRunReplay.ExitCode);
        using (JsonDocument doc = JsonDocument.Parse(cliRunReplay.StdOut))
        {
            Assert.True(doc.RootElement.GetProperty("meta").GetProperty("replayed").GetBoolean());
            Assert.False(doc.RootElement.GetProperty("meta").GetProperty("stateChanged").GetBoolean());
        }

        CliRunResult cliVerify = await RunCliAsync(
            ["ext", "verify", cliJobId, "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, cliVerify.ExitCode);
        using (JsonDocument doc = JsonDocument.Parse(cliVerify.StdOut))
        {
            Assert.True(doc.RootElement.GetProperty("data").GetProperty("verified").GetBoolean());
            Assert.True(doc.RootElement.GetProperty("meta").GetProperty("verified").GetBoolean());
        }

        CliRunResult cliJobs = await RunCliAsync(
            ["ext", "jobs", "--repo", repo.Id],
            host.BaseUrl,
            userHome);
        Assert.Equal(CliExitCodes.Success, cliJobs.ExitCode);
        Assert.Contains(cliJobId, cliJobs.StdOut, StringComparison.Ordinal);
    }

    private static void WriteExtensionManifest(
        string extDir,
        string id,
        string name,
        string kind,
        string[] permissions,
        string handler)
    {
        Directory.CreateDirectory(extDir);
        string json = JsonSerializer.Serialize(new
        {
            protocol = ExtensionProtocolConsts.PROTOCOL_VERSION,
            id,
            version = "1.0.0",
            name,
            kind,
            permissions,
            commands = new object[]
            {
                new
                {
                    name = "audit",
                    title = "Audit",
                    handler,
                    inputSchema = new
                    {
                        type = "object",
                        additionalProperties = false,
                        properties = new { }
                    }
                }
            }
        });
        File.WriteAllText(Path.Combine(extDir, ExtensionDiscoveryService.EXTENSION_MANIFEST_FILE_NAME), json, new UTF8Encoding(false));
    }

    private static ExtensionExecutionEngine CreateStandaloneEngine(BoardProjectConfig cfg, string userHome) =>
        CreateStandaloneEngineWithBoard(cfg, userHome, null).Engine;

    private static (ExtensionExecutionEngine Engine, TaskBoardService Board) CreateStandaloneEngineWithBoard(
        BoardProjectConfig cfg,
        string userHome,
        Func<DateTimeOffset>? clock)
    {
        string dbPath = cfg.ResolveDatabasePath();
        AgentBoard.Core.Storage.SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        AgentBoard.Core.Storage.SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new AgentBoard.Core.Storage.SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, attSvc);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        RepoKnowledgeService kb = new(taskRepo, taskRepo, govRepo, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: attSvc, storageService: storage, governanceService: gov);
        ExtensionExecutionEngine engine = new(cfg, board, gov, kb, new ProcessRunner(), notifier, userHome, clock);
        return (engine, board);
    }

    private static async Task<ExtTestServerHost> StartTestHostAsync(string userHome)
    {
        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([]);
        BoardLogStore globalLogs = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            globalLogs,
            NullLoggerFactory.Instance);
        manager.InitializeFromStartup(explicitRepoPath: null);
        MultiRepoMcpDispatcher dispatcher = new(
            manager,
            NullLogger<MultiRepoMcpDispatcher>.Instance,
            defaultMcpMode: McpExposureMode.Full);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Logging.ClearProviders();
        builder.Services.ConfigureHttpJsonOptions(o =>
        {
            o.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddSingleton(userStore);
        builder.Services.AddSingleton(notifier);
        builder.Services.AddSingleton(registry);
        builder.Services.AddSingleton(globalLogs);
        builder.Services.AddSingleton(manager);
        builder.Services.AddSingleton(dispatcher);

        WebApplication app = builder.Build();
        app.MapExtensionApi();
        app.MapCliApi();
        app.MapMcpEndpoints();

        await app.StartAsync();
        string baseUrl = app.Urls.First();
        HttpClient client = new(new SocketsHttpHandler { UseProxy = false })
        {
            BaseAddress = new Uri(baseUrl),
            Timeout = TimeSpan.FromSeconds(15)
        };
        return new ExtTestServerHost(app, client, manager, dispatcher, baseUrl);
    }

    private sealed class ExtTestServerHost(
        WebApplication app,
        HttpClient client,
        BoardRepositoryManager manager,
        MultiRepoMcpDispatcher dispatcher,
        string baseUrl) : IAsyncDisposable
    {
        public HttpClient Client { get; } = client;
        public BoardRepositoryManager Manager { get; } = manager;
        public MultiRepoMcpDispatcher Dispatcher { get; } = dispatcher;
        public string BaseUrl { get; } = baseUrl;

        public async ValueTask DisposeAsync()
        {
            Client.Dispose();
            await app.StopAsync();
            await app.DisposeAsync();
            await Manager.DisposeAsync();
        }
    }

    private sealed record CliRunResult(int ExitCode, string StdOut, string StdErr);

    private static async Task<CliRunResult> RunCliAsync(
        string[] cliArgs,
        string serverUrl,
        string userHome)
    {
        string cliDll = Path.Combine(AppContext.BaseDirectory, "agentboard.dll");
        Assert.True(File.Exists(cliDll), $"找不到 CLI 程序集：{cliDll}");
        using System.Diagnostics.Process proc = new();
        proc.StartInfo = new System.Diagnostics.ProcessStartInfo("dotnet")
        {
            UseShellExecute = false,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8,
            CreateNoWindow = true
        };
        proc.StartInfo.ArgumentList.Add(cliDll);
        foreach (string a in cliArgs)
        {
            proc.StartInfo.ArgumentList.Add(a);
        }
        proc.StartInfo.ArgumentList.Add("--no-auto-start");
        proc.StartInfo.ArgumentList.Add("--no-sync-env");

        proc.StartInfo.Environment[ProtocolConsts.ENV_SERVER_URL] = serverUrl;
        proc.StartInfo.Environment[ProtocolConsts.ENV_USER_HOME] = userHome;
        proc.StartInfo.Environment.Remove(ProtocolConsts.ENV_ROLE);
        proc.StartInfo.Environment.Remove(ProtocolConsts.ENV_TOOL_PROFILE);
        proc.StartInfo.Environment.Remove(ProtocolConsts.ENV_REPO_ID);
        proc.StartInfo.Environment.Remove(ProtocolConsts.ENV_TASK_ID);
        proc.StartInfo.Environment.Remove(ProtocolConsts.ENV_SESSION_ID);

        proc.Start();
        Task<string> outTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> errTask = proc.StandardError.ReadToEndAsync();
        await proc.WaitForExitAsync();
        return new CliRunResult(proc.ExitCode, await outTask, await errTask);
    }
}
