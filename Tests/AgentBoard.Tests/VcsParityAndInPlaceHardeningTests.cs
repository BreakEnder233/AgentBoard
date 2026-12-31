using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// S3 6 模式 VCS 数据安全、原始字节基线、InPlace 占锁与 Watcher 释放、豁免契约、SmartTest 基线与统一 Git 重基管线回归测试。
/// </summary>
public sealed class VcsParityAndInPlaceHardeningTests : IDisposable
{
    private readonly string _rootDir;
    private readonly ProcessRunner _runner = new();

    public VcsParityAndInPlaceHardeningTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"ab-vcs-s3-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                foreach (string file in Directory.EnumerateFiles(_rootDir, "*", SearchOption.AllDirectories))
                {
                    try
                    {
                        FileAttributes attrs = File.GetAttributes(file);
                        if ((attrs & FileAttributes.ReadOnly) != 0)
                        {
                            File.SetAttributes(file, attrs & ~FileAttributes.ReadOnly);
                        }
                    }
                    catch { }
                }

                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch { }
    }

    // 行为: 归档已完成的 Git InPlaceBackup 工单（AutoMerge=false 与手动完成留存未提交/未跟踪改动场景）绝不执行 git reset --hard，完整保留主仓已交付与未跟踪文件
    [Fact]
    public async Task Archive_Done_GitInPlaceBackup_AutoMergeFalseAndManualComplete_NeverResetsOrDeletesFiles()
    {
        // --- 场景 A：AutoMerge=false，在任务分支提交并标记 Done 后经 TaskSessionArchiveService 归档 ---
        string repoA = CreateSubDir("archive-automerge-false");
        string dataA = CreateSubDir("archive-automerge-false-data");
        string wtA = CreateSubDir("archive-automerge-false-wt");
        await InitGitRepoAsync(repoA);
        File.WriteAllText(Path.Combine(repoA, "app.txt"), "base-v0\n", Encoding.UTF8);
        await CommitAllAsync(repoA, "init");
        File.WriteAllText(Path.Combine(repoA, "user-local-notes.txt"), "keep-me-forever\n", Encoding.UTF8);

        (TaskBoardService boardA, GitWorkspaceManager gitA, GitVcsWorkspaceProvider vcsA, TaskSessionArchiveService archiveA) =
            BuildArchiveStack(repoA, dataA, wtA, passVcsProviderToArchive: true);

        TaskItem taskA = boardA.CreateTask(new CreateTaskRequest
        {
            Title = "Git InPlace AutoMerge=false",
            AutoMerge = false,
            AllowedScopes = ["app.txt"],
            PublishImmediately = true
        });
        TaskItem claimedA = boardA.TryClaimNextQueuedTask(t => t.Id == taskA.Id)!;
        VcsWorkspaceLease leaseA = await vcsA.IsolateAsync(claimedA, CancellationToken.None);
        Assert.True(leaseA.IsInPlace);
        boardA.BindExecutionContext(claimedA.Id, "sess-a", claimedA.Title, leaseA.BranchName, leaseA.WorkspacePath);
        boardA.BindWorktreeLocation(claimedA.Id, leaseA.BranchName, leaseA.WorkspacePath, leaseA.BaselineId);

        File.WriteAllText(Path.Combine(repoA, "app.txt"), "delivered-on-branch\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoA, "task-artifact.txt"), "keep-untracked-artifact\n", Encoding.UTF8);
        await RunGitAsync(repoA, ["add", "app.txt"]);
        await RunGitAsync(repoA, ["commit", "-m", "feat: branch delivery"]);

        boardA.MarkCompletedManually(claimedA.Id, commitHash: null, completionSummary: "AutoMerge=false 完成");
        await archiveA.ArchiveTaskAsync(claimedA.Id, archived: true, includeSubtasks: false, CancellationToken.None);
        Assert.True(boardA.GetTaskDetail(claimedA.Id)!.Task.IsArchived);

        Assert.Equal("keep-me-forever\n", File.ReadAllText(Path.Combine(repoA, "user-local-notes.txt")));
        Assert.Equal("keep-untracked-artifact\n", File.ReadAllText(Path.Combine(repoA, "task-artifact.txt")));
        CommandExecutionResult branchCheckA = await RunGitAsync(repoA, ["rev-parse", "--verify", $"refs/heads/{leaseA.BranchName}"]);
        Assert.True(branchCheckA.Succeeded);
        CommandExecutionResult branchContentA = await RunGitAsync(repoA, ["show", $"{leaseA.BranchName}:app.txt"]);
        Assert.Equal("delivered-on-branch\n", branchContentA.StandardOutput);
        CommandExecutionResult currentBranchA = await RunGitAsync(repoA, ["rev-parse", "--abbrev-ref", "HEAD"]);
        Assert.Equal("main", currentBranchA.StandardOutput.Trim());
        Assert.False(gitA.HasActiveInPlaceLease(claimedA.Id));

        // --- 场景 B：手动完成（未提交改动 + 新建未跟踪文件留在主仓），即使 _vcsProvider 为 null 走 _gitManager 兜底也绝不执行 git reset --hard ---
        string repoB = CreateSubDir("archive-manual-complete");
        string dataB = CreateSubDir("archive-manual-complete-data");
        string wtB = CreateSubDir("archive-manual-complete-wt");
        await InitGitRepoAsync(repoB);
        File.WriteAllText(Path.Combine(repoB, "app.txt"), "base-v0\n", Encoding.UTF8);
        await CommitAllAsync(repoB, "init");

        (TaskBoardService boardB, GitWorkspaceManager gitB, GitVcsWorkspaceProvider vcsB, TaskSessionArchiveService archiveB) =
            BuildArchiveStack(repoB, dataB, wtB, passVcsProviderToArchive: false);

        TaskItem taskB = boardB.CreateTask(new CreateTaskRequest
        {
            Title = "Git InPlace Manual Complete",
            AutoMerge = false,
            AllowedScopes = ["app.txt"],
            PublishImmediately = true
        });
        TaskItem claimedB = boardB.TryClaimNextQueuedTask(t => t.Id == taskB.Id)!;
        VcsWorkspaceLease leaseB = await vcsB.IsolateAsync(claimedB, CancellationToken.None);
        boardB.BindExecutionContext(claimedB.Id, "sess-b", claimedB.Title, leaseB.BranchName, leaseB.WorkspacePath);
        boardB.BindWorktreeLocation(claimedB.Id, leaseB.BranchName, leaseB.WorkspacePath, leaseB.BaselineId);

        File.WriteAllText(Path.Combine(repoB, "app.txt"), "manual-uncommitted-delivery\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoB, "manual-new-file.txt"), "manual-new-content\n", Encoding.UTF8);

        boardB.MarkCompletedManually(claimedB.Id, commitHash: null, completionSummary: "人工手动标记完成");
        await archiveB.ArchiveTaskAsync(claimedB.Id, archived: true, includeSubtasks: false, CancellationToken.None);
        Assert.True(boardB.GetTaskDetail(claimedB.Id)!.Task.IsArchived);

        Assert.Equal("manual-uncommitted-delivery\n", File.ReadAllText(Path.Combine(repoB, "app.txt")));
        Assert.Equal("manual-new-content\n", File.ReadAllText(Path.Combine(repoB, "manual-new-file.txt")));
        Assert.False(gitB.HasActiveInPlaceLease(claimedB.Id));

        // 再次调用 5 参数 RemoveTaskWorktreeAsync（默认 treatAsDelivered=false）也不得回滚已 Done 工单
        await gitB.RemoveTaskWorktreeAsync(claimedB.Id, leaseB.BranchName, leaseB.WorkspacePath, deleteBranch: false, CancellationToken.None);
        Assert.Equal("manual-uncommitted-delivery\n", File.ReadAllText(Path.Combine(repoB, "app.txt")));
        Assert.Equal("manual-new-content\n", File.ReadAllText(Path.Combine(repoB, "manual-new-file.txt")));
    }

    // 行为: Git / SVN / Directory 共 6 种 VCS 模式下 ExportBaselineBytesAsync 对二进制(0x00/0xFF)、GBK 字节、UTF-8 BOM 文件逐字节完全相等
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task ExportBaselineBytesAsync_PreservesExactRawBytes_AcrossAllSixVcsModes(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode mode)
    {
        byte[] binaryPayload = [0x00, 0x01, 0x7F, 0x80, 0xC3, 0x28, 0xFE, 0xFF, 0x00, 0x42];
        byte[] gbkPayload = [0xD6, 0xD0, 0xCE, 0xC4, 0xB2, 0xE2, 0xCA, 0xD4, 0x0D, 0x0A]; // "中文测试\r\n" in GBK (invalid UTF-8)
        byte[] utf8BomPayload = [0xEF, 0xBB, 0xBF, (byte)'h', (byte)'e', (byte)'l', (byte)'l', (byte)'o', (byte)'\r', (byte)'\n'];

        string repoDir = CreateSubDir($"rawbytes-{vcsKind}-{mode}");
        string dataDir = CreateSubDir($"rawbytes-{vcsKind}-{mode}-data");
        string wtDir = CreateSubDir($"rawbytes-{vcsKind}-{mode}-wt");

        Directory.CreateDirectory(Path.Combine(repoDir, "assets"));
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllBytes(Path.Combine(repoDir, "assets", "blob.bin"), binaryPayload);
        File.WriteAllBytes(Path.Combine(repoDir, "assets", "gbk.txt"), gbkPayload);
        File.WriteAllBytes(Path.Combine(repoDir, "assets", "bom.txt"), utf8BomPayload);
        File.WriteAllText(Path.Combine(repoDir, "src", "code.txt"), "v0\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryName = $"RawBytes-{vcsKind}-{mode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = mode
        };

        IVcsWorkspaceProvider provider;
        FakeSvnRawBytesRunner? fakeSvnRunner = null;
        if (vcsKind == Enum_VcsKind.Git)
        {
            await InitGitRepoAsync(repoDir);
            await CommitAllAsync(repoDir, "init binary and encoding fixtures");
            GitWorkspaceManager git = new(config, _runner);
            provider = new GitVcsWorkspaceProvider(git, config, _runner);
        }
        else if (vcsKind == Enum_VcsKind.Svn)
        {
            fakeSvnRunner = new FakeSvnRawBytesRunner(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase)
            {
                ["assets/blob.bin"] = binaryPayload,
                ["assets/gbk.txt"] = gbkPayload,
                ["assets/bom.txt"] = utf8BomPayload
            });
            provider = new SvnWorkspaceProvider(config, fakeSvnRunner);
        }
        else
        {
            provider = new DirectorySnapshotWorkspaceProvider(config);
        }

        try
        {
            // 对 SVN InPlaceBackup 故意不将 assets/** 纳入 AllowedScopes，强制触发 `svn cat -r BASE` 原始字节流路径
            TaskItem task = new()
            {
                Id = 101,
                Title = "Raw bytes baseline check",
                AllowedScopes = vcsKind == Enum_VcsKind.Svn && mode == Enum_WorkspaceIsolationMode.InPlaceBackup
                    ? ["src/**"]
                    : ["assets/**", "src/**"]
            };

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.BranchName = lease.BranchName;
            task.WorktreePath = lease.WorkspacePath;
            task.BaselineCommitHash = lease.BaselineId;

            // 修改工作区文件，确保读到的是真正的基线字节而非当前磁盘内容
            if (vcsKind != Enum_VcsKind.Svn || mode != Enum_WorkspaceIsolationMode.InPlaceBackup)
            {
                File.WriteAllBytes(Path.Combine(lease.WorkspacePath, "assets", "blob.bin"), [0x99]);
                File.WriteAllBytes(Path.Combine(lease.WorkspacePath, "assets", "gbk.txt"), [0x61]);
                File.WriteAllBytes(Path.Combine(lease.WorkspacePath, "assets", "bom.txt"), [0x62]);
            }

            byte[]? exportedBin = await provider.ExportBaselineBytesAsync(task, "assets/blob.bin", CancellationToken.None);
            byte[]? exportedGbk = await provider.ExportBaselineBytesAsync(task, "assets/gbk.txt", CancellationToken.None);
            byte[]? exportedBom = await provider.ExportBaselineBytesAsync(task, "assets/bom.txt", CancellationToken.None);

            Assert.Equal(binaryPayload, exportedBin);
            Assert.Equal(gbkPayload, exportedGbk);
            Assert.Equal(utf8BomPayload, exportedBom);

            if (vcsKind == Enum_VcsKind.Svn && mode == Enum_WorkspaceIsolationMode.InPlaceBackup)
            {
                Assert.NotNull(fakeSvnRunner);
                Assert.True(fakeSvnRunner!.RawCatCallCount >= 3);
            }

            task.Status = Enum_TaskStatus.Cancelled;
            await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
        }
        finally
        {
            (provider as IDisposable)?.Dispose();
        }
    }

    // 行为: SvnWorkspaceProvider.VerifyCleanAsync 在 InPlaceBackup 模式下执行真实 svn status 检查（脏返 false、干净返 true、失败 fail-closed 返 false）
    [Fact]
    public async Task SvnInPlaceBackup_VerifyCleanAsync_ChecksRealSvnStatus()
    {
        string repoDir = CreateSubDir("svn-clean");
        string dataDir = CreateSubDir("svn-clean-data");
        string wtDir = CreateSubDir("svn-clean-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "App.cs"), "class App {}", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryName = "SvnCleanRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        FakeSvnRawBytesRunner fakeSvn = new(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase));
        using SvnWorkspaceProvider provider = new(config, fakeSvn);
        TaskItem task = new() { Id = 201, Title = "SVN Clean Check", WorktreePath = repoDir };

        // 1. 干净 working copy -> true，且固定透传 --ignore-externals
        fakeSvn.StatusOutput = string.Empty;
        fakeSvn.StatusExitCode = 0;
        Assert.True(await provider.VerifyCleanAsync(task, CancellationToken.None));
        Assert.Contains(fakeSvn.StatusArgHistory, args => args.SequenceEqual(["status", "--ignore-externals"]));

        // 2. 存在未提交修改 -> false
        fakeSvn.StatusOutput = "M       src/App.cs\n";
        Assert.False(await provider.VerifyCleanAsync(task, CancellationToken.None));

        // 3. 存在未跟踪文件 -> false
        fakeSvn.StatusOutput = "?       src/Untracked.cs\n";
        Assert.False(await provider.VerifyCleanAsync(task, CancellationToken.None));

        // 4. svn status 命令失败 -> fail-closed 返回 false
        fakeSvn.StatusOutput = string.Empty;
        fakeSvn.StatusExitCode = 1;
        Assert.False(await provider.VerifyCleanAsync(task, CancellationToken.None));
    }

    // 行为: SvnWorkspaceProvider.VerifyCleanAsync 在 InPlaceBackup 隔离后仅排除与隔离起点内容完全一致的 PreExistingDirty 文件，
    // 一旦该文件被本工单改写（含同字节长度覆盖）、删除，或预存已删文件被重建，或出现其他脏文件，必须判定为脏（返回 false）
    [Fact]
    public async Task SvnInPlaceBackup_VerifyCleanAsync_ExcludesOnlyUnchangedPreExistingDirty()
    {
        string repoDir = CreateSubDir("svn-predirty-clean");
        string dataDir = CreateSubDir("svn-predirty-clean-data");
        string wtDir = CreateSubDir("svn-predirty-clean-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        string preDirtyFile = Path.Combine(repoDir, "src", "predirty.txt");
        string preDeletedFile = Path.Combine(repoDir, "src", "predeleted.txt");
        string cleanFile = Path.Combine(repoDir, "src", "clean.txt");
        File.WriteAllText(preDirtyFile, "orig-12345\n", new UTF8Encoding(false));
        File.WriteAllText(cleanFile, "clean-v0\n", new UTF8Encoding(false));

        BoardProjectConfig config = new()
        {
            RepositoryName = "SvnPreDirtyCleanRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        FakeSvnRawBytesRunner fakeSvn = new(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase))
        {
            StatusOutput = "M       src/predirty.txt\nD       src/predeleted.txt\n",
            StatusExitCode = 0
        };
        using SvnWorkspaceProvider provider = new(config, fakeSvn);
        TaskItem task = new()
        {
            Id = 205,
            Title = "SVN PreExistingDirty VerifyClean",
            AllowedScopes = ["src/"]
        };

        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 1. 仅有与隔离起点内容一致的预存脏文件（含预存已删文件）-> 视为干净
        Assert.True(await provider.VerifyCleanAsync(task, CancellationToken.None));

        // 2. 本工单以相同字节长度覆写预存脏文件（规避 Windows 15.6ms 时间戳粗粒度）-> 必须判定为脏
        DateTime origMtime = File.GetLastWriteTimeUtc(preDirtyFile);
        File.WriteAllText(preDirtyFile, "edit-99999\n", new UTF8Encoding(false));
        File.SetLastWriteTimeUtc(preDirtyFile, origMtime);
        Assert.False(await provider.VerifyCleanAsync(task, CancellationToken.None));

        // 3. 恢复为隔离起点原内容 -> 重新视为干净
        File.WriteAllText(preDirtyFile, "orig-12345\n", new UTF8Encoding(false));
        Assert.True(await provider.VerifyCleanAsync(task, CancellationToken.None));

        // 4. 删除原本存在的预存脏文件 -> 必须判定为脏
        File.Delete(preDirtyFile);
        Assert.False(await provider.VerifyCleanAsync(task, CancellationToken.None));
        File.WriteAllText(preDirtyFile, "orig-12345\n", new UTF8Encoding(false));
        Assert.True(await provider.VerifyCleanAsync(task, CancellationToken.None));

        // 5. 重建原本不存在于磁盘的预存已删文件 -> 必须判定为脏
        File.WriteAllText(preDeletedFile, "recreated-by-task\n", new UTF8Encoding(false));
        Assert.False(await provider.VerifyCleanAsync(task, CancellationToken.None));
        File.Delete(preDeletedFile);
        Assert.True(await provider.VerifyCleanAsync(task, CancellationToken.None));

        // 6. 新增非预存脏改动 -> 必须判定为脏
        fakeSvn.StatusOutput = "M       src/predirty.txt\nD       src/predeleted.txt\nM       src/clean.txt\n";
        Assert.False(await provider.VerifyCleanAsync(task, CancellationToken.None));

        task.Status = Enum_TaskStatus.Cancelled;
        await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
    }

    // 行为: SvnWorkspaceProvider.VerifyCleanAsync 在含 ScopedRoots 的 InPlaceBackup 模式下，
    // 必须透传 --ignore-externals，且将 ScopedRoots ∪ PreExistingDirty.Keys ∪ _watcherRegistry 越界脏路径并集传入 svn status，绝不漏检越界改动
    [Fact]
    public async Task SvnInPlaceBackup_VerifyCleanAsync_UsesIgnoreExternalsAndDetectsOutOfScopeWatcherDirtyPath()
    {
        string repoDir = CreateSubDir("svn-scoped-watcher-clean");
        string dataDir = CreateSubDir("svn-scoped-watcher-clean-data");
        string wtDir = CreateSubDir("svn-scoped-watcher-clean-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        Directory.CreateDirectory(Path.Combine(repoDir, "outside"));
        string preDirtyFile = Path.Combine(repoDir, "src", "predirty.txt");
        string outsideFile = Path.Combine(repoDir, "outside", "leaked.txt");
        File.WriteAllText(preDirtyFile, "orig-pre\n", new UTF8Encoding(false));
        File.WriteAllText(outsideFile, "outside-v0\n", new UTF8Encoding(false));

        BoardProjectConfig config = new()
        {
            RepositoryName = "SvnScopedWatcherCleanRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        bool outsideDirtyOnDisk = false;
        FakeSvnRawBytesRunner fakeSvn = new(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase))
        {
            StatusHandler = args =>
            {
                bool fullScan = args.Count <= 2;
                bool checksSrc = fullScan || args.Skip(2).Any(a => a.Equals("src", StringComparison.OrdinalIgnoreCase) || a.StartsWith("src/", StringComparison.OrdinalIgnoreCase));
                bool checksOutside = fullScan || args.Skip(2).Any(a => a.Equals("outside", StringComparison.OrdinalIgnoreCase) || a.Equals("outside/leaked.txt", StringComparison.OrdinalIgnoreCase));
                StringBuilder sb = new();
                if (checksSrc)
                {
                    sb.AppendLine("M       src/predirty.txt");
                }
                if (outsideDirtyOnDisk && checksOutside)
                {
                    sb.AppendLine("M       outside/leaked.txt");
                }
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = sb.ToString() };
            }
        };

        using SvnWorkspaceProvider provider = new(config, fakeSvn);
        TaskItem task = new()
        {
            Id = 206,
            Title = "SVN Scoped VerifyClean OutOfScope Watcher Guard",
            AllowedScopes = ["src/"]
        };

        VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
        Assert.True(lease.IsInPlace);
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 1. 仅存在未改动的预存脏文件：必须定点传 --ignore-externals 与 src（不触发全仓扫描），返回干净 true
        fakeSvn.StatusArgHistory.Clear();
        Assert.True(await provider.VerifyCleanAsync(task, CancellationToken.None));
        string[] initialArgs = Assert.Single(fakeSvn.StatusArgHistory);
        Assert.Equal("status", initialArgs[0]);
        Assert.Contains("--ignore-externals", initialArgs);
        Assert.Contains("src", initialArgs);
        Assert.DoesNotContain("outside/leaked.txt", initialArgs);

        // 2. 在 ScopedRoots 之外写入越界改动：_watcherRegistry 捕获后，VerifyCleanAsync 必须并入 svn status 目标并判定为脏 false
        outsideDirtyOnDisk = true;
        File.WriteAllText(outsideFile, "leaked-out-of-scope-edit\n", new UTF8Encoding(false));

        bool cleanAfterLeak = true;
        await TestAsyncWaitHelper.WaitUntilAsync(
            async () =>
            {
                cleanAfterLeak = await provider.VerifyCleanAsync(task, CancellationToken.None);
                return !cleanAfterLeak;
            },
            failureMessage: "等待 SVN watcher 捕获越界文件改动并使 VerifyCleanAsync 返回 false 超时");

        Assert.False(cleanAfterLeak);
        string[] leakArgs = fakeSvn.StatusArgHistory[^1];
        Assert.Equal("status", leakArgs[0]);
        Assert.Contains("--ignore-externals", leakArgs);
        Assert.Contains("src", leakArgs);
        Assert.Contains("outside/leaked.txt", leakArgs);

        task.Status = Enum_TaskStatus.Cancelled;
        await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
    }

    // 行为: BoundedVcsDiffBuilder.BuildCandidateDiffSectionAsync 在全 6 种 VCS 模式下均正确纳入当前工作区改动，
    // Git Isolated/InPlaceBackup 不再因仅查 baseRef...HEAD 漏掉未提交改动与新建未跟踪文件，且 Git InPlaceBackup 严格过滤 PreExistingUntracked
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task BoundedVcsDiffBuilder_AllSixVcsModes_IncludesUncommittedChanges_AndExcludesGitPreExistingUntracked(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode mode)
    {
        string repoDir = CreateSubDir($"diff-all6-{vcsKind}-{mode}");
        string dataDir = CreateSubDir($"diff-all6-{vcsKind}-{mode}-data");
        string wtDir = CreateSubDir($"diff-all6-{vcsKind}-{mode}-wt");

        Directory.CreateDirectory(Path.Combine(repoDir, "src"));
        File.WriteAllText(Path.Combine(repoDir, "src", "committed.txt"), "committed-v0\n", new UTF8Encoding(false));
        File.WriteAllText(Path.Combine(repoDir, "src", "working.txt"), "working-v0\n", new UTF8Encoding(false));

        BoardProjectConfig config = new()
        {
            RepositoryName = $"DiffAll6-{vcsKind}-{mode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = mode
        };

        IVcsWorkspaceProvider provider;
        FakeSvnRawBytesRunner? fakeSvn = null;
        if (vcsKind == Enum_VcsKind.Git)
        {
            await InitGitRepoAsync(repoDir);
            await CommitAllAsync(repoDir, "init diff fixtures");
            if (mode == Enum_WorkspaceIsolationMode.InPlaceBackup)
            {
                // 隔离前预存未跟踪文件，必须被过滤且不得泄漏进 Diff
                File.WriteAllText(Path.Combine(repoDir, "user-pre-untracked.txt"), "private-user-secret-note\n", new UTF8Encoding(false));
            }
            provider = new GitVcsWorkspaceProvider(new GitWorkspaceManager(config, _runner), config, _runner);
        }
        else if (vcsKind == Enum_VcsKind.Svn)
        {
            fakeSvn = new FakeSvnRawBytesRunner(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase)
            {
                ["src/committed.txt"] = Encoding.UTF8.GetBytes("committed-v0\n"),
                ["src/working.txt"] = Encoding.UTF8.GetBytes("working-v0\n")
            });
            provider = new SvnWorkspaceProvider(config, fakeSvn);
        }
        else
        {
            provider = new DirectorySnapshotWorkspaceProvider(config);
        }

        try
        {
            TaskItem task = new()
            {
                Id = 700 + (int)vcsKind * 10 + (int)mode,
                Title = $"BoundedDiff {vcsKind} {mode}",
                AllowedScopes = ["src/"]
            };
            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.BranchName = lease.BranchName;
            task.WorktreePath = lease.WorkspacePath;
            task.BaselineCommitHash = lease.BaselineId;

            if (vcsKind == Enum_VcsKind.Git)
            {
                // 先提交一笔改动，再留下未提交的已跟踪修改与新建未跟踪文件
                File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "committed.txt"), "committed-v1-in-branch\n", new UTF8Encoding(false));
                await RunGitAsync(lease.WorkspacePath, ["add", "src/committed.txt"]);
                await RunGitAsync(lease.WorkspacePath, ["commit", "-m", "feat: committed part"]);

                File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "working.txt"), "working-v1-uncommitted-dirty\n", new UTF8Encoding(false));
                File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "task-untracked.txt"), "task-created-untracked-line\n", new UTF8Encoding(false));
            }
            else
            {
                File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "working.txt"), "working-v1-nongit-dirty\n", new UTF8Encoding(false));
                File.WriteAllText(Path.Combine(lease.WorkspacePath, "src", "task-added.txt"), "nongit-added-line\n", new UTF8Encoding(false));
                if (fakeSvn is not null)
                {
                    fakeSvn.StatusOutput = "M       src/working.txt\n?       src/task-added.txt\n";
                }
            }

            VcsCandidateSnapshot candidate = await provider.CaptureCandidateAsync(task, CancellationToken.None);
            string diffSection = await BoundedVcsDiffBuilder.BuildCandidateDiffSectionAsync(
                provider,
                _runner,
                config,
                task,
                candidate,
                maxBytes: 32768,
                CancellationToken.None);

            Assert.Contains("```diff", diffSection, StringComparison.Ordinal);
            if (vcsKind == Enum_VcsKind.Git)
            {
                Assert.Contains("committed-v1-in-branch", diffSection, StringComparison.Ordinal);
                Assert.Contains("working-v1-uncommitted-dirty", diffSection, StringComparison.Ordinal);
                Assert.Contains("task-created-untracked-line", diffSection, StringComparison.Ordinal);
                if (mode == Enum_WorkspaceIsolationMode.InPlaceBackup)
                {
                    Assert.DoesNotContain("user-pre-untracked.txt", diffSection, StringComparison.Ordinal);
                    Assert.DoesNotContain("private-user-secret-note", diffSection, StringComparison.Ordinal);
                }
            }
            else
            {
                Assert.Contains("working-v1-nongit-dirty", diffSection, StringComparison.Ordinal);
                Assert.Contains("nongit-added-line", diffSection, StringComparison.Ordinal);
            }

            task.Status = Enum_TaskStatus.Cancelled;
            await provider.ReleaseIsolationAsync(task, deleteBranch: vcsKind == Enum_VcsKind.Git, CancellationToken.None);
        }
        finally
        {
            (provider as IDisposable)?.Dispose();
        }
    }

    // 行为: TaskBoardService.MarkDeliveredOnBranch、WaitClient.FormatDispatchWorkspaceLine 与 WorkflowCoordinator（test_queue/publish 脏区提示）
    // 按 SupportsLocalCommit / BranchName 正确区分 Git 与非 Git 文案，非 Git 不泄漏 "分支 (未知)"、"专属 Worktree" 或 "git commit"
    [Fact]
    public async Task NonGitWording_TaskBoardServiceWaitClientAndWorkflowCoordinator_RespectsVcsCapabilities()
    {
        // 1) WaitClient.FormatDispatchWorkspaceLine
        string nonGitWaitLine = WaitClient.FormatDispatchWorkspaceLine("D:/work/dir-task-1", branch: null);
        Assert.Equal("[AgentBoard] 专属工作区：D:/work/dir-task-1", nonGitWaitLine);
        Assert.DoesNotContain("Worktree", nonGitWaitLine, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("分支", nonGitWaitLine, StringComparison.Ordinal);

        string gitWaitLine = WaitClient.FormatDispatchWorkspaceLine("D:/work/pool-0", branch: "task/t-82");
        Assert.Equal("[AgentBoard] 专属 Worktree：D:/work/pool-0（分支：task/t-82）", gitWaitLine);

        // 2) TaskBoardService.MarkDeliveredOnBranch（非 Git 无分支 vs Git 有分支）
        string boardRepo = CreateSubDir("wording-board-repo");
        string boardData = CreateSubDir("wording-board-data");
        BoardProjectConfig boardCfg = new()
        {
            RepositoryName = "WordingBoard",
            RepositoryRoot = boardRepo,
            DataDirectory = boardData,
            VcsKind = Enum_VcsKind.Directory
        };
        string boardDbPath = boardCfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(boardDbPath);
        taskRepo.Initialize();
        TaskBoardService board = new(taskRepo, boardCfg, new BoardChangeNotifier());

        TaskItem nonGitTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "Non-Git branchless delivery",
            AutoMerge = false,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == nonGitTask.Id);
        board.BindWorktreeLocation(nonGitTask.Id, branchName: string.Empty, worktreePath: boardRepo, baselineId: "snap-base");
        board.MarkDeliveredOnBranch(nonGitTask.Id, "snap-1234567890abcdef", "非 Git 独立交付完成");
        TaskDetailSnapshot nonGitDetail = board.GetTaskDetail(nonGitTask.Id)!;
        TaskEvent nonGitEvt = Assert.Single(nonGitDetail.Events, e => e.Kind == Enum_EventKind.BranchDelivered);
        Assert.DoesNotContain("分支", nonGitEvt.Message, StringComparison.Ordinal);
        Assert.DoesNotContain("(未知)", nonGitEvt.Message, StringComparison.Ordinal);
        Assert.Contains("独立隔离工作区", nonGitEvt.Message, StringComparison.Ordinal);
        Assert.Contains("snap-1234567", nonGitEvt.Message, StringComparison.Ordinal);

        TaskItem gitTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "Git branch delivery",
            AutoMerge = false,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == gitTask.Id);
        board.BindWorktreeLocation(gitTask.Id, branchName: "task/t-82", worktreePath: boardRepo, baselineId: "base-sha");
        board.MarkDeliveredOnBranch(gitTask.Id, "abcdef1234567890", "Git 分支交付完成");
        TaskDetailSnapshot gitDetail = board.GetTaskDetail(gitTask.Id)!;
        TaskEvent gitEvt = Assert.Single(gitDetail.Events, e => e.Kind == Enum_EventKind.BranchDelivered);
        Assert.Contains("分支 task/t-82", gitEvt.Message, StringComparison.Ordinal);
        Assert.Contains("提交：abcdef123456", gitEvt.Message, StringComparison.Ordinal);

        // 3) WorkflowCoordinator 脏工作区提示（WORKSPACE_DIRTY_BEFORE_TEST 与 WORKSPACE_DIRTY_BEFORE_PUBLISH）
        foreach (bool supportsLocalCommit in new[] { false, true })
        {
            string tag = supportsLocalCommit ? "git" : "nongit";
            string wfRepoDir = CreateSubDir($"wording-wf-repo-{tag}");
            string wfDataDir = CreateSubDir($"wording-wf-data-{tag}");
            string globalWfDir = CreateSubDir($"wording-wf-global-{tag}");
            BoardProjectConfig wfCfg = new()
            {
                RepositoryId = $"wf-wording-{tag}",
                RepositoryName = $"WfWording-{tag}",
                RepositoryRoot = wfRepoDir,
                DataDirectory = wfDataDir,
                VcsKind = supportsLocalCommit ? Enum_VcsKind.Git : Enum_VcsKind.Svn,
                AutoStageInScopeChangesOnVerifyOrSubmit = false
            };

            string wfDbPath = wfCfg.ResolveDatabasePath();
            SqliteTaskRepository wfTaskRepo = new(wfDbPath);
            wfTaskRepo.Initialize();
            SqliteWorkflowRunRepository wfRunRepo = new(wfTaskRepo);
            wfRunRepo.Initialize();
            BoardChangeNotifier wfNotifier = new();
            SqliteTaskAttachmentRepository attRepo = new(wfDbPath);
            TaskAttachmentService attSvc = new(attRepo, wfTaskRepo, wfCfg, wfNotifier);
            TaskStorageService storageSvc = new(wfTaskRepo, wfCfg, wfNotifier, attSvc);
            SqliteTaskMessageRepository msgRepo = new(wfDbPath);
            TaskMessageService msgSvc = new(wfTaskRepo, msgRepo, wfNotifier);
            SqliteTaskGovernanceRepository govRepo = new(wfTaskRepo);
            TaskGovernanceService govSvc = new(wfTaskRepo, govRepo, wfCfg, storageSvc, wfNotifier, msgSvc);
            TaskBoardService wfBoard = new(
                wfTaskRepo, wfCfg, wfNotifier,
                messageService: msgSvc, attachmentService: attSvc, storageService: storageSvc, governanceService: govSvc);
            VcsCapabilities wfCaps = supportsLocalCommit
                ? VcsCapabilities.GitDefault
                : new VcsCapabilities
                {
                    VcsKind = Enum_VcsKind.Svn,
                    SupportsLocalCommit = false,
                    SupportsRemoteBranchPush = true,
                    SupportsAtomicDelivery = true,
                    RequiresSerializedWrite = true
                };
            DirtyStubVcsProvider dirtyVcs = new(wfCaps, wfRepoDir);
            HarnessAdapterRegistry wfRegistry = new([new NoOpWordingHarnessAdapter()]);
            AdapterPromptProfileResolver promptResolver = new(wfRegistry, wfBoard);
            TestExecutionQueueService testQueue = new(
                wfBoard, _runner, wfNotifier, NullLogger<TestExecutionQueueService>.Instance, vcsProvider: dirtyVcs);
            TaskDeliveryGateService gateSvc = new(wfBoard, dirtyVcs, govSvc, testQueue, storageSvc);
            using WorkflowCoordinator wfCoord = new(
                wfBoard, wfRunRepo, dirtyVcs, wfRegistry, promptResolver, gateSvc,
                new WorkflowWaitHub(wfNotifier), _runner, globalWfDir, NullLogger<WorkflowCoordinator>.Instance,
                testQueue, govSvc, storageSvc);

            WorkflowLibraryStore lib = wfCoord.CreateLibraryStore();

            // 3a) verify (requireCleanCandidate=true) -> WORKSPACE_DIRTY_BEFORE_TEST
            WorkflowSaveResult saveVerify = lib.Save($"global:dirty-verify-{tag}", """
                schemaVersion: 1
                id: dirty-verify
                kind: workflow
                entry: v1
                steps:
                  - id: v1
                    kind: verify
                    mode: test_queue
                    requireCleanCandidate: true
                    maxIterations: 1
                    onMaxIterations: $fail
                    onPass: d1
                    onFail: v1
                  - id: d1
                    kind: deliver
                    mode: complete
                """, WorkflowSaveScope.Global);
            Assert.True(saveVerify.Succeeded, string.Join(" | ", saveVerify.Diagnostics.Select(d => d.Message)));

            TaskItem verifyTask = wfBoard.CreateTask(new CreateTaskRequest
            {
                Title = $"Dirty verify {tag}",
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = $"global:dirty-verify-{tag}",
                PublishImmediately = true
            });
            TaskItem claimedVerify = wfBoard.TryClaimNextQueuedTask(t => t.Id == verifyTask.Id)!;
            wfBoard.BindWorktreeLocation(claimedVerify.Id, supportsLocalCommit ? "task/t-1" : string.Empty, wfRepoDir, baselineId: "base-1");
            WorkflowTaskOperationResult verifyStart = await wfCoord.DispatchClaimedWorkflowTaskAsync(
                wfBoard.GetTaskDetail(claimedVerify.Id)!.Task, CancellationToken.None);
            Assert.NotNull(verifyStart.Run);

            IReadOnlyList<WorkflowStepExecutionRecord> verifyExecs = wfRunRepo.GetStepExecutions(verifyStart.Run!.RunId);
            Assert.Single(verifyExecs, e => e.Error == "WORKSPACE_DIRTY_BEFORE_TEST");
            string? verifySummary = wfRunRepo.GetRun(verifyStart.Run!.RunId)!.StepOutputs["v1"].Summary;
            Assert.NotNull(verifySummary);
            if (supportsLocalCommit)
            {
                Assert.Contains("git commit", verifySummary!, StringComparison.Ordinal);
            }
            else
            {
                Assert.DoesNotContain("git commit", verifySummary!, StringComparison.OrdinalIgnoreCase);
            }

            // 3b) publish -> WORKSPACE_DIRTY_BEFORE_PUBLISH
            WorkflowSaveResult savePublish = lib.Save($"global:dirty-publish-{tag}", """
                schemaVersion: 1
                id: dirty-publish
                kind: workflow
                entry: p1
                steps:
                  - id: p1
                    kind: publish
                    mode: push_branch
                    maxIterations: 1
                    onMaxIterations: $fail
                    onPass: d1
                    onFail: $fail
                  - id: d1
                    kind: deliver
                    mode: complete
                """, WorkflowSaveScope.Global);
            Assert.True(savePublish.Succeeded, string.Join(" | ", savePublish.Diagnostics.Select(d => d.Message)));

            TaskItem publishTask = wfBoard.CreateTask(new CreateTaskRequest
            {
                Title = $"Dirty publish {tag}",
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = $"global:dirty-publish-{tag}",
                PublishImmediately = true
            });
            TaskItem claimedPublish = wfBoard.TryClaimNextQueuedTask(t => t.Id == publishTask.Id)!;
            wfBoard.BindWorktreeLocation(claimedPublish.Id, supportsLocalCommit ? "task/t-2" : string.Empty, wfRepoDir, baselineId: "base-1");
            WorkflowTaskOperationResult publishStart = await wfCoord.DispatchClaimedWorkflowTaskAsync(
                wfBoard.GetTaskDetail(claimedPublish.Id)!.Task, CancellationToken.None);
            Assert.NotNull(publishStart.Run);

            IReadOnlyList<WorkflowStepExecutionRecord> publishExecs = wfRunRepo.GetStepExecutions(publishStart.Run!.RunId);
            Assert.Single(publishExecs, e => e.Error == "WORKSPACE_DIRTY_BEFORE_PUBLISH");
            string? publishSummary = wfRunRepo.GetRun(publishStart.Run!.RunId)!.StepOutputs["p1"].Summary;
            Assert.NotNull(publishSummary);
            if (supportsLocalCommit)
            {
                Assert.Contains("git commit", publishSummary!, StringComparison.Ordinal);
            }
            else
            {
                Assert.DoesNotContain("git commit", publishSummary!, StringComparison.OrdinalIgnoreCase);
                Assert.DoesNotContain("未提交", publishSummary!, StringComparison.Ordinal);
            }

            Microsoft.Data.Sqlite.SqliteConnection.ClearPool(new Microsoft.Data.Sqlite.SqliteConnection($"Data Source={wfDbPath}"));
        }

        Microsoft.Data.Sqlite.SqliteConnection.ClearPool(new Microsoft.Data.Sqlite.SqliteConnection($"Data Source={boardDbPath}"));
    }

    // 行为: DirectorySnapshotWorkspaceProvider 与 SvnWorkspaceProvider 实现 IDisposable（不污染 IVcsWorkspaceProvider），Dispose 后立刻释放 Windows FileSystemWatcher 目录句柄，临时目录可立即删除
    [Fact]
    public async Task DirectoryAndSvnProviders_Dispose_ReleasesFileSystemWatcherHandlesImmediately()
    {
        // 架构契约：禁止让 IVcsWorkspaceProvider 继承 IDisposable
        Assert.False(typeof(IDisposable).IsAssignableFrom(typeof(IVcsWorkspaceProvider)));
        Assert.True(typeof(IDisposable).IsAssignableFrom(typeof(DirectorySnapshotWorkspaceProvider)));
        Assert.True(typeof(IDisposable).IsAssignableFrom(typeof(SvnWorkspaceProvider)));

        // 1. Directory InPlaceBackup 活跃 watcher 未调用 ReleaseIsolationAsync，直接 Dispose() 后应可立即删除目录
        string dirRepo = CreateSubDir("watcher-dir-repo");
        string dirData = CreateSubDir("watcher-dir-data");
        string dirWt = CreateSubDir("watcher-dir-wt");
        File.WriteAllText(Path.Combine(dirRepo, "a.txt"), "hello", Encoding.UTF8);

        BoardProjectConfig dirCfg = new()
        {
            RepositoryName = "WatcherDir",
            RepositoryRoot = dirRepo,
            DataDirectory = dirData,
            WorktreeRoot = dirWt,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        DirectorySnapshotWorkspaceProvider dirProvider = new(dirCfg);
        TaskItem dirTask = new() { Id = 301, Title = "Watcher Dir Task", AllowedScopes = ["a.txt"] };
        await dirProvider.IsolateAsync(dirTask, CancellationToken.None);
        dirProvider.Dispose();
        dirProvider.Dispose(); // 幂等

        Directory.Delete(dirRepo, recursive: true);
        Assert.False(Directory.Exists(dirRepo));

        // 2. SVN InPlaceBackup 活跃 watcher 未调用 ReleaseIsolationAsync，直接 Dispose() 后应可立即删除目录
        string svnRepo = CreateSubDir("watcher-svn-repo");
        string svnData = CreateSubDir("watcher-svn-data");
        string svnWt = CreateSubDir("watcher-svn-wt");
        File.WriteAllText(Path.Combine(svnRepo, "a.txt"), "hello", Encoding.UTF8);

        BoardProjectConfig svnCfg = new()
        {
            RepositoryName = "WatcherSvn",
            RepositoryRoot = svnRepo,
            DataDirectory = svnData,
            WorktreeRoot = svnWt,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        SvnWorkspaceProvider svnProvider = new(svnCfg, new FakeSvnRawBytesRunner(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase)));
        TaskItem svnTask = new() { Id = 302, Title = "Watcher Svn Task", AllowedScopes = ["a.txt"] };
        await svnProvider.IsolateAsync(svnTask, CancellationToken.None);
        svnProvider.Dispose();
        svnProvider.Dispose(); // 幂等

        Directory.Delete(svnRepo, recursive: true);
        Assert.False(Directory.Exists(svnRepo));
    }

    // 行为: IVcsWorkspaceProvider.PrepareCandidateAsync 传入 approvedExcludedExemptions 在 Git / SVN / Directory 全部 6 种模式下一致生效，无需任何向下转型
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task PrepareCandidateAsync_ApprovedExcludedExemptions_WorksAcrossAllSixVcsModes(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode mode)
    {
        string repoDir = CreateSubDir($"exempt-{vcsKind}-{mode}");
        string dataDir = CreateSubDir($"exempt-{vcsKind}-{mode}-data");
        string wtDir = CreateSubDir($"exempt-{vcsKind}-{mode}-wt");

        Directory.CreateDirectory(Path.Combine(repoDir, "Src", "Game"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Engine", "tests"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Engine", "src"));
        File.WriteAllText(Path.Combine(repoDir, "Src", "Game", "Feature.cs"), "v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Engine", "tests", "Fixture.cs"), "v0\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Engine", "src", "Core.cs"), "v0\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryName = $"Exempt-{vcsKind}-{mode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = mode,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AutoStageInScopeChangesOnVerifyOrSubmit = true
        };

        IVcsWorkspaceProvider provider;
        FakeSvnRawBytesRunner? fakeSvn = null;
        if (vcsKind == Enum_VcsKind.Git)
        {
            await InitGitRepoAsync(repoDir);
            await CommitAllAsync(repoDir, "init");
            provider = new GitVcsWorkspaceProvider(new GitWorkspaceManager(config, _runner), config, _runner);
        }
        else if (vcsKind == Enum_VcsKind.Svn)
        {
            fakeSvn = new FakeSvnRawBytesRunner(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase));
            provider = new SvnWorkspaceProvider(config, fakeSvn);
        }
        else
        {
            provider = new DirectorySnapshotWorkspaceProvider(config);
        }

        try
        {
            TaskItem task = new()
            {
                Id = 401,
                Title = "Exemption parity task",
                AllowedScopes = ["Src/Game/**", "Engine/tests/Fixture.cs"],
                ExcludedScopes = ["Engine/**"]
            };

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.BranchName = lease.BranchName;
            task.WorktreePath = lease.WorkspacePath;
            task.BaselineCommitHash = lease.BaselineId;

            File.WriteAllText(Path.Combine(lease.WorkspacePath, "Src", "Game", "Feature.cs"), "v1-game\n", Encoding.UTF8);
            File.WriteAllText(Path.Combine(lease.WorkspacePath, "Engine", "tests", "Fixture.cs"), "v1-fixture\n", Encoding.UTF8);
            if (fakeSvn is not null)
            {
                fakeSvn.StatusOutput = "M       Src/Game/Feature.cs\nM       Engine/tests/Fixture.cs\n";
            }

            // 1. 不传豁免 -> 严格拦截 EXCLUDED_SCOPE_FORBIDDEN
            GovernanceGateException blockedEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
                provider.PrepareCandidateAsync(
                    task,
                    "blocked without exemption",
                    task.AllowedScopes,
                    task.ExcludedScopes,
                    approvedExcludedExemptions: null,
                    CancellationToken.None));
            Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", blockedEx.Code);

            // 2. 传入精确豁免路径 -> 通过接口直接放行（Git 自动暂存提交，SVN/Directory 通过门禁返回 NoOp）
            VcsPrepareCandidateResult exemptedRes = await provider.PrepareCandidateAsync(
                task,
                "allow exempted test fixture",
                task.AllowedScopes,
                task.ExcludedScopes,
                approvedExcludedExemptions: ["Engine/tests/Fixture.cs"],
                CancellationToken.None);
            if (vcsKind == Enum_VcsKind.Git)
            {
                Assert.True(exemptedRes.AutoCommitted);
                Assert.Contains("Engine/tests/Fixture.cs", exemptedRes.StagedPaths);
            }
            else
            {
                Assert.Equal(VcsPrepareCandidateResult.NoOp, exemptedRes);
            }

            // 3. 未获豁免的黑名单生产文件改动 -> 即使带了其他豁免仍严格拦截
            File.WriteAllText(Path.Combine(lease.WorkspacePath, "Engine", "src", "Core.cs"), "v1-illegal\n", Encoding.UTF8);
            if (fakeSvn is not null)
            {
                fakeSvn.StatusOutput = "M       Src/Game/Feature.cs\nM       Engine/tests/Fixture.cs\nM       Engine/src/Core.cs\n";
            }

            GovernanceGateException stillBlockedEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
                provider.PrepareCandidateAsync(
                    task,
                    "still blocked prod file",
                    task.AllowedScopes,
                    task.ExcludedScopes,
                    approvedExcludedExemptions: ["Engine/tests/Fixture.cs"],
                    CancellationToken.None));
            Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", stillBlockedEx.Code);
            Assert.Contains("Engine/src/Core.cs", stillBlockedEx.ExcludedViolations);

            task.Status = Enum_TaskStatus.Cancelled;
            await provider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
        }
        finally
        {
            (provider as IDisposable)?.Dispose();
        }
    }

    // 行为: SmartTestStepExpander.CollectChangedPathsAsync 统一优先走 IVcsWorkspaceProvider.ListChangedPathsAsync，且 Git 路径与回退路径均严格遵循 task.BaseBranchOverride
    [Fact]
    public async Task SmartTestStepExpander_CollectChangedPathsAsync_HonorsBaseBranchOverride_WithAndWithoutVcsProvider()
    {
        string repoDir = CreateSubDir("smarttest-base-override");
        string dataDir = CreateSubDir("smarttest-base-override-data");
        string wtDir = CreateSubDir("smarttest-base-override-wt");

        await InitGitRepoAsync(repoDir);
        File.WriteAllText(Path.Combine(repoDir, "common.txt"), "v0\n", Encoding.UTF8);
        await CommitAllAsync(repoDir, "init main");

        // 创建 release/v2 分支并提交仅属于 release/v2 的改动
        await RunGitAsync(repoDir, ["checkout", "-b", "release/v2"]);
        File.WriteAllText(Path.Combine(repoDir, "release_only.cs"), "class ReleaseOnly {}\n", Encoding.UTF8);
        await CommitAllAsync(repoDir, "release/v2 base commit");
        await RunGitAsync(repoDir, ["checkout", "main"]);

        BoardProjectConfig config = new()
        {
            RepositoryName = "SmartTestOverride",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        GitWorkspaceManager git = new(config, _runner);
        GitVcsWorkspaceProvider vcs = new(git, config, _runner);

        TaskItem task = new()
        {
            Id = 501,
            Title = "Feature on release/v2",
            BaseBranchOverride = "release/v2"
        };
        VcsWorkspaceLease lease = await vcs.IsolateAsync(task, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        File.WriteAllText(Path.Combine(lease.WorkspacePath, "feature_change.cs"), "class Feature {}\n", Encoding.UTF8);
        await RunGitAsync(lease.WorkspacePath, ["add", "feature_change.cs"]);
        await RunGitAsync(lease.WorkspacePath, ["commit", "-m", "feat: task change"]);

        // 1. 通过 IVcsWorkspaceProvider 路径收集
        IReadOnlyList<string> viaVcs = await SmartTestStepExpander.CollectChangedPathsAsync(
            lease.WorkspacePath,
            config,
            _runner,
            CancellationToken.None,
            vcs,
            task);
        Assert.Contains("feature_change.cs", viaVcs);
        Assert.DoesNotContain("release_only.cs", viaVcs);

        // 2. 通过无 vcsProvider 回退 Git 路径收集（同样严格遵循 task.BaseBranchOverride）
        IReadOnlyList<string> viaFallback = await SmartTestStepExpander.CollectChangedPathsAsync(
            lease.WorkspacePath,
            config,
            _runner,
            CancellationToken.None,
            vcsProvider: null,
            task: task);
        Assert.Contains("feature_change.cs", viaFallback);
        Assert.DoesNotContain("release_only.cs", viaFallback);

        task.Status = Enum_TaskStatus.Cancelled;
        await vcs.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
    }

    // 行为: 统一重基/校验/推送重试管线在 3 种 Git 合并路径（Worktree RebaseVerifyAndMerge、Worktree MergeBranchForwardOnly 跨分支、InPlaceBackup RebaseVerifyAndMerge）均保持完全等价行为与非快进自动重试
    [Fact]
    public async Task UnifiedGitRebaseVerifyPushPipeline_AllThreePaths_SucceedWithNonFastForwardRetry()
    {
        // 创建 bare 远端 + 本地工作仓
        string remoteDir = CreateSubDir("merge-pipe-remote.git");
        await RunGitAsync(remoteDir, ["init", "--bare", "-b", "main"]);

        string seedDir = CreateSubDir("merge-pipe-seed");
        await InitGitRepoAsync(seedDir);
        File.WriteAllText(Path.Combine(seedDir, "base.txt"), "base\n", Encoding.UTF8);
        await CommitAllAsync(seedDir, "init");
        await RunGitAsync(seedDir, ["remote", "add", "origin", remoteDir]);
        await RunGitAsync(seedDir, ["push", "-u", "origin", "main"]);
        await RunGitAsync(seedDir, ["checkout", "-b", "release/target"]);
        File.WriteAllText(Path.Combine(seedDir, "release.txt"), "r0\n", Encoding.UTF8);
        await CommitAllAsync(seedDir, "init release/target");
        await RunGitAsync(seedDir, ["push", "-u", "origin", "release/target"]);
        await RunGitAsync(seedDir, ["checkout", "main"]);

        // 克隆一份独立本地仓用于测试 3 条路径
        string repoDir = CreateSubDir("merge-pipe-local");
        await RunGitAsync(_rootDir, ["clone", "-b", "main", remoteDir, repoDir]);
        await RunGitAsync(repoDir, ["config", "core.autocrlf", "false"]);
        await RunGitAsync(repoDir, ["config", "user.name", "Tester"]);
        await RunGitAsync(repoDir, ["config", "user.email", "tester@example.com"]);
        await RunGitAsync(repoDir, ["checkout", "-B", "main", "origin/main"]);

        string dataDir = CreateSubDir("merge-pipe-data");
        string wtDir = CreateSubDir("merge-pipe-wt");
        BoardProjectConfig config = new()
        {
            RepositoryName = "MergePipeRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            MaxAutoRebaseOnPushRejected = 3
        };

        GitWorkspaceManager git = new(config, _runner)
        {
            PushRejectedDelayAsync = (_, _) => Task.CompletedTask
        };

        // --- 路径 1：Worktree RebaseVerifyAndMergeAsync ---
        WorktreeLease lease1 = await git.CreateTaskWorktreeAsync(601, CancellationToken.None);
        TaskItem t1 = new()
        {
            Id = 601,
            Title = "Worktree merge",
            BranchName = lease1.BranchName,
            WorktreePath = lease1.WorktreePath,
            BaselineCommitHash = lease1.BaseCommitHash
        };
        File.WriteAllText(Path.Combine(lease1.WorktreePath, "path1.txt"), "p1\n", Encoding.UTF8);
        await RunGitAsync(lease1.WorktreePath, ["add", "path1.txt"]);
        await RunGitAsync(lease1.WorktreePath, ["commit", "-m", "feat: path1"]);

        // 模拟远端 main 并发推进（不冲突文件）
        File.WriteAllText(Path.Combine(seedDir, "upstream1.txt"), "u1\n", Encoding.UTF8);
        await CommitAllAsync(seedDir, "upstream1");
        await RunGitAsync(seedDir, ["push", "origin", "main"]);

        MergeExecutionResult res1 = await git.RebaseVerifyAndMergeAsync(t1, CancellationToken.None);
        Assert.True(res1.Succeeded, res1.FailureReason);
        Assert.True(res1.PushedToRemote);
        Assert.True(res1.DeliveredFiles.ContainsKey("path1.txt"));
        await git.RemoveTaskWorktreeAsync(t1.Id, t1.BranchName, t1.WorktreePath, deleteBranch: true, treatAsDelivered: true, CancellationToken.None);

        // --- 路径 2：Worktree MergeBranchForwardOnlyAsync（跨分支 main -> release/target） ---
        WorktreeLease lease2 = await git.CreateTaskWorktreeAsync(602, CancellationToken.None);
        TaskItem t2 = new()
        {
            Id = 602,
            Title = "Forward-only cross branch merge",
            BranchName = lease2.BranchName,
            WorktreePath = lease2.WorktreePath,
            BaselineCommitHash = lease2.BaseCommitHash
        };
        File.WriteAllText(Path.Combine(lease2.WorktreePath, "path2.txt"), "p2\n", Encoding.UTF8);
        await RunGitAsync(lease2.WorktreePath, ["add", "path2.txt"]);
        await RunGitAsync(lease2.WorktreePath, ["commit", "-m", "feat: path2"]);

        VcsBranchPublishResult res2 = await git.MergeBranchForwardOnlyAsync(
            t2,
            "release/target",
            expectedSubmittedCandidate: null,
            preCommitGuard: null,
            CancellationToken.None);
        Assert.True(res2.Succeeded, res2.FailureReason);
        Assert.True(res2.PushedToRemote);
        Assert.Equal("release/target", res2.TargetBranch);
        await git.RemoveTaskWorktreeAsync(t2.Id, t2.BranchName, t2.WorktreePath, deleteBranch: true, treatAsDelivered: true, CancellationToken.None);

        // --- 路径 3：InPlaceBackup RebaseVerifyAndMergeInPlaceAsync（含并发远端推进） ---
        WorktreeLease lease3 = await git.CreateInPlaceTaskWorktreeAsync(603, CancellationToken.None);
        TaskItem t3 = new()
        {
            Id = 603,
            Title = "InPlace merge",
            BranchName = lease3.BranchName,
            WorktreePath = lease3.WorktreePath,
            BaselineCommitHash = lease3.BaseCommitHash
        };
        File.WriteAllText(Path.Combine(repoDir, "path3.txt"), "p3\n", Encoding.UTF8);
        await RunGitAsync(repoDir, ["add", "path3.txt"]);
        await RunGitAsync(repoDir, ["commit", "-m", "feat: path3"]);

        // 再次推进远端 main 触发自动重变基
        await RunGitAsync(seedDir, ["pull", "--rebase", "origin", "main"]);
        File.WriteAllText(Path.Combine(seedDir, "upstream3.txt"), "u3\n", Encoding.UTF8);
        await CommitAllAsync(seedDir, "upstream3");
        await RunGitAsync(seedDir, ["push", "origin", "main"]);

        MergeExecutionResult res3 = await git.RebaseVerifyAndMergeAsync(t3, CancellationToken.None);
        Assert.True(res3.Succeeded, res3.FailureReason);
        Assert.True(res3.PushedToRemote);
        Assert.True(res3.DeliveredFiles.ContainsKey("path3.txt"));
        await git.RemoveTaskWorktreeAsync(t3.Id, t3.BranchName, t3.WorktreePath, deleteBranch: true, treatAsDelivered: true, CancellationToken.None);
    }

    private (TaskBoardService Board, GitWorkspaceManager Git, GitVcsWorkspaceProvider Vcs, TaskSessionArchiveService Archive) BuildArchiveStack(
        string repoDir,
        string dataDir,
        string wtDir,
        bool passVcsProviderToArchive)
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "ArchiveInPlaceRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        GitWorkspaceManager git = new(config, _runner, boardService: board);
        GitVcsWorkspaceProvider vcs = new(git, config, _runner);
        TaskSessionArchiveService archive = new(
            board,
            new HarnessAdapterRegistry([]),
            NullLogger<TaskSessionArchiveService>.Instance,
            gitManager: git,
            vcsProvider: passVcsProviderToArchive ? vcs : null);
        return (board, git, vcs, archive);
    }

    private string CreateSubDir(string name)
    {
        string path = Path.Combine(_rootDir, name);
        Directory.CreateDirectory(path);
        return path;
    }

    private async Task InitGitRepoAsync(string dir)
    {
        await RunGitAsync(dir, ["init", "-b", "main"]);
        await RunGitAsync(dir, ["config", "user.name", "Tester"]);
        await RunGitAsync(dir, ["config", "user.email", "tester@example.com"]);
        await RunGitAsync(dir, ["config", "core.autocrlf", "false"]);
    }

    private async Task CommitAllAsync(string dir, string message)
    {
        await RunGitAsync(dir, ["add", "-A"]);
        await RunGitAsync(dir, ["commit", "-m", message]);
    }

    private async Task<CommandExecutionResult> RunGitAsync(string dir, IReadOnlyList<string> args)
    {
        CommandExecutionResult res = await _runner.RunAsync("git", args, dir, TimeSpan.FromSeconds(30), CancellationToken.None);
        if (!res.Succeeded)
        {
            throw new InvalidOperationException($"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
        }
        return res;
    }

    private sealed class FakeSvnRawBytesRunner : IProcessRunner
    {
        private readonly Dictionary<string, byte[]> _baseFiles;

        public FakeSvnRawBytesRunner(Dictionary<string, byte[]> baseFiles)
        {
            _baseFiles = baseFiles;
        }

        public string StatusOutput { get; set; } = string.Empty;
        public int StatusExitCode { get; set; }
        public int RawCatCallCount { get; private set; }
        public List<string[]> StatusArgHistory { get; } = [];
        public Func<IReadOnlyList<string>, CommandExecutionResult>? StatusHandler { get; set; }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (arguments.Count > 0 && string.Equals(arguments[0], "info", StringComparison.OrdinalIgnoreCase))
            {
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 0,
                    StandardOutput = "Revision: 42\n"
                });
            }

            if (arguments.Count > 0 && string.Equals(arguments[0], "status", StringComparison.OrdinalIgnoreCase))
            {
                StatusArgHistory.Add([.. arguments]);
                if (StatusHandler is not null)
                {
                    return Task.FromResult(StatusHandler(arguments));
                }

                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = StatusExitCode,
                    StandardOutput = StatusOutput
                });
            }

            if (arguments.Count > 0 && string.Equals(arguments[0], "export", StringComparison.OrdinalIgnoreCase))
            {
                // 触发回退至 DirectorySnapshot 隔离拷贝路径，覆盖 SVN Isolated 基线导出
                return Task.FromResult(new CommandExecutionResult
                {
                    ExitCode = 1,
                    StandardError = "simulated export fallback"
                });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0 });
        }

        public Task<RawCommandExecutionResult> RunRawBytesAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            if (arguments.Count >= 4 &&
                string.Equals(arguments[0], "cat", StringComparison.OrdinalIgnoreCase) &&
                string.Equals(arguments[1], "-r", StringComparison.OrdinalIgnoreCase) &&
                string.Equals(arguments[2], "BASE", StringComparison.OrdinalIgnoreCase))
            {
                RawCatCallCount++;
                string target = arguments[3].TrimEnd('@').Replace('\\', '/');
                if (_baseFiles.TryGetValue(target, out byte[]? bytes))
                {
                    return Task.FromResult(new RawCommandExecutionResult
                    {
                        ExitCode = 0,
                        StandardOutputBytes = [.. bytes]
                    });
                }

                return Task.FromResult(new RawCommandExecutionResult
                {
                    ExitCode = 1,
                    StandardError = $"not found: {target}"
                });
            }

            return Task.FromResult(new RawCommandExecutionResult { ExitCode = 0, StandardOutputBytes = [] });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0 });
    }

    private sealed class DirtyStubVcsProvider(VcsCapabilities capabilities, string workDir) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => capabilities;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("base-1");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { WorkspacePath = workDir, BaselineId = "base-1" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["src/dirty.cs"], StringComparer.OrdinalIgnoreCase));
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-1",
                Fingerprint = "fp-dirty",
                IsClean = false,
                DirtyFiles = ["src/dirty.cs"],
                ChangedPaths = new HashSet<string>(["src/dirty.cs"], StringComparer.OrdinalIgnoreCase)
            });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) => Task.FromResult(new VcsApplyResult { Succeeded = true });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(false);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class NoOpWordingHarnessAdapter : IHarnessAdapter
    {
        public string Name => "noop-wording";
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public string BuildSessionOpenHint(string sessionId) => sessionId;
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "s-1", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }
}
