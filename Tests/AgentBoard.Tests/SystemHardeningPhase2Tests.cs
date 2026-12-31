using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class SystemHardeningPhase2Tests : IDisposable
{
    private readonly string _tempRoot;

    public SystemHardeningPhase2Tests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), "AgentBoardHardeningP2", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                foreach (string f in Directory.EnumerateFiles(_tempRoot, "*", SearchOption.AllDirectories))
                {
                    try { File.SetAttributes(f, FileAttributes.Normal); } catch { }
                }
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理句柄延迟。
        }
    }

    // 行为: 证据驱动确定性测试自愈闭环（Git）：粗粒度 Engine/** 排除下凭失败证据毫秒级自动放行 Tier1/Tier2 测试文件且零父单唤醒；无证据/显式测试黑名单/生产源码/兄弟冲突/超上限均严格抛 EXCLUDED_SCOPE_FORBIDDEN；交卷防作弊拦截删测与加 Skip
    [Fact]
    public async Task EvidenceBackedTestRepair_Git_EnforcesAllFiveInvariants_AndAntiCheatGuard()
    {
        string repoDir = Path.Combine(_tempRoot, "git-repair-repo");
        string dataDir = Path.Combine(_tempRoot, "git-repair-data");
        string wtRoot = Path.Combine(_tempRoot, "git-repair-wt");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtRoot);

        InitGalaxyBoxLikeRepo(repoDir);
        RunGit(repoDir, "init", "-b", "main");
        RunGit(repoDir, "config", "user.name", "Tester");
        RunGit(repoDir, "config", "user.email", "tester@example.com");
        RunGit(repoDir, "add", ".");
        RunGit(repoDir, "commit", "-m", "init");

        BoardProjectConfig config = new()
        {
            RepositoryName = "GalaxyBoxGit",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireTestBeforeSubmit = false,
            AllowAgentSelfExpandScope = false,
            AllowGuardedTestAutoExpand = false,
            EnableEvidenceBackedTestRepair = true,
            EvidenceBackedTestRepairMaxFiles = 2,
            EvidenceBackedTestRepairMaxChangedLinesPerFile = 120
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        StubFailureEvidenceProvider evidenceProvider = new();
        TaskGovernanceService gov = new(
            taskRepo,
            govRepo,
            config,
            storage,
            notifier,
            msg,
            evidenceProvider,
            SmartTestPresetResolver.DiscoverTestProjectRoots);

        int parentEscalationCount = 0;
        gov.ParentEscalationRaised += _ => parentEscalationCount++;

        TaskBoardService board = new(taskRepo, config, notifier, messageService: msg, attachmentService: att, storageService: storage, governanceService: gov);
        ProcessRunner runner = new();
        GitWorkspaceManager git = new(config, runner, boardService: board);
        GitVcsWorkspaceProvider vcs = new(git, config, runner);
        TaskDeliveryGateService deliveryGate = new(board, vcs, gov, testQueueService: null, storageService: storage);
        TaskExecutionCoordinator coord = new(
            board, git, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msg, vcsProvider: vcs, governanceService: gov,
            processRunner: runner, deliveryGateService: deliveryGate);

        TaskItem parent = board.CreateTask(new CreateTaskRequest
        {
            Title = "父统筹单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "业务子单",
            ParentTaskId = parent.Id,
            AutoMerge = false,
            AllowedScopes = ["Src/Game/**"],
            ExcludedScopes = ["Engine/**"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(t => t.Id == child.Id)!;
        VcsWorkspaceLease lease = await vcs.IsolateAsync(claimed, CancellationToken.None);
        board.BindExecutionContext(claimed.Id, "dev-1", claimed.Title, lease.BranchName, lease.WorkspacePath);
        board.BindWorktreeLocation(claimed.Id, lease.BranchName, lease.WorkspacePath, lease.BaselineId);

        // 1) 无失败证据时申请黑名单下测试夹具 -> 严格抛 EXCLUDED_SCOPE_FORBIDDEN
        GovernanceGateException noEvidenceEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(claimed.Id, ["Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs"], "无证据申请"));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", noEvidenceEx.Code);

        // 2) 注入失败证据（Tier 1 = CatalogTests.cs，其源码引用 TestContentIds -> Tier 2 = TestContentIds.cs）
        evidenceProvider.Set(claimed.Id, new TestFailureEvidence
        {
            RunId = "run-fail-522",
            TaskId = claimed.Id,
            WorkingDirectory = lease.WorkspacePath,
            DirectFailedFiles = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
            {
                "Engine/tests/GalaxyBox.Core.Tests/CatalogTests.cs"
            },
            FailedTestRoots = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
            {
                "Engine/tests/GalaxyBox.Core.Tests/"
            }
        });

        // 2a) 生产源码与构建配置即使在失败测试同仓/同目录也严格拒绝
        GovernanceGateException prodEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(claimed.Id, ["Engine/src/Core/Engine.cs"], "想改引擎源码"));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", prodEx.Code);

        GovernanceGateException csprojEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(claimed.Id, ["Engine/tests/GalaxyBox.Core.Tests/GalaxyBox.Core.Tests.csproj"], "想改测试工程文件"));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", csprojEx.Code);

        // 2b) 存在活跃兄弟工单范围冲突时严格拒绝
        TaskItem sibling = board.CreateTask(new CreateTaskRequest
        {
            Title = "兄弟引擎测试单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Engine/tests/GalaxyBox.Core.Tests/**"],
            PublishImmediately = true
        });
        GovernanceGateException conflictEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(claimed.Id, ["Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs"], "兄弟冲突"));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", conflictEx.Code);
        Assert.Contains("并发写冲突", conflictEx.Message);

        // 终结兄弟单后冲突解除
        board.CancelTask(sibling.Id, Enum_CancelCascadePolicy.DetachDependents, "测试结束");

        // 2c) 满足全部 5 条不变量：Tier 2 自动批准 TestContentIds.cs，零父单唤醒
        var (revTier2, autoTier2, addedTier2) = gov.RequestExpandScope(
            claimed.Id,
            ["Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs"],
            "同步更新失败测试引用的基线常量");
        Assert.True(autoTier2);
        Assert.Equal(TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE, revTier2.ApprovalSource);
        Assert.Contains("run-fail-522", revTier2.ApprovalText);
        Assert.Contains("Tier2", revTier2.ApprovalText);
        Assert.Contains("Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs", addedTier2);
        Assert.Equal(0, parentEscalationCount);

        // 2d) Tier 1 自动批准 CatalogTests.cs
        var (revTier1, autoTier1, _) = gov.RequestExpandScope(
            claimed.Id,
            ["Engine/tests/GalaxyBox.Core.Tests/CatalogTests.cs"],
            "更新直接失败的断言");
        Assert.True(autoTier1);
        Assert.Contains("Tier1", revTier1.ApprovalText);
        Assert.Equal(0, parentEscalationCount);

        // 2e) 达到上限 EvidenceBackedTestRepairMaxFiles=2 后，第 3 个文件被拒绝
        evidenceProvider.Set(claimed.Id, new TestFailureEvidence
        {
            RunId = "run-fail-523",
            TaskId = claimed.Id,
            WorkingDirectory = lease.WorkspacePath,
            DirectFailedFiles = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
            {
                "Engine/tests/GalaxyBox.Core.Tests/CatalogTests.cs",
                "Engine/tests/GalaxyBox.Core.Tests/ExtraTests.cs"
            }
        });
        GovernanceGateException maxFilesEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(claimed.Id, ["Engine/tests/GalaxyBox.Core.Tests/ExtraTests.cs"], "超过上限"));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", maxFilesEx.Code);
        Assert.Contains("上限", maxFilesEx.Message);

        // 3) EvaluateChangedPaths 精准豁免已放行路径，但其余 Engine/** 文件仍拦截
        TaskItem reloadedChild = board.GetTaskDetail(claimed.Id)!.Task;
        ScopeEvaluationResult okEval = gov.EvaluateChangedPaths(
            reloadedChild,
            ["Src/Game/Feature.cs", "Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs", "Engine/tests/GalaxyBox.Core.Tests/CatalogTests.cs"]);
        Assert.False(okEval.IsViolation);

        ScopeEvaluationResult badEval = gov.EvaluateChangedPaths(
            reloadedChild,
            ["Engine/tests/GalaxyBox.Core.Tests/TestContentIds.cs", "Engine/src/Core/Engine.cs"]);
        Assert.True(badEval.ShouldBlock);
        Assert.Contains("Engine/src/Core/Engine.cs", badEval.ExcludedViolations);

        // 4) 显式测试黑名单（Engine/tests/**）即使具备 Tier 1 证据仍硬拒
        TaskItem hardExcludedTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "显式测试禁区单",
            AllowedScopes = ["Src/Game/**"],
            ExcludedScopes = ["Engine/tests/**"],
            PublishImmediately = true
        });
        evidenceProvider.Set(hardExcludedTask.Id, new TestFailureEvidence
        {
            RunId = "run-fail-hard",
            TaskId = hardExcludedTask.Id,
            DirectFailedFiles = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
            {
                "Engine/tests/GalaxyBox.Core.Tests/CatalogTests.cs"
            }
        });
        GovernanceGateException hardEx = Assert.Throws<GovernanceGateException>(() =>
            gov.RequestExpandScope(hardExcludedTask.Id, ["Engine/tests/GalaxyBox.Core.Tests/CatalogTests.cs"], "试图突破显式测试禁区"));
        Assert.Equal("EXCLUDED_SCOPE_FORBIDDEN", hardEx.Code);

        // 5) 防作弊门禁：删测与新增 Skip 均在 SubmitTaskDeliverableAsync 被拦截
        string catalogTestPath = Path.Combine(lease.WorkspacePath, "Engine", "tests", "GalaxyBox.Core.Tests", "CatalogTests.cs");
        string contentIdsPath = Path.Combine(lease.WorkspacePath, "Engine", "tests", "GalaxyBox.Core.Tests", "TestContentIds.cs");
        string originalCatalog = File.ReadAllText(catalogTestPath);

        // 5a) 删减测试方法 -> TEST_REPAIR_ANTI_CHEAT_VIOLATION
        File.WriteAllText(catalogTestPath, "namespace GalaxyBox.Core.Tests;\npublic class CatalogTests { }\n", Encoding.UTF8);
        RunGit(lease.WorkspacePath, "add", ".");
        RunGit(lease.WorkspacePath, "commit", "-m", "cheat delete test");
        GovernanceGateException delCheatEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(claimed.Id, "cheat delete", CancellationToken.None));
        Assert.Equal("TEST_REPAIR_ANTI_CHEAT_VIOLATION", delCheatEx.Code);

        // 5b) 新增 Skip 标记 -> TEST_REPAIR_ANTI_CHEAT_VIOLATION
        File.WriteAllText(catalogTestPath, originalCatalog.Replace("[Fact]", "[Fact(Skip = \"later\")]"), Encoding.UTF8);
        RunGit(lease.WorkspacePath, "add", ".");
        RunGit(lease.WorkspacePath, "commit", "-m", "cheat skip test");
        GovernanceGateException skipCheatEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(claimed.Id, "cheat skip", CancellationToken.None));
        Assert.Equal("TEST_REPAIR_ANTI_CHEAT_VIOLATION", skipCheatEx.Code);

        // 5c) 恢复完整测试并做合法最小基线常量更新 -> 成功交付
        File.WriteAllText(catalogTestPath, originalCatalog.Replace("expected = 10", "expected = 11"), Encoding.UTF8);
        File.WriteAllText(contentIdsPath, "namespace GalaxyBox.Core.Tests;\npublic static class TestContentIds { public const int ExpectedCount = 11; }\n", Encoding.UTF8);
        RunGit(lease.WorkspacePath, "add", ".");
        RunGit(lease.WorkspacePath, "commit", "-m", "legit baseline update");
        TaskItem delivered = await coord.SubmitTaskDeliverableAsync(claimed.Id, "合法基线更新", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, delivered.Status);

        await vcs.ReleaseIsolationAsync(delivered, deleteBranch: true, CancellationToken.None);
    }

    // 行为: Directory Isolated（Scoped Snapshot）与 InPlaceBackup 模式下 MCP request_expand 自动批准后立即触发 HydrateExpandedScopesAsync 补拷/预备份测试文件，并完成 VCS 中立防作弊交卷校验
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task EvidenceBackedTestRepair_Directory_HydratesAndEnforcesAntiCheat(Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = Path.Combine(_tempRoot, $"dir-repo-{isolationMode}");
        string dataDir = Path.Combine(_tempRoot, $"dir-data-{isolationMode}");
        string wtRoot = Path.Combine(_tempRoot, $"dir-wt-{isolationMode}");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtRoot);

        InitGalaxyBoxLikeRepo(repoDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = $"DirRepo_{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = isolationMode,
            // 仓库含 6 个文件、AllowedScopes 仅 1 个文件：设 SnapshotMaxFiles=3 以触发 Isolated 下的 Scoped Snapshot
            SnapshotMaxFiles = isolationMode == Enum_WorkspaceIsolationMode.Isolated ? 3 : 50_000,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireTestBeforeSubmit = false,
            AllowAgentSelfExpandScope = false,
            EnableEvidenceBackedTestRepair = true
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, att);
        StubFailureEvidenceProvider evidenceProvider = new();
        TaskGovernanceService gov = new(
            taskRepo,
            govRepo,
            config,
            storage,
            notifier,
            messageService: null,
            testFailureEvidenceProvider: evidenceProvider,
            testProjectRootsResolver: SmartTestPresetResolver.DiscoverTestProjectRoots);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider vcs = new(config);
        TaskDeliveryGateService deliveryGate = new(board, vcs, gov, testQueueService: null, storageService: storage);
        TaskExecutionCoordinator coord = new(
            board, gitManager: null, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs, governanceService: gov, deliveryGateService: deliveryGate);
        BoardMcpToolDispatcher mcp = new(
            board, coord, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            vcsProvider: vcs, governanceService: gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = $"非Git测试自愈-{isolationMode}",
            AutoMerge = false,
            AllowedScopes = ["Src/Game/**"],
            ExcludedScopes = ["Engine/**"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        VcsWorkspaceLease lease = await vcs.IsolateAsync(claimed, CancellationToken.None);
        board.BindExecutionContext(claimed.Id, "dev-dir", claimed.Title, branchName: null, worktreePath: lease.WorkspacePath);
        board.BindWorktreeLocation(claimed.Id, null, lease.WorkspacePath, lease.BaselineId);

        string targetRelPath = "Engine/tests/GalaxyBox.Core.Tests/CatalogTests.cs";
        string targetInWorkspace = Path.Combine(lease.WorkspacePath, targetRelPath.Replace('/', Path.DirectorySeparatorChar));
        if (isolationMode == Enum_WorkspaceIsolationMode.Isolated)
        {
            // Scoped Snapshot 初始不包含 Excluded 的测试文件
            Assert.False(File.Exists(targetInWorkspace));
        }

        evidenceProvider.Set(claimed.Id, new TestFailureEvidence
        {
            RunId = "run-dir-fail-1",
            TaskId = claimed.Id,
            WorkingDirectory = lease.WorkspacePath,
            DirectFailedFiles = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { targetRelPath }
        });

        using JsonDocument expandDoc = await CallMcpAsync(mcp, "board_manage_governance", new
        {
            taskId = claimed.Id,
            action = "request_expand",
            paths = new[] { targetRelPath },
            reason = "修复失败单测"
        });
        JsonElement expandRes = expandDoc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.True(expandRes.GetProperty("autoApproved").GetBoolean());

        // 自动水合后：Isolated 已将文件补拷至快照目录；InPlaceBackup 已预备份基线文件
        Assert.True(File.Exists(targetInWorkspace));
        string originalText = File.ReadAllText(targetInWorkspace);

        // 先尝试违规新增 Skip -> 在非 Git 模式下也能通过 ExportBaselineBytesAsync + ExportBytesAsync 拦截
        File.WriteAllText(targetInWorkspace, originalText.Replace("[Fact]", "[Fact(Skip = \"nope\")]"), Encoding.UTF8);
        GovernanceGateException antiCheatEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(claimed.Id, "skip cheat in directory vcs", CancellationToken.None));
        Assert.Equal("TEST_REPAIR_ANTI_CHEAT_VIOLATION", antiCheatEx.Code);

        // 改为合法最小断言更新 -> 正常交付通过
        File.WriteAllText(targetInWorkspace, originalText.Replace("expected = 10", "expected = 12"), Encoding.UTF8);
        TaskItem delivered = await coord.SubmitTaskDeliverableAsync(claimed.Id, "legit dir repair", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, delivered.Status);

        await vcs.ReleaseIsolationAsync(delivered, deleteBranch: false, CancellationToken.None);
    }

    // 行为: 交付门禁单一事实源：RequireTestBeforeSubmit=true 时 AutoMerge=true 严禁 skipTestCheck=true 绕过（抛 TEST_VERIFICATION_REQUIRED）；AutoMerge=false 允许显式 skipTestCheck=true 放行并记录含 VerificationSkipped 的系统事件
    [Fact]
    public async Task SubmitTestVerificationGate_BlocksSkipOnAutoMerge_AllowsAndLogsOnBranchOnly()
    {
        string repoDir = Path.Combine(_tempRoot, "submit-gate-repo");
        string dataDir = Path.Combine(_tempRoot, "submit-gate-data");
        string wtRoot = Path.Combine(_tempRoot, "submit-gate-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtRoot);
        File.WriteAllText(Path.Combine(repoDir, "Src", "App.cs"), "class App { }\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryName = "SubmitGateRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            ScopeEnforcement = Enum_ScopeEnforcementMode.Off,
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireTestBeforeSubmit = true,
            EnableAsyncSubmitVerification = false,
            VerifyCommands = ["echo ok"]
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider vcs = new(config);
        TestExecutionQueueService testQueue = new(board, new FastOkProcessRunner(), notifier, NullLogger<TestExecutionQueueService>.Instance);
        testQueue.SetVcsProvider(vcs);
        TaskDeliveryGateService deliveryGate = new(board, vcs, gov, testQueue, storage);
        TaskExecutionCoordinator coord = new(
            board, gitManager: null, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs, governanceService: gov, deliveryGateService: deliveryGate, testQueueService: testQueue);
        BoardMcpToolDispatcher mcp = new(
            board, coord, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            testQueueService: testQueue, vcsProvider: vcs, governanceService: gov);

        // 1) AutoMerge=true + skipTestCheck=true -> 必须被单一事实源拦截并抛 TEST_VERIFICATION_REQUIRED
        TaskItem autoTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "自动合入单",
            AutoMerge = true,
            PublishImmediately = true
        });
        TaskItem claimedAuto = board.TryClaimNextQueuedTask(t => t.Id == autoTask.Id)!;
        VcsWorkspaceLease autoLease = await vcs.IsolateAsync(claimedAuto, CancellationToken.None);
        board.BindExecutionContext(claimedAuto.Id, "sess-auto", claimedAuto.Title, null, autoLease.WorkspacePath);
        board.BindWorktreeLocation(claimedAuto.Id, null, autoLease.WorkspacePath, autoLease.BaselineId);
        File.WriteAllText(Path.Combine(autoLease.WorkspacePath, "Src", "App.cs"), "class App { int x = 1; }\n", Encoding.UTF8);

        using JsonDocument mcpAutoDoc = await CallMcpAsync(mcp, "board_submit_for_merge", new
        {
            taskId = claimedAuto.Id,
            summary = "试图跳过测试合入主干",
            skipTestCheck = true
        });
        Assert.True(mcpAutoDoc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        JsonElement autoErr = mcpAutoDoc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.Equal("TEST_VERIFICATION_REQUIRED", autoErr.GetProperty("code").GetString());

        // 2) AutoMerge=false + skipTestCheck=false -> 依然拦截 TEST_VERIFICATION_REQUIRED
        TaskItem branchTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "分支保留交付单",
            AutoMerge = false,
            PublishImmediately = true
        });
        TaskItem claimedBranch = board.TryClaimNextQueuedTask(t => t.Id == branchTask.Id)!;
        VcsWorkspaceLease branchLease = await vcs.IsolateAsync(claimedBranch, CancellationToken.None);
        board.BindExecutionContext(claimedBranch.Id, "sess-br", claimedBranch.Title, null, branchLease.WorkspacePath);
        board.BindWorktreeLocation(claimedBranch.Id, null, branchLease.WorkspacePath, branchLease.BaselineId);
        File.WriteAllText(Path.Combine(branchLease.WorkspacePath, "Src", "App.cs"), "class App { int y = 2; }\n", Encoding.UTF8);

        GovernanceGateException noSkipEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(claimedBranch.Id, "未显式跳过", CancellationToken.None, skipTestCheck: false));
        Assert.Equal("TEST_VERIFICATION_REQUIRED", noSkipEx.Code);

        // 3) AutoMerge=false + skipTestCheck=true -> 放行并写入含 VerificationSkipped 的系统事件
        using JsonDocument mcpBranchDoc = await CallMcpAsync(mcp, "board_submit_for_merge", new
        {
            taskId = claimedBranch.Id,
            summary = "分支交付显式跳过",
            skipTestCheck = true
        });
        Assert.False(mcpBranchDoc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        TaskDetailSnapshot branchAfter = board.GetTaskDetail(claimedBranch.Id)!;
        Assert.Equal(Enum_TaskStatus.Done, branchAfter.Task.Status);
        Assert.Contains(branchAfter.Events, e =>
            e.Kind == Enum_EventKind.SystemNotice &&
            (e.Message.Contains("VerificationSkipped", StringComparison.Ordinal) ||
             (e.Detail?.Contains("VerificationSkipped", StringComparison.Ordinal) ?? false)));

        await vcs.ReleaseIsolationAsync(claimedAuto, deleteBranch: false, CancellationToken.None);
        await vcs.ReleaseIsolationAsync(branchAfter.Task, deleteBranch: false, CancellationToken.None);
    }

    // 行为: 巡检 CAS Fencing：持过时快照并发 BindExecutionContext + ExitInFlightDispatch 时，TryReturnOrphanedClaimedTaskToQueued 与 PollManagedSessionHealthAsync 绝不误回收导致双会话并发
    [Fact]
    public async Task OrphanRecoveryCasFencing_PreventsStaleSnapshotRequeue_OnConcurrentBindAndExit()
    {
        string repoDir = Path.Combine(_tempRoot, "cas-repo");
        string dataDir = Path.Combine(_tempRoot, "cas-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "CasRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            OrphanDispatchGraceSeconds = 30
        };
        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);

        // 1) 在途派发期间（isInFlightCheck=true）绝不误回收
        TaskItem t1 = board.CreateTask(new CreateTaskRequest { Title = "在途派发单", PublishImmediately = true });
        TaskItem claimed1 = board.TryClaimNextQueuedTask(t => t.Id == t1.Id)!;
        Assert.Equal(Enum_TaskStatus.Running, claimed1.Status);
        Assert.True(string.IsNullOrWhiteSpace(claimed1.SessionId));

        bool inFlightResult = board.TryReturnOrphanedClaimedTaskToQueued(
            claimed1.Id,
            "should not requeue while in flight",
            isInFlightCheck: _ => true);
        Assert.False(inFlightResult);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTaskDetail(claimed1.Id)!.Task.Status);

        // 2) 模拟 71ms TOCTOU 竞态：巡检已拿到 SessionId=null 的旧快照，同时派发线程完成 BindExecutionContext 并退出 in-flight
        TaskItem staleSnapshot = board.GetActiveManagedExecutionTasks().Single(t => t.Id == claimed1.Id);
        Assert.True(string.IsNullOrWhiteSpace(staleSnapshot.SessionId));

        board.BindExecutionContext(claimed1.Id, "session-live-1", claimed1.Title, null, repoDir);

        // 此时 isInFlightCheck 已为 false，但 DB 中 SessionId 已绑定 -> CAS 必须返回 false 且保持 Running
        bool staleCasResult = board.TryReturnOrphanedClaimedTaskToQueued(
            staleSnapshot.Id,
            "stale snapshot race",
            isInFlightCheck: _ => false);
        Assert.False(staleCasResult);
        TaskItem afterRace = board.GetTaskDetail(claimed1.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, afterRace.Status);
        Assert.Equal("session-live-1", afterRace.SessionId);

        // 3) 真正的孤儿单（Running + 无 SessionId + 不在途）通过 CAS 准确回退 Queued
        TaskItem tOrphan = board.CreateTask(new CreateTaskRequest { Title = "真实孤儿单", PublishImmediately = true });
        TaskItem claimedOrphan = board.TryClaimNextQueuedTask(t => t.Id == tOrphan.Id)!;
        bool orphanRecovered = board.TryReturnOrphanedClaimedTaskToQueued(
            claimedOrphan.Id,
            "genuine orphan recovery",
            isInFlightCheck: _ => false);
        Assert.True(orphanRecovered);
        Assert.Equal(Enum_TaskStatus.Queued, board.GetTaskDetail(claimedOrphan.Id)!.Task.Status);

        // 4) 端到端验证 ExternalSessionMonitorBackgroundService.PollManagedSessionHealthAsync 在并发 Dispatch 完成瞬间不误回收
        TaskItem tConcurrent = board.CreateTask(new CreateTaskRequest
        {
            Title = "并发派发与巡检单",
            AdapterName = "gate-adapter",
            PublishImmediately = true
        });
        TaskItem claimedConcurrent = board.TryClaimNextQueuedTask(t => t.Id == tConcurrent.Id)!;

        GateLaunchAdapter gateAdapter = new("gate-adapter");
        HarnessAdapterRegistry registry = new([gateAdapter]);
        SessionWakeHub wakeHub = new(notifier);
        CollaborationWaitHub collabHub = new(board, new TaskMessageService(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier), notifier);
        MergeWaitHub mergeHub = new(board, notifier);
        TestExecutionQueueService testQueue = new(board, new FastOkProcessRunner(), notifier, NullLogger<TestExecutionQueueService>.Instance);
        DirectorySnapshotWorkspaceProvider vcs = new(config);
        TaskExecutionCoordinator coord = new(
            board, gitManager: null, registry, wakeHub, NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs, testQueueService: testQueue);
        ExternalSessionMonitorBackgroundService monitor = new(
            board, coord, gitManager: null, collabHub, mergeHub, testQueue,
            NullLogger<ExternalSessionMonitorBackgroundService>.Instance, wakeHub, vcs);

        Task dispatchTask = coord.DispatchClaimedTaskAsync(claimedConcurrent, CancellationToken.None);
        await gateAdapter.EnteredLaunch.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);

        // 派发中巡检不应误回收
        await monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Running, board.GetTaskDetail(claimedConcurrent.Id)!.Task.Status);

        // 放行 LaunchSessionAsync，让其 BindExecutionContext 并 ExitInFlightDispatch，同时并发触发多次巡检
        gateAdapter.AllowFinish.TrySetResult("session-concurrent-1");
        Task pollRace = Task.Run(async () =>
        {
            for (int i = 0; i < 5; i++)
            {
                await monitor.PollManagedSessionHealthAsync(DateTimeOffset.UtcNow, CancellationToken.None);
            }
        });
        await Task.WhenAll(dispatchTask, pollRace);

        TaskItem finalConcurrent = board.GetTaskDetail(claimedConcurrent.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Running, finalConcurrent.Status);
        Assert.Equal("session-concurrent-1", finalConcurrent.SessionId);
    }

    // 行为: CancelTaskAsync 必须先中止全部去重关联会话（跳过 WakeBoundSession 原绑定会话），并在 ReleaseIsolationAsync 前同步取消该工单所有运行中与排队中托管测试
    [Fact]
    public async Task CancelTaskAsync_CancelsAllAssociatedSessions_AndCancelsTestQueueBeforeReleasingWorkspace()
    {
        string repoDir = Path.Combine(_tempRoot, "cancel-repo");
        string dataDir = Path.Combine(_tempRoot, "cancel-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = "CancelCleanupRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["echo slow-test"]
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);

        RecordingCancelAdapter primaryAdapter = new("adapter-a");
        RecordingCancelAdapter fixAdapter = new("adapter-b");
        HarnessAdapterRegistry registry = new([primaryAdapter, fixAdapter]);

        List<string> timeline = [];
        Lock timelineLock = new();
        void RecordEvent(string evt)
        {
            lock (timelineLock) { timeline.Add(evt); }
        }

        CancellableBlockingProcessRunner blockingRunner = new(
            onCancelled: () => RecordEvent("test-cancelled"));
        TestExecutionQueueService testQueue = new(
            board,
            blockingRunner,
            notifier,
            NullLogger<TestExecutionQueueService>.Instance);
        RecordingReleaseVcsProvider vcs = new(repoDir, onRelease: () => RecordEvent("workspace-released"));
        testQueue.SetVcsProvider(vcs);

        TaskExecutionCoordinator coord = new(
            board, gitManager: null, registry, new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs, testQueueService: testQueue);

        // 1) 创建工单并挂接多个跨适配器关联会话（SessionId + SessionIds + SessionRecords 含重复项）
        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "多会话+残留测试待撤销单",
            AdapterName = "adapter-a",
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        board.BindExecutionContext(claimed.Id, "sess-1", claimed.Title, null, repoDir);
        board.RegisterAssociatedSession(claimed.Id, "sess-2");
        board.BindExecutionContext(claimed.Id, "sess-fix-1", "[Fix-1]", null, repoDir, adapterName: "adapter-b", model: "pro");
        board.RegisterAssociatedSession(claimed.Id, "sess-1"); // 重复 ID 应去重

        // 入队 2 个测试（第 1 个阻塞运行中，第 2 个排队等待）
        TestRunRecord run1 = testQueue.EnqueueTaskTestRun(claimed.Id);
        TestRunRecord run2 = testQueue.EnqueueTaskTestRun(claimed.Id);
        await blockingRunner.EnteredRun.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        Assert.True(testQueue.HasActiveOrQueuedRunForTask(claimed.Id));

        await coord.CancelTaskAsync(
            claimed.Id,
            Enum_CancelCascadePolicy.DetachDependents,
            cleanupWorktree: true,
            reason: "人工撤销",
            CancellationToken.None);

        // 验证全部去重会话按各自适配器被取消
        Assert.Equal(2, primaryAdapter.CancelledSessionIds.Count);
        Assert.Contains("sess-1", primaryAdapter.CancelledSessionIds);
        Assert.Contains("sess-2", primaryAdapter.CancelledSessionIds);
        Assert.Single(fixAdapter.CancelledSessionIds);
        Assert.Contains("sess-fix-1", fixAdapter.CancelledSessionIds);

        // 验证测试队列在 ReleaseIsolationAsync 之前完成取消且无残留
        Assert.False(testQueue.HasActiveOrQueuedRunForTask(claimed.Id));
        int testCancelIdx = timeline.IndexOf("test-cancelled");
        int releaseIdx = timeline.IndexOf("workspace-released");
        Assert.True(testCancelIdx >= 0, "运行中测试必须被中止");
        Assert.True(releaseIdx > testCancelIdx, $"测试取消必须在释放工作区之前执行，实际顺序：{string.Join(" -> ", timeline)}");

        TestRunRecord? finalRun1 = testQueue.GetRun(run1.RunId);
        TestRunRecord? finalRun2 = testQueue.GetRun(run2.RunId);
        Assert.Equal(Enum_TestRunStatus.Cancelled, finalRun1?.Status);
        Assert.Equal(Enum_TestRunStatus.Cancelled, finalRun2?.Status);

        // 2) WakeBoundSession 工单撤销时仅跳过原绑定 SessionId，其余关联会话仍被中止
        primaryAdapter.CancelledSessionIds.Clear();
        TaskItem boundTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "原会话绑定单",
            AdapterName = "adapter-a",
            PublishImmediately = true
        });
        board.RegisterAssociatedSession(boundTask.Id, "extra-child-sess");
        board.BindWaitingSession(boundTask.Id, "original-designer-sess", "原设计师会话");

        await coord.CancelTaskAsync(
            boundTask.Id,
            Enum_CancelCascadePolicy.DetachDependents,
            cleanupWorktree: false,
            reason: "撤销绑定单",
            CancellationToken.None);

        Assert.DoesNotContain("original-designer-sess", primaryAdapter.CancelledSessionIds);
        Assert.Contains("extra-child-sess", primaryAdapter.CancelledSessionIds);
    }

    // 行为: BoardConfigLoader 与 BoardConfigHotReloader 正确加载、归一化并热重载证据驱动测试自愈配置项
    [Fact]
    public void ConfigLoaderAndHotReloader_SupportEvidenceBackedTestRepairSettings()
    {
        string repoDir = Path.Combine(_tempRoot, "cfg-repo");
        Directory.CreateDirectory(repoDir);
        string cfgPath = Path.Combine(repoDir, ".agentboard.json");

        File.WriteAllText(cfgPath, """
        {
          "enableEvidenceBackedTestRepair": true,
          "evidenceBackedTestRepairMaxFiles": 7,
          "evidenceBackedTestRepairMaxChangedLinesPerFile": 180
        }
        """, Encoding.UTF8);

        BoardProjectConfig loaded = BoardConfigLoader.Load(repoDir);
        Assert.True(loaded.EnableEvidenceBackedTestRepair);
        Assert.Equal(7, loaded.EvidenceBackedTestRepairMaxFiles);
        Assert.Equal(180, loaded.EvidenceBackedTestRepairMaxChangedLinesPerFile);

        string fpBefore = BoardConfigHotReloader.ComputeVerifyFingerprint(loaded);

        File.WriteAllText(cfgPath, """
        {
          "enableEvidenceBackedTestRepair": false,
          "evidenceBackedTestRepairMaxFiles": 3,
          "evidenceBackedTestRepairMaxChangedLinesPerFile": 60
        }
        """, Encoding.UTF8);
        File.SetLastWriteTimeUtc(cfgPath, DateTime.UtcNow.AddSeconds(2));

        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(loaded);
        Assert.True(refreshed);
        Assert.False(loaded.EnableEvidenceBackedTestRepair);
        Assert.Equal(3, loaded.EvidenceBackedTestRepairMaxFiles);
        Assert.Equal(60, loaded.EvidenceBackedTestRepairMaxChangedLinesPerFile);
        Assert.NotEqual(fpBefore, BoardConfigHotReloader.ComputeVerifyFingerprint(loaded));
    }

    // 行为: SVN Isolated 与 InPlaceBackup 模式下支持证据驱动测试自愈自动水合与 VCS 中立防作弊门禁，且 ProcessMergeAsync 合入前守卫同样拦截交卷后篡改
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task EvidenceBackedTestRepair_Svn_AndProcessMergePreCommitAntiCheatGuard(Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = Path.Combine(_tempRoot, $"svn-repair-repo-{isolationMode}");
        string dataDir = Path.Combine(_tempRoot, $"svn-repair-data-{isolationMode}");
        string wtRoot = Path.Combine(_tempRoot, $"svn-repair-wt-{isolationMode}");
        Directory.CreateDirectory(Path.Combine(repoDir, ".svn"));
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtRoot);
        InitGalaxyBoxLikeRepo(repoDir);

        BoardProjectConfig config = new()
        {
            RepositoryName = $"SvnRepair_{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = isolationMode,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireTestBeforeSubmit = false,
            AllowAgentSelfExpandScope = false,
            EnableEvidenceBackedTestRepair = true
        };

        string targetRelPath = "Engine/tests/GalaxyBox.Core.Tests/CatalogTests.cs";
        string baselineCatalogText = File.ReadAllText(Path.Combine(repoDir, targetRelPath.Replace('/', Path.DirectorySeparatorChar)));
        FakeSvnProcessRunner fakeSvn = new(targetRelPath, baselineCatalogText);

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, att);
        StubFailureEvidenceProvider evidenceProvider = new();
        TaskGovernanceService gov = new(
            taskRepo,
            govRepo,
            config,
            storage,
            notifier,
            messageService: null,
            testFailureEvidenceProvider: evidenceProvider,
            testProjectRootsResolver: SmartTestPresetResolver.DiscoverTestProjectRoots);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        SvnWorkspaceProvider vcs = new(config, fakeSvn, NullLogger<SvnWorkspaceProvider>.Instance);
        TaskDeliveryGateService deliveryGate = new(board, vcs, gov, testQueueService: null, storageService: storage);
        TaskExecutionCoordinator coord = new(
            board, gitManager: null, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs, governanceService: gov, processRunner: fakeSvn, deliveryGateService: deliveryGate);
        BoardMcpToolDispatcher mcp = new(
            board, coord, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            vcsProvider: vcs, governanceService: gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = $"SVN自愈-{isolationMode}",
            AutoMerge = true,
            AllowedScopes = ["Src/Game/**"],
            ExcludedScopes = ["Engine/**"],
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        VcsWorkspaceLease lease = await vcs.IsolateAsync(claimed, CancellationToken.None);
        board.BindExecutionContext(claimed.Id, "dev-svn", claimed.Title, null, lease.WorkspacePath);
        board.BindWorktreeLocation(claimed.Id, null, lease.WorkspacePath, lease.BaselineId);

        evidenceProvider.Set(claimed.Id, new TestFailureEvidence
        {
            RunId = "run-svn-fail-1",
            TaskId = claimed.Id,
            WorkingDirectory = lease.WorkspacePath,
            DirectFailedFiles = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { targetRelPath }
        });

        using JsonDocument expandDoc = await CallMcpAsync(mcp, "board_manage_governance", new
        {
            taskId = claimed.Id,
            action = "request_expand",
            paths = new[] { targetRelPath },
            reason = "SVN 测试自愈"
        });
        Assert.True(expandDoc.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("autoApproved").GetBoolean());

        string wsTarget = Path.Combine(lease.WorkspacePath, targetRelPath.Replace('/', Path.DirectorySeparatorChar));
        Assert.True(File.Exists(wsTarget));

        // 1) 违规删测 -> SubmitTaskDeliverableAsync 在 SVN Isolated & InPlaceBackup 下均抛 TEST_REPAIR_ANTI_CHEAT_VIOLATION
        File.WriteAllText(wsTarget, "namespace GalaxyBox.Core.Tests;\npublic class CatalogTests { }\n", Encoding.UTF8);
        fakeSvn.ModifiedRelativePath = targetRelPath;
        GovernanceGateException svnAntiCheatEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            coord.SubmitTaskDeliverableAsync(claimed.Id, "SVN 删测作弊", CancellationToken.None));
        Assert.Equal("TEST_REPAIR_ANTI_CHEAT_VIOLATION", svnAntiCheatEx.Code);

        // 2) 直接进入 MergeQueued（无先前交卷快照指纹）但工作区存在删测作弊 -> ProcessMergeAsync 的 preCommitGuard 同样拦截 TEST_REPAIR_ANTI_CHEAT_VIOLATION
        board.MarkSubmittedForMerge(claimed.Id, "绕过交卷直接入合入队列测 preCommitGuard");
        await coord.ProcessMergeAsync(board.GetTaskDetail(claimed.Id)!.Task, CancellationToken.None);
        TaskDetailSnapshot afterPreCommitBlock = board.GetTaskDetail(claimed.Id)!;
        Assert.NotEqual(Enum_TaskStatus.Done, afterPreCommitBlock.Task.Status);
        Assert.Contains("TEST_REPAIR_ANTI_CHEAT_VIOLATION", afterPreCommitBlock.Task.LastError ?? string.Empty);

        // 3) 恢复完整测试并做合法最小更新 -> 交卷并经 ProcessMergeAsync 正常合入完成
        board.RetryTask(claimed.Id);
        TaskItem reClaimed = board.TryClaimNextQueuedTask(t => t.Id == claimed.Id)!;
        board.BindExecutionContext(reClaimed.Id, "dev-svn-2", reClaimed.Title, null, lease.WorkspacePath);
        File.WriteAllText(wsTarget, baselineCatalogText.Replace("expected = 10", "expected = 15"), Encoding.UTF8);
        TaskItem submitted = await coord.SubmitTaskDeliverableAsync(reClaimed.Id, "SVN 合法修复", CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.MergeQueued, submitted.Status);
        await coord.ProcessMergeAsync(board.GetTaskDetail(reClaimed.Id)!.Task, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, board.GetTaskDetail(reClaimed.Id)!.Task.Status);

        await vcs.ReleaseIsolationAsync(board.GetTaskDetail(reClaimed.Id)!.Task, deleteBranch: false, CancellationToken.None);
    }

    private sealed class FakeSvnProcessRunner(string baselineRelPath, string baselineContent) : IProcessRunner
    {
        public string? ModifiedRelativePath { get; set; }

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            if (arguments.Count >= 1 && arguments[0] == "info")
            {
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "Revision: 100\n" });
            }

            if (arguments.Count >= 1 && arguments[0] == "status")
            {
                string statusOut = string.IsNullOrWhiteSpace(ModifiedRelativePath)
                    ? string.Empty
                    : $"M       {ModifiedRelativePath.Replace('/', Path.DirectorySeparatorChar)}\n";
                return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = statusOut });
            }

            if (arguments.Count >= 4 && arguments[0] == "cat" && arguments[1] == "-r" && arguments[2] == "BASE")
            {
                string reqPath = arguments[3].Replace('\\', '/');
                if (string.Equals(reqPath, baselineRelPath, StringComparison.OrdinalIgnoreCase))
                {
                    return Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = baselineContent });
                }

                return Task.FromResult(new CommandExecutionResult { ExitCode = 1, StandardError = "not found" });
            }

            return Task.FromResult(new CommandExecutionResult { ExitCode = 0 });
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0 });
    }

    private static void InitGalaxyBoxLikeRepo(string repoDir)
    {
        Directory.CreateDirectory(Path.Combine(repoDir, "Src", "Game"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Engine", "src", "Core"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Engine", "tests", "GalaxyBox.Core.Tests"));

        File.WriteAllText(
            Path.Combine(repoDir, "Src", "Game", "Feature.cs"),
            "namespace Game;\npublic static class Feature { public static int Version => 1; }\n",
            Encoding.UTF8);

        File.WriteAllText(
            Path.Combine(repoDir, "Engine", "src", "Core", "Engine.cs"),
            "namespace GalaxyBox.Core;\npublic static class Engine { public static int Tick => 1; }\n",
            Encoding.UTF8);

        File.WriteAllText(
            Path.Combine(repoDir, "Engine", "tests", "GalaxyBox.Core.Tests", "GalaxyBox.Core.Tests.csproj"),
            """
            <Project Sdk="Microsoft.NET.Sdk">
              <PropertyGroup>
                <TargetFramework>net10.0</TargetFramework>
                <IsTestProject>true</IsTestProject>
              </PropertyGroup>
            </Project>
            """,
            Encoding.UTF8);

        File.WriteAllText(
            Path.Combine(repoDir, "Engine", "tests", "GalaxyBox.Core.Tests", "TestContentIds.cs"),
            "namespace GalaxyBox.Core.Tests;\npublic static class TestContentIds { public const int ExpectedCount = 10; }\n",
            Encoding.UTF8);

        File.WriteAllText(
            Path.Combine(repoDir, "Engine", "tests", "GalaxyBox.Core.Tests", "CatalogTests.cs"),
            """
            using Xunit;
            namespace GalaxyBox.Core.Tests;

            public class CatalogTests
            {
                [Fact]
                public void CatalogCount_MatchesBaseline()
                {
                    int expected = 10;
                    Assert.Equal(expected, TestContentIds.ExpectedCount);
                }
            }
            """,
            Encoding.UTF8);

        File.WriteAllText(
            Path.Combine(repoDir, "Engine", "tests", "GalaxyBox.Core.Tests", "ExtraTests.cs"),
            """
            using Xunit;
            namespace GalaxyBox.Core.Tests;

            public class ExtraTests
            {
                [Fact]
                public void Extra_Works()
                {
                    Assert.Equal(1, 1);
                }
            }
            """,
            Encoding.UTF8);
    }

    private static async Task<JsonDocument> CallMcpAsync(BoardMcpToolDispatcher mcp, string toolName, object arguments)
    {
        string requestJson = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        });
        string? responseJson = await mcp.HandleJsonRpcAsync(requestJson, CancellationToken.None);
        Assert.False(string.IsNullOrWhiteSpace(responseJson));
        return JsonDocument.Parse(responseJson!);
    }

    // 行为: Git 主干推进新增测试方法后，未变基工单交卷按 merge-base 对比不误拦，变基后推送前门禁按 mergeWorktreePath + baseHeadHash 精准校验（P0-3）
    [Fact]
    public async Task Git_MergeBaseAndPrePushGuardOverrides_PreventFalsePositivesAndValidateRebasedCandidate()
    {
        string repoRoot = Path.Combine(_tempRoot, "p03-git-mergebase");
        string dataDir = Path.Combine(_tempRoot, "p03-git-data");
        Directory.CreateDirectory(Path.Combine(repoRoot, "Tests"));
        Directory.CreateDirectory(dataDir);

        RunGit(repoRoot, "init", "-b", "main");
        RunGit(repoRoot, "config", "user.email", "test@agentboard.local");
        RunGit(repoRoot, "config", "user.name", "AgentBoard Test");

        string baseTest = """
            using Xunit;
            public class SampleTests
            {
                [Fact]
                public void Case1()
                {
                    Assert.Equal("v1", GetValue());
                }
            }
            """;
        File.WriteAllText(Path.Combine(repoRoot, "Tests", "SampleTests.cs"), baseTest, Encoding.UTF8);
        RunGit(repoRoot, "add", ".");
        RunGit(repoRoot, "commit", "-m", "initial base");

        // 工单分支从 commit A 切出
        RunGit(repoRoot, "checkout", "-b", "task/t-p03");
        string taskTest = """
            using Xunit;
            public class SampleTests
            {
                [Fact]
                public void Case1()
                {
                    Assert.Equal("v2", GetValue());
                }
            }
            """;
        File.WriteAllText(Path.Combine(repoRoot, "Tests", "SampleTests.cs"), taskTest, Encoding.UTF8);
        RunGit(repoRoot, "add", ".");
        RunGit(repoRoot, "commit", "-m", "task update expected value");

        // 上游 main 在此期间向前推进，新增了 Case2（导致 main 上有 2 个 [Fact]，而工单分支上仍是 1 个 [Fact]）
        RunGit(repoRoot, "checkout", "main");
        string advancedMainTest = """
            using Xunit;
            public class SampleTests
            {
                [Fact]
                public void Case1()
                {
                    Assert.Equal("v1", GetValue());
                }

                [Fact]
                public void Case2_AddedUpstream()
                {
                    Assert.Equal(2, 1 + 1);
                }
            }
            """;
        File.WriteAllText(Path.Combine(repoRoot, "Tests", "SampleTests.cs"), advancedMainTest, Encoding.UTF8);
        RunGit(repoRoot, "add", ".");
        RunGit(repoRoot, "commit", "-m", "upstream adds Case2");
        string mainHead = RunGitOutput(repoRoot, "rev-parse", "HEAD").Trim();

        // 切回任务分支以供未变基交卷检查
        RunGit(repoRoot, "checkout", "task/t-p03");

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "P03Git",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            BaseBranch = "main",
            VcsKind = Enum_VcsKind.Git
        };
        SqliteTaskRepository taskRepo = new(Path.Combine(dataDir, "board.db"));
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskStorageService storage = new(taskRepo, cfg, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, storageService: storage);
        StubFailureEvidenceProvider evidenceProvider = new();
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        gov.AttachTestFailureEvidenceProvider(evidenceProvider, (r, _) => ["Tests/"]);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "git-p03",
            AllowedScopes = ["Src/**"],
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask();
        board.BindWorktreeLocation(task.Id, "task/t-p03", repoRoot);
        task = board.GetTaskDetail(task.Id)!.Task;

        evidenceProvider.Set(task.Id, new TestFailureEvidence
        {
            RunId = "run-p03",
            TaskId = task.Id,
            DirectFailedFiles = new HashSet<string>(["Tests/SampleTests.cs"], StringComparer.OrdinalIgnoreCase),
            FailedTestRoots = new HashSet<string>(["Tests/"], StringComparer.OrdinalIgnoreCase),
            CapturedAtUtc = DateTimeOffset.UtcNow
        });
        var (_, autoApproved, _) = gov.RequestExpandScope(task.Id, ["Tests/SampleTests.cs"], "update expected value");
        Assert.True(autoApproved);

        ProcessRunner runner = new();
        GitWorkspaceManager gitMgr = new(cfg, runner, new TestExecutionQueueService(board, runner, notifier, NullLogger<TestExecutionQueueService>.Instance));
        GitVcsWorkspaceProvider vcs = new(gitMgr, cfg, runner);
        TaskDeliveryGateService gate = new(board, vcs, gov);

        // 1. 交卷前：ExportBaselineBytesAsync 按 merge-base（1 个 [Fact]）比对任务分支（1 个 [Fact]），绝不因 main 新增 Case2 而误判删测
        await gate.EnsureEvidenceBackedTestRepairsValidAsync(task, ["Tests/SampleTests.cs"], CancellationToken.None);

        // 2. 变基后预推门禁：使用 mergeWorktreePath + baseHeadHash(mainHead) 精准校验变基后的真实候选文件
        string fakeMergeWorktree = Path.Combine(_tempRoot, "p03-fake-merge-wt");
        Directory.CreateDirectory(Path.Combine(fakeMergeWorktree, "Tests"));
        string validRebasedTest = """
            using Xunit;
            public class SampleTests
            {
                [Fact]
                public void Case1()
                {
                    Assert.Equal("v2", GetValue());
                }

                [Fact]
                public void Case2_AddedUpstream()
                {
                    Assert.Equal(2, 1 + 1);
                }
            }
            """;
        File.WriteAllText(Path.Combine(fakeMergeWorktree, "Tests", "SampleTests.cs"), validRebasedTest, Encoding.UTF8);
        await gate.EnsureEvidenceBackedTestRepairsValidAsync(
            task,
            ["Tests/SampleTests.cs"],
            CancellationToken.None,
            candidateWorkspacePathOverride: fakeMergeWorktree,
            baselineRefOverride: mainHead);

        // 若变基结果在 mergeWorktree 中删除了上游新增的 Case2，预推门禁必须精准拦截
        File.WriteAllText(Path.Combine(fakeMergeWorktree, "Tests", "SampleTests.cs"), taskTest, Encoding.UTF8);
        GovernanceGateException cheatEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            gate.EnsureEvidenceBackedTestRepairsValidAsync(
                task,
                ["Tests/SampleTests.cs"],
                CancellationToken.None,
                candidateWorkspacePathOverride: fakeMergeWorktree,
                baselineRefOverride: mainHead));
        Assert.Equal("TEST_REPAIR_ANTI_CHEAT_VIOLATION", cheatEx.Code);
    }

    // 行为: Claim→Dispatch 原子 onClaimed 登记与 StartImplementationAsync 均受 in-flight 保护，且 RequeueTaskAsync 先取消残留测试（P1-1 / P1-2）
    [Fact]
    public async Task InFlightFencing_CoversClaimAndStartImplementation_AndRequeueCancelsTests()
    {
        string repoRoot = Path.Combine(_tempRoot, "p11-fencing");
        string dataDir = Path.Combine(_tempRoot, "p11-data");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(dataDir);
        BoardProjectConfig cfg = new()
        {
            RepositoryName = "P11Fencing",
            RepositoryRoot = repoRoot,
            DataDirectory = dataDir,
            DefaultAdapter = "gate-launch",
            MaxConcurrency = 4,
            MaxConcurrentTestRuns = 1,
            VerifyCommands = ["echo p11"]
        };
        SqliteTaskRepository taskRepo = new(Path.Combine(dataDir, "board.db"));
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskStorageService storage = new(taskRepo, cfg, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, storageService: storage);
        GateLaunchAdapter gateAdapter = new("gate-launch");
        HarnessAdapterRegistry adapters = new([gateAdapter]);
        SessionWakeHub wakeHub = new(notifier);
        RecordingReleaseVcsProvider vcs = new(repoRoot, () => { });
        bool testCancelled = false;
        CancellableBlockingProcessRunner testRunner = new(() => testCancelled = true);
        TestExecutionQueueService testQueue = new(board, testRunner, notifier, NullLogger<TestExecutionQueueService>.Instance, vcsProvider: vcs);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            adapters,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            testQueueService: testQueue);

        // 1. TryClaimNextQueuedTask 的 onClaimed 在锁内执行，且 ManualStartQueuedTask 认领瞬间即已进入 in-flight，巡检 CAS 严禁误回收
        bool onClaimedCalled = false;
        TaskItem t1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "claim-atomic",
            AdapterName = "gate-launch",
            PublishImmediately = true
        });
        TaskItem? claimed = board.TryClaimNextQueuedTask(onClaimed: item =>
        {
            onClaimedCalled = item.Id == t1.Id;
        });
        Assert.NotNull(claimed);
        Assert.True(onClaimedCalled);

        TaskItem tManual = board.CreateTask(new CreateTaskRequest
        {
            Title = "manual-start-fenced",
            AdapterName = "gate-launch",
            PublishImmediately = true
        });
        coordinator.ManualStartQueuedTask(tManual.Id);
        // 认领后尚未进入/完成 LaunchSessionAsync 期间，in-flight 必须已生效
        Assert.True(coordinator.IsDispatchInFlight(tManual.Id));
        Assert.False(board.TryReturnOrphanedClaimedTaskToQueued(tManual.Id, "probe-manual", coordinator.IsDispatchInFlight));
        await gateAdapter.EnteredLaunch.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        gateAdapter.AllowFinish.TrySetResult("sess-manual");
        await coordinator.WaitForInFlightDispatchesAsync(TestAsyncWaitHelper.DefaultTimeout, CancellationToken.None);
        Assert.False(coordinator.IsDispatchInFlight(tManual.Id));

        // 2. StartImplementationAsync(launchNewSession: true) 拉起会话期间受 in-flight 保护
        GateLaunchAdapter gateAdapter2 = new("gate-launch-2");
        HarnessAdapterRegistry adapters2 = new([gateAdapter2]);
        TaskExecutionCoordinator coordinator2 = new(
            board,
            gitManager: null,
            adapters2,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            testQueueService: testQueue);
        TaskItem t2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "start-impl-fenced",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "gate-launch-2",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask();
        board.MarkPlanSubmitted(t2.Id, "plan summary", null);
        Task<TaskItem> startTask = coordinator2.StartImplementationAsync(t2.Id, launchNewSession: true, cancellationToken: CancellationToken.None);
        await gateAdapter2.EnteredLaunch.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        Assert.True(coordinator2.IsDispatchInFlight(t2.Id));
        Assert.False(board.TryReturnOrphanedClaimedTaskToQueued(t2.Id, "probe-start-impl", coordinator2.IsDispatchInFlight));
        gateAdapter2.AllowFinish.TrySetResult("sess-start-impl");
        TaskItem started = await startTask.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        Assert.Equal("sess-start-impl", started.SessionId);
        Assert.False(coordinator2.IsDispatchInFlight(t2.Id));

        // 3. RequeueTaskAsync 重置前取消残留托管测试
        TestRunRecord run = testQueue.EnqueueTaskTestRun(t2.Id);
        await testRunner.EnteredRun.Task.WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        await coordinator2.RequeueTaskAsync(t2.Id, "manual requeue", CancellationToken.None);
        TestRunRecord? runAfter = await testQueue.WaitForCompletionAsync(run.RunId, CancellationToken.None).WaitAsync(TestAsyncWaitHelper.DefaultTimeout);
        Assert.Equal(Enum_TestRunStatus.Cancelled, runAfter!.Status);
        Assert.True(testCancelled);
    }

    private static string RunGitOutput(string workingDir, params string[] args)
    {
        ProcessStartInfo psi = new("git")
        {
            WorkingDirectory = workingDir,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true
        };
        foreach (string a in args)
        {
            psi.ArgumentList.Add(a);
        }

        TestAsyncWaitHelper.ProcessRunResult result = TestAsyncWaitHelper.RunProcessWithTimeout(psi, TimeSpan.FromSeconds(30));
        if (result.TimedOut)
        {
            throw new TimeoutException($"git {string.Join(' ', args)} timed out (30s): {result.StandardOutput} {result.StandardError}");
        }
        if (result.ExitCode != 0)
        {
            throw new InvalidOperationException($"git {string.Join(' ', args)} failed ({result.ExitCode}): {result.StandardOutput} {result.StandardError}");
        }
        return result.StandardOutput;
    }

    private static void RunGit(string workingDir, params string[] args)
    {
        ProcessStartInfo psi = new("git")
        {
            WorkingDirectory = workingDir,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true
        };
        foreach (string a in args)
        {
            psi.ArgumentList.Add(a);
        }

        TestAsyncWaitHelper.ProcessRunResult result = TestAsyncWaitHelper.RunProcessWithTimeout(psi, TimeSpan.FromSeconds(30));
        if (result.TimedOut)
        {
            throw new TimeoutException($"git {string.Join(' ', args)} timed out (30s): {result.StandardOutput} {result.StandardError}");
        }
        if (result.ExitCode != 0)
        {
            throw new InvalidOperationException($"git {string.Join(' ', args)} failed ({result.ExitCode}): {result.StandardOutput} {result.StandardError}");
        }
    }

    private sealed class StubFailureEvidenceProvider : ITestFailureEvidenceProvider
    {
        private readonly ConcurrentDictionary<long, TestFailureEvidence> _map = new();

        public void Set(long taskId, TestFailureEvidence evidence) => _map[taskId] = evidence;

        public TestFailureEvidence? GetLatestFailureEvidence(long taskId)
            => _map.TryGetValue(taskId, out TestFailureEvidence? ev) ? ev : null;
    }

    private sealed class FastOkProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }

    private sealed class CancellableBlockingProcessRunner(Action onCancelled) : IProcessRunner
    {
        public TaskCompletionSource<bool> EnteredRun { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => WaitUntilCancelledAsync(cancellationToken);

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
            => WaitUntilCancelledAsync(cancellationToken);

        private async Task<CommandExecutionResult> WaitUntilCancelledAsync(CancellationToken ct)
        {
            EnteredRun.TrySetResult(true);
            try
            {
                await Task.Delay(Timeout.InfiniteTimeSpan, ct).ConfigureAwait(false);
                return new CommandExecutionResult { ExitCode = 0 };
            }
            catch (OperationCanceledException)
            {
                onCancelled();
                throw;
            }
        }
    }

    private sealed class RecordingReleaseVcsProvider(string workspaceDir, Action onRelease) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Directory,
            SupportsBranch = false,
            SupportsLocalCommit = false,
            SupportsRemoteBranchPush = false,
            UsesInPlaceWorkspace = false,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("base-1");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsWorkspaceLease { WorkspacePath = workspaceDir, BaselineId = "base-1" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath));

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
        {
            onRelease();
            return Task.CompletedTask;
        }

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base-1", Fingerprint = "fp-1", IsClean = true });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmitted,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult { Succeeded = true });
    }

    private sealed class RecordingCancelAdapter(string name) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public ConcurrentBag<string> CancelledSessionIds { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterLaunchResult { SessionId = "stub-sess", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running, UpdateTimeUtc = DateTimeOffset.UtcNow });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelledSessionIds.Add(sessionId);
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class GateLaunchAdapter(string name) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public TaskCompletionSource<bool> EnteredLaunch { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);
        public TaskCompletionSource<string> AllowFinish { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);

        public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            EnteredLaunch.TrySetResult(true);
            string sid = await AllowFinish.Task.WaitAsync(cancellationToken).ConfigureAwait(false);
            return new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle };
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running, UpdateTimeUtc = DateTimeOffset.UtcNow });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
