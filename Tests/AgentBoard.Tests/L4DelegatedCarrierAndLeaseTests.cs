using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class L4DelegatedCarrierAndLeaseTests : IDisposable
{
    private readonly string _tempRoot;
    private readonly List<IAsyncDisposable> _asyncDisposables = [];

    public L4DelegatedCarrierAndLeaseTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-l4-delegated-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        foreach (IAsyncDisposable item in _asyncDisposables)
        {
            try
            {
                item.DisposeAsync().AsTask().GetAwaiter().GetResult();
            }
            catch
            {
                // 清理测试上下文异常忽略。
            }
        }

        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // Windows 临时目录句柄释放偶发延迟忽略。
        }
    }

    // 行为: WorkflowIdGenerator.NewRunId 显式 switch 产出 wfl_/wft_/wfd_ 且 SqliteWorkflowRunRepository 完整持久化 Delegated 扩展字段与 TTL 裁剪
    [Fact]
    public void WorkflowIdGenerator_And_SqliteRepository_SupportDelegatedCarrierAndFields()
    {
        Assert.StartsWith("wfl_", WorkflowIdGenerator.NewRunId(WorkflowCarrierKind.SessionLocal), StringComparison.Ordinal);
        Assert.StartsWith("wft_", WorkflowIdGenerator.NewRunId(WorkflowCarrierKind.TaskBound), StringComparison.Ordinal);
        Assert.StartsWith("wfd_", WorkflowIdGenerator.NewRunId(WorkflowCarrierKind.Delegated), StringComparison.Ordinal);
        Assert.Throws<ArgumentOutOfRangeException>(() => WorkflowIdGenerator.NewRunId((WorkflowCarrierKind)999));

        string dbPath = Path.Combine(_tempRoot, "workflow-runs.db");
        SqliteWorkflowRunRepository repo = new(dbPath);
        repo.Initialize();

        string rootId = WorkflowIdGenerator.NewRunId(WorkflowCarrierKind.Delegated);
        string childId = WorkflowIdGenerator.NewRunId(WorkflowCarrierKind.Delegated);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        WorkflowRunRecord root = new()
        {
            RunId = rootId,
            CarrierKind = WorkflowCarrierKind.Delegated,
            RepoId = "repo-1",
            WorkflowId = "global:explore",
            WorkflowName = "Explore",
            WorkflowSourceSha256 = "sha-root",
            CompiledGraphJson = "{}",
            InputsJson = "{}",
            Status = WorkflowRunStatus.Running,
            ParentRunId = null,
            RootRunId = rootId,
            DelegationDepth = 1,
            AllocatedMaxTokens = 10_000,
            AllocatedMaxCostUsd = 1.25m,
            EffectiveDispatchMode = DelegatedWorkflowService.DispatchModeManaged,
            IsolationGuarantee = DelegatedWorkflowService.IsolationInPlaceReadLease,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };

        WorkflowRunRecord child = new()
        {
            RunId = childId,
            CarrierKind = WorkflowCarrierKind.Delegated,
            RepoId = "repo-1",
            WorkflowId = "global:critic",
            WorkflowName = "Critic",
            WorkflowSourceSha256 = "sha-child",
            CompiledGraphJson = "{}",
            InputsJson = "{}",
            Status = WorkflowRunStatus.Completed,
            ParentRunId = rootId,
            RootRunId = rootId,
            DelegationDepth = 2,
            AllocatedMaxTokens = 4_000,
            AllocatedMaxCostUsd = 0.50m,
            EffectiveDispatchMode = DelegatedWorkflowService.DispatchModeCallerDrivenDegraded,
            IsolationGuarantee = DelegatedWorkflowService.IsolationBestEffort,
            CreatedAtUtc = now.AddDays(-35),
            UpdatedAtUtc = now.AddDays(-35),
            CompletedAtUtc = now.AddDays(-35)
        };

        repo.InsertRun(root);
        repo.InsertRun(child);

        WorkflowRunRecord? loadedChild = repo.GetRun(childId);
        Assert.NotNull(loadedChild);
        Assert.Equal(WorkflowCarrierKind.Delegated, loadedChild!.CarrierKind);
        Assert.Equal(rootId, loadedChild.ParentRunId);
        Assert.Equal(rootId, loadedChild.RootRunId);
        Assert.Equal(2, loadedChild.DelegationDepth);
        Assert.Equal(4_000L, loadedChild.AllocatedMaxTokens);
        Assert.Equal(0.50m, loadedChild.AllocatedMaxCostUsd);
        Assert.Equal(DelegatedWorkflowService.DispatchModeCallerDrivenDegraded, loadedChild.EffectiveDispatchMode);
        Assert.Equal(DelegatedWorkflowService.IsolationBestEffort, loadedChild.IsolationGuarantee);

        Assert.Single(repo.ListChildRuns(rootId));
        Assert.Equal(2, repo.ListRunsByRootRunId(rootId).Count);

        IReadOnlyList<string> pruned = repo.PruneTerminalRuns(
            WorkflowCarrierKind.Delegated,
            DelegatedWorkflowService.DefaultMaxRetainedTerminalRuns,
            DelegatedWorkflowService.DefaultTerminalRunRetention,
            now);
        Assert.Contains(childId, pruned);
        Assert.Null(repo.GetRun(childId));
        Assert.NotNull(repo.GetRun(rootId));
    }

    // 行为: WorkflowGuardEvaluator 强拦截 Delegated 中任何 isolated / publish / 代码 deliver / verify(test_queue|command|check_preset) 步骤
    [Fact]
    public void WorkflowGuardEvaluator_BlocksUnsafeStepsInDelegatedCarrier()
    {
        CompiledWorkflowGraph unsafeGraph = new()
        {
            WorkflowId = "global:unsafe-delegated",
            Name = "Unsafe",
            EntryStepId = "s1",
            Steps =
            [
                new CompiledWorkflowStep { Id = "s1", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.Isolated, EvidenceKind = WorkflowEvidenceKind.Code },
                new CompiledWorkflowStep { Id = "s2", Kind = WorkflowStepKind.Verify, VerifyMode = WorkflowVerifyMode.TestQueue },
                new CompiledWorkflowStep { Id = "s3", Kind = WorkflowStepKind.Verify, VerifyMode = WorkflowVerifyMode.Command },
                new CompiledWorkflowStep { Id = "s4", Kind = WorkflowStepKind.Verify, VerifyMode = WorkflowVerifyMode.CheckPreset },
                new CompiledWorkflowStep { Id = "s5", Kind = WorkflowStepKind.Publish, PublishMode = WorkflowPublishMode.PushBranch },
                new CompiledWorkflowStep { Id = "s6", Kind = WorkflowStepKind.Deliver, DeliverMode = WorkflowDeliverMode.MergeQueue },
                new CompiledWorkflowStep { Id = "s7", Kind = WorkflowStepKind.Deliver, DeliverMode = WorkflowDeliverMode.Auto },
                new CompiledWorkflowStep
                {
                    Id = "s8",
                    Kind = WorkflowStepKind.Parallel,
                    ParallelBranches =
                    [
                        new CompiledWorkflowParallelBranch
                        {
                            BranchId = "b1",
                            CompiledBranchId = "s8.b1",
                            Workspace = WorkflowWorkspaceMode.Isolated
                        }
                    ]
                }
            ]
        };

        IReadOnlyList<WorkflowDiagnostic> diags = WorkflowGuardEvaluator.ValidateCarrierCompatibility(
            unsafeGraph,
            WorkflowCarrierKind.Delegated);

        Assert.Contains(diags, d => d.Code == "DELEGATED_ISOLATED_WORKSPACE_UNSUPPORTED" && d.StepId == "s1");
        Assert.Contains(diags, d => d.Code == "DELEGATED_CODE_EVIDENCE_UNSUPPORTED" && d.StepId == "s1");
        Assert.Contains(diags, d => d.Code == "DELEGATED_TEST_QUEUE_UNSUPPORTED" && d.StepId == "s2");
        Assert.Contains(diags, d => d.Code == "DELEGATED_COMMAND_VERIFY_UNSUPPORTED" && d.StepId == "s3");
        Assert.Contains(diags, d => d.Code == "DELEGATED_CHECK_PRESET_UNSUPPORTED" && d.StepId == "s4");
        Assert.Contains(diags, d => d.Code == "DELEGATED_PUBLISH_UNSUPPORTED" && d.StepId == "s5");
        Assert.Contains(diags, d => d.Code == "DELEGATED_DELIVER_MODE_UNSUPPORTED" && d.StepId == "s6");
        Assert.Contains(diags, d => d.Code == "DELEGATED_DELIVER_MODE_UNSUPPORTED" && d.StepId == "s7");
        Assert.Contains(diags, d => d.Code == "DELEGATED_ISOLATED_WORKSPACE_UNSUPPORTED" && d.StepId == "s8.b1");

        CompiledWorkflowGraph safeGraph = new()
        {
            WorkflowId = "global:safe-delegated",
            Name = "Safe",
            EntryStepId = "explore",
            Steps =
            [
                new CompiledWorkflowStep { Id = "explore", Kind = WorkflowStepKind.Agent, Workspace = WorkflowWorkspaceMode.ReadOnly, Next = "check" },
                new CompiledWorkflowStep { Id = "check", Kind = WorkflowStepKind.Verify, VerifyMode = WorkflowVerifyMode.Check, OnPass = "done" },
                new CompiledWorkflowStep { Id = "done", Kind = WorkflowStepKind.Deliver, DeliverMode = WorkflowDeliverMode.Complete }
            ]
        };

        Assert.Empty(WorkflowGuardEvaluator.ValidateCarrierCompatibility(safeGraph, WorkflowCarrierKind.Delegated));
    }

    // 行为: Depth 0->1->2 委派通过且 Depth 2->3 被拒绝（DELEGATION_DEPTH_EXCEEDED），产物存储于 ~/.agentboard/delegations/<wfdId>/artifacts/
    [Fact]
    public async Task DelegatedWorkflow_Depth0To1To2Allowed_AndDepth2To3Rejected()
    {
        string userHome = Path.Combine(_tempRoot, "home-depth");
        SeedReadOnlyWorkflow(userHome, "ro-explore");

        DelegatedWorkflowService service = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            new ProcessRunner());

        DelegatedWorkflowOperationResult d1 = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-explore",
            ForceCallerDriven = true
        });
        Assert.True(d1.Succeeded);
        Assert.NotNull(d1.Run);
        Assert.StartsWith("wfd_", d1.Run!.RunId, StringComparison.Ordinal);
        Assert.Equal(1, d1.Run.DelegationDepth);
        Assert.Null(d1.Run.ParentRunId);
        Assert.Equal(d1.Run.RunId, d1.Run.RootRunId);
        Assert.Equal(Path.Combine(userHome, "delegations", d1.Run.RunId, "artifacts"), d1.Run.StorageDirPath);
        Assert.True(Directory.Exists(d1.Run.StorageDirPath!));

        DelegatedWorkflowOperationResult d2 = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-explore",
            ParentRunId = d1.Run.RunId,
            ForceCallerDriven = true
        });
        Assert.True(d2.Succeeded);
        Assert.NotNull(d2.Run);
        Assert.StartsWith("wfd_", d2.Run!.RunId, StringComparison.Ordinal);
        Assert.Equal(2, d2.Run.DelegationDepth);
        Assert.Equal(d1.Run.RunId, d2.Run.ParentRunId);
        Assert.Equal(d1.Run.RunId, d2.Run.RootRunId);

        GovernanceGateException depthEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            service.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-explore",
                ParentRunId = d2.Run.RunId,
                ForceCallerDriven = true
            }));
        Assert.Equal("DELEGATION_DEPTH_EXCEEDED", depthEx.Code);
    }

    // 行为: 分层并发槽（Depth 1 <= floor(M/2)，为 Depth 2 硬预留 >= ceil(M/2)）数学上杜绝嵌套等待死锁
    [Fact]
    public async Task DelegatedWorkflow_StratifiedSlots_PreventNestedWaitDeadlock()
    {
        string userHome = Path.Combine(_tempRoot, "home-slots");
        SeedReadOnlyWorkflow(userHome, "ro-slot");

        // 默认 M=6 -> Depth 1 上限 3，Depth 2 预留 3
        DelegatedWorkflowService service = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            new ProcessRunner(),
            maxConcurrentDelegations: 6);

        Assert.Equal(3, service.MaxDepth1ConcurrentDelegations);
        Assert.Equal(3, service.ReservedDepth2Slots);

        List<string> depth1Ids = [];
        for (int i = 0; i < 3; i++)
        {
            DelegatedWorkflowOperationResult r = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-slot",
                ForceCallerDriven = true
            });
            Assert.True(r.Succeeded);
            depth1Ids.Add(r.Run!.RunId);
        }

        // 第 4 个 Depth 1 必须被分层门禁拦截
        GovernanceGateException d1CapEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            service.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-slot",
                ForceCallerDriven = true
            }));
        Assert.Equal("DELEGATION_DEPTH1_SLOT_LIMIT_REACHED", d1CapEx.Code);

        // 即使 Depth 1 已饱和，3 个 Depth 2 预留槽仍可全部成功启动，杜绝死锁
        for (int i = 0; i < 3; i++)
        {
            DelegatedWorkflowOperationResult c = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-slot",
                ParentRunId = depth1Ids[i],
                ForceCallerDriven = true
            });
            Assert.True(c.Succeeded);
            Assert.Equal(2, c.Run!.DelegationDepth);
        }

        // 第 7 个总并发（第 4 个 Depth 2）触达全局上限 M=6
        GovernanceGateException totalCapEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            service.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-slot",
                ParentRunId = depth1Ids[0],
                ForceCallerDriven = true
            }));
        Assert.Equal("DELEGATION_CONCURRENCY_LIMIT_REACHED", totalCapEx.Code);
    }

    // 行为: InPlaceReadLeaseRegistry 严格遵守单向锁序，阻断原地写工单认领与工作区获取，且仅在末位租约释放时于锁外广播唤醒写工单
    [Fact]
    public async Task InPlaceReadLeaseRegistry_BlocksWriteClaims_AndWakesOnLastRelease()
    {
        string repoDir = Path.Combine(_tempRoot, "repo-lease");
        await InitSampleGitRepoAsync(repoDir);

        BoardChangeNotifier notifier = new();
        (Guid subId, System.Threading.Channels.ChannelReader<string> subReader) = notifier.Subscribe();
        List<string> notifications = [];
        void DrainNotifications()
        {
            while (subReader.TryRead(out string? reason))
            {
                notifications.Add(reason);
            }
        }

        BoardRepositoryContext ctx = CreateRepoContext(
            repoDir,
            Enum_VcsKind.Git,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            notifier,
            out _);

        TaskItem writeTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Queued in-place write task",
            Description = "Needs in-place write lock",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake-adapter",
            Model = "flash"
        });

        // 严格单向锁序申请两个只读租约
        (bool acq1, long holder1) = await ctx.Coordinator.TryAcquireInPlaceReadLeaseAsync("wfd_reader1");
        (bool acq2, long holder2) = await ctx.Coordinator.TryAcquireInPlaceReadLeaseAsync("wfd_reader2");
        Assert.True(acq1);
        Assert.True(acq2);
        Assert.Equal(0, holder1);
        Assert.Equal(0, holder2);
        Assert.True(ctx.InPlaceReadLeaseRegistry.HasActiveReaders);
        Assert.Equal(2, ctx.InPlaceReadLeaseRegistry.ActiveReaderCount);

        // 存在活跃只读租约时：TryClaimNextQueuedTask / ClaimSpecificQueuedTask / CanDispatchTask / EnsureTaskWorkspaceForStepAsync 全部拦截写工单
        Assert.False(ctx.Coordinator.CanDispatchTask(writeTask));
        Assert.Null(ctx.BoardService.TryClaimNextQueuedTask(ctx.Coordinator.CanDispatchTask));

        InvalidOperationException manualClaimEx = Assert.Throws<InvalidOperationException>(() =>
            ctx.BoardService.ClaimSpecificQueuedTask(writeTask.Id, ctx.Coordinator.CanDispatchTask));
        Assert.Contains("只读委派租约", manualClaimEx.Message, StringComparison.Ordinal);

        StepWorkspaceEnsureResult ensureBlocked = await ctx.Coordinator.EnsureTaskWorkspaceForStepAsync(writeTask, CancellationToken.None);
        Assert.True(ensureBlocked.BlockedByInPlaceHolder);
        Assert.True(ensureBlocked.BlockedByInPlaceReadLease);
        Assert.Null(ensureBlocked.Lease);

        // 释放第一位读者：尚余 1 位活跃读者，不触发末位唤醒
        Assert.True(ctx.InPlaceReadLeaseRegistry.Release("wfd_reader1"));
        Assert.True(ctx.InPlaceReadLeaseRegistry.HasActiveReaders);
        DrainNotifications();
        Assert.DoesNotContain(InPlaceReadLeaseRegistry.LEASE_RELEASED_NOTIFICATION_REASON, notifications);
        Assert.Null(ctx.BoardService.TryClaimNextQueuedTask(ctx.Coordinator.CanDispatchTask));

        // 释放末位读者：在锁外广播 inplace_read_lease_released，等待写工单立即被认领
        Assert.True(ctx.InPlaceReadLeaseRegistry.Release("wfd_reader2"));
        Assert.False(ctx.InPlaceReadLeaseRegistry.HasActiveReaders);
        DrainNotifications();
        Assert.Contains(InPlaceReadLeaseRegistry.LEASE_RELEASED_NOTIFICATION_REASON, notifications);
        notifier.Unsubscribe(subId);

        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask(ctx.Coordinator.CanDispatchTask);
        Assert.NotNull(claimed);
        Assert.Equal(writeTask.Id, claimed!.Id);

        // 写工单活跃期间，再次申请只读租约被原子拒绝并返回写工单 ID
        (bool acqWhileWriteBusy, long busyHolderId) = await ctx.Coordinator.TryAcquireInPlaceReadLeaseAsync("wfd_reader3");
        Assert.False(acqWhileWriteBusy);
        Assert.Equal(writeTask.Id, busyHolderId);
    }

    // 行为: Git InPlaceBackup 写忙且未超阈值时按 RootRunId 共享 detached ro-worktree，全树终结后强制 git worktree remove --force + prune；只读篡改被 ReadOnlyWorkspaceGuard 拦截
    [Fact]
    public async Task DelegatedWorkflow_GitInPlaceBusy_SharesRoWorktree_DetectsTamper_AndPrunesOnFinish()
    {
        string repoDir = Path.Combine(_tempRoot, "repo-ro-wt");
        string userHome = Path.Combine(_tempRoot, "home-ro-wt");
        await InitSampleGitRepoAsync(repoDir);
        SeedReadOnlyWorkflow(userHome, "ro-wt-test");

        BoardChangeNotifier notifier = new();
        BoardRepositoryContext ctx = CreateRepoContext(
            repoDir,
            Enum_VcsKind.Git,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            notifier,
            out _);

        // 制造一个活跃原地写工单，使主仓进入写忙状态
        TaskItem busyTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Active write task",
            Description = "Occupies in-place workspace",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake-adapter",
            Model = "flash"
        });
        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimed);
        Assert.Equal(busyTask.Id, claimed!.Id);

        ProcessRunner runner = new();
        DelegatedWorkflowService service = new(
            userHome,
            new DelegatedWorkflowWaitHub(notifier),
            runner,
            repoContextResolver: _ => ctx,
            notifier: notifier);

        // Depth 1 写忙 -> 建共享 detached ro-worktree
        DelegatedWorkflowOperationResult d1 = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-wt-test",
            RepoId = ctx.RepoId,
            ForceCallerDriven = false,
            CallerDrivenFallback = true
        });
        // 使用受管/自定义 launcher 以验证非 caller_driven 下的 shared_ro_worktree 隔离标识
        Assert.True(d1.Succeeded);
        string expectedRoPath = service.ResolveSharedRoWorktreePath(d1.Run!.RunId);
        Assert.Equal(expectedRoPath, d1.WorkspacePath);
        Assert.True(Directory.Exists(expectedRoPath));
        Assert.False(d1.DirtyWorkspaceWarning);

        // Depth 2 共享同一份 ro-worktree
        DelegatedWorkflowOperationResult d2 = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-wt-test",
            RepoId = ctx.RepoId,
            ParentRunId = d1.Run.RunId,
            CallerDrivenFallback = true
        });
        Assert.True(d2.Succeeded);
        Assert.Equal(expectedRoPath, d2.WorkspacePath);

        // 在 ro-worktree 中非法篡改源码文件 -> ReadOnlyWorkspaceGuardService(ownerKey=wfd:<runId>) 拦截
        string sampleFileInRo = Path.Combine(expectedRoPath, "README.md");
        string originalText = await File.ReadAllTextAsync(sampleFileInRo, Encoding.UTF8);
        await File.WriteAllTextAsync(sampleFileInRo, originalText + "\nTAMPERED", Encoding.UTF8);

        GovernanceGateException tamperEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            service.AdvanceStepAsync(d2.Run!.RunId, new DelegatedWorkflowAdvanceRequest
            {
                StepToken = d2.Run.CurrentStepToken!,
                Summary = "attempted dirty advance"
            }));
        Assert.Equal("READ_ONLY_WORKSPACE_MUTATED", tamperEx.Code);

        // 还原文件后 Depth 2 正常完成，ro-worktree 因 Depth 1 仍活跃而继续保留
        await File.WriteAllTextAsync(sampleFileInRo, originalText, Encoding.UTF8);
        DelegatedWorkflowOperationResult d2Done = await service.AdvanceStepAsync(d2.Run!.RunId, new DelegatedWorkflowAdvanceRequest
        {
            StepToken = d2.Run.CurrentStepToken!,
            Summary = "clean depth-2 done"
        });
        Assert.True(d2Done.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, d2Done.Run!.Status);
        Assert.True(Directory.Exists(expectedRoPath));

        // Depth 1 完成后引用归零 -> 强制 git worktree remove --force + git worktree prune
        DelegatedWorkflowOperationResult d1Done = await service.AdvanceStepAsync(d1.Run.RunId, new DelegatedWorkflowAdvanceRequest
        {
            StepToken = d1.Run.CurrentStepToken!,
            Summary = "clean depth-1 done"
        });
        Assert.True(d1Done.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, d1Done.Run!.Status);
        Assert.False(Directory.Exists(expectedRoPath));

        CommandExecutionResult wtList = await TestGitHelper.RunGitOrThrowAsync(runner, repoDir, ["worktree", "list", "--porcelain"]);
        Assert.DoesNotContain("ro-worktree", wtList.StandardOutput, StringComparison.OrdinalIgnoreCase);
    }

    // 行为: Git InPlaceBackup 超阈值 / unborn HEAD 或 SVN / Directory 写忙默认返回 409 INPLACE_WORKSPACE_BUSY，显式 --allow-dirty-inplace 诚实降级并标 dirtyWorkspaceWarning: true
    [Fact]
    public async Task DelegatedWorkflow_InPlaceBusyThresholds_UnbornHead_AndSvnDirectory_Return409OrDirtyFallback()
    {
        ProcessRunner runner = new();
        string userHome = Path.Combine(_tempRoot, "home-busy");
        SeedReadOnlyWorkflow(userHome, "ro-busy");

        // 1) Git 超阈值（GitWorktreeMaxFiles = 1，仓库有 2 个已跟踪文件）
        string gitLargeRepo = Path.Combine(_tempRoot, "repo-git-overlimit");
        await InitSampleGitRepoAsync(gitLargeRepo);
        await File.WriteAllTextAsync(Path.Combine(gitLargeRepo, "extra.txt"), "second tracked file", Encoding.UTF8);
        await TestGitHelper.CommitAllAsync(runner, gitLargeRepo, "add extra");

        BoardRepositoryContext gitLimitCtx = CreateRepoContext(
            gitLargeRepo,
            Enum_VcsKind.Git,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            new BoardChangeNotifier(),
            out _,
            configureProject: cfg => cfg.GitWorktreeMaxFiles = 1);
        CreateAndClaimWriteTask(gitLimitCtx);

        DelegatedWorkflowService limitSvc = new(userHome, new DelegatedWorkflowWaitHub(), runner, _ => gitLimitCtx);
        GovernanceGateException limitEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            limitSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-busy",
                RepoId = gitLimitCtx.RepoId
            }));
        Assert.Equal("INPLACE_WORKSPACE_BUSY", limitEx.Code);
        Assert.Equal(409, BoardExceptionClassifier.Classify(limitEx).HttpStatusCode);

        // 2) Git unborn HEAD（初始化但无提交）
        string unbornRepo = Path.Combine(_tempRoot, "repo-git-unborn");
        await TestGitHelper.InitRepoAsync(runner, unbornRepo);
        BoardRepositoryContext unbornCtx = CreateRepoContext(
            unbornRepo,
            Enum_VcsKind.Git,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            new BoardChangeNotifier(),
            out _);
        CreateAndClaimWriteTask(unbornCtx);

        DelegatedWorkflowService unbornSvc = new(userHome, new DelegatedWorkflowWaitHub(), runner, _ => unbornCtx);
        GovernanceGateException unbornEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            unbornSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-busy",
                RepoId = unbornCtx.RepoId
            }));
        Assert.Equal("INPLACE_WORKSPACE_BUSY", unbornEx.Code);
        Assert.Equal(409, BoardExceptionClassifier.Classify(unbornEx).HttpStatusCode);

        // 3) Directory InPlaceBackup 写忙 -> 默认 409，--allow-dirty-inplace 诚实降级
        string dirRepo = Path.Combine(_tempRoot, "repo-dir-inplace");
        Directory.CreateDirectory(dirRepo);
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "main.txt"), "hello", Encoding.UTF8);

        BoardRepositoryContext dirCtx = CreateRepoContext(
            dirRepo,
            Enum_VcsKind.Directory,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            new BoardChangeNotifier(),
            out _);
        CreateAndClaimWriteTask(dirCtx);

        FakeManagedAdapter managedAdapter = new("fake-adapter");
        HarnessAdapterRegistry registry = new([managedAdapter]);
        DelegatedWorkflowService dirSvc = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            runner,
            _ => dirCtx,
            adapterRegistry: registry);

        GovernanceGateException dirBusyEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            dirSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-busy",
                RepoId = dirCtx.RepoId
            }));
        Assert.Equal("INPLACE_WORKSPACE_BUSY", dirBusyEx.Code);
        Assert.Equal(409, BoardExceptionClassifier.Classify(dirBusyEx).HttpStatusCode);

        DelegatedWorkflowOperationResult dirtyOk = await dirSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-busy",
            RepoId = dirCtx.RepoId,
            AllowDirtyInPlace = true
        });
        Assert.True(dirtyOk.Succeeded);
        Assert.True(dirtyOk.DirtyWorkspaceWarning);
        Assert.Equal(DelegatedWorkflowService.IsolationDirtyInPlaceDegraded, dirtyOk.IsolationGuarantee);
        Assert.Contains(dirtyOk.Diagnostics, d => d.Code == "DELEGATED_DIRTY_INPLACE_WARNING");

        // 4) SVN InPlaceBackup 写忙 -> 默认 409，--allow-dirty-inplace 诚实降级
        string svnRepo = Path.Combine(_tempRoot, "repo-svn-inplace");
        Directory.CreateDirectory(Path.Combine(svnRepo, ".svn"));
        await File.WriteAllTextAsync(Path.Combine(svnRepo, "code.cs"), "// svn", Encoding.UTF8);

        BoardRepositoryContext svnCtx = CreateRepoContext(
            svnRepo,
            Enum_VcsKind.Svn,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            new BoardChangeNotifier(),
            out _);
        CreateAndClaimWriteTask(svnCtx);

        DelegatedWorkflowService svnSvc = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            runner,
            _ => svnCtx,
            adapterRegistry: registry);

        GovernanceGateException svnBusyEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            svnSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-busy",
                RepoId = svnCtx.RepoId
            }));
        Assert.Equal("INPLACE_WORKSPACE_BUSY", svnBusyEx.Code);
        Assert.Equal(409, BoardExceptionClassifier.Classify(svnBusyEx).HttpStatusCode);

        DelegatedWorkflowOperationResult svnDirtyOk = await svnSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-busy",
            RepoId = svnCtx.RepoId,
            AllowDirtyInPlace = true
        });
        Assert.True(svnDirtyOk.Succeeded);
        Assert.True(svnDirtyOk.DirtyWorkspaceWarning);
        Assert.Equal(DelegatedWorkflowService.IsolationDirtyInPlaceDegraded, svnDirtyOk.IsolationGuarantee);
    }

    // 行为: 子额度切片 childMaxTokens <= remainingRootBudget，异步 Token 回填触发根超支时广播级联取消全部后代并唤醒 WaitHub
    [Fact]
    public async Task DelegatedWorkflow_BudgetSlicing_AndAsyncBackfill_BroadcastsCascadeCancel()
    {
        string userHome = Path.Combine(_tempRoot, "home-budget");
        SeedReadOnlyWorkflow(userHome, "ro-budget");

        FakeManagedAdapter adapter = new("fake-managed");
        HarnessAdapterRegistry registry = new([adapter]);
        DelegatedWorkflowWaitHub waitHub = new();

        DelegatedWorkflowService service = new(
            userHome,
            waitHub,
            new ProcessRunner(),
            adapterRegistry: registry);

        DelegatedWorkflowOperationResult root = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-budget",
            AdapterName = "fake-managed",
            MaxTokens = 1000
        });
        Assert.True(root.Succeeded);
        Assert.Equal(DelegatedWorkflowService.DispatchModeManaged, root.EffectiveDispatchMode);
        Assert.Equal(1000L, root.Run!.AllocatedMaxTokens);

        // 根运行消耗 300 tokens -> 剩余 700
        DelegatedUsageBackfillResult rootUsage = await service.RecordUsageBackfillAsync(root.Run.RunId, 200, 100);
        Assert.False(rootUsage.BudgetExceeded);
        Assert.Equal(300L, rootUsage.TreeTotalTokens);

        // 子委派申请 800 > 700 必须被拦截
        GovernanceGateException overSliceEx = await Assert.ThrowsAsync<GovernanceGateException>(() =>
            service.StartDelegationAsync(new DelegatedWorkflowStartRequest
            {
                WorkflowRef = "global:ro-budget",
                ParentRunId = root.Run.RunId,
                AdapterName = "fake-managed",
                MaxTokens = 800
            }));
        Assert.Equal("DELEGATION_BUDGET_EXCEEDED", overSliceEx.Code);

        // 子委派申请 650 <= 700 允许
        DelegatedWorkflowOperationResult child = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-budget",
            ParentRunId = root.Run.RunId,
            AdapterName = "fake-managed",
            MaxTokens = 650
        });
        Assert.True(child.Succeeded);
        Assert.Equal(650L, child.Run!.AllocatedMaxTokens);

        // 挂起 WaitHub 等待者验证级联取消即时唤醒
        using CancellationTokenSource waitCts = new(TimeSpan.FromSeconds(15));
        Task<DelegatedRunWaitSignal> rootWaitTask = service.WaitForTerminalAsync(root.Run.RunId, waitCts.Token);
        Task<DelegatedRunWaitSignal> childWaitTask = service.WaitForTerminalAsync(child.Run.RunId, waitCts.Token);

        // 异步回填子委派消耗 720 tokens -> 树总计 300 + 720 = 1020 >= 1000 触发根超支全树级联取消
        DelegatedUsageBackfillResult overflow = await service.RecordUsageBackfillAsync(child.Run.RunId, 500, 220);
        Assert.True(overflow.BudgetExceeded);
        Assert.True(overflow.RootBudgetExceeded);
        Assert.Contains(root.Run.RunId, overflow.CascadeCancelledRunIds);
        Assert.Contains(child.Run.RunId, overflow.CascadeCancelledRunIds);

        DelegatedRunWaitSignal rootSignal = await rootWaitTask;
        DelegatedRunWaitSignal childSignal = await childWaitTask;
        Assert.Equal("CANCELLED", rootSignal.Outcome);
        Assert.Equal("CANCELLED", childSignal.Outcome);

        // 两个托管会话均已收到 CancelSessionAsync
        Assert.Contains(root.Run.SessionId!, adapter.CancelledSessions);
        Assert.Contains(child.Run.SessionId!, adapter.CancelledSessions);
    }

    // 行为: caller_driven 降级显式标 caller_driven_degraded / best_effort；后台监控服务强制收口硬超时并级联取消后代
    [Fact]
    public async Task DelegatedWorkflow_CallerDrivenDegraded_AndMonitorHardTimeoutCascade()
    {
        string userHome = Path.Combine(_tempRoot, "home-monitor");
        SeedReadOnlyWorkflow(userHome, "ro-monitor");

        DelegatedWorkflowWaitHub waitHub = new();
        DelegatedWorkflowService service = new(
            userHome,
            waitHub,
            new ProcessRunner(),
            adapterRegistry: new HarnessAdapterRegistry([]));

        DateTimeOffset startTime = new(2026, 12, 28, 12, 0, 0, TimeSpan.Zero);
        DelegatedWorkflowOperationResult root = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-monitor",
            HardTimeout = TimeSpan.FromMinutes(5),
            NowUtc = startTime
        });
        Assert.True(root.Succeeded);
        Assert.Equal(DelegatedWorkflowService.DispatchModeCallerDrivenDegraded, root.EffectiveDispatchMode);
        Assert.Equal(DelegatedWorkflowService.IsolationBestEffort, root.IsolationGuarantee);
        Assert.Contains(root.Diagnostics, d => d.Code == "DELEGATED_CALLER_DRIVEN_DEGRADED");

        DelegatedWorkflowOperationResult child = await service.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-monitor",
            ParentRunId = root.Run!.RunId,
            HardTimeout = TimeSpan.FromMinutes(10),
            NowUtc = startTime.AddMinutes(1)
        });
        Assert.True(child.Succeeded);

        DelegatedWorkflowMonitorBackgroundService monitor = new(
            service,
            NullLogger<DelegatedWorkflowMonitorBackgroundService>.Instance);

        // 超时前巡检不终止
        Assert.Equal(0, await monitor.SweepOnceAsync(startTime.AddMinutes(3)));
        Assert.Equal(WorkflowRunStatus.Running, service.GetRun(root.Run.RunId)!.Status);

        // 超过 root 硬超时（5 分钟）-> 终止 root 并级联取消 Depth 2 child
        int swept = await monitor.SweepOnceAsync(startTime.AddMinutes(6));
        Assert.True(swept >= 1);
        Assert.Equal(WorkflowRunStatus.Failed, service.GetRun(root.Run.RunId)!.Status);
        Assert.Equal(WorkflowRunStatus.Cancelled, service.GetRun(child.Run!.RunId)!.Status);
    }

    // 行为: WorkflowStartupRecoveryService 重启恢复中断的 Delegated 运行，并强制 git worktree remove --force + prune 清理残留 ro-worktree
    [Fact]
    public async Task WorkflowStartupRecovery_RecoversInterruptedDelegatedRuns_AndPrunesOrphanRoWorktree()
    {
        string repoDir = Path.Combine(_tempRoot, "repo-recovery");
        string userHome = Path.Combine(_tempRoot, "home-recovery");
        await InitSampleGitRepoAsync(repoDir);
        SeedReadOnlyWorkflow(userHome, "ro-recover");

        ProcessRunner runner = new();
        BoardRepositoryContext ctx = CreateRepoContext(
            repoDir,
            Enum_VcsKind.Git,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            new BoardChangeNotifier(),
            out _);

        // 模拟写忙以触发共享 detached ro-worktree 创建
        CreateAndClaimWriteTask(ctx);

        DelegatedWorkflowService beforeRestart = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            runner,
            repoContextResolver: _ => ctx);

        DelegatedWorkflowOperationResult d1 = await beforeRestart.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-recover",
            RepoId = ctx.RepoId
        });
        DelegatedWorkflowOperationResult d2 = await beforeRestart.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-recover",
            RepoId = ctx.RepoId,
            ParentRunId = d1.Run!.RunId
        });

        string roWorktreePath = beforeRestart.ResolveSharedRoWorktreePath(d1.Run.RunId);
        Assert.True(Directory.Exists(roWorktreePath));

        // 模拟进程重启：构造全新 DelegatedWorkflowService（内存状态清空）并挂载到 WorkflowStartupRecoveryService
        DelegatedWorkflowService afterRestart = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            runner,
            repoContextResolver: _ => ctx);
        ctx.WorkflowStartupRecoveryService.AttachDelegatedWorkflowService(afterRestart);

        WorkflowStartupRecoveryReport report = await ctx.WorkflowStartupRecoveryService
            .RecoverBeforeWorkersStartAsync(CancellationToken.None);

        Assert.True(report.RecoveredDelegatedRuns >= 1);
        Assert.True(report.CleanedDelegatedWorktrees >= 1);

        WorkflowRunRecord? recoveredD1 = afterRestart.GetRun(d1.Run.RunId);
        WorkflowRunRecord? recoveredD2 = afterRestart.GetRun(d2.Run!.RunId);
        Assert.NotNull(recoveredD1);
        Assert.NotNull(recoveredD2);
        Assert.True(recoveredD1!.IsTerminal);
        Assert.True(recoveredD2!.IsTerminal);

        // 残留 detached ro-worktree 已被 force remove + prune 彻底清除
        Assert.False(Directory.Exists(roWorktreePath));
        CommandExecutionResult wtList = await TestGitHelper.RunGitOrThrowAsync(runner, repoDir, ["worktree", "list", "--porcelain"]);
        Assert.DoesNotContain("ro-worktree", wtList.StandardOutput, StringComparison.OrdinalIgnoreCase);
    }

    // 行为: Worktree(Isolated) 与无写忙 InPlaceBackup 均零拷贝直读主仓，后者经 InPlaceReadLease 互斥写单并在完结时末位唤醒
    [Fact]
    public async Task DelegatedWorkflow_IsolatedAndIdleInPlaceBackup_ZeroCopyReadWithLeaseAndGuard()
    {
        string isolatedRepo = Path.Combine(_tempRoot, "repo-isolated");
        string inPlaceIdleRepo = Path.Combine(_tempRoot, "repo-inplace-idle");
        string userHome = Path.Combine(_tempRoot, "home-zerocopy");
        await InitSampleGitRepoAsync(isolatedRepo);
        await InitSampleGitRepoAsync(inPlaceIdleRepo);
        SeedReadOnlyWorkflow(userHome, "ro-zero");

        ProcessRunner runner = new();
        FakeManagedAdapter adapter = new("fake-adapter");
        HarnessAdapterRegistry registry = new([adapter]);

        // 1) Git Worktree (Isolated) 模式：零拷贝直读主仓，不占 InPlaceReadLease
        BoardRepositoryContext isolatedCtx = CreateRepoContext(
            isolatedRepo,
            Enum_VcsKind.Git,
            Enum_WorkspaceIsolationMode.Isolated,
            new BoardChangeNotifier(),
            out _);

        DelegatedWorkflowService isolatedSvc = new(
            userHome,
            new DelegatedWorkflowWaitHub(),
            runner,
            _ => isolatedCtx,
            adapterRegistry: registry);

        DelegatedWorkflowOperationResult isoStart = await isolatedSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-zero",
            RepoId = isolatedCtx.RepoId
        });
        Assert.True(isoStart.Succeeded);
        Assert.Equal(Path.GetFullPath(isolatedRepo), isoStart.WorkspacePath);
        Assert.Equal(DelegatedWorkflowService.IsolationZeroCopyMain, isoStart.IsolationGuarantee);
        Assert.False(isolatedCtx.InPlaceReadLeaseRegistry.HasActiveReaders);

        // 2) 无写忙 Git InPlaceBackup：申请 InPlaceReadLease 零拷贝直读主仓，阻断排队写单，完结后唤醒写单
        BoardChangeNotifier idleNotifier = new();
        (Guid subId, System.Threading.Channels.ChannelReader<string> subReader) = idleNotifier.Subscribe();
        BoardRepositoryContext idleCtx = CreateRepoContext(
            inPlaceIdleRepo,
            Enum_VcsKind.Git,
            Enum_WorkspaceIsolationMode.InPlaceBackup,
            idleNotifier,
            out _);

        TaskItem queuedWrite = idleCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Waiting write task",
            Description = "Should wait for read lease",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake-adapter",
            Model = "flash"
        });

        DelegatedWorkflowService idleSvc = new(
            userHome,
            new DelegatedWorkflowWaitHub(idleNotifier),
            runner,
            _ => idleCtx,
            adapterRegistry: registry,
            notifier: idleNotifier);

        DelegatedWorkflowOperationResult d1 = await idleSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-zero",
            RepoId = idleCtx.RepoId
        });
        Assert.True(d1.Succeeded);
        Assert.Equal(Path.GetFullPath(inPlaceIdleRepo), d1.WorkspacePath);
        Assert.Equal(DelegatedWorkflowService.IsolationInPlaceReadLease, d1.IsolationGuarantee);
        Assert.True(idleCtx.InPlaceReadLeaseRegistry.Contains(d1.Run!.RunId));
        Assert.Null(idleCtx.BoardService.TryClaimNextQueuedTask(idleCtx.Coordinator.CanDispatchTask));

        // 派发 Depth 2，两者同时持有读租约；父完成时自动级联取消活跃子运行并释放全部读租约唤醒写工单
        DelegatedWorkflowOperationResult d2 = await idleSvc.StartDelegationAsync(new DelegatedWorkflowStartRequest
        {
            WorkflowRef = "global:ro-zero",
            RepoId = idleCtx.RepoId,
            ParentRunId = d1.Run.RunId
        });
        Assert.True(d2.Succeeded);
        Assert.Equal(2, idleCtx.InPlaceReadLeaseRegistry.ActiveReaderCount);

        using CancellationTokenSource waitCts = new(TimeSpan.FromSeconds(15));
        Task<DelegatedRunWaitSignal> d2Wait = idleSvc.WaitForTerminalAsync(d2.Run!.RunId, waitCts.Token);

        DelegatedWorkflowOperationResult d1Complete = await idleSvc.AdvanceStepAsync(d1.Run.RunId, new DelegatedWorkflowAdvanceRequest
        {
            StepToken = d1.Run.CurrentStepToken!,
            Summary = "parent completed"
        });
        Assert.True(d1Complete.Succeeded);
        Assert.Equal(WorkflowRunStatus.Completed, d1Complete.Run!.Status);
        Assert.Contains(d2.Run.RunId, d1Complete.CascadeCancelledRunIds ?? []);

        DelegatedRunWaitSignal d2Signal = await d2Wait;
        Assert.Equal("CANCELLED", d2Signal.Outcome);
        Assert.False(idleCtx.InPlaceReadLeaseRegistry.HasActiveReaders);

        List<string> reasons = [];
        while (subReader.TryRead(out string? reason))
        {
            reasons.Add(reason);
        }
        idleNotifier.Unsubscribe(subId);
        Assert.Contains(InPlaceReadLeaseRegistry.LEASE_RELEASED_NOTIFICATION_REASON, reasons);

        TaskItem? claimedAfter = idleCtx.BoardService.TryClaimNextQueuedTask(idleCtx.Coordinator.CanDispatchTask);
        Assert.NotNull(claimedAfter);
        Assert.Equal(queuedWrite.Id, claimedAfter!.Id);
    }

    private async Task InitSampleGitRepoAsync(string repoDir)
    {
        ProcessRunner runner = new();
        await TestGitHelper.InitRepoAsync(runner, repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "README.md"), "# Sample Repo\n", Encoding.UTF8);
        await TestGitHelper.CommitAllAsync(runner, repoDir, "initial commit");
    }

    private static void SeedReadOnlyWorkflow(string userHome, string bareId)
    {
        string workflowsDir = Path.Combine(userHome, "workflows");
        Directory.CreateDirectory(workflowsDir);
        string yaml = $"""
            schemaVersion: 1
            id: {bareId}
            kind: workflow
            name: Read-only Delegated Test ({bareId})
            entry: explore
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                prompt: "Inspect codebase read-only."
                next: finish
              - id: finish
                kind: deliver
                mode: complete
            """;
        File.WriteAllText(Path.Combine(workflowsDir, $"{bareId}.yaml"), yaml, new UTF8Encoding(false));
    }

    private BoardRepositoryContext CreateRepoContext(
        string repoDir,
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode,
        BoardChangeNotifier notifier,
        out FakeManagedAdapter fakeAdapter,
        Action<BoardProjectConfig>? configureProject = null)
    {
        string dataDir = Path.Combine(_tempRoot, $"data-{Guid.NewGuid():N}");
        string worktreeRoot = Path.Combine(_tempRoot, $"wt-{Guid.NewGuid():N}");
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(worktreeRoot);

        string repoId = $"repo-{Guid.NewGuid():N}"[..12];
        BoardProjectConfig config = new()
        {
            RepositoryId = repoId,
            RepositoryName = Path.GetFileName(repoDir),
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = worktreeRoot,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode,
            DefaultAdapter = "fake-adapter",
            DefaultModel = "flash"
        };
        configureProject?.Invoke(config);

        RegisteredRepositoryEntry reg = new()
        {
            Id = repoId,
            Name = config.RepositoryName,
            Path = repoDir
        };

        fakeAdapter = new FakeManagedAdapter("fake-adapter");
        HarnessAdapterRegistry registry = new([fakeAdapter]);

        BoardRepositoryContext ctx = new(
            reg,
            config,
            notifier,
            registry,
            new ProcessRunner(),
            performancePlanService: null,
            loggerFactory: NullLoggerFactory.Instance,
            userHomeDirectory: Path.Combine(_tempRoot, $"ctx-home-{repoId}"));
        _asyncDisposables.Add(ctx);
        return ctx;
    }

    private static TaskItem CreateAndClaimWriteTask(BoardRepositoryContext ctx)
    {
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Busy InPlace Write Task",
            Description = "Holds in-place workspace",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake-adapter",
            Model = "flash"
        });
        TaskItem? claimed = ctx.BoardService.TryClaimNextQueuedTask();
        Assert.NotNull(claimed);
        Assert.Equal(task.Id, claimed!.Id);
        return claimed;
    }

    private sealed class FakeManagedAdapter : IHarnessAdapter
    {
        private int _counter;
        public ConcurrentBag<string> CancelledSessions { get; } = [];
        public ConcurrentDictionary<string, Enum_SessionRunState> SessionStates { get; } = new(StringComparer.Ordinal);

        public FakeManagedAdapter(string name)
        {
            Name = name;
        }

        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "Available (fake)";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            int seq = Interlocked.Increment(ref _counter);
            string sessionId = $"fake-sess-{seq}";
            SessionStates[sessionId] = Enum_SessionRunState.Running;
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sessionId,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            Enum_SessionRunState state = SessionStates.TryGetValue(sessionId, out Enum_SessionRunState s)
                ? s
                : Enum_SessionRunState.NotFound;
            return Task.FromResult(new AdapterSessionStatus
            {
                RunState = state,
                Summary = state.ToString()
            });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelledSessions.Add(sessionId);
            SessionStates[sessionId] = Enum_SessionRunState.Exited;
            return Task.FromResult(true);
        }

        public string BuildSessionOpenHint(string sessionId) => $"fake://{sessionId}";
    }
}
