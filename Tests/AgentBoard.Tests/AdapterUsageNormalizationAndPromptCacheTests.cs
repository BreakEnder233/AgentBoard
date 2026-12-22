using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Xunit;

namespace AgentBoard.Tests;

public sealed class AdapterUsageNormalizationAndPromptCacheTests : IDisposable
{
    private readonly string _tempRoot;

    public AdapterUsageNormalizationAndPromptCacheTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-usage-prompt-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理延迟。
        }
    }

    // 行为: 全 Harness Token 归一化恒守 InputTokens = 总提示输入 且 0 <= CachedTokens <= InputTokens，防止 Anthropic 互斥字段导致命中率超 100%
    [Fact]
    public async Task UsageNormalization_EnforcesInvariantAcrossClaudeCodexGeminiAndDsh()
    {
        // 1) Claude stream-json assistant 事件（message.usage）：raw(120) + cacheRead(2400) + cacheCreation(600) = 3120
        string claudeAssistantLine = """
            {"type":"assistant","message":{"id":"msg_01","model":"claude-sonnet-4-5","usage":{"input_tokens":120,"cache_creation_input_tokens":600,"cache_read_input_tokens":2400,"output_tokens":95}}}
            """;
        AdapterSessionUsage? assistantUsage = AdapterUsageParser.TryParseFromJsonString(
            "s-claude-a",
            AdapterConsts.ADAPTER_CLAUDE_CODE,
            claudeAssistantLine,
            "claude:cli_stream_json");
        Assert.NotNull(assistantUsage);
        Assert.Equal("claude-sonnet-4-5", assistantUsage!.Model);
        Assert.Equal(3120, assistantUsage.InputTokens);
        Assert.Equal(2400, assistantUsage.CachedTokens);
        Assert.Equal(95, assistantUsage.OutputTokens);
        Assert.InRange(assistantUsage.CachedTokens, 0, assistantUsage.InputTokens);

        // 2) 显式标记 inputTokensIncludesCached: true 时禁止二次叠加
        string preNormalizedJson = """
            {"type":"result","model":"claude-sonnet-4-5","inputTokensIncludesCached":true,"usage":{"input_tokens":3120,"cache_creation_input_tokens":600,"cache_read_input_tokens":2400,"output_tokens":95}}
            """;
        AdapterSessionUsage? preNormalized = AdapterUsageParser.TryParseFromJsonString(
            "s-claude-norm",
            AdapterConsts.ADAPTER_CLAUDE_CODE,
            preNormalizedJson,
            "remote-bridge:usage");
        Assert.NotNull(preNormalized);
        Assert.Equal(3120, preNormalized!.InputTokens);
        Assert.Equal(2400, preNormalized.CachedTokens);

        // 3) Codex --json turn.completed（OpenAI 包含口径，不重复叠加）
        string codexTurnJson = """
            {"type":"turn.completed","usage":{"input_tokens":12000,"cached_input_tokens":9600,"output_tokens":320}}
            """;
        AdapterSessionUsage? codexUsage = AdapterUsageParser.TryParseFromJsonString(
            "s-codex",
            AdapterConsts.ADAPTER_CODEX,
            codexTurnJson,
            "codex:cli_stream_json");
        Assert.NotNull(codexUsage);
        Assert.Equal(12000, codexUsage!.InputTokens);
        Assert.Equal(9600, codexUsage.CachedTokens);
        Assert.Equal(320, codexUsage.OutputTokens);

        // 4) Gemini / Antigravity（promptTokenCount 已包含 cachedContentTokenCount）
        using JsonDocument geminiDoc = JsonDocument.Parse("""
            {
              "conversation": {
                "id": "ag-gem-1",
                "model": "gemini-3.5-pro",
                "usage": { "promptTokenCount": 8000, "cachedContentTokenCount": 6400, "candidatesTokenCount": 410 }
              }
            }
            """);
        AdapterSessionUsage? geminiUsage = AntigravityHarnessAdapter.TryParseUsageFromConversationJson(
            "ag-gem-1",
            AdapterConsts.ADAPTER_ANTIGRAVITY,
            geminiDoc.RootElement);
        Assert.NotNull(geminiUsage);
        Assert.Equal(8000, geminiUsage!.InputTokens);
        Assert.Equal(6400, geminiUsage.CachedTokens);
        Assert.Equal(410, geminiUsage.OutputTokens);

        // 5) RemoteBridge / DSH 归一化回传（含 inputTokensIncludesCached: true 以及未归一化 Anthropic 兜底）
        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        await using WebApplication mockDsh = builder.Build();
        mockDsh.MapGet("/sessions/dsh-norm/usage", () => Microsoft.AspNetCore.Http.Results.Ok(new
        {
            supported = true,
            model = "claude-sonnet-4-5",
            inputTokens = 3120,
            outputTokens = 150,
            cachedTokens = 2400,
            inputTokensIncludesCached = true,
            estimatedCostUsd = 0.018,
            durationMs = 2100
        }));
        mockDsh.MapGet("/sessions/dsh-raw-anthropic/usage", () => Microsoft.AspNetCore.Http.Results.Ok(new
        {
            supported = true,
            model = "claude-sonnet-4-5",
            inputTokens = 100,
            outputTokens = 70,
            cacheReadInputTokens = 1500,
            cacheCreationInputTokens = 400
        }));
        await mockDsh.StartAsync();

        try
        {
            RemoteBridgeHarnessAdapter adapter = new(
                new RemoteBridgeRegistration
                {
                    AdapterName = "deepseek-harness",
                    DisplayName = "DSH",
                    BaseUrl = mockDsh.Urls.First(),
                    AuthToken = "tok"
                },
                new TestHttpClientFactory(),
                initiallyAvailable: true);

            AdapterSessionUsage? norm = await adapter.GetSessionUsageAsync("dsh-norm", CancellationToken.None);
            Assert.NotNull(norm);
            Assert.Equal(3120, norm!.InputTokens);
            Assert.Equal(2400, norm.CachedTokens);

            AdapterSessionUsage? rawAnthropic = await adapter.GetSessionUsageAsync("dsh-raw-anthropic", CancellationToken.None);
            Assert.NotNull(rawAnthropic);
            Assert.Equal(2000, rawAnthropic!.InputTokens);
            Assert.Equal(1500, rawAnthropic.CachedTokens);
            Assert.InRange(rawAnthropic.CachedTokens, 0, rawAnthropic.InputTokens);
        }
        finally
        {
            await mockDsh.StopAsync();
        }
    }

    // 行为: Claude stream-json 静态与实时流式解析按 message.id 去重累加，遇到 result 覆写不叠加、解包 result 文本、EOF 不双计，且支持进程退出等待钩子
    [Fact]
    public async Task CliHarnessAdapter_StreamingUsage_DeduplicatesByMessageId_OverwritesOnResult_AndAvoidsDeadlock()
    {
        // 1) 静态解析：同 message.id 重复块去重取最大，跨 message.id 累加；遇到 result 覆写本次累计而非叠加
        string assistantOnlyStream = """
            {"type":"assistant","message":{"id":"msg_1","model":"claude-sonnet-4","usage":{"input_tokens":100,"cache_creation_input_tokens":400,"cache_read_input_tokens":1000,"output_tokens":30}}}
            {"type":"assistant","message":{"id":"msg_1","model":"claude-sonnet-4","usage":{"input_tokens":100,"cache_creation_input_tokens":400,"cache_read_input_tokens":1000,"output_tokens":80}}}
            {"type":"assistant","message":{"id":"msg_2","model":"claude-sonnet-4","usage":{"input_tokens":50,"cache_read_input_tokens":1500,"output_tokens":120}}}
            """;
        AdapterSessionUsage? parsedAssistantOnly = CliHarnessAdapter.TryParseCliUsageOutput(
            AdapterConsts.ADAPTER_CLAUDE_CODE,
            "s-static-1",
            assistantOnlyStream);
        Assert.NotNull(parsedAssistantOnly);
        // msg_1: input=1500, cached=1000, out=80; msg_2: input=1550, cached=1500, out=120 => total: input=3050, cached=2500, out=200
        Assert.Equal(3050, parsedAssistantOnly!.InputTokens);
        Assert.Equal(2500, parsedAssistantOnly.CachedTokens);
        Assert.Equal(200, parsedAssistantOnly.OutputTokens);

        string streamWithResult = assistantOnlyStream + "\n" + """
            {"type":"result","subtype":"success","duration_ms":4200,"total_cost_usd":0.032,"result":"最终审阅通过","usage":{"input_tokens":150,"cache_creation_input_tokens":400,"cache_read_input_tokens":2500,"output_tokens":210},"model":"claude-sonnet-4"}
            """;
        AdapterSessionUsage? parsedWithResult = CliHarnessAdapter.TryParseCliUsageOutput(
            AdapterConsts.ADAPTER_CLAUDE_CODE,
            "s-static-2",
            streamWithResult);
        Assert.NotNull(parsedWithResult);
        // result 覆写（150 + 400 + 2500 = 3050），严禁叠加到 6100
        Assert.Equal(3050, parsedWithResult!.InputTokens);
        Assert.Equal(2500, parsedWithResult.CachedTokens);
        Assert.Equal(210, parsedWithResult.OutputTokens);
        Assert.Equal(0.032m, parsedWithResult.EstimatedCostUsd);
        Assert.Equal(4200, parsedWithResult.DurationMs);

        // 2) 真实子进程实时流式验证（Windows 使用轻量 .cmd 脚本，严禁冷启动 powershell.exe）
        string gateFile = Path.Combine(_tempRoot, "release-gate.flag");
        string stubExe;
        IReadOnlyList<string> args;
        if (OperatingSystem.IsWindows())
        {
            stubExe = Path.Combine(_tempRoot, "claude-stream-stub.cmd");
            string cmdContent =
                "@echo off\r\n" +
                "echo {\"type\":\"assistant\",\"message\":{\"id\":\"msg_a\",\"model\":\"claude-sonnet-4\",\"usage\":{\"input_tokens\":100,\"cache_creation_input_tokens\":200,\"cache_read_input_tokens\":1000,\"output_tokens\":25}}}\r\n" +
                "echo {\"type\":\"assistant\",\"message\":{\"id\":\"msg_a\",\"model\":\"claude-sonnet-4\",\"usage\":{\"input_tokens\":100,\"cache_creation_input_tokens\":200,\"cache_read_input_tokens\":1000,\"output_tokens\":60}}}\r\n" +
                "echo {\"type\":\"assistant\",\"message\":{\"id\":\"msg_b\",\"model\":\"claude-sonnet-4\",\"usage\":{\"input_tokens\":40,\"cache_read_input_tokens\":1300,\"output_tokens\":90}}}\r\n" +
                ":waitgate\r\n" +
                $"if not exist \"{gateFile}\" (\r\n" +
                "  ping -n 2 127.0.0.1 >nul\r\n" +
                "  goto waitgate\r\n" +
                ")\r\n" +
                "echo {\"type\":\"result\",\"subtype\":\"success\",\"duration_ms\":1800,\"total_cost_usd\":0.025,\"result\":\"UNPACKED_FINAL_VERDICT\",\"usage\":{\"input_tokens\":140,\"cache_creation_input_tokens\":200,\"cache_read_input_tokens\":2300,\"output_tokens\":155},\"model\":\"claude-sonnet-4\"}\r\n";
            File.WriteAllText(stubExe, cmdContent);
            args = ["{prompt}"];
        }
        else
        {
            stubExe = "/bin/sh";
            string scriptPath = Path.Combine(_tempRoot, "claude-stream-stub.sh");
            string shContent =
                "#!/bin/sh\n" +
                "printf '%s\\n' '{\"type\":\"assistant\",\"message\":{\"id\":\"msg_a\",\"model\":\"claude-sonnet-4\",\"usage\":{\"input_tokens\":100,\"cache_creation_input_tokens\":200,\"cache_read_input_tokens\":1000,\"output_tokens\":25}}}'\n" +
                "printf '%s\\n' '{\"type\":\"assistant\",\"message\":{\"id\":\"msg_a\",\"model\":\"claude-sonnet-4\",\"usage\":{\"input_tokens\":100,\"cache_creation_input_tokens\":200,\"cache_read_input_tokens\":1000,\"output_tokens\":60}}}'\n" +
                "printf '%s\\n' '{\"type\":\"assistant\",\"message\":{\"id\":\"msg_b\",\"model\":\"claude-sonnet-4\",\"usage\":{\"input_tokens\":40,\"cache_read_input_tokens\":1300,\"output_tokens\":90}}}'\n" +
                $"while [ ! -f \"{gateFile}\" ]; do sleep 0.05; done\n" +
                "printf '%s\\n' '{\"type\":\"result\",\"subtype\":\"success\",\"duration_ms\":1800,\"total_cost_usd\":0.025,\"result\":\"UNPACKED_FINAL_VERDICT\",\"usage\":{\"input_tokens\":140,\"cache_creation_input_tokens\":200,\"cache_read_input_tokens\":2300,\"output_tokens\":155},\"model\":\"claude-sonnet-4\"}'\n";
            File.WriteAllText(scriptPath, shContent);
            args = [scriptPath, "{prompt}"];
        }

        CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = stubExe,
            ArgumentTemplates = args,
            UseGuidSessionId = true
        }, _tempRoot);

        TaskCompletionSource<(string SessionId, AdapterSessionUsage? Usage)> exitHookTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        adapter.SessionProcessExited += (sid, usage) => exitHookTcs.TrySetResult((sid, usage));

        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 53, Title = "Streaming Usage Test" },
            SessionTitle = "Streaming Usage Test",
            Prompt = "go",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        try
        {
            // Phase A：子进程仍在运行（模拟等待 wf advance 返回），GetSessionUsageAsync 必须实时返回流式去重累计结果（非 null）
            AdapterSessionUsage? midRunUsage = null;
            DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(20);
            while (DateTimeOffset.UtcNow < deadline)
            {
                midRunUsage = await adapter.GetSessionUsageAsync(launched.SessionId, CancellationToken.None);
                if (midRunUsage is not null && midRunUsage.InputTokens == 2640)
                {
                    break;
                }
                await Task.Delay(50);
            }

            AdapterSessionStatus midStatus = await adapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
            Assert.Equal(Enum_SessionRunState.Running, midStatus.RunState);
            Assert.NotNull(midRunUsage);
            // msg_a(100+200+1000=1300, cached=1000, out=60) + msg_b(40+1300=1340, cached=1300, out=90) => 2640 / 2300 / 150
            Assert.Equal(2640, midRunUsage!.InputTokens);
            Assert.Equal(2300, midRunUsage.CachedTokens);
            Assert.Equal(150, midRunUsage.OutputTokens);

            // Phase B：放行子进程输出 result 事件并退出，验证 WaitForSessionExitAndUsageAsync、防双计与 result 文本解包
            File.WriteAllText(gateFile, "go");

            using CancellationTokenSource waitCts = new(TimeSpan.FromSeconds(20));
            IHarnessAdapter ifaceAdapter = adapter;
            AdapterSessionUsage? finalUsage = await ifaceAdapter.WaitForSessionExitAndUsageAsync(launched.SessionId, waitCts.Token);
            Assert.NotNull(finalUsage);
            // result 覆写：140 + 200 + 2300 = 2640（非双计为 5280！）
            Assert.Equal(2640, finalUsage!.InputTokens);
            Assert.Equal(2300, finalUsage.CachedTokens);
            Assert.Equal(155, finalUsage.OutputTokens);
            Assert.Equal(0.025m, finalUsage.EstimatedCostUsd);
            Assert.Equal(1800, finalUsage.DurationMs);

            (string hookedSid, AdapterSessionUsage? hookedUsage) = await exitHookTcs.Task.WaitAsync(waitCts.Token);
            Assert.Equal(launched.SessionId, hookedSid);
            Assert.NotNull(hookedUsage);
            Assert.Equal(2640, hookedUsage!.InputTokens);

            AdapterSessionStatus finalStatus = await adapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
            Assert.Equal(Enum_SessionRunState.Exited, finalStatus.RunState);
            Assert.Equal("UNPACKED_FINAL_VERDICT", finalStatus.Summary);
        }
        finally
        {
            if (!File.Exists(gateFile))
            {
                File.WriteAllText(gateFile, "cleanup");
            }
            await adapter.CancelSessionAsync(launched.SessionId, CancellationToken.None);
        }
    }

    // 行为: CliHarnessProfile 补齐 Claude stream-json 与 Codex resume --json 参数，且 IHarnessAdapter 新钩子具备默认接口实现兼容旧 stub
    [Fact]
    public async Task CliProfiles_IncludeJsonOutputFlags_AndInterfaceDefaultHookWorksForMinimalStub()
    {
        CliHarnessProfile claude = CliHarnessProfile.CreateClaudeCodeProfile();
        foreach (IReadOnlyList<string> tpl in new[]
        {
            claude.ArgumentTemplates,
            claude.ResumeArgumentTemplates,
            claude.StdinArgumentTemplates,
            claude.StdinResumeArgumentTemplates
        })
        {
            Assert.Contains("--output-format", tpl);
            Assert.Contains("stream-json", tpl);
            Assert.Contains("--verbose", tpl);
        }

        CliHarnessProfile codex = CliHarnessProfile.CreateCodexProfile();
        foreach (IReadOnlyList<string> tpl in new[]
        {
            codex.ArgumentTemplates,
            codex.ResumeArgumentTemplates,
            codex.StdinArgumentTemplates,
            codex.StdinResumeArgumentTemplates
        })
        {
            Assert.Contains("--json", tpl);
        }

        IHarnessAdapter minimalStub = new MinimalUsageStubAdapter();
        AdapterSessionUsage? fallbackUsage = await minimalStub.WaitForSessionExitAndUsageAsync("stub-1", CancellationToken.None);
        Assert.NotNull(fallbackUsage);
        Assert.Equal(500, fallbackUsage!.InputTokens);
    }

    // 行为: BuildWorkflowStepInitialPrompt 顶部稳定前缀跨步骤字节级一致，动态内容与只读隔离目录路径位于底部易变区
    [Fact]
    public void BuildWorkflowStepInitialPrompt_KeepsStablePrefixByteIdentical_AndEmitsExplicitReadOnlyWorkingDir()
    {
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-cache",
            RepositoryName = "AgentBoard",
            RepositoryRoot = "D:/Workspace/AgentBoard",
            BaseBranch = "main"
        };

        TaskItem task = new()
        {
            Id = 53,
            Title = "Prompt Prefix Cache 优化",
            Description = "统一多步骤工作流前缀缓存顺序并修复 Antigravity 只读目录盲区。",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:dual-review-loop",
            Priority = 50,
            AllowedScopes = ["Src/AgentBoard.Adapters/**"],
            ExcludedScopes = ["McpAppUi/**"]
        };

        HydratedContextPack hydrated = new()
        {
            Snippets =
            [
                new HydratedContextSnippet
                {
                    RelativePath = "Src/AgentBoard.Adapters/Prompts/TaskPromptBuilder.cs",
                    OriginalRef = "Src/AgentBoard.Adapters/Prompts/TaskPromptBuilder.cs:1-5",
                    Language = "csharp",
                    StartLine = 1,
                    EndLine = 5,
                    TotalFileLines = 100,
                    Content = "1: // sample snippet"
                }
            ],
            TotalBytes = 20
        };

        const string stablePrefix = """
            ## 共享工作流技能与固定知识
            - skill: code-review-checklist
            - pinned-knowledge: 锁序固定 L_inplace -> L_res
            """;

        TaskDetailSnapshot detailRound1 = new()
        {
            Task = task,
            StorageDirPath = "C:/Users/Test/.agentboard/storage/task-53",
            WorkspaceFiles = [],
            Messages = [],
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        TaskDetailSnapshot detailRound2 = new()
        {
            Task = task,
            StorageDirPath = "C:/Users/Test/.agentboard/storage/task-53",
            WorkspaceFiles =
            [
                new TaskStorageFileInfo
                {
                    RelativePath = "review-a.md",
                    Role = "markdown",
                    SizeBytes = 1024,
                    StoragePath = "C:/Users/Test/.agentboard/storage/task-53/review-a.md"
                }
            ],
            Messages =
            [
                new TaskMessage
                {
                    Id = 9,
                    TaskId = 53,
                    SenderRole = Enum_MessageSenderRole.User,
                    Kind = Enum_MessageKind.Instruction,
                    Content = "请重点核查只读目录路径"
                }
            ],
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        string implPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            detailRound1,
            config,
            stepId: "implement",
            stepPrompt: "实现核心改动并跑通单测。",
            worktreePath: "D:/Worktrees/AgentBoard/pool-7",
            branchName: "task/t-53",
            workspaceMode: "isolated",
            promptProfile: HarnessPromptProfile.Antigravity,
            hydratedContext: hydrated,
            stableWorkflowPrefix: stablePrefix);

        string reviewPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            detailRound2,
            config,
            stepId: "review_a",
            stepPrompt: "作为独立审阅者检查隔离工作区改动。",
            worktreePath: null,
            branchName: "task/t-53",
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Antigravity,
            hydratedContext: hydrated,
            stableWorkflowPrefix: stablePrefix,
            readOnlyWorkingDir: "D:/Worktrees/AgentBoard/pool-7");

        // 1) 首行不含动态 stepId，且从头到 stableWorkflowPrefix 结束字节级完全一致
        string stableAnchor = "pinned-knowledge: 锁序固定 L_inplace -> L_res";
        int endIdx1 = implPrompt.IndexOf(stableAnchor, StringComparison.Ordinal);
        int endIdx2 = reviewPrompt.IndexOf(stableAnchor, StringComparison.Ordinal);
        Assert.True(endIdx1 > 0 && endIdx2 > 0);

        string prefix1 = implPrompt[..(endIdx1 + stableAnchor.Length)];
        string prefix2 = reviewPrompt[..(endIdx2 + stableAnchor.Length)];
        Assert.Equal(prefix1, prefix2);
        Assert.DoesNotContain("implement", prefix1, StringComparison.Ordinal);
        Assert.DoesNotContain("review_a", prefix2, StringComparison.Ordinal);

        // 2) WorkspaceFiles 与未读消息位于稳定前缀之后的易变区
        int workspaceFileIdx = reviewPrompt.IndexOf("review-a.md", StringComparison.Ordinal);
        int unreadMsgIdx = reviewPrompt.IndexOf("请重点核查只读目录路径", StringComparison.Ordinal);
        int stepSectionIdx = reviewPrompt.IndexOf("## 当前工作流步骤指令（review_a）", StringComparison.Ordinal);
        Assert.True(workspaceFileIdx > endIdx2, "WorkspaceFiles 必须位于稳定前缀之后");
        Assert.True(unreadMsgIdx > workspaceFileIdx, "未读消息必须位于 WorkspaceFiles 之后");
        Assert.True(stepSectionIdx > unreadMsgIdx, "步骤指令必须位于易变后缀末尾");

        // 3) read_only 传入 readOnlyWorkingDir 时明确指引只读审阅隔离工作区目录（修复 Antigravity 无 cwd 盲区）
        Assert.Contains("只读（read_only）", reviewPrompt, StringComparison.Ordinal);
        Assert.Contains("D:/Worktrees/AgentBoard/pool-7", reviewPrompt, StringComparison.Ordinal);
        Assert.Contains("主仓库根 `D:/Workspace/AgentBoard`", reviewPrompt, StringComparison.Ordinal);
        Assert.Contains("严禁改源码", reviewPrompt, StringComparison.Ordinal);
    }

    private sealed class TestHttpClientFactory : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new();
    }

    private sealed class MinimalUsageStubAdapter : IHarnessAdapter
    {
        public string Name => "minimal-stub";
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            throw new NotSupportedException();
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Exited });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
        public Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult<AdapterSessionUsage?>(new AdapterSessionUsage
            {
                SessionId = sessionId,
                AdapterName = Name,
                InputTokens = 500,
                OutputTokens = 100,
                CachedTokens = 200
            });
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
