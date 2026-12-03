using System.Diagnostics.CodeAnalysis;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class NonCodeCacheReuseTests : IDisposable
{
    private readonly string _rootDir;
    private readonly string _remoteBareDir;
    private readonly string _mainRepoDir;
    private readonly string _worktreeRootDir;
    private readonly ProcessRunner _runner = new();

    public NonCodeCacheReuseTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), "AgentBoardNonCodeReuse", Guid.NewGuid().ToString("N"));
        _remoteBareDir = Path.Combine(_rootDir, "remote.git");
        _mainRepoDir = Path.Combine(_rootDir, "repo");
        _worktreeRootDir = Path.Combine(_rootDir, "wt");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时 Git 文件句柄释放延迟。
        }
    }

    // 行为: AgentBoard/非代码文档路径分类器严格仅放行Docs与Temp与Markdown而拒绝内容包与代码路径
    [Theory]
    [InlineData("Docs/DESIGN.md", true)]
    [InlineData("docs/assets/arch.png", true)]
    [InlineData("Temp/scratch/notes.txt", true)]
    [InlineData("README.md", true)]
    [InlineData("Engine/src/GalaxyBox.Core/README.md", true)]
    [InlineData(@"Docs\Core\Overview.txt", true)]
    [InlineData("content/vanilla/content.json", false)]
    [InlineData("Tools/AgentBoard/config.json", false)]
    [InlineData("Engine/src/GalaxyBox.Core/World.cs", false)]
    [InlineData("Godot/galaxy-box/scripts/Hud.cs", false)]
    [InlineData("TestingBudget.json", false)]
    [InlineData("Docs/", false)]
    [InlineData("", false)]
    public void NonCodePathClassifier_StrictlyAllowsOnlyDocsTempAndMarkdown(string path, bool expected)
    {
        Assert.Equal(expected, NonCodePathClassifier.IsNonCodeDocPath(path));
    }

    // 行为: AgentBoard/SQLite已验证树持久化表兼容旧库自动迁移补齐CommitHash列并支持读写
    [Fact]
    public void SqliteTestQueueStateRepository_AutoMigratesLegacySchemaWithoutCommitHashColumn()
    {
        string dbPath = Path.Combine(_rootDir, "legacy.db");
        using (SqliteConnection conn = new($"Data Source={dbPath}"))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = """
                CREATE TABLE VerifiedTestTrees (
                    TaskId INTEGER NOT NULL,
                    PresetKey TEXT NOT NULL,
                    TreeHash TEXT NOT NULL,
                    RunId TEXT NOT NULL,
                    VerifiedAtUtc TEXT NOT NULL,
                    PRIMARY KEY (TaskId, PresetKey)
                );
                INSERT INTO VerifiedTestTrees (TaskId, PresetKey, TreeHash, RunId, VerifiedAtUtc)
                VALUES (7, 'default', 'old-tree', 'run-legacy', '2026-01-01T00:00:00.0000000+00:00');
                """;
            cmd.ExecuteNonQuery();
        }

        SqliteTestQueueStateRepository repo = new(dbPath);
        repo.Initialize();
        IReadOnlyList<PersistedVerifiedTree> legacyRows = repo.LoadVerifiedTrees();
        Assert.Single(legacyRows);
        Assert.Null(legacyRows[0].CommitHash);

        repo.UpsertVerifiedTree(new PersistedVerifiedTree
        {
            TaskId = 8,
            PresetKey = "default",
            TreeHash = "new-tree",
            CommitHash = "commit-888",
            RunId = "run-new",
            VerifiedAtUtc = DateTimeOffset.UtcNow
        });

        PersistedVerifiedTree updated = repo.LoadVerifiedTrees().Single(r => r.TaskId == 8);
        Assert.Equal("commit-888", updated.CommitHash);
    }

    // 行为: AgentBoard/托管测试运行期间工作区提交纯非代码文档改动仍写入有效缓存并记录新CommitHash
    [Fact]
    public async Task WriteSideDocOnlyCommitDuringTestRun_StillCachesPostTreeAndCommitHash()
    {
        (_, TaskBoardService board, CountingVerifyRunner countingRunner, TestExecutionQueueService testQueue, GitWorkspaceManager manager) =
            await CreateGitBoardHarnessAsync(["echo verify-ok"]);
        (TaskItem task, WorktreeLease lease) = await CreateCommittedTaskAsync(board, manager, "测试期改文档单", "Engine/App.cs", "class App {}\n");

        countingRunner.OnShellCommand = async workdir =>
        {
            await WriteAndCommitAsync(workdir, "Temp/during-test.txt", "temp-log\n", "doc commit during test");
        };

        TestRunRecord run = (await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(task.Id).RunId, CancellationToken.None))!;
        Assert.True(run.ReusableForMerge);

        string postTree = await RequireGitOutputAsync(["rev-parse", "HEAD^{tree}"], lease.WorktreePath);
        string postCommit = await RequireGitOutputAsync(["rev-parse", "HEAD"], lease.WorktreePath);
        Assert.True(testQueue.TryGetVerifiedTreeRecord(task.Id, task.VerifyPreset, out PersistedVerifiedTree? cached));
        Assert.Equal(postTree, cached.TreeHash);
        Assert.Equal(postCommit, cached.CommitHash);
    }

    // 行为: AgentBoard/托管测试通过后仅追加非代码文档改动时快路径命中缓存跳过重跑验证
    [Fact]
    public async Task DocsOnlyChangeAfterTest_FastPathReusesVerifiedTreeOnMerge()
    {
        (BoardProjectConfig config, TaskBoardService board, CountingVerifyRunner countingRunner, TestExecutionQueueService testQueue, GitWorkspaceManager manager) =
            await CreateGitBoardHarnessAsync(["echo verify-ok"]);

        (TaskItem task, WorktreeLease lease) = await CreateCommittedTaskAsync(board, manager, "文档快路径单", "Engine/Foo.cs", "class Foo {}\n");
        TestRunRecord run = (await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(task.Id).RunId, CancellationToken.None))!;
        Assert.True(run.ReusableForMerge);
        Assert.Equal(1, countingRunner.ShellCount);

        await WriteAndCommitAsync(lease.WorktreePath, "Docs/DESIGN.md", "# 更新文档\n", "docs tweak");
        MergeExecutionResult merge = await manager.RebaseVerifyAndMergeAsync(board.GetTaskDetail(task.Id)!.Task, CancellationToken.None);

        Assert.True(merge.Succeeded, merge.FailureReason + "\n" + merge.OutputLog);
        Assert.Equal(1, countingRunner.ShellCount);
        Assert.Contains("仅非代码文档变更（净代码未变且与上游无代码交叉），复用历史测试结果", merge.OutputLog);
    }

    // 行为: AgentBoard/上游推进新代码文件且工单rebase仅解Docs冲突净代码未变时命中路径2缓存复用
    [Fact]
    public async Task RebaseResolvingOnlyDocsConflict_WithDisjointUpstreamCode_ReusesVerifiedTree()
    {
        (BoardProjectConfig config, TaskBoardService board, CountingVerifyRunner countingRunner, TestExecutionQueueService testQueue, GitWorkspaceManager manager) =
            await CreateGitBoardHarnessAsync(["echo verify-ok"]);

        (TaskItem taskA, WorktreeLease leaseA) = await CreateCommittedTaskAsync(board, manager, "上游推进单A", "Docs/ARCHITECTURE.md", "upstream-header\n");
        await WriteAndCommitAsync(leaseA.WorktreePath, "Engine/UpstreamOnly.cs", "class UpstreamOnly {}\n", "add upstream cs");

        (TaskItem taskB, WorktreeLease leaseB) = await CreateCommittedTaskAsync(board, manager, "解文档冲突单B", "Engine/FeatureB.cs", "class FeatureB {}\n");
        await WriteAndCommitAsync(leaseB.WorktreePath, "Docs/ARCHITECTURE.md", "branch-b-header\n", "edit arch in B");

        TestRunRecord runB = (await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(taskB.Id).RunId, CancellationToken.None))!;
        Assert.True(runB.ReusableForMerge);
        int verifyCallsBeforeMerge = countingRunner.ShellCount;

        MergeExecutionResult mergeA = await manager.RebaseVerifyAndMergeAsync(board.GetTaskDetail(taskA.Id)!.Task, CancellationToken.None);
        Assert.True(mergeA.Succeeded, mergeA.OutputLog);

        // 模拟 AI 在工作区 rebase 并仅手工解决 Docs/ARCHITECTURE.md 冲突，净代码未动
        await RequireGitAsync(["fetch", "origin", "main"], leaseB.WorktreePath);
        CommandExecutionResult rebaseConflict = await RunGitAsync(["rebase", "origin/main"], leaseB.WorktreePath);
        Assert.False(rebaseConflict.Succeeded);
        await File.WriteAllTextAsync(Path.Combine(leaseB.WorktreePath, "Docs", "ARCHITECTURE.md"), "merged-header\n");
        await RequireGitAsync(["add", "Docs/ARCHITECTURE.md"], leaseB.WorktreePath);
        CommandExecutionResult continueRes = await _runner.RunAsync(
            "git",
            ["rebase", "--continue"],
            leaseB.WorktreePath,
            TimeSpan.FromSeconds(30),
            new ProcessExecutionOptions { EnvironmentVariables = new Dictionary<string, string> { ["GIT_EDITOR"] = "true" } },
            CancellationToken.None);
        Assert.True(continueRes.Succeeded, continueRes.CombinedOutput);

        MergeExecutionResult mergeB = await manager.RebaseVerifyAndMergeAsync(board.GetTaskDetail(taskB.Id)!.Task, CancellationToken.None);
        Assert.True(mergeB.Succeeded, mergeB.FailureReason + "\n" + mergeB.OutputLog);
        Assert.Equal(verifyCallsBeforeMerge + 1, countingRunner.ShellCount);
        Assert.Contains("仅非代码文档变更（净代码未变且与上游无代码交叉），复用历史测试结果", mergeB.OutputLog);
    }

    // 行为: AgentBoard/上游与工单改同代码文件或解冲突顺手改代码时拒绝复用强制重跑验证
    [Fact]
    public async Task OverlappingUpstreamCodeOrPostTestCodeEdit_ForcesRerunVerify()
    {
        (_, TaskBoardService board, CountingVerifyRunner countingRunner, TestExecutionQueueService testQueue, GitWorkspaceManager manager) =
            await CreateGitBoardHarnessAsync(["echo verify-ok"]);

        // 场景1：上游与工单 B 改了同一个 Engine/Shared.cs（不同行不冲突）且工单 B rebase 解了 Docs 冲突，必须不命中缓存
        (TaskItem taskA, WorktreeLease leaseA) = await CreateCommittedTaskAsync(board, manager, "上游改Shared", "Docs/ARCHITECTURE.md", "upstream-doc\n");
        await WriteAndCommitAsync(leaseA.WorktreePath, "Engine/Shared.cs", "line1-from-A\n2\n3\n4\n5\n6\n7\n8\nline9-init\n", "A edits Shared line1");

        (TaskItem taskB, WorktreeLease leaseB) = await CreateCommittedTaskAsync(board, manager, "工单B改Shared", "Docs/ARCHITECTURE.md", "b-doc\n");
        await WriteAndCommitAsync(leaseB.WorktreePath, "Engine/Shared.cs", "line1-init\n2\n3\n4\n5\n6\n7\n8\nline9-from-B\n", "B edits Shared line9");
        await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(taskB.Id).RunId, CancellationToken.None);

        MergeExecutionResult mergeA = await manager.RebaseVerifyAndMergeAsync(board.GetTaskDetail(taskA.Id)!.Task, CancellationToken.None);
        Assert.True(mergeA.Succeeded, mergeA.OutputLog);
        int countAfterA = countingRunner.ShellCount;

        await RequireGitAsync(["fetch", "origin", "main"], leaseB.WorktreePath);
        await RunGitAsync(["rebase", "origin/main"], leaseB.WorktreePath);
        await File.WriteAllTextAsync(Path.Combine(leaseB.WorktreePath, "Docs", "ARCHITECTURE.md"), "merged-doc\n");
        await RequireGitAsync(["add", "Docs/ARCHITECTURE.md"], leaseB.WorktreePath);
        CommandExecutionResult continueB = await _runner.RunAsync(
            "git",
            ["rebase", "--continue"],
            leaseB.WorktreePath,
            TimeSpan.FromSeconds(30),
            new ProcessExecutionOptions { EnvironmentVariables = new Dictionary<string, string> { ["GIT_EDITOR"] = "true" } },
            CancellationToken.None);
        Assert.True(continueB.Succeeded, continueB.CombinedOutput);

        MergeExecutionResult mergeB = await manager.RebaseVerifyAndMergeAsync(board.GetTaskDetail(taskB.Id)!.Task, CancellationToken.None);
        Assert.True(mergeB.Succeeded, mergeB.OutputLog);
        Assert.DoesNotContain(AgentBoard.Git.Constants.GitConsts.REUSABLE_MERGE_LOG_TAG, mergeB.OutputLog);
        Assert.Equal(countAfterA + 1, countingRunner.ShellCount);

        // 场景2：工单 C 解 Docs 冲突时顺手改了 .cs 代码，必须不命中缓存
        (TaskItem taskC, WorktreeLease leaseC) = await CreateCommittedTaskAsync(board, manager, "顺手改代码单C", "Engine/FeatureC.cs", "class C1 {}\n");
        await testQueue.WaitForCompletionAsync(testQueue.EnqueueTaskTestRun(taskC.Id).RunId, CancellationToken.None);
        await WriteAndCommitAsync(leaseC.WorktreePath, "Docs/ARCHITECTURE.md", "doc-c\n", "doc in C");
        await WriteAndCommitAsync(leaseC.WorktreePath, "Engine/FeatureC.cs", "class C2 {}\n", "accidental code edit");
        int countBeforeC = countingRunner.ShellCount;

        MergeExecutionResult mergeC = await manager.RebaseVerifyAndMergeAsync(board.GetTaskDetail(taskC.Id)!.Task, CancellationToken.None);
        Assert.True(mergeC.Succeeded, mergeC.OutputLog);
        Assert.DoesNotContain(AgentBoard.Git.Constants.GitConsts.REUSABLE_MERGE_LOG_TAG, mergeC.OutputLog);
        Assert.Equal(countBeforeC + 1, countingRunner.ShellCount);
    }

    // 行为: AgentBoard/历史CommitHash不可达或预设为docs_only时安静回退正常验证不抛异常
    [Fact]
    public async Task UnreachableCommitOrDocsOnlyPreset_QuietlyFallsBackWithoutThrowing()
    {
        (BoardProjectConfig config, TaskBoardService board, CountingVerifyRunner countingRunner, _, GitWorkspaceManager manager) =
            await CreateGitBoardHarnessAsync(["echo verify-ok"]);
        config.VerifyPresets["docs-only"] = ["echo docs-check"];

        StubCoordinator unreachableStub = new("0000000000000000000000000000000000000001", "deadbeefdeadbeefdeadbeefdeadbeefdeadbeef", "run-gc");
        GitWorkspaceManager stubManager = new(config, countingRunner, unreachableStub);
        (TaskItem task1, WorktreeLease lease1) = await CreateCommittedTaskAsync(board, stubManager, "GC失效记录单", "Docs/NOTE.md", "note\n");
        MergeExecutionResult merge1 = await stubManager.RebaseVerifyAndMergeAsync(board.GetTaskDetail(task1.Id)!.Task, CancellationToken.None);
        Assert.True(merge1.Succeeded, merge1.OutputLog);
        Assert.DoesNotContain(AgentBoard.Git.Constants.GitConsts.REUSABLE_MERGE_LOG_TAG, merge1.OutputLog);
        Assert.Equal(1, countingRunner.ShellCount);

        string headHash = await RequireGitOutputAsync(["rev-parse", "HEAD"], lease1.WorktreePath);
        StubCoordinator docsPresetStub = new("0000000000000000000000000000000000000002", headHash, "run-docs");
        GitWorkspaceManager docsManager = new(config, countingRunner, docsPresetStub);
        TaskItem docsTask = board.CreateTask(new CreateTaskRequest { Title = "纯文档预设单", VerifyPreset = "docs-only", PublishImmediately = true });
        WorktreeLease lease2 = await docsManager.CreateTaskWorktreeAsync(docsTask.Id, CancellationToken.None);
        board.BindExecutionContext(docsTask.Id, "s-docs", "docs", lease2.BranchName, lease2.WorktreePath);
        await WriteAndCommitAsync(lease2.WorktreePath, "Docs/ONLY.md", "hello\n", "docs-only commit");

        MergeExecutionResult merge2 = await docsManager.RebaseVerifyAndMergeAsync(board.GetTaskDetail(docsTask.Id)!.Task, CancellationToken.None);
        Assert.True(merge2.Succeeded, merge2.OutputLog);
        Assert.Equal(2, countingRunner.ShellCount);
    }

    private async Task<(BoardProjectConfig Config, TaskBoardService Board, CountingVerifyRunner Runner, TestExecutionQueueService Queue, GitWorkspaceManager Manager)>
        CreateGitBoardHarnessAsync(IReadOnlyList<string> verifyCommands)
    {
        Directory.CreateDirectory(_remoteBareDir);
        Directory.CreateDirectory(_mainRepoDir);
        await RequireGitAsync(["init", "--bare", "--initial-branch=main"], _remoteBareDir);
        await RequireGitAsync(["init", "--initial-branch=main"], _mainRepoDir);
        await RequireGitAsync(["config", "user.name", "AgentBoard Test"], _mainRepoDir);
        await RequireGitAsync(["config", "user.email", "test@agentboard.local"], _mainRepoDir);
        await RequireGitAsync(["remote", "add", "origin", _remoteBareDir], _mainRepoDir);

        await WriteAndCommitAsync(_mainRepoDir, "Docs/ARCHITECTURE.md", "initial-arch\n", "init doc");
        await WriteAndCommitAsync(_mainRepoDir, "Engine/Shared.cs", "line1-init\n2\n3\n4\n5\n6\n7\n8\nline9-init\n", "init shared");
        await RequireGitAsync(["push", "-u", "origin", "main"], _mainRepoDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "NonCodeReuseRepo",
            RepositoryRoot = _mainRepoDir,
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true,
            WorktreeRoot = _worktreeRootDir,
            DataDirectory = _rootDir,
            VerifyCommands = [.. verifyCommands]
        };
        SqliteTaskRepository taskRepo = new(Path.Combine(_rootDir, "board.db"));
        taskRepo.Initialize();
        SqliteTestQueueStateRepository stateRepo = new(Path.Combine(_rootDir, "board.db"));
        stateRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        CountingVerifyRunner runner = new(_runner);
        TestExecutionQueueService queue = new(board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance, stateRepository: stateRepo);
        GitWorkspaceManager manager = new(config, runner, queue);
        return (config, board, runner, queue, manager);
    }

    private async Task<(TaskItem Task, WorktreeLease Lease)> CreateCommittedTaskAsync(
        TaskBoardService board,
        GitWorkspaceManager manager,
        string title,
        string relativeFile,
        string content)
    {
        TaskItem task = board.CreateTask(new CreateTaskRequest { Title = title, PublishImmediately = true });
        WorktreeLease lease = await manager.CreateTaskWorktreeAsync(task.Id, CancellationToken.None);
        board.BindExecutionContext(task.Id, $"sess-{task.Id}", title, lease.BranchName, lease.WorktreePath);
        await WriteAndCommitAsync(lease.WorktreePath, relativeFile, content, $"commit {title}");
        return (board.GetTaskDetail(task.Id)!.Task, lease);
    }

    private async Task WriteAndCommitAsync(string repoPath, string relativeFile, string content, string message)
    {
        string fullPath = Path.Combine(repoPath, relativeFile.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(fullPath)!);
        await File.WriteAllTextAsync(fullPath, content);
        await RequireGitAsync(["add", "-A"], repoPath);
        await RequireGitAsync(["commit", "-m", message], repoPath);
    }

    private async Task<string> RequireGitOutputAsync(IReadOnlyList<string> args, string dir)
    {
        CommandExecutionResult result = await RunGitAsync(args, dir);
        Assert.True(result.Succeeded, $"git {string.Join(' ', args)} failed: {result.CombinedOutput}");
        return result.StandardOutput.Trim();
    }

    private async Task RequireGitAsync(IReadOnlyList<string> args, string dir)
    {
        CommandExecutionResult result = await RunGitAsync(args, dir);
        Assert.True(result.Succeeded, $"git {string.Join(' ', args)} failed: {result.CombinedOutput}");
    }

    private Task<CommandExecutionResult> RunGitAsync(IReadOnlyList<string> args, string dir)
    {
        return _runner.RunAsync("git", args, dir, TimeSpan.FromSeconds(30), CancellationToken.None);
    }

    private sealed class CountingVerifyRunner(IProcessRunner inner) : IProcessRunner
    {
        public int ShellCount { get; private set; }
        public Func<string, Task>? OnShellCommand { get; set; }

        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            inner.RunAsync(fileName, arguments, workingDirectory, timeout, cancellationToken);

        public async Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken)
        {
            ShellCount++;
            if (OnShellCommand is not null)
            {
                await OnShellCommand(workingDirectory).ConfigureAwait(false);
            }

            return await inner.RunShellCommandAsync(shellCommand, workingDirectory, timeout, cancellationToken).ConfigureAwait(false);
        }
    }

    private sealed class StubCoordinator(string treeHash, string commitHash, string runId) : ITestSlotCoordinator
    {
        public Task<T> RunWithMergeVerifySlotAsync<T>(long taskId, string taskTitle, string verifyPreset, Func<CancellationToken, Action<int, int, string>, Task<T>> action, CancellationToken cancellationToken) =>
            action(cancellationToken, (_, _, _) => { });

        public bool TryFindReusableVerifiedTree(long taskId, string verifyPreset, string candidateTreeHash, out string? verifiedRunId)
        {
            verifiedRunId = null;
            return false;
        }

        public bool TryGetVerifiedTreeRecord(long taskId, string? verifyPreset, [NotNullWhen(true)] out PersistedVerifiedTree? record)
        {
            record = new PersistedVerifiedTree
            {
                TaskId = taskId,
                PresetKey = verifyPreset ?? "default",
                TreeHash = treeHash,
                CommitHash = commitHash,
                RunId = runId,
                VerifiedAtUtc = DateTimeOffset.UtcNow
            };
            return true;
        }
    }
}
