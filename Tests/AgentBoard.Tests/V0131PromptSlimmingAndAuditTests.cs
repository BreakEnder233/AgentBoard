using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Server.Endpoints.Requests;
using AgentBoard.Server.Services;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Extensions.Logging.Abstractions;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// v0.13.1 Track B 提示词瘦身与上下文经济性回归测试：
/// 1) #B2：ParentIndependentAuditService >10 KB 聚合 Diff 自动落盘 audits/round-{n}.patch + .internal/ 临时目录 + 禁止冗余全量 dotnet test（含非 Git Directory 模式）；
/// 2) #B4：InPlace 休眠恢复去重瘦身（<=350 B，严格区分只读/可写）+ FreshSession 断点续跑保留上下文；
/// 3) #B4：只读 review 步骤大父单 context.md 改 1 行指针（保留 implement 内联）、清理前置 wfe_ ID、压缩父单子单交付汇总与修复审计条嵌套双括号；
/// 4) #C1：TaskContextHydrator 解析 C# 元组返回类型准确提取方法名并过滤 static 等修饰符黑名单；
/// 5) #C2/#C3：explore-and-adversarial-design.yaml 补全 batch-draft.json 最小契约 + WorkflowPromptComposer 紧凑退出门禁标题。
/// </summary>
public sealed class V0131PromptSlimmingAndAuditTests : IDisposable
{
    private readonly string _tempRoot;
    private readonly ProcessRunner _processRunner = new();

    public V0131PromptSlimmingAndAuditTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v0131-trackb-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            AgentBoard.Tests.TestHelpers.TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempRoot);
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理延迟
        }
    }

    // 行为: #B2 父单审计聚合 Diff >10 KB 时自动落盘 audits/round-1.patch，PromptTempDirectory 使用 .internal/，Prompt 仅内联 diff --stat 与路径指针并禁止冗余全量 dotnet test（含非 Git Directory 模式）；<=10 KB 保持直接内联
    [Fact]
    public async Task ParentIndependentAuditService_LargeDiff_OffloadsToPatch_UsesInternalPromptTempDir_AndForbidsRedundantFullTest()
    {
        string dirRepo = Path.Combine(_tempRoot, "dir-audit-repo");
        string dataDir = Path.Combine(_tempRoot, "dir-audit-data");
        string wtRoot = Path.Combine(_tempRoot, "dir-audit-wt");
        Directory.CreateDirectory(Path.Combine(dirRepo, "Src"));
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtRoot);

        await File.WriteAllTextAsync(
            Path.Combine(dirRepo, "Src", "BigFeature.cs"),
            "public sealed class BigFeature\n{\n    public int BaseVersion => 1;\n}\n",
            new UTF8Encoding(false));

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-b2-dir",
            RepositoryName = "B2DirRepo",
            RepositoryRoot = dirRepo,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Directory,
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3,
            IndependentDiffReview = new IndependentDiffReviewConfig
            {
                AdapterName = "audit-capture",
                Model = "flash",
                TimeoutSeconds = 30,
                PollIntervalMs = 20
            }
        };

        string dbPath = Path.Combine(dataDir, "board.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        SqliteTaskGovernanceRepository govRepo = new(taskRepo);
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attSvc = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, cfg, notifier);
        TaskStorageService storageSvc = new(taskRepo, cfg, notifier, attSvc);
        TaskGovernanceService govSvc = new(taskRepo, govRepo, cfg, storageSvc, notifier);
        TaskBoardService boardSvc = new(taskRepo, cfg, notifier, attachmentService: attSvc, storageService: storageSvc, governanceService: govSvc);
        using DirectorySnapshotWorkspaceProvider dirVcs = new(cfg);

        AdapterLaunchRequest? capturedRequest = null;
        CapturingAuditAdapter adapter = new("audit-capture", req =>
        {
            capturedRequest = req;
            return "```json\n{\"verdict\":\"Passed\",\"summary\":\"跨子单集成无阻塞项\",\"findings\":[]}\n```";
        });

        ParentIndependentAuditService auditSvc = new(
            boardSvc,
            new HarnessAdapterRegistry([adapter]),
            dirVcs,
            _processRunner,
            govSvc,
            NullLogger<ParentIndependentAuditService>.Instance);

        TaskItem parent = boardSvc.CreateTask(new CreateTaskRequest
        {
            Title = "大 Diff 父单审计",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AdapterName = "audit-capture",
            PublishImmediately = false
        });
        TaskItem child = boardSvc.CreateTask(new CreateTaskRequest
        {
            Title = "大改动子单",
            ParentTaskId = parent.Id,
            AdapterName = "audit-capture",
            PublishImmediately = true
        });
        boardSvc.TryClaimNextQueuedTask(t => t.Id == child.Id);
        VcsWorkspaceLease lease = await dirVcs.IsolateAsync(boardSvc.GetTaskDetail(child.Id)!.Task, CancellationToken.None);
        boardSvc.BindExecutionContext(child.Id, "sess-child-1", child.Title, null, lease.WorkspacePath);

        // 构造 > 16 KB 的大变更文件，确保非 Git Directory 聚合 Diff 远超 10 KB 内联上限
        StringBuilder bigCode = new();
        bigCode.AppendLine("public sealed class BigFeature");
        bigCode.AppendLine("{");
        for (int i = 0; i < 320; i++)
        {
            bigCode.AppendLine($"    public string ComputePayload_{i:D3}() => \"payload_segment_{i:D3}_{new string('X', 36)}\";");
        }
        bigCode.AppendLine("}");
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Src", "BigFeature.cs"), bigCode.ToString(), new UTF8Encoding(false));

        VcsApplyResult applied = await dirVcs.ApplyToBaselineAsync(boardSvc.GetTaskDetail(child.Id)!.Task, null, null, CancellationToken.None);
        Assert.True(applied.Succeeded);
        boardSvc.MarkSubmittedForMerge(child.Id, "完成 BigFeature 批量实现");
        boardSvc.MarkMergeSucceeded(child.Id, applied.DeliveredRef!, changedFiles: applied.DeliveredFiles.Keys.ToList());

        ParentIndependentAuditResult result = await auditSvc.RunAuditRoundAsync(parent.Id, CancellationToken.None);
        Assert.True(result.Succeeded, result.Summary);
        Assert.Equal(Enum_ReviewVerdict.Passed, result.Verdict);
        Assert.NotNull(capturedRequest);

        // 1) PromptTempDirectory 指向 task-{id}/.internal 且目录已创建
        string parentStorageDir = storageSvc.GetTaskStorageDir(parent.Id, createIfMissing: false);
        string expectedInternalDir = Path.Combine(parentStorageDir, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);
        Assert.Equal(expectedInternalDir, capturedRequest!.PromptTempDirectory);
        Assert.True(Directory.Exists(expectedInternalDir));

        // 2) >10 KB Diff 已落盘至 audits/round-1.patch
        string expectedPatchPath = Path.Combine(parentStorageDir, "audits", "round-1.patch");
        Assert.True(File.Exists(expectedPatchPath), $"未生成预期的补丁文件：{expectedPatchPath}");
        string patchContent = await File.ReadAllTextAsync(expectedPatchPath, Encoding.UTF8);
        Assert.True(Encoding.UTF8.GetByteCount(patchContent) > BoardCoreConsts.DEFAULT_STEP_DIFF_INLINE_MAX_BYTES);
        Assert.Contains("ComputePayload_319", patchContent, StringComparison.Ordinal);

        // 3) Prompt 不内联原始 ```diff 大块，仅内联 diff --stat 与补丁绝对路径指针
        Assert.DoesNotContain("```diff", capturedRequest.Prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("ComputePayload_319", capturedRequest.Prompt, StringComparison.Ordinal);
        Assert.Contains("diff --stat", capturedRequest.Prompt, StringComparison.Ordinal);
        Assert.Contains("Src/BigFeature.cs", capturedRequest.Prompt, StringComparison.Ordinal);
        Assert.Contains(expectedPatchPath, capturedRequest.Prompt, StringComparison.Ordinal);

        // 4) 包含明确的防冗余全量 dotnet test 指令
        Assert.Contains("严禁重复裸跑全量 `dotnet test` / 完整测试套件", capturedRequest.Prompt, StringComparison.Ordinal);
        Assert.Contains("跨子单集成缺口、架构红线、契约一致性与遗漏回归风险", capturedRequest.Prompt, StringComparison.Ordinal);

        // 5) <= 10 KB 小 Diff 仍直接内联，保持小单便捷
        string smallPrompt = ParentIndependentAuditService.BuildParentAuditPrompt(
            parent,
            [child],
            ["Src/Small.cs"],
            "--- a/Src/Small.cs\n+++ b/Src/Small.cs\n@@ -1 +1 @@\n-old\n+new\n",
            roundNumber: 1,
            maxRounds: 3,
            previousRound: null,
            verdictFilePath: Path.Combine(parentStorageDir, "audits", "verdict.json"),
            vcs: VcsCapabilities.DirectoryDefault);
        Assert.Contains("```diff", smallPrompt, StringComparison.Ordinal);
        Assert.Contains("+new", smallPrompt, StringComparison.Ordinal);
    }

    // 行为: #B4 原地续跑消息去重瘦身（<=350 B），严格区分只读审查与可写实现；FreshSession 断点摘要仍保留完整接棒上下文
    [Fact]
    public async Task InPlaceResumePrompt_IsSlimmed_DistinguishesReadOnlyAndWritable_WhileFreshCheckpointKeepsContext()
    {
        TaskItem writableTask = new()
        {
            Id = 88,
            Title = "隔离实现工单",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            BranchName = "task/88-impl",
            BaselineCommitHash = "deadbeef1234",
            SessionId = "sess-old-88"
        };
        TaskItem readOnlyTask = new()
        {
            Id = 89,
            Title = "只读方案审查工单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            SessionLaunchedReadOnly = true,
            SessionId = "sess-old-89"
        };

        const string reason = "夜间静音计划结束，自动恢复";
        string inPlaceWrite = TaskResumeAndSteeringService.BuildInPlaceResumePrompt(writableTask, reason);
        string inPlaceReadOnly = TaskResumeAndSteeringService.BuildInPlaceResumePrompt(readOnlyTask, reason);
        string wfInPlaceReview = TaskResumeAndSteeringService.BuildWorkflowInPlaceResumePrompt("verify_and_review/review", reason, isReadOnly: true);
        string wfInPlaceImpl = TaskResumeAndSteeringService.BuildWorkflowInPlaceResumePrompt("implement", reason, isReadOnly: false);

        // 1) 原地续跑体积极简（<= 350 B），零原因重复，不夹带旧 SessionId/分支/VCS/文件清单
        Assert.True(Encoding.UTF8.GetByteCount(inPlaceWrite) <= 350, $"inPlaceWrite 过长：{Encoding.UTF8.GetByteCount(inPlaceWrite)} B");
        Assert.True(Encoding.UTF8.GetByteCount(inPlaceReadOnly) <= 350, $"inPlaceReadOnly 过长：{Encoding.UTF8.GetByteCount(inPlaceReadOnly)} B");
        Assert.True(Encoding.UTF8.GetByteCount(wfInPlaceReview) <= 350, $"wfInPlaceReview 过长：{Encoding.UTF8.GetByteCount(wfInPlaceReview)} B");
        Assert.True(Encoding.UTF8.GetByteCount(wfInPlaceImpl) <= 350, $"wfInPlaceImpl 过长：{Encoding.UTF8.GetByteCount(wfInPlaceImpl)} B");

        Assert.Equal(1, CountOccurrences(inPlaceWrite, reason));
        Assert.Equal(1, CountOccurrences(wfInPlaceReview, reason));
        Assert.DoesNotContain("- 恢复原因：", wfInPlaceReview, StringComparison.Ordinal);
        Assert.DoesNotContain("VCS 模式", wfInPlaceReview, StringComparison.Ordinal);
        Assert.DoesNotContain("sess-old-88", inPlaceWrite, StringComparison.Ordinal);
        Assert.DoesNotContain("task/88-impl", inPlaceWrite, StringComparison.Ordinal);

        // 2) 严格区分只读审查 vs 可写实现，绝不对只读 review 输出“切勿覆盖已完成修改”
        Assert.Contains("只读", wfInPlaceReview, StringComparison.Ordinal);
        Assert.Contains("切勿修改代码", wfInPlaceReview, StringComparison.Ordinal);
        Assert.DoesNotContain("切勿重复覆盖", wfInPlaceReview, StringComparison.Ordinal);
        Assert.DoesNotContain("切勿覆盖", wfInPlaceReview, StringComparison.Ordinal);

        Assert.Contains("切勿修改代码", inPlaceReadOnly, StringComparison.Ordinal);
        Assert.Contains("从断点继续完成", wfInPlaceImpl, StringComparison.Ordinal);
        Assert.Contains("从断点继续完成", inPlaceWrite, StringComparison.Ordinal);

        // 3) FreshSession 断点摘要仍保留工作区、VCS 与已改动文件清单
        string repoDir = Path.Combine(_tempRoot, "resume-dir-repo");
        string dataDir = Path.Combine(_tempRoot, "resume-dir-data");
        string wtDir = Path.Combine(_tempRoot, "resume-dir-wt");
        Directory.CreateDirectory(repoDir);
        Directory.CreateDirectory(dataDir);
        Directory.CreateDirectory(wtDir);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "app.cs"), "v1\n", new UTF8Encoding(false));

        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-resume",
            RepositoryName = "ResumeRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory
        };
        string dbPath = Path.Combine(dataDir, "resume.db");
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        TaskBoardService board = new(taskRepo, cfg, new BoardChangeNotifier());
        using DirectorySnapshotWorkspaceProvider vcs = new(cfg);
        HarnessAdapterRegistry registry = new([]);
        TaskResumeAndSteeringService svc = new(
            board,
            vcs,
            registry,
            new AdapterPromptProfileResolver(registry, board),
            NullLogger.Instance,
            getWorkflowCoordinator: () => null,
            isAdapterAvailable: _ => true,
            syncIsolationStateToRuntime: () => { },
            isDispatchInFlight: _ => false,
            enterInFlightDispatch: _ => { },
            exitInFlightDispatch: _ => { },
            resolvePlanOnlyLaunchPolicy: (_, _, _) => (false, false, Enum_ReadOnlyModeKind.None),
            resolveEffectiveLaunchModel: (_, _) => null,
            getDispatchRetryDelayAsync: () => static (_, _) => Task.CompletedTask);

        TaskItem created = board.CreateTask(new CreateTaskRequest { Title = "新启接棒单", PublishImmediately = true });
        board.TryClaimNextQueuedTask(t => t.Id == created.Id);
        VcsWorkspaceLease lease = await vcs.IsolateAsync(created, CancellationToken.None);
        board.BindExecutionContext(created.Id, "sess-fresh-old", created.Title, "task/fresh-1", lease.WorkspacePath);
        await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "app.cs"), "v2\n", new UTF8Encoding(false));

        string freshCheckpoint = await svc.BuildVcsNeutralResumeCheckpointAsync(board.GetTask(created.Id)!, reason, CancellationToken.None);
        Assert.Contains("Directory", freshCheckpoint, StringComparison.Ordinal);
        Assert.Contains("app.cs", freshCheckpoint, StringComparison.Ordinal);
        Assert.Contains("task/fresh-1", freshCheckpoint, StringComparison.Ordinal);
    }

    // 行为: #B4 只读 review 步骤大父单 context.md 改为 1 行路径指针（保留 implement 内联）；清理前置 wfe_ ID、压缩父单子单汇总并修复审计条双括号
    [Fact]
    public void TaskPromptBuilder_ReadOnlyReview_UsesParentContextPointer_AndCleansResidualNoise()
    {
        BoardProjectConfig cfg = new()
        {
            RepositoryId = "repo-b4",
            RepositoryName = "B4Repo",
            RepositoryRoot = "D:/Workspace/B4Repo",
            BaseBranch = "main",
            RequireParentAuditRound = true,
            MaxParentAuditRounds = 3
        };

        string bigParentContext = "# 父单共享调研底稿\n" + string.Join("\n", Enumerable.Range(1, 140).Select(i => $"- 架构细节段落 #{i:D3}：{new string('K', 45)}"));
        int bigContextBytes = Encoding.UTF8.GetByteCount(bigParentContext);
        Assert.True(bigContextBytes > 6000);

        TaskDetailSnapshot childDetail = new()
        {
            Task = new TaskItem
            {
                Id = 702,
                ParentTaskId = 700,
                Title = "子单实现与审查",
                Description = "完成核心模块",
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = "builtin:direct-feature"
            },
            ParentTask = new TaskItem
            {
                Id = 700,
                Title = "统筹父单",
                Status = Enum_TaskStatus.Waiting
            },
            ParentContext = new ParentContextSnapshot
            {
                ParentTaskId = 700,
                ParentTitle = "统筹父单",
                SharedContextDocRelativePath = "context.md",
                SharedContextDocAbsolutePath = "C:/data/task-storage/task-700/context.md",
                SharedContextInlineContent = bigParentContext,
                SharedContextTotalBytes = bigContextBytes,
                SharedContextTotalLines = 141
            },
            Prerequisites =
            [
                new PrerequisiteHandoff
                {
                    TaskId = 701,
                    Title = "前置基础子单",
                    Status = Enum_TaskStatus.Done,
                    MergedCommitHash = "abcdef1234567890",
                    ChangedFiles = ["Src/Core/A.cs"],
                    ReviewSummary = "Passed（workflow:verify_and_review/review:wfe_9f8e7d6c5b）"
                },
                new PrerequisiteHandoff
                {
                    TaskId = 7001,
                    Title = "命名评审前置单",
                    Status = Enum_TaskStatus.Done,
                    MergedCommitHash = "1234567890abcdef",
                    ChangedFiles = ["Src/Core/B.cs"],
                    ReviewSummary = "Passed（review-bot）：无回归"
                }
            ],
            StorageDirPath = "C:/data/task-storage/task-702",
            Dependents = [],
            Events = []
        };

        // 1) 只读 review 步骤：>1024 B 的父单 context.md 改为 1 行路径指针，省去 ~7 KB 全文内联
        string reviewPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            childDetail,
            cfg,
            stepId: "verify_and_review/review",
            stepPrompt: "## 工作流步骤：独立审查 (`verify_and_review/review`)\n请审查改动。",
            worktreePath: null,
            branchName: "task/702",
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Paseo,
            readOnlyWorkingDir: "D:/wt/702",
            isReviewStep: true);

        Assert.Contains("父单共享底稿：`C:/data/task-storage/task-700/context.md`（按需查阅，不全文内联）", reviewPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("架构细节段落 #050", reviewPrompt, StringComparison.Ordinal);

        // 2) implement 步骤保留完整内联能力
        string implPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            childDetail,
            cfg,
            stepId: "implement",
            stepPrompt: "## 工作流步骤：实现 (`implement`)\n编写代码。",
            worktreePath: "D:/wt/702",
            branchName: "task/702",
            workspaceMode: "isolated",
            promptProfile: HarnessPromptProfile.Paseo);

        Assert.Contains("架构细节段落 #050", implPrompt, StringComparison.Ordinal);
        Assert.True(
            Encoding.UTF8.GetByteCount(implPrompt) - Encoding.UTF8.GetByteCount(reviewPrompt) > 5500,
            "只读 review 指针化相对 implement 内联应至少节省 5.5 KB");

        // 3) 前置已完成工单交付记录：剥离 workflow:...:wfe_... 内部 ID，保留干净审查结论与命名评审者
        Assert.Contains("审查：Passed", reviewPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("wfe_9f8e7d6c5b", reviewPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("workflow:verify_and_review/review", reviewPrompt, StringComparison.Ordinal);
        Assert.Contains("审查：Passed（review-bot）：无回归", reviewPrompt, StringComparison.Ordinal);

        // 4) 父单收尾 ## 全部子工单交付汇总：<=5 文件内联，>5 文件展示前 3 个 + 等共 N 个文件 + 索引路径；审计第 1 条无嵌套双括号
        List<string> manyFiles = Enumerable.Range(1, 14).Select(i => $"Src/Module/File_{i:D2}.cs").ToList();
        TaskDetailSnapshot parentWrapUp = new()
        {
            Task = new TaskItem
            {
                Id = 700,
                Title = "统筹父单收尾",
                Description = "验收所有子单成果",
                ExecutionMode = Enum_ExecutionMode.PlanOnly
            },
            Subtasks =
            [
                new TaskItem
                {
                    Id = 701,
                    ParentTaskId = 700,
                    Title = "小改动子单",
                    Status = Enum_TaskStatus.Done,
                    MergedCommitHash = "aaa111222333",
                    LatestReviewVerdict = Enum_ReviewVerdict.Passed,
                    ChangedFiles = ["Src/A.cs", "Src/B.cs", "Src/C.cs"],
                    CompletionSummary = "完成 A/B/C 三处修改"
                },
                new TaskItem
                {
                    Id = 702,
                    ParentTaskId = 700,
                    Title = "大改动子单",
                    Status = Enum_TaskStatus.Done,
                    MergedCommitHash = "bbb444555666",
                    LatestReviewVerdict = Enum_ReviewVerdict.Passed,
                    ChangedFiles = manyFiles,
                    CompletionSummary = "完成了大量文件重构：" + new string('详', 240)
                }
            ],
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        string wrapUpPrompt = TaskPromptBuilder.BuildInitialPrompt(
            parentWrapUp,
            cfg,
            worktreePath: null,
            branchName: null,
            promptProfile: HarnessPromptProfile.Antigravity,
            vcsCapabilities: VcsCapabilities.GitDefault);

        // 小单（<=5 文件）内联全部 3 个文件
        Assert.Contains("3 文件：`Src/A.cs`、`Src/B.cs`、`Src/C.cs`", wrapUpPrompt, StringComparison.Ordinal);
        // 大单（>5 文件）仅展前 3 个 + 等共 14 个文件 + 索引路径，不平铺第 4..14 个文件
        Assert.Contains("14 文件：`Src/Module/File_01.cs`、`Src/Module/File_02.cs`、`Src/Module/File_03.cs` 等共 14 个文件", wrapUpPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("Src/Module/File_04.cs", wrapUpPrompt, StringComparison.Ordinal);
        Assert.Contains("task-storage/task-702", wrapUpPrompt, StringComparison.Ordinal);
        // 审计第 1 条消除嵌套双括号 ）。）
        Assert.DoesNotContain("）。）", wrapUpPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain(")。)", wrapUpPrompt, StringComparison.Ordinal);
    }

    // 行为: #C1 TaskContextHydrator 解析 C# 元组返回类型准确采到真实方法名，绝不将 static/public/async 等修饰符误采为符号
    [Fact]
    public void TaskContextHydrator_TupleReturnType_ExtractsMethodName_WithoutMisindexingModifiers()
    {
        string repoDir = Path.Combine(_tempRoot, "c1-tuple-repo");
        string srcDir = Path.Combine(repoDir, "Src");
        Directory.CreateDirectory(srcDir);

        string csPath = Path.Combine(srcDir, "LayoutMath.cs");
        File.WriteAllLines(csPath,
        [
            "namespace Layout;",
            "public static class LayoutMath",
            "{",
            "    private static (int, int) _cachedPair = (1, 2);",
            "    public static (int A, int B) DefaultPair => (0, 0);",
            "    public static (int X, int Y) ComputeOffset(int width, int height)",
            "    {",
            "        return (width / 2, height / 2);",
            "    }",
            "    public static (bool Ok, string? Error) TryValidate(string input)",
            "    {",
            "        return (!string.IsNullOrEmpty(input), null);",
            "    }",
            "    public static async Task<(bool Ok, string? Error)> ValidateAsync<T>(T value)",
            "    {",
            "        await Task.CompletedTask;",
            "        return (value is not null, null);",
            "    }",
            "}"
        ], new UTF8Encoding(false));

        BoardProjectConfig cfg = new() { RepositoryRoot = repoDir };
        HydratedContextPack pack = TaskContextHydrator.Hydrate(repoDir, ["Src/LayoutMath.cs"], cfg);
        HydratedContextSnippet snippet = Assert.Single(pack.Snippets);
        Assert.True(snippet.IsIndexOnly);

        Assert.Contains("LayoutMath L2-L19", snippet.Content, StringComparison.Ordinal);
        Assert.Contains("ComputeOffset L6-L9", snippet.Content, StringComparison.Ordinal);
        Assert.Contains("TryValidate L10-L13", snippet.Content, StringComparison.Ordinal);
        Assert.Contains("ValidateAsync L14-L18", snippet.Content, StringComparison.Ordinal);
        Assert.DoesNotContain("static L", snippet.Content, StringComparison.Ordinal);
        Assert.DoesNotContain("public L", snippet.Content, StringComparison.Ordinal);
        Assert.DoesNotContain("private L", snippet.Content, StringComparison.Ordinal);
        Assert.DoesNotContain("async L", snippet.Content, StringComparison.Ordinal);
    }

    // 行为: #C2/#C3 explore-and-adversarial-design.yaml 补全 batch-draft.json 最小契约；WorkflowPromptComposer 精简退出门禁标题并去重常见门禁套话
    [Fact]
    public void ExploreAndAdversarialDesign_DocumentsBatchDraftContract_AndPromptComposerSlimsExitGateHeading()
    {
        // 1) #C2: explore-and-adversarial-design.yaml 编译通过且包含 batch-draft.json 真实 create-batch 契约
        WorkflowLibraryStore library = new();
        WorkflowCompileResult compiledBrick = library.LoadAndCompile("builtin:bricks/explore-and-adversarial-design");
        Assert.True(compiledBrick.Succeeded, string.Join("; ", compiledBrick.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowStep exploreStep = compiledBrick.Graph!.GetStepRequired("explore_and_design");

        string explorePrompt = exploreStep.Prompt ?? string.Empty;
        Assert.Contains("agentboard task create-batch --file", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("parentTaskId", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("publishImmediately: false", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("严禁在顶层放 `publishImmediately`", explorePrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("顶层包含 `parentTaskId`（待填父单号）、`publishImmediately: false`", explorePrompt, StringComparison.Ordinal);
        int tasksArrayIndex = explorePrompt.IndexOf("tasks[]", StringComparison.Ordinal);
        int childPublishFlagIndex = explorePrompt.IndexOf("publishImmediately: false", StringComparison.Ordinal);
        Assert.True(tasksArrayIndex > 0 && childPublishFlagIndex > tasksArrayIndex,
            "publishImmediately: false 必须声明在 tasks[] 子单对象说明内，不得放在顶层说明中。");
        Assert.Contains("tempKey", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("dependsOnTempKeys", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("dependencyTempKeys", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("workflowId", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("builtin:direct-feature", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("workflowInputs", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("allowedScopes", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("excludedScopes", explorePrompt, StringComparison.Ordinal);
        Assert.Contains("contextRefs", explorePrompt, StringComparison.Ordinal);

        // 契约双向对齐：CreateTaskBatchApiRequest 顶层放 publishImmediately 必须 400 报错，放 tasks[] 子单对象内必须合法通过
        CreateTaskBatchApiRequest invalidTopLevel = JsonSerializer.Deserialize<CreateTaskBatchApiRequest>(
            """{"parentTaskId":1,"publishImmediately":false,"tasks":[{"tempKey":"t1","title":"子单"}]}""",
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true })!;
        ArgumentException topLevelEx = Assert.Throws<ArgumentException>(() => invalidTopLevel.ValidateTopLevelFields());
        Assert.Contains("publishImmediately", topLevelEx.Message, StringComparison.Ordinal);

        CreateTaskBatchApiRequest validChildLevel = JsonSerializer.Deserialize<CreateTaskBatchApiRequest>(
            """{"parentTaskId":1,"tasks":[{"tempKey":"t1","title":"子单","publishImmediately":false}]}""",
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true })!;
        validChildLevel.ValidateTopLevelFields();
        Assert.False(Assert.Single(validChildLevel.Tasks).PublishImmediately);

        // 2) #C3: WorkflowPromptComposer 紧凑退出门禁标题（无嵌套双括号）且对 RequiredOutputs/WorkspaceClean 不重复样板句
        WorkflowCompileResult directFeature = library.LoadAndCompile("builtin:direct-feature");
        Assert.True(directFeature.Succeeded, string.Join("; ", directFeature.Diagnostics.Select(d => d.Message)));
        CompiledWorkflowGraph graph = directFeature.Graph!;
        CompiledWorkflowStep reviewStep = graph.GetStepRequired("verify_and_review/review");

        WorkflowRunRecord run = new()
        {
            RunId = "wft_c3_test",
            CarrierKind = WorkflowCarrierKind.TaskBound,
            TaskId = 999,
            WorkflowId = graph.WorkflowId,
            CurrentStepId = reviewStep.Id,
            CurrentStepToken = "tok_c3",
            CurrentRound = 1,
            StorageDirPath = _tempRoot,
            StepGlobalAttempts = new Dictionary<string, int>(StringComparer.Ordinal) { [reviewStep.Id] = 1 }
        };

        ComposedWorkflowStepPrompt composed = WorkflowPromptComposer.Compose(run, graph, reviewStep);
        Assert.Contains("### 退出门禁（match=all，最多拒绝 3 次，第 3 次升级人工）", composed.VolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("退出门禁条件（advance 前自动校验", composed.VolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("（必须全部满足）", composed.VolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("本步全部 required=true 产物文件均已存在且非空（", composed.VolatileStepPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("工作区干净，无未提交脏改动（", composed.VolatileStepPrompt, StringComparison.Ordinal);
    }

    private static int CountOccurrences(string text, string substring)
    {
        int count = 0;
        int idx = 0;
        while ((idx = text.IndexOf(substring, idx, StringComparison.Ordinal)) >= 0)
        {
            count++;
            idx += substring.Length;
        }
        return count;
    }

    private sealed class CapturingAuditAdapter(string name, Func<AdapterLaunchRequest, string> summaryFactory) : IHarnessAdapter
    {
        private readonly Dictionary<string, string> _summaries = new(StringComparer.Ordinal);
        private int _seq;

        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            string sessionId = $"audit-sess-{Interlocked.Increment(ref _seq)}";
            _summaries[sessionId] = summaryFactory(request);
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = sessionId,
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
        {
            _summaries.TryGetValue(sessionId, out string? summary);
            return Task.FromResult(new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Exited,
                Summary = summary
            });
        }

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
