using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class OldTestLocatorAndSubmitGateTests : IDisposable
{
    private readonly string _tempDir;
    private readonly SqliteTaskRepository _repo;
    private readonly BoardChangeNotifier _notifier = new();

    public OldTestLocatorAndSubmitGateTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardSubmitGateTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _repo = new SqliteTaskRepository(Path.Combine(_tempDir, "board.db"));
        _repo.Initialize();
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
            // 清理临时目录失败不影响测试结果。
        }
    }

    [Fact]
    public void BuildMergeRetryPrompt_ExtractsFailedTestNames_ExceptPushRejected()
    {
        TaskItem task = new()
        {
            Id = 42,
            Title = "调整背包堆叠上限",
            WorktreePath = _tempDir,
            BranchName = "task/42"
        };

        string log = """
            已失败! - 失败: 2，通过: 100
              失败 GalaxyBox.Core.Tests.Inventory.StackRuleTests.MergeStacks_WhenFull [12 ms]
              Failed GalaxyBox.Core.Tests.Inventory.LegacySlotTests.DefaultCap_MatchesOldRule [8 ms]
              失败 GalaxyBox.Core.Tests.Inventory.StackRuleTests.MergeStacks_WhenFull [12 ms]
            """;

        string verifyFailPrompt = TaskPromptBuilder.BuildMergeRetryPrompt(
            task,
            "验证测试失败",
            log,
            Enum_MergeFailureKind.VerifyFailed);

        Assert.Contains("## 失败测试用例速览", verifyFailPrompt);
        Assert.Contains("`GalaxyBox.Core.Tests.Inventory.StackRuleTests.MergeStacks_WhenFull`", verifyFailPrompt);
        Assert.Contains("`GalaxyBox.Core.Tests.Inventory.LegacySlotTests.DefaultCap_MatchesOldRule`", verifyFailPrompt);
        Assert.Contains("旧测试预期过时", verifyFailPrompt);

        string pushRejectedPrompt = TaskPromptBuilder.BuildMergeRetryPrompt(
            task,
            "远端推进导致推送被拒",
            log,
            Enum_MergeFailureKind.PushRejected);

        Assert.DoesNotContain("## 失败测试用例速览", pushRejectedPrompt);
    }

    [Fact]
    public void BuildInitialPrompt_IncludesOldTestGuidance_InPlanAndAutoImplementModes()
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "GalaxyBox",
            RepositoryRoot = _tempDir,
            BaseBranch = "main"
        };

        TaskItem planTask = new()
        {
            Id = 10,
            Title = "重构导管网络",
            ExecutionMode = Enum_ExecutionMode.PlanOnly
        };
        string planPrompt = TaskPromptBuilder.BuildInitialPrompt(
            new TaskDetailSnapshot
            {
                Task = planTask,
                Prerequisites = [],
                Dependents = [],
                Events = []
            },
            config,
            null,
            null);

        Assert.Contains("受本次修改影响的既有测试范围", planPrompt);

        TaskItem devTask = new()
        {
            Id = 11,
            Title = "修改物理碰撞规则",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = false
        };
        config.VerifyPresets["affected"] = ["dotnet test --filter Affected"];
        string devPrompt = TaskPromptBuilder.BuildInitialPrompt(
            new TaskDetailSnapshot
            {
                Task = devTask,
                Prerequisites = [],
                Dependents = [],
                Events = []
            },
            config,
            _tempDir,
            "task/11");

        Assert.Contains("同步定位并更新受影响的旧测试", devPrompt);
        Assert.Contains("affected", devPrompt);
        Assert.Contains("agentboard test run", devPrompt);
        Assert.Contains("agentboard submit", devPrompt);
        Assert.DoesNotContain("board_", devPrompt);
    }

    [Theory]
    [InlineData("Engine/src/GalaxyBox.Core/Items/ItemRule.cs", false, false)]
    [InlineData("Docs/DESIGN.md", false, true)]
    public async Task CheckTaskVerifiedForSubmitAsync_BlocksCodeWithoutTest_AllowsDocsOnly(
        string changedFile,
        bool registerVerifiedTree,
        bool expectedAllowed)
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "GalaxyBox",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            BaseBranch = "main",
            RemoteName = "origin",
            RequireTestBeforeSubmit = true,
            VerifyCommands = ["echo ok"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["affected"] = ["echo affected"]
            }
        };

        TaskBoardService boardService = new(_repo, config, _notifier);
        TaskItem task = boardService.CreateTask(new CreateTaskRequest
        {
            Title = "测试提交门禁",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        task.WorktreePath = _tempDir;

        StubGitProcessRunner runner = new("tree-abc123", "commit-111", changedFile);
        TestExecutionQueueService queue = new(
            boardService,
            runner,
            _notifier,
            NullLogger<TestExecutionQueueService>.Instance);

        if (registerVerifiedTree)
        {
            queue.EnqueueTaskTestRun(task.Id, verifyPreset: "affected");
        }

        SubmitTestVerificationCheckResult result = await queue.CheckTaskVerifiedForSubmitAsync(task, CancellationToken.None);

        Assert.Equal(expectedAllowed, result.IsAllowed);
        if (!expectedAllowed)
        {
            Assert.Equal("affected", result.RecommendedPreset);
            Assert.Contains("agentboard test run", result.BlockReason);
        }
    }

    [Fact]
    public async Task CheckTaskVerifiedForSubmitAsync_AllowsWhenCurrentTreeAlreadyVerified()
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "GalaxyBox",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            BaseBranch = "main",
            RemoteName = "origin",
            RequireTestBeforeSubmit = true,
            VerifyCommands = ["echo ok"],
            VerifyPresets = new Dictionary<string, List<string>>(StringComparer.OrdinalIgnoreCase)
            {
                ["affected"] = ["echo affected"]
            }
        };

        TaskBoardService boardService = new(_repo, config, _notifier);
        TaskItem created = boardService.CreateTask(new CreateTaskRequest
        {
            Title = "已跑受影响测试",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        TaskItem claimed = boardService.TryClaimNextQueuedTask(_ => true)!;
        TaskItem task = boardService.BindExecutionContext(claimed.Id, "session-1", created.Title, "task/1", _tempDir);

        StubGitProcessRunner runner = new("tree-verified-999", "commit-222", "Engine/src/GalaxyBox.Core/Items/ItemRule.cs");
        TestExecutionQueueService queue = new(
            boardService,
            runner,
            _notifier,
            NullLogger<TestExecutionQueueService>.Instance);

        TestRunRecord run = queue.EnqueueTaskTestRun(task.Id, verifyPreset: "affected");
        await queue.WaitForCompletionAsync(run.RunId, CancellationToken.None);

        SubmitTestVerificationCheckResult check = await queue.CheckTaskVerifiedForSubmitAsync(task, CancellationToken.None);
        Assert.True(check.IsAllowed);
    }

    private sealed class StubGitProcessRunner : IProcessRunner
    {
        private readonly string _treeHash;
        private readonly string _commitHash;
        private readonly string _changedFile;

        public StubGitProcessRunner(string treeHash, string commitHash, string changedFile)
        {
            _treeHash = treeHash;
            _commitHash = commitHash;
            _changedFile = changedFile;
        }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (!string.Equals(fileName, "git", StringComparison.OrdinalIgnoreCase))
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
            }

            string joined = string.Join(' ', arguments);
            if (joined.Contains("status --porcelain", StringComparison.Ordinal))
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
            }

            if (joined.Contains("rev-parse HEAD^{tree}", StringComparison.Ordinal))
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = _treeHash });
            }

            if (joined.Contains("rev-parse HEAD", StringComparison.Ordinal))
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = _commitHash });
            }

            if (joined.Contains("diff --name-only", StringComparison.Ordinal))
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = _changedFile });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }
}
