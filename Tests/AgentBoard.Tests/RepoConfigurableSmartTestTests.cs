using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class RepoConfigurableSmartTestTests : IDisposable
{
    private readonly string _tempDir;

    public RepoConfigurableSmartTestTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-polyglot-{Guid.NewGuid():N}");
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
            // 忽略临时目录释放延迟。
        }
    }

    [Fact]
    public async Task DeclarativeSmartTest_PythonPytestAndFilterTemplate_SelectsShardsAndRendersFilter()
    {
        BoardProjectConfig pyConfig = new()
        {
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            VerifyPresets = new(StringComparer.OrdinalIgnoreCase)
            {
                ["affected"] = ["@smart-test"],
                ["full"] = ["@smart-test:full"]
            },
            NonCodeDocPatterns = ["changelog/**"],
            StepLabelRules =
            [
                new StepLabelRule { Contains = "pytest -q tests/auth", Label = "PyTest Auth" },
                new StepLabelRule { Contains = "pytest -q tests/billing", Label = "PyTest Billing" }
            ],
            SmartTest = new SmartTestConfig
            {
                ZeroImpactPatterns = ["README.md", "docs/**", "changelog/**"],
                FallbackFullPatterns = ["pyproject.toml"],
                FilterCommandTemplate = "pytest -k \"{filter}\" {target}",
                FallbackCommand = "pytest -q",
                Shards =
                [
                    new DeclarativeTestShardConfig
                    {
                        Label = "Auth",
                        ShellCommand = "pytest -q tests/auth",
                        MatchPatterns = ["app/auth/**", "tests/auth/**"]
                    },
                    new DeclarativeTestShardConfig
                    {
                        Label = "Billing",
                        ShellCommand = "pytest -q tests/billing",
                        MatchPatterns = ["app/billing/**", "tests/billing/**"]
                    }
                ]
            }
        };

        // 1. 仅变更自定义非代码文档目录 -> 跳过全部测试
        List<ExpandedVerifyStep> docsSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["changelog/2026-12.md"],
            pyConfig.SmartTest,
            [],
            TestAffinityConfig.Empty,
            _tempDir,
            forceFullSharded: false,
            customNonCodeDocPatterns: pyConfig.NonCodeDocPatterns);
        Assert.Empty(docsSteps);

        // 2. 仅修改 app/auth/login.py -> 只命中 Auth pytest 分片
        List<ExpandedVerifyStep> authSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["app/auth/login.py"],
            pyConfig.SmartTest,
            [],
            TestAffinityConfig.Empty,
            _tempDir,
            forceFullSharded: false,
            customNonCodeDocPatterns: pyConfig.NonCodeDocPatterns);
        Assert.Single(authSteps);
        Assert.Equal("pytest -q tests/auth", authSteps[0].ShellCommand);
        Assert.Equal("PyTest Auth", TestStepLabelHelper.BuildShortLabel(authSteps[0].ShellCommand!, pyConfig.StepLabelRules));

        // 3. 修改 pyproject.toml 触发全量分片回退
        List<ExpandedVerifyStep> fullSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["pyproject.toml"],
            pyConfig.SmartTest,
            [],
            TestAffinityConfig.Empty,
            _tempDir,
            forceFullSharded: false,
            customNonCodeDocPatterns: pyConfig.NonCodeDocPatterns);
        Assert.Equal(2, fullSteps.Count);

        // 4. FilterCommandTemplate 生效渲染 pytest -k
        string dbPath = Path.Combine(_tempDir, "py.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, pyConfig, notifier);
        TaskItem task = board.CreateTask(new CreateTaskRequest { Title = "Py filter test", PublishImmediately = true });
        board.BindWorktreeLocation(task.Id, null, _tempDir);
        TestExecutionQueueService queue = new(board, new StubRunner(), notifier, NullLogger<TestExecutionQueueService>.Instance);

        TestRunRecord filteredRun = queue.EnqueueTaskTestRun(task.Id, filter: "test_token", testTarget: "tests/auth");
        Assert.Single(filteredRun.PlannedSteps);
        Assert.Equal("pytest -k \"test_token\" tests/auth", filteredRun.PlannedSteps[0].Command);
    }

    [Fact]
    public void DeclarativeSmartTest_NodeVitest_HandlesModuleShardsAndFallback()
    {
        SmartTestConfig nodeSmartTest = new()
        {
            FallbackFullPatterns = ["package.json", "tsconfig.json"],
            Shards =
            [
                new DeclarativeTestShardConfig
                {
                    Label = "UI",
                    ShellCommand = "npx vitest run src/components",
                    MatchPatterns = ["src/components/**"]
                },
                new DeclarativeTestShardConfig
                {
                    Label = "API",
                    ShellCommand = "npx vitest run src/api",
                    MatchPatterns = ["src/api/**"]
                }
            ]
        };

        List<ExpandedVerifyStep> uiOnly = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["src/components/Button.tsx"],
            nodeSmartTest,
            [],
            TestAffinityConfig.Empty,
            null,
            forceFullSharded: false);
        Assert.Single(uiOnly);
        Assert.Equal("npx vitest run src/components", uiOnly[0].ShellCommand);

        List<ExpandedVerifyStep> pkgChanged = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["package.json"],
            nodeSmartTest,
            [],
            TestAffinityConfig.Empty,
            null,
            forceFullSharded: false);
        Assert.Equal(2, pkgChanged.Count);
    }

    [Fact]
    public async Task UnconfiguredSmartTest_WithoutDotnetTarget_ThrowsActionableConfigError()
    {
        BoardProjectConfig bareCfg = new()
        {
            RepositoryRoot = _tempDir,
            SmartTest = null,
            DefaultTestTarget = string.Empty
        };

        InvalidOperationException ex = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            SmartTestStepExpander.ExpandAsync(
                ["@smart-test"],
                _tempDir,
                bareCfg,
                new StubRunner(),
                CancellationToken.None));
        Assert.Contains("smartTest", ex.Message);
    }

    [Fact]
    public void ProductionSourceTree_ContainsZeroHardcodedGalaxyBoxOrTestGuardReferences()
    {
        string repoRoot = ResolveRepoRoot();
        string srcDir = Path.Combine(repoRoot, "Src");
        Assert.True(Directory.Exists(srcDir));

        string[] prohibitedTerms = ["GalaxyBox", "TestGuard"];
        List<string> violations = [];

        foreach (string file in Directory.EnumerateFiles(srcDir, "*.cs", SearchOption.AllDirectories))
        {
            string rel = Path.GetRelativePath(repoRoot, file).Replace('\\', '/');
            if (rel.Contains("/obj/", StringComparison.OrdinalIgnoreCase) || rel.Contains("/bin/", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string text = File.ReadAllText(file, Encoding.UTF8);
            foreach (string term in prohibitedTerms)
            {
                if (text.Contains(term, StringComparison.OrdinalIgnoreCase))
                {
                    violations.Add($"{rel} 包含硬编码词 '{term}'");
                }
            }
        }

        Assert.True(violations.Count == 0, "Src/ 生产代码中禁止存在特定仓库硬编码：" + Environment.NewLine + string.Join(Environment.NewLine, violations));
    }

    private static string ResolveRepoRoot()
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
        throw new DirectoryNotFoundException("找不到 AgentBoard.sln。");
    }

    private sealed class StubRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }
}
