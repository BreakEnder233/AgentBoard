using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Tests;

public sealed class PaseoHarnessAdapterTests
{
    // 行为: AgentBoard/Paseo模型别名与跨提供商解析
    [Theory]
    [InlineData(null, "antigravity", "gemini-4-neon")]
    [InlineData("pro", "antigravity", "gemini-4-neon")]
    [InlineData("flash", "antigravity", "gemini-4-carbon")]
    [InlineData("flash_lite", "antigravity", "gemini-4-hydrogen")]
    [InlineData("claude-opus-5-5", "antigravity", "claude-opus-5-5")]
    [InlineData("codex/gpt-5.4", "codex", "gpt-5.4")]
    [InlineData("antigravity/pro", "antigravity", "gemini-4-neon")]
    public void ResolveProviderAndModel_MapsAliasesAndExplicitProviders(
        string? input,
        string expectedProvider,
        string expectedModel)
    {
        (string provider, string model) = PaseoModelResolver.ResolveProviderAndModel(input);
        Assert.Equal(expectedProvider, provider);
        Assert.Equal(expectedModel, model);
    }

    // 行为: AgentBoard/Paseo直连启动会话优先复用主仓库工作区并传递标签参数
    [Fact]
    public async Task LaunchSessionAsync_DirectMode_ReusesMatchingMainWorkspaceAndParsesAgentId()
    {
        string repoRoot = Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar);
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(
            0,
            $$"""[{"workspaceId":"wks_galaxybox","cwd":"{{repoRoot.Replace("\\", "\\\\")}}","background":false}]""",
            string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_paseo_001"}}""", string.Empty));
        PaseoHarnessAdapter adapter = new(runner, repoRoot);

        AdapterLaunchResult result = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 42, Title = "适配测试", Model = "flash" },
            SessionTitle = "[#42][Dev] 适配测试",
            Prompt = "第一行\n第二行",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            WorktreePath = Path.Combine(repoRoot, "pool-6"),
            Tags = ["agentboard", "auto-implement"]
        }, CancellationToken.None);

        Assert.Equal("ag_paseo_001", result.SessionId);
        Assert.Equal("paseo agent open ag_paseo_001", result.OpenHint);
        Assert.Equal(2, runner.Invocations.Count);
        Assert.Equal("workspace", runner.Invocations[0][0]);
        IReadOnlyList<string> args = runner.Invocations[1];
        Assert.Equal("run", args[0]);
        Assert.Contains("--workspace", args);
        Assert.Contains("wks_galaxybox", args);
        Assert.DoesNotContain("--cwd", args);
        Assert.Contains("antigravity", args);
        Assert.Contains("gemini-4-carbon", args);
        Assert.Contains($"{AdapterConsts.PASEO_TASK_LABEL_KEY}=42", args);
        Assert.Equal("第一行\n第二行", args[^1]);
    }

    // 行为: AgentBoard/Paseo批处理降级模式未命中工作区时回退主仓库目录并通过临时文件投递提示词
    [Fact]
    public async Task LaunchSessionAsync_NonDirectMultiLine_FallsBackToRepoCwdAndPromptFileSend()
    {
        string? capturedPromptFromFile = null;
        string repoRoot = Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar);
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: false, onRun: args =>
        {
            if (args.Count > 0 && args[0] == "send")
            {
                int fileIdx = args.ToList().IndexOf("--prompt-file");
                if (fileIdx >= 0 && fileIdx + 1 < args.Count)
                {
                    capturedPromptFromFile = File.ReadAllText(args[fileIdx + 1]);
                }
            }
        });
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"id":"ag_paseo_002"}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));

        PaseoHarnessAdapter adapter = new(runner, repoRoot);
        AdapterLaunchResult result = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 7, Title = "长提示词", Model = "pro" },
            SessionTitle = "[#7][Dev] 长提示词",
            Prompt = "多行任务\n详细说明",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            WorktreePath = Path.Combine(repoRoot, "pool-6")
        }, CancellationToken.None);

        Assert.Equal("ag_paseo_002", result.SessionId);
        Assert.Equal(3, runner.Invocations.Count);
        Assert.Contains("--cwd", runner.Invocations[1]);
        Assert.Contains(repoRoot, runner.Invocations[1]);
        Assert.Equal("send", runner.Invocations[2][0]);
        Assert.Equal("多行任务\n详细说明", capturedPromptFromFile);
    }

    // 行为: AgentBoard/Paseo会话状态查询与缺失处理
    [Theory]
    [InlineData(0, """{"agent":{"status":"running","title":"[#1] 测试"}}""", "", Enum_SessionRunState.Running)]
    [InlineData(0, """{"status":"idle","name":"[#1] 测试"}""", "", Enum_SessionRunState.Idle)]
    [InlineData(0, """{"status":"idle","archived":true}""", "", Enum_SessionRunState.Exited)]
    [InlineData(1, "", """{"error":{"code":"AGENT_NOT_FOUND","message":"not found"}}""", Enum_SessionRunState.NotFound)]
    [InlineData(1, "", """{"error":{"code":"DAEMON_NOT_RUNNING","message":"daemon stopped"}}""", Enum_SessionRunState.Unknown)]
    public async Task GetSessionStatusAsync_MapsPaseoResponsesToRunState(
        int exitCode,
        string stdOut,
        string stdErr,
        Enum_SessionRunState expectedState)
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(exitCode, stdOut, stdErr));
        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        AdapterSessionStatus status = await adapter.GetSessionStatusAsync("ag_123", CancellationToken.None);

        Assert.Equal(expectedState, status.RunState);
        Assert.Equal("paseo agent open ag_123", status.OpenHint);
    }

    // 行为: AgentBoard/Paseo会话取消归档合入标记与工单会话检索
    [Fact]
    public async Task LifecycleOperations_InvokeCorrespondingPaseoCommands()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_a"},{"agentId":"ag_b"}]""", string.Empty));
        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        Assert.True(await adapter.CancelSessionAsync("ag_a", CancellationToken.None));
        Assert.True(await adapter.ArchiveSessionAsync("ag_a", archived: true, CancellationToken.None));
        Assert.True(await adapter.MarkSessionMergedAsync("ag_a", 9, "[#9][Dev] 示例", "1234567890abcdef", CancellationToken.None));
        IReadOnlyList<string> ids = await adapter.ListTaskSessionIdsAsync(9, CancellationToken.None);

        Assert.Equal(["ag_a", "ag_b"], ids);
        Assert.Equal("stop", runner.Invocations[0][0]);
        Assert.Equal("archive", runner.Invocations[1][0]);
        Assert.Equal("agent", runner.Invocations[2][0]);
        Assert.Contains("[已合入] [#9][Dev] 示例", runner.Invocations[2]);
        Assert.Equal("ls", runner.Invocations[3][0]);
    }

    // 行为: AgentBoard/Paseo守护进程探活与动态模型同步解析
    [Fact]
    public void DaemonProbeAndModelCatalog_ReflectCliState()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(0, """{"localDaemon":"ready","listen":"127.0.0.1:6767"}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"id":"gemini-4-neon","name":"Gemini 4 Neon"}]""", string.Empty));
        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        Assert.True(adapter.IsAvailable);
        Assert.Contains("127.0.0.1:6767", adapter.StatusSummary);
        IReadOnlyList<AdapterModelOption> models = adapter.GetBuiltInModels();
        Assert.Contains(models, m => m.ModelId == "pro");
        Assert.Contains(models, m => m.ModelId == "gemini-4-neon" && m.Source == "paseo");
    }

    private sealed class FakePaseoCliRunner : IPaseoCliRunner
    {
        private readonly Queue<PaseoCliResult> _responses = new();
        private readonly Action<IReadOnlyList<string>>? _onRun;

        public FakePaseoCliRunner(bool supportsDirectMultiLine, Action<IReadOnlyList<string>>? onRun = null)
        {
            SupportsDirectMultiLineArgs = supportsDirectMultiLine;
            _onRun = onRun;
        }

        public List<IReadOnlyList<string>> Invocations { get; } = [];
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs { get; }
        public string? ResolvedCliPath => "paseo";

        public void Enqueue(PaseoCliResult result) => _responses.Enqueue(result);

        public Task<PaseoCliResult> RunAsync(
            IReadOnlyList<string> arguments,
            string? workingDirectory,
            CancellationToken cancellationToken)
        {
            Invocations.Add(arguments.ToList());
            _onRun?.Invoke(arguments);
            return Task.FromResult(_responses.Count > 0
                ? _responses.Dequeue()
                : new PaseoCliResult(0, "{}", string.Empty));
        }
    }
}
