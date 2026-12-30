using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Services;
using AgentBoard.Cli;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Protocol;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 工单 #69 Core 治理与存储底座回归测试：
/// 覆盖全 6 VCS 模式 IsExcludedOverride 精确豁免与混合水合、授权/通配守卫、生产文件不被 TestRepairAntiCheatGuard 误杀、
/// 部分批准与 UpdateScopeRevision AddedPathsJson 落库、旧库列迁移、终态 Pending->Superseded 自动清理、
/// 复合审计意见拆分计数与上限轮降级、TaskSessionRecord.Purpose 保留、TransientNetworkFailed 诊断与配置热重载。
/// </summary>
public sealed class CoreGovernanceStorageFoundationTests : IDisposable
{
    private readonly string _tempRoot;
    private readonly ProcessRunner _runner = new();

    public CoreGovernanceStorageFoundationTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-core-gov-69-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                foreach (string file in Directory.EnumerateFiles(_tempRoot, "*", SearchOption.AllDirectories))
                {
                    try
                    {
                        FileAttributes attrs = File.GetAttributes(file);
                        if ((attrs & FileAttributes.ReadOnly) != 0)
                        {
                            File.SetAttributes(file, attrs & ~FileAttributes.ReadOnly);
                        }
                    }
                    catch
                    {
                        // 忽略临时文件只读位清理异常
                    }
                }

                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理异常
        }
    }

    // 行为: 全 6 种 VCS/隔离模式下，父单精确 IsExcludedOverride 豁免支持已在 AllowedScopes 内的混合路径补水合，保留完整 ApprovalSource，且大改生产文件不被 TestRepairAntiCheatGuard 误杀
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task ExcludedOverride_ExactPathAndMixedHydration_WorksAcrossAllSixVcsModes_WithoutTriggeringTestRepairGuard(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = CreateSubDir($"exov-{vcsKind}-{isolationMode}-repo");
        string dataDir = CreateSubDir($"exov-{vcsKind}-{isolationMode}-data");
        string wtDir = CreateSubDir($"exov-{vcsKind}-{isolationMode}-wt");

        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        string allowedFile = Path.Combine(repoDir, "Src", "Allowed.cs");
        string excludedProdFile = Path.Combine(repoDir, "Src", "TestContentIds.cs");
        File.WriteAllText(allowedFile, "public static class Allowed { public const int V = 1; }\n", Encoding.UTF8);
        File.WriteAllText(excludedProdFile, "public static class TestContentIds { public const int A = 1; }\n", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryId = $"repo-{vcsKind}-{isolationMode}",
            RepositoryName = $"Repo-{vcsKind}-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AutoStageInScopeChangesOnVerifyOrSubmit = true,
            EnableEvidenceBackedTestRepair = true,
            EvidenceBackedTestRepairMaxFiles = 1,
            EvidenceBackedTestRepairMaxChangedLinesPerFile = 20
        };

        IVcsWorkspaceProvider provider;
        if (vcsKind == Enum_VcsKind.Git)
        {
            await TestGitHelper.InitRepoAsync(_runner, repoDir);
            await TestGitHelper.CommitAllAsync(_runner, repoDir, "init");
            GitWorkspaceManager gitManager = new(config, _runner);
            provider = new GitVcsWorkspaceProvider(gitManager, config, _runner);
        }
        else if (vcsKind == Enum_VcsKind.Svn)
        {
            FakeSvnRunner svnRunner = new(new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase)
            {
                ["Src/Allowed.cs"] = File.ReadAllBytes(allowedFile),
                ["Src/TestContentIds.cs"] = File.ReadAllBytes(excludedProdFile)
            });
            provider = new SvnWorkspaceProvider(config, svnRunner);
        }
        else
        {
            provider = new DirectorySnapshotWorkspaceProvider(config);
        }

        try
        {
            (TaskBoardService board, TaskGovernanceService gov, _, _) = BuildBoardStack(config);
            TaskItem parent = board.CreateTask(new CreateTaskRequest
            {
                Title = "父单",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                PublishImmediately = false
            });
            // 注意：将 Src/TestContentIds.cs 同时放进 AllowedScopes 与 ExcludedScopes，刻意制造
            // “已在 AllowedScopes 内、仅解除 ExcludedScopes”的混合豁免场景，检验非 Git 水合不漏拷贝/预备份。
            TaskItem child = board.CreateTask(new CreateTaskRequest
            {
                Title = "子单",
                ParentTaskId = parent.Id,
                AllowedScopes = ["Src/Allowed.cs", "Src/TestContentIds.cs"],
                ExcludedScopes = ["Src/TestContentIds.cs"],
                PublishImmediately = true
            });
            TaskItem claimed = board.TryClaimNextQueuedTask(t => t.Id == child.Id)!;
            VcsWorkspaceLease lease = await provider.IsolateAsync(claimed, CancellationToken.None);
            board.BindWorktreeLocation(claimed.Id, lease.BranchName ?? string.Empty, lease.WorkspacePath, lease.BaselineId);
            TaskItem activeChild = board.GetTaskDetail(claimed.Id)!.Task;

            // 豁免前：修改黑名单生产文件必被拦截
            ScopeEvaluationResult beforeEval = gov.EvaluateChangedPaths(activeChild, ["Src/TestContentIds.cs"]);
            Assert.True(beforeEval.ShouldBlock);
            Assert.Contains("Src/TestContentIds.cs", beforeEval.ExcludedViolations);

            // 父单显式开启 allowExcludedOverride 批准精确路径豁免
            var (revision, newlyAdded) = gov.ApproveExpandScope(
                activeChild.Id,
                pendingRevisionId: null,
                paths: ["Src/TestContentIds.cs"],
                reason: "需要新增共享测试内容常量",
                approvalText: "父单授权精确修改 Src/TestContentIds.cs",
                approvedBy: $"task:#{parent.Id}",
                approvalSource: $"agent:parent_task:{parent.Id}",
                callerFromTaskId: parent.Id,
                allowExcludedOverride: true);

            Assert.True(revision.IsExcludedOverride);
            Assert.Equal($"agent:parent_task:{parent.Id}", revision.ApprovalSource);
            Assert.NotEqual(TaskGovernanceService.EVIDENCE_BACKED_TEST_REPAIR_APPROVAL_SOURCE, revision.ApprovalSource);

            // 红线 3：证据自愈路径集合不得污染，防作弊守卫不会误杀生产文件
            Assert.Empty(gov.GetEvidenceBackedTestRepairApprovedPaths(activeChild.Id));
            IReadOnlyList<string> exemptions = gov.GetApprovedExcludedScopeExemptions(activeChild.Id);
            Assert.Contains("Src/TestContentIds.cs", exemptions, StringComparer.OrdinalIgnoreCase);

            // 混合路径补水合：即便 Src/TestContentIds.cs 原先已在 AllowedScopes 中，仍须并入水合集合
            IReadOnlyList<string> pathsToHydrate = TaskGovernanceService.ResolvePathsToHydrateAfterExpand(
                revision,
                autoApproved: true,
                newlyAdded);
            Assert.Contains("Src/TestContentIds.cs", pathsToHydrate, StringComparer.OrdinalIgnoreCase);

            TaskItem updatedChild = board.GetTaskDetail(activeChild.Id)!.Task;
            await provider.HydrateExpandedScopesAsync(updatedChild, pathsToHydrate, CancellationToken.None);

            // 在工作区大改生产文件（60 行 > EvidenceBackedTestRepairMaxChangedLinesPerFile=20）
            string targetInWorkspace = Path.Combine(lease.WorkspacePath, "Src", "TestContentIds.cs");
            Assert.True(File.Exists(targetInWorkspace), $"[{vcsKind}/{isolationMode}] 水合后目标文件应存在：{targetInWorkspace}");

            StringBuilder largeProdChange = new();
            largeProdChange.AppendLine("public static class TestContentIds");
            largeProdChange.AppendLine("{");
            for (int i = 1; i <= 60; i++)
            {
                largeProdChange.AppendLine($"    public const int Id{i} = {i};");
            }
            largeProdChange.AppendLine("}");
            File.WriteAllText(targetInWorkspace, largeProdChange.ToString(), Encoding.UTF8);

            // 范围评估与交付门禁均应放行，且防作弊守卫不会误杀生产文件
            ScopeEvaluationResult afterEval = gov.EvaluateChangedPaths(updatedChild, ["Src/TestContentIds.cs"]);
            Assert.False(afterEval.IsViolation);
            gov.EnsureScopeAllowedForDelivery(updatedChild, ["Src/TestContentIds.cs"]);

            TaskDeliveryGateService deliveryGate = new(board, provider, gov);
            await deliveryGate.EnsureEvidenceBackedTestRepairsValidAsync(
                updatedChild,
                ["Src/TestContentIds.cs"],
                CancellationToken.None);

            // Git 模式下同步验证 PrepareCandidateAsync 传入 GetApprovedExcludedScopeExemptions 可自动暂存提交
            if (vcsKind == Enum_VcsKind.Git)
            {
                VcsPrepareCandidateResult prep = await provider.PrepareCandidateAsync(
                    updatedChild,
                    "feat: update shared content ids",
                    updatedChild.AllowedScopes,
                    updatedChild.ExcludedScopes,
                    gov.GetApprovedExcludedScopeExemptions(updatedChild.Id),
                    CancellationToken.None);
                Assert.True(prep.AutoCommitted, $"[{vcsKind}/{isolationMode}] 豁免文件应被自动暂存提交");
            }

            updatedChild.Status = Enum_TaskStatus.Cancelled;
            await provider.ReleaseIsolationAsync(updatedChild, deleteBranch: true, CancellationToken.None);
        }
        finally
        {
            (provider as IDisposable)?.Dispose();
        }
    }

    // 行为: allowExcludedOverride 强校验授权（无视 AllowAgentSelfExpandScope，禁 Worker 自批/非所属父单）、必填 approvalText、禁通配符/目录路径
    [Fact]
    public void ApproveExpandScope_ExcludedOverride_EnforcesStrictAuthApprovalTextAndExactPathGuards()
    {
        string repoDir = CreateSubDir("exov-guards-repo");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        File.WriteAllText(Path.Combine(repoDir, "Src", "Secret.cs"), "class Secret {}", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryName = "GuardRepo",
            RepositoryRoot = repoDir,
            DataDirectory = CreateSubDir("exov-guards-data"),
            AllowAgentSelfExpandScope = true, // 即使放开自扩范围，Worker 也绝对不可自拆 ExcludedScopes
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared
        };
        (TaskBoardService board, TaskGovernanceService gov, _, _) = BuildBoardStack(config);

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "所属父单", ExecutionMode = Enum_ExecutionMode.PlanOnly });
        TaskItem otherTask = board.CreateTask(new CreateTaskRequest { Title = "无关工单" });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "受控子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/Allowed.cs"],
            ExcludedScopes = ["Src/Secret.cs"]
        });
        TaskItem standalone = board.CreateTask(new CreateTaskRequest
        {
            Title = "无父单独立工单",
            AllowedScopes = ["Src/Allowed.cs"],
            ExcludedScopes = ["Src/Secret.cs"]
        });

        // 1) Worker 自批（callerFromTaskId == child.Id）即使 AllowAgentSelfExpandScope=true 也必被拒
        Assert.Throws<InvalidOperationException>(() => gov.ApproveExpandScope(
            child.Id,
            paths: ["Src/Secret.cs"],
            approvalText: "尝试自拆黑名单",
            approvedBy: $"task:#{child.Id}",
            approvalSource: $"agent:parent_task:{child.Id}",
            callerFromTaskId: child.Id,
            allowExcludedOverride: true));

        // 2) 非所属父单（otherTask.Id）越权审批必被拒
        Assert.Throws<InvalidOperationException>(() => gov.ApproveExpandScope(
            child.Id,
            paths: ["Src/Secret.cs"],
            approvalText: "无关工单尝试越权",
            approvedBy: $"task:#{otherTask.Id}",
            approvalSource: $"agent:parent_task:{otherTask.Id}",
            callerFromTaskId: otherTask.Id,
            allowExcludedOverride: true));

        // 3) 无父单工单通过 Agent 通道必被拒
        Assert.Throws<InvalidOperationException>(() => gov.ApproveExpandScope(
            standalone.Id,
            paths: ["Src/Secret.cs"],
            approvalText: "独立工单 Agent 尝试豁免",
            approvedBy: "agent",
            approvalSource: "agent:cli",
            callerFromTaskId: null,
            allowExcludedOverride: true));

        // 4) 缺少 approvalText（即便父单或 user:ui）必被拒
        Assert.Throws<InvalidOperationException>(() => gov.ApproveExpandScope(
            child.Id,
            paths: ["Src/Secret.cs"],
            approvalText: "   ",
            approvedBy: $"task:#{parent.Id}",
            approvalSource: $"agent:parent_task:{parent.Id}",
            callerFromTaskId: parent.Id,
            allowExcludedOverride: true));

        Assert.Throws<InvalidOperationException>(() => gov.ApproveExpandScope(
            standalone.Id,
            paths: ["Src/Secret.cs"],
            approvalText: null,
            approvedBy: "user",
            approvalSource: "user:ui",
            allowExcludedOverride: true));

        // 5) 禁止通配符（* / ?）、尾 / 以及已存在目录路径
        foreach (string badPath in new[] { "Src/**", "Src/*.cs", "Src/Secre?.cs", "Src/", "Src" })
        {
            Assert.Throws<ArgumentException>(() => gov.ApproveExpandScope(
                child.Id,
                paths: [badPath],
                approvalText: "尝试通配豁免",
                approvedBy: $"task:#{parent.Id}",
                approvalSource: $"agent:parent_task:{parent.Id}",
                callerFromTaskId: parent.Id,
                allowExcludedOverride: true));
        }

        // 6) 人工 user:ui 带非空 approvalText 与精确路径可放行无父单工单
        var (humanRev, _) = gov.ApproveExpandScope(
            standalone.Id,
            paths: ["Src/Secret.cs"],
            approvalText: "人工确认允许修改该精确文件",
            approvedBy: "user",
            approvalSource: "user:ui",
            allowExcludedOverride: true);
        Assert.True(humanRev.IsExcludedOverride);
        Assert.Equal("user:ui", humanRev.ApprovalSource);
        Assert.Contains("Src/Secret.cs", gov.GetApprovedExcludedScopeExemptions(standalone.Id));
    }

    // 行为: 部分批准 Pending 申请时精确更新 AddedPathsJson、为剩余路径插入 Rejected 记录、仅发送一次合并通知，并兼容旧 SQLite 表自动迁移 IsExcludedOverride 列
    [Fact]
    public void PartialApproveExpandScope_UpdatesAddedPathsJson_InsertsRejectedRemainder_AndMigratesLegacyDb()
    {
        string dataDir = CreateSubDir("partial-approve-data");
        BoardProjectConfig config = new()
        {
            RepositoryName = "PartialRepo",
            RepositoryRoot = _tempRoot,
            DataDirectory = dataDir,
            AllowAgentSelfExpandScope = false
        };
        (TaskBoardService board, TaskGovernanceService gov, TaskMessageService msgSvc, SqliteTaskRepository repo) = BuildBoardStack(config);

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "父单", ExecutionMode = Enum_ExecutionMode.PlanOnly });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/Base.cs"]
        });

        // 子单申请 3 个文件，进入 Pending
        var (pending, autoApproved, _) = gov.RequestExpandScope(
            child.Id,
            ["Src/A.cs", "Src/B.cs", "Src/C.cs"],
            reason: "需要修改 A/B/C 三个文件");
        Assert.False(autoApproved);
        Assert.Equal(Enum_ScopeRevisionStatus.Pending, pending.Status);

        // 父单仅批准子集 ["Src/A.cs"]
        var (approvedRev, newlyAdded) = gov.ApproveExpandScope(
            child.Id,
            pendingRevisionId: pending.Id,
            paths: ["Src/A.cs"],
            reason: "仅放行 A.cs，B/C 请保持不动",
            approvalText: "部分批准 A.cs",
            approvedBy: $"task:#{parent.Id}",
            approvalSource: $"agent:parent_task:{parent.Id}",
            callerFromTaskId: parent.Id);

        Assert.Equal(pending.Id, approvedRev.Id);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, approvedRev.Status);
        Assert.Equal(["Src/A.cs"], approvedRev.AddedPaths);
        Assert.Equal(["Src/A.cs"], newlyAdded);

        // 从 SQLite 重新读取，确认 UpdateScopeRevision 已落库更新 AddedPathsJson 且未静默放行 B/C
        IReadOnlyList<TaskScopeRevision> persistedRevs = new SqliteTaskGovernanceRepository(repo).GetScopeRevisions(child.Id);
        TaskScopeRevision reloadedApproved = persistedRevs.Single(r => r.Id == pending.Id);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, reloadedApproved.Status);
        Assert.Equal(["Src/A.cs"], reloadedApproved.AddedPaths);

        TaskScopeRevision rejectedRemainder = persistedRevs.Single(r => r.Status == Enum_ScopeRevisionStatus.Rejected);
        Assert.Equal(["Src/B.cs", "Src/C.cs"], rejectedRemainder.AddedPaths);
        Assert.False(rejectedRemainder.IsExcludedOverride);

        TaskItem refreshedChild = board.GetTaskDetail(child.Id)!.Task;
        Assert.Contains("Src/A.cs", refreshedChild.AllowedScopes);
        Assert.DoesNotContain("Src/B.cs", refreshedChild.AllowedScopes);
        Assert.DoesNotContain("Src/C.cs", refreshedChild.AllowedScopes);

        // 子单邮箱仅收到一次通知，同时包含批准项与拒绝项
        IReadOnlyList<TaskMessage> childMessages = msgSvc.GetMessages(child.Id);
        Assert.Single(childMessages);
        Assert.Contains("Src/A.cs", childMessages[0].Content, StringComparison.Ordinal);
        Assert.Contains("Src/B.cs", childMessages[0].Content, StringComparison.Ordinal);
        Assert.Contains("Src/C.cs", childMessages[0].Content, StringComparison.Ordinal);
        Assert.Contains("部分批准", childMessages[0].Content, StringComparison.Ordinal);

        // 兼容旧库迁移测试：构造不含 IsExcludedOverride 列的旧 TaskScopeRevisions 表并验证自动补列
        string legacyDbPath = Path.Combine(CreateSubDir("legacy-db"), "legacy.db");
        using (SqliteConnection conn = new($"Data Source={legacyDbPath}"))
        {
            conn.Open();
            using SqliteCommand cmd = conn.CreateCommand();
            cmd.CommandText = """
                CREATE TABLE TaskScopeRevisions (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    TaskId INTEGER NOT NULL,
                    Revision INTEGER NOT NULL,
                    PlanVersionId INTEGER NULL,
                    AddedPathsJson TEXT NOT NULL DEFAULT '[]',
                    CumulativePathsJson TEXT NOT NULL DEFAULT '[]',
                    ApprovedBy TEXT NOT NULL DEFAULT '',
                    ApprovalSource TEXT NOT NULL DEFAULT '',
                    ApprovalText TEXT NULL,
                    Reason TEXT NULL,
                    Status INTEGER NOT NULL DEFAULT 0,
                    CreatedAtUtc TEXT NOT NULL
                );
                INSERT INTO TaskScopeRevisions (TaskId, Revision, AddedPathsJson, CumulativePathsJson, ApprovedBy, ApprovalSource, Status, CreatedAtUtc)
                VALUES (1, 1, '["Src/Old.cs"]', '["Src/Old.cs"]', 'user', 'user:ui', 0, '2026-01-01T00:00:00Z');
                """;
            cmd.ExecuteNonQuery();
        }

        SqliteTaskRepository migratedRepo = new(legacyDbPath);
        migratedRepo.Initialize();
        SqliteTaskGovernanceRepository migratedGovRepo = new(migratedRepo);
        IReadOnlyList<TaskScopeRevision> legacyRows = migratedGovRepo.GetScopeRevisions(1);
        Assert.Single(legacyRows);
        Assert.False(legacyRows[0].IsExcludedOverride);
        Assert.Equal(["Src/Old.cs"], legacyRows[0].AddedPaths);
    }

    // 行为: 4 处终态事务（CancelTask / MarkDeliveredOnBranch / MarkMergeSucceeded / MarkCompletedManually）与直接清理均自动把遗留 Pending 范围申请置为 Superseded
    [Fact]
    public void TerminalTransitions_AutoClosePendingScopeRevisions_AsSuperseded()
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "TerminalCleanupRepo",
            RepositoryRoot = _tempRoot,
            DataDirectory = CreateSubDir("terminal-cleanup-data"),
            AllowAgentSelfExpandScope = false,
            RequireParentAuditRound = false
        };
        (TaskBoardService board, TaskGovernanceService gov, _, SqliteTaskRepository repo) = BuildBoardStack(config);
        SqliteTaskGovernanceRepository govRepo = new(repo);

        TaskItem CreateWithPending(string title, bool claim = true)
        {
            TaskItem t = board.CreateTask(new CreateTaskRequest
            {
                Title = title,
                AllowedScopes = ["Src/Init.cs"],
                PublishImmediately = true
            });
            if (claim)
            {
                board.TryClaimNextQueuedTask(x => x.Id == t.Id);
            }
            var (pending, auto, _) = gov.RequestExpandScope(t.Id, ["Src/Extra.cs"], "等待审批");
            Assert.False(auto);
            Assert.Equal(Enum_ScopeRevisionStatus.Pending, pending.Status);
            return board.GetTaskDetail(t.Id)!.Task;
        }

        // 1) CancelTask
        TaskItem tCancel = CreateWithPending("终态-Cancel");
        board.CancelTask(tCancel.Id, Enum_CancelCascadePolicy.DetachDependents, "取消不再需要");

        // 2) MarkDeliveredOnBranch
        TaskItem tBranch = CreateWithPending("终态-BranchDelivered");
        board.MarkDeliveredOnBranch(tBranch.Id, "abc123456789", "分支交付完成");

        // 3) MarkMergeSucceeded
        TaskItem tMerged = CreateWithPending("终态-MergeSucceeded");
        board.MarkMergeSucceeded(tMerged.Id, "def987654321", "已合入主分支");

        // 4) MarkCompletedManually
        TaskItem tManual = CreateWithPending("终态-CompletedManually");
        board.MarkCompletedManually(tManual.Id, "111222333444", "手动标记完成");

        // 5) Workflow 直接写终态时调用 ClosePendingScopeRevisionsOnTerminalUnderTransaction
        TaskItem tWorkflow = CreateWithPending("终态-WorkflowDirect");
        int closedByWf = 0;
        repo.ExecuteInTransaction(() =>
        {
            closedByWf = gov.ClosePendingScopeRevisionsOnTerminalUnderTransaction(tWorkflow.Id, "工作流完成");
        });
        Assert.Equal(1, closedByWf);

        foreach (long id in new[] { tCancel.Id, tBranch.Id, tMerged.Id, tManual.Id, tWorkflow.Id })
        {
            IReadOnlyList<TaskScopeRevision> revs = govRepo.GetScopeRevisions(id);
            Assert.DoesNotContain(revs, r => r.Status == Enum_ScopeRevisionStatus.Pending);
            TaskScopeRevision superseded = Assert.Single(revs, r => r.Status == Enum_ScopeRevisionStatus.Superseded);
            Assert.Equal("system:task_terminal", superseded.ApprovalSource);
        }

        Assert.Empty(govRepo.GetPendingExpandCountsByTask());
    }

    // 行为: 复合审计发现按分号/换行拆分后独立分类，杜绝 "[Nit] ...; [P0] ..." 吞掉真 P0 以及多 [P1] 漏计，且上限轮降级按拆分段落精准执行
    [Fact]
    public void CompoundAuditFindings_SplitBeforeClassification_PreventsSwallowingP0AndUndercountingP1()
    {
        // 1) 静态计数测试
        Assert.Equal(1, TaskGovernanceService.CountTrueP0Findings(["[Nit] 命名略长; [P0] 合并队列死锁"]));
        Assert.Equal(2, TaskGovernanceService.CountTrueP0Findings(["[P2] 样式；[P0-1] 数据损坏\n[P0-2] 权限绕过"]));
        Assert.Equal(1, TaskGovernanceService.CountBlockingFindings(
            Enum_ReviewVerdict.NeedsChanges,
            ["[Nit] 命名略长; [P0] 合并队列死锁"]));
        Assert.Equal(3, TaskGovernanceService.CountBlockingFindings(
            Enum_ReviewVerdict.NeedsChanges,
            ["[P1] 边界缺陷A; [P1] 竞态缺陷B；[P2] 注释建议\n[P1-3] 空指针"]));
        Assert.Equal(0, TaskGovernanceService.CountBlockingFindings(
            Enum_ReviewVerdict.NeedsChanges,
            ["[P2] 风格A；[Nit] 风格B\n[Info] 备注"]));

        // 2) 上限轮（R3）复合条目含隐藏 [P0] -> 必须拦截转 Blocked + 父单 Failed，绝不放行
        BoardProjectConfig cfgP0 = new()
        {
            RepositoryName = "CompoundP0Repo",
            RepositoryRoot = _tempRoot,
            DataDirectory = CreateSubDir("compound-p0-data"),
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3
        };
        (TaskBoardService boardP0, TaskGovernanceService govP0, _, _) = BuildBoardStack(cfgP0);
        TaskItem parentP0 = boardP0.CreateTask(new CreateTaskRequest { Title = "复合P0父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem subP0 = boardP0.CreateTask(new CreateTaskRequest { Title = "子单", ParentTaskId = parentP0.Id, PublishImmediately = true });
        boardP0.TryClaimNextQueuedTask(t => t.Id == subP0.Id);
        boardP0.MarkCompletedManually(subP0.Id, null, "ok");
        IReadOnlyList<TaskItem> subsP0 = boardP0.GetTaskDetail(parentP0.Id)!.Subtasks;

        govP0.RecordParentAuditRound(parentP0, subsP0, Enum_ReviewVerdict.NeedsChanges, "aud-1", findings: ["[P1] R1问题"]);
        govP0.RecordParentAuditRound(parentP0, subsP0, Enum_ReviewVerdict.NeedsChanges, "aud-2", findings: ["[P1] R2问题"]);
        TaskParentAuditRound r3P0 = govP0.RecordParentAuditRound(
            boardP0.GetTaskDetail(parentP0.Id)!.Task,
            subsP0,
            Enum_ReviewVerdict.NeedsChanges,
            "aud-3",
            findings: ["[Nit] 命名微调; [P0] 未释放锁导致死锁"]);
        Assert.Equal(Enum_ReviewVerdict.Blocked, r3P0.Verdict);
        Assert.Equal(1, r3P0.BlockingFindingsCount);
        Assert.Equal(Enum_TaskStatus.Failed, boardP0.GetTaskDetail(parentP0.Id)!.Task.Status);

        // 3) 上限轮（R3）复合条目仅含 [Nit] + [P1] -> 拆分后仅对 [P1] 段加 [Nit][终审降级]，自动放行 Passed
        BoardProjectConfig cfgDowngrade = new()
        {
            RepositoryName = "CompoundDowngradeRepo",
            RepositoryRoot = _tempRoot,
            DataDirectory = CreateSubDir("compound-downgrade-data"),
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3
        };
        (TaskBoardService boardD, TaskGovernanceService govD, _, _) = BuildBoardStack(cfgDowngrade);
        TaskItem parentD = boardD.CreateTask(new CreateTaskRequest { Title = "复合降级父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem subD = boardD.CreateTask(new CreateTaskRequest { Title = "子单", ParentTaskId = parentD.Id, PublishImmediately = true });
        boardD.TryClaimNextQueuedTask(t => t.Id == subD.Id);
        boardD.MarkCompletedManually(subD.Id, null, "ok");
        IReadOnlyList<TaskItem> subsD = boardD.GetTaskDetail(parentD.Id)!.Subtasks;

        govD.RecordParentAuditRound(parentD, subsD, Enum_ReviewVerdict.NeedsChanges, "aud-d1", findings: ["[P1] R1"]);
        govD.RecordParentAuditRound(parentD, subsD, Enum_ReviewVerdict.NeedsChanges, "aud-d2", findings: ["[P1] R2"]);
        TaskParentAuditRound r3D = govD.RecordParentAuditRound(
            boardD.GetTaskDetail(parentD.Id)!.Task,
            subsD,
            Enum_ReviewVerdict.NeedsChanges,
            "aud-d3",
            findings: ["[Nit] 风格建议; [P1] 非致命边界加固"]);
        Assert.Equal(Enum_ReviewVerdict.Passed, r3D.Verdict);
        Assert.Equal(0, r3D.BlockingFindingsCount);
        Assert.Contains("[Nit] 风格建议", r3D.Findings);
        Assert.Contains("[Nit][终审降级] [P1] 非致命边界加固", r3D.Findings);
        Assert.Equal(0, TaskGovernanceService.CountBlockingFindings(Enum_ReviewVerdict.NeedsChanges, r3D.Findings));
    }

    // 行为: RegisterSourceSessionForWrapUp 写入 AdapterName 与 Purpose="SourceDesign"，RegisterAssociatedSession 默认 Purpose=null，UpsertSessionRecord 覆盖时保留已有非空 Purpose
    [Fact]
    public void SessionRecordPurpose_SourceDesignMarkedOnlyForWrapUp_AndPreservedAcrossUpsert()
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "SessionPurposeRepo",
            RepositoryRoot = _tempRoot,
            DataDirectory = CreateSubDir("session-purpose-data"),
            DefaultAdapter = AdapterConsts.ADAPTER_PASEO
        };
        (TaskBoardService board, _, _, _) = BuildBoardStack(config);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "会话用途验证",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            PublishImmediately = false
        });

        // 1) RegisterSourceSessionForWrapUp 显式传入 antigravity 适配器并写入 Purpose="SourceDesign"
        board.RegisterSourceSessionForWrapUp(task.Id, "agy-src-001", "原设计会话", adapterName: AdapterConsts.ADAPTER_ANTIGRAVITY);
        TaskItem afterWrap = board.GetTaskDetail(task.Id)!.Task;
        TaskSessionRecord wrapRec = Assert.Single(afterWrap.SessionRecords, r => r.SessionId == "agy-src-001");
        Assert.Equal(AdapterConsts.ADAPTER_ANTIGRAVITY, wrapRec.AdapterName);
        Assert.Equal("SourceDesign", wrapRec.Purpose);

        // 2) RegisterAssociatedSession 默认不标 SourceDesign（红线 2：确保可被追发）
        board.RegisterAssociatedSession(task.Id, "paseo-arb-002", "仲裁会话", adapterName: AdapterConsts.ADAPTER_PASEO);
        TaskItem afterAssoc = board.GetTaskDetail(task.Id)!.Task;
        TaskSessionRecord assocRec = Assert.Single(afterAssoc.SessionRecords, r => r.SessionId == "paseo-arb-002");
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, assocRec.AdapterName);
        Assert.Null(assocRec.Purpose);

        // 3) 后续通过 BindExecutionContext 触发 UpsertSessionRecord（未传 purpose）时保留原有非空 Purpose="SourceDesign"
        board.PublishTask(task.Id);
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        board.BindExecutionContext(task.Id, "agy-src-001", "原设计会话更新", branchName: "task/t-1", worktreePath: null);
        TaskItem afterUpsert = board.GetTaskDetail(task.Id)!.Task;
        TaskSessionRecord preservedRec = Assert.Single(afterUpsert.SessionRecords, r => r.SessionId == "agy-src-001");
        Assert.Equal("SourceDesign", preservedRec.Purpose);

        // 4) 兼容旧 JSON（缺少 Purpose 字段）零迁移反序列化
        List<TaskSessionRecord>? deserialized = JsonSerializer.Deserialize<List<TaskSessionRecord>>(
            """[{"SessionId":"legacy-1","AdapterName":"paseo","Model":"pro","StepId":null,"CreatedAtUtc":"2026-01-01T00:00:00+00:00"}]""");
        Assert.NotNull(deserialized);
        Assert.Single(deserialized!);
        Assert.Null(deserialized![0].Purpose);
    }

    // 行为: TransientNetworkFailed 诊断不误抽测试/编译错误；新增 4 项重试/仲裁配置支持默认值与热重载
    [Fact]
    public void TransientNetworkDiagnostics_AndHotReloadableRetryArbitrationConfig_WorkEndToEnd()
    {
        MergeFailureDiagnostics diag = MergeFailureDiagnosticsExtractor.Extract(
            Enum_MergeFailureKind.TransientNetworkFailed,
            "ssh: connect to host ssh.github.com port 443: Connection timed out",
            "Failed FooTest\nSrc/A.cs(10,1): error CS0103: fake\nssh: connect to host ssh.github.com port 443: Connection timed out");
        Assert.Equal(Enum_MergeFailureKind.TransientNetworkFailed, diag.FailureKind);
        Assert.Empty(diag.FailedTests);
        Assert.Empty(diag.BuildErrors);

        string repoDir = CreateSubDir("hotreload-cfg-repo");
        string cfgFile = Path.Combine(repoDir, ".agentboard.json");
        BoardProjectConfig live = new()
        {
            RepositoryName = "HotReloadRepo",
            RepositoryRoot = repoDir,
            DataDirectory = CreateSubDir("hotreload-cfg-data")
        };

        Assert.Equal(2, live.MaxTransientDispatchRetries);
        Assert.Equal(3, live.MaxTransientPushRetries);
        Assert.Equal(6, live.MaxArbitrationTurnsPerSession);
        Assert.Equal(15, live.ArbitrationBurstCooldownSeconds);

        string beforeFp = BoardConfigHotReloader.ComputeVerifyFingerprint(live);
        File.WriteAllText(cfgFile, """
            {
              "maxTransientDispatchRetries": 4,
              "maxTransientPushRetries": 5,
              "maxArbitrationTurnsPerSession": 8,
              "arbitrationBurstCooldownSeconds": 25
            }
            """, Encoding.UTF8);

        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(live);
        Assert.True(refreshed);
        Assert.Equal(4, live.MaxTransientDispatchRetries);
        Assert.Equal(5, live.MaxTransientPushRetries);
        Assert.Equal(8, live.MaxArbitrationTurnsPerSession);
        Assert.Equal(25, live.ArbitrationBurstCooldownSeconds);
        Assert.NotEqual(beforeFp, BoardConfigHotReloader.ComputeVerifyFingerprint(live));
    }

    // 行为: MCP/CLI 透传 allowExcludedOverride、优化无父单扩范围提示，且 CliArgParser 正确将 --allow-excluded-override 识别为布尔开关
    [Fact]
    public async Task McpAndCliPassthrough_AllowExcludedOverride_AndNoParentHint_WorkCorrectly()
    {
        string repoDir = CreateSubDir("mcp-cli-passthrough-repo");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        File.WriteAllText(Path.Combine(repoDir, "Src", "Locked.cs"), "class Locked {}", Encoding.UTF8);

        BoardProjectConfig config = new()
        {
            RepositoryId = "mcp-cli-repo",
            RepositoryName = "McpCliRepo",
            RepositoryRoot = repoDir,
            DataDirectory = CreateSubDir("mcp-cli-passthrough-data"),
            AllowAgentSelfExpandScope = false
        };
        (TaskBoardService board, TaskGovernanceService gov, TaskMessageService msgSvc, _) = BuildBoardStack(config);
        HarnessAdapterRegistry registry = new([new NoopHarnessAdapter(AdapterConsts.ADAPTER_PASEO)]);
        SessionWakeHub wakeHub = new(board.Notifier);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msgSvc,
            governanceService: gov);
        BoardMcpToolDispatcher dispatcher = new(board, coordinator, registry, wakeHub, governanceService: gov);

        // 1) 无父单 request_expand 提示明确告知等待人工在看板 UI 审批、请勿重复提交
        TaskItem standalone = board.CreateTask(new CreateTaskRequest
        {
            Title = "独立工单",
            AllowedScopes = ["Src/A.cs"]
        });
        using (JsonDocument reqArgs = JsonDocument.Parse(JsonSerializer.Serialize(new
        {
            taskId = standalone.Id,
            action = "request_expand",
            paths = new[] { "Src/B.cs" },
            reason = "需要额外文件"
        })))
        {
            McpToolExecutionResult reqRes = await dispatcher.ExecuteToolAsync(
                "board_manage_governance",
                reqArgs.RootElement,
                new McpToolCallContext(standalone.Id),
                CancellationToken.None);
            Assert.False(reqRes.IsError, reqRes.TextContent);
            using JsonDocument reqRespDoc = JsonDocument.Parse(reqRes.TextContent);
            string nextStepHint = reqRespDoc.RootElement.GetProperty("nextStepHint").GetString() ?? string.Empty;
            Assert.Contains("本工单无父单", nextStepHint, StringComparison.Ordinal);
            Assert.Contains("看板 UI 审批", nextStepHint, StringComparison.Ordinal);
            Assert.Contains("请勿重复提交", nextStepHint, StringComparison.Ordinal);
        }

        // 2) MCP approve_expand 透传 allowExcludedOverride=true
        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "父单", ExecutionMode = Enum_ExecutionMode.PlanOnly });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            ExcludedScopes = ["Src/Locked.cs"]
        });
        using (JsonDocument approveArgs = JsonDocument.Parse(JsonSerializer.Serialize(new
        {
            taskId = child.Id,
            action = "approve_expand",
            paths = new[] { "Src/Locked.cs" },
            approvalText = "父单批准黑名单精确豁免",
            fromTaskId = parent.Id,
            allowExcludedOverride = true
        })))
        {
            McpToolExecutionResult approveRes = await dispatcher.ExecuteToolAsync(
                "board_manage_governance",
                approveArgs.RootElement,
                new McpToolCallContext(parent.Id),
                CancellationToken.None);
            Assert.False(approveRes.IsError, approveRes.TextContent);
            Assert.Contains("Src/Locked.cs", gov.GetApprovedExcludedScopeExemptions(child.Id));
        }

        // 3) ParsedCommandArgs 将 --allow-excluded-override 识别为布尔旗标，不吞掉后续参数
        ParsedCommandArgs parsed = ParsedCommandArgs.Parse([
            "gov", "approve-expand", "69",
            "--allow-excluded-override",
            "--paths", "Src/Locked.cs",
            "--approval-text", "ok"
        ]);
        Assert.Equal(true, parsed.GetBool("allow-excluded-override"));
        Assert.Equal(["Src/Locked.cs"], parsed.GetStringList("paths"));
        Assert.Equal("ok", parsed.GetText("approval-text"));

        // 4) CliCapabilitiesCatalog 暴露 allowExcludedOverride 参数
        CliCapabilitiesSchemaResponse caps = CliCapabilitiesCatalog.BuildSchema(topic: "gov");
        CliCommandSchemaDescriptor govAdminCmd = caps.Commands.Single(c =>
            c.Command.Contains("approve-expand", StringComparison.Ordinal));
        Assert.True(govAdminCmd.Parameters.Properties.ContainsKey("allowExcludedOverride"));
    }

    // 行为: HTTP /api/tasks/{taskId}/governance/expand-scope 透传 allowExcludedOverride 并对非 Git 混合路径补水合
    [Fact]
    public async Task HttpExpandScopeEndpoint_ForwardsAllowExcludedOverride_AndHydratesMixedPath()
    {
        string userHome = CreateSubDir("http-exov-home");
        string repoDir = CreateSubDir("http-exov-repo");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        File.WriteAllText(Path.Combine(repoDir, "Src", "A.cs"), "class A {}\n", Encoding.UTF8);
        File.WriteAllText(Path.Combine(repoDir, "Src", "Shared.cs"), "class Shared {}\n", Encoding.UTF8);

        UserBoardConfigStore userConfigStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new([new NoopHarnessAdapter(AdapterConsts.ADAPTER_PASEO)]);
        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"), 7, 10);
        BoardRepositoryManager repoManager = new(userConfigStore, notifier, registry, _runner, logStore, NullLoggerFactory.Instance);
        BoardRepositorySummary repo = await repoManager.AddOrCreateRepositoryAsync(
            repoDir,
            name: "HttpExovRepo",
            vcsKind: Enum_VcsKind.Directory,
            workspaceIsolationMode: Enum_WorkspaceIsolationMode.Isolated,
            activate: true);

        BoardRepositoryContext ctx = repoManager.ResolveRequiredContext(repo.Id);
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "HTTP 黑名单精确豁免",
            AllowedScopes = ["Src/A.cs", "Src/Shared.cs"],
            ExcludedScopes = ["Src/Shared.cs"],
            PublishImmediately = true
        });
        TaskItem claimed = ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == task.Id)!;
        VcsWorkspaceLease lease = await ctx.VcsProvider.IsolateAsync(claimed, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(task.Id, lease.BranchName ?? string.Empty, lease.WorkspacePath, lease.BaselineId);

        UiTrustGuard uiTrustGuard = new();
        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
        builder.Services.AddSingleton(uiTrustGuard);
        builder.Services.AddSingleton(repoManager);
        builder.Services.AddSingleton(repoManager.AdapterRegistry);
        builder.Services.AddSingleton(repoManager.Notifier);
        builder.Services.AddSingleton(new AntigravityConnectionStore(Path.Combine(userHome, "antigravity-connection.json")));

        await using WebApplication app = builder.Build();
        app.MapBoardApi();
        await app.StartAsync();

        try
        {
            using HttpClient client = new() { BaseAddress = new Uri(app.Urls.First()) };
            string expandUrl = $"/api/tasks/{task.Id}/governance/expand-scope?repoId={Uri.EscapeDataString(repo.Id)}";
            object expandPayload = new
            {
                paths = new[] { "Src/Shared.cs" },
                approvalText = "人工通过 UI 放行 Src/Shared.cs",
                allowExcludedOverride = true
            };

            // 1) 无凭证裸 HTTP（模拟施工代理本地 curl 直连）必须被拦截返回 403 UI_OR_ORCHESTRATOR_AUTH_REQUIRED
            using (HttpResponseMessage bareResp = await client.PostAsJsonAsync(expandUrl, expandPayload))
            {
                string bareBody = await bareResp.Content.ReadAsStringAsync();
                Assert.Equal(HttpStatusCode.Forbidden, bareResp.StatusCode);
                Assert.Contains(CliErrorCodes.UI_OR_ORCHESTRATOR_AUTH_REQUIRED, bareBody, StringComparison.Ordinal);
            }

            // 2) 携带本机受信任 UI Cookie + UI Token 放行并完成黑名单精确豁免与非 Git 水合
            using HttpRequestMessage uiReq = new(HttpMethod.Post, expandUrl)
            {
                Content = JsonContent.Create(expandPayload)
            };
            uiTrustGuard.AttachTrustedUiCredentials(uiReq, app.Urls.First());
            using HttpResponseMessage resp = await client.SendAsync(uiReq);
            string body = await resp.Content.ReadAsStringAsync();
            Assert.True(resp.StatusCode == HttpStatusCode.OK, $"Expected 200 OK, got {resp.StatusCode}: {body}");
            Assert.Contains("Src/Shared.cs", ctx.GovernanceService.GetApprovedExcludedScopeExemptions(task.Id));
            Assert.True(File.Exists(Path.Combine(lease.WorkspacePath, "Src", "Shared.cs")));
        }
        finally
        {
            await app.StopAsync();
            foreach (BoardRepositoryContext loaded in repoManager.GetAllLoadedContexts())
            {
                await loaded.DisposeAsync();
            }
        }
    }

    private string CreateSubDir(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        return path;
    }

    private static (
        TaskBoardService Board,
        TaskGovernanceService Governance,
        TaskMessageService Messages,
        SqliteTaskRepository Repo) BuildBoardStack(BoardProjectConfig config)
    {
        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storageSvc = new(taskRepo, config, notifier, attSvc);
        TaskMessageService msgSvc = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService govSvc = new(taskRepo, govRepo, config, storageSvc, notifier, msgSvc);
        TaskBoardService boardSvc = new(
            taskRepo,
            config,
            notifier,
            messageService: msgSvc,
            attachmentService: attSvc,
            storageService: storageSvc,
            governanceService: govSvc);
        return (boardSvc, govSvc, msgSvc, taskRepo);
    }

    private sealed class FakeSvnRunner : IProcessRunner
    {
        private readonly Dictionary<string, byte[]> _baseFiles;

        public FakeSvnRunner(Dictionary<string, byte[]> baseFiles)
        {
            _baseFiles = baseFiles;
        }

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
                    StandardOutput = "Revision: 100\n"
                });
            }

            if (arguments.Count > 0 && string.Equals(arguments[0], "export", StringComparison.OrdinalIgnoreCase))
            {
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

    private sealed class NoopHarnessAdapter(string name) : IHarnessAdapter
    {
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "noop-sess", SessionTitle = request.SessionTitle });

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
