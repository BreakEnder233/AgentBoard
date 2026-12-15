using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class SmartTestAutoPresetGraphTests : IDisposable
{
    private readonly string _tempDir;

    public SmartTestAutoPresetGraphTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-autopreset-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理延迟。
        }
    }

    [Fact]
    public void DotnetMultiProjectGraph_ResolvesTransitiveImpactWithoutHandwrittenPathRules()
    {
        string repo = Path.Combine(_tempDir, "dotnet-multi");
        CreateFile(repo, "MySolution.sln", "");
        CreateFile(repo, "src/Core/Core.csproj", """<Project Sdk="Microsoft.NET.Sdk"></Project>""");
        CreateFile(repo, "src/Domain/Domain.csproj", """
        <Project Sdk="Microsoft.NET.Sdk">
          <ItemGroup><ProjectReference Include="..\Core\Core.csproj" /></ItemGroup>
        </Project>
        """);
        CreateFile(repo, "src/App/App.csproj", """
        <Project Sdk="Microsoft.NET.Sdk">
          <ItemGroup><ProjectReference Include="..\Domain\Domain.csproj" /></ItemGroup>
        </Project>
        """);
        CreateFile(repo, "tests/Domain.Tests/Domain.Tests.csproj", """
        <Project Sdk="Microsoft.NET.Sdk">
          <ItemGroup>
            <PackageReference Include="xunit" Version="2.9.3" />
            <ProjectReference Include="..\..\src\Domain\Domain.csproj" />
          </ItemGroup>
        </Project>
        """);
        CreateFile(repo, "tests/App.Tests/App.Tests.csproj", """
        <Project Sdk="Microsoft.NET.Sdk">
          <ItemGroup>
            <PackageReference Include="xunit" Version="2.9.3" />
            <ProjectReference Include="..\..\src\App\App.csproj" />
          </ItemGroup>
        </Project>
        """);

        SmartTestConfig smart = new() { Preset = "auto" };
        var (resolved, usedPreset, presetId) = SmartTestPresetResolver.ResolveEffectiveSmartTest(repo, smart);
        Assert.True(usedPreset);
        Assert.Equal("dotnet-auto", presetId);

        // 修改 Core -> 传递影响 Domain.Tests 和 App.Tests（两者并行分组）。
        List<ExpandedVerifyStep> coreChanged = SmartTestStepExpander.ExpandFromChangedPaths(
            ["@smart-test"],
            ["src/Core/Entity.cs"],
            resolved,
            [],
            TestAffinityConfig.Empty,
            repo,
            effectiveCpuCores: 8,
            totalLogicalProcessors: 16);
        Assert.Equal(2, coreChanged.Count);
        Assert.NotNull(coreChanged[0].ParallelBatchId);
        Assert.Equal(coreChanged[0].ParallelBatchId, coreChanged[1].ParallelBatchId);

        // 仅修改 App -> 仅影响 App.Tests（不跑 Domain.Tests）。
        List<ExpandedVerifyStep> appChanged = SmartTestStepExpander.ExpandFromChangedPaths(
            ["@smart-test"],
            ["src/App/Controller.cs"],
            resolved,
            [],
            TestAffinityConfig.Empty,
            repo,
            effectiveCpuCores: 8,
            totalLogicalProcessors: 16);
        Assert.Single(appChanged);
        Assert.Contains("App.Tests.csproj", appChanged[0].DisplayCommand);
    }

    [Fact]
    public void NodeRustGoPythonAutoPresets_DetectAndGenerateValidParallelShards()
    {
        // Node Workspaces
        string nodeRepo = Path.Combine(_tempDir, "node-ws");
        CreateFile(nodeRepo, "package.json", """{"name":"root","workspaces":["packages/*"]}""");
        CreateFile(nodeRepo, "packages/shared/package.json", """{"name":"@ws/shared"}""");
        CreateFile(nodeRepo, "packages/web/package.json", """{"name":"@ws/web","dependencies":{"@ws/shared":"*"},"scripts":{"test":"vitest"}}""");
        SmartTestAutoDraftResult nodeDraft = SmartTestPresetResolver.GenerateRecommendedDraft(nodeRepo);
        Assert.Equal("node-auto", nodeDraft.DetectedPreset);
        Assert.Single(nodeDraft.RecommendedSmartTest.Shards);
        Assert.Contains("packages/shared/**", nodeDraft.RecommendedSmartTest.Shards[0].MatchPatterns);

        // Rust Cargo Workspace
        string rustRepo = Path.Combine(_tempDir, "rust-ws");
        CreateFile(rustRepo, "Cargo.toml", "[workspace]\nmembers = [\"crates/core\", \"crates/cli\"]");
        CreateFile(rustRepo, "crates/core/Cargo.toml", "[package]\nname = \"my-core\"\nversion = \"0.1.0\"");
        CreateFile(rustRepo, "crates/cli/Cargo.toml", "[package]\nname = \"my-cli\"\n[dependencies]\nmy-core = { path = \"../core\" }");
        SmartTestAutoDraftResult rustDraft = SmartTestPresetResolver.GenerateRecommendedDraft(rustRepo);
        Assert.Equal("rust-auto", rustDraft.DetectedPreset);
        Assert.Equal(2, rustDraft.RecommendedSmartTest.Shards.Count);

        // Go Modules
        string goRepo = Path.Combine(_tempDir, "go-repo");
        CreateFile(goRepo, "go.mod", "module example.com/demo\ngo 1.23");
        CreateFile(goRepo, "pkg/auth/auth_test.go", "package auth");
        SmartTestAutoDraftResult goDraft = SmartTestPresetResolver.GenerateRecommendedDraft(goRepo);
        Assert.Equal("go-auto", goDraft.DetectedPreset);
        Assert.Single(goDraft.RecommendedSmartTest.Shards);
        Assert.Contains("go test -json", goDraft.RecommendedSmartTest.Shards[0].ShellCommand);

        // Python PyTest
        string pyRepo = Path.Combine(_tempDir, "py-repo");
        CreateFile(pyRepo, "pyproject.toml", "[project]\nname = \"demo\"");
        CreateFile(pyRepo, "src/billing/invoice.py", "");
        CreateFile(pyRepo, "tests/billing/test_invoice.py", "");
        SmartTestAutoDraftResult pyDraft = SmartTestPresetResolver.GenerateRecommendedDraft(pyRepo);
        Assert.Equal("python-auto", pyDraft.DetectedPreset);
        Assert.Single(pyDraft.RecommendedSmartTest.Shards);
        Assert.Contains("src/billing/**", pyDraft.RecommendedSmartTest.Shards[0].MatchPatterns);
    }

    [Fact]
    public async Task McpBoardGetTestQueue_SupportsProfilerPreviewAndGenerateSmartTestActions()
    {
        string repoDir = Path.Combine(_tempDir, "mcp-repo");
        CreateFile(repoDir, "App.sln", "");
        CreateFile(repoDir, "Src/Core/Core.csproj", """<Project Sdk="Microsoft.NET.Sdk"></Project>""");
        CreateFile(repoDir, "Tests/Core.Tests/Core.Tests.csproj", """
        <Project Sdk="Microsoft.NET.Sdk">
          <ItemGroup>
            <PackageReference Include="xunit" Version="2.9.3" />
            <ProjectReference Include="..\..\Src\Core\Core.csproj" />
          </ItemGroup>
        </Project>
        """);

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "McpAutoRepo",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(repoDir, "local", "ab"),
            VerifyCommands = ["@smart-test"]
        };

        SqliteTaskRepository taskRepo = new(cfg.ResolveDatabasePath());
        taskRepo.Initialize();
        SqliteTestQueueStateRepository stateRepo = new(cfg.ResolveDatabasePath());
        stateRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, cfg, notifier);
        TestProfilerService profiler = new(stateRepo);
        StubProcessRunner runner = new();
        TestExecutionQueueService queue = new(board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance, stateRepository: stateRepo, testProfiler: profiler);
        GitWorkspaceManager git = new(cfg, runner, queue, testProfiler: profiler);
        HarnessAdapterRegistry registry = new([]);
        SessionWakeHub wakeHub = new(notifier);
        TaskExecutionCoordinator coord = new(board, git, registry, wakeHub, NullLogger<TaskExecutionCoordinator>.Instance);
        BoardMcpToolDispatcher mcp = new(board, coord, registry, wakeHub, testQueueService: queue);

        // 1. action=profiler
        JsonElement profilerPayload = await CallMcpToolAsync(mcp, "board_get_test_queue", new { action = "profiler" });
        Assert.True(profilerPayload.TryGetProperty("configHealth", out _));
        Assert.True(profilerPayload.TryGetProperty("activeDiagnostics", out _));

        // 2. action=preview_smart_test
        JsonElement previewPayload = await CallMcpToolAsync(mcp, "board_get_test_queue", new
        {
            action = "preview_smart_test",
            preset = "auto",
            changedPaths = new[] { "Src/Core/Foo.cs" }
        });
        Assert.Equal("dotnet-auto", previewPayload.GetProperty("detectedPreset").GetString());
        Assert.True(previewPayload.GetProperty("previewSteps").GetArrayLength() >= 1);

        // 3. action=generate_smart_test (writeFile=true)
        JsonElement generatePayload = await CallMcpToolAsync(mcp, "board_get_test_queue", new
        {
            action = "generate_smart_test",
            writeFile = true,
            outputPath = "Tools/Testing/SmartTest.json"
        });
        Assert.Equal("Tools/Testing/SmartTest.json", generatePayload.GetProperty("writtenFilePath").GetString());
        Assert.True(File.Exists(Path.Combine(repoDir, "Tools", "Testing", "SmartTest.json")));
    }

    [Fact]
    public void DetectProvider_SkipsIgnoredBuildDirsAndCachesResultUntilCleared()
    {
        string repoDir = Path.Combine(_tempDir, "cached-non-dotnet");
        Directory.CreateDirectory(repoDir);
        // 仅在忽略目录（如 Unreal Intermediate）下放置 .csproj，不应被误判为 .NET 仓库。
        CreateFile(repoDir, "Intermediate/ProjectFiles/Game.csproj", "<Project />");

        SmartTestPresetResolver.ClearDetectionCache();
        Assert.Null(SmartTestPresetResolver.DetectProvider(repoDir));

        // 在 TTL 缓存有效期内新增 .sln，命中缓存仍返回 null（避免高频状态查询反复扫盘）。
        CreateFile(repoDir, "App.sln", "");
        Assert.Null(SmartTestPresetResolver.DetectProvider(repoDir));

        // 清除缓存后重新探测，应立刻识别为 dotnet-auto。
        SmartTestPresetResolver.ClearDetectionCache();
        ISmartTestPresetProvider? detected = SmartTestPresetResolver.DetectProvider(repoDir);
        Assert.NotNull(detected);
        Assert.Equal("dotnet-auto", detected!.PresetId);
    }

    [Fact]
    public void TestExecutionQueueService_ActiveCountIsZeroAndSnapshotShortCircuitsWhenSmartTokenUnused()
    {
        string repoDir = Path.Combine(_tempDir, "non-smart-repo");
        Directory.CreateDirectory(repoDir);
        CreateFile(repoDir, "README.md", "# plain repo");

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "PlainRepo",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(repoDir, "local", "ab"),
            VerifyCommands = ["echo ok"],
            AutoDetectSmartTestWhenUnconfigured = true
        };

        SqliteTaskRepository taskRepo = new(cfg.ResolveDatabasePath());
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, cfg, notifier);
        TestExecutionQueueService queue = new(board, new StubProcessRunner(), notifier, NullLogger<TestExecutionQueueService>.Instance);

        Assert.Equal(0, queue.ActiveCount);
        TestQueueSnapshot snapshot = queue.GetSnapshot();
        Assert.Equal(0, snapshot.ActiveCount);
        Assert.DoesNotContain(snapshot.Diagnostics, d => string.Equals(d.Code, "SMART_TEST_UNCONFIGURED_FALLBACK", StringComparison.OrdinalIgnoreCase));
    }

    private static void CreateFile(string root, string relPath, string content)
    {
        string full = Path.Combine(root, relPath.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(full)!);
        File.WriteAllText(full, content);
    }

    private static async Task<JsonElement> CallMcpToolAsync(BoardMcpToolDispatcher mcp, string name, object args)
    {
        string rpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name, arguments = args }
        });
        string? raw = await mcp.HandleJsonRpcAsync(rpc, CancellationToken.None);
        Assert.NotNull(raw);
        using JsonDocument doc = JsonDocument.Parse(raw!);
        string text = doc.RootElement.GetProperty("result").GetProperty("content")[0].GetProperty("text").GetString()!;
        using JsonDocument parsed = JsonDocument.Parse(text);
        return parsed.RootElement.Clone();
    }

    private sealed class StubProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
    }
}
