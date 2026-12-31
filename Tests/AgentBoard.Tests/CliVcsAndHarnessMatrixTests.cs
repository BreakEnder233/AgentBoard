using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

/// <summary>
/// S4 矩阵验证测试：
/// 1) 5 大 Harness 两级只读沙箱（StrictNoNetwork / InteractiveCli）与环境变量透传；
/// 2) Paseo awaiting_permission 状态映射、codex InteractiveCli 跳过 --mode plan 与 logs assistant 摘要提取；
/// 3) FastScopeArbiter 在 Codex -s read-only 禁写文件时通过会话摘要 JSONL/Verdict 成功裁决；
/// 4) 6-VCS 模式（Git/SVN/Directory × Isolated/InPlaceBackup）PlanOnly 与 Workflow(read_only) 只读工作区零篡改强校验门禁；
/// 5) ServerHostCommandResolver 统一输出 agentboard wait 命令（已下线历史 --wait-* 路径）。
/// </summary>
public sealed class CliVcsAndHarnessMatrixTests : IDisposable
{
    private readonly string _tempRoot;

    public CliVcsAndHarnessMatrixTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-s4-matrix-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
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
            // 忽略临时目录句柄延迟释放
        }
    }

    // 行为: AgentBoard/Codex与ClaudeCode全模式统一FullAccess并按两级只读前置提示词及注入环境变量PATH
    [Fact]
    public async Task CliHarnesses_CodexAndClaudeCode_TwoTierReadOnlySandboxAndEnvironmentInjection()
    {
        // 1) Codex：None / StrictNoNetwork / InteractiveCli 均统一使用 workspace-write + network_access=true，并通过提示词约束只读
        CliHarnessProfile codexProfile = CliHarnessProfile.CreateCodexProfile();
        CliHarnessAdapter codexAdapter = new(codexProfile);

        IReadOnlyList<string> codexWrite = codexAdapter.BuildEffectiveLaunchTemplates(codexProfile.ArgumentTemplates, "gpt-5.4", Enum_ReadOnlyModeKind.None);
        IReadOnlyList<string> codexResume = codexAdapter.BuildEffectiveLaunchTemplates(codexProfile.ResumeArgumentTemplates, "gpt-5.4", Enum_ReadOnlyModeKind.None);
        IReadOnlyList<string> codexStrict = codexAdapter.BuildEffectiveLaunchTemplates(codexProfile.ArgumentTemplates, "gpt-5.4", Enum_ReadOnlyModeKind.StrictNoNetwork);
        IReadOnlyList<string> codexInteractive = codexAdapter.BuildEffectiveLaunchTemplates(codexProfile.ArgumentTemplates, "gpt-5.4", Enum_ReadOnlyModeKind.InteractiveCli);

        Assert.Contains("-s", codexWrite);
        Assert.Contains("workspace-write", codexWrite);
        Assert.Contains("sandbox_workspace_write.network_access=true", codexWrite);
        Assert.Contains("workspace-write", codexResume);
        Assert.Contains("sandbox_workspace_write.network_access=true", codexResume);

        Assert.Contains("-s", codexStrict);
        Assert.Contains("workspace-write", codexStrict);
        Assert.Contains("sandbox_workspace_write.network_access=true", codexStrict);
        Assert.DoesNotContain("read-only", codexStrict);

        Assert.Contains("workspace-write", codexInteractive);
        Assert.Contains("sandbox_workspace_write.network_access=true", codexInteractive);
        Assert.True(codexProfile.PrependInteractiveReadOnlyPromptNotice);
        Assert.True(codexProfile.PrependStrictReadOnlyPromptNotice);

        // 2) Claude Code：None / StrictNoNetwork / InteractiveCli 均统一使用 --allowedTools "Bash(agentboard *)"，并通过提示词约束只读
        CliHarnessProfile claudeProfile = CliHarnessProfile.CreateClaudeCodeProfile();
        CliHarnessAdapter claudeAdapter = new(claudeProfile);

        IReadOnlyList<string> claudeWrite = claudeAdapter.BuildEffectiveLaunchTemplates(claudeProfile.ArgumentTemplates, "sonnet", Enum_ReadOnlyModeKind.None);
        IReadOnlyList<string> claudeStrict = claudeAdapter.BuildEffectiveLaunchTemplates(claudeProfile.ArgumentTemplates, "sonnet", Enum_ReadOnlyModeKind.StrictNoNetwork);
        IReadOnlyList<string> claudeInteractive = claudeAdapter.BuildEffectiveLaunchTemplates(claudeProfile.ArgumentTemplates, "sonnet", Enum_ReadOnlyModeKind.InteractiveCli);

        Assert.Contains("--allowedTools", claudeWrite);
        Assert.Contains("Bash(agentboard *)", claudeWrite);

        Assert.Contains("--allowedTools", claudeStrict);
        Assert.Contains("Bash(agentboard *)", claudeStrict);
        Assert.DoesNotContain("dontAsk", claudeStrict);
        Assert.DoesNotContain("--disallowedTools", claudeStrict);
        Assert.DoesNotContain("plan", claudeStrict);

        Assert.Contains("--allowedTools", claudeInteractive);
        Assert.Contains("Bash(agentboard *)", claudeInteractive);
        Assert.DoesNotContain("dontAsk", claudeInteractive);
        Assert.DoesNotContain("--disallowedTools", claudeInteractive);
        Assert.DoesNotContain("plan", claudeInteractive);
        Assert.True(claudeProfile.PrependInteractiveReadOnlyPromptNotice);
        Assert.True(claudeProfile.PrependStrictReadOnlyPromptNotice);

        // 3) ApplyAgentBoardEnvironment 注入 AGENTBOARD_ROLE / TOOL_PROFILE / SESSION_ID / SERVER_URL 并在 PATH 前置 ~/.agentboard/bin
        ProcessStartInfo psi = new();
        CliHarnessAdapter.ApplyAgentBoardEnvironment(
            psi,
            taskId: 49,
            repositoryId: "repo-s4",
            toolProfile: AdapterConsts.TOOL_PROFILE_WORKER,
            sessionId: "sess-cli-49",
            serverUrl: "http://127.0.0.1:46321");

        Assert.Equal("49", psi.Environment[AdapterConsts.ENV_AGENTBOARD_TASK_ID]);
        Assert.Equal("repo-s4", psi.Environment[AdapterConsts.ENV_AGENTBOARD_REPO_ID]);
        Assert.Equal(AdapterConsts.TOOL_PROFILE_WORKER, psi.Environment[AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE]);
        Assert.Equal(AdapterConsts.TOOL_PROFILE_WORKER, psi.Environment[AdapterConsts.ENV_AGENTBOARD_ROLE]);
        Assert.Equal("sess-cli-49", psi.Environment[AdapterConsts.ENV_AGENTBOARD_SESSION_ID]);
        Assert.Equal("http://127.0.0.1:46321", psi.Environment[AdapterConsts.ENV_AGENTBOARD_SERVER_URL]);

        string? pathVal = psi.Environment.FirstOrDefault(kv => string.Equals(kv.Key, "PATH", StringComparison.OrdinalIgnoreCase)).Value;
        Assert.False(string.IsNullOrWhiteSpace(pathVal));
        string expectedBin = Path.Combine(UserBoardConfigStore.ResolveUserHomeDirectory(), "bin");
        Assert.StartsWith(expectedBin, pathVal!, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal);

        // 4) 使用轻量 .cmd/.sh 脚本验证真实子进程拉起（严禁冷启动 powershell.exe）在 InteractiveCli 下透传环境变量与只读提示前缀
        string captureFile = Path.Combine(_tempRoot, "codex-capture.txt");
        string stubExe = CreateLightweightCaptureScript("stub-codex", captureFile);
        CliHarnessProfile stubCodexProfile = CliHarnessProfile.CreateCodexProfile(executable: stubExe);
        CliHarnessAdapter realStubAdapter = new(stubCodexProfile, _tempRoot);
        TaskItem sampleTask = new() { Id = 49, Title = "MatrixTask", Model = "gpt-5.4" };

        AdapterLaunchResult launched = await realStubAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = sampleTask,
            SessionTitle = "[#49][Plan] MatrixTask",
            Prompt = "plan body",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _tempRoot,
            WorktreePath = _tempRoot,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
            RepositoryId = "repo-s4",
            ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
            ServerUrl = "http://127.0.0.1:49999"
        }, CancellationToken.None);

        string captured = await WaitForFileTextAsync(
            captureFile,
            TimeSpan.FromSeconds(25),
            realStubAdapter,
            launched.SessionId);
        Assert.Contains("ROLE=worker", captured, StringComparison.Ordinal);
        Assert.Contains("PROFILE=worker", captured, StringComparison.Ordinal);
        Assert.Contains($"SID={launched.SessionId}", captured, StringComparison.Ordinal);
        Assert.Contains("URL=http://127.0.0.1:49999", captured, StringComparison.Ordinal);
        Assert.Contains("workspace-write", captured, StringComparison.Ordinal);
        Assert.Contains("InteractiveCli", captured, StringComparison.Ordinal);

        // 4b) StrictNoNetwork 真实子进程拉起同样保持 workspace-write 并前置 [只读审查模式]
        string strictCaptureFile = Path.Combine(_tempRoot, "codex-strict-capture.txt");
        string strictStubExe = CreateLightweightCaptureScript("stub-codex-strict", strictCaptureFile);
        CliHarnessAdapter strictStubAdapter = new(CliHarnessProfile.CreateCodexProfile(executable: strictStubExe), _tempRoot);
        AdapterLaunchResult strictLaunched = await strictStubAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = sampleTask,
            SessionTitle = "[#49][Audit] MatrixTask",
            Prompt = "audit body",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _tempRoot,
            WorktreePath = _tempRoot,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.StrictNoNetwork,
            RepositoryId = "repo-s4",
            ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
            ServerUrl = "http://127.0.0.1:49999"
        }, CancellationToken.None);
        string strictCaptured = await WaitForFileTextAsync(
            strictCaptureFile,
            TimeSpan.FromSeconds(25),
            strictStubAdapter,
            strictLaunched.SessionId);
        Assert.Contains("workspace-write", strictCaptured, StringComparison.Ordinal);
        Assert.DoesNotContain("read-only", strictCaptured, StringComparison.Ordinal);
        Assert.Contains("[只读审查模式]", strictCaptured, StringComparison.Ordinal);
    }

    // 行为: AgentBoard/Paseo透传AGENTBOARD环境变量、只读两级统一使用full-access+工单工作区+提示词约束、awaiting_permission映射Running且终态经paseo logs提取assistant摘要
    [Fact]
    public async Task PaseoHarness_EnvPassthrough_CodexInteractiveReadOnly_AwaitingPermissionAndLogsSummary()
    {
        CapturingPaseoRunner runner = new();
        PaseoHarnessAdapter adapter = new(runner, _tempRoot);
        TaskItem task = new() { Id = 55, Title = "Paseo两级只读", Model = "codex/gpt-5.4" };

        // 1) provider == codex + InteractiveCli -> 使用 --mode full-access + --workspace，追加 [只读模式（InteractiveCli）] 并透传 --env AGENTBOARD_*
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"workspaceId":"wks_task_55"}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"agentId":"ag_codex_plan"}""", string.Empty));
        AdapterLaunchResult resCodexInteractive = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = task,
            SessionTitle = "[#55][Plan] CodexInteractive",
            Prompt = "制定方案",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _tempRoot,
            WorktreePath = _tempRoot,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
            RepositoryId = "repo-paseo",
            ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
            ServerUrl = "http://127.0.0.1:46321"
        }, CancellationToken.None);

        Assert.Equal("ag_codex_plan", resCodexInteractive.SessionId);
        IReadOnlyList<string> interactiveArgs = runner.Invocations.Last(inv => inv[0] == "run");
        int interactiveModeIdx = interactiveArgs.ToList().IndexOf("--mode");
        Assert.True(interactiveModeIdx >= 0 && interactiveArgs[interactiveModeIdx + 1] == AdapterConsts.PASEO_DEFAULT_MODE);
        Assert.DoesNotContain(AdapterConsts.PASEO_READ_ONLY_MODE, interactiveArgs);
        Assert.Contains("--workspace", interactiveArgs);
        Assert.Contains("wks_task_55", interactiveArgs);
        Assert.Contains("AGENTBOARD_TASK_ID=55", interactiveArgs);
        Assert.Contains("AGENTBOARD_REPO_ID=repo-paseo", interactiveArgs);
        Assert.Contains("AGENTBOARD_ROLE=worker", interactiveArgs);
        Assert.Contains("AGENTBOARD_TOOL_PROFILE=worker", interactiveArgs);
        Assert.Contains("AGENTBOARD_SERVER_URL=http://127.0.0.1:46321", interactiveArgs);
        Assert.Contains("read_only_kind=interactive_cli", interactiveArgs);
        Assert.Contains("[只读模式（InteractiveCli）]", interactiveArgs[^1]);

        // 2) provider == codex + StrictNoNetwork -> 同样使用 --mode full-access + --workspace，并前置 [只读审查模式]
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"workspaceId":"wks_task_55_strict"}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"agentId":"ag_codex_strict"}""", string.Empty));
        await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = task,
            SessionTitle = "[#55][DiffReview]",
            Prompt = "审查 diff",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = _tempRoot,
            WorktreePath = _tempRoot,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.StrictNoNetwork,
            RepositoryId = "repo-paseo"
        }, CancellationToken.None);

        IReadOnlyList<string> strictArgs = runner.Invocations.Last(inv => inv[0] == "run");
        int modeIdx = strictArgs.ToList().IndexOf("--mode");
        Assert.True(modeIdx >= 0 && strictArgs[modeIdx + 1] == AdapterConsts.PASEO_DEFAULT_MODE);
        Assert.DoesNotContain(AdapterConsts.PASEO_READ_ONLY_MODE, strictArgs);
        Assert.Contains("--workspace", strictArgs);
        Assert.Contains("wks_task_55_strict", strictArgs);
        Assert.Contains("read_only=true", strictArgs);
        Assert.Contains("read_only_kind=strict_no_network", strictArgs);
        Assert.Contains("[只读审查模式]", strictArgs[^1]);

        // 3) awaiting_permission / permission 映射为 Running，不再误判为已完成 Idle
        Assert.Equal(Enum_SessionRunState.Running, PaseoHarnessAdapter.MapAgentStatus("awaiting_permission"));
        Assert.Equal(Enum_SessionRunState.Running, PaseoHarnessAdapter.MapAgentStatus("permission"));
        Assert.Equal(Enum_SessionRunState.Idle, PaseoHarnessAdapter.MapAgentStatus("idle"));

        // 4) 会话进入 Idle 时经 paseo logs <sessionId> --json 提取最后一条 assistant 文本填入 Summary 供 ReviewVerdictJsonParser 解析
        runner.Enqueue(new PaseoCliResult(0, """{"agent":{"status":"idle","title":"[#55][DiffReview]"}}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """
            {"entries":[
              {"role":"user","text":"review"},
              {"role":"assistant","text":"first draft"},
              {"role":"assistant","content":[{"type":"text","text":"```json\n{\"verdict\":\"Passed\",\"summary\":\"paseo log verdict ok\",\"findings\":[]}\n```"}]}
            ]}
            """, string.Empty));

        AdapterSessionStatus status = await adapter.GetSessionStatusAsync("ag_codex_strict", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Idle, status.RunState);
        Assert.True(ReviewVerdictJsonParser.TryLoadFromFileOrSummary(null, status.Summary, out ParsedReviewVerdict parsed));
        Assert.Equal(Enum_ReviewVerdict.Passed, parsed.Verdict);
        Assert.Equal("paseo log verdict ok", parsed.Summary);
    }

    // 行为: AgentBoard/FastScopeArbiter在Codex只读沙箱禁写文件时从会话输出JSONL与Verdict摘要兜底解析并完成裁决
    [Fact]
    public async Task FastScopeArbiter_ParsesDecisionFromSummary_WhenReadOnlySandboxBlocksFileWrite()
    {
        string repoDir = Path.Combine(_tempRoot, "arbiter-ro-repo");
        Directory.CreateDirectory(repoDir);
        string dbPath = Path.Combine(_tempRoot, "arbiter-ro.db");

        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-arbiter-ro",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempRoot, "arbiter-ro-data"),
            AllowAgentSelfExpandScope = false,
            AllowGuardedTestAutoExpand = false,
            EnableFastScopeArbiter = true,
            FastScopeArbiterTimeoutSeconds = 5,
            DefaultAdapter = "designer",
            UserModelTiers = new UserModelTiersConfig
            {
                Flash = new UserModelTierConfig { AdapterName = "codex-ro", Model = "gpt-5.4-mini" }
            }
        };

        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier, msg);
        TaskBoardService board = new(taskRepo, cfg, notifier, null, null, msg, new BoardRuntimeController(cfg, notifier), null, att, storage, gov);

        SummaryOnlyArbiterAdapter codexRoAdapter = new("codex-ro")
        {
            SummaryToReturn = """{"type":"item.completed","item":{"text":"{\"decision\":\"approve\",\"reason\":\"Codex -s read-only stdout verdict\"}"}}"""
        };
        SummaryOnlyArbiterAdapter designerAdapter = new("designer");
        ParentEscalationCoordinator escalation = new(
            board,
            new HarnessAdapterRegistry([codexRoAdapter, designerAdapter]),
            new CollaborationWaitHub(board, msg, notifier),
            new SessionWakeHub(notifier),
            NullLogger<ParentEscalationCoordinator>.Instance,
            msg,
            gov,
            storage);

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "父单", AdapterName = "designer", PublishImmediately = true });
        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "子单",
            ParentTaskId = parent.Id,
            AllowedScopes = ["Src/A.cs"],
            PublishImmediately = true
        });
        var (rev, autoApproved, _) = gov.RequestExpandScope(child.Id, ["Src/B.cs"], "辅助方法");
        Assert.False(autoApproved);

        bool handled = await escalation.TryWakeParentDesignerAsync(new ParentEscalationEvent
        {
            ParentTaskId = parent.Id,
            ChildTaskId = child.Id,
            ChildTaskTitle = child.Title,
            EscalationKind = "ScopeExpandPending",
            PendingScopeRevisionId = rev.Id,
            RequestedPaths = ["Src/B.cs"],
            Reason = "辅助方法"
        }, CancellationToken.None);

        Assert.True(handled);
        Assert.Empty(designerAdapter.Launches);
        AdapterLaunchRequest req = Assert.Single(codexRoAdapter.Launches);
        Assert.Equal(Enum_ReadOnlyModeKind.StrictNoNetwork, req.ReadOnlyModeKind);
        Assert.Equal(Enum_ScopeRevisionStatus.Approved, govRepo.GetScopeRevisions(child.Id).Single(r => r.Id == rev.Id).Status);

        // 同时验证 ReviewVerdictJsonParser 兜底格式（{"verdict":"NeedsChanges","summary":"..."}）也可映射为 reject
        Assert.True(ParentEscalationCoordinator.TryParseArbiterDecision(
            Path.Combine(_tempRoot, "missing.json"),
            """{"verdict":"NeedsChanges","summary":"存在边界冲突"}""",
            out string? mappedDecision,
            out string? mappedReason));
        Assert.Equal("reject", mappedDecision);
        Assert.Equal("存在边界冲突", mappedReason);
    }

    // 行为: AgentBoard/6大VCS与隔离模式组合下PlanOnly与Workflow只读步骤启用工作区树指纹零篡改强校验门禁
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task SixVcsModes_ReadOnlyWorkspaceZeroTamperGate_BlocksMutatedPlanSubmitAndWorkflowAdvance(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string caseDir = Path.Combine(_tempRoot, $"vcs-{vcsKind}-{isolationMode}");
        string repoDir = Path.Combine(caseDir, "repo");
        string dataDir = Path.Combine(caseDir, "data");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        Directory.CreateDirectory(dataDir);

        string sourceFile = Path.Combine(repoDir, "Src", "Feature.cs");
        await File.WriteAllTextAsync(sourceFile, "public class Feature { public int V => 1; }\n", Encoding.UTF8);

        if (vcsKind == Enum_VcsKind.Git)
        {
            Directory.CreateDirectory(Path.Combine(repoDir, ".git", "refs", "heads"));
            await File.WriteAllTextAsync(Path.Combine(repoDir, ".git", "HEAD"), "ref: refs/heads/main\n", Encoding.UTF8);
            await File.WriteAllTextAsync(Path.Combine(repoDir, ".git", "refs", "heads", "main"), "1111111111111111111111111111111111111111\n", Encoding.UTF8);
        }
        else if (vcsKind == Enum_VcsKind.Svn)
        {
            Directory.CreateDirectory(Path.Combine(repoDir, ".svn"));
            await File.WriteAllTextAsync(Path.Combine(repoDir, ".svn", "entries"), "12\n", Encoding.UTF8);
        }

        BoardProjectConfig cfg = new()
        {
            RepositoryId = $"repo-{vcsKind}-{isolationMode}",
            RepositoryName = "SixVcsRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode,
            EnforceReadOnlyInPlanOnly = true,
            DefaultAdapter = "fake-ro"
        };

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);

        // 1) PlanOnly 基线记录 -> 篡改源码后 MarkPlanSubmitted 必须拒绝 READ_ONLY_WORKSPACE_MUTATED
        TaskItem planTask = board.CreateTask(new CreateTaskRequest
        {
            Title = $"Plan-{vcsKind}-{isolationMode}",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        board.TryClaimNextQueuedTask(t => t.Id == planTask.Id);
        gov.RecordReadOnlyWorkspaceBaseline(planTask.Id, $"plan:{planTask.Id}", repoDir, vcsKind, isolationMode);

        // 篡改源码文件 + 新增未授权文件
        await File.WriteAllTextAsync(sourceFile, "public class Feature { public int V => 999; }\n", Encoding.UTF8);
        string rogueFile = Path.Combine(repoDir, "Src", "Rogue.cs");
        await File.WriteAllTextAsync(rogueFile, "// unauthorized\n", Encoding.UTF8);

        GovernanceGateException planEx = Assert.Throws<GovernanceGateException>(() =>
            board.MarkPlanSubmitted(planTask.Id, "提交方案", "plan.md", "# Plan", ["Src/Feature.cs"]));
        Assert.Equal("READ_ONLY_WORKSPACE_MUTATED", planEx.Code);
        Assert.Contains("Src/Feature.cs", planEx.OutOfScopeFiles);
        Assert.Contains("Src/Rogue.cs", planEx.OutOfScopeFiles);
        Assert.Equal(Enum_TaskStatus.Planning, board.GetTaskDetail(planTask.Id)!.Task.Status);

        // 还原源码文件（仅在工单存储空间保留 plan.md） -> 成功提交
        await File.WriteAllTextAsync(sourceFile, "public class Feature { public int V => 1; }\n", Encoding.UTF8);
        File.Delete(rogueFile);
        TaskItem submittedPlan = board.MarkPlanSubmitted(planTask.Id, "干净提交方案", "plan.md", "# Clean Plan", ["Src/Feature.cs"]);
        Assert.Equal(Enum_TaskStatus.PlanReady, submittedPlan.Status);

        // 2) Workflow(read_only) 步骤：记录基线 -> 篡改源码后 AdvanceFromAgentAsync 返回 READ_ONLY_WORKSPACE_MUTATED；还原后顺利推进
        SqliteWorkflowRunRepository wfRepo = new(taskRepo);
        wfRepo.Initialize();
        SummaryOnlyArbiterAdapter fakeAdapter = new("fake-ro");
        HarnessAdapterRegistry registry = new([fakeAdapter]);
        VcsCapabilities caps = (vcsKind switch
        {
            Enum_VcsKind.Svn => VcsCapabilities.SvnDefault,
            Enum_VcsKind.Directory => VcsCapabilities.DirectoryDefault,
            _ => VcsCapabilities.GitDefault
        }).WithIsolationMode(isolationMode, "matrix");
        StubReadOnlyVcsProvider vcsStub = new(caps);
        SessionWakeHub wakeHub = new(notifier);
        TaskExecutionCoordinator taskCoord = new(board, null, registry, wakeHub, NullLogger<TaskExecutionCoordinator>.Instance, vcsProvider: vcsStub, governanceService: gov);
        ProcessRunner procRunner = new();
        TaskDeliveryGateService gateService = new(board, vcsStub, gov, testQueueService: null, storageService: storage);
        WorkflowWaitHub wfWaitHub = new();
        AdapterPromptProfileResolver profileResolver = new(registry, board);
        WorkflowCoordinator wfCoord = new(
            board,
            wfRepo,
            vcsStub,
            registry,
            profileResolver,
            gateService,
            wfWaitHub,
            procRunner,
            Path.Combine(caseDir, "wf-global"),
            NullLogger<WorkflowCoordinator>.Instance,
            governanceService: gov,
            storageService: storage);
        wfCoord.AttachTaskCoordinator(taskCoord);

        TaskItem wfTask = board.CreateTask(new CreateTaskRequest
        {
            Title = $"WF-{vcsKind}-{isolationMode}",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:plan-review-implement",
            AdapterName = "fake-ro",
            PublishImmediately = true
        });
        TaskItem claimedWf = board.TryClaimNextQueuedTask(t => t.Id == wfTask.Id)!;
        WorkflowTaskOperationResult started = await wfCoord.DispatchClaimedWorkflowTaskAsync(claimedWf, CancellationToken.None);
        Assert.True(started.Succeeded, string.Join("; ", started.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
        Assert.NotNull(started.Run);
        AdapterLaunchRequest wfLaunch = Assert.Single(fakeAdapter.Launches);
        Assert.Equal(Enum_ReadOnlyModeKind.InteractiveCli, wfLaunch.ReadOnlyModeKind);
        Assert.Contains("agentboard wf advance", wfLaunch.Prompt);
        Assert.DoesNotContain("board_workflow_run", wfLaunch.Prompt);

        // 篡改源码文件 -> WorkflowCoordinator 拒绝推进
        await File.WriteAllTextAsync(sourceFile, "public class Feature { public int V => 777; }\n", Encoding.UTF8);
        WorkflowTaskOperationResult blockedAdvance = await wfCoord.AdvanceFromAgentAsync(
            started.Run!.RunId,
            new WorkflowAdvanceRequest
            {
                StepToken = started.Run.CurrentStepToken!,
                Summary = "尝试篡改后推进"
            },
            CancellationToken.None);
        Assert.False(blockedAdvance.Succeeded);
        Assert.Contains(blockedAdvance.Diagnostics, d => d.Code == "READ_ONLY_WORKSPACE_MUTATED");

        // 还原源码 -> 允许正常推进
        await File.WriteAllTextAsync(sourceFile, "public class Feature { public int V => 1; }\n", Encoding.UTF8);
        storage.WriteTextDocument(wfTask.Id, "plan.md", "# Workflow Plan\n", "plan");
        WorkflowTaskOperationResult okAdvance = await wfCoord.AdvanceFromAgentAsync(
            started.Run.RunId,
            new WorkflowAdvanceRequest
            {
                StepToken = started.Run.CurrentStepToken!,
                Summary = "干净只读推进",
                ArtifactPath = "plan.md"
            },
            CancellationToken.None);
        Assert.True(okAdvance.Succeeded, string.Join("; ", okAdvance.Diagnostics.Select(d => $"{d.Code}:{d.Message}")));
    }

    // 行为: AgentBoard/RemoteBridge载荷透传两级只读与角色信息、AdapterLaunchRequest向后兼容映射及ServerHostCommandResolver双轨wait命令
    [Fact]
    public async Task RemoteBridgePayload_LaunchRequestCompatibility_AndServerHostWaitCommand()
    {
        // 1) AdapterLaunchRequest 向后兼容映射
        TaskItem t = new() { Id = 1, Title = "Compat" };
        AdapterLaunchRequest legacyTrue = new() { Task = t, SessionTitle = "s", Prompt = "p", ExecutionMode = Enum_ExecutionMode.PlanOnly, ReadOnlyMode = true };
        Assert.Equal(Enum_ReadOnlyModeKind.StrictNoNetwork, legacyTrue.ReadOnlyModeKind);
        Assert.True(legacyTrue.ReadOnlyMode);

        AdapterLaunchRequest explicitInteractive = new() { Task = t, SessionTitle = "s", Prompt = "p", ExecutionMode = Enum_ExecutionMode.PlanOnly, ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli };
        Assert.True(explicitInteractive.ReadOnlyMode);
        Assert.Equal(Enum_ReadOnlyModeKind.InteractiveCli, explicitInteractive.ReadOnlyModeKind);

        // 2) 5 大 Harness SupportsPerSessionContextBinding 矩阵
        Assert.True(HarnessPromptProfile.Antigravity.SupportsPerSessionContextBinding);
        Assert.True(HarnessPromptProfile.Paseo.SupportsPerSessionContextBinding);
        Assert.True(HarnessPromptProfile.ClaudeCode.SupportsPerSessionContextBinding);
        Assert.True(HarnessPromptProfile.Codex.SupportsPerSessionContextBinding);
        Assert.False(HarnessPromptProfile.RemoteBridge.SupportsPerSessionContextBinding);
        Assert.False(HarnessPromptProfile.Generic.SupportsPerSessionContextBinding);

        // 3) RemoteBridge 载荷包含 readOnlyModeKind / role / repositoryId / serverUrl
        string? capturedBody = null;
        using HttpClient httpClient = new(new StubHttpHandler(body => capturedBody = body));
        RemoteBridgeHarnessAdapter bridge = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "dsh-test",
                DisplayName = "DSH Test",
                BaseUrl = "http://127.0.0.1:49876"
            },
            new StubHttpClientFactory(httpClient));
        await bridge.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = t,
            SessionTitle = "[#1][Plan] DSH",
            Prompt = "plan",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli,
            RepositoryId = "repo-dsh",
            ToolProfile = AdapterConsts.TOOL_PROFILE_WORKER,
            ServerUrl = "http://127.0.0.1:46321"
        }, CancellationToken.None);

        Assert.NotNull(capturedBody);
        using JsonDocument bodyDoc = JsonDocument.Parse(capturedBody!);
        Assert.True(bodyDoc.RootElement.GetProperty("readOnlyMode").GetBoolean());
        Assert.Equal("InteractiveCli", bodyDoc.RootElement.GetProperty("readOnlyModeKind").GetString());
        Assert.Equal("repo-dsh", bodyDoc.RootElement.GetProperty("repositoryId").GetString());
        Assert.Equal("worker", bodyDoc.RootElement.GetProperty("role").GetString());
        Assert.Equal("http://127.0.0.1:46321", bodyDoc.RootElement.GetProperty("serverUrl").GetString());

        // 4) ServerHostCommandResolver 统一输出 agentboard wait ... CLI 路径（已下线历史 --wait-* 兼容分支）
        string cliTestWait = ServerHostCommandResolver.FormatWaitCommand("test", ["run-99"], "http://127.0.0.1:46321", "repo-1");
        Assert.Equal("agentboard wait test run-99 --repo repo-1 --server http://127.0.0.1:46321", cliTestWait);

        string cliWfWait = ServerHostCommandResolver.FormatWaitCommand("wf-step", ["wft_1", "exec_2"], "http://127.0.0.1:46321", "repo-1");
        Assert.Equal("agentboard wait wf-step wft_1 exec_2 --repo repo-1 --server http://127.0.0.1:46321", cliWfWait);

        string cliCollabWait = ServerHostCommandResolver.FormatWaitCommand("collab", ["42"], "http://127.0.0.1:46321", "repo-1");
        Assert.Equal("agentboard wait collab 42 --repo repo-1 --server http://127.0.0.1:46321", cliCollabWait);

        string cliMergeWait = ServerHostCommandResolver.FormatWaitCommand("merge", ["42"], "http://127.0.0.1:46321", "repo-1");
        Assert.Equal("agentboard wait merge 42 --repo repo-1 --server http://127.0.0.1:46321", cliMergeWait);

        string cliTaskWait = ServerHostCommandResolver.FormatWaitCommand("task", ["42"], "http://127.0.0.1:46321", "repo-1");
        Assert.Equal("agentboard wait task 42 --repo repo-1 --server http://127.0.0.1:46321", cliTaskWait);
        Assert.DoesNotContain("--wait-", cliTestWait, StringComparison.Ordinal);
        Assert.DoesNotContain("--wait-", cliWfWait, StringComparison.Ordinal);
    }

    private string CreateLightweightCaptureScript(string name, string captureFile) =>
        TestCliStubHelper.CreateAtomicCaptureScript(_tempRoot, name, captureFile);

    private static Task<string> WaitForFileTextAsync(
        string filePath,
        TimeSpan timeout,
        CliHarnessAdapter? adapter = null,
        string? sessionId = null) =>
        TestCliStubHelper.WaitForCaptureFileAsync(filePath, timeout, adapter, sessionId);

    private sealed class CapturingPaseoRunner : IPaseoCliRunner
    {
        private readonly Queue<PaseoCliResult> _queue = new();
        public List<IReadOnlyList<string>> Invocations { get; } = [];
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";

        public void Enqueue(PaseoCliResult result) => _queue.Enqueue(result);

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            Invocations.Add(arguments.ToList());
            return Task.FromResult(_queue.Count > 0 ? _queue.Dequeue() : new PaseoCliResult(0, "{}", string.Empty));
        }
    }

    private sealed class SummaryOnlyArbiterAdapter(string name) : IHarnessAdapter
    {
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public string SummaryToReturn { get; set; } = string.Empty;
        public List<AdapterLaunchRequest> Launches { get; } = [];
        public HarnessCapabilities Capabilities { get; } = new()
        {
            DisplayName = name,
            PromptProfile = HarnessPromptProfile.Codex
        };

        public IReadOnlyList<AdapterModelOption> GetBuiltInModels() => [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            Launches.Add(request);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"{Name}-sess-{Launches.Count}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Exited,
                Summary = SummaryToReturn
            });

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
            => Task.FromResult(false);

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> MarkSessionMergedAsync(string sessionId, long taskId, string? currentTitle, string mergedCommitHash, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    // 行为: AgentBoard/只读工作区基线忽略嵌套构建产物并解析packed-refs且主干合法合入后可安全刷新基线
    [Fact]
    public void ReadOnlyBaseline_IgnoresNestedBuildDirs_HandlesPackedRefs_AndRefreshesOnMainMerge()
    {
        string repoDir = Path.Combine(_tempRoot, "ro-nested-packed");
        string dataDir = Path.Combine(_tempRoot, "ro-nested-packed-data");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(Path.Combine(repoDir, "Src", "App", "obj"));
        Directory.CreateDirectory(Path.Combine(repoDir, "McpAppUi", "node_modules", "pkg"));
        Directory.CreateDirectory(Path.Combine(repoDir, ".git"));
        File.WriteAllText(Path.Combine(repoDir, "Src", "App", "Program.cs"), "Console.WriteLine(1);");
        File.WriteAllText(Path.Combine(repoDir, ".git", "HEAD"), "ref: refs/heads/main\n");
        File.WriteAllText(Path.Combine(repoDir, ".git", "packed-refs"), "# pack-refs\n1111111111111111111111111111111111111111 refs/heads/main\n");

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-ro-nested",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };
        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier);

        ReadOnlyWorkspaceBaseline baseline = gov.RecordReadOnlyWorkspaceBaseline(10, "plan:10", repoDir);
        Assert.Contains("1111111111111111111111111111111111111111", baseline.GitHeadSignature, StringComparison.Ordinal);

        // 1) 嵌套 obj/ 与 node_modules/ 内文件变动不得误报 READ_ONLY_WORKSPACE_MUTATED
        File.WriteAllText(Path.Combine(repoDir, "Src", "App", "obj", "cache.tmp"), "build-noise");
        File.WriteAllText(Path.Combine(repoDir, "McpAppUi", "node_modules", "pkg", "index.js"), "module.exports={};");
        ReadOnlyWorkspaceVerificationResult noiseCheck = gov.VerifyReadOnlyWorkspaceUntampered(10, "plan:10", throwOnViolation: false);
        Assert.True(noiseCheck.Passed);

        // 2) packed-refs 发生未授权 HEAD 前进应被检出
        File.WriteAllText(Path.Combine(repoDir, ".git", "packed-refs"), "# pack-refs\n2222222222222222222222222222222222222222 refs/heads/main\n");
        ReadOnlyWorkspaceVerificationResult headMutated = gov.VerifyReadOnlyWorkspaceUntampered(10, "plan:10", throwOnViolation: false);
        Assert.False(headMutated.Passed);
        Assert.True(headMutated.GitHeadChanged);

        // 3) 合法合入主干后调用 RefreshSharedMainReadOnlyBaselines 刷新基线 -> 规划会话不误报
        File.WriteAllText(Path.Combine(repoDir, "Src", "App", "Program.cs"), "Console.WriteLine(2);");
        int refreshed = gov.RefreshSharedMainReadOnlyBaselines(repoDir);
        Assert.Equal(1, refreshed);
        Assert.True(gov.VerifyReadOnlyWorkspaceUntampered(10, "plan:10", throwOnViolation: false).Passed);

        // 4) 刷新后只读会话自身再改源码仍立即拦截
        File.WriteAllText(Path.Combine(repoDir, "Src", "App", "Program.cs"), "Console.WriteLine(999);");
        Assert.Throws<GovernanceGateException>(() => gov.EnsureReadOnlyWorkspaceUntampered(10, "plan:10"));
    }

    private sealed class StubReadOnlyVcsProvider(VcsCapabilities caps) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities { get; } = caps;

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("base-0001");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
            => throw new NotSupportedException("ReadOnly step must not allocate isolated workspace");

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase));

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base-0001", Fingerprint = "fp-base", IsClean = true });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "base-0001" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(false);
    }

    private sealed class StubHttpClientFactory(HttpClient client) : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => client;
    }

    // 行为: AgentBoard/PlanOnly默认以full-access模式拉起全5大Harness会话（含休眠续跑新会话）且不强制切换可写会话
    [Fact]
    public async Task PlanOnlyDefault_LaunchesFullAccessAcrossAllFiveHarnesses_AndHibernateResume()
    {
        // 1) 配置默认值与显式回退开关校验
        Assert.False(new BoardProjectConfig().EnforceReadOnlyInPlanOnly);

        string cfgDefaultDir = Path.Combine(_tempRoot, "cfg-default");
        Directory.CreateDirectory(cfgDefaultDir);
        File.WriteAllText(Path.Combine(cfgDefaultDir, ".agentboard.json"), """{"repositoryName":"DefaultPlanRepo"}""", Encoding.UTF8);
        Assert.False(BoardConfigLoader.Load(cfgDefaultDir).EnforceReadOnlyInPlanOnly);

        string cfgOptInDir = Path.Combine(_tempRoot, "cfg-optin");
        Directory.CreateDirectory(cfgOptInDir);
        File.WriteAllText(Path.Combine(cfgOptInDir, ".agentboard.json"), """{"repositoryName":"OptInPlanRepo","enforceReadOnlyInPlanOnly":true}""", Encoding.UTF8);
        Assert.True(BoardConfigLoader.Load(cfgOptInDir).EnforceReadOnlyInPlanOnly);

        // 2) 全 5 大 Harness PromptProfile 在默认 PlanOnly 下仅提示服务端树指纹强校验，不声称已启用 Harness 只读沙箱
        string repoDir = Path.Combine(_tempRoot, "plan-full-repo");
        string dataDir = Path.Combine(_tempRoot, "plan-full-data");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        Directory.CreateDirectory(dataDir);
        File.WriteAllText(Path.Combine(repoDir, "Src", "App.cs"), "public class App {}\n", Encoding.UTF8);

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-plan-full",
            RepositoryName = "PlanFullRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = Path.Combine(_tempRoot, "plan-full-wt"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = AdapterConsts.ADAPTER_PASEO
        };
        Assert.False(cfg.EnforceReadOnlyInPlanOnly);

        TaskDetailSnapshot promptDetail = new()
        {
            Task = new TaskItem
            {
                Id = 80,
                Title = "默认 FullAccess 方案单",
                Description = "测试全量 Harness 默认 full-access 拉起",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                AllowedScopes = ["Src/**"]
            },
            StorageDirPath = Path.Combine(dataDir, "task-80"),
            Prerequisites = [],
            Dependents = [],
            Events = []
        };
        foreach (HarnessPromptProfile profile in new[]
        {
            HarnessPromptProfile.Paseo,
            HarnessPromptProfile.Antigravity,
            HarnessPromptProfile.ClaudeCode,
            HarnessPromptProfile.Codex,
            HarnessPromptProfile.RemoteBridge
        })
        {
            string prompt = TaskPromptBuilder.BuildInitialPrompt(promptDetail, cfg, null, null, promptProfile: profile);
            Assert.Contains("服务端树指纹强校验", prompt, StringComparison.Ordinal);
            Assert.DoesNotContain("已启用只读保护与服务端树指纹强校验", prompt, StringComparison.Ordinal);
        }

        // 3) 装配全 5 大真实 Harness 适配器
        DispatchingPaseoRunner paseoRunner = new();
        PaseoHarnessAdapter paseoAdapter = new(paseoRunner, repoDir);

        string? capturedAgBody = null;
        AntigravityConnectionStore agStore = new(Path.Combine(_tempRoot, "ag-full-conn.json"));
        agStore.Update("127.0.0.1:52000", "csrf-plan-full", projectId: "proj-1");
        using HttpClient agHttp = new(new StubHttpHandler(
            body => capturedAgBody = body,
            """{"conversation":{"id":"ag-plan-full-1"}}"""));
        AntigravityHarnessAdapter agAdapter = new(agStore, agHttp);

        string claudeCapture = Path.Combine(_tempRoot, "claude-plan-full.txt");
        string claudeStub = CreateLightweightCaptureScript("stub-claude-plan-full", claudeCapture);
        CliHarnessAdapter claudeAdapter = new(CliHarnessProfile.CreateClaudeCodeProfile(executable: claudeStub), repoDir);

        string codexCapture = Path.Combine(_tempRoot, "codex-plan-full.txt");
        string codexStub = CreateLightweightCaptureScript("stub-codex-plan-full", codexCapture);
        CliHarnessAdapter codexAdapter = new(CliHarnessProfile.CreateCodexProfile(executable: codexStub), repoDir);

        string? capturedBridgeBody = null;
        using HttpClient bridgeHttp = new(new StubHttpHandler(
            body => capturedBridgeBody = body,
            """{"sessionId":"dsh-plan-full-1"}"""));
        RemoteBridgeHarnessAdapter bridgeAdapter = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "dsh-plan-full",
                DisplayName = "DSH Plan Full",
                BaseUrl = "http://127.0.0.1:49877"
            },
            new StubHttpClientFactory(bridgeHttp));

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider vcs = new(cfg);
        HarnessAdapterRegistry registry = new([paseoAdapter, agAdapter, claudeAdapter, codexAdapter, bridgeAdapter]);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcs,
            governanceService: gov);

        async Task<TaskItem> DispatchPlanTaskAsync(string title, string adapterName, string model = "")
        {
            TaskItem created = board.CreateTask(new CreateTaskRequest
            {
                Title = title,
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                AdapterName = adapterName,
                Model = model,
                PublishImmediately = true
            });
            TaskItem claimed = board.TryClaimNextQueuedTask(x => x.Id == created.Id)!;
            await coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);
            return board.GetTaskDetail(created.Id)!.Task;
        }

        // 3a) Paseo (default Antigravity provider = pro)
        TaskItem paseoAgTask = await DispatchPlanTaskAsync("Paseo-AG-Plan", AdapterConsts.ADAPTER_PASEO, "pro");
        Assert.False(paseoAgTask.SessionLaunchedReadOnly);
        IReadOnlyList<string> paseoAgRun = Assert.Single(paseoRunner.GetRunInvocations());
        AssertPaseoFullAccessRunArgs(paseoAgRun);

        // 3b) Paseo (codex/gpt-5.4)
        TaskItem paseoCodexTask = await DispatchPlanTaskAsync("Paseo-Codex-Plan", AdapterConsts.ADAPTER_PASEO, "codex/gpt-5.4");
        Assert.False(paseoCodexTask.SessionLaunchedReadOnly);
        Assert.Equal(2, paseoRunner.GetRunInvocations().Count);
        AssertPaseoFullAccessRunArgs(paseoRunner.GetRunInvocations()[1]);

        // 3c) Antigravity LS RPC
        TaskItem agTask = await DispatchPlanTaskAsync("AG-Plan", AdapterConsts.ADAPTER_ANTIGRAVITY, "pro");
        Assert.False(agTask.SessionLaunchedReadOnly);
        Assert.NotNull(capturedAgBody);
        using (JsonDocument agDoc = JsonDocument.Parse(capturedAgBody!))
        {
            string sentText = agDoc.RootElement.GetProperty("prompt")[0].GetProperty("text").GetString()!;
            Assert.DoesNotContain("[只读模式（InteractiveCli）]", sentText, StringComparison.Ordinal);
        }

        // 3d) Claude Code CLI
        TaskItem claudeTask = await DispatchPlanTaskAsync("Claude-Plan", AdapterConsts.ADAPTER_CLAUDE_CODE, "sonnet");
        Assert.False(claudeTask.SessionLaunchedReadOnly);
        string claudeCaptured = await WaitForFileTextAsync(
            claudeCapture,
            TimeSpan.FromSeconds(25),
            claudeAdapter,
            claudeTask.SessionId);
        Assert.Contains("--allowedTools", claudeCaptured, StringComparison.Ordinal);
        Assert.Contains("Bash(agentboard *)", claudeCaptured, StringComparison.Ordinal);
        Assert.DoesNotContain("dontAsk", claudeCaptured, StringComparison.Ordinal);
        Assert.DoesNotContain("--disallowedTools", claudeCaptured, StringComparison.Ordinal);

        // 3e) Codex CLI
        TaskItem codexTask = await DispatchPlanTaskAsync("Codex-Plan", AdapterConsts.ADAPTER_CODEX, "gpt-5.4");
        Assert.False(codexTask.SessionLaunchedReadOnly);
        string codexCaptured = await WaitForFileTextAsync(
            codexCapture,
            TimeSpan.FromSeconds(25),
            codexAdapter,
            codexTask.SessionId);
        Assert.Contains("workspace-write", codexCaptured, StringComparison.Ordinal);
        Assert.Contains("sandbox_workspace_write.network_access=true", codexCaptured, StringComparison.Ordinal);
        Assert.DoesNotContain("[只读模式（InteractiveCli）]", codexCaptured, StringComparison.Ordinal);

        // 3f) RemoteBridge / DSH
        TaskItem dshTask = await DispatchPlanTaskAsync("DSH-Plan", "dsh-plan-full", "deepseek-chat");
        Assert.False(dshTask.SessionLaunchedReadOnly);
        Assert.NotNull(capturedBridgeBody);
        using (JsonDocument dshDoc = JsonDocument.Parse(capturedBridgeBody!))
        {
            Assert.Equal("PlanOnly", dshDoc.RootElement.GetProperty("executionMode").GetString());
            Assert.False(dshDoc.RootElement.GetProperty("readOnlyMode").GetBoolean());
            Assert.Equal("None", dshDoc.RootElement.GetProperty("readOnlyModeKind").GetString());
        }

        // 4) 休眠兜底新会话续跑：默认 PlanOnly 同样必须以 full-access 拉起
        await paseoAdapter.ProbeAsync(clearOnFailure: false, CancellationToken.None);
        board.MarkTaskUserPaused(paseoAgTask.Id, "模拟休眠", "test");
        TaskResumeAttemptResult resumeResult = await coordinator.ResumeUserPausedTaskAsync(
            paseoAgTask.Id,
            "休眠恢复验证",
            CancellationToken.None);
        Assert.True(resumeResult.Resumed, resumeResult.Error ?? resumeResult.Note);
        Assert.False(resumeResult.InPlace);
        Assert.Equal(3, paseoRunner.GetRunInvocations().Count);
        AssertPaseoFullAccessRunArgs(paseoRunner.GetRunInvocations()[2]);
        Assert.False(board.GetTaskDetail(paseoAgTask.Id)!.Task.SessionLaunchedReadOnly);

        // 5) 提交方案后调用 StartImplementationAsync(launchNewSession: false) 不强制新开第二会话
        board.MarkPlanSubmitted(paseoAgTask.Id, "方案已提交", "plan.md", "# Plan", ["Src/**"]);
        int runsBeforeStart = paseoRunner.GetRunInvocations().Count;
        TaskItem started = await coordinator.StartImplementationAsync(paseoAgTask.Id, launchNewSession: false, CancellationToken.None);
        Assert.Equal(runsBeforeStart, paseoRunner.GetRunInvocations().Count);
        Assert.False(started.SessionLaunchedReadOnly);
    }

    // 行为: AgentBoard/PlanOnly默认full-access拉起后仍全6大VCS模式强制校验工作区零篡改门禁
    [Theory]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Git, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Svn, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_VcsKind.Directory, Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task PlanOnlyDefault_FullAccessLaunch_StillEnforcesZeroTamperGateAcrossSixVcsModes(
        Enum_VcsKind vcsKind,
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string caseDir = Path.Combine(_tempRoot, $"plan-full-vcs-{vcsKind}-{isolationMode}");
        string repoDir = Path.Combine(caseDir, "repo");
        string dataDir = Path.Combine(caseDir, "data");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        Directory.CreateDirectory(dataDir);

        string sourceFile = Path.Combine(repoDir, "Src", "Feature.cs");
        await File.WriteAllTextAsync(sourceFile, "public class Feature { public int V => 1; }\n", Encoding.UTF8);

        if (vcsKind == Enum_VcsKind.Git)
        {
            Directory.CreateDirectory(Path.Combine(repoDir, ".git", "refs", "heads"));
            await File.WriteAllTextAsync(Path.Combine(repoDir, ".git", "HEAD"), "ref: refs/heads/main\n", Encoding.UTF8);
            await File.WriteAllTextAsync(Path.Combine(repoDir, ".git", "refs", "heads", "main"), "1111111111111111111111111111111111111111\n", Encoding.UTF8);
        }
        else if (vcsKind == Enum_VcsKind.Svn)
        {
            Directory.CreateDirectory(Path.Combine(repoDir, ".svn"));
            await File.WriteAllTextAsync(Path.Combine(repoDir, ".svn", "entries"), "12\n", Encoding.UTF8);
        }

        BoardProjectConfig cfg = new()
        {
            RepositoryId = $"repo-full-{vcsKind}-{isolationMode}",
            RepositoryName = "PlanFullSixVcsRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            VcsKind = vcsKind,
            WorkspaceIsolationMode = isolationMode,
            DefaultAdapter = "fake-full"
        };
        Assert.False(cfg.EnforceReadOnlyInPlanOnly);

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskGovernanceService gov = new(taskRepo, govRepo, cfg, storage, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, attachmentService: att, storageService: storage, governanceService: gov);

        SummaryOnlyArbiterAdapter fakeAdapter = new("fake-full");
        HarnessAdapterRegistry registry = new([fakeAdapter]);
        VcsCapabilities caps = (vcsKind switch
        {
            Enum_VcsKind.Svn => VcsCapabilities.SvnDefault,
            Enum_VcsKind.Directory => VcsCapabilities.DirectoryDefault,
            _ => VcsCapabilities.GitDefault
        }).WithIsolationMode(isolationMode, "matrix");
        StubReadOnlyVcsProvider vcsStub = new(caps);
        TaskExecutionCoordinator coordinator = new(
            board,
            gitManager: null,
            registry,
            new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: vcsStub,
            governanceService: gov);

        TaskItem planTask = board.CreateTask(new CreateTaskRequest
        {
            Title = $"PlanFull-{vcsKind}-{isolationMode}",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "fake-full",
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(t => t.Id == planTask.Id)!;
        await coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        AdapterLaunchRequest launchReq = Assert.Single(fakeAdapter.Launches);
        Assert.Equal(Enum_ReadOnlyModeKind.None, launchReq.ReadOnlyModeKind);
        Assert.False(launchReq.ReadOnlyMode);
        Assert.False(board.GetTaskDetail(planTask.Id)!.Task.SessionLaunchedReadOnly);

        // 篡改源码后即使会话是 full-access 启动，MarkPlanSubmitted 仍必须拦截 READ_ONLY_WORKSPACE_MUTATED
        await File.WriteAllTextAsync(sourceFile, "public class Feature { public int V => 999; }\n", Encoding.UTF8);
        GovernanceGateException ex = Assert.Throws<GovernanceGateException>(() =>
            board.MarkPlanSubmitted(planTask.Id, "提交方案", "plan.md", "# Plan", ["Src/Feature.cs"]));
        Assert.Equal("READ_ONLY_WORKSPACE_MUTATED", ex.Code);
        Assert.Equal(Enum_TaskStatus.Planning, board.GetTaskDetail(planTask.Id)!.Task.Status);

        // 还原源码后允许正常提交
        await File.WriteAllTextAsync(sourceFile, "public class Feature { public int V => 1; }\n", Encoding.UTF8);
        TaskItem submitted = board.MarkPlanSubmitted(planTask.Id, "干净提交方案", "plan.md", "# Clean Plan", ["Src/Feature.cs"]);
        Assert.Equal(Enum_TaskStatus.PlanReady, submitted.Status);
    }

    private static void AssertPaseoFullAccessRunArgs(IReadOnlyList<string> args)
    {
        List<string> list = args.ToList();
        int modeIdx = list.IndexOf("--mode");
        Assert.True(modeIdx >= 0 && modeIdx + 1 < list.Count, "paseo run 应显式传递 --mode full-access");
        Assert.Equal(AdapterConsts.PASEO_DEFAULT_MODE, list[modeIdx + 1]);
        Assert.DoesNotContain(AdapterConsts.PASEO_READ_ONLY_MODE, list);
        Assert.DoesNotContain($"{AdapterConsts.PASEO_READ_ONLY_LABEL_KEY}=true", list);
        Assert.DoesNotContain(list, a => a.StartsWith($"{AdapterConsts.PASEO_READ_ONLY_KIND_LABEL_KEY}=", StringComparison.Ordinal));
    }

    private sealed class DispatchingPaseoRunner : IPaseoCliRunner
    {
        private int _runSeq;
        public List<IReadOnlyList<string>> Invocations { get; } = [];
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";

        public IReadOnlyList<IReadOnlyList<string>> GetRunInvocations() =>
            Invocations.Where(args => args.Count > 0 && string.Equals(args[0], "run", StringComparison.Ordinal)).ToList();

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            List<string> copy = arguments.ToList();
            Invocations.Add(copy);
            string cmd = copy.Count > 0 ? copy[0] : string.Empty;
            string sub = copy.Count > 1 ? copy[1] : string.Empty;
            PaseoCliResult result = cmd switch
            {
                "daemon" when sub == "status" => new PaseoCliResult(0, """{"localDaemon":"ready","listen":"127.0.0.1:6768"}""", string.Empty),
                "workspace" when sub == "ls" => new PaseoCliResult(0, """{"workspaces":[]}""", string.Empty),
                "project" when sub == "ls" => new PaseoCliResult(0, """{"projects":[]}""", string.Empty),
                "workspace" when sub == "create" => new PaseoCliResult(0, """{"workspaceId":"wks_plan_1"}""", string.Empty),
                "run" => new PaseoCliResult(0, $$"""{"agentId":"ag_plan_{{Interlocked.Increment(ref _runSeq)}}"}""", string.Empty),
                "send" => new PaseoCliResult(1, string.Empty, "simulated send failure"),
                _ => new PaseoCliResult(0, "{}", string.Empty)
            };
            return Task.FromResult(result);
        }
    }

    private sealed class StubHttpHandler(Action<string> onBody, string responseJson = """{"sessionId":"dsh-sess-1"}""") : HttpMessageHandler
    {
        protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            string body = request.Content is null
                ? string.Empty
                : await request.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
            onBody(body);
            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent(responseJson, Encoding.UTF8, "application/json")
            };
        }
    }
}
