using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Tests;

public sealed class ConfigHotReloadAndDiagnosticsTests : IDisposable
{
    private readonly string _tempDir;

    public ConfigHotReloadAndDiagnosticsTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-hotreload-{Guid.NewGuid():N}");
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
            // 忽略临时文件释放延迟。
        }
    }

    [Fact]
    public async Task HotReloader_DetectsDiskChangesInAgentboardAndExternalSmartTestWithoutRestart()
    {
        string repoRoot = Path.Combine(_tempDir, "main-repo");
        string worktreeRoot = Path.Combine(_tempDir, "wt-1");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(Path.Combine(repoRoot, "Tools", "Testing"));
        Directory.CreateDirectory(worktreeRoot);

        string mainCfgPath = Path.Combine(repoRoot, ".agentboard.json");
        string mainSmartPath = Path.Combine(repoRoot, "Tools", "Testing", "SmartTest.json");

        File.WriteAllText(mainSmartPath, """
        {
          "shards": [
            { "label": "Alpha", "shellCommand": "echo alpha-v1", "matchPatterns": ["src/alpha/**"] }
          ],
          "fallbackCommand": "echo full-v1"
        }
        """, Encoding.UTF8);

        File.WriteAllText(mainCfgPath, """
        {
          "repositoryName": "HotRepo",
          "smartTestConfigPath": "Tools/Testing/SmartTest.json",
          "verifyPresets": {
            "affected": ["@smart-test"]
          }
        }
        """, Encoding.UTF8);

        BoardProjectConfig initialConfig = BoardConfigLoader.Load(repoRoot);
        Assert.NotNull(initialConfig.SmartTest);
        Assert.Equal("echo full-v1", initialConfig.SmartTest!.FallbackCommand);

        // 1. 直接修改主仓外置 SmartTest.json（不重启，通过热重载立即读取到 v2）。
        File.WriteAllText(mainSmartPath, """
        {
          "shards": [
            { "label": "Alpha", "shellCommand": "echo alpha-v2", "matchPatterns": ["src/alpha/**"] }
          ],
          "fallbackCommand": "echo full-v2"
        }
        """, Encoding.UTF8);
        File.SetLastWriteTimeUtc(mainSmartPath, DateTime.UtcNow.AddSeconds(2));

        HotReloadedVerifyConfigResult reloaded = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(initialConfig, repoRoot);
        Assert.True(reloaded.HotReloaded);
        Assert.Equal("echo full-v2", reloaded.EffectiveConfig.SmartTest?.FallbackCommand);
        Assert.Contains(reloaded.Diagnostics, d => d.Code == "CONFIG_HOT_RELOADED");

        // 2. Worktree 分支独立覆盖 SmartTest.json 与 .agentboard.json 时，优先使用 Worktree 内配置。
        Directory.CreateDirectory(Path.Combine(worktreeRoot, "Tools", "Testing"));
        File.WriteAllText(Path.Combine(worktreeRoot, "Tools", "Testing", "SmartTest.json"), """
        {
          "shards": [
            { "label": "Alpha", "shellCommand": "echo alpha-wt", "matchPatterns": ["src/alpha/**"] }
          ],
          "fallbackCommand": "echo full-wt"
        }
        """, Encoding.UTF8);
        File.WriteAllText(Path.Combine(worktreeRoot, ".agentboard.json"), """
        {
          "repositoryName": "HotRepo",
          "smartTestConfigPath": "Tools/Testing/SmartTest.json",
          "verifyCommands": ["@smart-test"]
        }
        """, Encoding.UTF8);

        SmartTestExpansionResult expanded = await SmartTestStepExpander.ExpandDetailedAsync(
            ["@smart-test"],
            worktreeRoot,
            initialConfig,
            new GitDiffStubRunner(["src/alpha/service.py"]),
            CancellationToken.None);

        Assert.Single(expanded.Steps);
        Assert.Equal("echo alpha-wt", expanded.Steps[0].ShellCommand);

        // 3. 原地刷新主仓内存配置。
        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(initialConfig);
        Assert.True(refreshed);
        Assert.Equal("echo full-v2", initialConfig.SmartTest?.FallbackCommand);
    }

    [Fact]
    public void HotReloader_InMemoryConfigWithoutDiskFiles_PreservesInMemoryFields()
    {
        BoardProjectConfig memOnly = new()
        {
            RepositoryRoot = Path.Combine(_tempDir, "no-disk-repo"),
            VerifyCommands = ["echo custom-in-mem"],
            SmartTest = new SmartTestConfig { FallbackCommand = "echo mem-fallback" }
        };

        HotReloadedVerifyConfigResult res = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(memOnly, memOnly.RepositoryRoot);
        Assert.Same(memOnly, res.EffectiveConfig);
        Assert.False(res.HotReloaded);
        Assert.Empty(res.Diagnostics);
    }

    [Fact]
    public async Task ExpandDetailed_MissingOrInvalidExternalConfig_EmitsActionableDiagnostic()
    {
        string repoDir = Path.Combine(_tempDir, "broken-ext");
        Directory.CreateDirectory(repoDir);
        File.WriteAllText(Path.Combine(repoDir, ".agentboard.json"), """
        {
          "repositoryName": "BrokenExt",
          "smartTestConfigPath": "Tools/MissingSmartTest.json",
          "defaultTestTarget": "App.sln",
          "verifyCommands": ["@smart-test"]
        }
        """, Encoding.UTF8);

        BoardProjectConfig loaded = BoardConfigLoader.Load(repoDir);
        Assert.Null(loaded.SmartTest);

        SmartTestExpansionResult res = await SmartTestStepExpander.ExpandDetailedAsync(
            ["@smart-test"],
            repoDir,
            loaded,
            new GitDiffStubRunner([]),
            CancellationToken.None);

        Assert.True(res.UsedUnconfiguredFallback);
        Assert.Contains(res.Diagnostics, d => d.Code == "SMART_TEST_EXTERNAL_CONFIG_ERROR" && d.Severity == "Warning");
        Assert.Contains(res.Diagnostics, d => d.Code == "SMART_TEST_UNCONFIGURED_FALLBACK" && d.Severity == "Warning");
        Assert.Single(res.Steps);
        Assert.Equal("dotnet test App.sln --no-build", res.Steps[0].DisplayCommand);
    }

    [Fact]
    public async Task ExpandDetailed_UnconfiguredDotnetRepo_AutoDetectsPresetByDefault_AndRespectsOptOut()
    {
        string repoDir = Path.Combine(_tempDir, "dotnet-zero-cfg");
        Directory.CreateDirectory(Path.Combine(repoDir, "src", "Core"));
        Directory.CreateDirectory(Path.Combine(repoDir, "tests", "Core.Tests"));
        Directory.CreateDirectory(Path.Combine(repoDir, "tests", "Api.Tests"));

        File.WriteAllText(Path.Combine(repoDir, "MySolution.sln"), string.Empty, Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "src", "Core", "Core.csproj"),
            """<Project Sdk="Microsoft.NET.Sdk"></Project>""", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "src", "Core", "Entity.cs"),
            "namespace Core; public class Entity {}", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "tests", "Core.Tests", "Core.Tests.csproj"),
            """
            <Project Sdk="Microsoft.NET.Sdk">
              <ItemGroup>
                <PackageReference Include="xunit" Version="2.9.3" />
                <ProjectReference Include="..\..\src\Core\Core.csproj" />
              </ItemGroup>
            </Project>
            """, Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "tests", "Api.Tests", "Api.Tests.csproj"),
            """
            <Project Sdk="Microsoft.NET.Sdk">
              <ItemGroup>
                <PackageReference Include="xunit" Version="2.9.3" />
              </ItemGroup>
            </Project>
            """, Encoding.UTF8);

        BoardProjectConfig autoCfg = new()
        {
            RepositoryRoot = repoDir,
            DefaultTestTarget = "MySolution.sln",
            VerifyCommands = ["@smart-test"]
        };

        SmartTestExpansionResult autoRes = await SmartTestStepExpander.ExpandDetailedAsync(
            ["@smart-test"],
            repoDir,
            autoCfg,
            new GitDiffStubRunner(["src/Core/Entity.cs"]),
            CancellationToken.None);

        Assert.False(autoRes.UsedUnconfiguredFallback);
        Assert.Contains(autoRes.Diagnostics, d => d.Code == "SMART_TEST_AUTO_DETECTED" && d.Severity == "Info");
        Assert.DoesNotContain(autoRes.Diagnostics, d => d.Code == "SMART_TEST_UNCONFIGURED_FALLBACK");
        Assert.Single(autoRes.Steps);
        Assert.Contains("Core.Tests.csproj", autoRes.Steps[0].DisplayCommand);

        BoardProjectConfig optOutCfg = new()
        {
            RepositoryRoot = repoDir,
            DefaultTestTarget = "MySolution.sln",
            VerifyCommands = ["@smart-test"],
            AutoDetectSmartTestWhenUnconfigured = false
        };

        SmartTestExpansionResult fallbackRes = await SmartTestStepExpander.ExpandDetailedAsync(
            ["@smart-test"],
            repoDir,
            optOutCfg,
            new GitDiffStubRunner(["src/Core/Entity.cs"]),
            CancellationToken.None);

        Assert.True(fallbackRes.UsedUnconfiguredFallback);
        Assert.Contains(fallbackRes.Diagnostics, d => d.Code == "SMART_TEST_UNCONFIGURED_FALLBACK" && d.Severity == "Warning");
        Assert.DoesNotContain(fallbackRes.Diagnostics, d => d.Code == "SMART_TEST_AUTO_DETECTED");
        Assert.Single(fallbackRes.Steps);
        Assert.Equal("dotnet test MySolution.sln --no-build", fallbackRes.Steps[0].DisplayCommand);
    }

    private sealed class GitDiffStubRunner(IReadOnlyList<string> changedFiles) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (arguments.Count > 0 && arguments.Contains("diff"))
            {
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 0,
                    StandardOutput = string.Join(Environment.NewLine, changedFiles)
                });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
    }
}
