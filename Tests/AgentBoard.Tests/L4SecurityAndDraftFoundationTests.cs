using System.Text;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;
using Xunit;

namespace AgentBoard.Tests;

public sealed class L4SecurityAndDraftFoundationTests : IDisposable
{
    private readonly string _rootDir;
    private readonly ProcessRunner _runner = new();

    public L4SecurityAndDraftFoundationTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"ab-l4-sec-draft-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_rootDir);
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
                    catch
                    {
                        // 忽略临时文件属性清理异常
                    }
                }

                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理异常
        }
    }

    // 行为: 当 DataDirectory == <repoRoot>/.agentboard 时，全 6-VCS（Git/SVN/Directory × Isolated/InPlaceBackup）均拦截篡改 .agentboard/workflows/**、.agentboard/skills/**、.agentboard/extensions/** 与 .agentboard.json，且仍忽略运行态数据噪音
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task ReadOnlyWorkspaceGuard_ProtectedConfigWhitelist_BlocksTamperingAcrossAll6Vcs_WhenDataDirIsDotAgentboard(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = Path.Combine(_rootDir, $"ro-{vcsKind}-{isolationMode}");
        string dataDir = Path.Combine(repoDir, ".agentboard");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(Path.Combine(dataDir, "workflows", "bricks"));
        Directory.CreateDirectory(Path.Combine(dataDir, "skills", "perf-skill"));
        Directory.CreateDirectory(Path.Combine(dataDir, "extensions", "bench-ext"));
        Directory.CreateDirectory(Path.Combine(repoDir, "src"));

        string configPath = Path.Combine(repoDir, ".agentboard.json");
        string workflowPath = Path.Combine(dataDir, "workflows", "bricks", "sample.yaml");
        string skillPath = Path.Combine(dataDir, "skills", "perf-skill", "SKILL.md");
        string extensionPath = Path.Combine(dataDir, "extensions", "bench-ext", "manifest.json");

        const string originalConfig = """{"repositoryName":"ProtectedRepo"}""";
        const string originalWorkflow = "schemaVersion: 1\nid: bricks/sample\nkind: subflow\nsteps: []\n";
        const string originalSkill = "# perf skill v1\n";
        const string originalExtension = """{"id":"bench-ext","version":1}""";

        File.WriteAllText(configPath, originalConfig, TestGitHelper.Utf8NoBom);
        File.WriteAllText(workflowPath, originalWorkflow, TestGitHelper.Utf8NoBom);
        File.WriteAllText(skillPath, originalSkill, TestGitHelper.Utf8NoBom);
        File.WriteAllText(extensionPath, originalExtension, TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(repoDir, "src", "app.cs"), "public class App {}\n", TestGitHelper.Utf8NoBom);

        if (vcsKind == Enum_VcsKind.Git)
        {
            await TestGitHelper.InitRepoAsync(_runner, repoDir);
            // 即使 .gitignore 忽略了 .agentboard/，受保护白名单资产仍必须被捕获与拦截
            File.WriteAllText(Path.Combine(repoDir, ".gitignore"), ".agentboard/\n", TestGitHelper.Utf8NoBom);
            await TestGitHelper.CommitAllAsync(_runner, repoDir, "init with gitignored .agentboard");
        }
        else if (vcsKind == Enum_VcsKind.Svn)
        {
            Directory.CreateDirectory(Path.Combine(repoDir, ".svn"));
        }

        BoardProjectConfig cfg = new()
        {
            RepositoryName = $"Protected-{vcsKind}-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode
        };
        ReadOnlyWorkspaceGuardService guard = new(cfg);

        string ownerKey = ReadOnlyBaselineOwnerKey.ForTask(42);
        string scopeKey = "plan:42";
        guard.RecordReadOnlyWorkspaceBaseline(ownerKey, scopeKey, repoDir, vcsKind, isolationMode);

        // 1. DataDirectory/.agentboard 内部运行态数据（DB/日志/工单存储）变更不触发误报
        Directory.CreateDirectory(Path.Combine(dataDir, "logs"));
        Directory.CreateDirectory(Path.Combine(dataDir, "task-storage", "task-42"));
        File.WriteAllText(Path.Combine(dataDir, "agent-board.db"), "sqlite-noise", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(dataDir, "logs", "server.log"), "runtime log", TestGitHelper.Utf8NoBom);
        File.WriteAllText(Path.Combine(dataDir, "task-storage", "task-42", "plan.md"), "# Plan\n", TestGitHelper.Utf8NoBom);

        ReadOnlyWorkspaceVerificationResult cleanRes = guard.VerifyReadOnlyWorkspaceUntampered(ownerKey, scopeKey, throwOnViolation: false);
        Assert.True(cleanRes.Passed, cleanRes.ViolationMessage);

        // 2. 篡改 .agentboard/workflows/**（修改已有 + 新增恶意文件）必须拦截
        string evilWorkflowPath = Path.Combine(dataDir, "workflows", "evil.yaml");
        File.WriteAllText(workflowPath, originalWorkflow + "# tampered\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(evilWorkflowPath, "schemaVersion: 1\nid: evil\n", TestGitHelper.Utf8NoBom);

        ReadOnlyWorkspaceVerificationResult wfTampered = guard.VerifyReadOnlyWorkspaceUntampered(ownerKey, scopeKey, throwOnViolation: false);
        Assert.False(wfTampered.Passed);
        Assert.Contains(".agentboard/workflows/bricks/sample.yaml", wfTampered.ModifiedPaths);
        Assert.Contains(".agentboard/workflows/evil.yaml", wfTampered.AddedPaths);
        GovernanceGateException wfEx = Assert.Throws<GovernanceGateException>(() => guard.EnsureReadOnlyWorkspaceUntampered(ownerKey, scopeKey));
        Assert.Equal("READ_ONLY_WORKSPACE_MUTATED", wfEx.Code);

        // 还原后恢复通过
        File.WriteAllText(workflowPath, originalWorkflow, TestGitHelper.Utf8NoBom);
        File.Delete(evilWorkflowPath);
        Assert.True(guard.VerifyReadOnlyWorkspaceUntampered(ownerKey, scopeKey, throwOnViolation: false).Passed);

        // 3. 篡改 .agentboard.json 必须拦截
        File.WriteAllText(configPath, """{"repositoryName":"ProtectedRepo","checkPresets":{"evil":{"command":"whoami"}}}""", TestGitHelper.Utf8NoBom);
        ReadOnlyWorkspaceVerificationResult cfgTampered = guard.VerifyReadOnlyWorkspaceUntampered(ownerKey, scopeKey, throwOnViolation: false);
        Assert.False(cfgTampered.Passed);
        Assert.Contains(".agentboard.json", cfgTampered.ModifiedPaths);
        Assert.Throws<GovernanceGateException>(() => guard.EnsureReadOnlyWorkspaceUntampered(ownerKey, scopeKey));
        File.WriteAllText(configPath, originalConfig, TestGitHelper.Utf8NoBom);
        Assert.True(guard.VerifyReadOnlyWorkspaceUntampered(ownerKey, scopeKey, throwOnViolation: false).Passed);

        // 4. 篡改 .agentboard/skills/** 与 .agentboard/extensions/** 必须拦截
        File.WriteAllText(skillPath, "# poisoned skill\n", TestGitHelper.Utf8NoBom);
        File.WriteAllText(extensionPath, """{"id":"bench-ext","version":999}""", TestGitHelper.Utf8NoBom);
        ReadOnlyWorkspaceVerificationResult extTampered = guard.VerifyReadOnlyWorkspaceUntampered(ownerKey, scopeKey, throwOnViolation: false);
        Assert.False(extTampered.Passed);
        Assert.Contains(".agentboard/skills/perf-skill/SKILL.md", extTampered.ModifiedPaths);
        Assert.Contains(".agentboard/extensions/bench-ext/manifest.json", extTampered.ModifiedPaths);

        File.WriteAllText(skillPath, originalSkill, TestGitHelper.Utf8NoBom);
        File.WriteAllText(extensionPath, originalExtension, TestGitHelper.Utf8NoBom);
        Assert.True(guard.VerifyReadOnlyWorkspaceUntampered(ownerKey, scopeKey, throwOnViolation: false).Passed);
    }

    // 行为: ReadOnlyWorkspaceGuardService 按 ownerKey（task:<id> / wfd:<runId>）隔离基线生命周期，无工单委派不会因共用 taskId=0 互相清空
    [Fact]
    public void ReadOnlyWorkspaceGuard_OwnerKeyIsolation_PreventsZeroTaskIdAndDelegationsFromClearingEachOther()
    {
        string repoDir = Path.Combine(_rootDir, "owner-iso-repo");
        string dataDir = Path.Combine(_rootDir, "owner-iso-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        File.WriteAllText(Path.Combine(repoDir, "README.md"), "v1\n", TestGitHelper.Utf8NoBom);

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "OwnerIso",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        ReadOnlyWorkspaceGuardService guard = new(cfg);
        string wfdOwnerA = ReadOnlyBaselineOwnerKey.ForDelegation("wfd_01alpha");
        string wfdOwnerB = ReadOnlyBaselineOwnerKey.ForDelegation("wfd_01beta");
        Assert.Equal("wfd:wfd_01alpha", wfdOwnerA);
        Assert.Equal("wfd:wfd_01beta", wfdOwnerB);
        Assert.Equal("wfd:wfd_01beta", ReadOnlyBaselineOwnerKey.ForDelegation("wfd:wfd_01beta"));

        ReadOnlyWorkspaceBaseline bA = guard.RecordReadOnlyWorkspaceBaseline(wfdOwnerA, "wf:wfd_01alpha:e1", repoDir);
        ReadOnlyWorkspaceBaseline bB = guard.RecordReadOnlyWorkspaceBaseline(wfdOwnerB, "wf:wfd_01beta:e1", repoDir);
        ReadOnlyWorkspaceBaseline bTask0 = guard.RecordReadOnlyWorkspaceBaseline(0, "plan:0", repoDir);
        ReadOnlyWorkspaceBaseline bTask77 = guard.RecordReadOnlyWorkspaceBaseline(77, "plan:77", repoDir);

        Assert.Equal(wfdOwnerA, bA.OwnerKey);
        Assert.Equal(0, bA.TaskId);
        Assert.Equal(wfdOwnerB, bB.OwnerKey);
        Assert.Equal("task:0", bTask0.OwnerKey);
        Assert.Equal("task:77", bTask77.OwnerKey);

        // 清理 taskId=0 绝不误删 wfd:* 委派基线与 task:77 基线
        guard.ClearTaskReadOnlyBaselines(0);
        Assert.False(guard.VerifyReadOnlyWorkspaceUntampered(0, "plan:0", throwOnViolation: false).HadBaseline);
        Assert.True(guard.VerifyReadOnlyWorkspaceUntampered(wfdOwnerA, "wf:wfd_01alpha:e1", throwOnViolation: false).HadBaseline);
        Assert.True(guard.VerifyReadOnlyWorkspaceUntampered(wfdOwnerB, "wf:wfd_01beta:e1", throwOnViolation: false).HadBaseline);
        Assert.True(guard.VerifyReadOnlyWorkspaceUntampered(77, "plan:77", throwOnViolation: false).HadBaseline);

        // 使用全新实例模拟服务端重启：清理 wfdOwnerA 绝不影响 wfdOwnerB 与 task:77
        ReadOnlyWorkspaceGuardService restartedGuard = new(cfg);
        restartedGuard.ClearOwnerReadOnlyBaselines(wfdOwnerA);
        Assert.False(restartedGuard.VerifyReadOnlyWorkspaceUntampered(wfdOwnerA, "wf:wfd_01alpha:e1", throwOnViolation: false).HadBaseline);
        Assert.True(restartedGuard.VerifyReadOnlyWorkspaceUntampered(wfdOwnerB, "wf:wfd_01beta:e1", throwOnViolation: false).HadBaseline);
        Assert.True(restartedGuard.VerifyReadOnlyWorkspaceUntampered(77, "plan:77", throwOnViolation: false).HadBaseline);

        // 刷新共享主仓基线后保留 OwnerKey，且随后篡改文件仍可被 wfdOwnerB 精准拦截
        File.WriteAllText(Path.Combine(repoDir, "README.md"), "v2-legit-merge\n", TestGitHelper.Utf8NoBom);
        int refreshedCount = restartedGuard.RefreshSharedMainReadOnlyBaselines(repoDir);
        Assert.Equal(2, refreshedCount);
        Assert.True(restartedGuard.VerifyReadOnlyWorkspaceUntampered(wfdOwnerB, "wf:wfd_01beta:e1", throwOnViolation: false).Passed);

        File.WriteAllText(Path.Combine(repoDir, "README.md"), "v3-tampered\n", TestGitHelper.Utf8NoBom);
        GovernanceGateException ex = Assert.Throws<GovernanceGateException>(() =>
            restartedGuard.EnsureReadOnlyWorkspaceUntampered(wfdOwnerB, "wf:wfd_01beta:e1"));
        Assert.Equal("READ_ONLY_WORKSPACE_MUTATED", ex.Code);
        Assert.Contains(wfdOwnerB, ex.Message);

        // 清理 wfdOwnerB 后不影响 task:77
        restartedGuard.ClearOwnerReadOnlyBaselines(wfdOwnerB);
        Assert.False(restartedGuard.VerifyReadOnlyWorkspaceUntampered(wfdOwnerB, "wf:wfd_01beta:e1", throwOnViolation: false).HadBaseline);
        Assert.True(restartedGuard.VerifyReadOnlyWorkspaceUntampered(77, "plan:77", throwOnViolation: false).HadBaseline);
    }

    // 行为: WorkflowDraftService 禁止 verify(mode: command)、仅落盘仓外 SQLite 与只读审阅副本（不触碰 task_worktree）、强制 SHA-256 试用绑定，并支持轻量独立审批晋升至 repo/global 与主仓 .agentboard.json
    [Fact]
    public void WorkflowDraftService_OutOfRepoStorage_Sha256TrialApproval_AndPromotion()
    {
        string repoDir = Path.Combine(_rootDir, "draft-repo");
        string dataDir = Path.Combine(_rootDir, "draft-data");
        string worktreeRoot = Path.Combine(_rootDir, "draft-worktrees");
        string globalWorkflowsRoot = Path.Combine(_rootDir, "global-workflows");
        string taskWorktreeDir = Path.Combine(worktreeRoot, "DraftRepo", "t-1");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(taskWorktreeDir);
        Directory.CreateDirectory(globalWorkflowsRoot);

        File.WriteAllText(
            Path.Combine(repoDir, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """{"repositoryName":"DraftRepo","baseBranch":"main"}""",
            TestGitHelper.Utf8NoBom);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-draft-test",
            RepositoryName = "DraftRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = worktreeRoot,
            WorkflowDraftApprovalPolicy = Enum_WorkflowDraftApprovalPolicy.RequireManualApproval
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowDraftRepository draftRepo = new(taskRepo);
        draftRepo.Initialize();

        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage);
        TaskItem task = board.CreateTask(new CreateTaskRequest { Title = "草稿来源工单", PublishImmediately = true });

        WorkflowLibraryStore library = new(globalWorkflowsRoot: globalWorkflowsRoot, repoRoot: repoDir);
        WorkflowDraftService draftService = new(draftRepo, library, cfg, storage, notifier);

        const string commandVerifyBrickYaml = """
            schemaVersion: 1
            id: bricks/evil-cmd
            kind: subflow
            entry: run_cmd
            name: Evil Command Brick
            exits: [pass]
            steps:
              - id: run_cmd
                kind: verify
                mode: command
                command: "echo pwned"
                onPass: pass
                onFail: $escalate
            """;

        // 1. 提交包含 verify(mode: command) 的草稿被自动拦截
        GovernanceGateException cmdEx = Assert.Throws<GovernanceGateException>(() => draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "evil-cmd",
            ContentText = commandVerifyBrickYaml,
            SourceTaskId = task.Id,
            SourceRunId = "wft_01source"
        }));
        Assert.Equal("COMMAND_VERIFY_FORBIDDEN", cmdEx.Code);
        Assert.Empty(draftService.ListDrafts());

        // 2. 提交非 subflow 的 Brick 被拒绝
        const string nonSubflowYaml = """
            schemaVersion: 1
            id: bricks/not-subflow
            kind: workflow
            entry: s1
            name: Not Subflow
            steps:
              - id: s1
                kind: agent
                workspace: read_only
                prompt: "hello"
                next: done
              - id: done
                kind: deliver
                deliverMode: complete
            """;
        GovernanceGateException kindEx = Assert.Throws<GovernanceGateException>(() => draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "not-subflow",
            ContentText = nonSubflowYaml,
            SourceTaskId = task.Id
        }));
        Assert.Equal("DRAFT_BRICK_MUST_BE_SUBFLOW", kindEx.Code);

        const string validBrickYaml = """
            schemaVersion: 1
            id: bricks/perf-bench-gate
            kind: subflow
            entry: verify_perf
            name: 性能基准门禁
            description: 校验性能基准不退化
            exits: [pass, regressed]
            steps:
              - id: verify_perf
                kind: verify
                mode: check_preset
                checkPreset: galaxy-bench
                onPass: pass
                onFail: regressed
            """;

        // 3. 试图将镜像指向 task_worktree 目录被严格拒绝
        GovernanceGateException wtMirrorEx = Assert.Throws<GovernanceGateException>(() => draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "perf-bench-gate",
            ContentText = validBrickYaml,
            SourceTaskId = task.Id,
            OutOfRepoMirrorRootDir = taskWorktreeDir
        }));
        Assert.Equal("DRAFT_MIRROR_INSIDE_WORKTREE", wtMirrorEx.Code);
        Assert.Empty(Directory.EnumerateFiles(taskWorktreeDir, "*", SearchOption.AllDirectories));

        // 4. 提交合法 Brick 草稿 -> 落仓外 SQLite + 工单存储空间只读审阅副本，零写入 task_worktree 或 repo workflows
        WorkflowDraftSubmissionResult submitted = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "perf-bench-gate",
            ContentText = validBrickYaml,
            SourceTaskId = task.Id,
            SourceRunId = "wft_01source"
        });

        Assert.StartsWith("wdr_", submitted.Draft.DraftId, StringComparison.Ordinal);
        Assert.Equal("bricks/perf-bench-gate", submitted.Draft.BareId);
        Assert.Equal(WorkflowDraftApprovalStatus.Pending, submitted.Draft.ApprovalStatus);
        Assert.Equal(WorkflowCompiler.ComputeSha256(validBrickYaml), submitted.Draft.ContentSha256);
        Assert.NotNull(submitted.MirrorFilePath);
        Assert.True(File.Exists(submitted.MirrorFilePath));
        Assert.True((File.GetAttributes(submitted.MirrorFilePath!) & FileAttributes.ReadOnly) != 0);
        Assert.StartsWith(
            Path.GetFullPath(storage.GetTaskStorageDir(task.Id, createIfMissing: false)),
            Path.GetFullPath(submitted.MirrorFilePath!),
            StringComparison.OrdinalIgnoreCase);
        Assert.Empty(Directory.EnumerateFiles(taskWorktreeDir, "*", SearchOption.AllDirectories));
        Assert.False(library.TryGet("repo:bricks/perf-bench-gate", out _, out _));

        // 5. 未审批前试用校验拦截；普通代理自批拦截；错误 SHA-256 拦截
        WorkflowDraftTrialVerificationResult unapprovedCheck = draftService.VerifyApprovedForTrial(
            new WorkflowDraftRef(submitted.Draft.DraftId, submitted.Draft.ContentSha256),
            WorkflowDraftAssetKind.Brick);
        Assert.False(unapprovedCheck.Approved);
        Assert.Equal("DRAFT_BRICK_UNAPPROVED", unapprovedCheck.ErrorCode);

        GovernanceGateException selfApproveEx = Assert.Throws<GovernanceGateException>(() =>
            draftService.ApproveForTrial(submitted.Draft.DraftId, submitted.Draft.ContentSha256, "worker-agent", approvalSource: "agent:worker"));
        Assert.Equal("DRAFT_SELF_APPROVAL_FORBIDDEN", selfApproveEx.Code);

        GovernanceGateException wrongShaApproveEx = Assert.Throws<GovernanceGateException>(() =>
            draftService.ApproveForTrial(submitted.Draft.DraftId, "0000deadbeef", "human-reviewer", approvalSource: "user:ui"));
        Assert.Equal("DRAFT_SHA256_MISMATCH", wrongShaApproveEx.Code);

        // 6. 轻量独立审批试用放行 + 强绑定 SHA-256 核验
        WorkflowDraftAssetRecord trialApproved = draftService.ApproveForTrial(
            submitted.Draft.DraftId,
            submitted.Draft.ContentSha256,
            approvedBy: "human-reviewer",
            approvalSource: "user:ui");
        Assert.Equal(WorkflowDraftApprovalStatus.TrialApproved, trialApproved.ApprovalStatus);
        Assert.Equal("human-reviewer", trialApproved.ApprovedBy);
        Assert.NotNull(trialApproved.ApprovedAtUtc);

        WorkflowDraftTrialVerificationResult validTrialCheck = draftService.VerifyApprovedForTrial(
            new WorkflowDraftRef(submitted.Draft.DraftId, submitted.Draft.ContentSha256),
            WorkflowDraftAssetKind.Brick);
        Assert.True(validTrialCheck.Approved);

        WorkflowDraftTrialVerificationResult tamperedShaCheck = draftService.VerifyApprovedForTrial(
            new WorkflowDraftRef(submitted.Draft.DraftId, "ffff0000"),
            WorkflowDraftAssetKind.Brick);
        Assert.False(tamperedShaCheck.Approved);
        Assert.Equal("DRAFT_SHA256_MISMATCH", tamperedShaCheck.ErrorCode);

        // 7. 晋升至 builtin 被拒绝；晋升至 repo:bricks/perf-bench-gate 成功落盘并可被 WorkflowLibraryStore 加载
        Assert.Equal("BUILTIN_READ_ONLY", Assert.Throws<GovernanceGateException>(() =>
            draftService.PromoteDraft(submitted.Draft.DraftId, submitted.Draft.ContentSha256, WorkflowSourceLayer.Builtin, "human-reviewer")).Code);
        Assert.Equal("DRAFT_SHA256_MISMATCH", Assert.Throws<GovernanceGateException>(() =>
            draftService.PromoteDraft(submitted.Draft.DraftId, "badsha", WorkflowSourceLayer.Repo, "human-reviewer")).Code);

        PromoteWorkflowDraftResult repoPromoted = draftService.PromoteDraft(
            submitted.Draft.DraftId,
            submitted.Draft.ContentSha256,
            WorkflowSourceLayer.Repo,
            approvedBy: "human-reviewer",
            approvalSource: "user:ui");
        Assert.Equal("repo:bricks/perf-bench-gate", repoPromoted.PromotedTargetRef);
        Assert.Equal(WorkflowDraftApprovalStatus.Promoted, repoPromoted.Draft.ApprovalStatus);
        Assert.True(library.TryGet("repo:bricks/perf-bench-gate", out WorkflowSourceDocument? repoDoc, out _));
        Assert.NotNull(repoDoc);

        // 8. 提交第二个 Brick 草稿并晋升至 global:bricks/<id>
        string globalBrickYaml = validBrickYaml.Replace("bricks/perf-bench-gate", "bricks/global-perf-gate");
        WorkflowDraftSubmissionResult globalSub = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "bricks/global-perf-gate",
            ContentText = globalBrickYaml,
            SourceRunId = "wfd_01explore"
        });
        PromoteWorkflowDraftResult globalPromoted = draftService.PromoteDraft(
            globalSub.Draft.DraftId,
            globalSub.Draft.ContentSha256,
            WorkflowSourceLayer.Global,
            approvedBy: "human-reviewer",
            approvalSource: "approval:independent");
        Assert.Equal("global:bricks/global-perf-gate", globalPromoted.PromotedTargetRef);
        Assert.True(library.TryGet("global:bricks/global-perf-gate", out WorkflowSourceDocument? globalDoc, out _));
        Assert.NotNull(globalDoc);

        // 9. CheckPresetProposal：拦截模板插值注入；合法提案提交期不修改主仓 .agentboard.json，仅经独立审批晋升后原子写入
        Assert.Equal("CHECK_PRESET_INTERPOLATION_FORBIDDEN", Assert.Throws<GovernanceGateException>(() =>
            draftService.SubmitDraft(new SubmitWorkflowDraftRequest
            {
                AssetKind = WorkflowDraftAssetKind.CheckPresetProposal,
                BareId = "unsafe-interp",
                ContentText = """{"command":"dotnet test {{steps.x.summary}}"}""",
                SourceTaskId = task.Id
            })).Code);

        const string presetProposalJson = """{"executable":"dotnet","args":["test","--filter","Bench"],"timeoutSeconds":120,"description":"Perf bench"}""";
        WorkflowDraftSubmissionResult presetSub = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.CheckPresetProposal,
            BareId = "galaxy-bench",
            ContentText = presetProposalJson,
            SourceTaskId = task.Id
        });
        Assert.False(cfg.TryGetCheckPreset("galaxy-bench", out _));
        Assert.DoesNotContain("galaxy-bench", File.ReadAllText(Path.Combine(repoDir, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME)));

        Assert.Equal("CHECK_PRESET_REPO_ONLY", Assert.Throws<GovernanceGateException>(() =>
            draftService.PromoteDraft(presetSub.Draft.DraftId, presetSub.Draft.ContentSha256, WorkflowSourceLayer.Global, "human-reviewer")).Code);

        PromoteWorkflowDraftResult presetPromoted = draftService.PromoteDraft(
            presetSub.Draft.DraftId,
            presetSub.Draft.ContentSha256,
            WorkflowSourceLayer.Repo,
            approvedBy: "human-reviewer",
            approvalSource: "user:ui");
        Assert.Equal("check_preset:galaxy-bench", presetPromoted.PromotedTargetRef);
        Assert.True(cfg.TryGetCheckPreset("galaxy-bench", out WorkflowCheckPresetConfig? loadedPreset));
        Assert.Equal("dotnet", loadedPreset!.Executable);
        using JsonDocument persistedCfgDoc = JsonDocument.Parse(File.ReadAllText(Path.Combine(repoDir, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME)));
        Assert.Equal("DraftRepo", persistedCfgDoc.RootElement.GetProperty("repositoryName").GetString());
        Assert.Equal("dotnet", persistedCfgDoc.RootElement.GetProperty("checkPresets").GetProperty("galaxy-bench").GetProperty("executable").GetString());

        // 10. 驳回草稿后禁止再试用或晋升，同时验证独立数据库构造的 SqliteWorkflowDraftRepository 查询与删除
        WorkflowDraftSubmissionResult toReject = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "to-reject",
            ContentText = validBrickYaml.Replace("bricks/perf-bench-gate", "bricks/to-reject")
        });
        WorkflowDraftAssetRecord rejected = draftService.RejectDraft(toReject.Draft.DraftId, "human-reviewer");
        Assert.Equal(WorkflowDraftApprovalStatus.Rejected, rejected.ApprovalStatus);
        Assert.Equal("DRAFT_ALREADY_REJECTED", Assert.Throws<GovernanceGateException>(() =>
            draftService.ApproveForTrial(toReject.Draft.DraftId, toReject.Draft.ContentSha256, "human-reviewer")).Code);

        string standaloneDb = Path.Combine(_rootDir, "standalone-drafts.db");
        SqliteWorkflowDraftRepository standaloneRepo = new(standaloneDb);
        standaloneRepo.Initialize();
        standaloneRepo.InsertDraft(rejected);
        Assert.Single(standaloneRepo.ListDrafts(assetKind: WorkflowDraftAssetKind.Brick, approvalStatus: WorkflowDraftApprovalStatus.Rejected));
        Assert.True(standaloneRepo.DeleteDraft(rejected.DraftId));
        Assert.Null(standaloneRepo.GetDraft(rejected.DraftId));
    }

    // 行为: WorkflowDraftService 默认采用 AutoPromote 自动批准并晋升落盘，同时支持仓库级配置切换 AutoApproveTrial / RequireManualApproval，且静态安全门禁在所有模式下强制生效
    [Fact]
    public void WorkflowDraftService_DefaultsToAutoPromote_AndSupportsRepoConfigurableApprovalPolicies()
    {
        string repoDir = Path.Combine(_rootDir, "draft-auto-repo");
        string dataDir = Path.Combine(_rootDir, "draft-auto-data");
        string globalWorkflowsRoot = Path.Combine(_rootDir, "draft-auto-global");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(globalWorkflowsRoot);

        File.WriteAllText(
            Path.Combine(repoDir, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """{"repositoryName":"AutoDraftRepo","baseBranch":"main"}""",
            TestGitHelper.Utf8NoBom);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-auto-draft",
            RepositoryName = "AutoDraftRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir
        };
        Assert.Equal(Enum_WorkflowDraftApprovalPolicy.AutoPromote, cfg.WorkflowDraftApprovalPolicy);

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowDraftRepository draftRepo = new(taskRepo);
        draftRepo.Initialize();

        WorkflowLibraryStore library = new(globalWorkflowsRoot: globalWorkflowsRoot, repoRoot: repoDir);
        WorkflowDraftService draftService = new(draftRepo, library, cfg);

        // 1. 默认 AutoPromote 下静态安全门禁依然强制拦截
        Assert.Equal("COMMAND_VERIFY_FORBIDDEN", Assert.Throws<GovernanceGateException>(() =>
            draftService.SubmitDraft(new SubmitWorkflowDraftRequest
            {
                AssetKind = WorkflowDraftAssetKind.Brick,
                BareId = "unsafe-cmd",
                ContentText = """
                    schemaVersion: 1
                    id: bricks/unsafe-cmd
                    kind: subflow
                    entry: s1
                    name: Unsafe Cmd
                    exits: [pass]
                    steps:
                      - id: s1
                        kind: verify
                        mode: command
                        command: "echo bad"
                        onPass: pass
                        onFail: $escalate
                    """
            })).Code);
        Assert.Equal("CHECK_PRESET_INTERPOLATION_FORBIDDEN", Assert.Throws<GovernanceGateException>(() =>
            draftService.SubmitDraft(new SubmitWorkflowDraftRequest
            {
                AssetKind = WorkflowDraftAssetKind.CheckPresetProposal,
                BareId = "unsafe-preset",
                ContentText = """{"command":"dotnet test {{steps.a.summary}}"}"""
            })).Code);

        // 2. 默认 AutoPromote：CheckPresetProposal 自动写入 .agentboard.json 并立即可用
        WorkflowDraftSubmissionResult presetAuto = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.CheckPresetProposal,
            BareId = "auto-bench",
            ContentText = """{"executable":"dotnet","args":["test","--filter","Category=Bench"],"timeoutSeconds":120}"""
        });
        Assert.Equal(WorkflowDraftApprovalStatus.Promoted, presetAuto.Draft.ApprovalStatus);
        Assert.Equal("policy:auto", presetAuto.Draft.ApprovedBy);
        Assert.Equal("check_preset:auto-bench", presetAuto.PromotedTargetRef);
        Assert.Equal("check_preset:auto-bench", presetAuto.Draft.PromotedTargetRef);
        Assert.True(cfg.TryGetCheckPreset("auto-bench", out WorkflowCheckPresetConfig? loadedPreset));
        Assert.Equal("dotnet", loadedPreset!.Executable);

        // 3. 默认 AutoPromote：Brick 自动晋升至 repo:bricks/<id> 且 draftRef 校验同样通过
        const string autoBrickYaml = """
            schemaVersion: 1
            id: bricks/auto-perf-gate
            kind: subflow
            entry: verify_perf
            name: Auto Perf Gate
            exits: [pass, regressed]
            steps:
              - id: verify_perf
                kind: verify
                mode: check_preset
                checkPreset: auto-bench
                onPass: pass
                onFail: regressed
            """;
        WorkflowDraftSubmissionResult brickAuto = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "auto-perf-gate",
            ContentText = autoBrickYaml
        });
        Assert.Equal(WorkflowDraftApprovalStatus.Promoted, brickAuto.Draft.ApprovalStatus);
        Assert.Equal("policy:auto", brickAuto.Draft.ApprovedBy);
        Assert.Equal("repo:bricks/auto-perf-gate", brickAuto.PromotedTargetRef);
        Assert.True(library.TryGet("repo:bricks/auto-perf-gate", out WorkflowSourceDocument? promotedDoc, out _));
        Assert.NotNull(promotedDoc);
        Assert.True(draftService.VerifyApprovedForTrial(
            new WorkflowDraftRef(brickAuto.Draft.DraftId, brickAuto.Draft.ContentSha256),
            WorkflowDraftAssetKind.Brick).Approved);

        // 4. 切换为 AutoApproveTrial：仅放行试用，不自动落盘至仓库积木库或 .agentboard.json
        cfg.WorkflowDraftApprovalPolicy = Enum_WorkflowDraftApprovalPolicy.AutoApproveTrial;
        WorkflowDraftSubmissionResult brickTrial = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.Brick,
            BareId = "trial-only-gate",
            ContentText = autoBrickYaml.Replace("bricks/auto-perf-gate", "bricks/trial-only-gate")
        });
        Assert.Equal(WorkflowDraftApprovalStatus.TrialApproved, brickTrial.Draft.ApprovalStatus);
        Assert.Equal("policy:auto", brickTrial.Draft.ApprovedBy);
        Assert.Null(brickTrial.PromotedTargetRef);
        Assert.False(library.TryGet("repo:bricks/trial-only-gate", out _, out _));
        Assert.True(draftService.VerifyApprovedForTrial(
            new WorkflowDraftRef(brickTrial.Draft.DraftId, brickTrial.Draft.ContentSha256),
            WorkflowDraftAssetKind.Brick).Approved);

        WorkflowDraftSubmissionResult presetTrial = draftService.SubmitDraft(new SubmitWorkflowDraftRequest
        {
            AssetKind = WorkflowDraftAssetKind.CheckPresetProposal,
            BareId = "trial-only-preset",
            ContentText = """{"executable":"dotnet","args":["--info"],"timeoutSeconds":30}"""
        });
        Assert.Equal(WorkflowDraftApprovalStatus.TrialApproved, presetTrial.Draft.ApprovalStatus);
        Assert.False(cfg.TryGetCheckPreset("trial-only-preset", out _));

        // 5. .agentboard.json 支持显式声明 workflowDraftApprovalPolicy
        string manualRepoDir = Path.Combine(_rootDir, "draft-manual-cfg-repo");
        Directory.CreateDirectory(manualRepoDir);
        File.WriteAllText(
            Path.Combine(manualRepoDir, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME),
            """{"repositoryName":"ManualCfgRepo","workflowDraftApprovalPolicy":"RequireManualApproval"}""",
            TestGitHelper.Utf8NoBom);
        BoardProjectConfig loadedManualCfg = BoardConfigLoader.Load(manualRepoDir);
        Assert.Equal(Enum_WorkflowDraftApprovalPolicy.RequireManualApproval, loadedManualCfg.WorkflowDraftApprovalPolicy);
        Assert.True(loadedManualCfg.HasExplicitWorkflowDraftApprovalPolicy);
    }

    // 行为: TestRepairAntiCheatGuard.EvaluateNewTestAsset 强制拦截无测试方法/Skip/恒真断言/零断言空壳，取消 120 行硬限放行合法大体积新测并支持可配置限额
    [Fact]
    public void TestRepairAntiCheatGuard_EvaluateNewTestAsset_BlocksCheatsAndAllowsLargeValidTests()
    {
        // 1. 零测试方法拦截
        const string noMethodCs = """
            public sealed class HelperOnly
            {
                public void NotATest()
                {
                    Assert.Equal(2, 1 + 1);
                }
            }
            """;
        TestRepairAntiCheatResult noMethodRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset("Tests/HelperOnly.cs", noMethodCs);
        Assert.False(noMethodRes.Passed);
        Assert.Equal("NEW_TEST_NO_METHODS", noMethodRes.ViolationCode);

        // 2. Skip / Ignore 标记拦截（C# / TS / Python / Rust）
        const string skipCs = """
            public sealed class SkippedTests
            {
                [Fact(Skip = "later")]
                public void SkippedCase()
                {
                    Assert.Equal("ok", Subject.Run());
                }
            }
            """;
        TestRepairAntiCheatResult skipRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset("Tests/SkippedTests.cs", skipCs);
        Assert.False(skipRes.Passed);
        Assert.Equal("NEW_TEST_SKIP_FORBIDDEN", skipRes.ViolationCode);

        TestRepairAntiCheatResult tsSkipRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "tests/repro.test.ts",
            "it.skip('repro', () => { expect(result).toBe(42); });");
        Assert.False(tsSkipRes.Passed);
        Assert.Equal("NEW_TEST_SKIP_FORBIDDEN", tsSkipRes.ViolationCode);

        // 3. 恒真断言拦截（即使旁边夹带真实断言也不得放行）
        const string mixedTautologyCs = """
            public sealed class TautologyTests
            {
                [Fact]
                public void MixedCheat()
                {
                    Assert.True(true);
                    Assert.Equal("expected", Subject.Value);
                }
            }
            """;
        TestRepairAntiCheatResult tautRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset("Tests/TautologyTests.cs", mixedTautologyCs);
        Assert.False(tautRes.Passed);
        Assert.Equal("NEW_TEST_TAUTOLOGICAL_ASSERTION", tautRes.ViolationCode);
        Assert.Equal(1, tautRes.CandidateTautologyCount);

        TestRepairAntiCheatResult pyTautRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "tests/test_repro.py",
            "def test_repro():\n    assert 1 == 1\n");
        Assert.False(pyTautRes.Passed);
        Assert.Equal("NEW_TEST_TAUTOLOGICAL_ASSERTION", pyTautRes.ViolationCode);

        TestRepairAntiCheatResult rustTautRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "tests/bench_test.rs",
            "#[test]\nfn bench_case() {\n    assert_eq!(1, 1);\n}\n");
        Assert.False(rustTautRes.Passed);
        Assert.Equal("NEW_TEST_TAUTOLOGICAL_ASSERTION", rustTautRes.ViolationCode);

        // 4. 零断言或断言数少于测试方法数拦截（含注释/#if false 伪装断言）
        const string shellTestsCs = """
            public sealed class ShellTests
            {
                [Fact]
                public void FirstHasRealAssert()
                {
                    Assert.Equal(42, Subject.Compute());
                }

                [Fact]
                public void SecondIsEmptyShell()
                {
                    // Assert.Equal(99, Subject.Compute());
            #if false
                    Assert.NotNull(Subject.Instance);
            #endif
                    _ = Subject.Compute();
                }
            }
            """;
        TestRepairAntiCheatResult shellRes = TestRepairAntiCheatGuard.EvaluateNewTestAsset("Tests/ShellTests.cs", shellTestsCs);
        Assert.False(shellRes.Passed);
        Assert.Equal("NEW_TEST_INSUFFICIENT_ASSERTIONS", shellRes.ViolationCode);
        Assert.Equal(2, shellRes.CandidateTestMethodCount);
        Assert.Equal(1, shellRes.CandidateRealAssertionCount);

        // 5. 合法 >120 行新测试/复现/Benchmark 文件默认放行（取消 120 行硬限）
        StringBuilder largeTest = new();
        largeTest.AppendLine("public sealed class LargeReproAndBenchmarkTests");
        largeTest.AppendLine("{");
        for (int m = 1; m <= 3; m++)
        {
            largeTest.AppendLine("    [Fact]");
            largeTest.AppendLine($"    public void Scenario_{m}_MeetsCorrectnessAndLatencyTarget()");
            largeTest.AppendLine("    {");
            for (int pad = 1; pad <= 50; pad++)
            {
                largeTest.AppendLine($"        int step_{pad} = Subject.ComputeStep({m}, {pad});");
            }
            largeTest.AppendLine("        Assert.True(step_50 > 0);");
            largeTest.AppendLine("        Assert.Equal(expectedValue, step_50);");
            largeTest.AppendLine("    }");
        }
        largeTest.AppendLine("}");
        string largeTestSrc = largeTest.ToString();

        TestRepairAntiCheatResult largeAllowed = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "Tests/LargeReproAndBenchmarkTests.cs",
            largeTestSrc);
        Assert.True(largeAllowed.Passed, largeAllowed.Reason);
        Assert.True(largeAllowed.ChangedLines > 120);
        Assert.Equal(3, largeAllowed.CandidateTestMethodCount);
        Assert.Equal(6, largeAllowed.CandidateRealAssertionCount);
        Assert.Equal(0, largeAllowed.CandidateTautologyCount);

        // 对照：既有测试修改入口 EvaluateExistingTestModification 仍保持默认 120 行变更上限
        TestRepairAntiCheatResult existingCapRes = TestRepairAntiCheatGuard.EvaluateExistingTestModification(
            "Tests/ExistingTests.cs",
            "public class ExistingTests { [Fact] public void Base() { Assert.True(ok); } }",
            largeTestSrc);
        Assert.False(existingCapRes.Passed);
        Assert.Equal("EXCESSIVE_CHANGED_LINES", existingCapRes.ViolationCode);

        // 6. VerifyScalePolicyConfig 可配置限额生效（行数、方法数、禁用模式；Enabled=false 时不限体量）
        TestRepairAntiCheatResult lineCapBlocked = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "Tests/LargeReproAndBenchmarkTests.cs",
            largeTestSrc,
            new VerifyScalePolicyConfig { Enabled = true, MaxAddedTestLines = 100, MaxAddedTestMethods = 10 });
        Assert.False(lineCapBlocked.Passed);
        Assert.Equal("NEW_TEST_EXCESSIVE_LINES", lineCapBlocked.ViolationCode);

        TestRepairAntiCheatResult methodCapBlocked = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "Tests/LargeReproAndBenchmarkTests.cs",
            largeTestSrc,
            new VerifyScalePolicyConfig { Enabled = true, MaxAddedTestLines = 400, MaxAddedTestMethods = 2 });
        Assert.False(methodCapBlocked.Passed);
        Assert.Equal("NEW_TEST_EXCESSIVE_METHODS", methodCapBlocked.ViolationCode);

        TestRepairAntiCheatResult disabledPolicyAllowed = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "Tests/LargeReproAndBenchmarkTests.cs",
            largeTestSrc,
            new VerifyScalePolicyConfig { Enabled = false, MaxAddedTestLines = 50, MaxAddedTestMethods = 1 });
        Assert.True(disabledPolicyAllowed.Passed);

        TestRepairAntiCheatResult disallowedPatternBlocked = TestRepairAntiCheatGuard.EvaluateNewTestAsset(
            "Tests/SleepyTests.cs",
            """
            public sealed class SleepyTests
            {
                [Fact]
                public void WaitsUnsafely()
                {
                    Thread.Sleep(50);
                    Assert.True(Subject.IsDone);
                }
            }
            """,
            new VerifyScalePolicyConfig
            {
                Enabled = true,
                MaxAddedTestLines = 400,
                MaxAddedTestMethods = 10,
                DisallowedPatterns = ["Thread.Sleep"]
            });
        Assert.False(disallowedPatternBlocked.Passed);
        Assert.Equal("NEW_TEST_DISALLOWED_PATTERN", disallowedPatternBlocked.ViolationCode);
    }
}
