using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class ModelTiersAndDiscoveryTests : IDisposable
{
    private readonly string _tempRoot;

    public ModelTiersAndDiscoveryTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-model-tiers-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理异常。
        }
    }

    // 行为: AgentBoard/UserBoardConfigStore支持持久化与局部更新pro_flash_lite三级用户模型档位
    [Fact]
    public void UserBoardConfigStore_PersistsAndPartiallyUpdatesModelTiers()
    {
        UserBoardConfigStore store = new(Path.Combine(_tempRoot, "home"));

        UserBoardConfig saved = store.UpdatePreferences(
            defaultAdapter: "auto",
            defaultModel: "flash",
            modelTiers: new UserModelTiersPatch
            {
                Pro = new UserModelTierConfig { AdapterName = "claude-code", Model = "claude-opus-4-6" },
                Flash = new UserModelTierConfig { AdapterName = "paseo", Model = "gemini-4-hydrogen" },
                Lite = new UserModelTierConfig { AdapterName = "dsh", Model = "deepseek/deepseek-chat" }
            });

        Assert.Equal("claude-code", saved.ModelTiers.Pro.AdapterName);
        Assert.Equal("claude-opus-4-6", saved.ModelTiers.Pro.Model);
        Assert.Equal("paseo", saved.ModelTiers.Flash.AdapterName);
        Assert.Equal("gemini-4-hydrogen", saved.ModelTiers.Flash.Model);
        Assert.Equal("dsh", saved.ModelTiers.Lite.AdapterName);
        Assert.Equal("deepseek/deepseek-chat", saved.ModelTiers.Lite.Model);

        // 局部更新仅覆盖 lite，不应清空 pro 与 flash
        UserBoardConfig patched = store.UpdatePreferences(
            modelTiers: new UserModelTiersPatch
            {
                Lite = new UserModelTierConfig { AdapterName = "auto", Model = "gemini-4-hydrogen-low" }
            });

        Assert.Equal("claude-code", patched.ModelTiers.Pro.AdapterName);
        Assert.Equal("paseo", patched.ModelTiers.Flash.AdapterName);
        Assert.Equal(string.Empty, patched.ModelTiers.Lite.AdapterName);
        Assert.Equal("gemini-4-hydrogen-low", patched.ModelTiers.Lite.Model);

        // 重新从磁盘加载验证落盘一致性
        UserBoardConfig reloaded = new UserBoardConfigStore(Path.Combine(_tempRoot, "home")).Load();
        Assert.Equal("claude-opus-4-6", reloaded.ModelTiers.Pro.Model);
        Assert.Equal("gemini-4-hydrogen", reloaded.ModelTiers.Flash.Model);
        Assert.Equal("gemini-4-hydrogen-low", reloaded.ModelTiers.Lite.Model);
    }

    // 行为: AgentBoard/UserModelTiersConfig将pro_flash_lite及flash_lite路由至用户配置的实际Harness与模型
    [Fact]
    public void ResolveAdapterAndModel_RoutesTiersAndRespectsExplicitOverrides()
    {
        UserModelTiersConfig tiers = new()
        {
            Pro = new UserModelTierConfig { AdapterName = "claude-code", Model = "claude-opus-4-6" },
            Flash = new UserModelTierConfig { AdapterName = "paseo", Model = "gemini-4-hydrogen" },
            Lite = new UserModelTierConfig { AdapterName = "dsh", Model = "deepseek/deepseek-chat" }
        };

        // 1) 未显式指定 Harness 时，按档位同时解析 Harness + 模型
        (string a1, string m1) = tiers.ResolveAdapterAndModel(null, "pro", null, "antigravity", "pro");
        Assert.Equal("claude-code", a1);
        Assert.Equal("claude-opus-4-6", m1);

        // 2) flash_lite / flash-lite 兼容映射至 lite 档位
        (string a2, string m2) = tiers.ResolveAdapterAndModel("auto", "flash_lite", null, "antigravity", "pro");
        Assert.Equal("dsh", a2);
        Assert.Equal("deepseek/deepseek-chat", m2);

        // 3) 标签继承的 defaultModel="flash" 同样走用户级档位路由
        (string a3, string m3) = tiers.ResolveAdapterAndModel(null, null, "flash", "antigravity", "pro");
        Assert.Equal("paseo", a3);
        Assert.Equal("gemini-4-hydrogen", m3);

        // 4) 显式指定了不同 Harness + 具体模型时，严禁被档位劫持
        (string a4, string m4) = tiers.ResolveAdapterAndModel("codex", "gpt-5.3-codex", null, "antigravity", "pro");
        Assert.Equal("codex", a4);
        Assert.Equal("gpt-5.3-codex", m4);

        // 5) 显式指定与档位一致的 Harness + 档位名时，映射到该档位具体模型
        (string a5, string m5) = tiers.ResolveAdapterAndModel("claude-code", "pro", null, "antigravity", "pro");
        Assert.Equal("claude-code", a5);
        Assert.Equal("claude-opus-4-6", m5);

        // 6) 显式指定与档位不同的 Harness + 档位名时，保留该 Harness 由其自带别名机制处理
        (string a6, string m6) = tiers.ResolveAdapterAndModel("antigravity", "pro", null, "antigravity", "pro");
        Assert.Equal("antigravity", a6);
        Assert.Equal("pro", m6);
    }

    // 行为: AgentBoard/TaskBoardService建单与标签继承按用户级档位自动解析实际Harness和模型
    [Fact]
    public void TaskBoardService_CreateTask_AppliesUserModelTiersFromRequestAndTag()
    {
        string dbPath = Path.Combine(_tempRoot, "board.db");
        BoardProjectConfig config = new()
        {
            RepositoryRoot = _tempRoot,
            RepositoryName = "demo",
            DataDirectory = _tempRoot,
            DefaultAdapter = AdapterConsts.ADAPTER_PASEO,
            DefaultModel = "pro",
            UserModelTiers = new UserModelTiersConfig
            {
                Pro = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE, Model = "opus" },
                Flash = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_PASEO, Model = "gemini-4-hydrogen" },
                Lite = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_CODEX, Model = "gpt-5.1-codex-mini" }
            }
        };

        BoardChangeNotifier notifier = new();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTagRepository tagRepo = new(dbPath);
        TagService tagService = new(tagRepo, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, tagService);

        TagItem docsTag = tagService.CreateTag(new CreateTagRequest
        {
            Name = "文档巡检",
            DefaultModel = "lite"
        });

        TaskItem proTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "架构重构",
            Model = "pro"
        });
        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, proTask.AdapterName);
        Assert.Equal("opus", proTask.Model);

        TaskItem tagInheritedTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "补充 README",
            TagIds = [docsTag.Id]
        });
        Assert.Equal(AdapterConsts.ADAPTER_CODEX, tagInheritedTask.AdapterName);
        Assert.Equal("gpt-5.1-codex-mini", tagInheritedTask.Model);
    }

    // 行为: AgentBoard/AntigravityModelDiscovery与AntigravityHarnessAdapter支持解析agy_models输出并动态刷新模型表
    [Fact]
    public async Task AntigravityHarnessAdapter_ParsesAndRefreshesCliModelsAndNormalizesLiteAlias()
    {
        const string sampleOutput = """
            Fetching available models...
            gemini-4-neon-high	Gemini 4 Neon (High)
            gemini-4-hydrogen-low	Gemini 4 Hydrogen (Low)
            claude-opus-5-5-high	Claude Opus 5.5 (High)
            """;

        IReadOnlyList<AdapterModelOption> parsed = AntigravityModelDiscovery.ParseAgyModelsOutput(sampleOutput);
        Assert.Equal(3, parsed.Count);
        Assert.Equal("gemini-4-neon-high", parsed[0].ModelId);
        Assert.Equal("Gemini 4 Neon (High)", parsed[0].DisplayName);
        Assert.Equal("antigravity-cli", parsed[0].Source);

        AntigravityConnectionStore store = new();
        string? capturedBody = null;
        HttpClient httpClient = new(new StubHttpHandler(async req =>
        {
            capturedBody = await req.Content!.ReadAsStringAsync();
            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"conversation":{"id":"conv-123"}}""", Encoding.UTF8, "application/json")
            };
        }));

        AntigravityHarnessAdapter adapter = new(store, httpClient, _ => Task.FromResult(parsed));
        Assert.True(adapter.Capabilities.SupportsDynamicModelSync);

        IReadOnlyList<AdapterModelOption> refreshed = await adapter.RefreshModelsAsync(CancellationToken.None);
        Assert.Contains(refreshed, m => m.ModelId == "gemini-4-neon-high");
        Assert.Contains(refreshed, m => m.ModelId == "pro");
        Assert.Contains(refreshed, m => m.ModelId == "flash_lite");
        // 真实同步模型排在档位别名之前
        Assert.Equal("gemini-4-neon-high", refreshed[0].ModelId);

        store.Update("127.0.0.1:43123", "token-1", "proj-1");
        _ = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 9, Title = "轻量检查", Model = "lite" },
            SessionTitle = "[#9] 轻量检查",
            Prompt = "hello",
            ExecutionMode = Enum_ExecutionMode.AutoImplement
        }, CancellationToken.None);

        Assert.NotNull(capturedBody);
        using JsonDocument doc = JsonDocument.Parse(capturedBody!);
        Assert.Equal("flash_lite", doc.RootElement.GetProperty("model").GetString());
    }

    // 行为: AgentBoard/CliModelDiscovery自动发现ClaudeCode与Codex本地配置文件模型并避免手动输入
    [Fact]
    public async Task CliModelDiscovery_DiscoversClaudeAndCodexLocalModels()
    {
        string claudeDir = Path.Combine(_tempRoot, ".claude");
        Directory.CreateDirectory(claudeDir);
        await File.WriteAllTextAsync(Path.Combine(claudeDir, "settings.json"), """
            {
              "model": "claude-sonnet-4-6",
              "availableModels": ["custom-relay-pro"],
              "env": {
                "ANTHROPIC_BASE_URL": "https://api.deepseek.com/anthropic",
                "ANTHROPIC_MODEL": "deepseek-flash"
              }
            }
            """, Encoding.UTF8);

        IReadOnlyList<AdapterModelOption> claudeModels = await CliModelDiscovery.DiscoverClaudeCodeModelsAsync(claudeDir);
        Assert.Contains(claudeModels, m => m.ModelId == "claude-sonnet-4-6" && m.Source == "claude-settings");
        Assert.Contains(claudeModels, m => m.ModelId == "custom-relay-pro" && m.Source == "claude-settings");
        Assert.Contains(claudeModels, m => m.ModelId == "deepseek-flash" && m.Source == "claude-settings");

        string codexDir = Path.Combine(_tempRoot, ".codex");
        Directory.CreateDirectory(codexDir);
        await File.WriteAllTextAsync(Path.Combine(codexDir, "config.toml"), """
            model_provider = "deepseek-relay"
            model = "gpt-6.1-sol"

            [profiles.fast]
            model = "gpt-5.1-codex-mini"
            """, Encoding.UTF8);
        await File.WriteAllTextAsync(Path.Combine(codexDir, "models_cache.json"), """
            {
              "models": [
                { "slug": "gpt-5.4-codex", "display_name": "GPT-5.4 Codex", "description": "Cached model" },
                { "slug": "hidden-model", "display_name": "Hidden", "visibility": "hide" }
              ]
            }
            """, Encoding.UTF8);

        IReadOnlyList<AdapterModelOption> codexModels = await CliModelDiscovery.DiscoverCodexModelsAsync(codexDir);
        Assert.Contains(codexModels, m => m.ModelId == "gpt-6.1-sol" && m.Source == "codex-config");
        Assert.Contains(codexModels, m => m.ModelId == "gpt-5.1-codex-mini" && m.Source == "codex-config");
        Assert.Contains(codexModels, m => m.ModelId == "gpt-5.4-codex" && m.Source == "codex-cache");
        Assert.DoesNotContain(codexModels, m => m.ModelId == "hidden-model");
    }

    // 行为: AgentBoard/CliHarnessAdapter启动时按ModelArgumentFlag与ModelAliasMap注入模型参数并支持模型刷新
    [Fact]
    public async Task CliHarnessAdapter_PassesModelFlagAndSupportsDynamicModelRefresh()
    {
        string outFile = Path.Combine(_tempRoot, "cli-args.txt");
        string exe;
        IReadOnlyList<string> argTemplates;
        int modelFlagInsertIndex;
        if (OperatingSystem.IsWindows())
        {
            string scriptPath = Path.Combine(_tempRoot, "capture-args.cmd");
            await File.WriteAllTextAsync(
                scriptPath,
                "@echo off\r\nsetlocal DisableDelayedExpansion\r\n> \"%~1\" echo %~2^|%~3^|%~4\r\nexit /b 0\r\n",
                new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            exe = scriptPath;
            argTemplates = [outFile, "{prompt}"];
            modelFlagInsertIndex = 1;
        }
        else
        {
            exe = "sh";
            argTemplates = ["-c", $"printf '%s|%s|%s' \"$1\" \"$2\" \"$3\" > \"{outFile}\"", "--", "{prompt}"];
            modelFlagInsertIndex = 3;
        }

        int refreshCalls = 0;
        CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Executable = exe,
            ArgumentTemplates = argTemplates,
            ModelArgumentFlag = "--model",
            ModelFlagInsertIndex = modelFlagInsertIndex,
            ModelAliasMap = CliModelDiscovery.BuildClaudeCodeAliasMap(),
            BuiltInModels = CliModelDiscovery.BuildClaudeCodeBuiltInModels(),
            DynamicModelDiscoverer = _ =>
            {
                refreshCalls++;
                return Task.FromResult<IReadOnlyList<AdapterModelOption>>(
                [
                    new AdapterModelOption
                    {
                        AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
                        ModelId = "deepseek-flash",
                        DisplayName = "deepseek-flash",
                        Source = "claude-settings",
                        SortOrder = 0
                    }
                ]);
            }
        }, _tempRoot);

        Assert.True(adapter.Capabilities.SupportsDynamicModelSync);
        IReadOnlyList<AdapterModelOption> models = await adapter.RefreshModelsAsync(CancellationToken.None);
        Assert.Equal(1, refreshCalls);
        Assert.Equal("deepseek-flash", models[0].ModelId);
        Assert.Contains(models, m => m.ModelId == "opus");

        AdapterLaunchResult launched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 12, Title = "CLI 模型传递", Model = "pro" },
            SessionTitle = "[#12] CLI 模型传递",
            Prompt = "hello-cli",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        for (int i = 0; i < 300; i++)
        {
            AdapterSessionStatus status = await adapter.GetSessionStatusAsync(launched.SessionId, CancellationToken.None);
            if (status.RunState == Enum_SessionRunState.Exited && File.Exists(outFile))
            {
                break;
            }
            await Task.Delay(50);
        }

        Assert.True(File.Exists(outFile), "CLI 模拟脚本未生成输出文件");
        string content = (await File.ReadAllTextAsync(outFile, Encoding.UTF8)).Trim();
        Assert.Equal("--model|opus|hello-cli", content);
        _ = launched;
    }

    // 行为: AgentBoard/PaseoModelResolver跳过status为unavailable或enabled为Disabled的Provider并兼容lite别名
    [Fact]
    public async Task PaseoModelResolver_FiltersUnavailableProvidersAndMapsLiteAlias()
    {
        List<string> calledProviders = [];
        FakePaseoCliRunner runner = new((args, _) =>
        {
            if (args.SequenceEqual(["provider", "ls", "--json"]))
            {
                return Task.FromResult(new PaseoCliResult(
                    0,
                    """
                        [
                          { "provider": "claude", "status": "unavailable", "enabled": "Disabled" },
                          { "provider": "antigravity", "status": "available", "enabled": "Enabled" }
                        ]
                        """,
                    string.Empty));
            }

            if (args.Count >= 4 && args[0] == "provider" && args[1] == "models")
            {
                calledProviders.Add(args[2]);
                return Task.FromResult(new PaseoCliResult(
                    0,
                    """
                        [
                          { "id": "gemini-4-neon", "model": "Gemini 4 Neon", "description": "", "thinkingOptions": "low, medium, high" }
                        ]
                        """,
                    string.Empty));
            }

            return Task.FromResult(new PaseoCliResult(1, string.Empty, "unexpected"));
        });

        PaseoModelResolver resolver = new(runner);
        IReadOnlyList<AdapterModelOption> models = await resolver.ForceRefreshModelsAsync(CancellationToken.None);

        Assert.Single(calledProviders);
        Assert.Equal("antigravity", calledProviders[0]);
        AdapterModelOption neon = Assert.Single(models, m => m.ModelId == "gemini-4-neon");
        Assert.Contains("low, medium, high", neon.Description);

        (string provider, string liteModel) = PaseoModelResolver.ResolveProviderAndModel("lite");
        Assert.Equal(AdapterConsts.PASEO_DEFAULT_PROVIDER, provider);
        Assert.Equal(AdapterConsts.PASEO_DEFAULT_MODEL_FLASH_LITE, liteModel);
    }

    // 行为: AgentBoard/BoardRepositoryManager在用户配置载荷中返回effectiveModelTiers并支持档位驱动默认解析
    [Fact]
    public void BoardRepositoryManager_ExposesEffectiveModelTiersInUserConfigPayload()
    {
        UserBoardConfigStore userStore = new(Path.Combine(_tempRoot, "mgr-home"));
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new(
        [
            new StubAdapter(AdapterConsts.ADAPTER_PASEO, "Paseo", true, [new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_PASEO, ModelId = "gemini-4-neon", DisplayName = "Gemini 4 Neon" }]),
            new StubAdapter(AdapterConsts.ADAPTER_CLAUDE_CODE, "Claude Code", true, [new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE, ModelId = "opus", DisplayName = "Claude Opus" }])
        ]);
        BoardLogStore logStore = new(Path.Combine(_tempRoot, "logs"), Path.Combine(_tempRoot, "test-logs"));
        BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            logStore,
            NullLoggerFactory.Instance);

        manager.UpdateUserPreferences(
            defaultAdapter: "auto",
            defaultModel: "pro",
            modelTiers: new UserModelTiersPatch
            {
                Pro = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE, Model = "opus" },
                Flash = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_PASEO, Model = "gemini-4-neon" }
            });

        string json = JsonSerializer.Serialize(manager.BuildUserConfigPayload());
        using JsonDocument doc = JsonDocument.Parse(json);
        JsonElement root = doc.RootElement;

        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, root.GetProperty("effectiveDefaultAdapter").GetString());
        Assert.Equal("opus", root.GetProperty("effectiveDefaultModel").GetString());

        JsonElement effectivePro = root.GetProperty("effectiveModelTiers").GetProperty("pro");
        Assert.True(effectivePro.GetProperty("isConfigured").GetBoolean());
        Assert.Equal("claude-code", effectivePro.GetProperty("adapterName").GetString());
        Assert.Equal("Claude Code", effectivePro.GetProperty("adapterDisplayName").GetString());
        Assert.Equal("opus", effectivePro.GetProperty("model").GetString());
        Assert.Equal("Claude Opus", effectivePro.GetProperty("modelDisplayName").GetString());

        JsonElement effectiveLite = root.GetProperty("effectiveModelTiers").GetProperty("lite");
        Assert.False(effectiveLite.GetProperty("isConfigured").GetBoolean());
    }

    private sealed class StubHttpHandler(Func<HttpRequestMessage, Task<HttpResponseMessage>> handler) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            handler(request);
    }

    private sealed class FakePaseoCliRunner(Func<IReadOnlyList<string>, string?, Task<PaseoCliResult>> onRun) : IPaseoCliRunner
    {
        public bool IsCliInstalled => true;
        public string? ResolvedCliPath => "paseo";
        public bool SupportsDirectMultiLineArgs => true;
        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken) =>
            onRun(arguments, workingDirectory);
    }

    private sealed class StubAdapter(
        string name,
        string displayName,
        bool isAvailable,
        IReadOnlyList<AdapterModelOption> models) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => isAvailable;
        public string StatusSummary => isAvailable ? "就绪" : "未连";
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = displayName,
            TransportKind = Enum_HarnessTransportKind.LocalCli
        };
        public IReadOnlyList<AdapterModelOption> GetBuiltInModels() => models;
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "s1", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
