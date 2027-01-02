using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Antigravity;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Adapters.RemoteBridge;
using AgentBoard.Adapters.Services;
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
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class Phase1CollaborationAndReviewTests : IDisposable
{
    private readonly string _tempDir;
    private readonly ProcessRunner _realProcessRunner = new();

    public Phase1CollaborationAndReviewTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"agentboard-phase1-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempDir))
            {
                Directory.Delete(_tempDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时文件句柄延迟释放。
        }
    }

    // 行为: AgentBoard/全部5个Harness适配器支持ReadOnlyMode只读启动约束且互不冲突
    [Fact]
    public async Task AllFiveHarnesses_HonorReadOnlyModeSafely()
    {
        string repoRoot = Path.Combine(_tempDir, "ro-repo");
        string wtDir = Path.Combine(_tempDir, "ro-wt");
        Directory.CreateDirectory(repoRoot);
        Directory.CreateDirectory(wtDir);

        // 1) Paseo: 统一复用或创建 [#taskId] 工单工作区，传 --mode full-access + --workspace + read_only=true + [只读审查模式] 提示词约束
        RecordingPaseoRunner paseoRunner = new();
        PaseoHarnessAdapter paseo = new(paseoRunner, repoRoot);
        AdapterLaunchResult paseoRes = await paseo.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 11, Title = "DiffReview", Model = "flash" },
            SessionTitle = "[#11][DiffReview]",
            Prompt = "审查 diff",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = repoRoot,
            WorktreePath = wtDir,
            ReadOnlyMode = true
        }, CancellationToken.None);
        Assert.Equal("ag_ro_11", paseoRes.SessionId);
        IReadOnlyList<string> pArgs = Assert.Single(paseoRunner.Invocations, inv => inv.Count > 0 && inv[0] == "run");
        int pModeIdx = pArgs.ToList().IndexOf("--mode");
        Assert.True(pModeIdx >= 0 && pArgs[pModeIdx + 1] == AdapterConsts.PASEO_DEFAULT_MODE);
        Assert.DoesNotContain(AdapterConsts.PASEO_READ_ONLY_MODE, pArgs);
        Assert.Contains("--workspace", pArgs);
        Assert.Contains("wks_ro_11", pArgs);
        Assert.DoesNotContain("--cwd", pArgs);
        Assert.Contains("read_only=true", pArgs);
        Assert.Contains("[只读审查模式]", pArgs[^1]);

        // 2) Claude Code & 3) Codex CLI（通过轻量级原子 .cmd 捕获参数，避免 Windows 冷启动 powershell.exe 与文件共享锁竞争）
        if (OperatingSystem.IsWindows())
        {
            string claudeArgsOut = Path.Combine(_tempDir, "claude-args.txt");
            string claudeStub = TestCliStubHelper.CreateAtomicArgsCaptureScript(_tempDir, "stub-claude", claudeArgsOut);
            CliHarnessAdapter claude = new(new CliHarnessProfile
            {
                Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
                Executable = claudeStub,
                ArgumentTemplates = ["--session-id", "{sessionId}", "-p", "{prompt}"],
                StdinArgumentTemplates = ["--session-id", "{sessionId}", "-p"],
                ModelArgumentFlag = "--model",
                ModelFlagInsertIndex = 0,
                ReadOnlyExtraArguments = ["--permission-mode", "plan"],
                ReadOnlyFlagInsertIndex = 0,
                UseGuidSessionId = true
            }, repoRoot);

            AdapterLaunchResult claudeLaunched = await claude.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = new TaskItem { Id = 12, Title = "ClaudeRO", Model = "sonnet" },
                SessionTitle = "ClaudeRO",
                Prompt = "review",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                WorktreePath = wtDir,
                ReadOnlyMode = true
            }, CancellationToken.None);
            string capturedClaude = await TestCliStubHelper.WaitForCaptureFileAsync(
                claudeArgsOut,
                adapter: claude,
                sessionId: claudeLaunched.SessionId,
                requiredMarker: null);
            Assert.Contains("--permission-mode plan", capturedClaude);
            Assert.Contains("--model sonnet", capturedClaude);

            string codexArgsOut = Path.Combine(_tempDir, "codex-args.txt");
            string codexStub = TestCliStubHelper.CreateAtomicArgsCaptureScript(_tempDir, "stub-codex", codexArgsOut);
            CliHarnessAdapter codex = new(new CliHarnessProfile
            {
                Name = AdapterConsts.ADAPTER_CODEX,
                Executable = codexStub,
                ArgumentTemplates = ["exec", "{prompt}"],
                StdinArgumentTemplates = ["exec", "-"],
                ModelArgumentFlag = "-m",
                ModelFlagInsertIndex = 1,
                ReadOnlyExtraArguments = ["-s", "read-only"],
                ReadOnlyFlagInsertIndex = 1
            }, repoRoot);

            AdapterLaunchResult codexLaunched = await codex.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = new TaskItem { Id = 13, Title = "CodexRO", Model = "gpt-5" },
                SessionTitle = "CodexRO",
                Prompt = "review",
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                WorktreePath = wtDir,
                ReadOnlyMode = true
            }, CancellationToken.None);
            string capturedCodex = await TestCliStubHelper.WaitForCaptureFileAsync(
                codexArgsOut,
                adapter: codex,
                sessionId: codexLaunched.SessionId,
                requiredMarker: null);
            Assert.StartsWith("exec -s read-only -m gpt-5", capturedCodex.Trim());

            // 3b) 超长提示词走 stdin 模板时依然保留 --permission-mode plan
            string claudeStdinArgsOut = Path.Combine(_tempDir, "claude-stdin-args.txt");
            string claudeStdinStub = TestCliStubHelper.CreateAtomicArgsCaptureScript(_tempDir, "stub-claude-stdin", claudeStdinArgsOut, drainStdin: true);
            CliHarnessAdapter claudeStdin = new(new CliHarnessProfile
            {
                Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
                Executable = claudeStdinStub,
                ArgumentTemplates = ["--session-id", "{sessionId}", "-p", "{prompt}"],
                StdinArgumentTemplates = ["--session-id", "{sessionId}", "-p"],
                ModelArgumentFlag = "--model",
                ModelFlagInsertIndex = 0,
                ReadOnlyExtraArguments = ["--permission-mode", "plan"],
                ReadOnlyFlagInsertIndex = 0,
                UseGuidSessionId = true
            }, repoRoot);
            AdapterLaunchResult claudeStdinLaunched = await claudeStdin.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = new TaskItem { Id = 16, Title = "ClaudeStdinRO", Model = "sonnet" },
                SessionTitle = "ClaudeStdinRO",
                Prompt = new string('x', 30_000),
                ExecutionMode = Enum_ExecutionMode.PlanOnly,
                WorktreePath = wtDir,
                ReadOnlyMode = true
            }, CancellationToken.None);
            string capturedStdinArgs = await TestCliStubHelper.WaitForCaptureFileAsync(
                claudeStdinArgsOut,
                adapter: claudeStdin,
                sessionId: claudeStdinLaunched.SessionId,
                requiredMarker: null);
            Assert.Contains("--permission-mode plan", capturedStdinArgs);
            Assert.Contains("--model sonnet", capturedStdinArgs);
        }

        // 4) RemoteBridge (DeepSeek Harness): 发送 readOnlyMode=true 字段
        string? bridgeBody = null;
        RemoteBridgeHarnessAdapter bridge = new(
            new RemoteBridgeRegistration
            {
                AdapterName = "dsh-local",
                DisplayName = "DSH",
                BaseUrl = "http://127.0.0.1:9999"
            },
            new StaticHttpFactory(req =>
            {
                bridgeBody = req.Content!.ReadAsStringAsync().GetAwaiter().GetResult();
                return new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new StringContent("""{"sessionId":"dsh_ro_1","sessionTitle":"[RO]"}""", Encoding.UTF8, "application/json")
                };
            }));
        await bridge.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 14, Title = "DshRO", Model = "deepseek-chat" },
            SessionTitle = "[RO]",
            Prompt = "check diff",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            WorktreePath = wtDir,
            ReadOnlyMode = true
        }, CancellationToken.None);
        using (JsonDocument bridgeDoc = JsonDocument.Parse(bridgeBody!))
        {
            Assert.True(bridgeDoc.RootElement.GetProperty("readOnlyMode").GetBoolean());
        }

        // 5) Antigravity: 安全降级在首条 prompt 前附加显式只读约束
        string? agBody = null;
        string agConnPath = Path.Combine(_tempDir, "ag-conn.json");
        AntigravityConnectionStore connStore = new(agConnPath);
        connStore.Update("127.0.0.1:51000", "csrf-1", projectId: null);
        using HttpClient agHttp = new(new StubHttpMessageHandler(req =>
        {
            agBody = req.Content!.ReadAsStringAsync().GetAwaiter().GetResult();
            return new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent("""{"conversation":{"id":"ag_conv_1"}}""", Encoding.UTF8, "application/json")
            };
        }));
        AntigravityHarnessAdapter ag = new(connStore, agHttp);
        await ag.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 15, Title = "AgRO", Model = "pro" },
            SessionTitle = "[RO]",
            Prompt = "inspect diff",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            WorktreePath = wtDir,
            ReadOnlyMode = true
        }, CancellationToken.None);
        using (JsonDocument agDoc = JsonDocument.Parse(agBody!))
        {
            string sentText = agDoc.RootElement.GetProperty("prompt")[0].GetProperty("text").GetString()!;
            Assert.Contains("[只读审查模式]", sentText);
            Assert.Contains("inspect diff", sentText);
        }
    }

    // 行为: AgentBoard/两级水合默认10KB上限与50行裸文件路径收口并公平再分配余量且写入48KB磁盘包
    [Fact]
    public void TwoTierHydration_CapsBareFilesAt50Lines_RedistributesSlack_AndSpillsDiskPack()
    {
        Assert.Equal(10 * 1024, BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_MAX_TOTAL_BYTES);
        Assert.Equal(48 * 1024, BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_DISK_PACK_MAX_BYTES);
        Assert.Equal(50, BoardCoreConsts.DEFAULT_CONTEXT_HYDRATION_BARE_FILE_MAX_LINES);

        string repoDir = Path.Combine(_tempDir, "hydrate-repo");
        string storageDir = Path.Combine(_tempDir, "hydrate-storage");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));

        string smallFile = Path.Combine(repoDir, "Docs", "Small.txt");
        string bareBigFile = Path.Combine(repoDir, "Docs", "BareBig.txt");
        Directory.CreateDirectory(Path.GetDirectoryName(smallFile)!);
        File.WriteAllLines(smallFile, ["section: demo", "contract: Small(X)"]);
        File.WriteAllLines(bareBigFile, Enumerable.Range(1, 90).Select(i => $"// line {i:D2} " + new string('Z', 40)));

        BoardProjectConfig cfg = new()
        {
            RepositoryRoot = repoDir,
            ContextHydrationMaxTotalBytes = 2048,
            ContextHydrationMaxSnippetBytes = 1900,
            ContextHydrationMaxRefs = 5
        };

        HydratedContextPack pack = TaskContextHydrator.Hydrate(
            repoDir,
            ["Docs/Small.txt:1-2 | 契约", "Docs/BareBig.txt | 完整大文件"],
            cfg,
            repositoryRootFallback: null,
            storageDirPath: storageDir);

        Assert.Equal(2, pack.Snippets.Count);
        Assert.False(pack.Snippets[0].Truncated);
        // BareBig.txt 即使 Pass-2 获取了 Small.txt 剩余几乎全部预算，内联仍收口在 <= 50 行，且完整 90 行导出到 dispatch-context.md
        Assert.True(pack.Snippets[1].Truncated);
        Assert.InRange(pack.Snippets[1].EndLine, 1, 50);
        Assert.True(pack.Snippets[1].ContentBytes > 1024); // Pass-2 成功接住 Small.txt 富余配额（超出 2048/2=1024 均摊）
        Assert.True(pack.TotalBytes <= 2048);
        Assert.False(string.IsNullOrWhiteSpace(pack.DiskPackPath));
        Assert.True(File.Exists(pack.DiskPackPath!));
        string diskText = File.ReadAllText(pack.DiskPackPath!, Encoding.UTF8);
        Assert.Contains("90: // line 90", diskText);

        TaskItem task = new() { Id = 1, Title = "水合提示测试", ExecutionMode = Enum_ExecutionMode.AutoImplement };
        TaskDetailSnapshot detail = new()
        {
            Task = task,
            Prerequisites = [],
            Dependents = [],
            Events = []
        };
        string prompt = TaskPromptBuilder.BuildInitialPrompt(detail, cfg, repoDir, "task/1", hydratedContext: pack);
        string wfPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(detail, cfg, "plan", "设计方案", hydratedContext: pack);
        Assert.Contains("dispatch-context.md", prompt);
        Assert.Contains("dispatch-context.md", wfPrompt);

        // 单个超大短行文档超越 maxDiskPackBytes（6144 B）时仍须完整写入部分正文与截断提示，不得静默丢弃成空头
        string hugeDir = Path.Combine(_tempDir, "huge-disk-storage");
        string shortHuge = Path.Combine(repoDir, "Docs", "ShortHuge.txt");
        File.WriteAllLines(shortHuge, Enumerable.Range(1, 500).Select(i => $"// s {i:D3}"));
        HydratedContextPack singleOversizedPack = TaskContextHydrator.Hydrate(
            repoDir,
            ["Docs/ShortHuge.txt"],
            cfg,
            repositoryRootFallback: null,
            storageDirPath: hugeDir,
            maxDiskPackBytes: 6144);
        Assert.False(string.IsNullOrWhiteSpace(singleOversizedPack.DiskPackPath));
        Assert.InRange(singleOversizedPack.DiskPackBytes, 1024, 6144);
        string oversizedDiskText = File.ReadAllText(singleOversizedPack.DiskPackPath!, Encoding.UTF8);
        Assert.Contains("1: // s 001", oversizedDiskText);
        Assert.Contains("仅导出 L1-L", oversizedDiskText);

        // 多个长路径大片段触及 remaining < 256 与动态分配边界时，写盘字节数仍严格 <= maxDiskPackBytes
        foreach (int multiCap in new[] { 6144, 8192 })
        {
            string multiDir = Path.Combine(_tempDir, $"multi-disk-{multiCap}");
            List<string> segPaths = [];
            for (int idx = 0; idx < 3; idx++)
            {
                string relPath = $"Docs/Nested/LongSubdirectoryName/ModuleSegment{idx}_ComponentFile.txt";
                string fullSeg = Path.Combine(repoDir, relPath.Replace('/', Path.DirectorySeparatorChar));
                Directory.CreateDirectory(Path.GetDirectoryName(fullSeg)!);
                File.WriteAllLines(fullSeg, Enumerable.Range(1, 500).Select(line => $"// seg-{idx} line-{line:D3} payload content for budget verification"));
                segPaths.Add(relPath);
            }

            HydratedContextPack multiPack = TaskContextHydrator.Hydrate(
                repoDir,
                segPaths,
                cfg,
                repositoryRootFallback: null,
                storageDirPath: multiDir,
                maxDiskPackBytes: multiCap);
            Assert.False(string.IsNullOrWhiteSpace(multiPack.DiskPackPath));
            byte[] writtenBytes = File.ReadAllBytes(multiPack.DiskPackPath!);
            Assert.Equal(writtenBytes.Length, multiPack.DiskPackBytes);
            Assert.InRange(multiPack.DiskPackBytes, 512, multiCap);
            string multiText = Encoding.UTF8.GetString(writtenBytes);
            Assert.Contains("已达磁盘包上限", multiText);
        }

        // 裸路径合并显式范围后不再被 50 行上限卡断
        HydratedContextPack mergedExplicitPack = TaskContextHydrator.Hydrate(
            repoDir,
            ["Docs/BareBig.txt", "Docs/BareBig.txt:48-65"],
            new BoardProjectConfig
            {
                RepositoryRoot = repoDir,
                ContextHydrationMaxTotalBytes = 12 * 1024,
                ContextHydrationMaxSnippetBytes = 12 * 1024
            });
        Assert.Single(mergedExplicitPack.Snippets);
        Assert.Contains("65: // line 65", mergedExplicitPack.Snippets[0].Content);
    }

    // 行为: AgentBoard/前置交付摘要包含评审结论并在初始与工作流双路径提示词一致呈现
    [Fact]
    public void PrerequisiteHandoff_IncludesReviewSummary_InBothInitialAndWorkflowPrompts()
    {
        string dbPath = Path.Combine(_tempDir, "handoff.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardProjectConfig config = new()
        {
            RepositoryName = "HandoffRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            BaseBranch = "main"
        };
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), repo, config, notifier);
        TaskStorageService storage = new(repo, config, notifier, att);
        TaskGovernanceService gov = new(repo, govRepo, config, storage, notifier);
        TaskBoardService board = new(repo, config, notifier, attachmentService: att, storageService: storage, governanceService: gov);

        TaskItem pre = board.CreateTask(new CreateTaskRequest { Title = "前置C1", PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(pre.Id, "s-pre", pre.Title, "task/t-1", _tempDir);
        gov.RecordReview(pre.Id, Enum_ReviewVerdict.Passed, "base", "fp-1", null, null, null, ["边界清晰", "覆盖全量单测"], "review-bot", "agent");
        board.MarkSubmittedForMerge(pre.Id, "完成基础接口");
        board.MarkMergeSucceeded(pre.Id, "deadbeef1234", changedFiles: ["Src/ICore.cs"]);

        TaskItem child = board.CreateTask(new CreateTaskRequest
        {
            Title = "后置C2",
            DependencyIds = [pre.Id],
            PublishImmediately = true
        });
        TaskDetailSnapshot detail = board.GetTaskDetail(child.Id)!;
        Assert.Single(detail.Prerequisites);
        Assert.Contains("Passed（review-bot）：边界清晰；覆盖全量单测", detail.Prerequisites[0].ReviewSummary);

        string devPrompt = TaskPromptBuilder.BuildInitialPrompt(detail, config, _tempDir, "task/t-2");
        string wfPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(detail, config, "implement", "实现接口");

        // 传统 BuildInitialPrompt 保持原详细格式零回归
        Assert.Contains("上游审查结论：Passed（review-bot）：边界清晰；覆盖全量单测", devPrompt);
        Assert.Contains("改动文件（1）：`Src/ICore.cs`", devPrompt);

        // 工作流 BuildWorkflowStepInitialPrompt 使用 1 行紧凑前置交付格式
        Assert.Contains($"- #{pre.Id}《前置C1》| deadbeef | 1 文件 | 主目录：Src | 审查：Passed（review-bot）：边界清晰；覆盖全量单测", wfPrompt);
    }

    // 行为: AgentBoard/EnableAsyncSubmitVerification开启时SubmitAndExit绕过提交前阻塞测试并由独立Diff审查在合入前并行把关或拦截回流
    [Fact]
    public async Task AsyncSubmitAndIndependentDiffReview_PassesCleanMerge_RejectsNeedsChanges_AndBlocksWorktreeMutation()
    {
        (string mainRepo, string wtRoot) = await InitGitRepoPairAsync("async-rev");
        string dbPath = Path.Combine(_tempDir, "async-rev.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardProjectConfig config = new()
        {
            RepositoryName = "AsyncRevRepo",
            RepositoryRoot = mainRepo,
            WorktreeRoot = wtRoot,
            DataDirectory = _tempDir,
            BaseBranch = "main",
            RemoteName = "origin",
            DefaultAdapter = "stub-reviewer",
            RequireTestBeforeSubmit = true,
            EnableAsyncSubmitVerification = true,
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            VerifyCommands = [],
            AutoPush = true,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "stub-reviewer",
                Model = "flash",
                PollIntervalMs = 20,
                TimeoutSeconds = 10
            }
        };

        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), repo, config, notifier);
        TaskStorageService storage = new(repo, config, notifier, att);
        TaskMessageService msg = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(repo, govRepo, config, storage, notifier, msg);
        TaskBoardService board = new(repo, config, notifier, messageService: msg, attachmentService: att, storageService: storage, governanceService: gov);
        GitWorkspaceManager git = new(config, _realProcessRunner, boardService: board);
        GitVcsWorkspaceProvider vcs = new(git, config, _realProcessRunner);

        ControllableDiffReviewAdapter reviewAdapter = new("stub-reviewer");
        HarnessAdapterRegistry registry = new([reviewAdapter]);
        TestExecutionQueueService testQueue = new(board, _realProcessRunner, notifier, NullLogger<TestExecutionQueueService>.Instance);
        TaskDeliveryGateService gateService = new(board, vcs, gov, testQueue, storage);
        IndependentDiffReviewService diffReviewService = new(board, registry, vcs, _realProcessRunner, gov);
        TaskExecutionCoordinator coordinator = new(
            board, git, registry, new SessionWakeHub(notifier), NullLogger<TaskExecutionCoordinator>.Instance,
            messageService: msg, vcsProvider: vcs, governanceService: gov, processRunner: _realProcessRunner,
            deliveryGateService: gateService, independentDiffReviewService: diffReviewService);
        BoardMcpToolDispatcher mcp = new(
            board, coordinator, registry, new SessionWakeHub(notifier), messageService: msg,
            testQueueService: testQueue, vcsProvider: vcs, governanceService: gov);

        // 检查提示词在开启异步提交+独立 Diff 审查时引导 Submit-and-Exit
        TaskItem t1 = board.CreateTask(new CreateTaskRequest { Title = "独立审查通过单", AutoMerge = true, AllowedScopes = ["src/**"], PublishImmediately = true });
        TaskItem c1 = board.TryClaimNextQueuedTask(t => t.Id == t1.Id)!;
        WorktreeLease l1 = await git.CreateTaskWorktreeAsync(c1.Id, CancellationToken.None);
        board.BindExecutionContext(c1.Id, "dev-1", c1.Title, l1.BranchName, l1.WorktreePath);
        board.BindWorktreeLocation(c1.Id, l1.BranchName, l1.WorktreePath, l1.BaseCommitHash);
        string devPrompt = TaskPromptBuilder.BuildInitialPrompt(board.GetTaskDetail(c1.Id)!, config, l1.WorktreePath, l1.BranchName);
        Assert.Contains("Submit-and-Exit", devPrompt);
        Assert.DoesNotContain("board_", devPrompt);

        await CommitFileAsync(l1.WorktreePath, "src/feature1.txt", "clean v1\n", "feat1");

        // 1) 未跑测试、未手动 record_review 时通过 MCP Submit-and-Exit 成功入 MergeQueued
        reviewAdapter.NextVerdictJson = """{"verdict":"Passed","summary":"逻辑清晰无问题","findings":[]}""";
        using JsonDocument submitDoc1 = await CallMcpAsync(mcp, "board_submit_for_merge", new { taskId = c1.Id, summary = "提交异步审查" });
        JsonElement res1 = submitDoc1.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.Equal("MergeQueued", res1.GetProperty("status").GetString());
        Assert.True(res1.GetProperty("asyncVerificationQueued").GetBoolean());

        await coordinator.ProcessMergeAsync(board.GetTaskDetail(c1.Id)!.Task, CancellationToken.None);
        TaskDetailSnapshot merged1 = board.GetTaskDetail(c1.Id)!;
        Assert.Equal(Enum_TaskStatus.Done, merged1.Task.Status);
        Assert.Contains(reviewAdapter.LaunchHistory, r => r.ReadOnlyMode && r.ReadOnlyModeKind == Enum_ReadOnlyModeKind.StrictNoNetwork && r.Task.Id == c1.Id);
        Assert.Equal(Enum_ReviewVerdict.Passed, merged1.Task.LatestReviewVerdict);
        string mainHeadAfterT1 = await GetGitHeadAsync(mainRepo);

        // 2) Diff 审查返回 NeedsChanges -> 必须在 push/fast-forward 前拦截，main HEAD 不得前移，工单退回 Running 重试
        TaskItem t2 = board.CreateTask(new CreateTaskRequest { Title = "独立审查打回单", AutoMerge = true, AllowedScopes = ["src/**"], PublishImmediately = true });
        TaskItem c2 = board.TryClaimNextQueuedTask(t => t.Id == t2.Id)!;
        WorktreeLease l2 = await git.CreateTaskWorktreeAsync(c2.Id, CancellationToken.None);
        board.BindExecutionContext(c2.Id, "dev-2", c2.Title, l2.BranchName, l2.WorktreePath);
        board.BindWorktreeLocation(c2.Id, l2.BranchName, l2.WorktreePath, l2.BaseCommitHash);
        await CommitFileAsync(l2.WorktreePath, "src/feature2.txt", "buggy v1\n", "feat2");

        reviewAdapter.NextVerdictJson = """{"verdict":"NeedsChanges","summary":"存在空指针风险","findings":["[P1] NullCheck missing"]}""";
        await CallMcpAsync(mcp, "board_submit_for_merge", new { taskId = c2.Id, summary = "待打回" });
        await coordinator.ProcessMergeAsync(board.GetTaskDetail(c2.Id)!.Task, CancellationToken.None);
        TaskDetailSnapshot afterReject = board.GetTaskDetail(c2.Id)!;
        Assert.Equal(Enum_TaskStatus.Running, afterReject.Task.Status);
        Assert.Equal(mainHeadAfterT1, await GetGitHeadAsync(mainRepo));
        Assert.Equal(Enum_ReviewVerdict.NeedsChanges, afterReject.Task.LatestReviewVerdict);
        Assert.Contains(reviewAdapter.LaunchHistory, r => !r.ReadOnlyMode && r.SessionTitle.Contains("[Fix-1]") && r.Prompt.Contains("NullCheck missing"));

        // 3) 只读审查越权修改 worktree -> 捕获 READ_ONLY_REVIEW_MUTATED_WORKTREE 并阻断合入
        TaskItem t3 = board.CreateTask(new CreateTaskRequest { Title = "只读越权篡改单", AutoMerge = true, AllowedScopes = ["src/**"], PublishImmediately = true });
        TaskItem c3 = board.TryClaimNextQueuedTask(t => t.Id == t3.Id)!;
        WorktreeLease l3 = await git.CreateTaskWorktreeAsync(c3.Id, CancellationToken.None);
        board.BindExecutionContext(c3.Id, "dev-3", c3.Title, l3.BranchName, l3.WorktreePath);
        board.BindWorktreeLocation(c3.Id, l3.BranchName, l3.WorktreePath, l3.BaseCommitHash);
        await CommitFileAsync(l3.WorktreePath, "src/feature3.txt", "clean v3\n", "feat3");

        reviewAdapter.NextVerdictJson = """{"verdict":"Passed","summary":"假装通过","findings":[]}""";
        reviewAdapter.MutateWorktreeRelativePath = "src/rogue-edit.txt";
        await CallMcpAsync(mcp, "board_submit_for_merge", new { taskId = c3.Id, summary = "测篡改拦截" });
        await coordinator.ProcessMergeAsync(board.GetTaskDetail(c3.Id)!.Task, CancellationToken.None);
        reviewAdapter.MutateWorktreeRelativePath = null;
        TaskDetailSnapshot afterMutate = board.GetTaskDetail(c3.Id)!;
        Assert.Equal(Enum_TaskStatus.Failed, afterMutate.Task.Status);
        Assert.Contains("READ_ONLY_REVIEW_MUTATED_WORKTREE", afterMutate.Task.LastError ?? string.Empty);
        Assert.Equal(mainHeadAfterT1, await GetGitHeadAsync(mainRepo));

        // 4) RequiredHuman 与 AutoMerge=false 仍严格执行同步门禁，不被 Submit-and-Exit 绕过
        TaskItem tBranch = board.CreateTask(new CreateTaskRequest { Title = "非AutoMerge单", AutoMerge = false, AllowedScopes = ["src/**"], PublishImmediately = true });
        TaskItem cBranch = board.TryClaimNextQueuedTask(t => t.Id == tBranch.Id)!;
        WorktreeLease lBranch = await git.CreateTaskWorktreeAsync(cBranch.Id, CancellationToken.None);
        board.BindExecutionContext(cBranch.Id, "dev-br", cBranch.Title, lBranch.BranchName, lBranch.WorktreePath);
        board.BindWorktreeLocation(cBranch.Id, lBranch.BranchName, lBranch.WorktreePath, lBranch.BaseCommitHash);
        await CommitFileAsync(lBranch.WorktreePath, "src/br.txt", "br\n", "br");
        await Assert.ThrowsAsync<GovernanceGateException>(() => coordinator.SubmitTaskDeliverableAsync(cBranch.Id, "no test", CancellationToken.None));

        config.ReviewPolicy = Enum_ReviewPolicy.RequiredHuman;
        await Assert.ThrowsAsync<GovernanceGateException>(() => coordinator.SubmitTaskDeliverableAsync(c1.Id, "no human review", CancellationToken.None, autoMergeOverride: true, skipTestCheck: true));
    }

    // 行为: AgentBoard/InPlaceBackup模式严禁并发执行独立Diff审查与ApplyToBaselineAsync而强制先审后合
    [Fact]
    public async Task IndependentDiffReview_SerializesBeforeApplyToBaseline_OnInPlaceWorkspace()
    {
        string dbPath = Path.Combine(_tempDir, "inplace-serial.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardProjectConfig config = new()
        {
            RepositoryName = "InPlaceRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            EnableAsyncSubmitVerification = true,
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "gate-rev",
                PollIntervalMs = 20,
                TimeoutSeconds = 10
            }
        };
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), repo, config, notifier);
        TaskStorageService storage = new(repo, config, notifier, att);
        TaskGovernanceService gov = new(repo, govRepo, config, storage, notifier);
        TaskBoardService board = new(repo, config, notifier, attachmentService: att, storageService: storage, governanceService: gov);

        List<string> timeline = [];
        ControllableDiffReviewAdapter reviewAdapter = new("gate-rev")
        {
            OnLaunch = _ => timeline.Add("review-start"),
            OnStatusFinished = () => timeline.Add("review-end"),
            NextVerdictJson = """{"verdict":"Passed","summary":"ok","findings":[]}"""
        };
        StubInPlaceVcsProvider inPlaceVcs = new(_tempDir, onApply: () => timeline.Add("apply-start"));
        IndependentDiffReviewService diffRev = new(board, new HarnessAdapterRegistry([reviewAdapter]), inPlaceVcs, _realProcessRunner, gov);
        TaskExecutionCoordinator coord = new(
            board, gitManager: null, new HarnessAdapterRegistry([reviewAdapter]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance, vcsProvider: inPlaceVcs, governanceService: gov,
            processRunner: _realProcessRunner, independentDiffReviewService: diffRev);

        TaskItem task = board.CreateTask(new CreateTaskRequest { Title = "原地串行单", AutoMerge = true, PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);
        board.BindExecutionContext(task.Id, "dev-ip", task.Title, branchName: null, worktreePath: _tempDir);
        await coord.SubmitTaskDeliverableAsync(task.Id, "submit", CancellationToken.None, skipTestCheck: true);
        await coord.ProcessMergeAsync(board.GetTaskDetail(task.Id)!.Task, CancellationToken.None);

        Assert.Equal(["review-start", "review-end", "apply-start"], timeline);
    }

    // 行为: AgentBoard/父单R2+审计按严重度分级计数阻塞项、记录基线Commit、触发上限标记并按紧凑视图输出board_get_task
    [Fact]
    public async Task ParentAuditBoundedSeverityAndCompactGetTask_WorkEndToEnd()
    {
        string dbPath = Path.Combine(_tempDir, "audit-compact.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardProjectConfig config = new()
        {
            RepositoryName = "AuditCompactRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxParentAuditRounds = 2,
            RequireParentAuditRound = true
        };
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), repo, config, notifier);
        TaskStorageService storage = new(repo, config, notifier, att);
        TaskMessageService msg = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(repo, govRepo, config, storage, notifier, msg);
        SqliteTaskTimelineRepository timeline = new(dbPath);
        TaskBoardService board = new(repo, config, notifier, timelineRepository: timeline, messageService: msg, attachmentService: att, storageService: storage, governanceService: gov);

        Assert.Equal(0, TaskGovernanceService.CountBlockingFindings(Enum_ReviewVerdict.NeedsChanges, ["[P2] 命名风格微调", "[Nit] 空行调整"]));
        Assert.Equal(2, TaskGovernanceService.CountBlockingFindings(Enum_ReviewVerdict.NeedsChanges, ["[P2] 建议", "[P1] 接口幂等缺失", "未处理异常"]));
        Assert.Equal(0, TaskGovernanceService.CountBlockingFindings(Enum_ReviewVerdict.Passed, ["不应计入"]));

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "统筹总单", ExecutionMode = Enum_ExecutionMode.PlanOnly, PublishImmediately = true });
        TaskItem child = board.CreateTask(new CreateTaskRequest { Title = "子单1", ParentTaskId = parent.Id, PublishImmediately = true });
        board.TryClaimNextQueuedTask(t => t.Id == child.Id);
        board.BindExecutionContext(child.Id, "s-c", child.Title, "task/c1", _tempDir);
        board.MarkSubmittedForMerge(child.Id, "ok");
        board.MarkMergeSucceeded(child.Id, "abc1234567890");

        // 注入 >5 条事件、已读+未读消息，检验 board_get_task 默认紧凑模式 vs includeFull=true
        for (int i = 0; i < 8; i++)
        {
            board.AppendTaskNotice(parent.Id, $"事件日志 #{i}");
        }
        TaskMessage mRead = msg.SendMessage(parent.Id, new SendTaskMessageRequest { Content = "已读旧消息", SenderRole = Enum_MessageSenderRole.System });
        msg.ConsumeUnreadMessages(parent.Id, markAcked: false); // 标记为已读
        msg.SendMessage(parent.Id, new SendTaskMessageRequest { Content = "最新未读消息", SenderRole = Enum_MessageSenderRole.User });

        TaskExecutionCoordinator coord = new(
            board, gitManager: null, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance, messageService: msg, governanceService: gov);
        BoardMcpToolDispatcher mcp = new(board, coord, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier), messageService: msg, governanceService: gov);

        using JsonDocument r1Doc = await CallMcpAsync(mcp, "board_manage_governance", new
        {
            taskId = parent.Id,
            action = "record_parent_audit",
            verdict = "NeedsChanges",
            auditorId = "aud-1",
            auditedCommitHash = "commit-r1-999999",
            findings = new[] { "[P1] 边界缺少校验", "[P2] 变量名可更清晰" },
            summary = "第1轮发现1个阻塞项"
        });
        JsonElement r1 = r1Doc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.Equal(1, r1.GetProperty("blockingFindingsCount").GetInt32());
        Assert.Equal("commit-r1-999999", r1.GetProperty("auditedCommitHash").GetString());
        Assert.False(r1.GetProperty("auditRoundCapReached").GetBoolean());

        // 验证 R2+ 收尾提示词零 git diff 硬编码并引导执行托管 agentboard audit run 增量复审
        TaskDetailSnapshot afterR1 = board.GetTaskDetail(parent.Id)!;
        string r2Prompt = TaskPromptBuilder.BuildInitialPrompt(afterR1, config, null, null);
        Assert.DoesNotContain("git diff", r2Prompt);
        Assert.Contains("agentboard audit run", r2Prompt);
        Assert.DoesNotContain("board_", r2Prompt);
        Assert.Contains("已完成第 1/2 轮", r2Prompt);
        Assert.Contains("[P1] 边界缺少校验", r2Prompt);
        Assert.Contains("MaxParentAuditRounds=2", r2Prompt);

        // 第 2 轮仍 NeedsChanges 触及上限 -> auditRoundCapReached = true
        using JsonDocument r2Doc = await CallMcpAsync(mcp, "board_manage_governance", new
        {
            taskId = parent.Id,
            action = "record_parent_audit",
            verdict = "NeedsChanges",
            auditorId = "aud-2",
            findings = new[] { "[P2] 仅剩非阻塞风格项" }
        });
        JsonElement r2 = r2Doc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.Equal(0, r2.GetProperty("blockingFindingsCount").GetInt32());
        Assert.True(r2.GetProperty("auditRoundCapReached").GetBoolean());

        // 校验 board_get_task 默认紧凑模式 vs includeFull=true
        using JsonDocument compactDoc = await CallMcpAsync(mcp, "board_get_task", new { taskId = parent.Id });
        JsonElement compactRoot = compactDoc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.True(compactRoot.GetProperty("compact").GetBoolean());
        JsonElement compactDetail = compactRoot.GetProperty("detail");
        Assert.Equal(5, compactDetail.GetProperty("events").GetArrayLength());
        Assert.True(compactDetail.GetProperty("totalEventCount").GetInt32() > 5);
        List<string> compactEventMessages = compactDetail.GetProperty("events").EnumerateArray()
            .Select(e => e.GetProperty("message").GetString() ?? string.Empty)
            .ToList();
        Assert.Contains(compactEventMessages, m => m.Contains("事件日志 #7", StringComparison.Ordinal));
        Assert.DoesNotContain(compactEventMessages, m => m.Contains("事件日志 #0", StringComparison.Ordinal));
        Assert.Single(compactDetail.GetProperty("messages").EnumerateArray());
        Assert.Equal("最新未读消息", compactDetail.GetProperty("messages")[0].GetProperty("content").GetString());
        Assert.False(compactDetail.TryGetProperty("stageSpans", out _));

        using JsonDocument fullDoc = await CallMcpAsync(mcp, "board_get_task", new { taskId = parent.Id, includeFull = true });
        JsonElement fullRoot = fullDoc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.False(fullRoot.GetProperty("compact").GetBoolean());
        JsonElement fullDetail = fullRoot.GetProperty("detail");
        Assert.True(fullDetail.GetProperty("events").GetArrayLength() > 5);
        Assert.Equal(2, fullDetail.GetProperty("messages").GetArrayLength());
        Assert.True(fullDetail.TryGetProperty("stageSpans", out _));
        Assert.NotNull(mRead);
    }

    // 行为: AgentBoard/board_get_task紧凑模式返回dependents摘要且includeFull=true返回完整下游、阶段耗时、消息与文件字段
    [Fact]
    public async Task CompactAndFullGetTask_IncludesDependentsAndPreservesFullFields()
    {
        string dbPath = Path.Combine(_tempDir, "get-task-dependents.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        BoardProjectConfig config = new()
        {
            RepositoryName = "GetTaskRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir
        };
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), repo, config, notifier);
        TaskStorageService storage = new(repo, config, notifier, att);
        TaskMessageService msg = new(repo, new SqliteTaskMessageRepository(dbPath), notifier);
        SqliteTaskTimelineRepository timeline = new(dbPath);
        TaskBoardService board = new(repo, config, notifier, timelineRepository: timeline, messageService: msg, attachmentService: att, storageService: storage);

        TaskItem upstream = board.CreateTask(new CreateTaskRequest { Title = "上游工单", PublishImmediately = true });
        TaskItem downstream = board.CreateTask(new CreateTaskRequest
        {
            Title = "下游工单",
            DependencyIds = [upstream.Id],
            PublishImmediately = false
        });
        storage.WriteTextDocument(upstream.Id, "notes.md", "# Notes\n");

        TaskExecutionCoordinator coord = new(
            board, gitManager: null, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance, messageService: msg);
        BoardMcpToolDispatcher mcp = new(board, coord, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier), messageService: msg);

        using JsonDocument compactDoc = await CallMcpAsync(mcp, "board_get_task", new { taskId = upstream.Id });
        JsonElement compactDetail = compactDoc.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("detail");
        Assert.True(compactDetail.TryGetProperty("dependents", out JsonElement compactDeps));
        Assert.Equal(JsonValueKind.Array, compactDeps.ValueKind);
        Assert.Single(compactDeps.EnumerateArray());
        Assert.Equal(downstream.Id, compactDeps[0].GetProperty("id").GetInt64());
        Assert.Equal("下游工单", compactDeps[0].GetProperty("title").GetString());
        Assert.False(compactDetail.TryGetProperty("stageSpans", out _));

        using JsonDocument fullDoc = await CallMcpAsync(mcp, "board_get_task", new { taskId = upstream.Id, includeFull = true });
        JsonElement fullDetail = fullDoc.RootElement.GetProperty("result").GetProperty("structuredContent").GetProperty("detail");
        Assert.True(fullDetail.TryGetProperty("dependents", out JsonElement fullDeps));
        Assert.Single(fullDeps.EnumerateArray());
        Assert.Equal(downstream.Id, fullDeps[0].GetProperty("id").GetInt64());
        Assert.True(fullDetail.TryGetProperty("stageSpans", out _));
        Assert.True(fullDetail.TryGetProperty("workspaceFiles", out JsonElement wsFiles));
        Assert.Single(wsFiles.EnumerateArray());
        Assert.True(wsFiles[0].GetProperty("isText").GetBoolean());
        Assert.True(wsFiles[0].GetProperty("isMarkdown").GetBoolean());
    }

    // 行为: AgentBoard/IndependentDiffReviewService不采信重试前的旧NeedsChanges、正确超时中止Unknown状态、尊重RequirePassedVerdict且支持Directory并发审查
    [Fact]
    public async Task IndependentDiffReview_EdgeCases_UnknownTimeout_StaleReview_NonRequire_AndDirectoryParallel()
    {
        string repoDir = Path.Combine(_tempDir, "dir-par-repo");
        Directory.CreateDirectory(repoDir);
        File.WriteAllText(Path.Combine(repoDir, "app.txt"), "base\n");

        string dbPath = Path.Combine(_tempDir, "edge-rev.db");
        SqliteTaskRepository repo = new(dbPath);
        repo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(repo);
        BoardProjectConfig config = new()
        {
            RepositoryName = "DirParRepo",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempDir, "dir-par-data"),
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            DefaultAdapter = "edge-rev",
            EnableAsyncSubmitVerification = true,
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                Enabled = true,
                AdapterName = "edge-rev",
                PollIntervalMs = 25,
                TimeoutSeconds = 1,
                RequirePassedVerdict = false
            }
        };
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), repo, config, notifier);
        TaskStorageService storage = new(repo, config, notifier, att);
        TaskGovernanceService gov = new(repo, govRepo, config, storage, notifier);
        TaskBoardService board = new(repo, config, notifier, attachmentService: att, storageService: storage, governanceService: gov);
        DirectorySnapshotWorkspaceProvider dirVcs = new(config);

        EdgeCaseDiffReviewAdapter adapter = new("edge-rev");
        HarnessAdapterRegistry registry = new([adapter]);
        IndependentDiffReviewService diffSvc = new(board, registry, dirVcs, _realProcessRunner, gov);

        TaskItem task = board.CreateTask(new CreateTaskRequest { Title = "边缘场景审查单", AutoMerge = true, AllowedScopes = ["app.txt"], PublishImmediately = true });
        board.TryClaimNextQueuedTask(_ => true);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(task, CancellationToken.None);
        board.BindExecutionContext(task.Id, "dev-edge", task.Title, branchName: null, worktreePath: lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "app.txt"), "updated\n");
        VcsCandidateSnapshot snap = await dirVcs.CaptureCandidateAsync(board.GetTaskDetail(task.Id)!.Task, CancellationToken.None);

        // 1) 预先存在同指纹 NeedsChanges 旧评审 -> 新一轮启动直接返回 Passed，不得被旧记录短路
        gov.RecordReview(task.Id, Enum_ReviewVerdict.NeedsChanges, snap.BaselineId, snap.Fingerprint, snap.Files, null, null, ["stale issue"], "old-bot", "agent");
        adapter.Mode = EdgeCaseDiffReviewAdapter.BehaviorMode.WritePassedOnPoll;
        IndependentDiffReviewResult freshRes = await diffSvc.ReviewCandidateAsync(board.GetTaskDetail(task.Id)!.Task, snap, CancellationToken.None);
        Assert.True(freshRes.Passed);

        // 2) 显式开启 CancelOnTimeout=true 时：Unknown 状态超时（TimeoutSeconds=1）且无结论文件必须触发 CancelSessionAsync，且在 RequirePassedVerdict=false 下按非强制放行；显式 NeedsChanges 仍拒收
        adapter.Mode = EdgeCaseDiffReviewAdapter.BehaviorMode.StickUnknown;
        adapter.CancelCalls = 0;
        TaskItem task2 = board.CreateTask(new CreateTaskRequest { Title = "Unknown超时放行单", AutoMerge = true, AllowedScopes = ["app.txt"], PublishImmediately = true });
        board.TryClaimNextQueuedTask(t => t.Id == task2.Id);
        VcsWorkspaceLease lease2 = await dirVcs.IsolateAsync(task2, CancellationToken.None);
        board.BindExecutionContext(task2.Id, "dev-edge-2", task2.Title, branchName: null, worktreePath: lease2.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease2.WorkspacePath, "app.txt"), "updated-2\n");
        VcsCandidateSnapshot snap2 = await dirVcs.CaptureCandidateAsync(board.GetTaskDetail(task2.Id)!.Task, CancellationToken.None);
        config.IndependentDiffReview.TimeoutSeconds = 1;
        config.IndependentDiffReview.PollIntervalMs = 20;
        config.IndependentDiffReview.CancelOnTimeout = true;
        IndependentDiffReviewResult unknownTimedOut = await diffSvc.ReviewCandidateAsync(board.GetTaskDetail(task2.Id)!.Task, snap2, CancellationToken.None);
        Assert.True(unknownTimedOut.Passed);
        Assert.True(adapter.CancelCalls >= 1);
        config.IndependentDiffReview.CancelOnTimeout = false;

        adapter.Mode = EdgeCaseDiffReviewAdapter.BehaviorMode.WriteNeedsChangesOnPoll;
        IndependentDiffReviewResult explicitReject = await diffSvc.ReviewCandidateAsync(board.GetTaskDetail(task2.Id)!.Task, snap2, CancellationToken.None);
        Assert.False(explicitReject.Passed);

        // 3) 非 Git DirectorySnapshotWorkspaceProvider（UsesInPlaceWorkspace=false）走并行审查+ApplyToBaselineAsync，期间 MCP 直接 record_review 即使会话仍 Running 也安全收敛并写回主目录
        config.IndependentDiffReview.RequirePassedVerdict = true;
        adapter.Mode = EdgeCaseDiffReviewAdapter.BehaviorMode.RecordViaMcpDuringPoll;
        adapter.Governance = gov;
        adapter.CancelCalls = 0;
        TaskExecutionCoordinator coord = new(
            board, gitManager: null, registry, new SessionWakeHub(notifier), NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider: dirVcs, governanceService: gov, processRunner: _realProcessRunner, independentDiffReviewService: diffSvc);
        TaskItem dirTask = board.CreateTask(new CreateTaskRequest { Title = "目录隔离并行审查", AutoMerge = true, AllowedScopes = ["app.txt"], PublishImmediately = true });
        board.TryClaimNextQueuedTask(t => t.Id == dirTask.Id);
        VcsWorkspaceLease dirLease = await dirVcs.IsolateAsync(dirTask, CancellationToken.None);
        board.BindExecutionContext(dirTask.Id, "dev-dir", dirTask.Title, branchName: null, worktreePath: dirLease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(dirLease.WorkspacePath, "app.txt"), "directory-delivered\n");
        await coord.SubmitTaskDeliverableAsync(dirTask.Id, "dir submit", CancellationToken.None, skipTestCheck: true);
        await coord.ProcessMergeAsync(board.GetTaskDetail(dirTask.Id)!.Task, CancellationToken.None);
        Assert.Equal(Enum_TaskStatus.Done, board.GetTaskDetail(dirTask.Id)!.Task.Status);
        Assert.True(adapter.CancelCalls >= 1);
        Assert.Equal("directory-delivered\n", await File.ReadAllTextAsync(Path.Combine(repoDir, "app.txt")));
    }

    // 行为: 工作流 ReadOnly 步骤透传 ReadOnlyMode、双向阻断 ReadOnly↔Writable 会话复用，且拒绝复用无 worktree 的预存外部会话
    [Fact]
    public async Task WorkflowCoordinator_ReadOnlyPropagation_AndBidirectionalSessionReuseGuard_WorkCorrectly()
    {
        string repoDir = Path.Combine(_tempDir, "wf-ro-repo");
        Directory.CreateDirectory(repoDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "README.md"), "wf\n");

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "wf-ro-test",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempDir, "wf-ro-data"),
            DefaultAdapter = "wf-stub",
            DefaultModel = "model-a",
            ReviewPolicy = Enum_ReviewPolicy.None,
            RequireTestBeforeSubmit = false,
            RequireWalkthroughByDefault = false,
            RequireParentAuditRound = false,
            ScopeEnforcement = Enum_ScopeEnforcementMode.Off
        };

        string dbPath = cfg.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteWorkflowRunRepository wfRepo = new(taskRepo);
        wfRepo.Initialize();

        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storage = new(taskRepo, cfg, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(taskRepo, new SqliteTaskGovernanceRepository(taskRepo), cfg, storage, notifier, msg);
        BoardRuntimeController runtime = new(cfg, notifier);
        TaskBoardService board = new(taskRepo, cfg, notifier, null, null, msg, runtime, null, att, storage, gov);
        InMemoryIsolatedVcsStub vcs = new(repoDir, baselineId: "base-wf-1");
        runtime.SetWorkspaceIsolationState(vcs.Capabilities.EffectiveIsolationMode, vcs.Capabilities.UsesInPlaceWorkspace, null);

        WfRecordingAdapter adapter = new("wf-stub");
        HarnessAdapterRegistry registry = new([adapter]);
        AdapterPromptProfileResolver profileResolver = new(registry, board);
        SessionWakeHub wakeHub = new(notifier);
        CollaborationWaitHub collabHub = new(board, msg, notifier);
        MergeWaitHub mergeWaitHub = new(board, notifier);
        WorkflowWaitHub wfWaitHub = new(notifier);
        TaskDeliveryGateService gateSvc = new(board, vcs, gov, testQueueService: null, storage);

        WorkflowCoordinator wfCoord = new(
            board, wfRepo, vcs, registry, profileResolver, gateSvc, wfWaitHub,
            _realProcessRunner, Path.Combine(_tempDir, "wf-global"), NullLogger<WorkflowCoordinator>.Instance,
            governanceService: gov, storageService: storage, mergeWaitHub: mergeWaitHub);
        TaskExecutionCoordinator execCoord = new(
            board, gitManager: null, registry, wakeHub, NullLogger<TaskExecutionCoordinator>.Instance,
            collaborationWaitHub: collabHub, mergeWaitHub: mergeWaitHub, messageService: msg,
            promptProfileResolver: profileResolver, vcsProvider: vcs, governanceService: gov,
            processRunner: _realProcessRunner, deliveryGateService: gateSvc);
        execCoord.AttachWorkflowCoordinator(wfCoord);
        wfCoord.AttachTaskCoordinator(execCoord);

        string wfDir = Path.Combine(repoDir, ".agentboard", "workflows");
        Directory.CreateDirectory(wfDir);
        File.WriteAllText(Path.Combine(wfDir, "ro-guard.yaml"), """
            schemaVersion: 1
            id: ro-guard
            name: ReadOnly Reuse Guard
            kind: workflow
            entry: code1
            steps:
              - id: code1
                kind: agent
                workspace: isolated
                session: fresh
                prompt: "step 1 writable"
                next: review
              - id: review
                kind: agent
                workspace: read_only
                session: reuse
                prompt: "step 2 read-only"
                next: code2
              - id: code2
                kind: agent
                workspace: isolated
                session: reuse
                prompt: "step 3 writable reuse attempt"
                next: finish
              - id: finish
                kind: deliver
                mode: auto
            """);
        File.WriteAllText(Path.Combine(wfDir, "ro-entry.yaml"), """
            schemaVersion: 1
            id: ro-entry
            name: ReadOnly PreExisting Guard
            kind: workflow
            entry: ro_check
            steps:
              - id: ro_check
                kind: agent
                workspace: read_only
                session: reuse
                prompt: "inspect only"
                next: finish
              - id: finish
                kind: deliver
                mode: auto
            """);

        // 场景 A: isolated -> read_only (reuse) -> isolated (reuse)
        TaskItem t1 = board.CreateTask(new CreateTaskRequest
        {
            Title = "双向只读复用阻断测试",
            WorkflowId = "repo:ro-guard",
            AdapterName = "wf-stub",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimed1 = board.TryClaimNextQueuedTask(execCoord.CanDispatchTask)!;
        await execCoord.DispatchClaimedTaskAsync(claimed1, CancellationToken.None);

        Assert.Single(adapter.Launches);
        Assert.False(adapter.Launches[0].ReadOnlyMode);
        TaskItem afterStep1 = board.GetTaskDetail(t1.Id)!.Task;
        string s1 = afterStep1.SessionId!;
        string worktree1 = afterStep1.WorktreePath!;
        Assert.False(string.IsNullOrWhiteSpace(worktree1));

        // 推进至 read_only(session: reuse) -> 严禁复用 writable s1，必须新开 ReadOnlyMode=true 且直接只读观察活跃隔离工作区 worktree1
        WorkflowRunRecord run1 = wfRepo.GetRun(afterStep1.WorkflowRunId!)!;
        WorkflowTaskOperationResult advToReview = await wfCoord.AdvanceFromAgentAsync(run1.RunId, new WorkflowAdvanceRequest
        {
            StepToken = run1.CurrentStepToken!,
            Summary = "code1 done"
        }, CancellationToken.None);
        Assert.True(advToReview.Succeeded);
        Assert.Empty(adapter.SentFollowups);
        Assert.Equal(2, adapter.Launches.Count);
        Assert.True(adapter.Launches[1].ReadOnlyMode);
        Assert.Equal(worktree1, adapter.Launches[1].WorktreePath);
        TaskItem afterStep2 = board.GetTaskDetail(t1.Id)!.Task;
        string s2 = afterStep2.SessionId!;
        Assert.NotEqual(s1, s2);
        Assert.Equal(worktree1, afterStep2.WorktreePath);

        // 推进至 isolated(session: reuse) -> 严禁复用 read_only s2，必须新开 ReadOnlyMode=false 且 cwd=worktree1
        WorkflowTaskOperationResult advToCode2 = await wfCoord.AdvanceFromAgentAsync(run1.RunId, new WorkflowAdvanceRequest
        {
            StepToken = advToReview.Run!.CurrentStepToken!,
            Summary = "review done"
        }, CancellationToken.None);
        Assert.True(advToCode2.Succeeded);
        Assert.Empty(adapter.SentFollowups);
        Assert.Equal(3, adapter.Launches.Count);
        Assert.False(adapter.Launches[2].ReadOnlyMode);
        Assert.Equal(worktree1, adapter.Launches[2].WorktreePath);
        Assert.NotEqual(s2, board.GetTaskDetail(t1.Id)!.Task.SessionId);

        // 场景 B: 无 worktree 的预存外部会话进入 read_only(session: reuse) -> 严禁复用外部会话
        TaskItem t2 = board.CreateTask(new CreateTaskRequest
        {
            Title = "无Worktree外部会话不复用进ReadOnly",
            WorkflowId = "repo:ro-entry",
            AdapterName = "wf-stub",
            Model = "model-a",
            PublishImmediately = true
        });
        TaskItem claimed2 = board.TryClaimNextQueuedTask(t => t.Id == t2.Id && execCoord.CanDispatchTask(t))!;
        board.BindExecutionContext(claimed2.Id, "ext-writable-session", t2.Title, branchName: null, worktreePath: null, adapterName: "wf-stub", model: "model-a");
        await execCoord.DispatchClaimedTaskAsync(board.GetTaskDetail(t2.Id)!.Task, CancellationToken.None);
        Assert.Empty(adapter.SentFollowups);
        Assert.Equal(4, adapter.Launches.Count);
        Assert.True(adapter.Launches[3].ReadOnlyMode);
        Assert.Equal(repoDir, adapter.Launches[3].WorktreePath);
        Assert.NotEqual("ext-writable-session", board.GetTaskDetail(t2.Id)!.Task.SessionId);
    }

    // 行为: record_parent_audit 省略 auditedCommitHash 且基线为空白字符串时，MCP 与工作流桥接路径均回退至最近 Done 子单的 MergedCommitHash
    [Fact]
    public async Task RecordParentAudit_OmittedCommitHash_SkipsWhitespaceBaselineAndFallsBackToSubtaskMergedCommit()
    {
        string dbPath = Path.Combine(_tempDir, "parent-audit-fallback.db");
        string repoDir = Path.Combine(_tempDir, "parent-audit-repo");
        Directory.CreateDirectory(repoDir);

        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardProjectConfig config = new()
        {
            RepositoryId = "audit-fallback",
            RepositoryRoot = repoDir,
            DataDirectory = Path.Combine(_tempDir, "audit-fallback-data"),
            RequireParentAuditRound = true
        };
        BoardChangeNotifier notifier = new();
        TaskAttachmentService att = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, att);
        TaskMessageService msg = new(taskRepo, new SqliteTaskMessageRepository(dbPath), notifier);
        TaskGovernanceService gov = new(taskRepo, govRepo, config, storage, notifier, msg);
        TaskBoardService board = new(taskRepo, config, notifier, null, null, msg, new BoardRuntimeController(config, notifier), null, att, storage, gov);
        InMemoryIsolatedVcsStub emptyBaselineVcs = new(repoDir, baselineId: "   ");

        TaskItem parent = board.CreateTask(new CreateTaskRequest { Title = "父单提交回退", PublishImmediately = true });
        TaskItem child = board.CreateTask(new CreateTaskRequest { Title = "已完成子单", ParentTaskId = parent.Id, PublishImmediately = true });
        board.TryClaimNextQueuedTask(t => t.Id == child.Id);
        board.MarkCompletedManually(child.Id, commitHash: "sub-merged-abc123", completionSummary: "done");

        // 1) MCP 通道省略 auditedCommitHash 时跳过空白基线并回退到 Done 子单提交
        TaskExecutionCoordinator coord = new(
            board, gitManager: null, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            NullLogger<TaskExecutionCoordinator>.Instance, messageService: msg, vcsProvider: emptyBaselineVcs, governanceService: gov);
        BoardMcpToolDispatcher mcp = new(
            board, coord, new HarnessAdapterRegistry([]), new SessionWakeHub(notifier),
            messageService: msg, vcsProvider: emptyBaselineVcs, governanceService: gov);

        using JsonDocument mcpRes = await CallMcpAsync(mcp, "board_manage_governance", new
        {
            taskId = parent.Id,
            action = "record_parent_audit",
            verdict = "NeedsChanges",
            auditorId = "aud-mcp-fallback",
            findings = new[] { "[P1] 需要补测试" }
        });
        JsonElement sc = mcpRes.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.Equal("sub-merged-abc123", sc.GetProperty("auditedCommitHash").GetString());

        // 2) Workflow TaskDeliveryGateService 桥接路径在基线返回空字符串时同样回退到最新 Done 子单提交
        TaskItem child2 = board.CreateTask(new CreateTaskRequest { Title = "更新的已完成子单", ParentTaskId = parent.Id, PublishImmediately = true });
        board.TryClaimNextQueuedTask(t => t.Id == child2.Id);
        board.MarkCompletedManually(child2.Id, commitHash: "sub-merged-xyz999", completionSummary: "done2");

        TaskDeliveryGateService gateSvc = new(board, emptyBaselineVcs, gov, testQueueService: null, storage);
        TaskDetailSnapshot detail = board.GetTaskDetail(parent.Id)!;
        WorkflowRunRecord fakeRun = new()
        {
            RunId = "wfr-audit-1",
            WorkflowId = "builtin:parent-wrapup-audit",
            TaskId = parent.Id
        };
        WorkflowStepExecutionRecord fakeExec = new()
        {
            ExecutionId = "wfe-audit-1",
            RunId = fakeRun.RunId,
            StepId = "audit"
        };
        CompiledWorkflowStep fakeStep = new()
        {
            Id = "audit",
            LocalStepId = "audit",
            Kind = WorkflowStepKind.Agent,
            GovernanceBridge = WorkflowGovernanceBridge.RecordParentAudit,
            Prompt = "audit"
        };
        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(fakeRun, new CompiledWorkflowGraph
        {
            WorkflowId = "builtin:parent-wrapup-audit",
            Steps = [fakeStep]
        }, fakeStep);

        await gateSvc.ApplyGovernanceBridgeAsync(detail, fakeRun, fakeExec, fakeStep, composed, new WorkflowAdvanceRequest
        {
            StepToken = "tok-1",
            Verdict = "Passed",
            Summary = "桥接审计通过",
            Fields = new Dictionary<string, string> { ["auditorId"] = "aud-bridge-fallback" }
        }, CancellationToken.None);

        TaskParentAuditRound? latestAudit = govRepo.GetLatestParentAuditRound(parent.Id);
        Assert.NotNull(latestAudit);
        Assert.Equal("aud-bridge-fallback", latestAudit!.AuditorId);
        Assert.Equal("sub-merged-xyz999", latestAudit.AuditedCommitHash);
    }

    private sealed class WfRecordingAdapter(string name) : IHarnessAdapter
    {
        private int _seq;
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public List<AdapterLaunchRequest> Launches { get; } = [];
        public List<(string SessionId, string Prompt)> SentFollowups { get; } = [];
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            Launches.Add(request);
            return Task.FromResult(new AdapterLaunchResult { SessionId = $"wf-s-{Interlocked.Increment(ref _seq)}", SessionTitle = request.SessionTitle });
        }
        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            SentFollowups.Add((sessionId, prompt));
            return Task.FromResult(true);
        }
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class InMemoryIsolatedVcsStub(string repoRoot, string? baselineId) : IVcsWorkspaceProvider
    {
        private int _isoSeq;
        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Directory,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.Isolated,
            UsesInPlaceWorkspace = false,
            SupportsLocalCommit = false
        };
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult(baselineId);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath));
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            string wt = Path.Combine(repoRoot, "..", $"wt-{task.Id}-{Interlocked.Increment(ref _isoSeq)}");
            Directory.CreateDirectory(wt);
            return Task.FromResult(new VcsWorkspaceLease { WorkspacePath = wt, BranchName = $"task/{task.Id}", BaselineId = baselineId ?? string.Empty });
        }
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["Src/App.cs"], StringComparer.OrdinalIgnoreCase));
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = baselineId ?? string.Empty, Fingerprint = "fp-wf-1", IsClean = true });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "ref-1", TreeOrManifestHash = "fp-wf-1" });
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
    }

    private sealed class EdgeCaseDiffReviewAdapter(string name) : IHarnessAdapter
    {
        public enum BehaviorMode { WritePassedOnPoll, WriteNeedsChangesOnPoll, StickUnknown, RecordViaMcpDuringPoll }
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public BehaviorMode Mode { get; set; } = BehaviorMode.WritePassedOnPoll;
        public TaskGovernanceService? Governance { get; set; }
        public int CancelCalls { get; set; }
        private int _seq;
        private string? _verdictFile;
        private long _lastTaskId;
        private string? _lastFp;

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            _lastTaskId = request.Task.Id;
            Match mFile = Regex.Match(request.Prompt, @"`([^`]*diff-review-[^`]+\.json)`");
            _verdictFile = mFile.Success ? mFile.Groups[1].Value : null;
            Match mFp = Regex.Match(request.Prompt, @"候选指纹：`([^`]+)`");
            _lastFp = mFp.Success ? mFp.Groups[1].Value : "fp-unknown";
            return Task.FromResult(new AdapterLaunchResult { SessionId = $"edge-{Interlocked.Increment(ref _seq)}", SessionTitle = request.SessionTitle });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            if (Mode == BehaviorMode.StickUnknown)
            {
                return Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Unknown });
            }

            if (Mode == BehaviorMode.RecordViaMcpDuringPoll && Governance is not null && !string.IsNullOrWhiteSpace(_lastFp))
            {
                Governance.RecordReview(_lastTaskId, Enum_ReviewVerdict.Passed, null, _lastFp, null, null, null, ["via-mcp"], "mcp-reviewer", "agent");
                return Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
            }

            if (!string.IsNullOrWhiteSpace(_verdictFile))
            {
                Directory.CreateDirectory(Path.GetDirectoryName(_verdictFile)!);
                string payload = Mode == BehaviorMode.WriteNeedsChangesOnPoll
                    ? """{"verdict":"NeedsChanges","summary":"explicit reject","findings":["bad"]}"""
                    : """{"verdict":"Passed","summary":"clean","findings":[]}""";
                File.WriteAllText(_verdictFile, payload, new UTF8Encoding(false));
            }
            return Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
        {
            CancelCalls++;
            return Task.FromResult(true);
        }
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private async Task<(string MainRepo, string WorktreeRoot)> InitGitRepoPairAsync(string name)
    {
        string remoteBare = Path.Combine(_tempDir, $"{name}-remote.git");
        string mainRepo = Path.Combine(_tempDir, $"{name}-main");
        string wtRoot = Path.Combine(_tempDir, $"{name}-wt");
        Directory.CreateDirectory(remoteBare);
        Directory.CreateDirectory(mainRepo);

        await RunGitAsync(["init", "--bare", "--initial-branch=main"], remoteBare);
        await RunGitAsync(["init", "--initial-branch=main"], mainRepo);
        await RunGitAsync(["config", "user.name", "Tester"], mainRepo);
        await RunGitAsync(["config", "user.email", "tester@local"], mainRepo);
        await RunGitAsync(["remote", "add", "origin", remoteBare], mainRepo);
        await File.WriteAllTextAsync(Path.Combine(mainRepo, "README.md"), "init\n");
        await RunGitAsync(["add", "-A"], mainRepo);
        await RunGitAsync(["commit", "-m", "init"], mainRepo);
        await RunGitAsync(["push", "-u", "origin", "main"], mainRepo);
        return (mainRepo, wtRoot);
    }

    private async Task CommitFileAsync(string workdir, string relPath, string content, string msg)
    {
        string full = Path.Combine(workdir, relPath.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(full)!);
        await File.WriteAllTextAsync(full, content);
        await RunGitAsync(["add", "-A"], workdir);
        await RunGitAsync(["commit", "-m", msg], workdir);
    }

    private async Task<string> GetGitHeadAsync(string workdir)
    {
        CommandExecutionResult res = await _realProcessRunner.RunAsync("git", ["rev-parse", "HEAD"], workdir, TimeSpan.FromSeconds(15), CancellationToken.None);
        Assert.True(res.Succeeded, res.CombinedOutput);
        return res.StandardOutput.Trim();
    }

    private async Task RunGitAsync(IReadOnlyList<string> args, string workdir)
    {
        CommandExecutionResult res = await _realProcessRunner.RunAsync("git", args, workdir, TimeSpan.FromSeconds(30), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
    }

    private static async Task<JsonDocument> CallMcpAsync(BoardMcpToolDispatcher mcp, string name, object arguments)
    {
        string raw = (await mcp.HandleJsonRpcAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name, arguments }
        }), CancellationToken.None))!;
        return JsonDocument.Parse(raw);
    }

    private sealed class RecordingPaseoRunner : IPaseoCliRunner
    {
        public List<IReadOnlyList<string>> Invocations { get; } = [];
        public bool IsCliInstalled => true;
        public string? ResolvedCliPath => "paseo";
        public bool SupportsDirectMultiLineArgs => true;

        public Task<PaseoCliResult> RunAsync(IReadOnlyList<string> arguments, string? workingDirectory, CancellationToken cancellationToken)
        {
            Invocations.Add(arguments.ToList());
            string cmd = arguments.Count > 0 ? arguments[0] : string.Empty;
            string sub = arguments.Count > 1 ? arguments[1] : string.Empty;
            PaseoCliResult result = cmd switch
            {
                "workspace" when sub == "ls" => new PaseoCliResult(0, "[]", string.Empty),
                "project" when sub == "ls" => new PaseoCliResult(0, "[]", string.Empty),
                "workspace" when sub == "create" => new PaseoCliResult(0, """{"workspaceId":"wks_ro_11"}""", string.Empty),
                "run" => new PaseoCliResult(0, """{"agent":{"id":"ag_ro_11"}}""", string.Empty),
                _ => new PaseoCliResult(0, "{}", string.Empty)
            };
            return Task.FromResult(result);
        }
    }

    private sealed class StaticHttpFactory(Func<HttpRequestMessage, HttpResponseMessage> handler) : IHttpClientFactory
    {
        public HttpClient CreateClient(string name) => new(new StubHttpMessageHandler(handler));
    }

    private sealed class StubHttpMessageHandler(Func<HttpRequestMessage, HttpResponseMessage> handler) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            Task.FromResult(handler(request));
    }

    private sealed class ControllableDiffReviewAdapter(string name) : IHarnessAdapter
    {
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public AdapterLaunchRequest? LastRequest { get; private set; }
        public List<AdapterLaunchRequest> LaunchHistory { get; } = [];
        public string NextVerdictJson { get; set; } = """{"verdict":"Passed","summary":"ok","findings":[]}""";
        public string? MutateWorktreeRelativePath { get; set; }
        public Action<AdapterLaunchRequest>? OnLaunch { get; set; }
        public Action? OnStatusFinished { get; set; }
        private int _seq;
        private string? _pendingVerdictFile;

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LastRequest = request;
            LaunchHistory.Add(request);
            OnLaunch?.Invoke(request);

            if (!string.IsNullOrWhiteSpace(MutateWorktreeRelativePath) && !string.IsNullOrWhiteSpace(request.WorktreePath))
            {
                string target = Path.Combine(request.WorktreePath, MutateWorktreeRelativePath.Replace('/', Path.DirectorySeparatorChar));
                Directory.CreateDirectory(Path.GetDirectoryName(target)!);
                File.WriteAllText(target, "unauthorized edit by reviewer\n");
            }

            // 记录提示词中的 verdictFilePath，在 GetSessionStatusAsync 时落盘，以真实覆盖轮询与结束时序
            Match match = Regex.Match(request.Prompt, @"`([^`]*diff-review-[^`]+\.json)`");
            _pendingVerdictFile = match.Success ? match.Groups[1].Value : null;

            string sid = $"rev-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            if (!string.IsNullOrWhiteSpace(_pendingVerdictFile))
            {
                Directory.CreateDirectory(Path.GetDirectoryName(_pendingVerdictFile)!);
                File.WriteAllText(_pendingVerdictFile, NextVerdictJson, new UTF8Encoding(false));
            }
            OnStatusFinished?.Invoke();
            return Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle, Summary = NextVerdictJson });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class StubInPlaceVcsProvider(string workspaceDir, Action onApply) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => new()
        {
            VcsKind = Enum_VcsKind.Directory,
            EffectiveIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
            UsesInPlaceWorkspace = true,
            SupportsLocalCommit = false
        };

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("base-1");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease { WorkspacePath = workspaceDir, BaselineId = "base-1" });
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(["a.txt"], StringComparer.OrdinalIgnoreCase));
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-1",
                Fingerprint = "fp-inplace-fixed",
                ChangedPaths = new HashSet<string>(["a.txt"], StringComparer.OrdinalIgnoreCase),
                Files = new Dictionary<string, VcsFileEntry>(StringComparer.OrdinalIgnoreCase)
                {
                    ["a.txt"] = new() { RelativePath = "a.txt", ChangeKind = VcsFileChangeKind.Modified, Sha256 = "sha1" }
                },
                IsClean = true
            });
        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) => Task.FromResult<byte[]?>(null);
        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
        {
            onApply();
            return Task.FromResult(new VcsApplyResult
            {
                Succeeded = true,
                DeliveredRef = "snap-1",
                TreeOrManifestHash = "fp-inplace-fixed"
            });
        }
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(false);
    }
}
