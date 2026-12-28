using System.Text.Json;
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
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

public sealed class WorkflowPhase3MultiBranchPublishWhenTests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowPhase3MultiBranchPublishWhenTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-wf-p3-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
            if (Directory.Exists(_tempRoot))
            {
                ForceDeleteDirectory(_tempRoot);
            }
        }
        catch
        {
            // 忽略测试临时目录清理锁。
        }
    }

    // 行为: BaseBranchOverride 须经严格 Git ref 白名单校验、向后兼容持久化到 SQLite，并在创建工作区后锁定；BoardProjectConfig.DefaultWorkflowId/Inputs 应按 显式 > 标签 > 仓库默认 继承
    [Fact]
    public void TaskBaseBranchOverride_AndProjectDefaultWorkflow_PersistValidateAndInheritCorrectly()
    {
        Assert.True(VcsBranchRefValidator.IsValidBranchName("main", out _));
        Assert.True(VcsBranchRefValidator.IsValidBranchName("release/1.2.3-rc_1", out _));
        Assert.False(VcsBranchRefValidator.IsValidBranchName("--upload-pack=evil", out _));
        Assert.False(VcsBranchRefValidator.IsValidBranchName("../escape", out _));
        Assert.False(VcsBranchRefValidator.IsValidBranchName("refs/heads/main", out _));
        Assert.False(VcsBranchRefValidator.IsValidBranchName("HEAD", out _));
        Assert.False(VcsBranchRefValidator.IsValidBranchName("feature/bad.lock", out _));

        string repoRoot = Path.Combine(_tempRoot, "repo-defaults");
        Directory.CreateDirectory(repoRoot);
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-p3-defaults",
            RepositoryName = "p3-defaults",
            RepositoryRoot = repoRoot,
            DataDirectory = Path.Combine(_tempRoot, "data-defaults"),
            BaseBranch = "main",
            DefaultWorkflowId = "builtin:direct-feature",
            DefaultWorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["verifyPreset"] = "fast",
                ["targetBranch"] = "dev"
            }
        };

        SqliteTaskRepository repo = new(config.ResolveDatabasePath());
        repo.Initialize();
        SqliteTagRepository tagRepo = new(config.ResolveDatabasePath());
        TagService tagService = new(tagRepo, new BoardChangeNotifier());
        TaskBoardService board = new(
            repo,
            config,
            new BoardChangeNotifier(),
            tagService: tagService);

        // 1. 继承仓库默认工作流与输入 + 持久化 BaseBranchOverride
        TaskItem inherited = board.CreateTask(new CreateTaskRequest
        {
            Title = "继承仓库默认流",
            BaseBranchOverride = "dev",
            WorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["verifyPreset"] = "default"
            },
            PublishImmediately = false
        });
        Assert.Equal(Enum_ExecutionMode.Workflow, inherited.ExecutionMode);
        Assert.Equal("builtin:direct-feature", inherited.WorkflowId);
        Assert.Equal("dev", inherited.BaseBranchOverride);
        Assert.NotNull(inherited.WorkflowInputs);
        Assert.Equal("default", inherited.WorkflowInputs!["verifyPreset"]);
        Assert.Equal("dev", inherited.WorkflowInputs["targetBranch"]);

        // 从 SQLite 重新读取验证持久层兼容
        TaskItem reloaded = repo.GetTask(inherited.Id)!;
        Assert.Equal("dev", reloaded.BaseBranchOverride);

        // 2. 标签默认工作流优先级高于仓库默认
        TagItem tag = tagService.CreateTag(new CreateTagRequest
        {
            Name = "engine",
            DefaultWorkflowId = "builtin:staged-branch-delivery",
            DefaultWorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["stageBranch"] = "staging"
            }
        });
        TaskItem tagTask = board.CreateTask(new CreateTaskRequest
        {
            Title = "标签覆盖仓库默认流",
            TagIds = [tag.Id],
            PublishImmediately = false
        });
        Assert.Equal("builtin:staged-branch-delivery", tagTask.WorkflowId);
        Assert.Equal("staging", tagTask.WorkflowInputs!["stageBranch"]);
        Assert.Equal("fast", tagTask.WorkflowInputs["verifyPreset"]);

        // 3. 显式 AutoImplement 不被仓库 DefaultWorkflowId 劫持
        TaskItem explicitAuto = board.CreateTask(new CreateTaskRequest
        {
            Title = "显式 AutoImplement",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = false
        });
        Assert.Equal(Enum_ExecutionMode.AutoImplement, explicitAuto.ExecutionMode);
        Assert.Null(explicitAuto.WorkflowId);

        // 4. 更新与清除 BaseBranchOverride + 非法 ref 拒绝
        Assert.Throws<ArgumentException>(() => board.UpdateTask(inherited.Id, new UpdateTaskRequest
        {
            BaseBranchOverride = "--evil"
        }));
        TaskItem updated = board.UpdateTask(inherited.Id, new UpdateTaskRequest { BaseBranchOverride = "release/2.0" });
        Assert.Equal("release/2.0", updated.BaseBranchOverride);
        TaskItem cleared = board.UpdateTask(inherited.Id, new UpdateTaskRequest { ClearBaseBranchOverride = true });
        Assert.Null(cleared.BaseBranchOverride);

        // 5. 创建工作区后锁定 BaseBranchOverride
        board.ExecuteWorkflowTaskTransaction(r =>
        {
            TaskItem t = r.GetTask(inherited.Id)!;
            t.BranchName = $"task/t-{t.Id}";
            t.WorktreePath = Path.Combine(_tempRoot, "fake-wt");
            r.UpdateTask(t);
        }, "bind_wt");
        Assert.Throws<InvalidOperationException>(() => board.UpdateTask(inherited.Id, new UpdateTaskRequest
        {
            BaseBranchOverride = "dev"
        }));
    }

    // 行为: 真实临时 Git 仓验证跨分支 git rebase --onto（从 dev 派生仅重放工单提交到 main，不带入 dev 独有历史）
    [Fact]
    public async Task GitWorkspaceManager_CrossBranchMerge_UsesRebaseOnto_WithoutLeakingSourceBranchHistory()
    {
        using RealGitTestEnv env = await RealGitTestEnv.CreateAsync(_tempRoot, "cross-branch");

        // dev 分支独有提交（绝对不应泄漏到 main）
        await env.CommitOnBranchAsync("dev", "dev-only.txt", "only on dev", "dev-only commit");
        await env.PushBranchToOriginAsync("dev");

        // main 分支独立推进一个无关文件
        await env.CommitOnBranchAsync("main", "main-only.txt", "only on main", "main-only commit");
        await env.PushBranchToOriginAsync("main");

        TaskItem task = new()
        {
            Id = 101,
            Title = "Cross-branch feature",
            BaseBranchOverride = "dev"
        };

        VcsWorkspaceLease lease = await env.VcsProvider.IsolateAsync(task, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        // 确认 worktree 确实从 dev 派生（包含 dev-only.txt）
        Assert.True(File.Exists(Path.Combine(task.WorktreePath, "dev-only.txt")));

        // 在任务分支新增 feature.txt 并提交
        await File.WriteAllTextAsync(Path.Combine(task.WorktreePath, "feature.txt"), "hello main from dev fork");
        await env.RunGitAsync(task.WorktreePath, "add", "feature.txt");
        await env.RunGitAsync(task.WorktreePath, "commit", "-m", "feat: add feature.txt");

        VcsCandidateSnapshot candidate = await env.VcsProvider.CaptureCandidateAsync(task, CancellationToken.None);
        Assert.True(candidate.IsClean);
        Assert.Contains("feature.txt", candidate.ChangedPaths);
        Assert.DoesNotContain("dev-only.txt", candidate.ChangedPaths);

        // 跨分支合入目标 main（应使用 git rebase --onto <mainHead> <forkPoint>）
        VcsApplyResult applyResult = await env.VcsProvider.ApplyToBaselineAsync(
            task,
            candidate,
            preCommitGuard: null,
            targetBranchOverride: "main",
            CancellationToken.None);

        Assert.True(applyResult.Succeeded, $"{applyResult.FailureReason}\n{applyResult.OutputLog}");
        Assert.True(applyResult.PushedToRemote);

        // 验证 origin/main 包含 feature.txt 和 main-only.txt，但绝对不包含 dev-only.txt！
        string mainFiles = await env.RunGitOutputAsync(env.RemoteBareDir, "ls-tree", "-r", "--name-only", "refs/heads/main");
        Assert.Contains("feature.txt", mainFiles);
        Assert.Contains("main-only.txt", mainFiles);
        Assert.DoesNotContain("dev-only.txt", mainFiles);
    }

    // 行为: 真实临时 Git 仓验证 publish(push_branch) 重推 --force-with-lease 与禁止强推共享分支，以及 publish(merge_branch) 前向合入 dev 后保留任务分支再 deliver 到 main
    [Fact]
    public async Task GitWorkspaceManager_PublishPushBranch_AndMergeBranchForwardOnly_PreserveTaskBranchForFinalDeliver()
    {
        using RealGitTestEnv env = await RealGitTestEnv.CreateAsync(_tempRoot, "publish-flow");

        // dev 分支初始存在一个独有提交
        await env.CommitOnBranchAsync("dev", "dev-base.txt", "dev base", "dev base commit");
        await env.PushBranchToOriginAsync("dev");

        TaskItem task = new()
        {
            Id = 202,
            Title = "Staged publish feature"
        };

        VcsWorkspaceLease lease = await env.VcsProvider.IsolateAsync(task, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        await File.WriteAllTextAsync(Path.Combine(task.WorktreePath, "staged.txt"), "v1");
        await env.RunGitAsync(task.WorktreePath, "add", "staged.txt");
        await env.RunGitAsync(task.WorktreePath, "commit", "-m", "feat: staged v1");

        // 1) push_branch 首次推送任务分支到远端
        VcsBranchPublishResult push1 = await env.VcsProvider.PushBranchAsync(
            task,
            remoteBranchName: null,
            allowForceWithLease: true,
            CancellationToken.None);
        Assert.True(push1.Succeeded, push1.FailureReason);
        Assert.Equal(task.BranchName, push1.RemoteBranch);
        Assert.True(push1.PushedToRemote);

        // 修改历史（commit --amend）后允许 --force-with-lease 重推任务专属分支
        await File.WriteAllTextAsync(Path.Combine(task.WorktreePath, "staged.txt"), "v2-amended");
        await env.RunGitAsync(task.WorktreePath, "add", "staged.txt");
        await env.RunGitAsync(task.WorktreePath, "commit", "--amend", "-m", "feat: staged v2");

        VcsBranchPublishResult push2 = await env.VcsProvider.PushBranchAsync(
            task,
            remoteBranchName: task.BranchName,
            allowForceWithLease: true,
            CancellationToken.None);
        Assert.True(push2.Succeeded, push2.FailureReason);
        Assert.NotEqual(push1.CommitHash, push2.CommitHash);

        // 严禁对共享目标分支（dev）强推：task/t-202 与 dev 分叉，push 到 dev 必须被非快进拒绝而非强制覆盖
        VcsBranchPublishResult protectedPush = await env.VcsProvider.PushBranchAsync(
            task,
            remoteBranchName: "dev",
            allowForceWithLease: true,
            CancellationToken.None);
        Assert.False(protectedPush.Succeeded);
        Assert.Equal("PUSH_REJECTED", protectedPush.FailureCode);

        // 2) merge_branch 前向合入 dev（跨分支 rebase --onto），任务分支与 worktree 必须保持完好
        VcsCandidateSnapshot snap = await env.VcsProvider.CaptureCandidateAsync(task, CancellationToken.None);
        VcsBranchPublishResult stageMerge = await env.VcsProvider.MergeBranchForwardOnlyAsync(
            task,
            targetBranch: "dev",
            expectedSubmittedCandidate: snap,
            preCommitGuard: null,
            CancellationToken.None);

        Assert.True(stageMerge.Succeeded, $"{stageMerge.FailureReason}\n{stageMerge.OutputLog}");
        Assert.Equal("dev", stageMerge.TargetBranch);
        Assert.True(stageMerge.PushedToRemote);
        Assert.True(Directory.Exists(task.WorktreePath));
        Assert.True(await env.VcsProvider.HasActiveWorkspaceAsync(task, CancellationToken.None));

        string devFiles = await env.RunGitOutputAsync(env.RemoteBareDir, "ls-tree", "-r", "--name-only", "refs/heads/dev");
        Assert.Contains("staged.txt", devFiles);
        Assert.Contains("dev-base.txt", devFiles);

        // 确认 main 尚未包含 staged.txt
        string mainBefore = await env.RunGitOutputAsync(env.RemoteBareDir, "ls-tree", "-r", "--name-only", "refs/heads/main");
        Assert.DoesNotContain("staged.txt", mainBefore);

        // 3) 最终 deliver 到 main -> 成功合入且不包含 dev-base.txt
        VcsApplyResult finalDeliver = await env.VcsProvider.ApplyToBaselineAsync(
            task,
            snap,
            preCommitGuard: null,
            targetBranchOverride: "main",
            CancellationToken.None);
        Assert.True(finalDeliver.Succeeded, finalDeliver.FailureReason);

        string mainAfter = await env.RunGitOutputAsync(env.RemoteBareDir, "ls-tree", "-r", "--name-only", "refs/heads/main");
        Assert.Contains("staged.txt", mainAfter);
        Assert.DoesNotContain("dev-base.txt", mainAfter);
    }

    // 行为: InPlaceBackup、SVN、Directory 模式应对 publish(merge_branch) / 非 Git 分支能力在预检及运行期明确报错 WORKFLOW_VCS_BRANCH_UNSUPPORTED
    [Fact]
    public async Task VcsPrecheckAndRuntime_RejectUnsupportedBranchOperations_ForInPlaceSvnAndDirectory()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-vcs"));
        CompiledWorkflowGraph stagedGraph = library.LoadAndCompile("builtin:staged-branch-delivery").Graph!;
        CompiledWorkflowGraph pushBranchGraph = new WorkflowCompiler().CompileFromYaml("""
            schemaVersion: 1
            id: push-branch-only
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: code
                next: test_q
              - id: test_q
                kind: verify
                mode: test_queue
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: pub
                onFail: impl
              - id: pub
                kind: publish
                mode: push_branch
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: rev
                onFail: impl
              - id: rev
                kind: agent
                workspace: isolated
                session: fresh
                evidenceKind: review
                governanceBridge: record_review
                prompt: review
                next: deliver
              - id: deliver
                kind: deliver
                mode: branch_only
                pushBranch: true
            """).Graph!;

        TaskDetailSnapshot detail = MakeTaskDetail(new TaskItem
        {
            Id = 1,
            Title = "VCS precheck",
            WorkflowId = "builtin:staged-branch-delivery",
            VerifyPreset = "default"
        });

        // 1) Git InPlaceBackup: 拦截 publish(merge_branch)，但允许 publish(push_branch)
        using RealGitTestEnv inPlaceEnv = await RealGitTestEnv.CreateAsync(_tempRoot, "inplace-precheck", WorkspaceIsolationMode: Enum_WorkspaceIsolationMode.InPlaceBackup);
        Assert.True(inPlaceEnv.VcsProvider.Capabilities.UsesInPlaceWorkspace);
        Assert.True(inPlaceEnv.VcsProvider.Capabilities.SupportsRemoteBranchPush);
        Assert.False(inPlaceEnv.VcsProvider.Capabilities.SupportsMultiBranchMerge);

        TaskDeliveryGateService inPlaceGate = CreateGateService(inPlaceEnv.Config, inPlaceEnv.VcsProvider, Enum_ReviewPolicy.Agent);
        IReadOnlyList<WorkflowDiagnostic> inPlaceStagedDiag = inPlaceGate.ValidateWorkflowGovernanceCompatibility(detail, stagedGraph);
        Assert.Contains(inPlaceStagedDiag, d => d.Code == "WORKFLOW_VCS_BRANCH_UNSUPPORTED");

        IReadOnlyList<WorkflowDiagnostic> inPlacePushDiag = inPlaceGate.ValidateWorkflowGovernanceCompatibility(detail, pushBranchGraph);
        Assert.DoesNotContain(inPlacePushDiag, d => d.Code == "WORKFLOW_VCS_BRANCH_UNSUPPORTED");

        // 运行期直接调用 MergeBranchForwardOnlyAsync 同样被 WORKFLOW_VCS_BRANCH_UNSUPPORTED 拦截
        VcsBranchPublishResult inPlaceRuntimeRes = await inPlaceEnv.VcsProvider.MergeBranchForwardOnlyAsync(
            detail.Task,
            "dev",
            expectedSubmittedCandidate: null,
            preCommitGuard: null,
            CancellationToken.None);
        Assert.False(inPlaceRuntimeRes.Succeeded);
        Assert.Equal("WORKFLOW_VCS_BRANCH_UNSUPPORTED", inPlaceRuntimeRes.FailureCode);

        // 2) DirectorySnapshotWorkspaceProvider: 拦截 merge_branch、push_branch、BaseBranchOverride 与 deliver.pushBranch
        string dirRepo = Path.Combine(_tempRoot, "dir-repo");
        Directory.CreateDirectory(dirRepo);
        BoardProjectConfig dirConfig = new()
        {
            RepositoryId = "dir-repo",
            RepositoryName = "dir-repo",
            RepositoryRoot = dirRepo,
            DataDirectory = Path.Combine(_tempRoot, "dir-data"),
            VcsKind = Enum_VcsKind.Directory,
            ReviewPolicy = Enum_ReviewPolicy.Agent
        };
        IVcsWorkspaceProvider dirProvider = new DirectorySnapshotWorkspaceProvider(dirConfig);
        TaskDeliveryGateService dirGate = CreateGateService(dirConfig, dirProvider, Enum_ReviewPolicy.Agent);
        Assert.Contains(dirGate.ValidateWorkflowGovernanceCompatibility(detail, stagedGraph), d => d.Code == "WORKFLOW_VCS_BRANCH_UNSUPPORTED");
        Assert.Contains(dirGate.ValidateWorkflowGovernanceCompatibility(detail, pushBranchGraph), d => d.Code == "WORKFLOW_VCS_BRANCH_UNSUPPORTED");

        VcsBranchPublishResult dirPushRes = await dirProvider.PushBranchAsync(detail.Task, "task/t-1", true, CancellationToken.None);
        Assert.False(dirPushRes.Succeeded);
        Assert.Equal("WORKFLOW_VCS_BRANCH_UNSUPPORTED", dirPushRes.FailureCode);

        // 3) SvnWorkspaceProvider: 同样拦截
        BoardProjectConfig svnConfig = new()
        {
            RepositoryId = "svn-repo",
            RepositoryName = "svn-repo",
            RepositoryRoot = dirRepo,
            DataDirectory = Path.Combine(_tempRoot, "svn-data"),
            VcsKind = Enum_VcsKind.Svn,
            ReviewPolicy = Enum_ReviewPolicy.Agent
        };
        SvnWorkspaceProvider svnProvider = new(svnConfig, new ProcessRunner());
        TaskDeliveryGateService svnGate = CreateGateService(svnConfig, svnProvider, Enum_ReviewPolicy.Agent);
        Assert.Contains(svnGate.ValidateWorkflowGovernanceCompatibility(detail, stagedGraph), d => d.Code == "WORKFLOW_VCS_BRANCH_UNSUPPORTED");
        Assert.Contains(svnGate.ValidateWorkflowGovernanceCompatibility(detail, pushBranchGraph), d => d.Code == "WORKFLOW_VCS_BRANCH_UNSUPPORTED");
    }

    // 行为: TaskDeliveryGateService 对 RequiredHuman 应区分“实现前方案审批”与“交付前人工审批”
    [Fact]
    public void GovernanceCompatibility_RequiredHuman_DistinguishesPlanApprovalFromPreDeliveryApproval()
    {
        WorkflowLibraryStore library = new(Path.Combine(_tempRoot, "lib-human"));
        CompiledWorkflowGraph planReviewImpl = library.LoadAndCompile("builtin:plan-review-implement").Graph!;
        CompiledWorkflowGraph stagedDelivery = library.LoadAndCompile("builtin:staged-branch-delivery").Graph!;
        CompiledWorkflowGraph directFeature = library.LoadAndCompile("builtin:direct-feature").Graph!;

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-human",
            RepositoryName = "repo-human",
            RepositoryRoot = Path.Combine(_tempRoot, "repo-human"),
            DataDirectory = Path.Combine(_tempRoot, "data-human"),
            ReviewPolicy = Enum_ReviewPolicy.RequiredHuman,
            RequireTestBeforeSubmit = true
        };
        Directory.CreateDirectory(config.RepositoryRoot);
        FakeGitCapabilitiesVcsProvider fakeGitVcs = new();
        TaskDeliveryGateService gate = CreateGateService(config, fakeGitVcs, Enum_ReviewPolicy.RequiredHuman);

        TaskDetailSnapshot detail = MakeTaskDetail(new TaskItem { Id = 1, Title = "Human gate test", VerifyPreset = "default" });

        // plan-review-implement 仅有实现前 approve_plan -> 必须被 RequiredHuman 拦截
        IReadOnlyList<WorkflowDiagnostic> priDiags = gate.ValidateWorkflowGovernanceCompatibility(detail, planReviewImpl);
        Assert.Contains(priDiags, d => d.Code == "WORKFLOW_GOVERNANCE_HUMAN_REVIEW_REQUIRED");

        // direct-feature 无人工审批 -> 必须被 RequiredHuman 拦截
        IReadOnlyList<WorkflowDiagnostic> dfDiags = gate.ValidateWorkflowGovernanceCompatibility(detail, directFeature);
        Assert.Contains(dfDiags, d => d.Code == "WORKFLOW_GOVERNANCE_HUMAN_REVIEW_REQUIRED");

        // staged-branch-delivery 包含实现/验证/publish 之后的 approve_delivery -> 通过 RequiredHuman 预检！
        IReadOnlyList<WorkflowDiagnostic> stagedDiags = gate.ValidateWorkflowGovernanceCompatibility(detail, stagedDelivery);
        Assert.DoesNotContain(stagedDiags, d => !d.IsWarning);

        // 即使通过 skipPlanApproval="true" 跳过方案审批，交付前审批仍激活 -> 依然通过 RequiredHuman 预检
        detail.Task.WorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["skipPlanApproval"] = "true" };
        IReadOnlyList<WorkflowDiagnostic> stagedSkipPlanDiags = gate.ValidateWorkflowGovernanceCompatibility(detail, stagedDelivery);
        Assert.DoesNotContain(stagedSkipPlanDiags, d => !d.IsWarning);
    }

    // 行为: publish 纳入代码验证屏障且 session_local 禁止 publish；when 仅允许 agent/approval 且禁止 verify/deliver/publish 与 steps.*，并在运行时无副作用跳过
    [Fact]
    public void PublishBarriers_AndSafeWhenSkipping_ValidateAndExecuteCorrectly()
    {
        WorkflowCompiler compiler = new();

        // 1) publish.onFail 绕过 verify 直回 publish -> 必须被 DELIVER_WITHOUT_REVERIFICATION 拦截
        WorkflowCompileResult bypassPublish = compiler.CompileFromYaml("""
            schemaVersion: 1
            id: bad-publish-bypass
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: code
                next: test_q
              - id: test_q
                kind: verify
                mode: test_queue
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: pub
                onFail: impl
              - id: pub
                kind: publish
                mode: push_branch
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: deliver
                onFail: quick_fix
              - id: quick_fix
                kind: agent
                workspace: isolated
                prompt: quick fix
                next: pub
              - id: deliver
                kind: deliver
                mode: auto
            """);
        Assert.False(bypassPublish.Succeeded);
        Assert.Contains(bypassPublish.Diagnostics, d => d.Code == "DELIVER_WITHOUT_REVERIFICATION");

        // 2) when 严禁用于 verify / deliver / publish
        foreach (string forbiddenStepYaml in new[]
        {
            """
            - id: v1
              kind: verify
              mode: check
              when: "{{inputs.flag}} == 'true'"
              check:
                expression: "true"
              maxIterations: 1
              onMaxIterations: $escalate
              onPass: d1
              onFail: $fail
            - id: d1
              kind: deliver
              mode: complete
            """,
            """
            - id: v1
              kind: agent
              prompt: work
              next: d1
            - id: d1
              kind: deliver
              mode: complete
              when: "{{inputs.flag}} == 'true'"
            """,
            """
            - id: v1
              kind: agent
              workspace: isolated
              prompt: work
              next: t1
            - id: t1
              kind: verify
              mode: test_queue
              maxIterations: 1
              onMaxIterations: $escalate
              onPass: p1
              onFail: v1
            - id: p1
              kind: publish
              mode: push_branch
              when: "{{inputs.flag}} == 'true'"
              maxIterations: 1
              onMaxIterations: $escalate
              onPass: d1
              onFail: v1
            - id: d1
              kind: deliver
              mode: auto
            """
        })
        {
            string yaml = $$"""
                schemaVersion: 1
                id: bad-when
                kind: workflow
                entry: v1
                inputs:
                  flag:
                    type: boolean
                    default: "true"
                steps:
                {{Indent(forbiddenStepYaml, 2)}}
                """;
            WorkflowCompileResult res = compiler.CompileFromYaml(yaml);
            Assert.False(res.Succeeded);
            Assert.Contains(res.Diagnostics, d => d.Code == "WHEN_STEP_KIND_FORBIDDEN");
        }

        // 3) when 严禁引用 steps.*，targetBranch 严禁引用 steps.*
        WorkflowCompileResult whenStepsRes = compiler.CompileFromYaml("""
            schemaVersion: 1
            id: bad-when-steps
            kind: workflow
            entry: a1
            steps:
              - id: a1
                kind: agent
                prompt: first
                next: a2
              - id: a2
                kind: agent
                when: "{{steps.a1.verdict}} == 'pass'"
                prompt: second
                next: d1
              - id: d1
                kind: deliver
                mode: complete
            """);
        Assert.False(whenStepsRes.Succeeded);
        Assert.Contains(whenStepsRes.Diagnostics, d => d.Code == "WHEN_STEP_TEMPLATE_FORBIDDEN");

        WorkflowCompileResult targetBranchStepsRes = compiler.CompileFromYaml("""
            schemaVersion: 1
            id: bad-branch-steps
            kind: workflow
            entry: a1
            steps:
              - id: a1
                kind: agent
                prompt: first
                next: d1
              - id: d1
                kind: deliver
                mode: merge_queue
                targetBranch: "{{steps.a1.summary}}"
            """);
        Assert.False(targetBranchStepsRes.Succeeded);
        Assert.Contains(targetBranchStepsRes.Diagnostics, d => d.Code == "BRANCH_STEP_TEMPLATE_FORBIDDEN");

        // 4) session_local 拒绝 kind: publish
        SessionLocalWorkflowService sessionService = new(Path.Combine(_tempRoot, "session-local-home"));
        WorkflowLibraryStore sessionLib = sessionService.CreateLibraryStore();
        WorkflowSaveResult savedSlPublish = sessionLib.Save("global:sl-publish", """
            schemaVersion: 1
            id: sl-publish
            kind: workflow
            entry: a1
            steps:
              - id: a1
                kind: agent
                prompt: hi
                next: t1
              - id: t1
                kind: verify
                mode: test_queue
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: p1
                onFail: a1
              - id: p1
                kind: publish
                mode: push_branch
                maxIterations: 2
                onMaxIterations: $escalate
                onPass: d1
                onFail: a1
              - id: d1
                kind: deliver
                mode: complete
            """, WorkflowSaveScope.Global);
        Assert.True(savedSlPublish.Succeeded, string.Join(" | ", savedSlPublish.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        SessionLocalWorkflowOperationResult slPublishRes = sessionService.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:sl-publish"
        });
        Assert.False(slPublishRes.Succeeded);
        Assert.Contains(slPublishRes.Diagnostics, d => d.Code == "SESSION_LOCAL_PUBLISH_UNSUPPORTED");

        // 5) when 在 agent 与 approval 上编译出显式 Skip 边，并在 session_local 运行时条件为 false 时自动无副作用跳过
        string skipWorkflowYaml = """
            schemaVersion: 1
            id: conditional-skip-demo
            kind: workflow
            entry: opt_explore
            inputs:
              needExplore:
                type: boolean
                default: "false"
              needApprove:
                type: boolean
                default: "false"
            steps:
              - id: opt_explore
                kind: agent
                when: "{{inputs.needExplore}} == 'true'"
                prompt: explore
                next: opt_approve
              - id: opt_approve
                kind: approval
                when: "{{inputs.needApprove}} == 'true'"
                prompt: approve
                maxIterations: 2
                onMaxIterations: $escalate
                onApprove: main_work
                onReject: opt_explore
              - id: main_work
                kind: agent
                prompt: do main work
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        WorkflowSaveResult savedSkip = sessionLib.Save("global:conditional-skip-demo", skipWorkflowYaml, WorkflowSaveScope.Global);
        Assert.True(savedSkip.Succeeded, string.Join(" | ", savedSkip.Diagnostics.Select(d => d.Message)));
        WorkflowGraphPreview preview = savedSkip.CompiledGraph!.BuildPreview();
        Assert.Contains(preview.Edges, e => e.FromStepId == "opt_explore" && e.ToStepId == "opt_approve" && e.Kind == WorkflowEdgeKind.Skip);
        Assert.Contains(preview.Edges, e => e.FromStepId == "opt_approve" && e.ToStepId == "main_work" && e.Kind == WorkflowEdgeKind.Skip);

        // 两个 when 均为 false -> 启动后自动无副作用跳过 opt_explore 和 opt_approve，直接停在 main_work！
        SessionLocalWorkflowOperationResult skippedStart = sessionService.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:conditional-skip-demo"
        });
        Assert.True(skippedStart.Succeeded);
        Assert.Equal("main_work", skippedStart.Run!.CurrentStepId);
        Assert.Equal(2, skippedStart.AutoAdvancedExecutions.Count);
        Assert.All(skippedStart.AutoAdvancedExecutions, e => Assert.Equal(WorkflowStepExecutionStatus.Skipped, e.Status));
        Assert.Null(skippedStart.Run.ApprovalNonce);

        // 当 needApprove="true" 时，opt_explore 跳过，停在 opt_approve 等待审批
        SessionLocalWorkflowOperationResult approveStart = sessionService.StartRun(new SessionLocalWorkflowStartRequest
        {
            WorkflowRef = "global:conditional-skip-demo",
            Inputs = new Dictionary<string, string>(StringComparer.Ordinal) { ["needApprove"] = "true" }
        });
        Assert.True(approveStart.Succeeded);
        Assert.Equal("opt_approve", approveStart.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, approveStart.Run.Status);
        Assert.Single(approveStart.AutoAdvancedExecutions);
        Assert.Equal(WorkflowStepExecutionStatus.Skipped, approveStart.AutoAdvancedExecutions[0].Status);
    }

    // 行为: 全部 13 套内置模板均应列出、编译、生成 Preview 与 Mermaid；direct-feature、staged-branch-delivery 与 autonomous-opt-loop 满足治理预检与参数化模型路由
    [Fact]
    public void AllNineBuiltinTemplates_ListCompilePreviewAndValidateGovernance()
    {
        WorkflowLibraryStore store = new(Path.Combine(_tempRoot, "lib-all11"));
        IReadOnlyList<WorkflowLibrarySummary> builtins = store.List(WorkflowSourceLayer.Builtin);
        Assert.Equal(16, builtins.Count);

        string[] expectedIds =
        [
            "test-verify-loop",
            "independent-review-loop",
            "dual-review-loop",
            "dual-code-verify-review-loop",
            "code-verify-review-loop",
            "bricks/bug-repro-gate",
            "bricks/perf-bench-gate",
            "bricks/explore-and-adversarial-design",
            "bricks/adversarial-design-critic",
            "plan-review-implement",
            "quick-bugfix",
            "parent-wrapup-audit",
            "parent-wrapup-audit-codefix",
            "direct-feature",
            "staged-branch-delivery",
            "autonomous-opt-loop"
        ];
        foreach (string id in expectedIds)
        {
            Assert.Contains(builtins, b => b.BareId == id);
            WorkflowCompileResult compiled = store.LoadAndCompile($"builtin:{id}");
            Assert.True(compiled.Succeeded, $"builtin:{id} failed: {string.Join(" | ", compiled.Diagnostics.Select(d => $"{d.Code}:{d.Message}"))}");
            WorkflowGraphPreview preview = compiled.Graph!.BuildPreview();
            Assert.NotEmpty(preview.Nodes);
            Assert.Contains("flowchart TD", preview.Mermaid);
        }

        // direct-feature 模型档位默认路由：explore=lite, implement=flash, review=flash，且无 approval 步骤
        CompiledWorkflowGraph directGraph = store.LoadAndCompile("builtin:direct-feature").Graph!;
        Assert.DoesNotContain(directGraph.Steps, s => s.Kind == WorkflowStepKind.Approval);
        Assert.Equal((null, "lite"), WorkflowPromptComposer.RenderStepRoutingFromInputs(directGraph, directGraph.GetStepRequired("explore"), null));
        Assert.Equal((null, "flash"), WorkflowPromptComposer.RenderStepRoutingFromInputs(directGraph, directGraph.GetStepRequired("implement"), null));
        Assert.Equal((null, "flash"), WorkflowPromptComposer.RenderStepRoutingFromInputs(directGraph, directGraph.GetStepRequired("verify_and_review/review"), null));

        // staged-branch-delivery 模型档位默认路由：draft_plan=pro, implement=flash, review=pro，包含 publish(merge_branch -> dev) 与 deliver(merge_queue -> main)
        CompiledWorkflowGraph stagedGraph = store.LoadAndCompile("builtin:staged-branch-delivery").Graph!;
        Assert.True(stagedGraph.HasPublish);
        Assert.Equal((null, "pro"), WorkflowPromptComposer.RenderStepRoutingFromInputs(stagedGraph, stagedGraph.GetStepRequired("draft_plan"), null));
        Assert.Equal((null, "flash"), WorkflowPromptComposer.RenderStepRoutingFromInputs(stagedGraph, stagedGraph.GetStepRequired("implement"), null));
        Assert.Equal((null, "pro"), WorkflowPromptComposer.RenderStepRoutingFromInputs(stagedGraph, stagedGraph.GetStepRequired("verify_and_review/review"), null));
        Assert.Equal("dev", WorkflowPromptComposer.RenderTargetBranchFromInputs(stagedGraph, stagedGraph.GetStepRequired("publish_stage"), null));
        Assert.Equal("main", WorkflowPromptComposer.RenderTargetBranchFromInputs(stagedGraph, stagedGraph.GetStepRequired("deliver"), null));

        // direct-feature 通过 ReviewPolicy=Agent & RequireTestBeforeSubmit=true 预检
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-all9",
            RepositoryName = "repo-all9",
            RepositoryRoot = Path.Combine(_tempRoot, "repo-all9"),
            DataDirectory = Path.Combine(_tempRoot, "data-all9"),
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            RequireTestBeforeSubmit = true
        };
        Directory.CreateDirectory(cfg.RepositoryRoot);
        TaskDeliveryGateService agentGate = CreateGateService(cfg, new FakeGitCapabilitiesVcsProvider(), Enum_ReviewPolicy.Agent);
        TaskDetailSnapshot taskSnap = MakeTaskDetail(new TaskItem { Id = 1, Title = "t", VerifyPreset = "default" });
        Assert.DoesNotContain(agentGate.ValidateWorkflowGovernanceCompatibility(taskSnap, directGraph), d => !d.IsWarning);
        Assert.DoesNotContain(agentGate.ValidateWorkflowGovernanceCompatibility(taskSnap, stagedGraph), d => !d.IsWarning);
    }

    // 行为: 端到端在真实临时 Git 仓跑通 builtin:staged-branch-delivery（skipPlanApproval 跳过方案审批 -> 隔离实现 -> 托管测试与独立审查 -> publish(merge_branch 到 dev) -> RequiredHuman 交付前人工放行 -> deliver(merge_queue 到 main)）
    [Fact]
    public async Task StagedBranchDelivery_EndToEnd_RealGit_PublishesToDev_ApprovesHuman_AndDeliversToMain()
    {
        using RealGitTestEnv env = await RealGitTestEnv.CreateAsync(_tempRoot, "staged-e2e", reviewPolicy: Enum_ReviewPolicy.RequiredHuman);
        await env.CommitOnBranchAsync("dev", "dev-only.txt", "dev only", "dev init");
        await env.PushBranchToOriginAsync("dev");

        using FullWorkflowHarness h = new(env, _tempRoot);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "引擎核心分阶段交付",
            Description = "先合 dev 验证，放行后合 main",
            WorkflowId = "builtin:staged-branch-delivery",
            WorkflowInputs = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["skipPlanApproval"] = "true",
                ["stageBranch"] = "dev",
                ["targetBranch"] = "main",
                ["verifyPreset"] = "default"
            },
            AdapterName = "primary",
            Model = "model-default",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);

        // 1) draft_plan（写入 plan.md 满足 required_outputs 退出条件）
        File.WriteAllText(Path.Combine(storageDir, "plan.md"), "# 实施方案\n完整方案内容。");
        WorkflowRunRecord r1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("draft_plan", r1.CurrentStepId);
        WorkflowTaskOperationResult advPlan = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = r1.CurrentStepToken!,
            Summary = "方案已起草",
            ArtifactPath = "plan.md"
        }, CancellationToken.None);
        Assert.True(advPlan.Succeeded);
        Assert.Equal("plan_review/review", advPlan.Run!.CurrentStepId);

        // 2) plan_review/review -> PASS -> approve_plan(when==false 自动无副作用跳过！) -> 直接进入 implement（懒创建隔离 worktree）
        Directory.CreateDirectory(Path.Combine(storageDir, "reviews"));
        File.WriteAllText(Path.Combine(storageDir, "reviews", "plan_review-r1.md"), "Verdict: PASS\n方案清晰。");
        WorkflowTaskOperationResult advPlanReview = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = advPlan.Run.CurrentStepToken!,
            Summary = "方案通过独立审查",
            ArtifactPath = "reviews/plan_review-r1.md"
        }, CancellationToken.None);
        Assert.True(advPlanReview.Succeeded);
        Assert.Equal("implement", advPlanReview.Run!.CurrentStepId);
        Assert.Contains(advPlanReview.Executions, e => e.StepId == "approve_plan" && e.Status == WorkflowStepExecutionStatus.Skipped);

        TaskItem taskAtImpl = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.False(string.IsNullOrWhiteSpace(taskAtImpl.WorktreePath));
        Assert.False(string.IsNullOrWhiteSpace(taskAtImpl.BranchName));

        // 3) implement 在隔离 worktree 写代码并提交
        await File.WriteAllTextAsync(Path.Combine(taskAtImpl.WorktreePath!, "engine-core.txt"), "new engine feature");
        await env.RunGitAsync(taskAtImpl.WorktreePath!, "add", "engine-core.txt");
        await env.RunGitAsync(taskAtImpl.WorktreePath!, "commit", "-m", "feat: engine core");

        WorkflowTaskOperationResult advImpl = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = advPlanReview.Run.CurrentStepToken!,
            Summary = "编码实现完成"
        }, CancellationToken.None);
        Assert.True(advImpl.Succeeded);

        // 等待托管测试通过并推进到 verify_and_review/review
        WorkflowRunRecord atCodeReview = await WaitUntilRunStepAsync(h.WorkflowRepo, runId, "verify_and_review/review");

        // 4) verify_and_review/review（独立新会话）写报告并推进 -> 自动通过 verdict_gate -> 自动执行 publish_stage(merge_branch -> dev) -> 自动停在 approve_delivery！
        File.WriteAllText(Path.Combine(storageDir, "reviews", "verify_and_review-r1.md"), "Verdict: PASS\n代码无问题。");
        WorkflowTaskOperationResult advCodeReview = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = atCodeReview.CurrentStepToken!,
            Summary = "代码独立审查通过",
            Verdict = "PASS",
            ArtifactPath = "reviews/verify_and_review-r1.md"
        }, CancellationToken.None);
        Assert.True(advCodeReview.Succeeded);
        Assert.Equal("approve_delivery", advCodeReview.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingApproval, advCodeReview.Run.Status);

        // 验证 dev 已经收到 engine-core.txt，main 尚未收到，且任务分支/worktree 完好！
        string devFiles = await env.RunGitOutputAsync(env.RemoteBareDir, "ls-tree", "-r", "--name-only", "refs/heads/dev");
        Assert.Contains("engine-core.txt", devFiles);
        string mainBeforeApproval = await env.RunGitOutputAsync(env.RemoteBareDir, "ls-tree", "-r", "--name-only", "refs/heads/main");
        Assert.DoesNotContain("engine-core.txt", mainBeforeApproval);
        Assert.True(Directory.Exists(taskAtImpl.WorktreePath!));

        // 5) 人工放行 approve_delivery（自动签发 user review 满足 RequiredHuman）-> 进入 deliver(merge_queue, targetBranch: main) -> WaitingMerge
        WorkflowTaskOperationResult approvedDelivery = await h.WorkflowCoordinator.ResolveApprovalAsync(
            runId,
            approved: true,
            approvalNonce: advCodeReview.Run.ApprovalNonce!,
            note: "dev 集成验证通过，放行主干",
            approvedBy: "release-manager",
            cancellationToken: CancellationToken.None);
        Assert.True(approvedDelivery.Succeeded, string.Join(" | ", approvedDelivery.Diagnostics.Select(d => d.Message)));
        Assert.Equal("deliver", approvedDelivery.Run!.CurrentStepId);
        Assert.Equal(WorkflowRunStatus.WaitingMerge, approvedDelivery.Run.Status);
        Assert.Equal(Enum_TaskStatus.MergeQueued, h.BoardService.GetTaskDetail(task.Id)!.Task.Status);

        // 6) 执行串行合并队列 ProcessMergeAsync -> 应合入 main 且不泄漏 dev-only.txt，工单与工作流双双 Completed/Done！
        TaskItem mergeTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        await h.Coordinator.ProcessMergeAsync(mergeTask, CancellationToken.None);

        TaskItem doneTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneTask.Status);
        WorkflowRunRecord completedRun = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal(WorkflowRunStatus.Completed, completedRun.Status);

        string mainAfterMerge = await env.RunGitOutputAsync(env.RemoteBareDir, "ls-tree", "-r", "--name-only", "refs/heads/main");
        Assert.Contains("engine-core.txt", mainAfterMerge);
        Assert.DoesNotContain("dev-only.txt", mainAfterMerge);
    }

    // 行为: deliver(mode: branch_only, pushBranch: true, remoteBranch) 应推送任务分支至远端并闭单
    [Fact]
    public async Task DeliverBranchOnly_WithPushBranchTrue_PushesRemoteBranchAndCompletes()
    {
        using RealGitTestEnv env = await RealGitTestEnv.CreateAsync(_tempRoot, "branch-only-push", reviewPolicy: Enum_ReviewPolicy.None);
        using FullWorkflowHarness h = new(env, _tempRoot);

        WorkflowLibraryStore lib = h.WorkflowCoordinator.CreateLibraryStore();
        WorkflowSaveResult saved = lib.Save("global:branch-push-deliver", """
            schemaVersion: 1
            id: branch-push-deliver
            kind: workflow
            entry: impl
            steps:
              - id: impl
                kind: agent
                workspace: isolated
                prompt: code
                next: deliver
              - id: deliver
                kind: deliver
                mode: branch_only
                pushBranch: true
                remoteBranch: "task/pr-{{task.id}}"
                summaryTemplate: "分支已推送"
            """, WorkflowSaveScope.Global);
        Assert.True(saved.Succeeded, string.Join(" | ", saved.Diagnostics.Select(d => d.Message)));

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "仅推分支交付",
            WorkflowId = "global:branch-push-deliver",
            AdapterName = "primary",
            Model = "model-default",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        TaskItem runningTask = h.BoardService.GetTaskDetail(task.Id)!.Task;

        await File.WriteAllTextAsync(Path.Combine(runningTask.WorktreePath!, "pr-change.txt"), "pr payload");
        await env.RunGitAsync(runningTask.WorktreePath!, "add", "pr-change.txt");
        await env.RunGitAsync(runningTask.WorktreePath!, "commit", "-m", "feat: pr change");

        WorkflowRunRecord run = h.WorkflowRepo.GetRun(runId)!;
        WorkflowTaskOperationResult adv = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run.CurrentStepToken!,
            Summary = "done"
        }, CancellationToken.None);
        Assert.True(adv.Succeeded);

        TaskItem doneTask = h.BoardService.GetTaskDetail(task.Id)!.Task;
        Assert.Equal(Enum_TaskStatus.Done, doneTask.Status);
        Assert.Equal(WorkflowRunStatus.Completed, h.WorkflowRepo.GetRun(runId)!.Status);

        string prFiles = await env.RunGitOutputAsync(env.RemoteBareDir, "ls-tree", "-r", "--name-only", $"refs/heads/task/pr-{task.Id}");
        Assert.Contains("pr-change.txt", prFiles);
    }

    private static TaskDetailSnapshot MakeTaskDetail(TaskItem task) => new()
    {
        Task = task,
        Prerequisites = [],
        Dependents = [],
        Events = []
    };

    private static TaskDeliveryGateService CreateGateService(
        BoardProjectConfig config,
        IVcsWorkspaceProvider vcsProvider,
        Enum_ReviewPolicy reviewPolicy)
    {
        config.ReviewPolicy = reviewPolicy;
        SqliteTaskRepository repo = new(config.ResolveDatabasePath());
        repo.Initialize();
        TaskBoardService board = new(repo, config, new BoardChangeNotifier());
        return new TaskDeliveryGateService(board, vcsProvider);
    }

    private static async Task<WorkflowRunRecord> WaitUntilRunStepAsync(
        SqliteWorkflowRunRepository repo,
        string runId,
        string expectedStepId,
        int timeoutMs = 15000)
    {
        DateTime deadline = DateTime.UtcNow.AddMilliseconds(timeoutMs);
        while (DateTime.UtcNow < deadline)
        {
            WorkflowRunRecord? run = repo.GetRun(runId);
            if (run is not null && string.Equals(run.CurrentStepId, expectedStepId, StringComparison.Ordinal))
            {
                // 必须等到当前步骤执行记录已正式完成会话拉起与 SessionId 落库（避免抢在 LaunchSessionAsync 完成前调用 Advance 触发 REVIEWER_SESSION_MISSING）
                WorkflowStepExecutionRecord? exec = !string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                    ? repo.GetStepExecution(run.CurrentExecutionId)
                    : null;
                if (exec is not null &&
                    exec.Status == WorkflowStepExecutionStatus.Running &&
                    !string.IsNullOrWhiteSpace(exec.SessionId))
                {
                    return run;
                }
            }

            if (run is not null && run.IsTerminal)
            {
                throw new InvalidOperationException($"工作流意外提前终结：Status={run.Status}, LastError={run.LastError}");
            }

            await Task.Delay(50).ConfigureAwait(false);
        }

        WorkflowRunRecord? latest = repo.GetRun(runId);
        throw new TimeoutException($"等待工作流进入步骤 '{expectedStepId}' 超时，当前步骤='{latest?.CurrentStepId}'，状态={latest?.Status}，错误={latest?.LastError}");
    }

    private static string Indent(string text, int spaces)
    {
        string pad = new(' ', spaces);
        return string.Join('\n', text.Replace("\r\n", "\n").Split('\n').Select(l => pad + l));
    }

    private static void ForceDeleteDirectory(string path)
    {
        foreach (string file in Directory.EnumerateFiles(path, "*", SearchOption.AllDirectories))
        {
            try { File.SetAttributes(file, FileAttributes.Normal); } catch { }
        }
        Directory.Delete(path, recursive: true);
    }

    private sealed class RealGitTestEnv : IDisposable
    {
        public string RemoteBareDir { get; }
        public string RepoDir { get; }
        public BoardProjectConfig Config { get; }
        public ProcessRunner ProcessRunner { get; } = new();
        public GitWorkspaceManager GitManager { get; }
        public GitVcsWorkspaceProvider VcsProvider { get; }

        private RealGitTestEnv(string remoteBareDir, string repoDir, BoardProjectConfig config)
        {
            RemoteBareDir = remoteBareDir;
            RepoDir = repoDir;
            Config = config;
            GitManager = new GitWorkspaceManager(config, ProcessRunner);
            VcsProvider = new GitVcsWorkspaceProvider(GitManager, config, ProcessRunner);
        }

        public static async Task<RealGitTestEnv> CreateAsync(
            string tempRoot,
            string name,
            Enum_WorkspaceIsolationMode WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            Enum_ReviewPolicy reviewPolicy = Enum_ReviewPolicy.Agent)
        {
            string baseDir = Path.Combine(tempRoot, name);
            string remoteDir = Path.Combine(baseDir, "origin.git");
            string repoDir = Path.Combine(baseDir, "repo");
            string worktreeRoot = Path.Combine(baseDir, "worktrees");
            string dataDir = Path.Combine(baseDir, "data");
            Directory.CreateDirectory(remoteDir);
            Directory.CreateDirectory(repoDir);
            Directory.CreateDirectory(worktreeRoot);
            Directory.CreateDirectory(dataDir);

            BoardProjectConfig config = new()
            {
                RepositoryId = $"repo-{name}",
                RepositoryName = name,
                RepositoryRoot = repoDir,
                WorktreeRoot = worktreeRoot,
                DataDirectory = dataDir,
                BaseBranch = "main",
                RemoteName = "origin",
                AutoPush = true,
                WorkspaceIsolationMode = WorkspaceIsolationMode,
                ReviewPolicy = reviewPolicy,
                VerifyCommands = ["echo verify-ok"]
            };

            RealGitTestEnv env = new(remoteDir, repoDir, config);
            await env.RunGitAsync(remoteDir, "init", "--bare", "-b", "main").ConfigureAwait(false);
            await env.RunGitAsync(repoDir, "init", "-b", "main").ConfigureAwait(false);
            await env.RunGitAsync(repoDir, "config", "user.name", "TestBot").ConfigureAwait(false);
            await env.RunGitAsync(repoDir, "config", "user.email", "test@example.com").ConfigureAwait(false);
            await env.RunGitAsync(repoDir, "remote", "add", "origin", remoteDir).ConfigureAwait(false);

            await File.WriteAllTextAsync(Path.Combine(repoDir, "README.md"), "# test repo\n").ConfigureAwait(false);
            await env.RunGitAsync(repoDir, "add", "README.md").ConfigureAwait(false);
            await env.RunGitAsync(repoDir, "commit", "-m", "chore: init").ConfigureAwait(false);
            await env.RunGitAsync(repoDir, "push", "-u", "origin", "main").ConfigureAwait(false);

            // 创建 dev 分支并推送到 origin
            await env.RunGitAsync(repoDir, "branch", "dev", "main").ConfigureAwait(false);
            await env.RunGitAsync(repoDir, "push", "origin", "dev").ConfigureAwait(false);
            return env;
        }

        public async Task CommitOnBranchAsync(string branch, string fileName, string content, string message)
        {
            string prevBranch = (await RunGitOutputAsync(RepoDir, "rev-parse", "--abbrev-ref", "HEAD").ConfigureAwait(false)).Trim();
            await RunGitAsync(RepoDir, "checkout", branch).ConfigureAwait(false);
            try
            {
                await File.WriteAllTextAsync(Path.Combine(RepoDir, fileName), content).ConfigureAwait(false);
                await RunGitAsync(RepoDir, "add", fileName).ConfigureAwait(false);
                await RunGitAsync(RepoDir, "commit", "-m", message).ConfigureAwait(false);
            }
            finally
            {
                if (!string.Equals(prevBranch, branch, StringComparison.Ordinal))
                {
                    await RunGitAsync(RepoDir, "checkout", prevBranch).ConfigureAwait(false);
                }
            }
        }

        public Task PushBranchToOriginAsync(string branch) => RunGitAsync(RepoDir, "push", "origin", branch);

        public async Task RunGitAsync(string workDir, params string[] args)
        {
            CommandExecutionResult res = await ProcessRunner.RunAsync("git", args, workDir, TimeSpan.FromSeconds(30), CancellationToken.None).ConfigureAwait(false);
            if (!res.Succeeded)
            {
                throw new InvalidOperationException($"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
            }
        }

        public async Task<string> RunGitOutputAsync(string workDir, params string[] args)
        {
            CommandExecutionResult res = await ProcessRunner.RunAsync("git", args, workDir, TimeSpan.FromSeconds(30), CancellationToken.None).ConfigureAwait(false);
            if (!res.Succeeded)
            {
                throw new InvalidOperationException($"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
            }
            return res.StandardOutput;
        }

        public void Dispose() { }
    }

    private sealed class FullWorkflowHarness : IDisposable
    {
        public TaskBoardService BoardService { get; }
        public TaskStorageService StorageService { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public FullWorkflowHarness(RealGitTestEnv env, string tempRoot)
        {
            string dbPath = env.Config.ResolveDatabasePath();
            SqliteTaskRepository taskRepo = new(dbPath);
            taskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(taskRepo);
            WorkflowRepo.Initialize();

            BoardChangeNotifier notifier = new();
            SqliteTaskAttachmentRepository attRepo = new(dbPath);
            TaskAttachmentService attService = new(attRepo, taskRepo, env.Config, notifier);
            StorageService = new TaskStorageService(taskRepo, env.Config, notifier, attService);
            SqliteTaskMessageRepository msgRepo = new(dbPath);
            TaskMessageService msgService = new(taskRepo, msgRepo, notifier);
            SqliteTaskGovernanceRepository govRepo = new(taskRepo);
            TaskGovernanceService govService = new(taskRepo, govRepo, env.Config, StorageService, notifier, msgService);

            BoardRuntimeController runtime = new(env.Config, notifier);
            BoardService = new TaskBoardService(
                taskRepo,
                env.Config,
                notifier,
                tagService: null,
                timelineRepository: null,
                messageService: msgService,
                runtimeController: runtime,
                scheduledTaskRepository: null,
                attachmentService: attService,
                storageService: StorageService,
                governanceService: govService);

            runtime.SetWorkspaceIsolationState(
                env.VcsProvider.Capabilities.EffectiveIsolationMode,
                env.VcsProvider.Capabilities.UsesInPlaceWorkspace,
                null);

            FakeHarnessAdapter adapter = new("primary");
            HarnessAdapterRegistry registry = new([adapter]);
            AdapterPromptProfileResolver promptResolver = new(registry, BoardService);
            SessionWakeHub wakeHub = new(notifier);
            CollaborationWaitHub collabHub = new(BoardService, msgService, notifier);
            MergeWaitHub mergeWaitHub = new(BoardService, notifier);
            WorkflowWaitHub wfWaitHub = new(notifier);

            TestExecutionQueueService testQueue = new(
                BoardService,
                env.ProcessRunner,
                notifier,
                NullLogger<TestExecutionQueueService>.Instance,
                vcsProvider: env.VcsProvider);

            TaskDeliveryGateService gateService = new(
                BoardService,
                env.VcsProvider,
                govService,
                testQueue,
                StorageService);

            string globalWfRoot = Path.Combine(tempRoot, $"global-wf-{Guid.NewGuid():N}");
            Directory.CreateDirectory(globalWfRoot);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                env.VcsProvider,
                registry,
                promptResolver,
                gateService,
                wfWaitHub,
                env.ProcessRunner,
                globalWfRoot,
                NullLogger<WorkflowCoordinator>.Instance,
                testQueue,
                govService,
                StorageService,
                tagService: null,
                mergeWaitHub: mergeWaitHub);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                env.GitManager,
                registry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                tagService: null,
                collabHub,
                mergeWaitHub,
                msgService,
                mergeProgressObserver: null,
                promptResolver,
                env.VcsProvider,
                govService,
                env.ProcessRunner,
                gateService);

            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);
        }

        public void Dispose() { }
    }

    private sealed class FakeHarnessAdapter : IHarnessAdapter
    {
        private int _seq;
        public string Name { get; }
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public HarnessCapabilities Capabilities { get; }

        public FakeHarnessAdapter(string name)
        {
            Name = name;
            Capabilities = new HarnessCapabilities
            {
                DisplayName = name,
                PromptProfile = new HarnessPromptProfile { WaitCommandGuidance = "wait" }
            };
        }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string sid = $"sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<AdapterSubagentActivity?> GetSubagentActivityAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult<AdapterSubagentActivity?>(new AdapterSubagentActivity { TotalCount = 0 });

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? sessionTitle, string mergedCommitHash, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlyList<string>>([]);

        public Task<IReadOnlyList<AdapterModelOption>> ListAvailableModelsAsync(CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlyList<AdapterModelOption>>([]);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class FakeGitCapabilitiesVcsProvider : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("abc");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotImplementedException();
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>());
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(new VcsCandidateSnapshot());
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) => Task.FromResult(new VcsApplyResult { Succeeded = true });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(false);
    }
}
