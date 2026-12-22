using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class WorkflowPhase5SerializerAndStudioContractTests : IDisposable
{
    private static readonly JsonSerializerOptions WebJsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly string _tempRoot;

    public WorkflowPhase5SerializerAndStudioContractTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-p5-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        if (Directory.Exists(_tempRoot))
        {
            try { Directory.Delete(_tempRoot, recursive: true); } catch { /* ignore */ }
        }
    }

    // 行为: WorkflowYamlSerializer 须对全部 11 套内置模板实现 Parse -> Serialize -> Parse -> Compile 100% 图等价往返，多行文本使用 | 块且无空集合/冗余默认值噪音
    [Fact]
    public void WorkflowYamlSerializer_RoundTripsAllNineBuiltinTemplates_WithCompiledGraphEquivalence()
    {
        string globalRoot = Path.Combine(_tempRoot, "global-wf");
        WorkflowLibraryStore library = new(globalRoot);
        IReadOnlyList<WorkflowLibrarySummary> builtins = library.List(WorkflowSourceLayer.Builtin, includeShadowed: true);
        Assert.Equal(11, builtins.Count);

        foreach (WorkflowLibrarySummary summary in builtins)
        {
            Assert.True(library.TryGet(summary.CanonicalRef, out WorkflowSourceDocument? doc, out string? getErr), getErr);
            Assert.NotNull(doc);

            WorkflowParseResult parsedOriginal = WorkflowYamlParser.Parse(doc!.YamlContent);
            Assert.True(parsedOriginal.Succeeded, $"{summary.CanonicalRef}: {parsedOriginal.Error?.Message}");
            Assert.NotNull(parsedOriginal.Definition);

            string serializedYaml = WorkflowYamlSerializer.Serialize(parsedOriginal.Definition!);
            Assert.False(string.IsNullOrWhiteSpace(serializedYaml));
            Assert.DoesNotContain("\r", serializedYaml, StringComparison.Ordinal);

            // 严禁冗余输出空集合或 false 默认值或内部 VerifyMode/DeliverMode/PublishMode
            Assert.DoesNotContain("outputs: []", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("branches: []", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("skills: []", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("args: []", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("checks: []", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("artifactPaths: []", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("preserveProposedScopes: false", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("requireNoteOnReject: false", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("verifyMode:", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("deliverMode:", serializedYaml, StringComparison.Ordinal);
            Assert.DoesNotContain("publishMode:", serializedYaml, StringComparison.Ordinal);

            // 顶层稳定语义字段顺序校验
            AssertFieldOrder(
                serializedYaml,
                "schemaVersion:",
                "id:",
                "name:",
                "description:",
                "kind:",
                "entry:",
                "maxTotalSteps:",
                "inputs:",
                "exits:",
                "defaults:",
                "steps:");

            // 多行 prompt / summaryTemplate / description 须使用 YAML 字面块标量 |，不得退化为单行 \n 转义串
            foreach (WorkflowStepDefinition step in parsedOriginal.Definition!.Steps)
            {
                if (!string.IsNullOrWhiteSpace(step.Prompt) && step.Prompt.Contains('\n'))
                {
                    Assert.Contains("prompt: |", serializedYaml, StringComparison.Ordinal);
                }

                if (!string.IsNullOrWhiteSpace(step.SummaryTemplate) && step.SummaryTemplate.Contains('\n'))
                {
                    Assert.Contains("summaryTemplate: |", serializedYaml, StringComparison.Ordinal);
                }
            }

            if (!string.IsNullOrWhiteSpace(parsedOriginal.Definition.Description) && parsedOriginal.Definition.Description.Contains('\n'))
            {
                Assert.Contains("description: |", serializedYaml, StringComparison.Ordinal);
            }

            // 往返再解析 + 幂等序列化校验
            WorkflowParseResult reparsed = WorkflowYamlParser.Parse(serializedYaml);
            Assert.True(reparsed.Succeeded, $"{summary.CanonicalRef} reparse failed: {reparsed.Error?.Message}");
            Assert.NotNull(reparsed.Definition);

            string reserializedYaml = WorkflowYamlSerializer.Serialize(reparsed.Definition!);
            Assert.Equal(serializedYaml, reserializedYaml);

            // 编译期图等价性校验（节点/边/属性/Mermaid 100% 一致）
            WorkflowCompileResult compiledOriginal = library.LoadAndCompile(doc.CanonicalRef);
            WorkflowCompileResult compiledRoundTrip = library.ValidateYaml(serializedYaml, doc.BareId, WorkflowSourceLayer.Builtin);
            Assert.True(compiledOriginal.Succeeded, $"{summary.CanonicalRef} original compile failed");
            Assert.True(compiledRoundTrip.Succeeded, $"{summary.CanonicalRef} round-trip compile failed: {string.Join("; ", compiledRoundTrip.Diagnostics.Select(d => d.Message))}");

            AssertCompiledGraphsEquivalent(compiledOriginal.Graph!, compiledRoundTrip.Graph!, summary.CanonicalRef);
        }
    }

    // 行为: WorkflowYamlSerializer 应按 kind 规范化输出 mode、省略默认值与空集合，并将多行 prompt/summaryTemplate/description 序列化为 | 块标量
    [Fact]
    public void WorkflowYamlSerializer_NormalizesTypedMode_OmitsDefaults_AndUsesLiteralBlockForMultilineText()
    {
        WorkflowDefinition def = new()
        {
            SchemaVersion = 1,
            Id = "studio-canonical-demo",
            Name = "Studio 规范序列化示例",
            Description = "第一行描述\n第二行描述\n",
            Kind = WorkflowKind.Workflow,
            Entry = "plan",
            MaxTotalSteps = 30,
            Inputs = new Dictionary<string, WorkflowInputSpec>(StringComparer.Ordinal)
            {
                ["branch"] = new WorkflowInputSpec
                {
                    Type = "string",
                    Required = false,
                    Default = "",
                    Description = "可选目标分支"
                }
            },
            Steps =
            [
                new WorkflowStepDefinition
                {
                    Id = "plan",
                    Title = "起草方案",
                    Kind = WorkflowStepKind.Agent,
                    Workspace = WorkflowWorkspaceMode.ReadOnly,
                    Session = WorkflowSessionMode.Reuse,
                    PreserveProposedScopes = false,
                    Prompt = "# 方案说明\n请编写详细方案。\n",
                    Outputs =
                    [
                        new WorkflowArtifactSpec { Path = "plan.md", Required = true, Role = "plan" },
                        new WorkflowArtifactSpec { Path = "notes.md", Required = false, Role = "notes" }
                    ],
                    Next = "verify_step"
                },
                new WorkflowStepDefinition
                {
                    Id = "verify_step",
                    Title = "托管测试",
                    Kind = WorkflowStepKind.Verify,
                    VerifyMode = WorkflowVerifyMode.TestQueue,
                    VerifyPreset = "default",
                    RequireCleanCandidate = true,
                    OnPass = "stage_pub",
                    OnFail = "$fail"
                },
                new WorkflowStepDefinition
                {
                    Id = "stage_pub",
                    Title = "推送分支",
                    Kind = WorkflowStepKind.Publish,
                    PublishMode = WorkflowPublishMode.PushBranch,
                    OnPass = "deliver_step",
                    OnFail = "$escalate"
                },
                new WorkflowStepDefinition
                {
                    Id = "deliver_step",
                    Title = "交付",
                    Kind = WorkflowStepKind.Deliver,
                    DeliverMode = WorkflowDeliverMode.MergeQueue,
                    SummaryTemplate = "交付完成第一行\n交付完成第二行\n"
                }
            ]
        };

        string yaml = WorkflowYamlSerializer.Serialize(def);

        Assert.Contains("description: |", yaml, StringComparison.Ordinal);
        Assert.Contains("prompt: |", yaml, StringComparison.Ordinal);
        Assert.Contains("summaryTemplate: |", yaml, StringComparison.Ordinal);
        Assert.DoesNotContain("\\n", yaml, StringComparison.Ordinal);

        Assert.Contains("mode: test_queue", yaml, StringComparison.Ordinal);
        Assert.Contains("mode: push_branch", yaml, StringComparison.Ordinal);
        Assert.Contains("mode: merge_queue", yaml, StringComparison.Ordinal);
        Assert.DoesNotContain("verifyMode:", yaml, StringComparison.Ordinal);
        Assert.DoesNotContain("publishMode:", yaml, StringComparison.Ordinal);
        Assert.DoesNotContain("deliverMode:", yaml, StringComparison.Ordinal);

        Assert.Contains("default: ''", yaml, StringComparison.Ordinal);
        Assert.DoesNotContain("required: false\n    default:", yaml, StringComparison.Ordinal);
        Assert.Contains("path: plan.md", yaml, StringComparison.Ordinal);
        Assert.DoesNotContain("required: true", yaml, StringComparison.Ordinal);
        Assert.Contains("required: false", yaml, StringComparison.Ordinal); // notes.md
        Assert.DoesNotContain("preserveProposedScopes:", yaml, StringComparison.Ordinal);

        WorkflowParseResult reparsed = WorkflowYamlParser.Parse(yaml);
        Assert.True(reparsed.Succeeded, reparsed.Error?.Message);
        Assert.Equal("", reparsed.Definition!.Inputs["branch"].Default);
        Assert.True(reparsed.Definition.Steps[0].Outputs[0].Required);
        Assert.False(reparsed.Definition.Steps[0].Outputs[1].Required);
    }

    // 行为: HasYamlComments 应精准跳过 |/> 块标量内部的 Markdown # 标题与引号/URL 内 #，仅识别真正的 YAML 注释
    [Fact]
    public void WorkflowYamlSerializer_HasYamlComments_DistinguishesMarkdownHeadingsFromRealYamlComments()
    {
        const string markdownHeadingInsideLiteralYaml = """
            schemaVersion: 1
            id: markdown-only
            name: Markdown 标题无注释
            kind: workflow
            entry: work
            steps:
              - id: work
                kind: agent
                prompt: |
                  # 一级标题
                  ## 二级标题
                  请输出 `ref#19` 与 "文本 # 非注释"
                  - 列表项
                description: >
                  # 折叠块内的 Markdown 标题
                  普通文本
                next: done
              - id: done
                kind: deliver
                mode: complete
                summaryTemplate: "url: https://example.com#anchor '# quoted'"
            """;

        Assert.False(WorkflowYamlSerializer.HasYamlComments(markdownHeadingInsideLiteralYaml));
        Assert.False(WorkflowYamlSerializer.HasYamlComments(string.Empty));
        Assert.False(WorkflowYamlSerializer.HasYamlComments(null));

        const string topLevelCommentYaml = """
            # 顶层 YAML 注释
            schemaVersion: 1
            id: with-comment
            kind: workflow
            entry: done
            steps:
              - id: done
                kind: deliver
                mode: complete
            """;
        Assert.True(WorkflowYamlSerializer.HasYamlComments(topLevelCommentYaml));

        const string inlineCommentYaml = """
            schemaVersion: 1
            id: with-inline-comment
            kind: workflow
            entry: done # 行尾注释
            steps:
              - id: done
                kind: deliver
                mode: complete
            """;
        Assert.True(WorkflowYamlSerializer.HasYamlComments(inlineCommentYaml));

        const string blockHeaderCommentYaml = """
            schemaVersion: 1
            id: with-block-header-comment
            kind: workflow
            entry: work
            steps:
              - id: work
                kind: agent
                prompt: | # 块头上的真实注释
                  # Markdown 标题
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        Assert.True(WorkflowYamlSerializer.HasYamlComments(blockHeaderCommentYaml));

        // 包含语法错误但带真实注释的 YAML 也应通过 fallback 检出注释
        const string brokenWithCommentYaml = """
            schemaVersion: 1
            prompt: |
              # markdown
            # real comment after block
            bad: [unclosed
            """;
        Assert.True(WorkflowYamlSerializer.HasYamlComments(brokenWithCommentYaml));
    }

    // 行为: HTTP & MCP Studio 契约（item/get、parse、serialize、save expectedSourceSha256 409 WORKFLOW_CONFLICT）应完整一致工作
    [Fact]
    public async Task WorkflowStudioContracts_HttpAndMcp_ItemParseSerializeAndOptimisticConflict()
    {
        string userHome = Path.Combine(_tempRoot, "home-studio");
        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new StubHarnessAdapter(AdapterConsts.ADAPTER_PASEO, true)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager repoManager = new(userConfigStore, notifier, registry, new ProcessRunner(), logStore, NullLoggerFactory.Instance);
        SessionLocalWorkflowService wfService = new(userConfigStore, notifier, NullLogger<SessionLocalWorkflowService>.Instance);
        repoManager.AttachSessionLocalWorkflowService(wfService);
        repoManager.InitializeFromStartup(explicitRepoPath: null);

        MultiRepoMcpDispatcher mcp = new(repoManager, NullLogger<MultiRepoMcpDispatcher>.Instance, sessionLocalWorkflowService: wfService);

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(repoManager);
        builder.Services.AddSingleton(wfService);

        await using WebApplication app = builder.Build();
        app.MapWorkflowApi();
        await app.StartAsync();

        try
        {
            using HttpClient http = new() { BaseAddress = new Uri(app.Urls.First()) };

            // 1. GET /api/workflows/item 与 MCP get：返回未展平 definition + hasComments + 展平 preview + sourceSha256
            string itemJson = await http.GetStringAsync("/api/workflows/item?ref=builtin:staged-branch-delivery");
            using (JsonDocument itemDoc = JsonDocument.Parse(itemJson))
            {
                JsonElement root = itemDoc.RootElement;
                Assert.True(root.GetProperty("valid").GetBoolean());
                Assert.False(string.IsNullOrWhiteSpace(root.GetProperty("sourceSha256").GetString()));
                Assert.False(root.GetProperty("hasComments").GetBoolean());

                JsonElement defEl = root.GetProperty("definition");
                Assert.Equal("staged-branch-delivery", defEl.GetProperty("id").GetString());
                // 作者级 AST 保留未展平的 subflow 节点
                Assert.Contains(
                    defEl.GetProperty("steps").EnumerateArray(),
                    s => s.GetProperty("id").GetString() == "plan_review"
                         && string.Equals(s.GetProperty("kind").GetString(), "Subflow", StringComparison.OrdinalIgnoreCase));

                // preview 为展平后的预览图（含 subflowDomains）
                JsonElement previewEl = root.GetProperty("preview");
                Assert.True(previewEl.GetProperty("subflowDomainCount").GetInt32() > 0);
            }

            JsonElement mcpItem = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "get",
                workflowId = "builtin:staged-branch-delivery"
            });
            Assert.Equal("staged-branch-delivery", mcpItem.GetProperty("definition").GetProperty("id").GetString());
            Assert.True(mcpItem.GetProperty("preview").GetProperty("subflowDomainCount").GetInt32() > 0);

            // 2. POST /api/workflows/parse 与 MCP parse（含 Markdown # 与 YAML # 注释区分、command 兼容诊断、语义错误仍返回 AST）
            const string commentedYaml = """
                # 文件头注释
                schemaVersion: 1
                id: parse-demo
                name: 解析示例
                kind: workflow
                entry: cmd
                steps:
                  - id: cmd
                    kind: verify
                    mode: command
                    command: "dotnet --info"
                    onPass: done
                    onFail: $fail
                  - id: done
                    kind: deliver
                    mode: complete
                """;
            HttpResponseMessage parseResp = await http.PostAsJsonAsync("/api/workflows/parse", new { yamlContent = commentedYaml });
            Assert.Equal(HttpStatusCode.OK, parseResp.StatusCode);
            using (JsonDocument parseDoc = JsonDocument.Parse(await parseResp.Content.ReadAsStringAsync()))
            {
                JsonElement root = parseDoc.RootElement;
                Assert.True(root.GetProperty("valid").GetBoolean());
                Assert.True(root.GetProperty("hasComments").GetBoolean());
                Assert.True(root.GetProperty("hasCommandVerify").GetBoolean());
                Assert.False(root.GetProperty("sessionLocalCompatible").GetBoolean());
                Assert.Contains(
                    root.GetProperty("sessionLocalDiagnostics").EnumerateArray(),
                    d => d.GetProperty("code").GetString() == "SESSION_LOCAL_COMMAND_VERIFY_UNSUPPORTED");
                Assert.Equal("parse-demo", root.GetProperty("definition").GetProperty("id").GetString());
                Assert.Equal(2, root.GetProperty("preview").GetProperty("nodeCount").GetInt32());
            }

            JsonElement mcpParseMarkdown = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "parse",
                yamlContent = """
                    schemaVersion: 1
                    id: parse-md
                    name: Markdown Prompt
                    kind: workflow
                    entry: work
                    steps:
                      - id: work
                        kind: agent
                        prompt: |
                          # 任务目标
                          执行实现
                        next: missing_step
                    """
            });
            Assert.False(mcpParseMarkdown.GetProperty("valid").GetBoolean());
            Assert.False(mcpParseMarkdown.GetProperty("hasComments").GetBoolean());
            Assert.Equal("parse-md", mcpParseMarkdown.GetProperty("definition").GetProperty("id").GetString());
            Assert.NotEmpty(mcpParseMarkdown.GetProperty("diagnostics").EnumerateArray().ToList());

            // 3. POST /api/workflows/serialize 与 MCP serialize（支持 snake_case 与 PascalCase 枚举，规范化为 | 块与 mode:）
            object studioDefinitionPayload = new
            {
                schemaVersion = 1,
                id = "studio-built",
                name = "可视化构建工作流",
                description = "描述第一行\n描述第二行\n",
                kind = "workflow",
                entry = "dev",
                steps = new object[]
                {
                    new
                    {
                        id = "dev",
                        title = "开发实现",
                        kind = "agent",
                        workspace = "read_only",
                        session = "reuse",
                        prompt = "# 步骤提示\n请完成任务\n",
                        next = "check_q"
                    },
                    new
                    {
                        id = "check_q",
                        title = "测试队列",
                        kind = "verify",
                        verifyMode = "TestQueue",
                        verifyPreset = "fast",
                        onPass = "done",
                        onFail = "$escalate"
                    },
                    new
                    {
                        id = "done",
                        title = "完成",
                        kind = "deliver",
                        mode = "complete",
                        summaryTemplate = "总结第一行\n总结第二行\n"
                    }
                }
            };

            HttpResponseMessage serializeResp = await http.PostAsJsonAsync("/api/workflows/serialize", new { definition = studioDefinitionPayload });
            Assert.Equal(HttpStatusCode.OK, serializeResp.StatusCode);
            string serializedYaml;
            using (JsonDocument serDoc = JsonDocument.Parse(await serializeResp.Content.ReadAsStringAsync()))
            {
                JsonElement root = serDoc.RootElement;
                Assert.True(root.GetProperty("valid").GetBoolean());
                Assert.False(root.GetProperty("hasCommandVerify").GetBoolean());
                serializedYaml = root.GetProperty("yamlContent").GetString()!;
                Assert.Contains("prompt: |", serializedYaml, StringComparison.Ordinal);
                Assert.Contains("summaryTemplate: |", serializedYaml, StringComparison.Ordinal);
                Assert.Contains("mode: test_queue", serializedYaml, StringComparison.Ordinal);
                Assert.DoesNotContain("verifyMode:", serializedYaml, StringComparison.Ordinal);
                Assert.Equal(3, root.GetProperty("preview").GetProperty("nodeCount").GetInt32());
            }

            JsonElement mcpSerialize = await CallToolExpectSuccessAsync(mcp, "board_manage_workflows", new
            {
                action = "serialize",
                definition = studioDefinitionPayload
            });
            Assert.True(mcpSerialize.GetProperty("valid").GetBoolean());
            Assert.Equal(serializedYaml, mcpSerialize.GetProperty("yamlContent").GetString());

            // 4. POST /api/workflows/save 与 MCP save 乐观并发校验（expectedSourceSha256 不匹配返回 409 WORKFLOW_CONFLICT）
            HttpResponseMessage createResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "studio-built",
                yamlContent = serializedYaml,
                scope = "global",
                expectedSourceSha256 = "unused-when-file-does-not-exist"
            });
            Assert.Equal(HttpStatusCode.OK, createResp.StatusCode);
            string sha1;
            using (JsonDocument createDoc = JsonDocument.Parse(await createResp.Content.ReadAsStringAsync()))
            {
                sha1 = createDoc.RootElement.GetProperty("sourceSha256").GetString()!;
            }

            string updatedYamlV2 = serializedYaml.Replace("可视化构建工作流", "可视化构建工作流 v2", StringComparison.Ordinal);
            HttpResponseMessage updateOkResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "global:studio-built",
                yamlContent = updatedYamlV2,
                scope = "global",
                expectedSourceSha256 = sha1
            });
            Assert.Equal(HttpStatusCode.OK, updateOkResp.StatusCode);
            string sha2;
            using (JsonDocument updateDoc = JsonDocument.Parse(await updateOkResp.Content.ReadAsStringAsync()))
            {
                sha2 = updateDoc.RootElement.GetProperty("sourceSha256").GetString()!;
                Assert.NotEqual(sha1, sha2);
            }

            // 携带过期 sha1 尝试并发覆盖 -> HTTP 409 Conflict (WORKFLOW_CONFLICT)
            string staleYamlV3 = serializedYaml.Replace("可视化构建工作流", "过期覆盖尝试", StringComparison.Ordinal);
            HttpResponseMessage conflictResp = await http.PostAsJsonAsync("/api/workflows/save", new
            {
                workflowId = "global:studio-built",
                yamlContent = staleYamlV3,
                scope = "global",
                expectedSourceSha256 = sha1
            });
            Assert.Equal(HttpStatusCode.Conflict, conflictResp.StatusCode);
            using (JsonDocument conflictDoc = JsonDocument.Parse(await conflictResp.Content.ReadAsStringAsync()))
            {
                Assert.Equal("WORKFLOW_CONFLICT", conflictDoc.RootElement.GetProperty("code").GetString());
                Assert.Equal(sha1, conflictDoc.RootElement.GetProperty("expectedSourceSha256").GetString());
                Assert.Equal(sha2, conflictDoc.RootElement.GetProperty("actualSourceSha256").GetString());
            }

            // MCP save 携带过期 sha1 同样被 WORKFLOW_CONFLICT 拦截
            string mcpConflictErr = await CallToolExpectErrorAsync(mcp, "board_manage_workflows", new
            {
                action = "save",
                workflowId = "global:studio-built",
                yamlContent = staleYamlV3,
                scope = "global",
                expectedSourceSha256 = sha1
            });
            Assert.Contains("WORKFLOW_CONFLICT", mcpConflictErr, StringComparison.Ordinal);

            // 验证磁盘内容仍为 v2（未被静默覆盖）
            string latestItemJson = await http.GetStringAsync("/api/workflows/item?ref=global:studio-built");
            using (JsonDocument latestDoc = JsonDocument.Parse(latestItemJson))
            {
                Assert.Equal(sha2, latestDoc.RootElement.GetProperty("sourceSha256").GetString());
                Assert.Contains("可视化构建工作流 v2", latestDoc.RootElement.GetProperty("yamlContent").GetString()!, StringComparison.Ordinal);
            }
        }
        finally
        {
            await app.StopAsync();
        }
    }

    private static void AssertFieldOrder(string yaml, params string[] orderedKeys)
    {
        int prevIndex = -1;
        string? prevKey = null;
        string[] lines = yaml.Split('\n');
        foreach (string key in orderedKeys)
        {
            int lineIdx = Array.FindIndex(lines, l => l.StartsWith(key, StringComparison.Ordinal));
            if (lineIdx < 0)
            {
                continue;
            }

            Assert.True(
                lineIdx > prevIndex,
                $"字段 '{key}' 出现在行 {lineIdx}，应位于 '{prevKey}'（行 {prevIndex}）之后。\nYAML:\n{yaml}");
            prevIndex = lineIdx;
            prevKey = key;
        }
    }

    private static void AssertCompiledGraphsEquivalent(
        CompiledWorkflowGraph expected,
        CompiledWorkflowGraph actual,
        string workflowRef)
    {
        Assert.Equal(expected.SchemaVersion, actual.SchemaVersion);
        Assert.Equal(expected.Name, actual.Name);
        Assert.Equal(expected.Description, actual.Description);
        Assert.Equal(expected.Kind, actual.Kind);
        Assert.Equal(expected.EntryStepId, actual.EntryStepId);
        Assert.Equal(expected.MaxTotalSteps, actual.MaxTotalSteps);
        Assert.Equal(expected.Exits, actual.Exits);

        Assert.Equal(expected.Inputs.Keys.OrderBy(k => k, StringComparer.Ordinal), actual.Inputs.Keys.OrderBy(k => k, StringComparer.Ordinal));
        foreach ((string key, WorkflowInputSpec expInput) in expected.Inputs)
        {
            WorkflowInputSpec actInput = actual.Inputs[key];
            Assert.Equal(expInput.Type, actInput.Type);
            Assert.Equal(expInput.Required, actInput.Required);
            Assert.Equal(expInput.Default, actInput.Default);
            Assert.Equal(expInput.Description, actInput.Description);
        }

        Assert.Equal(
            expected.Skills.Keys.OrderBy(k => k, StringComparer.Ordinal),
            actual.Skills.Keys.OrderBy(k => k, StringComparer.Ordinal));
        Assert.Equal(
            expected.SubflowDomains.Keys.OrderBy(k => k, StringComparer.Ordinal),
            actual.SubflowDomains.Keys.OrderBy(k => k, StringComparer.Ordinal));

        Assert.Equal(expected.Steps.Count, actual.Steps.Count);
        for (int i = 0; i < expected.Steps.Count; i++)
        {
            CompiledWorkflowStep e = expected.Steps[i];
            CompiledWorkflowStep a = actual.Steps[i];
            Assert.Equal(e.Id, a.Id);
            Assert.Equal(e.LocalStepId, a.LocalStepId);
            Assert.Equal(e.Title, a.Title);
            Assert.Equal(e.Kind, a.Kind);
            Assert.Equal(e.When, a.When);
            Assert.Equal(e.Workspace, a.Workspace);
            Assert.Equal(e.Session, a.Session);
            Assert.Equal(e.SessionLocalFallback, a.SessionLocalFallback);
            Assert.Equal(e.Adapter, a.Adapter);
            Assert.Equal(e.Model, a.Model);
            Assert.Equal(e.Prompt, a.Prompt);
            Assert.Equal(e.SkillRefs, a.SkillRefs);
            Assert.Equal(e.EvidenceKind, a.EvidenceKind);
            Assert.Equal(e.GovernanceBridge, a.GovernanceBridge);
            Assert.Equal(e.GovernanceBridgeEnabled, a.GovernanceBridgeEnabled);
            Assert.Equal(e.PreserveProposedScopes, a.PreserveProposedScopes);
            Assert.Equal(e.VerifyMode, a.VerifyMode);
            Assert.Equal(e.VerifyPreset, a.VerifyPreset);
            Assert.Equal(e.TestTarget, a.TestTarget);
            Assert.Equal(e.Filter, a.Filter);
            Assert.Equal(e.Command, a.Command);
            Assert.Equal(e.Executable, a.Executable);
            Assert.Equal(e.Args, a.Args);
            Assert.Equal(e.WorkingDirectory, a.WorkingDirectory);
            Assert.Equal(e.TimeoutSeconds, a.TimeoutSeconds);
            Assert.Equal(e.RequireCleanCandidate, a.RequireCleanCandidate);
            Assert.Equal(e.CheckPreset, a.CheckPreset);
            Assert.Equal(e.CheckMatch, a.CheckMatch);
            Assert.Equal(e.DeliverMode, a.DeliverMode);
            Assert.Equal(e.PublishMode, a.PublishMode);
            Assert.Equal(e.TargetBranch, a.TargetBranch);
            Assert.Equal(e.PushBranch, a.PushBranch);
            Assert.Equal(e.RemoteBranch, a.RemoteBranch);
            Assert.Equal(e.SummaryTemplate, a.SummaryTemplate);
            Assert.Equal(e.WalkthroughPath, a.WalkthroughPath);
            Assert.Equal(e.MaxIterations, a.MaxIterations);
            Assert.Equal(e.OnMaxIterations, a.OnMaxIterations);
            Assert.Equal(e.RequireNoteOnReject, a.RequireNoteOnReject);
            Assert.Equal(e.ArtifactPaths, a.ArtifactPaths);
            Assert.Equal(e.Outputs.Count, a.Outputs.Count);
            Assert.Equal(e.Checks.Count, a.Checks.Count);
            Assert.Equal(e.ExitConditions?.Checks.Count, a.ExitConditions?.Checks.Count);
            Assert.Equal(e.ExitConditions?.Match, a.ExitConditions?.Match);
            Assert.Equal(e.ExitConditions?.MaxRejections, a.ExitConditions?.MaxRejections);
            Assert.Equal(e.Branches.Count, a.Branches.Count);

            Assert.Equal(e.OutgoingEdges.Count, a.OutgoingEdges.Count);
            for (int j = 0; j < e.OutgoingEdges.Count; j++)
            {
                CompiledWorkflowEdge ee = e.OutgoingEdges[j];
                CompiledWorkflowEdge ae = a.OutgoingEdges[j];
                Assert.True(
                    ee.FromStepId == ae.FromStepId
                    && ee.ToStepId == ae.ToStepId
                    && ee.Kind == ae.Kind
                    && ee.BranchName == ae.BranchName
                    && ee.DecisionRole == ae.DecisionRole
                    && ee.IsLoopEdge == ae.IsLoopEdge
                    && ee.IsBoundedLoopEdge == ae.IsBoundedLoopEdge
                    && ee.CrossesSubflowExit == ae.CrossesSubflowExit
                    && ee.SourceSubflowExit == ae.SourceSubflowExit,
                    $"[{workflowRef}] Step '{e.Id}' edge[{j}] mismatch: expected ({ee.FromStepId}->{ee.ToStepId}:{ee.Kind}) vs actual ({ae.FromStepId}->{ae.ToStepId}:{ae.Kind})");
            }
        }

        Assert.Equal(expected.BuildPreview().Mermaid, actual.BuildPreview().Mermaid);
    }

    private static async Task<JsonElement> CallToolExpectSuccessAsync(
        MultiRepoMcpDispatcher mcp,
        string toolName,
        object arguments)
    {
        string req = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, WebJsonOptions);

        string? resp = await mcp.HandleJsonRpcAsync(req, CancellationToken.None);
        Assert.NotNull(resp);
        using JsonDocument doc = JsonDocument.Parse(resp!);
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean(), $"工具 {toolName} 返回错误：{result.GetRawText()}");
        return result.GetProperty("structuredContent").Clone();
    }

    private static async Task<string> CallToolExpectErrorAsync(
        MultiRepoMcpDispatcher mcp,
        string toolName,
        object arguments)
    {
        string req = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }, WebJsonOptions);

        string? resp = await mcp.HandleJsonRpcAsync(req, CancellationToken.None);
        Assert.NotNull(resp);
        using JsonDocument doc = JsonDocument.Parse(resp!);
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.True(result.GetProperty("isError").GetBoolean(), $"工具 {toolName} 预期失败但返回成功：{result.GetRawText()}");
        return result.GetProperty("content")[0].GetProperty("text").GetString() ?? string.Empty;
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
