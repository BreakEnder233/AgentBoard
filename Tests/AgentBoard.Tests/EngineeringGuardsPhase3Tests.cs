using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class EngineeringGuardsPhase3Tests : IDisposable
{
    private readonly string _tempRoot;
    private readonly ProcessRunner _runner = new();

    public EngineeringGuardsPhase3Tests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-eng3-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                foreach (string file in Directory.GetFiles(_tempRoot, "*", SearchOption.AllDirectories))
                {
                    File.SetAttributes(file, FileAttributes.Normal);
                }

                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理异常
        }
    }

    // 行为: AgentBoard/父单仲裁预打包上下文包含子单状态、Git与Directory双VCS改动统计、活跃兄弟冲突预检与未读请示并严格<=2.5KB
    [Fact]
    public async Task DesignerArbitration_PrepacksBoundedContextWithSiblingConflictCheck_ForGitAndDirectory()
    {
        // 1) Directory (非 Git) 模式端到端验证
        string dirRepo = Path.Combine(_tempRoot, "dir-arb-repo");
        Directory.CreateDirectory(Path.Combine(dirRepo, "Src", "Alpha"));
        Directory.CreateDirectory(Path.Combine(dirRepo, "Src", "Beta"));
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "Src", "Alpha", "A.cs"), "class A {}\n");
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "Src", "Beta", "B.cs"), "class B {}\n");

        BoardProjectConfig dirCfg = new()
        {
            RepositoryId = "repo-dir-arb",
            RepositoryName = "DirArbRepo",
            RepositoryRoot = dirRepo,
            DataDirectory = Path.Combine(_tempRoot, "dir-arb-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "dir-arb-wt"),
            VcsKind = Enum_VcsKind.Directory,
            ScopeEnforcement = Enum_ScopeEnforcementMode.EnforceWhenDeclared,
            AutoPush = false
        };

        (TaskBoardService dirBoard, TaskMessageService dirMsg, TaskGovernanceService dirGov, TaskStorageService dirStorage, CollaborationWaitHub dirCollab, SessionWakeHub dirWake) =
            BuildBoardStack(dirCfg);
        DirectorySnapshotWorkspaceProvider dirVcs = new(dirCfg);

        TaskItem parent = dirBoard.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "fake-arb",
            PublishImmediately = false
        });
        dirBoard.RegisterAssociatedSession(parent.Id, "designer-dir-1", "设计师会话");

        TaskItem childA = dirBoard.CreateTask(new CreateTaskRequest
        {
            Title = "子单A",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake-arb",
            AllowedScopes = ["Src/Alpha/**"],
            ExcludedScopes = ["McpAppUi/**"],
            PublishImmediately = true
        });
        TaskItem activeSiblingB = dirBoard.CreateTask(new CreateTaskRequest
        {
            Title = "活跃兄弟子单B",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake-arb",
            AllowedScopes = ["Src/Beta/**"],
            PublishImmediately = true
        });
        TaskItem doneSiblingC = dirBoard.CreateTask(new CreateTaskRequest
        {
            Title = "已完成兄弟子单C",
            ParentTaskId = parent.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AdapterName = "fake-arb",
            AllowedScopes = ["Src/Shared/**"],
            PublishImmediately = true
        });
        dirBoard.TryClaimNextQueuedTask(t => t.Id == doneSiblingC.Id);
        dirBoard.MarkCompletedManually(doneSiblingC.Id, null, "done");

        dirBoard.TryClaimNextQueuedTask(t => t.Id == childA.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(dirBoard.GetTaskDetail(childA.Id)!.Task, CancellationToken.None);
        dirBoard.BindExecutionContext(childA.Id, "sess-a", childA.Title, null, lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Src", "Alpha", "A.cs"), "class A { int X; }\n");
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Src", "Alpha", "New.cs"), "class New {}\n");

        dirMsg.SendMessage(parent.Id, new SendTaskMessageRequest
        {
            FromTaskId = childA.Id,
            SenderRole = Enum_MessageSenderRole.Agent,
            Kind = Enum_MessageKind.Question,
            Content = "需要微调 Src/Beta/B.cs 接口签名以配合子单A。"
        });

        ParentEscalationEvent? captured = null;
        dirGov.ParentEscalationRaised += ev => captured = ev;
        dirGov.RequestExpandScope(childA.Id, ["Src/Beta/B.cs"], "调用 B 接口需加参数");
        Assert.NotNull(captured);

        ScriptedHarnessAdapter fakeAdapter = new("fake-arb", sendPromptResult: true);
        ParentEscalationCoordinator escalation = new(
            dirBoard,
            new HarnessAdapterRegistry([fakeAdapter]),
            dirCollab,
            dirWake,
            NullLogger.Instance,
            dirMsg,
            dirGov,
            dirStorage,
            dirVcs);

        bool woke = await escalation.TryWakeParentDesignerAsync(captured!, CancellationToken.None);
        Assert.True(woke);
        Assert.Single(fakeAdapter.SentPrompts);
        string prompt = fakeAdapter.SentPrompts[0].Prompt;

        Assert.Contains("## 预打包仲裁上下文", prompt);
        Assert.Contains("Directory：+1 / ~1 / -0", prompt);
        Assert.Contains("活跃兄弟范围冲突预检", prompt);
        Assert.Contains($"活跃兄弟 #{activeSiblingB.Id}", prompt);
        Assert.Contains("Src/Beta/**", prompt);
        Assert.Contains("McpAppUi/**", prompt);
        Assert.Contains("需要微调 Src/Beta/B.cs 接口签名", prompt);
        Assert.DoesNotContain("1. 核查现状：调 `board_get_progress", prompt);

        // 验证非冲突路径（且忽略已完成兄弟）报无冲突
        ParentEscalationEvent cleanEv = new()
        {
            ParentTaskId = parent.Id,
            ChildTaskId = childA.Id,
            ChildTaskTitle = childA.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = 999,
            RequestedPaths = ["Src/Shared/Helper.cs"],
            Summary = "申请无冲突路径"
        };
        string cleanContext = escalation.BuildBoundedArbitrationContext(parent, cleanEv);
        Assert.Contains("无范围重叠", cleanContext);
        Assert.True(Encoding.UTF8.GetByteCount(cleanContext) <= ParentEscalationCoordinator.MAX_ARBITRATION_CONTEXT_BYTES);

        // 验证超长请示消息时仲裁上下文块严格 <= 2.5KB
        dirMsg.SendMessage(parent.Id, new SendTaskMessageRequest
        {
            FromTaskId = childA.Id,
            SenderRole = Enum_MessageSenderRole.Agent,
            Kind = Enum_MessageKind.Question,
            Content = new string('中', 2000)
        });
        string hugeContext = escalation.BuildBoundedArbitrationContext(parent, captured!);
        Assert.True(Encoding.UTF8.GetByteCount(hugeContext) <= ParentEscalationCoordinator.MAX_ARBITRATION_CONTEXT_BYTES);
        Assert.Contains("2.5KB 预算截断", hugeContext);

        // 2) Git 模式验证 VCS DiffStat 预打包
        string gitRepo = await InitGitRepoAsync("git-arb-repo");
        BoardProjectConfig gitCfg = new()
        {
            RepositoryId = "repo-git-arb",
            RepositoryName = "GitArbRepo",
            RepositoryRoot = gitRepo,
            DataDirectory = Path.Combine(_tempRoot, "git-arb-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "git-arb-wt"),
            VcsKind = Enum_VcsKind.Git,
            AutoPush = false
        };
        (TaskBoardService gitBoard, TaskMessageService gitMsg, TaskGovernanceService gitGov, TaskStorageService gitStorage, CollaborationWaitHub gitCollab, SessionWakeHub gitWake) =
            BuildBoardStack(gitCfg);
        GitWorkspaceManager gitMgr = new(gitCfg, _runner);
        GitVcsWorkspaceProvider gitVcs = new(gitMgr, gitCfg, _runner);

        TaskItem gParent = gitBoard.CreateTask(new CreateTaskRequest { Title = "Git父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, AdapterName = "fake-arb", PublishImmediately = false });
        TaskItem gChild = gitBoard.CreateTask(new CreateTaskRequest { Title = "Git子单", ParentTaskId = gParent.Id, AllowedScopes = ["src/**"], AdapterName = "fake-arb", PublishImmediately = true });
        gitBoard.TryClaimNextQueuedTask(t => t.Id == gChild.Id);
        WorktreeLease gLease = await gitMgr.CreateTaskWorktreeAsync(gChild.Id, CancellationToken.None);
        gitBoard.BindExecutionContext(gChild.Id, "g-sess", gChild.Title, gLease.BranchName, gLease.WorktreePath);
        gitBoard.BindWorktreeLocation(gChild.Id, gLease.BranchName, gLease.WorktreePath, gLease.BaseCommitHash);
        await WriteAndCommitAsync(gLease.WorktreePath, "src/feature.cs", "class Feature {}\n", "add feature");

        ParentEscalationCoordinator gitEscalation = new(
            gitBoard,
            new HarnessAdapterRegistry([fakeAdapter]),
            gitCollab,
            gitWake,
            NullLogger.Instance,
            gitMsg,
            gitGov,
            gitStorage,
            gitVcs);
        string gitPrompt = await gitEscalation.BuildDesignerArbitrationPromptAsync(
            gParent,
            new ParentEscalationEvent
            {
                ParentTaskId = gParent.Id,
                ChildTaskId = gChild.Id,
                ChildTaskTitle = gChild.Title,
                EscalationKind = "ChildBlocked",
                Summary = "阻塞"
            });
        Assert.Contains("Git：+1 / ~0 / -0", gitPrompt);
        Assert.Contains("`src/feature.cs`", gitPrompt);
    }

    // 行为: AgentBoard/离线会话唤醒在4KB预算内完整内联未读消息与附件路径并标记已读，超预算时截断保留未读并提示按需查询
    [Fact]
    public async Task OfflineSessionWake_InlinesFullUnreadAndMarksReadWithin4Kb_TruncatesAndPreservesUnreadWhenOverBudget()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-wake",
            RepositoryName = "WakeRepo",
            RepositoryRoot = _tempRoot,
            DataDirectory = Path.Combine(_tempRoot, "wake-data")
        };
        (TaskBoardService board, TaskMessageService msg, TaskGovernanceService gov, TaskStorageService storage, CollaborationWaitHub collab, SessionWakeHub wake) =
            BuildBoardStack(cfg);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "离线唤醒工单",
            AdapterName = "fake-wake",
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == task.Id);
        board.BindExecutionContext(task.Id, "sess-wake-1", task.Title, "task/t-1", _tempRoot);

        string sampleAttachPath = Path.Combine(_tempRoot, "spec-note.txt");
        await File.WriteAllTextAsync(sampleAttachPath, "attachment body", Encoding.UTF8);

        string longInstruction = "请严格保留既有接口签名，同时补充空值校验与单元测试：" + new string('A', 650);
        msg.SendMessage(task.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Instruction,
            Content = longInstruction,
            AttachmentPaths = [sampleAttachPath]
        });

        // 1) 发送失败时绝不能误标已读
        ScriptedHarnessAdapter failAdapter = new("fake-wake", sendPromptResult: false);
        ParentEscalationCoordinator failEsc = new(board, new HarnessAdapterRegistry([failAdapter]), collab, wake, NullLogger.Instance, msg, gov, storage);
        bool sentFail = await failEsc.TryWakeOfflineSessionAsync(task.Id, "用户追发指令", CancellationToken.None);
        Assert.False(sentFail);
        Assert.Single(msg.GetMessages(task.Id, unreadOnly: true));

        // 2) <=4KB 预算内发送成功 -> 完整原文 + 附件本地绝对路径内联，不提示再调 board_list_messages，并标记已读
        ScriptedHarnessAdapter okAdapter = new("fake-wake", sendPromptResult: true);
        ParentEscalationCoordinator okEsc = new(board, new HarnessAdapterRegistry([okAdapter]), collab, wake, NullLogger.Instance, msg, gov, storage);
        bool sentOk = await okEsc.TryWakeOfflineSessionAsync(task.Id, "用户追发指令", CancellationToken.None);
        Assert.True(sentOk);
        Assert.Single(okAdapter.SentPrompts);
        string wakePrompt = okAdapter.SentPrompts[0].Prompt;
        Assert.Contains(longInstruction, wakePrompt);
        Assert.Contains("spec-note.txt", wakePrompt);
        Assert.Contains("附件[文件]", wakePrompt);
        Assert.DoesNotContain("agentboard msg list", wakePrompt);
        Assert.Empty(msg.GetMessages(task.Id, unreadOnly: true));

        // 3) 超过 4KB UTF-8 预算 -> 截断并提示按需执行 agentboard msg list --unread，且保留未读状态
        msg.SendMessage(task.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Instruction,
            Content = "超预算消息-1：" + new string('B', 3000)
        });
        msg.SendMessage(task.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Instruction,
            Content = "超预算消息-2：" + new string('C', 3000)
        });

        bool sentBig = await okEsc.TryWakeOfflineSessionAsync(task.Id, "大量未读消息", CancellationToken.None);
        Assert.True(sentBig);
        string bigPrompt = okAdapter.SentPrompts[1].Prompt;
        Assert.Contains("超过 4KB 预算已截断", bigPrompt);
        Assert.Contains($"agentboard msg list {task.Id} --unread", bigPrompt);
        Assert.Equal(2, msg.GetMessages(task.Id, unreadOnly: true).Count);
    }

    // 行为: AgentBoard/PushRejected退避重试默认4次并按指数退避抖动执行，且在连续远端推进后成功自动变基推送
    [Fact]
    public async Task PushRejected_ExponentialBackoffAndConfigurableRetries_SucceedsAcrossMultipleRemoteAdvances()
    {
        BoardProjectConfig defaultCfg = new();
        Assert.Equal(4, defaultCfg.MaxAutoRebaseOnPushRejected);

        // 验证指数退避抖动区间（200 -> 500 -> 1200 -> 2500 ±15%）
        TimeSpan d1Min = GitWorkspaceManager.ComputePushRejectedBackoffDelay(1, 0.0);
        TimeSpan d1Max = GitWorkspaceManager.ComputePushRejectedBackoffDelay(1, 1.0);
        TimeSpan d2Mid = GitWorkspaceManager.ComputePushRejectedBackoffDelay(2, 0.5);
        TimeSpan d3Mid = GitWorkspaceManager.ComputePushRejectedBackoffDelay(3, 0.5);
        TimeSpan d4Mid = GitWorkspaceManager.ComputePushRejectedBackoffDelay(4, 0.5);
        Assert.InRange(d1Min.TotalMilliseconds, 165, 175);
        Assert.InRange(d1Max.TotalMilliseconds, 225, 235);
        Assert.InRange(d2Mid.TotalMilliseconds, 495, 505);
        Assert.InRange(d3Mid.TotalMilliseconds, 1195, 1205);
        Assert.InRange(d4Mid.TotalMilliseconds, 2495, 2505);

        // 真实 Git bare remote + 连续 3 次非快进推进拒绝，第 4 次成功推入
        string bareDir = Path.Combine(_tempRoot, "bare-push-retry.git");
        string repoDir = Path.Combine(_tempRoot, "local-push-retry");
        string peerDir = Path.Combine(_tempRoot, "peer-push-retry");
        Directory.CreateDirectory(bareDir);
        Directory.CreateDirectory(repoDir);

        await RunGitOrThrowAsync(["init", "--bare", "-b", "main", bareDir], _tempRoot);
        await RunGitOrThrowAsync(["init", "-b", "main"], repoDir);
        await RunGitOrThrowAsync(["config", "user.name", "Test"], repoDir);
        await RunGitOrThrowAsync(["config", "user.email", "test@example.com"], repoDir);
        await RunGitOrThrowAsync(["config", "core.autocrlf", "false"], repoDir);
        await RunGitOrThrowAsync(["remote", "add", "origin", bareDir], repoDir);
        await WriteAndCommitAsync(repoDir, "README.md", "init\n", "init");
        await RunGitOrThrowAsync(["push", "-u", "origin", "main"], repoDir);

        await RunGitOrThrowAsync(["clone", "-b", "main", bareDir, peerDir], _tempRoot);
        await RunGitOrThrowAsync(["config", "user.name", "Peer"], peerDir);
        await RunGitOrThrowAsync(["config", "user.email", "peer@example.com"], peerDir);
        await RunGitOrThrowAsync(["config", "core.autocrlf", "false"], peerDir);

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "PushRetryRepo",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempRoot, "push-retry-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "push-retry-wt"),
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true,
            MaxAutoRebaseOnPushRejected = 4
        };

        int pushRejectRemaining = 3;
        InterceptingProcessRunner interceptRunner = new(_runner, async (exe, args, wd) =>
        {
            if (exe == "git" && args.Count >= 2 && args[0] == "push" && pushRejectRemaining > 0)
            {
                int seq = 4 - pushRejectRemaining;
                pushRejectRemaining--;
                await WriteAndCommitAsync(peerDir, $"peer-{seq}.txt", $"peer-{seq}\n", $"peer commit {seq}");
                await RunGitOrThrowAsync(["push", "origin", "main"], peerDir);
            }
        });

        List<TimeSpan> recordedDelays = [];
        GitWorkspaceManager mgr = new(cfg, interceptRunner)
        {
            PushRejectedDelayAsync = (delay, _) =>
            {
                recordedDelays.Add(delay);
                return Task.CompletedTask;
            }
        };

        TaskItem task = new() { Id = 101, Title = "并发推拒退避测试" };
        WorktreeLease lease = await mgr.CreateTaskWorktreeAsync(task.Id, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorktreePath;
        task.BaselineCommitHash = lease.BaseCommitHash;
        await WriteAndCommitAsync(lease.WorktreePath, "task-work.txt", "task\n", "task work");

        MergeExecutionResult res = await mgr.RebaseVerifyAndMergeAsync(task, CancellationToken.None);
        Assert.True(res.Succeeded, res.FailureReason);
        Assert.Equal(3, recordedDelays.Count);
        Assert.True(recordedDelays[0] < recordedDelays[1] && recordedDelays[1] < recordedDelays[2]);
        Assert.Contains("退避", res.OutputLog);
        Assert.Contains("第 3/4 次", res.OutputLog);
    }

    // 行为: AgentBoard/Git与非Git冲突及测试构建失败均提取结构化预诊断并内联到MergeRetryPrompt（冲突块<=3KB）
    [Fact]
    public async Task MergeFailureDiagnostics_ExtractsGitConflictNonGitConflictAndTestFailureDetails()
    {
        // 1) Git 真实 RebaseConflict：在 rebase --abort 前捕获冲突文件与冲突块
        string gitRepo = await InitGitRepoAsync("git-conflict-repo");
        BoardProjectConfig gitCfg = new()
        {
            RepositoryId = "repo-git-conf",
            RepositoryName = "GitConfRepo",
            RepositoryRoot = gitRepo,
            DataDirectory = Path.Combine(_tempRoot, "git-conf-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "git-conf-wt"),
            BaseBranch = "main",
            AutoPush = false
        };
        GitWorkspaceManager gitMgr = new(gitCfg, _runner);
        await WriteAndCommitAsync(gitRepo, "shared.txt", "line1\nvalue=base\nline3\n", "add shared");

        TaskItem conflictTask = new() { Id = 201, Title = "Git冲突单" };
        WorktreeLease lease = await gitMgr.CreateTaskWorktreeAsync(conflictTask.Id, CancellationToken.None);
        conflictTask.BranchName = lease.BranchName;
        conflictTask.WorktreePath = lease.WorktreePath;
        conflictTask.BaselineCommitHash = lease.BaseCommitHash;

        // 主干与任务分支修改同一行触发 RebaseConflict
        await WriteAndCommitAsync(gitRepo, "shared.txt", "line1\nvalue=main\nline3\n", "main edit");
        await WriteAndCommitAsync(lease.WorktreePath, "shared.txt", "line1\nvalue=task\nline3\n", "task edit");

        MergeExecutionResult conflictRes = await gitMgr.RebaseVerifyAndMergeAsync(conflictTask, CancellationToken.None);
        Assert.False(conflictRes.Succeeded);
        Assert.Equal(Enum_MergeFailureKind.RebaseConflict, conflictRes.FailureKind);

        MergeFailureDiagnostics gitDiag = MergeFailureDiagnosticsExtractor.Extract(
            conflictRes.FailureKind,
            conflictRes.FailureReason,
            conflictRes.OutputLog,
            fullLogFilePath: "C:/logs/merge-201.log");
        Assert.True(gitDiag.HasStructuredDiagnostics);
        Assert.Contains(gitDiag.Conflicts, c => string.Equals(c.FilePath, "shared.txt", StringComparison.OrdinalIgnoreCase));
        Assert.Contains(gitDiag.Conflicts, c => !string.IsNullOrWhiteSpace(c.ConflictBlock) && c.ConflictBlock!.Contains("<<<<<<<"));
        Assert.True(gitDiag.Conflicts.Sum(c => Encoding.UTF8.GetByteCount(c.ConflictBlock ?? string.Empty)) <= MergeFailureDiagnosticsExtractor.DEFAULT_MAX_CONFLICT_BLOCK_BYTES + 64);

        string gitRetryPrompt = TaskPromptBuilder.BuildMergeRetryPrompt(
            conflictTask,
            conflictRes.FailureReason ?? "冲突",
            conflictRes.OutputLog,
            conflictRes.FailureKind,
            HarnessPromptProfile.Paseo,
            gitCfg,
            VcsCapabilities.GitDefault,
            gitDiag);
        Assert.Contains("## 冲突文件与冲突块预诊断", gitRetryPrompt);
        Assert.Contains("`shared.txt`", gitRetryPrompt);
        Assert.Contains("C:/logs/merge-201.log", gitRetryPrompt);

        // 2) 非 Git（Directory）基线漂移冲突提取结构化冲突文件与有界 Diff 块（且无 git 命令）
        string dirRepo = Path.Combine(_tempRoot, "dir-conflict-repo");
        Directory.CreateDirectory(dirRepo);
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "config.txt"), "a=1\nb=base\nc=3\n");
        BoardProjectConfig dirCfg = new()
        {
            RepositoryId = "repo-dir-conf",
            RepositoryName = "DirConfRepo",
            RepositoryRoot = dirRepo,
            DataDirectory = Path.Combine(_tempRoot, "dir-conf-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "dir-conf-wt"),
            VcsKind = Enum_VcsKind.Directory
        };
        DirectorySnapshotWorkspaceProvider dirProvider = new(dirCfg);
        TaskItem dirTask = new() { Id = 202, Title = "目录漂移冲突单" };
        VcsWorkspaceLease dirLease = await dirProvider.IsolateAsync(dirTask, CancellationToken.None);
        dirTask.WorktreePath = dirLease.WorkspacePath;
        await File.WriteAllTextAsync(Path.Combine(dirLease.WorkspacePath, "config.txt"), "a=1\nb=task\nc=3\n");
        // 外部漂移修改目标文件
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "config.txt"), "a=1\nb=external\nc=3\n");

        VcsApplyResult dirApply = await dirProvider.ApplyToBaselineAsync(dirTask, null, null, CancellationToken.None);
        Assert.False(dirApply.Succeeded);
        MergeFailureDiagnostics dirDiag = MergeFailureDiagnosticsExtractor.Extract(
            dirApply.FailureKind,
            dirApply.FailureReason,
            dirApply.OutputLog,
            dirApply.Conflicts);
        Assert.Contains(dirDiag.Conflicts, c => string.Equals(c.FilePath, "config.txt", StringComparison.OrdinalIgnoreCase));
        Assert.Contains(dirDiag.Conflicts, c => !string.IsNullOrWhiteSpace(c.ConflictBlock) && c.ConflictBlock!.Contains("+b=task"));

        string dirRetryPrompt = TaskPromptBuilder.BuildMergeRetryPrompt(
            dirTask,
            dirApply.FailureReason ?? "漂移冲突",
            dirApply.OutputLog,
            dirApply.FailureKind,
            HarnessPromptProfile.Paseo,
            dirCfg,
            VcsCapabilities.DirectoryDefault,
            dirDiag);
        Assert.Contains("## 冲突文件与冲突块预诊断", dirRetryPrompt);
        Assert.Contains("`config.txt`", dirRetryPrompt);
        Assert.DoesNotContain("git rebase", dirRetryPrompt);

        // 3) 测试与构建失败：提取失败用例名 + 首个断言/异常摘要 + 文件路径与行号 + 编译错误
        string testAndBuildLog = """
            D:\Repo\Src\OrderService.cs(42,15): error CS0103: The name 'missingVar' does not exist in the current context
              Failed MyApp.Tests.OrderServiceTests.CalculateTotal_AppliesDiscount [15 ms]
              Error Message:
               Assert.Equal() Failure: Values differ
              Expected: 90
              Actual:   100
              Stack Trace:
                 at MyApp.Tests.OrderServiceTests.CalculateTotal_AppliesDiscount() in D:\Repo\Tests\OrderServiceTests.cs:line 88
            """;
        MergeFailureDiagnostics testDiag = MergeFailureDiagnosticsExtractor.Extract(
            Enum_MergeFailureKind.VerifyFailed,
            "验证测试失败",
            testAndBuildLog,
            fullLogFilePath: "C:/logs/test-203.log");
        Assert.Single(testDiag.FailedTests);
        Assert.Equal("MyApp.Tests.OrderServiceTests.CalculateTotal_AppliesDiscount", testDiag.FailedTests[0].TestName);
        Assert.Contains("Assert.Equal", testDiag.FailedTests[0].ErrorSummary);
        Assert.Equal(@"D:\Repo\Tests\OrderServiceTests.cs:88", testDiag.FailedTests[0].SourceLocation);
        Assert.Single(testDiag.BuildErrors);
        Assert.Contains("CS0103", testDiag.BuildErrors[0]);
        Assert.Contains("C:/logs/test-203.log", testDiag.SummaryMarkdown);
    }

    // 行为: AgentBoard/CountBlockingFindings兼容带编号非阻塞前缀且R3终审上限仅真P0阻塞、非P0降级Nit放行、未解真P0转Blocked并物理禁R4+
    [Fact]
    public void ParentAuditConvergence_NumberedPrefixes_CapRoundNonP0Passes_TrueP0Blocks_AndForbidsRound4Plus()
    {
        // 1) 带编号非阻塞前缀绝不误计为阻塞项
        Assert.Equal(0, TaskGovernanceService.CountBlockingFindings(Enum_ReviewVerdict.NeedsChanges,
        [
            "[P2-1] 可拆分为小方法",
            "[P2: style] 命名微调",
            "[P3-2] 注释可更清晰",
            "[Nit-1] 空行",
            "[Info-1] 说明",
            "[Minor-3] 轻微重构",
            "[p2 #4] 小写变体"
        ]));
        Assert.Equal(3, TaskGovernanceService.CountBlockingFindings(Enum_ReviewVerdict.NeedsChanges,
        [
            "[P0-1] 崩溃",
            "[P1-2] 契约破坏",
            "未标注的高危缺陷",
            "[P2-1] 建议",
            "[Nit-2] 样式"
        ]));
        Assert.Equal(2, TaskGovernanceService.CountTrueP0Findings(["[P0] 死锁", "[P0-2] 数据损坏", "[P1] 回归", "[P2-1] 建议"]));

        // 2) R3 终审上限轮（无真 P0）-> 非 P0 降级为 [Nit][终审降级] 记入报告并自动放行 Passed；尝试 R4 物理拦截
        BoardProjectConfig cfgA = new()
        {
            RepositoryName = "ConvRepoA",
            RepositoryRoot = _tempRoot,
            DataDirectory = Path.Combine(_tempRoot, "conv-a"),
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3
        };
        (TaskBoardService boardA, _, TaskGovernanceService govA, _, _, _) = BuildBoardStack(cfgA);
        TaskItem parentA = boardA.CreateTask(new CreateTaskRequest { Title = "收敛父单A", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = false });
        TaskItem subA = boardA.CreateTask(new CreateTaskRequest { Title = "子单A", ParentTaskId = parentA.Id, PublishImmediately = true });
        boardA.TryClaimNextQueuedTask(t => t.Id == subA.Id);
        boardA.MarkCompletedManually(subA.Id, null, "ok");

        IReadOnlyList<TaskItem> subsA = boardA.GetTaskDetail(parentA.Id)!.Subtasks;
        TaskParentAuditRound r1A = govA.RecordParentAuditRound(parentA, subsA, Enum_ReviewVerdict.NeedsChanges, "aud-a-1", findings: ["[P1-1] 边界校验缺失"]);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, r1A.Verdict);
        Assert.Equal(1, r1A.BlockingFindingsCount);

        TaskParentAuditRound r2A = govA.RecordParentAuditRound(parentA, subsA, Enum_ReviewVerdict.NeedsChanges, "aud-a-2", findings: ["[P1-2] 增量补丁漏判空"]);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, r2A.Verdict);

        // 第 3 轮（达 MaxParentAuditRounds=3）仅含 [P1] 边界硬化 + [P2-1] -> 自动降级 [Nit] 并放行 Passed
        TaskParentAuditRound r3A = govA.RecordParentAuditRound(
            parentA,
            subsA,
            Enum_ReviewVerdict.NeedsChanges,
            "aud-a-3",
            findings: ["[P1] 极罕见语法长尾边界加固", "[P2-1] 风格微调"]);
        Assert.Equal(3, r3A.RoundNumber);
        Assert.Equal(Enum_ReviewVerdict.Passed, r3A.Verdict);
        Assert.Equal(0, r3A.BlockingFindingsCount);
        Assert.Contains(r3A.Findings, f => f.StartsWith("[Nit][终审降级]", StringComparison.Ordinal));
        Assert.False(string.IsNullOrWhiteSpace(r3A.ReportPath));
        (_, string r3ReportText, _, _, _) = boardA.Storage.ReadTextDocument(parentA.Id, r3A.ReportPath!);
        Assert.Contains("终审上限轮收敛裁决", r3ReportText);
        Assert.Contains("[Nit][终审降级]", r3ReportText);

        // 放行后可直接通过关单审计门禁
        govA.ValidateParentAuditForClosure(boardA.GetTaskDetail(parentA.Id)!.Task, subsA);

        // 物理禁止进入 R4+ 无限循环
        GovernanceGateException capEx = Assert.Throws<GovernanceGateException>(() =>
            govA.RecordParentAuditRound(parentA, subsA, Enum_ReviewVerdict.NeedsChanges, "aud-a-4", findings: ["[P1] 继续挑刺"]));
        Assert.Equal("PARENT_AUDIT_ROUND_CAP_EXCEEDED", capEx.Code);

        // 3) R3 终审上限轮存在未解真 [P0] -> 直接转 Blocked（轮次与父单状态同步转 Blocked）并禁止收尾与 R4
        BoardProjectConfig cfgB = new()
        {
            RepositoryName = "ConvRepoB",
            RepositoryRoot = _tempRoot,
            DataDirectory = Path.Combine(_tempRoot, "conv-b"),
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3
        };
        (TaskBoardService boardB, _, TaskGovernanceService govB, _, _, _) = BuildBoardStack(cfgB);
        TaskItem parentB = boardB.CreateTask(new CreateTaskRequest { Title = "P0升级父单B", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem subB = boardB.CreateTask(new CreateTaskRequest { Title = "子单B", ParentTaskId = parentB.Id, PublishImmediately = true });
        boardB.TryClaimNextQueuedTask(t => t.Id == subB.Id);
        boardB.MarkCompletedManually(subB.Id, null, "ok");

        IReadOnlyList<TaskItem> subsB = boardB.GetTaskDetail(parentB.Id)!.Subtasks;
        govB.RecordParentAuditRound(parentB, subsB, Enum_ReviewVerdict.NeedsChanges, "aud-b-1", findings: ["[P1] 问题1"]);
        govB.RecordParentAuditRound(parentB, subsB, Enum_ReviewVerdict.NeedsChanges, "aud-b-2", findings: ["[P1] 问题2"]);

        TaskParentAuditRound r3B = govB.RecordParentAuditRound(
            boardB.GetTaskDetail(parentB.Id)!.Task,
            subsB,
            Enum_ReviewVerdict.NeedsChanges,
            "aud-b-3",
            findings: ["[P0-1] 并发写入导致数据损坏", "[P2-1] 命名微调"]);
        Assert.Equal(Enum_ReviewVerdict.Blocked, r3B.Verdict);
        Assert.Equal(1, r3B.BlockingFindingsCount);
        Assert.Equal(Enum_TaskStatus.Failed, boardB.GetTaskDetail(parentB.Id)!.Task.Status);

        // 确认升级人工后不会被无关工单完成误唤醒重排（Blocked 用于等待前置，Failed 才用于人工介入暂停）
        TaskItem unrelated = boardB.CreateTask(new CreateTaskRequest { Title = "无关工单", PublishImmediately = true });
        boardB.TryClaimNextQueuedTask(t => t.Id == unrelated.Id);
        boardB.MarkCompletedManually(unrelated.Id, null, "unrelated done");
        Assert.Equal(Enum_TaskStatus.Failed, boardB.GetTaskDetail(parentB.Id)!.Task.Status);

        GovernanceGateException blockedEx = Assert.Throws<GovernanceGateException>(() =>
            govB.ValidateParentAuditForClosure(boardB.GetTaskDetail(parentB.Id)!.Task, subsB));
        Assert.Equal("PARENT_AUDIT_BLOCKED", blockedEx.Code);

        GovernanceGateException r4Ex = Assert.Throws<GovernanceGateException>(() =>
            govB.RecordParentAuditRound(boardB.GetTaskDetail(parentB.Id)!.Task, subsB, Enum_ReviewVerdict.NeedsChanges, "aud-b-4", findings: ["[P0] 仍未解"]));
        Assert.Equal("PARENT_AUDIT_ROUND_CAP_EXCEEDED", r4Ex.Code);

        // 4) R1 直接标 Blocked 时报告不应误称“终审上限轮收敛裁决”；R3 空 findings 但 summary 含 [P0] 应升级而非自动放行
        BoardProjectConfig cfgC = new()
        {
            RepositoryName = "ConvRepoC",
            RepositoryRoot = _tempRoot,
            DataDirectory = Path.Combine(_tempRoot, "conv-c"),
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3
        };
        (TaskBoardService boardC, _, TaskGovernanceService govC, _, _, _) = BuildBoardStack(cfgC);
        TaskItem parentC1 = boardC.CreateTask(new CreateTaskRequest { Title = "R1阻塞父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem subC1 = boardC.CreateTask(new CreateTaskRequest { Title = "子单C1", ParentTaskId = parentC1.Id, PublishImmediately = true });
        boardC.TryClaimNextQueuedTask(t => t.Id == subC1.Id);
        boardC.MarkCompletedManually(subC1.Id, null, "ok");
        TaskParentAuditRound r1Blocked = govC.RecordParentAuditRound(
            boardC.GetTaskDetail(parentC1.Id)!.Task,
            boardC.GetTaskDetail(parentC1.Id)!.Subtasks,
            Enum_ReviewVerdict.Blocked,
            "aud-c1-1",
            summary: "发现致命安全问题");
        Assert.Equal(Enum_TaskStatus.Failed, boardC.GetTaskDetail(parentC1.Id)!.Task.Status);
        (_, string r1BlockedReport, _, _, _) = boardC.Storage.ReadTextDocument(parentC1.Id, r1Blocked.ReportPath!);
        Assert.DoesNotContain("终审上限轮收敛裁决", r1BlockedReport);
        Assert.DoesNotContain("已达审计上限", r1Blocked.Summary ?? string.Empty);

        TaskItem parentC2 = boardC.CreateTask(new CreateTaskRequest { Title = "R3摘要P0父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem subC2 = boardC.CreateTask(new CreateTaskRequest { Title = "子单C2", ParentTaskId = parentC2.Id, PublishImmediately = true });
        boardC.TryClaimNextQueuedTask(t => t.Id == subC2.Id);
        boardC.MarkCompletedManually(subC2.Id, null, "ok");
        IReadOnlyList<TaskItem> subsC2 = boardC.GetTaskDetail(parentC2.Id)!.Subtasks;
        govC.RecordParentAuditRound(parentC2, subsC2, Enum_ReviewVerdict.NeedsChanges, "aud-c2-1", findings: ["[P1] 问题1"]);
        govC.RecordParentAuditRound(parentC2, subsC2, Enum_ReviewVerdict.NeedsChanges, "aud-c2-2", findings: ["[P1] 问题2"]);
        TaskParentAuditRound r3SummaryP0 = govC.RecordParentAuditRound(
            boardC.GetTaskDetail(parentC2.Id)!.Task,
            subsC2,
            Enum_ReviewVerdict.NeedsChanges,
            "aud-c2-3",
            summary: "[P0] 空 findings 但摘要含严重数据损坏");
        Assert.Equal(Enum_ReviewVerdict.Blocked, r3SummaryP0.Verdict);
        Assert.Equal(Enum_TaskStatus.Failed, boardC.GetTaskDetail(parentC2.Id)!.Task.Status);
    }

    // 行为: AgentBoard/托管父单独立审计服务在Git与Directory双模式下完成R1->NeedsChanges->R2增量复审->Passed闭环，拦截只读篡改、消除非Git的git diff硬编码并严守28KB Schema预算
    [Fact]
    public async Task ManagedParentIndependentAudit_GitAndDirectoryR1ToR2Loop_TamperGuard_NonGitNoGitDiff_And28KbBudget()
    {
        // A. 校验 McpToolCatalog 包含 run_parent_audit 且总 Schema 体积仍 <= 28KB
        IReadOnlyList<object> defs = McpToolCatalog.BuildToolDefinitions();
        string catalogJson = JsonSerializer.Serialize(defs);
        Assert.Contains("run_parent_audit", catalogJson);
        int totalSchemaBytes = 0;
        using (JsonDocument catalogDoc = JsonDocument.Parse(catalogJson))
        {
            foreach (JsonElement tool in catalogDoc.RootElement.EnumerateArray())
            {
                if (tool.TryGetProperty("inputSchema", out JsonElement schema))
                {
                    totalSchemaBytes += Encoding.UTF8.GetByteCount(schema.GetRawText());
                }
            }
        }
        Assert.True(totalSchemaBytes <= McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES,
            $"MCP schema 总体积 {totalSchemaBytes} bytes 超过 {McpToolCatalog.MAX_TOTAL_TOOLS_SCHEMA_BYTES} bytes 预算防线");

        // B. Directory (非 Git) 模式：R1 -> NeedsChanges -> 修改文件 -> R2 增量复审 -> Passed + 非 Git 无 git diff 泄露
        string dirRepo = Path.Combine(_tempRoot, "managed-dir-repo");
        Directory.CreateDirectory(Path.Combine(dirRepo, "Src"));
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "Src", "Alpha.cs"), "public class Alpha { public int V => 1; }\n");
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "Src", "Beta.cs"), "public class Beta { public int W => 1; }\n");

        BoardProjectConfig dirCfg = new()
        {
            RepositoryId = "repo-managed-dir",
            RepositoryName = "ManagedDirRepo",
            RepositoryRoot = dirRepo,
            DataDirectory = Path.Combine(_tempRoot, "managed-dir-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "managed-dir-wt"),
            VcsKind = Enum_VcsKind.Directory,
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                AdapterName = "fake-audit",
                Model = "flash",
                TimeoutSeconds = 10,
                PollIntervalMs = 20
            }
        };

        (TaskBoardService dirBoard, TaskMessageService dirMsg, TaskGovernanceService dirGov, TaskStorageService dirStorage, _, SessionWakeHub dirWake) =
            BuildBoardStack(dirCfg);
        DirectorySnapshotWorkspaceProvider dirVcs = new(dirCfg);

        int dirRoundIdx = 0;
        List<AdapterLaunchRequest> dirAuditLaunches = [];
        ScriptedHarnessAdapter dirAuditAdapter = new("fake-audit", sendPromptResult: true, onLaunch: req =>
        {
            dirAuditLaunches.Add(req);
            dirRoundIdx++;
            string verdictPath = ExtractVerdictPathFromPrompt(req.Prompt);
            if (dirRoundIdx == 1)
            {
                File.WriteAllText(verdictPath, """{"verdict":"NeedsChanges","summary":"R1发现边界缺陷","findings":["[P1] Src/Alpha.cs 缺少边界处理","[P2-1] 可简化表达式"]}""", Encoding.UTF8);
            }
            else
            {
                File.WriteAllText(verdictPath, """{"verdict":"Passed","summary":"R2增量复审通过","findings":[]}""", Encoding.UTF8);
            }
        });

        HarnessAdapterRegistry dirRegistry = new([dirAuditAdapter]);
        ParentIndependentAuditService dirAuditSvc = new(dirBoard, dirRegistry, dirVcs, _runner, dirGov, NullLogger<ParentIndependentAuditService>.Instance);
        TaskExecutionCoordinator dirCoord = new(dirBoard, null, dirRegistry, dirWake, NullLogger<TaskExecutionCoordinator>.Instance, messageService: dirMsg, vcsProvider: dirVcs, governanceService: dirGov);
        BoardMcpToolDispatcher dirMcp = new(dirBoard, dirCoord, dirRegistry, dirWake, messageService: dirMsg, vcsProvider: dirVcs, governanceService: dirGov, parentAuditService: dirAuditSvc);

        TaskItem dirParent = dirBoard.CreateTask(new CreateTaskRequest { Title = "非Git父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, AdapterName = "fake-audit", PublishImmediately = false });
        TaskItem dirSub = dirBoard.CreateTask(new CreateTaskRequest { Title = "非Git子单", ParentTaskId = dirParent.Id, AdapterName = "fake-audit", PublishImmediately = true });
        dirBoard.TryClaimNextQueuedTask(t => t.Id == dirSub.Id);
        VcsWorkspaceLease dirSubLease = await dirVcs.IsolateAsync(dirBoard.GetTaskDetail(dirSub.Id)!.Task, CancellationToken.None);
        dirBoard.BindExecutionContext(dirSub.Id, "s-dir-sub", dirSub.Title, null, dirSubLease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(dirSubLease.WorkspacePath, "Src", "Alpha.cs"), "public class Alpha { public int V => 2; }\n");
        await File.WriteAllTextAsync(Path.Combine(dirSubLease.WorkspacePath, "Src", "Beta.cs"), "public class Beta { public int W => 2; }\n");
        VcsApplyResult dirSubApplied = await dirVcs.ApplyToBaselineAsync(dirBoard.GetTaskDetail(dirSub.Id)!.Task, null, null, CancellationToken.None);
        Assert.True(dirSubApplied.Succeeded);
        dirBoard.MarkSubmittedForMerge(dirSub.Id, "sub done");
        dirBoard.MarkMergeSucceeded(dirSub.Id, dirSubApplied.DeliveredRef!, changedFiles: dirSubApplied.DeliveredFiles.Keys.ToList());

        // R1 via MCP action="run_parent_audit"
        using JsonDocument r1Doc = await CallMcpAsync(dirMcp, "board_manage_governance", new { taskId = dirParent.Id, action = "run_parent_audit" });
        JsonElement r1 = r1Doc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.True(r1.GetProperty("succeeded").GetBoolean());
        Assert.Equal(1, r1.GetProperty("roundNumber").GetInt32());
        Assert.Equal("NeedsChanges", r1.GetProperty("verdict").GetString());
        Assert.Equal(1, r1.GetProperty("blockingFindingsCount").GetInt32());
        Assert.Equal("audits/round-1.md", r1.GetProperty("reportPath").GetString());
        Assert.DoesNotContain("git diff", r1.GetProperty("nextStepHint").GetString()!);
        Assert.Contains("agentboard test run", r1.GetProperty("nextStepHint").GetString()!);

        Assert.Single(dirAuditLaunches);
        Assert.True(dirAuditLaunches[0].ReadOnlyMode);
        Assert.Equal(Enum_ReadOnlyModeKind.StrictNoNetwork, dirAuditLaunches[0].ReadOnlyModeKind);
        Assert.Contains("Round 1 / 3", dirAuditLaunches[0].Prompt);
        Assert.Contains("严禁将“纯测试增强 / 极罕见语言语法长尾 / 代码风格洁癖”标为 `[P1]` 阻塞项", dirAuditLaunches[0].Prompt);
        Assert.Contains("Src/Alpha.cs", dirAuditLaunches[0].Prompt);
        Assert.Contains("Src/Beta.cs", dirAuditLaunches[0].Prompt);

        // 检查非 Git R2+ record_parent_audit 与 prompt 均不泄露 git diff
        string nonGitR2Prompt = TaskPromptBuilder.BuildInitialPrompt(dirBoard.GetTaskDetail(dirParent.Id)!, dirCfg, null, null);
        Assert.DoesNotContain("git diff", nonGitR2Prompt);

        TaskItem dirManualParent = dirBoard.CreateTask(new CreateTaskRequest { Title = "非Git手工审计父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = false });
        TaskItem dirManualSub = dirBoard.CreateTask(new CreateTaskRequest { Title = "非Git手工子单", ParentTaskId = dirManualParent.Id, PublishImmediately = true });
        dirBoard.TryClaimNextQueuedTask(t => t.Id == dirManualSub.Id);
        dirBoard.MarkCompletedManually(dirManualSub.Id, null, "done");
        using JsonDocument manualDirR1Doc = await CallMcpAsync(dirMcp, "board_manage_governance", new
        {
            taskId = dirManualParent.Id,
            action = "record_parent_audit",
            verdict = "NeedsChanges",
            auditorId = "manual-dir-r1",
            auditedCommitHash = "dir-snap-1234567890",
            findings = new[] { "[P1] 非Git待修项" }
        });
        string manualDirHint = manualDirR1Doc.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("nextStepHint").GetString()!;
        Assert.DoesNotContain("git diff", manualDirHint);
        Assert.Contains("非 Git 模式", manualDirHint);

        // 仅修改 Src/Alpha.cs 模拟 R1 整改，Src/Beta.cs 保持不变 -> R2 增量 Diff 仅应包含 Alpha.cs 变更
        await File.WriteAllTextAsync(Path.Combine(dirRepo, "Src", "Alpha.cs"), "public class Alpha { public int V => 3; }\n");

        using JsonDocument r2Doc = await CallMcpAsync(dirMcp, "board_manage_governance", new { taskId = dirParent.Id, action = "run_parent_audit" });
        JsonElement r2 = r2Doc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.True(r2.GetProperty("succeeded").GetBoolean());
        Assert.Equal(2, r2.GetProperty("roundNumber").GetInt32());
        Assert.Equal("Passed", r2.GetProperty("verdict").GetString());
        Assert.True(r2.GetProperty("consensusReached").GetBoolean());
        Assert.NotEqual(r1.GetProperty("auditorId").GetString(), r2.GetProperty("auditorId").GetString());
        Assert.Contains("Round 2 / 3", dirAuditLaunches[1].Prompt);
        Assert.Contains("R1发现边界缺陷", dirAuditLaunches[1].Prompt);
        Assert.Contains("+public class Alpha { public int V => 3; }", dirAuditLaunches[1].Prompt);
        Assert.DoesNotContain("+++ b/Src/Beta.cs", dirAuditLaunches[1].Prompt);

        dirGov.ValidateParentAuditForClosure(dirBoard.GetTaskDetail(dirParent.Id)!.Task, dirBoard.GetTaskDetail(dirParent.Id)!.Subtasks);

        // C. Git 模式：R1 -> NeedsChanges -> 子单修复提交 -> R2 增量 Diff -> Passed + 只读篡改拦截 + 适配器不可用降级
        string gitRepo = await InitGitRepoAsync("managed-git-repo");
        await WriteAndCommitAsync(gitRepo, "src/core.cs", "class Core { int X = 0; }\n", "base core");

        BoardProjectConfig gitCfg = new()
        {
            RepositoryId = "repo-managed-git",
            RepositoryName = "ManagedGitRepo",
            RepositoryRoot = gitRepo,
            DataDirectory = Path.Combine(_tempRoot, "managed-git-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "managed-git-wt"),
            VcsKind = Enum_VcsKind.Git,
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3,
            AutoPush = false,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                AdapterName = "fake-git-audit",
                Model = "flash",
                TimeoutSeconds = 10,
                PollIntervalMs = 20
            }
        };
        (TaskBoardService gitBoard, _, TaskGovernanceService gitGov, _, _, _) = BuildBoardStack(gitCfg);
        GitWorkspaceManager gitMgr = new(gitCfg, _runner);
        GitVcsWorkspaceProvider gitVcs = new(gitMgr, gitCfg, _runner);

        TaskItem gParent = gitBoard.CreateTask(new CreateTaskRequest { Title = "Git托管审计父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, AdapterName = "fake-git-audit", PublishImmediately = false });
        TaskItem gSub = gitBoard.CreateTask(new CreateTaskRequest { Title = "Git子单", ParentTaskId = gParent.Id, AdapterName = "fake-git-audit", PublishImmediately = true });
        gitBoard.TryClaimNextQueuedTask(t => t.Id == gSub.Id);
        WorktreeLease gSubLease = await gitMgr.CreateTaskWorktreeAsync(gSub.Id, CancellationToken.None);
        gitBoard.BindExecutionContext(gSub.Id, "g-sub", gSub.Title, gSubLease.BranchName, gSubLease.WorktreePath);
        gitBoard.BindWorktreeLocation(gSub.Id, gSubLease.BranchName, gSubLease.WorktreePath, gSubLease.BaseCommitHash);
        await WriteAndCommitAsync(gSubLease.WorktreePath, "src/core.cs", "class Core { int X = 1; }\n", "sub change");
        MergeExecutionResult gSubMerge = await gitMgr.RebaseVerifyAndMergeAsync(gitBoard.GetTaskDetail(gSub.Id)!.Task, CancellationToken.None);
        Assert.True(gSubMerge.Succeeded);
        gitBoard.MarkSubmittedForMerge(gSub.Id, "sub merged");
        gitBoard.MarkMergeSucceeded(gSub.Id, gSubMerge.MergedCommitHash!, changedFiles: ["src/core.cs"]);

        // C.1 适配器不可用时返回结构化降级提示
        ScriptedHarnessAdapter unavailableAdapter = new("fake-git-audit", sendPromptResult: false, isAvailable: false);
        ParentIndependentAuditService unavailSvc = new(gitBoard, new HarnessAdapterRegistry([unavailableAdapter]), gitVcs, _runner, gitGov);
        ParentIndependentAuditResult unavailRes = await unavailSvc.RunAuditRoundAsync(gParent.Id, CancellationToken.None);
        Assert.False(unavailRes.Succeeded);
        Assert.Equal("PARENT_AUDIT_ADAPTER_UNAVAILABLE", unavailRes.FailureCode);
        Assert.Contains("agentboard audit record", unavailRes.NextStepHint);

        // C.2 只读审计期间篡改工作区文件 -> 必须拦截 READ_ONLY_AUDIT_MUTATED_WORKSPACE 且不入账
        ScriptedHarnessAdapter tamperAdapter = new("fake-git-audit", sendPromptResult: true, onLaunch: req =>
        {
            File.WriteAllText(Path.Combine(gitRepo, "src", "core.cs"), "class Core { int X = 999; }\n", Encoding.UTF8);
            string vp = ExtractVerdictPathFromPrompt(req.Prompt);
            File.WriteAllText(vp, """{"verdict":"Passed","summary":"tampered","findings":[]}""", Encoding.UTF8);
        });
        ParentIndependentAuditService tamperSvc = new(gitBoard, new HarnessAdapterRegistry([tamperAdapter]), gitVcs, _runner, gitGov);
        ParentIndependentAuditResult tamperRes = await tamperSvc.RunAuditRoundAsync(gParent.Id, CancellationToken.None);
        Assert.False(tamperRes.Succeeded);
        Assert.Equal("READ_ONLY_AUDIT_MUTATED_WORKSPACE", tamperRes.FailureCode);
        Assert.Empty(gitGov.GetGovernanceDetail(gParent.Id).ParentAuditRounds);
        await RunGitOrThrowAsync(["checkout", "--", "src/core.cs"], gitRepo);

        // C.3 正常 Git R1(NeedsChanges) -> 修复提交 -> R2(增量Diff + Passed)
        int gitRoundIdx = 0;
        List<AdapterLaunchRequest> gitLaunches = [];
        ScriptedHarnessAdapter gitAuditAdapter = new("fake-git-audit", sendPromptResult: true, onLaunch: req =>
        {
            gitLaunches.Add(req);
            gitRoundIdx++;
            string vp = ExtractVerdictPathFromPrompt(req.Prompt);
            if (gitRoundIdx == 1)
            {
                File.WriteAllText(vp, """{"verdict":"NeedsChanges","summary":"R1发现问题","findings":["[P1] Core.X 应为 2"]}""", Encoding.UTF8);
            }
            else
            {
                File.WriteAllText(vp, """{"verdict":"Passed","summary":"R2复审通过","findings":[]}""", Encoding.UTF8);
            }
        });
        ParentIndependentAuditService gitAuditSvc = new(gitBoard, new HarnessAdapterRegistry([gitAuditAdapter]), gitVcs, _runner, gitGov);

        ParentIndependentAuditResult gR1 = await gitAuditSvc.RunAuditRoundAsync(gParent.Id, CancellationToken.None);
        Assert.True(gR1.Succeeded);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, gR1.Verdict);
        Assert.Contains("+class Core { int X = 1; }", gitLaunches[0].Prompt);

        // 主干追加修复提交，再跑 R2 增量审计
        await WriteAndCommitAsync(gitRepo, "src/core.cs", "class Core { int X = 2; }\n", "fix Core.X to 2");

        ParentIndependentAuditResult gR2 = await gitAuditSvc.RunAuditRoundAsync(gParent.Id, CancellationToken.None);
        Assert.True(gR2.Succeeded);
        Assert.Equal(2, gR2.RoundNumber);
        Assert.Equal(Enum_ReviewVerdict.Passed, gR2.Verdict);
        Assert.Contains("+class Core { int X = 2; }", gitLaunches[1].Prompt);
        Assert.Contains("Core.X 应为 2", gitLaunches[1].Prompt);

        gitGov.ValidateParentAuditForClosure(gitBoard.GetTaskDetail(gParent.Id)!.Task, gitBoard.GetTaskDetail(gParent.Id)!.Subtasks);
    }

    private static (
        TaskBoardService Board,
        TaskMessageService Message,
        TaskGovernanceService Governance,
        TaskStorageService Storage,
        CollaborationWaitHub Collab,
        SessionWakeHub Wake)
        BuildBoardStack(BoardProjectConfig config)
    {
        Directory.CreateDirectory(config.ResolveDataDirectoryPath());
        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier, msg);
        TaskBoardService board = new(taskRepo, config, notifier, messageService: msg, attachmentService: att, storageService: storage, governanceService: gov);
        CollaborationWaitHub collab = new(board, msg, notifier);
        SessionWakeHub wake = new(notifier);
        return (board, msg, gov, storage, collab, wake);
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
        string? respJson = await mcp.HandleJsonRpcAsync(requestJson, CancellationToken.None);
        return JsonDocument.Parse(respJson!);
    }

    private static string ExtractVerdictPathFromPrompt(string prompt)
    {
        const string marker = "直接写入工单存储路径 `";
        int start = prompt.IndexOf(marker, StringComparison.Ordinal);
        if (start < 0)
        {
            const string legacyMarker = "请将严格 JSON 结论写入 `";
            start = prompt.IndexOf(legacyMarker, StringComparison.Ordinal);
            Assert.True(start >= 0, "审计 Prompt 未包含 verdict 文件路径指引");
            int legacyStart = start + legacyMarker.Length;
            int legacyEnd = prompt.IndexOf('`', legacyStart);
            Assert.True(legacyEnd > legacyStart, "审计 Prompt 未闭合 verdict 文件路径反引号");
            return prompt[legacyStart..legacyEnd];
        }
        int pathStart = start + marker.Length;
        int pathEnd = prompt.IndexOf('`', pathStart);
        Assert.True(pathEnd > pathStart);
        return prompt[pathStart..pathEnd];
    }

    private async Task<string> InitGitRepoAsync(string folderName)
    {
        string dir = Path.Combine(_tempRoot, folderName);
        Directory.CreateDirectory(dir);
        await RunGitOrThrowAsync(["init", "-b", "main"], dir);
        await RunGitOrThrowAsync(["config", "user.name", "Test"], dir);
        await RunGitOrThrowAsync(["config", "user.email", "test@example.com"], dir);
        await WriteAndCommitAsync(dir, "README.md", "# Init\n", "init");
        return dir;
    }

    private async Task WriteAndCommitAsync(string repoDir, string relPath, string content, string message)
    {
        string fullPath = Path.Combine(repoDir, relPath.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(fullPath)!);
        await File.WriteAllTextAsync(fullPath, content, Encoding.UTF8);
        await RunGitOrThrowAsync(["add", "--", relPath], repoDir);
        await RunGitOrThrowAsync(["commit", "-m", message], repoDir);
    }

    private async Task RunGitOrThrowAsync(IReadOnlyList<string> args, string workingDir)
    {
        CommandExecutionResult res = await _runner.RunAsync("git", args, workingDir, TimeSpan.FromSeconds(30), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
    }

    private sealed class InterceptingProcessRunner(
        IProcessRunner inner,
        Func<string, IReadOnlyList<string>, string, Task> beforeRun) : IProcessRunner
    {
        public async Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken)
        {
            await beforeRun(fileName, arguments, workingDirectory);
            return await inner.RunAsync(fileName, arguments, workingDirectory, timeout, cancellationToken);
        }

        public async Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            ProcessExecutionOptions? options,
            CancellationToken cancellationToken)
        {
            await beforeRun(fileName, arguments, workingDirectory);
            return await inner.RunAsync(fileName, arguments, workingDirectory, timeout, options, cancellationToken);
        }

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string command,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            inner.RunShellCommandAsync(command, workingDirectory, timeout, cancellationToken);
    }

    private sealed class ScriptedHarnessAdapter(
        string name,
        bool sendPromptResult,
        bool isAvailable = true,
        Action<AdapterLaunchRequest>? onLaunch = null,
        string? summaryText = null) : IHarnessAdapter
    {
        private int _seq;
        public string Name => name;
        public bool IsAvailable => isAvailable;
        public string StatusSummary => isAvailable ? "available" : "unavailable";
        public string BuildSessionOpenHint(string sessionId) => sessionId;
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = name,
            SupportsSessionResume = true,
            PromptProfile = HarnessPromptProfile.Generic
        };

        public List<(string SessionId, string Prompt)> SentPrompts { get; } = [];
        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LaunchedRequests.Add(request);
            onLaunch?.Invoke(request);
            string sid = $"{name}-sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sid,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentPrompts.Add((sessionId, prompt));
            return Task.FromResult(sendPromptResult);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle, Summary = summaryText });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? originalTitle, string mergedCommitHash, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    // 行为: AgentBoard/回归覆盖超20冲突文件防崩、删除文件非Git冲突Diff、R1 Flash档位解析、Git父单未提交改动自动暂存/脏拦与CLI只读stdout裁决提取
    [Fact]
    public async Task Round1AuditFixes_ConflictOverflow_FlashTier_DirtyParentWorktree_AndCliSummaryVerdict()
    {
        // 1) >20 冲突文件 + 删除文件非 Git unified diff 不抛 KeyNotFoundException
        StringBuilder overflowLog = new();
        for (int i = 1; i <= 25; i++)
        {
            overflowLog.AppendLine($"CONFLICT (content): Merge conflict in Src/File{i:D2}.cs");
        }
        overflowLog.AppendLine("--- a/Src/File22.cs");
        overflowLog.AppendLine("+++ b/Src/File22.cs");
        overflowLog.AppendLine("@@ -1,1 +1,1 @@");
        overflowLog.AppendLine("-old");
        overflowLog.AppendLine("+new");
        overflowLog.AppendLine("<<<<<<< HEAD");
        overflowLog.AppendLine("mine");
        overflowLog.AppendLine("=======");
        overflowLog.AppendLine("theirs");
        overflowLog.AppendLine(">>>>>>> main");

        MergeFailureDiagnostics overflowDiag = MergeFailureDiagnosticsExtractor.Extract(
            Enum_MergeFailureKind.RebaseConflict,
            "rebase conflict",
            overflowLog.ToString(),
            explicitConflicts: null);
        Assert.Equal(20, overflowDiag.Conflicts.Count);

        string deletedDiffLog = string.Join("\n",
        [
            "非 Git 漂移冲突：Src/Removed.cs",
            "--- a/Src/Removed.cs",
            "+++ /dev/null",
            "@@ -1,1 +0,0 @@",
            "-deleted line"
        ]);
        MergeFailureDiagnostics delDiag = MergeFailureDiagnosticsExtractor.Extract(
            Enum_MergeFailureKind.DeliveryVerificationFailed,
            "漂移冲突",
            deletedDiffLog,
            explicitConflicts: ["Src/Removed.cs (目标目录已修改)"]);
        Assert.Contains(delDiag.Conflicts, c => c.FilePath == "Src/Removed.cs" && !string.IsNullOrWhiteSpace(c.ConflictBlock) && c.ConflictBlock.Contains("+++ /dev/null"));

        // 2) ParentIndependentAuditService R1 Tier 解析：Codex 未配置 Flash 绝不透传字面 "flash"；已配置 Flash 时命中配置模型
        string tierRepo = Path.Combine(_tempRoot, "audit-tier-repo");
        Directory.CreateDirectory(Path.Combine(tierRepo, "Src"));
        await File.WriteAllTextAsync(Path.Combine(tierRepo, "Src", "A.cs"), "class A {}\n");

        BoardProjectConfig tierCfg = new()
        {
            RepositoryId = "repo-tier-audit",
            RepositoryName = "TierAuditRepo",
            RepositoryRoot = tierRepo,
            DataDirectory = Path.Combine(_tempRoot, "audit-tier-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "audit-tier-wt"),
            VcsKind = Enum_VcsKind.Directory,
            DefaultAdapter = AdapterConsts.ADAPTER_CODEX,
            DefaultModel = "flash",
            RequireParentAuditRound = true,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                AdapterName = AdapterConsts.ADAPTER_CODEX,
                Model = "flash",
                TimeoutSeconds = 10,
                PollIntervalMs = 20
            }
        };
        (TaskBoardService tierBoard, _, TaskGovernanceService tierGov, _, _, _) = BuildBoardStack(tierCfg);
        DirectorySnapshotWorkspaceProvider tierVcs = new(tierCfg);
        TaskItem pTier = tierBoard.CreateTask(new CreateTaskRequest { Title = "Tier父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem sTier = tierBoard.CreateTask(new CreateTaskRequest { Title = "Tier子单", ParentTaskId = pTier.Id, PublishImmediately = true });
        tierBoard.TryClaimNextQueuedTask(t => t.Id == sTier.Id);
        tierBoard.MarkCompletedManually(sTier.Id, null, "done");

        List<AdapterLaunchRequest> codexLaunches = [];
        ScriptedHarnessAdapter codexFake = new(AdapterConsts.ADAPTER_CODEX, sendPromptResult: true, onLaunch: req =>
        {
            codexLaunches.Add(req);
            string verdictPath = ExtractVerdictPathFromPrompt(req.Prompt);
            File.WriteAllText(verdictPath, """{"verdict":"Passed","summary":"ok","findings":[]}""", Encoding.UTF8);
        });
        ParentIndependentAuditService codexAuditSvc = new(tierBoard, new HarnessAdapterRegistry([codexFake]), tierVcs, _runner, tierGov, NullLogger<ParentIndependentAuditService>.Instance);
        ParentIndependentAuditResult codexRes = await codexAuditSvc.RunAuditRoundAsync(pTier.Id, CancellationToken.None);
        Assert.True(codexRes.Succeeded, codexRes.Summary);
        Assert.Single(codexLaunches);
        Assert.NotEqual("flash", codexLaunches[0].ModelOverride, StringComparer.OrdinalIgnoreCase);
        Assert.True(
            string.IsNullOrWhiteSpace(codexLaunches[0].ModelOverride) ||
            string.Equals(codexLaunches[0].ModelOverride, "auto", StringComparison.OrdinalIgnoreCase),
            $"未配置 Flash 时 Codex 不应收到字面 flash，实际为：{codexLaunches[0].ModelOverride}");
        Assert.Contains("agentboard file write", codexLaunches[0].Prompt);
        Assert.DoesNotContain("board_", codexLaunches[0].Prompt);

        // 配置 UserModelTiers.Flash 后 R1 使用配置的 Flash 模型
        tierCfg.UserModelTiers.Flash = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_CODEX, Model = "gpt-5-codex-mini" };
        TaskItem pTier2 = tierBoard.CreateTask(new CreateTaskRequest { Title = "Tier父单2", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem sTier2 = tierBoard.CreateTask(new CreateTaskRequest { Title = "Tier子单2", ParentTaskId = pTier2.Id, PublishImmediately = true });
        tierBoard.TryClaimNextQueuedTask(t => t.Id == sTier2.Id);
        tierBoard.MarkCompletedManually(sTier2.Id, null, "done");
        ParentIndependentAuditResult codexRes2 = await codexAuditSvc.RunAuditRoundAsync(pTier2.Id, CancellationToken.None);
        Assert.True(codexRes2.Succeeded, codexRes2.Summary);
        Assert.Equal("gpt-5-codex-mini", codexLaunches[1].ModelOverride);

        // 3) Git 父单 worktree 未提交改动：AutoStage=true 自动提交并让审计 Diff 可见；AutoStage=false 明确报 PARENT_AUDIT_DIRTY_WORKTREE
        string gitRepo = Path.Combine(_tempRoot, "audit-dirty-git-repo");
        Directory.CreateDirectory(gitRepo);
        await RunGitOrThrowAsync(["init", "-b", "main"], gitRepo);
        await RunGitOrThrowAsync(["config", "user.name", "Tester"], gitRepo);
        await RunGitOrThrowAsync(["config", "user.email", "tester@example.com"], gitRepo);
        await File.WriteAllTextAsync(Path.Combine(gitRepo, "app.txt"), "v0\n");
        await RunGitOrThrowAsync(["add", "."], gitRepo);
        await RunGitOrThrowAsync(["commit", "-m", "init"], gitRepo);

        BoardProjectConfig gitCfg = new()
        {
            RepositoryId = "repo-dirty-git",
            RepositoryName = "DirtyGitRepo",
            RepositoryRoot = gitRepo,
            BaseBranch = "main",
            DataDirectory = Path.Combine(_tempRoot, "audit-dirty-git-data"),
            WorktreeRoot = Path.Combine(_tempRoot, "audit-dirty-git-wt"),
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            AutoStageInScopeChangesOnVerifyOrSubmit = false,
            RequireParentAuditRound = true,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                AdapterName = "fake-git-audit",
                Model = "concrete-model",
                TimeoutSeconds = 10,
                PollIntervalMs = 20
            }
        };
        (TaskBoardService gitBoard, _, TaskGovernanceService gitGov, _, _, _) = BuildBoardStack(gitCfg);
        GitWorkspaceManager gitMgr = new(gitCfg, _runner, runtimeController: new BoardRuntimeController(gitCfg, new BoardChangeNotifier()), boardService: gitBoard);
        GitVcsWorkspaceProvider gitVcs = new(gitMgr, gitCfg, _runner);

        TaskItem gitParent = gitBoard.CreateTask(new CreateTaskRequest { Title = "Git父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem gitSub = gitBoard.CreateTask(new CreateTaskRequest { Title = "Git子单", ParentTaskId = gitParent.Id, PublishImmediately = true });
        gitBoard.TryClaimNextQueuedTask(t => t.Id == gitSub.Id);
        gitBoard.MarkCompletedManually(gitSub.Id, null, "sub done");
        gitBoard.TryClaimNextQueuedTask(t => t.Id == gitParent.Id);
        VcsWorkspaceLease parentLease = await gitVcs.IsolateAsync(gitParent, CancellationToken.None);
        gitBoard.BindWorktreeLocation(gitParent.Id, parentLease.BranchName, parentLease.WorkspacePath, parentLease.BaselineId);
        await File.WriteAllTextAsync(Path.Combine(parentLease.WorkspacePath, "app.txt"), "v1-uncommitted-fix\n");

        List<string> gitAuditPrompts = [];
        ScriptedHarnessAdapter gitAuditFake = new("fake-git-audit", sendPromptResult: true, onLaunch: req =>
        {
            gitAuditPrompts.Add(req.Prompt);
            string verdictPath = ExtractVerdictPathFromPrompt(req.Prompt);
            File.WriteAllText(verdictPath, """{"verdict":"Passed","summary":"saw fix","findings":[]}""", Encoding.UTF8);
        });
        ParentIndependentAuditService gitAuditSvc = new(gitBoard, new HarnessAdapterRegistry([gitAuditFake]), gitVcs, _runner, gitGov, NullLogger<ParentIndependentAuditService>.Instance);

        // AutoStage=false -> 明确拒绝未提交脏工作区
        ParentIndependentAuditResult dirtyRes = await gitAuditSvc.RunAuditRoundAsync(gitParent.Id, CancellationToken.None);
        Assert.False(dirtyRes.Succeeded);
        Assert.Equal("PARENT_AUDIT_DIRTY_WORKTREE", dirtyRes.FailureCode);

        // AutoStage=true -> 自动提交，R1 Diff 包含 v1-uncommitted-fix，且工作区变干净
        gitCfg.AutoStageInScopeChangesOnVerifyOrSubmit = true;
        ParentIndependentAuditResult autoRes = await gitAuditSvc.RunAuditRoundAsync(gitParent.Id, CancellationToken.None);
        Assert.True(autoRes.Succeeded, autoRes.Summary);
        Assert.Single(gitAuditPrompts);
        Assert.Contains("v1-uncommitted-fix", gitAuditPrompts[0]);

        // 4) CliHarnessAdapter 退出后通过 Summary 暴露 stdout JSON 裁决（轻量 .cmd / sh 脚本，严禁 powershell.exe）
        string scriptPath;
        if (OperatingSystem.IsWindows())
        {
            scriptPath = Path.Combine(_tempRoot, "fake-cli-verdict.cmd");
            await File.WriteAllTextAsync(scriptPath, "@echo off\r\necho {\"verdict\":\"Passed\",\"summary\":\"cli stdout ok\",\"findings\":[]}\r\n");
        }
        else
        {
            scriptPath = Path.Combine(_tempRoot, "fake-cli-verdict.sh");
            await File.WriteAllTextAsync(scriptPath, "#!/bin/sh\necho '{\"verdict\":\"Passed\",\"summary\":\"cli stdout ok\",\"findings\":[]}'\n");
            File.SetUnixFileMode(scriptPath, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
        }

        CliHarnessAdapter cliAdapter = new(new CliHarnessProfile
        {
            Name = "fake-cli-ro",
            Executable = scriptPath,
            ArgumentTemplates = []
        }, _tempRoot);
        AdapterLaunchResult cliLaunch = await cliAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = pTier,
            SessionTitle = "cli-ro-test",
            Prompt = "audit",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _tempRoot,
            WorktreePath = _tempRoot,
            ReadOnlyMode = true
        }, CancellationToken.None);

        AdapterSessionStatus? cliStatus = null;
        DateTimeOffset cliDeadline = DateTimeOffset.UtcNow.AddSeconds(20);
        while (DateTimeOffset.UtcNow < cliDeadline)
        {
            cliStatus = await cliAdapter.GetSessionStatusAsync(cliLaunch.SessionId, CancellationToken.None);
            if (cliStatus.RunState == Enum_SessionRunState.Exited)
            {
                break;
            }
            await Task.Delay(50);
        }

        Assert.NotNull(cliStatus);
        Assert.Equal(Enum_SessionRunState.Exited, cliStatus!.RunState);
        Assert.Contains("\"verdict\":\"Passed\"", cliStatus.Summary ?? string.Empty);

        // 5) 验证 Codex `exec --json` 多行 JSONL 事件流与含花括号正文中的 fenced ```json 块均可被托管审计服务正确解析
        string codexJsonlStdout = string.Join("\n",
        [
            """{"type":"thread.started","thread_id":"thr_ro_001"}""",
            """{"type":"turn.started"}""",
            """{"type":"item.completed","item":{"id":"item_1","type":"agent_message","text":"检查了 {foo} 与 {bar}，最终结论：\n```json\n{\"verdict\":\"NeedsChanges\",\"summary\":\"Codex JSONL verdict\",\"findings\":[\"[P1] Src/A.cs:10 边界遗漏\"]}\n```"}}""",
            """{"type":"turn.completed","usage":{"input_tokens":120,"output_tokens":45}}"""
        ]);
        TaskItem pJsonl = tierBoard.CreateTask(new CreateTaskRequest { Title = "JSONL父单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem sJsonl = tierBoard.CreateTask(new CreateTaskRequest { Title = "JSONL子单", ParentTaskId = pJsonl.Id, PublishImmediately = true });
        tierBoard.TryClaimNextQueuedTask(t => t.Id == sJsonl.Id);
        tierBoard.MarkCompletedManually(sJsonl.Id, null, "done");

        ScriptedHarnessAdapter jsonlAdapter = new("fake-codex-jsonl", sendPromptResult: true, summaryText: codexJsonlStdout);
        tierCfg.IndependentDiffReview.AdapterName = "fake-codex-jsonl";
        ParentIndependentAuditService jsonlAuditSvc = new(tierBoard, new HarnessAdapterRegistry([jsonlAdapter]), tierVcs, _runner, tierGov, NullLogger<ParentIndependentAuditService>.Instance);
        ParentIndependentAuditResult jsonlRes = await jsonlAuditSvc.RunAuditRoundAsync(pJsonl.Id, CancellationToken.None);
        Assert.True(jsonlRes.Succeeded, jsonlRes.Summary);
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, jsonlRes.Verdict);
        Assert.Equal("Codex JSONL verdict", jsonlRes.Summary);
        Assert.Contains("[P1] Src/A.cs:10 边界遗漏", jsonlRes.Findings);

        // 含花括号正文 + fenced ```json 块
        string proseWithBraces = "说明：示例 {a:1} 仅作对比。\n```json\n{\"verdict\":\"Passed\",\"summary\":\"prose fenced ok\",\"findings\":[]}\n```\n附注：{tail}。";
        ScriptedHarnessAdapter proseAdapter = new("fake-claude-prose", sendPromptResult: true, summaryText: proseWithBraces);
        tierCfg.IndependentDiffReview.AdapterName = "fake-claude-prose";
        ParentIndependentAuditService proseAuditSvc = new(tierBoard, new HarnessAdapterRegistry([proseAdapter]), tierVcs, _runner, tierGov, NullLogger<ParentIndependentAuditService>.Instance);
        ParentIndependentAuditResult proseRes = await proseAuditSvc.RunAuditRoundAsync(pJsonl.Id, CancellationToken.None);
        Assert.True(proseRes.Succeeded, proseRes.Summary);
        Assert.Equal(Enum_ReviewVerdict.Passed, proseRes.Verdict);
        Assert.Equal("prose fenced ok", proseRes.Summary);
    }
}
