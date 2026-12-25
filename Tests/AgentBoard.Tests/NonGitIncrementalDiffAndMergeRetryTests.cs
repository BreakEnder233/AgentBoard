using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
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
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class NonGitIncrementalDiffAndMergeRetryTests : IDisposable
{
    private readonly string _tempRoot;

    public NonGitIncrementalDiffAndMergeRetryTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-nongit-diff-{Guid.NewGuid():N}");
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
            // ignore temp cleanup errors
        }
    }

    // 行为: VcsTextDiffBuilder 精确计算纯新增/局部修改/删除/大文件回退增量行，并生成跳过二进制且严格按 UTF-8 截断的 Unified Diff
    [Fact]
    public void VcsTextDiffBuilder_AddedLines_And_BoundedUnifiedDiff_HandleAllCases()
    {
        // 1) 纯新增（baseline == null）
        IReadOnlyList<string> pureAdded = VcsTextDiffBuilder.ComputeAddedLines(null, "line1\nline2\nline3\n");
        Assert.Equal(["line1", "line2", "line3"], pureAdded);

        // 2) 400 行文件中局部修改 2 行 -> 仅计 2 行新增
        string original400 = BuildLargeTestFileContent(testMethodCount: 20, paddingLinesPerMethod: 18, assertionSuffix: "v1");
        string edited400 = original400
            .Replace("Assert.Equal(\"v1-0\", actual0);", "Assert.Equal(\"v2-0\", actual0);", StringComparison.Ordinal)
            .Replace("Assert.Equal(\"v1-15\", actual15);", "Assert.Equal(\"v2-15\", actual15);", StringComparison.Ordinal);

        IReadOnlyList<string> localAdded = VcsTextDiffBuilder.ComputeAddedLines(original400, edited400);
        Assert.Equal(2, localAdded.Count);
        Assert.Contains("Assert.Equal(\"v2-0\", actual0);", localAdded[0]);
        Assert.Contains("Assert.Equal(\"v2-15\", actual15);", localAdded[1]);

        // 3) 纯删除（candidate == null）
        Assert.Empty(VcsTextDiffBuilder.ComputeAddedLines("a\nb\n", null));

        // 4) 超过 Myers 编辑距离上限（> 2048）的安全回退：不得把未改动既有行计入新增
        List<string> hugeBaseLines = [];
        List<string> hugeCandLines = [];
        for (int i = 0; i < 3000; i++)
        {
            string stable = $"stable-line-{i}";
            hugeBaseLines.Add(stable);
            hugeCandLines.Add(stable);
            if (i < 1500)
            {
                hugeBaseLines.Add($"old-only-{i}");
                hugeCandLines.Add($"new-only-{i}");
            }
        }

        IReadOnlyList<string> hugeAdded = VcsTextDiffBuilder.ComputeAddedLines(
            string.Join('\n', hugeBaseLines),
            string.Join('\n', hugeCandLines));
        Assert.Equal(1500, hugeAdded.Count);
        Assert.All(hugeAdded, line => Assert.StartsWith("new-only-", line, StringComparison.Ordinal));

        // 5) Unified Diff：修改、新增、删除 + 跳过二进制/NUL 字节
        Assert.False(VcsTextDiffBuilder.TryDecodeUtf8Text([0x89, 0x50, 0x4E, 0x47, 0x00, 0x01], out _));
        Assert.True(VcsTextDiffBuilder.TryDecodeUtf8Text(Encoding.UTF8.GetBytes("hello\n"), out string? decoded));
        Assert.Equal("hello\n", decoded);

        string diff = VcsTextDiffBuilder.BuildBoundedUnifiedDiff(
            [
                ("src/mod.txt", "a\nb\nc\nd\ne\n", "a\nb\nC_NEW\nd\ne\n", VcsFileChangeKind.Modified),
                ("src/add.txt", null, "first\nsecond\n", VcsFileChangeKind.Added),
                ("src/del.txt", "bye1\nbye2\n", null, VcsFileChangeKind.Deleted),
                ("assets/logo.bin", null, "PNG\0BINARY_SECRET_DATA", VcsFileChangeKind.Added)
            ],
            maxBytes: 16 * 1024);

        Assert.Contains("--- a/src/mod.txt", diff);
        Assert.Contains("+++ b/src/mod.txt", diff);
        Assert.Contains("-c", diff);
        Assert.Contains("+C_NEW", diff);
        Assert.Contains("--- /dev/null", diff);
        Assert.Contains("+++ b/src/add.txt", diff);
        Assert.Contains("+first", diff);
        Assert.Contains("--- a/src/del.txt", diff);
        Assert.Contains("+++ /dev/null", diff);
        Assert.Contains("-bye1", diff);
        Assert.DoesNotContain("logo.bin", diff);
        Assert.DoesNotContain("BINARY_SECRET_DATA", diff);
        Assert.DoesNotContain('\0', diff);

        // 6) UTF-8 严格字节截断（含多字节中文字符，禁止产生 U+FFFD 乱码）
        string chineseContent = string.Join('\n', Enumerable.Range(1, 80).Select(i => $"第{i}行中文测试数据_载荷内容"));
        const int maxBytes = 180;
        string truncated = VcsTextDiffBuilder.BuildBoundedUnifiedDiff(
            [("docs/cn.txt", null, chineseContent, VcsFileChangeKind.Added)],
            maxBytes: maxBytes);

        Assert.True(Encoding.UTF8.GetByteCount(truncated) <= maxBytes);
        Assert.Contains("truncated", truncated, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain('\uFFFD', truncated);
    }

    // 行为: TestDiffGuardEvaluator 在 Directory（Isolated 与 InPlaceBackup）模式下修改 400 行旧测试文件的 2 行断言仅计 2 行新增且不误触发 TEST_SCALE_POLICY_VIOLATION
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task TestDiffGuardEvaluator_DirectoryIsolatedAndInPlace_CountsIncrementalLinesOnly(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = Path.Combine(_tempRoot, $"dir-{isolationMode}-repo");
        string dataDir = Path.Combine(_tempRoot, $"dir-{isolationMode}-data");
        string wtRoot = Path.Combine(_tempRoot, $"dir-{isolationMode}-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "Tests"));

        string bigTestFile = BuildLargeTestFileContent(testMethodCount: 20, paddingLinesPerMethod: 18, assertionSuffix: "orig");
        string relPath = "Tests/BigLegacyTests.cs";
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Tests", "BigLegacyTests.cs"), bigTestFile, Encoding.UTF8);

        BoardProjectConfig cfg = new()
        {
            RepositoryName = $"DirScale-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = isolationMode,
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireTestBeforeSubmit = false,
            VerifyScalePolicy = new VerifyScalePolicyConfig
            {
                Enabled = true,
                BlockOnViolation = true,
                MaxAddedTestLines = 10,
                MaxAddedTestMethods = 2,
                MaxTotalAddedTestFiles = 1
            }
        };

        string dbPath = Path.Combine(_tempRoot, $"dir-{isolationMode}.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider vcs = new(cfg);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = $"目录增量体量门禁-{isolationMode}",
            AutoMerge = true,
            AllowedScopes = [relPath],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await vcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "dev-sess", task.Title, branchName: null, worktreePath: lease.WorkspacePath);
        TaskItem runningTask = board.GetTaskDetail(task.Id)!.Task;

        // 仅修改 400+ 行旧测试中的 2 行断言
        string editedBigTestFile = bigTestFile
            .Replace("Assert.Equal(\"orig-1\", actual1);", "Assert.Equal(\"updated-1\", actual1);", StringComparison.Ordinal)
            .Replace("Assert.Equal(\"orig-12\", actual12);", "Assert.Equal(\"updated-12\", actual12);", StringComparison.Ordinal);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Tests", "BigLegacyTests.cs"), editedBigTestFile, Encoding.UTF8);

        VcsCandidateSnapshot snap = await vcs.CaptureCandidateAsync(runningTask, CancellationToken.None);
        TestDiffGuardResult guard = await TestDiffGuardEvaluator.EvaluateAsync(
            runningTask.WorktreePath!,
            snap.BaselineId,
            snap.Files,
            cfg.VerifyScalePolicy,
            activeWaiver: null,
            new StubProcessRunner((_, _, _) => new CommandExecutionResult { ExitCode = 1 }),
            supportsGitDiff: false,
            vcsProvider: vcs,
            task: runningTask,
            cancellationToken: CancellationToken.None);

        Assert.True(guard.Passed, string.Join("；", guard.Violations));
        Assert.Equal(2, guard.AddedTestLines);
        Assert.Equal(0, guard.AddedTestMethods);

        // 端到端通过 TaskExecutionCoordinator.SubmitTaskDeliverableAsync：不应误抛 TEST_SCALE_POLICY_VIOLATION
        TaskExecutionCoordinator coord = new(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            governanceService: gov,
            processRunner: new StubProcessRunner((_, _, _) => new CommandExecutionResult { ExitCode = 1 }));

        await coord.SubmitTaskDeliverableAsync(task.Id, "2-line test assertion update", CancellationToken.None, skipTestCheck: true);
        Assert.Equal(Enum_TaskStatus.MergeQueued, board.GetTaskDetail(task.Id)!.Task.Status);

        await vcs.ReleaseIsolationAsync(runningTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: TestDiffGuardEvaluator 在 SVN（Isolated 与 InPlaceBackup）模式下修改 400 行旧测试的 2 行断言仅计 2 行新增且精准拦截真实超限新增测试方法
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task TestDiffGuardEvaluator_SvnIsolatedAndInPlace_CountsIncrementalLinesOnly(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = Path.Combine(_tempRoot, $"svn-{isolationMode}-repo");
        string dataDir = Path.Combine(_tempRoot, $"svn-{isolationMode}-data");
        string wtRoot = Path.Combine(_tempRoot, $"svn-{isolationMode}-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, ".svn"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Tests"));

        string bigTestFile = BuildLargeTestFileContent(testMethodCount: 20, paddingLinesPerMethod: 18, assertionSuffix: "svn1");
        string relPath = "Tests/SvnLegacyTests.cs";
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Tests", "SvnLegacyTests.cs"), bigTestFile, Encoding.UTF8);

        StubProcessRunner fakeSvn = new((_, args, _) =>
        {
            if (args.Count >= 1 && args[0] == "info")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "Revision: 108\n" };
            }

            if (args.Count >= 1 && args[0] == "status")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty };
            }

            if (args.Count >= 4 && args[0] == "cat" && args[1] == "-r" && args[2] == "BASE")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = bigTestFile };
            }

            return new CommandExecutionResult { ExitCode = 1, StandardError = "stub svn unsupported command" };
        });

        BoardProjectConfig cfg = new()
        {
            RepositoryName = $"SvnScale-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = isolationMode,
            VerifyScalePolicy = new VerifyScalePolicyConfig
            {
                Enabled = true,
                BlockOnViolation = true,
                MaxAddedTestLines = 10,
                MaxAddedTestMethods = 2,
                MaxTotalAddedTestFiles = 1
            }
        };

        SvnWorkspaceProvider svnProvider = new(cfg, fakeSvn, NullLogger<SvnWorkspaceProvider>.Instance);
        TaskItem task = new()
        {
            Id = isolationMode == Enum_WorkspaceIsolationMode.Isolated ? 31 : 32,
            Title = $"svn-scale-{isolationMode}",
            AllowedScopes = [relPath]
        };

        VcsWorkspaceLease lease = await svnProvider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;

        string edited = bigTestFile
            .Replace("Assert.Equal(\"svn1-2\", actual2);", "Assert.Equal(\"svn2-2\", actual2);", StringComparison.Ordinal)
            .Replace("Assert.Equal(\"svn1-18\", actual18);", "Assert.Equal(\"svn2-18\", actual18);", StringComparison.Ordinal);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Tests", "SvnLegacyTests.cs"), edited, Encoding.UTF8);

        VcsCandidateSnapshot snap = await svnProvider.CaptureCandidateAsync(task, CancellationToken.None);
        TestDiffGuardResult passGuard = await TestDiffGuardEvaluator.EvaluateAsync(
            task.WorktreePath,
            snap.BaselineId,
            snap.Files,
            cfg.VerifyScalePolicy,
            activeWaiver: null,
            fakeSvn,
            supportsGitDiff: false,
            vcsProvider: svnProvider,
            task: task,
            cancellationToken: CancellationToken.None);

        Assert.True(passGuard.Passed, string.Join("；", passGuard.Violations));
        Assert.Equal(2, passGuard.AddedTestLines);
        Assert.Equal(0, passGuard.AddedTestMethods);

        // 若再真实新增 3 个 [Fact] 方法，应被精确拦截（AddedTestMethods == 3，总新增 5 行）
        string bloated = edited + "[Fact] public void Extra1() {}\n[Fact] public void Extra2() {}\n[Fact] public void Extra3() {}\n";
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Tests", "SvnLegacyTests.cs"), bloated, Encoding.UTF8);
        VcsCandidateSnapshot bloatedSnap = await svnProvider.CaptureCandidateAsync(task, CancellationToken.None);

        TestDiffGuardResult failGuard = await TestDiffGuardEvaluator.EvaluateAsync(
            task.WorktreePath,
            bloatedSnap.BaselineId,
            bloatedSnap.Files,
            cfg.VerifyScalePolicy,
            activeWaiver: null,
            fakeSvn,
            supportsGitDiff: false,
            vcsProvider: svnProvider,
            task: task,
            cancellationToken: CancellationToken.None);

        Assert.False(failGuard.Passed);
        Assert.Equal(3, failGuard.AddedTestMethods);
        Assert.Equal(5, failGuard.AddedTestLines);

        await svnProvider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
    }

    // 行为: IndependentDiffReviewService 在非 Git 仓库下审查 Prompt 包含新增/修改/删除文件的真实 Unified Diff 且跳过二进制文件
    [Fact]
    public async Task IndependentDiffReviewService_NonGitRepository_IncludesRealUnifiedDiffInPrompt()
    {
        string repoDir = Path.Combine(_tempRoot, "rev-dir-repo");
        Directory.CreateDirectory(repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "keep.cs"), "line1\noldValue();\nline3\n", Encoding.UTF8);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "obsolete.cs"), "toBeRemoved();\n", Encoding.UTF8);

        string dbPath = Path.Combine(_tempRoot, "rev-dir.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardProjectConfig cfg = new()
        {
            RepositoryName = "NonGitDiffReview",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempRoot, "rev-dir-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "rev-dir-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = "capture-rev",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "capture-rev",
                PollIntervalMs = 20,
                TimeoutSeconds = 5,
                MaxDiffBytes = 16 * 1024,
                RequirePassedVerdict = true
            }
        };

        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);

        CapturingReviewAdapter reviewAdapter = new("capture-rev", gov);
        HarnessAdapterRegistry registry = new([reviewAdapter]);
        IndependentDiffReviewService reviewSvc = new(
            board,
            registry,
            dirVcs,
            new StubProcessRunner((_, _, _) => new CommandExecutionResult { ExitCode = 1 }),
            gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "非Git独立审查Diff测试",
            AutoMerge = true,
            AllowedScopes = ["keep.cs", "obsolete.cs", "added.cs", "binary.dat"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "dev-1", task.Title, branchName: null, worktreePath: lease.WorkspacePath);

        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "keep.cs"), "line1\nnewValue();\nline3\n", Encoding.UTF8);
        File.Delete(Path.Combine(lease.WorkspacePath, "obsolete.cs"));
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "added.cs"), "public class Added {}\n", Encoding.UTF8);
        await File.WriteAllBytesAsync(Path.Combine(lease.WorkspacePath, "binary.dat"), [0x00, 0x01, 0x02, 0x41, 0x42]);

        TaskItem runningTask = board.GetTaskDetail(task.Id)!.Task;
        VcsCandidateSnapshot snap = await dirVcs.CaptureCandidateAsync(runningTask, CancellationToken.None);
        reviewAdapter.ExpectedFingerprint = snap.Fingerprint;
        IndependentDiffReviewResult result = await reviewSvc.ReviewCandidateAsync(runningTask, snap, CancellationToken.None);

        Assert.True(result.Passed);
        Assert.NotNull(reviewAdapter.LastLaunchRequest);
        string prompt = reviewAdapter.LastLaunchRequest!.Prompt;
        Assert.Contains("```diff", prompt);
        Assert.Contains("--- a/keep.cs", prompt);
        Assert.Contains("+++ b/keep.cs", prompt);
        Assert.Contains("-oldValue();", prompt);
        Assert.Contains("+newValue();", prompt);
        Assert.Contains("--- /dev/null", prompt);
        Assert.Contains("+++ b/added.cs", prompt);
        Assert.Contains("+public class Added {}", prompt);
        Assert.Contains("--- a/obsolete.cs", prompt);
        Assert.Contains("+++ /dev/null", prompt);
        Assert.Contains("-toBeRemoved();", prompt);
        Assert.DoesNotContain('\0', prompt);

        await dirVcs.ReleaseIsolationAsync(runningTask, deleteBranch: false, CancellationToken.None);
    }

    // 行为: MergeRetryCoordinator 拉起 Fix 会话前自动中止原活跃会话、补传 PromptTempDirectory 且全程受 in-flight 回调保护（含取消异常容错）
    [Fact]
    public async Task MergeRetryCoordinator_CancelsPreviousSession_SetsPromptTempDir_AndProtectsInFlight()
    {
        string repoDir = Path.Combine(_tempRoot, "retry-repo");
        string dataDir = Path.Combine(_tempRoot, "retry-data");
        Directory.CreateDirectory(repoDir);

        string dbPath = Path.Combine(_tempRoot, "retry.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardProjectConfig cfg = new()
        {
            RepositoryName = "MergeRetryRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            DefaultAdapter = "retry-adapter",
            PreferFreshFixSessionOnMergeFailure = true,
            AutoLaunchFixSessionOnMergeFallback = true,
            MergeRetryOriginalSessionGraceSeconds = 0,
            MergeRetryOriginalSessionIdleConfirmSeconds = 0,
            MergeRetryOriginalSessionMaxWaitSeconds = 0
        };

        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage);

        HashSet<long> inFlightTasks = [];
        List<string> events = [];
        bool inFlightDuringCancel = false;
        bool inFlightDuringLaunch = false;

        RecordingFixAdapter adapter = new(
            "retry-adapter",
            onCancel: sid =>
            {
                events.Add($"cancel:{sid}");
                inFlightDuringCancel = inFlightTasks.Count > 0;
            },
            onLaunch: req =>
            {
                events.Add($"launch:{req.SessionTitle}");
                inFlightDuringLaunch = inFlightTasks.Contains(req.Task.Id);
            });

        HarnessAdapterRegistry registry = new([adapter]);
        MergeWaitHub waitHub = new(board, notifier);
        MergeRetryCoordinator retryCoord = new(
            board,
            registry,
            waitHub,
            messageService: null,
            NullLogger.Instance,
            onEnterInFlight: id =>
            {
                inFlightTasks.Add(id);
                events.Add($"enter:{id}");
            },
            onExitInFlight: id =>
            {
                inFlightTasks.Remove(id);
                events.Add($"exit:{id}");
            });

        // 1) 直接拉起 Fix 会话（PreferFreshFixSessionOnMergeFailure = true）：先 enter -> launch 新会话（瞬时失败保护原会话）-> cancel 旧会话 -> exit
        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "合并重试清理旧会话",
            AdapterName = "retry-adapter",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        board.BindExecutionContext(task.Id, "old-live-session-1", "[#1][Dev]", "task/t-1", repoDir);
        board.MarkSubmittedForMerge(task.Id, "ready");
        MergeRetryOutcome retryOutcome = board.MarkMergeRetryNeededWithOutcome(
            task.Id,
            "compile failed",
            outputLog: null,
            Enum_MergeFailureKind.VerifyFailed,
            baseHeadHash: null);

        await retryCoord.HandleRetryableFailureAsync(retryOutcome, "compile failed", "please fix build", CancellationToken.None);

        Assert.True(inFlightDuringCancel);
        Assert.True(inFlightDuringLaunch);
        Assert.Empty(inFlightTasks);
        Assert.Equal(4, events.Count);
        Assert.Equal($"enter:{task.Id}", events[0]);
        Assert.StartsWith("launch:[#", events[1]);
        Assert.Equal("cancel:old-live-session-1", events[2]);
        Assert.Equal($"exit:{task.Id}", events[3]);
        Assert.NotNull(adapter.LastLaunchRequest);
        Assert.Equal(
            Path.GetFullPath(board.Storage.GetTaskStorageDir(task.Id, createIfMissing: false)),
            Path.GetFullPath(adapter.LastLaunchRequest!.PromptTempDirectory!));
        Assert.Equal("fix-session-1", board.GetTaskDetail(task.Id)!.Task.SessionId);

        // 2) 取消旧会话抛异常时，仍应继续拉起新 Fix 会话且保证 exit in-flight 释放
        events.Clear();
        adapter.ThrowOnCancel = true;
        cfg.PreferFreshFixSessionOnMergeFailure = false;
        board.MarkSubmittedForMerge(task.Id, "ready-2");
        MergeRetryOutcome retryOutcome2 = board.MarkMergeRetryNeededWithOutcome(
            task.Id,
            "test failed",
            outputLog: null,
            Enum_MergeFailureKind.VerifyFailed,
            baseHeadHash: null);
        await retryCoord.HandleRetryableFailureAsync(retryOutcome2, "test failed", "please fix test", CancellationToken.None);
        // 等待原会话超时兜底触发 LaunchFixSessionAsync
        await retryCoord.ProcessPendingFallbacksAsync(CancellationToken.None, nowOverride: DateTimeOffset.UtcNow.AddMinutes(5));

        Assert.Empty(inFlightTasks);
        Assert.Equal($"enter:{task.Id}", events[0]);
        Assert.StartsWith("launch:[#", events[1]);
        Assert.Equal("cancel:fix-session-1", events[2]);
        Assert.Equal($"exit:{task.Id}", events[3]);
        Assert.Equal("fix-session-2", board.GetTaskDetail(task.Id)!.Task.SessionId);

        // 3) 校验 TaskExecutionCoordinator 构造函数已接入 EnterInFlightDispatch / ExitInFlightDispatch
        bool coordSawInFlight = false;
        TaskExecutionCoordinator? coordinatorRef = null;
        RecordingFixAdapter coordAdapter = new(
            "coord-retry-adapter",
            onCancel: _ => { },
            onLaunch: req => coordSawInFlight = coordinatorRef is not null && coordinatorRef.IsDispatchInFlight(req.Task.Id));
        cfg.DefaultAdapter = "coord-retry-adapter";
        cfg.PreferFreshFixSessionOnMergeFailure = false;

        TaskItem task2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "协调器挂载in-flight校验",
            AdapterName = "coord-retry-adapter",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task2.Id);
        board.BindExecutionContext(task2.Id, "orig-coord-sess", "[#2][Dev]", "task/t-2", repoDir);
        board.MarkSubmittedForMerge(task2.Id, "ready");
        MergeRetryOutcome outcome3 = board.MarkMergeRetryNeededWithOutcome(
            task2.Id,
            "conflict",
            outputLog: null,
            Enum_MergeFailureKind.RebaseConflict,
            baseHeadHash: "new-main-head");
        waitHub.DeliverOrQueueMergeRetry(
            task2.Id,
            cfg.BaseBranch,
            "conflict",
            "rebase now",
            "orig-coord-sess",
            outcome3.Task.RetryCount,
            queueIfNoWaiter: true,
            upstreamConflictRetryCount: outcome3.Task.UpstreamConflictRetryCount,
            countedAsFailure: outcome3.CountedAsFailure);

        coordinatorRef = new TaskExecutionCoordinator(
            board,
            gitManager: null,
            new HarnessAdapterRegistry([coordAdapter]),
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            mergeWaitHub: waitHub);

        await coordinatorRef.ProcessPendingMergeRetryFallbacksAsync(CancellationToken.None, nowOverride: DateTimeOffset.UtcNow.AddMinutes(5));

        Assert.True(coordSawInFlight);
        Assert.False(coordinatorRef.IsDispatchInFlight(task2.Id));
    }

    // 行为: Audit-R1 非Git基线缺失异常与大基线不伪装全文新增、Git +++count; 不被误过滤、MergeRetry停机取消不标Failed
    [Fact]
    public async Task AuditRound1_BaselineUnavailable_GitPlusPlus_AndMergeRetryShutdownCancel()
    {
        // 1) VcsTextDiffBuilder 对 Modified + baseline==null 不得伪造 --- /dev/null 全量新增
        string unavailDiff = VcsTextDiffBuilder.BuildBoundedUnifiedDiff(
            [("src/legacy.cs", null, "line1\nline2\n", VcsFileChangeKind.Modified)],
            maxBytes: 4096);
        Assert.Contains("--- a/src/legacy.cs", unavailDiff);
        Assert.DoesNotContain("--- /dev/null", unavailDiff);
        Assert.Contains("baseline unavailable", unavailDiff, StringComparison.OrdinalIgnoreCase);

        // 2) TestDiffGuardEvaluator：非 Git 基线抛 InvalidOperationException 或 >2MB 大基线时跳过全文误计
        string bigContent = BuildLargeTestFileContent(testMethodCount: 15, paddingLinesPerMethod: 10, assertionSuffix: "v1");
        byte[] bigCandidateBytes = Encoding.UTF8.GetBytes(bigContent);
        byte[] hugeBaselineBytes = new byte[2 * 1024 * 1024 + 128];
        Array.Fill(hugeBaselineBytes, (byte)'a');

        StubVcsProvider throwingBaselineVcs = new(
            exportBytes: (_, path) => path == "Tests/UnavailTests.cs" || path == "Tests/HugeBaseTests.cs" ? bigCandidateBytes : null,
            exportBaselineBytes: (_, path) => path == "Tests/UnavailTests.cs"
                ? throw new InvalidOperationException("truncated baseline unavailable")
                : hugeBaselineBytes);

        TaskItem dummyTask = new() { Id = 404, Title = "基线不可信回归", WorktreePath = _tempRoot };
        Dictionary<string, VcsFileEntry> modFiles = new(StringComparer.OrdinalIgnoreCase)
        {
            ["Tests/UnavailTests.cs"] = new VcsFileEntry { RelativePath = "Tests/UnavailTests.cs", ChangeKind = VcsFileChangeKind.Modified },
            ["Tests/HugeBaseTests.cs"] = new VcsFileEntry { RelativePath = "Tests/HugeBaseTests.cs", ChangeKind = VcsFileChangeKind.Modified }
        };

        TestDiffGuardResult nonGitRes = await TestDiffGuardEvaluator.EvaluateAsync(
            _tempRoot,
            "snap-1",
            modFiles,
            new VerifyScalePolicyConfig { Enabled = true, BlockOnViolation = true, MaxAddedTestLines = 5, MaxAddedTestMethods = 1 },
            activeWaiver: null,
            new StubProcessRunner((_, _, _) => new CommandExecutionResult { ExitCode = 1 }),
            supportsGitDiff: false,
            vcsProvider: throwingBaselineVcs,
            task: dummyTask,
            cancellationToken: CancellationToken.None);
        Assert.True(nonGitRes.Passed, string.Join("；", nonGitRes.Violations));
        Assert.Equal(0, nonGitRes.AddedTestLines);
        Assert.Equal(0, nonGitRes.AddedTestMethods);

        // 3) Git diff 中合法代码行 ++count;（unified diff 行文本为 +++count;）不得被文件头 +++ 过滤器误丢弃
        string fakeGitDiff =
            "diff --git a/Tests/CounterTests.cs b/Tests/CounterTests.cs\n" +
            "--- a/Tests/CounterTests.cs\n" +
            "+++ b/Tests/CounterTests.cs\n" +
            "@@ -1,2 +1,4 @@\n" +
            " int count = 0;\n" +
            "+++count;\n" +
            "+Assert.Equal(1, count);\n";
        TestDiffGuardResult gitPlusPlusRes = await TestDiffGuardEvaluator.EvaluateAsync(
            _tempRoot,
            "HEAD~1",
            new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
            {
                ["Tests/CounterTests.cs"] = new VcsFileEntry { RelativePath = "Tests/CounterTests.cs", ChangeKind = VcsFileChangeKind.Modified }
            },
            new VerifyScalePolicyConfig { Enabled = true, BlockOnViolation = false, MaxAddedTestLines = 100, MaxAddedTestMethods = 10 },
            activeWaiver: null,
            new StubProcessRunner((_, args, _) =>
            {
                if (args.Contains("diff"))
                {
                    return new CommandExecutionResult { ExitCode = 0, StandardOutput = fakeGitDiff };
                }

                return new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty };
            }),
            supportsGitDiff: true,
            cancellationToken: CancellationToken.None);
        Assert.Equal(2, gitPlusPlusRes.AddedTestLines);

        // 4) IndependentDiffReviewService 非 Git 下基线抛 InvalidOperationException 标注基线不可用而非伪装全新增
        string indDbPath = Path.Combine(_tempRoot, "ind-unavail.db");
        BoardProjectConfig indCfg = new()
        {
            RepositoryName = "IndUnavail",
            RepositoryRoot = _tempRoot,
            DataDirectory = Path.Combine(_tempRoot, "ind-data"),
            VcsKind = Enum_VcsKind.Directory,
            IndependentDiffReview = new IndependentDiffReviewConfig { Enabled = true, AdapterName = "capture-unavail", MaxDiffBytes = 8192 }
        };
        SqliteTaskRepository indRepo = new(indDbPath);
        indRepo.Initialize();
        SqliteTaskGovernanceRepository indGovRepo = new(indRepo);
        BoardChangeNotifier indNotifier = new();
        TaskAttachmentService indAtt = new(new SqliteTaskAttachmentRepository(indDbPath), indRepo, indCfg, indNotifier);
        TaskStorageService indStorage = new(indRepo, indCfg, indNotifier, indAtt);
        TaskGovernanceService indGov = new(indRepo, indGovRepo, indCfg, indStorage, indNotifier);
        TaskBoardService indBoard = new(indRepo, indCfg, indNotifier, attachmentService: indAtt, storageService: indStorage, governanceService: indGov);
        TaskItem indTask = indBoard.CreateTask(new CreateTaskRequest { Title = "独立审查基线缺失", PublishImmediately = true });
        indBoard.TryClaimNextQueuedTask(t => t.Id == indTask.Id);
        CapturingReviewAdapter indAdapter = new("capture-unavail", indGov) { ExpectedFingerprint = "fp-unavail" };
        IndependentDiffReviewService indService = new(
            indBoard,
            new HarnessAdapterRegistry([indAdapter]),
            throwingBaselineVcs,
            new StubProcessRunner((_, _, _) => new CommandExecutionResult { ExitCode = 0 }),
            indGov);
        await indService.ReviewCandidateAsync(
            indBoard.GetTaskDetail(indTask.Id)!.Task,
            new VcsCandidateSnapshot
            {
                BaselineId = "snap-base",
                Fingerprint = "fp-unavail",
                Files = new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
                {
                    ["Tests/UnavailTests.cs"] = new VcsFileEntry { RelativePath = "Tests/UnavailTests.cs", ChangeKind = VcsFileChangeKind.Modified }
                },
                ChangedPaths = new HashSet<string>(["Tests/UnavailTests.cs"], StringComparer.OrdinalIgnoreCase)
            },
            CancellationToken.None);
        Assert.NotNull(indAdapter.LastLaunchRequest);
        Assert.Contains("基线缺失/不可信", indAdapter.LastLaunchRequest!.Prompt);
        Assert.DoesNotContain("--- /dev/null", indAdapter.LastLaunchRequest.Prompt);

        // 5) MergeRetryCoordinator 停机取消时不得将工单永久标为 Failed，且确保释放 in-flight
        string mrDbPath = Path.Combine(_tempRoot, "mr-cancel.db");
        BoardProjectConfig mrCfg = new()
        {
            RepositoryName = "MrCancel",
            RepositoryRoot = _tempRoot,
            DataDirectory = Path.Combine(_tempRoot, "mr-data"),
            DefaultAdapter = "cancel-adapter",
            PreferFreshFixSessionOnMergeFailure = true,
            AutoLaunchFixSessionOnMergeFallback = true,
            MaxMergeRetries = 3
        };
        SqliteTaskRepository mrRepo = new(mrDbPath);
        mrRepo.Initialize();
        BoardChangeNotifier mrNotifier = new();
        TaskAttachmentService mrAtt = new(new SqliteTaskAttachmentRepository(mrDbPath), mrRepo, mrCfg, mrNotifier);
        TaskStorageService mrStorage = new(mrRepo, mrCfg, mrNotifier, mrAtt);
        TaskBoardService mrBoard = new(mrRepo, mrCfg, mrNotifier, attachmentService: mrAtt, storageService: mrStorage);
        TaskItem mrTask = mrBoard.CreateTask(new CreateTaskRequest { Title = "停机取消重试测试", AdapterName = "cancel-adapter", AutoMerge = true, PublishImmediately = true });
        mrBoard.TryClaimNextQueuedTask(t => t.Id == mrTask.Id);
        mrBoard.BindExecutionContext(mrTask.Id, "old-sess-cancel", mrTask.Title, "task/t-cancel", _tempRoot);
        mrBoard.MarkSubmittedForMerge(mrTask.Id, "ready");
        MergeRetryOutcome mrOutcome = mrBoard.MarkMergeRetryNeededWithOutcome(
            mrTask.Id,
            "verify failed",
            outputLog: null,
            Enum_MergeFailureKind.VerifyFailed,
            baseHeadHash: null);

        using CancellationTokenSource shutdownCts = new();
        bool inFlightEntered = false;
        bool inFlightExited = false;
        CancellingAdapter cancelAdapter = new("cancel-adapter", shutdownCts);
        MergeRetryCoordinator mrCoord = new(
            mrBoard,
            new HarnessAdapterRegistry([cancelAdapter]),
            new MergeWaitHub(mrBoard, mrNotifier),
            messageService: null,
            NullLogger.Instance,
            onEnterInFlight: _ => inFlightEntered = true,
            onExitInFlight: _ => inFlightExited = true);

        await mrCoord.HandleRetryableFailureAsync(
            mrOutcome,
            "verify failed",
            "err log",
            shutdownCts.Token);

        Assert.True(inFlightEntered);
        Assert.True(inFlightExited);
        Assert.Equal(Enum_TaskStatus.Running, mrBoard.GetTaskDetail(mrTask.Id)!.Task.Status);
    }

    private sealed class StubVcsProvider(
        Func<TaskItem, string, byte[]?> exportBytes,
        Func<TaskItem, string, byte[]?> exportBaselineBytes) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.DirectoryDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("snap-base");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotImplementedException();
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotImplementedException();
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult(exportBytes(task, relativePath));
        public Task<byte[]?> ExportBaselineBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult(exportBaselineBytes(task, relativePath));
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) => throw new NotImplementedException();
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class CancellingAdapter(string name, CancellationTokenSource shutdownCts) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            shutdownCts.Cancel();
            cancellationToken.ThrowIfCancellationRequested();
            throw new OperationCanceledException(shutdownCts.Token);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            shutdownCts.Cancel();
            throw new OperationCanceledException(shutdownCts.Token);
        }

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private static string BuildLargeTestFileContent(int testMethodCount, int paddingLinesPerMethod, string assertionSuffix)
    {
        StringBuilder sb = new();
        sb.AppendLine("using Xunit;");
        sb.AppendLine("public class BigLegacyTests");
        sb.AppendLine("{");
        for (int i = 0; i < testMethodCount; i++)
        {
            sb.AppendLine("    [Fact]");
            sb.AppendLine($"    public void LegacyCase_{i}()");
            sb.AppendLine("    {");
            sb.AppendLine($"        string actual{i} = \"{assertionSuffix}-{i}\";");
            for (int p = 0; p < paddingLinesPerMethod; p++)
            {
                sb.AppendLine($"        int pad_{i}_{p} = {p};");
            }

            sb.AppendLine($"        Assert.Equal(\"{assertionSuffix}-{i}\", actual{i});");
            sb.AppendLine("    }");
        }

        sb.AppendLine("}");
        return sb.ToString();
    }

    private sealed class StubProcessRunner(Func<string, IReadOnlyList<string>, string?, CommandExecutionResult> handler) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken = default)
        {
            return Task.FromResult(handler(fileName, arguments, workingDirectory));
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken = default)
        {
            return Task.FromResult(handler("shell", [shellCommand], workingDirectory));
        }
    }

    private sealed class CapturingReviewAdapter(string name, TaskGovernanceService governance) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public string ExpectedFingerprint { get; set; } = "snap-fp";
        public AdapterLaunchRequest? LastLaunchRequest { get; private set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LastLaunchRequest = request;
            governance.RecordReview(
                request.Task.Id,
                Enum_ReviewVerdict.Passed,
                request.Task.BaselineCommitHash,
                candidateFingerprint: ExpectedFingerprint,
                candidateFiles: null,
                reportPath: null,
                reportContent: "non-git diff verified",
                findings: [],
                reviewer: name,
                reviewerRole: "agent");
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"rev-{Guid.NewGuid():N}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class RecordingFixAdapter(
        string name,
        Action<string> onCancel,
        Action<AdapterLaunchRequest> onLaunch) : IHarnessAdapter
    {
        private int _launchCount;
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public bool ThrowOnCancel { get; set; }
        public AdapterLaunchRequest? LastLaunchRequest { get; private set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LastLaunchRequest = request;
            onLaunch(request);
            int seq = Interlocked.Increment(ref _launchCount);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"fix-session-{seq}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            onCancel(sessionId);
            if (ThrowOnCancel)
            {
                throw new InvalidOperationException("session already exited");
            }

            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
