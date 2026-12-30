using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

/// <summary>
/// Stage 2 Pkg-3 确定性单测：
/// 1) `.internal/`、根级 `dispatch-prompt-*.md` 与 `dispatch-context.md` 在 TaskStorageService 与 TaskPromptBuilder 双向过滤；
/// 2) PaseoPromptFileStore `.internal/` 并发安全滚动清理（16 份上限 + 10 分钟宽限窗 + 7 天 TTL + 自定义目录零破坏）；
/// 3) TaskPromptBuilder 附件 Top 10 / 存储文件 Top 12 / 未读消息预算与 BuildWorkflowStepInitialPrompt 32 KB 尾部折叠兜底；
/// 4) TaskContextHydrator 目录 contextRef 单行折叠提示；
/// 5) 传统 BuildInitialPrompt 零增重（1400B / 1200B）与 HydratedContext `dispatch-context.md` 指针兼容；
/// 6) TaskExecutionCoordinator `PromptTempDirectory` 指向 `.internal`。
/// </summary>
public sealed class WorkflowPromptEconomyAndHygieneTests : IDisposable
{
    private readonly string _tempDir;

    public WorkflowPromptEconomyAndHygieneTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), $"ab-pkg3-prompt-economy-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理延迟。
        }
    }

    // 行为: .internal/、根级 dispatch-prompt-*.md 与 dispatch-context.md 在 TaskStorageService.ListTaskFiles 与 TaskPromptBuilder 均被彻底过滤
    [Fact]
    public void InternalDispatchArtifacts_FilteredInBothTaskStorageServiceAndTaskPromptBuilder()
    {
        string dataDir = Path.Combine(_tempDir, "storage-filter-data");
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-hygiene",
            RepositoryName = "HygieneRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = dataDir,
            BaseBranch = "main"
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attService = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, attService);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: attService, storageService: storage);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "过滤内部派发文件",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:code-verify-review-loop",
            PublishImmediately = false
        });

        string taskDir = storage.GetTaskStorageDir(task.Id, createIfMissing: true);
        string internalDir = Path.Combine(taskDir, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);
        Directory.CreateDirectory(internalDir);
        Directory.CreateDirectory(Path.Combine(internalDir, "nested"));
        Directory.CreateDirectory(Path.Combine(taskDir, "reviews"));

        // 写入应被过滤的内部临时文件
        File.WriteAllText(Path.Combine(internalDir, "dispatch-prompt-1-aaaa1111.md"), "internal prompt 1");
        File.WriteAllText(Path.Combine(internalDir, "nested", "trace.txt"), "internal nested");
        File.WriteAllText(Path.Combine(taskDir, "dispatch-prompt-1-bbbb2222.md"), "legacy root prompt");
        File.WriteAllText(Path.Combine(taskDir, BoardCoreConsts.DEFAULT_DISPATCH_CONTEXT_FILE_NAME), "tier2 context pack");

        // 写入正常业务文档
        storage.WriteTextDocument(task.Id, "plan.md", "# Plan\nDetails");
        storage.WriteTextDocument(task.Id, "reviews/r1.md", "Verdict: PASS");

        // 1) TaskStorageService.ListTaskFiles 彻底跳过 .internal/、根级 dispatch-prompt-*.md 与 dispatch-context.md
        IReadOnlyList<TaskStorageFileInfo> listed = storage.ListTaskFiles(task.Id);
        Assert.DoesNotContain(listed, f => f.RelativePath.Contains(".internal", StringComparison.OrdinalIgnoreCase));
        Assert.DoesNotContain(listed, f => f.RelativePath.StartsWith("dispatch-prompt-", StringComparison.OrdinalIgnoreCase));
        Assert.DoesNotContain(listed, f => string.Equals(f.RelativePath, "dispatch-context.md", StringComparison.OrdinalIgnoreCase));
        Assert.Contains(listed, f => string.Equals(f.RelativePath, "plan.md", StringComparison.OrdinalIgnoreCase));
        Assert.Contains(listed, f => string.Equals(f.RelativePath, "reviews/r1.md", StringComparison.OrdinalIgnoreCase));

        // 2) TaskPromptBuilder 防御性复滤（即使调用方手工构造含内部文件的快照，也不会注入到提示词清单）
        TaskDetailSnapshot dirtySnapshot = new()
        {
            Task = task,
            StorageDirPath = taskDir,
            Prerequisites = [],
            Dependents = [],
            Events = [],
            Attachments =
            [
                new TaskAttachment
                {
                    Id = "att-internal",
                    FileName = "dispatch-prompt-1-aaaa1111.md",
                    RelativePath = ".internal/dispatch-prompt-1-aaaa1111.md",
                    StoragePath = Path.Combine(internalDir, "dispatch-prompt-1-aaaa1111.md"),
                    SizeBytes = 100
                },
                new TaskAttachment
                {
                    Id = "att-root-prompt",
                    FileName = "dispatch-prompt-1-bbbb2222.md",
                    RelativePath = "dispatch-prompt-1-bbbb2222.md",
                    StoragePath = Path.Combine(taskDir, "dispatch-prompt-1-bbbb2222.md"),
                    SizeBytes = 100
                },
                new TaskAttachment
                {
                    Id = "att-plan",
                    FileName = "plan.md",
                    RelativePath = "plan.md",
                    StoragePath = Path.Combine(taskDir, "plan.md"),
                    SizeBytes = 128
                }
            ],
            WorkspaceFiles =
            [
                new TaskStorageFileInfo
                {
                    RelativePath = ".internal/dispatch-prompt-1-cccc3333.md",
                    FileName = "dispatch-prompt-1-cccc3333.md",
                    StoragePath = Path.Combine(internalDir, "dispatch-prompt-1-cccc3333.md"),
                    SizeBytes = 100,
                    Role = "markdown"
                },
                new TaskStorageFileInfo
                {
                    RelativePath = "dispatch-prompt-1-dddd4444.md",
                    FileName = "dispatch-prompt-1-dddd4444.md",
                    StoragePath = Path.Combine(taskDir, "dispatch-prompt-1-dddd4444.md"),
                    SizeBytes = 100,
                    Role = "markdown"
                },
                new TaskStorageFileInfo
                {
                    RelativePath = "dispatch-context.md",
                    FileName = "dispatch-context.md",
                    StoragePath = Path.Combine(taskDir, "dispatch-context.md"),
                    SizeBytes = 100,
                    Role = "markdown"
                },
                new TaskStorageFileInfo
                {
                    RelativePath = "reviews/r1.md",
                    FileName = "r1.md",
                    StoragePath = Path.Combine(taskDir, "reviews", "r1.md"),
                    SizeBytes = 64,
                    Role = "markdown"
                }
            ]
        };

        string wfPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            dirtySnapshot,
            config,
            stepId: "review",
            stepPrompt: "审查产物",
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Paseo);

        Assert.DoesNotContain(".internal/", wfPrompt, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("dispatch-prompt-", wfPrompt, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("dispatch-context.md", wfPrompt, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("plan.md", wfPrompt, StringComparison.Ordinal);
        Assert.Contains("reviews/r1.md", wfPrompt, StringComparison.Ordinal);

        string legacyPrompt = TaskPromptBuilder.BuildInitialPrompt(
            dirtySnapshot,
            config,
            worktreePath: _tempDir,
            branchName: "task/t-1",
            promptProfile: HarnessPromptProfile.Paseo);
        Assert.DoesNotContain(".internal/", legacyPrompt, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("dispatch-prompt-", legacyPrompt, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("dispatch-context.md", legacyPrompt, StringComparison.OrdinalIgnoreCase);
    }

    // 行为: PaseoPromptFileStore .internal/ 并发写 20 份时 10 分钟宽限窗内零误删，超 10 分钟旧文件裁剪至 16 份，且自定义非 .internal 目录不受影响
    [Fact]
    public async Task PaseoPromptFileStore_RollingCleanup_ProtectsGraceWindow_TrimsAgedFilesTo16_AndLeavesCustomDirsUntouched()
    {
        string internalDir = Path.Combine(_tempDir, "task-42", BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);
        Directory.CreateDirectory(internalDir);

        // 1) 并发写入 20 份文件：全部在 10 分钟宽限窗内，严禁被兄弟线程误删
        Task<string>[] concurrentWrites = Enumerable.Range(0, 20)
            .Select(i => PaseoPromptFileStore.WriteSingleTurnPromptFileAsync(
                42,
                $"concurrent prompt #{i}",
                internalDir,
                CancellationToken.None))
            .ToArray();
        string[] writtenPaths = await Task.WhenAll(concurrentWrites);

        Assert.Equal(20, writtenPaths.Distinct(StringComparer.OrdinalIgnoreCase).Count());
        string[] survivingFresh = Directory.GetFiles(internalDir, "dispatch-prompt-*.md");
        Assert.Equal(20, survivingFresh.Length);
        foreach (string path in writtenPaths)
        {
            Assert.True(File.Exists(path), $"10 分钟宽限窗内文件被误删：{path}");
        }

        // 2) 将 20 份文件时间戳拨回 15~34 分钟前（超过 10 分钟宽限窗但未超过 7 天 TTL），再写入 1 份新文件 -> 准确裁剪至 16 份
        DateTime baseAgedUtc = DateTime.UtcNow.AddMinutes(-15);
        for (int i = 0; i < writtenPaths.Length; i++)
        {
            File.SetLastWriteTimeUtc(writtenPaths[i], baseAgedUtc.AddMinutes(-i));
        }

        // 同时放入 2 份超过 7 天 TTL 的极旧文件 -> 必须被 TTL 清理
        string expiredPath1 = Path.Combine(internalDir, "dispatch-prompt-42-expired1.md");
        string expiredPath2 = Path.Combine(internalDir, "dispatch-prompt-42-expired2.md");
        File.WriteAllText(expiredPath1, "expired 1");
        File.WriteAllText(expiredPath2, "expired 2");
        File.SetLastWriteTimeUtc(expiredPath1, DateTime.UtcNow.AddDays(-9));
        File.SetLastWriteTimeUtc(expiredPath2, DateTime.UtcNow.AddDays(-8));

        string newestWritten = await PaseoPromptFileStore.WriteSingleTurnPromptFileAsync(
            42,
            "fresh trigger prompt",
            internalDir,
            CancellationToken.None);

        string[] afterTrim = Directory.GetFiles(internalDir, "dispatch-prompt-*.md");
        Assert.Equal(BoardCoreConsts.MAX_RETAINED_INTERNAL_DISPATCH_PROMPTS, afterTrim.Length);
        Assert.True(File.Exists(newestWritten));
        Assert.False(File.Exists(expiredPath1));
        Assert.False(File.Exists(expiredPath2));
        // 最新的 15 份 aged 文件（i = 0..14）与 newestWritten 保留，最旧的 5 份（i = 15..19）被删除
        for (int i = 0; i < 15; i++)
        {
            Assert.True(File.Exists(writtenPaths[i]), $"较新的第 {i} 份旧文件应保留");
        }
        for (int i = 15; i < 20; i++)
        {
            Assert.False(File.Exists(writtenPaths[i]), $"超出 16 份且超 10 分钟宽限窗的第 {i} 份旧文件应被裁剪");
        }

        // 3) 自定义非 .internal 目录保持原行为（不执行滚动裁剪，确保 PaseoHarnessAdapterTests 100% 兼容）
        string customDir = Path.Combine(_tempDir, "custom-paseo-dir");
        Directory.CreateDirectory(customDir);
        for (int i = 0; i < 20; i++)
        {
            string p = Path.Combine(customDir, $"dispatch-prompt-7-custom{i:D2}.md");
            File.WriteAllText(p, $"custom #{i}");
            File.SetLastWriteTimeUtc(p, DateTime.UtcNow.AddDays(-10));
        }

        await PaseoPromptFileStore.WriteSingleTurnPromptFileAsync(
            7,
            "custom fresh",
            customDir,
            CancellationToken.None);

        Assert.Equal(21, Directory.GetFiles(customDir, "dispatch-prompt-*.md").Length);
    }

    // 行为: 40 附件 + 30 存储文件 + 15 未读消息 + 大量前置交付的大快照下 BuildWorkflowStepInitialPrompt 严格 <= 32 KB，且顶部 StablePrefix 与尾部 StepToken/wf advance 100% 无损保留
    [Fact]
    public void BuildWorkflowStepInitialPrompt_Enforces32KbTailFolding_PreservingStablePrefixAndStepToken()
    {
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-budget",
            RepositoryName = "BudgetRepo",
            RepositoryRoot = "D:/Workspace/BudgetRepo",
            BaseBranch = "main"
        };

        TaskItem task = new()
        {
            Id = 612,
            Title = "大型工作流预算压测",
            Description = "确保超大快照下工作流提示词严格遵守 32 KB 兜底，不破坏 Prefix Cache 与步骤推进令牌。",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:autonomous-opt-loop",
            Priority = 80,
            AllowedScopes = ["Src/AgentBoard.Core/**", "Src/AgentBoard.Adapters/**"],
            ExcludedScopes = ["McpAppUi/**"]
        };

        DateTimeOffset now = new(2026, 12, 29, 12, 0, 0, TimeSpan.Zero);

        // 40 附件：含核心文件、图片、杂项文档与 20 份 reviews/
        List<TaskAttachment> attachments = [];
        attachments.Add(new TaskAttachment
        {
            Id = "att-walkthrough",
            FileName = "walkthrough.md",
            RelativePath = "walkthrough.md",
            MimeType = "text/markdown",
            SizeBytes = 2048,
            StoragePath = "C:/data/task-612/walkthrough.md",
            Caption = "核心交付总结",
            UpdatedAtUtc = now.AddMinutes(-50)
        });
        attachments.Add(new TaskAttachment
        {
            Id = "att-img-1",
            FileName = "flamegraph.png",
            RelativePath = "assets/flamegraph.png",
            MimeType = "image/png",
            IsImage = true,
            SizeBytes = 64_000,
            StoragePath = "C:/data/task-612/assets/flamegraph.png",
            Caption = "热点火焰图",
            UpdatedAtUtc = now.AddMinutes(-40)
        });
        for (int i = 1; i <= 18; i++)
        {
            attachments.Add(new TaskAttachment
            {
                Id = $"att-doc-{i}",
                FileName = $"note-{i:D2}.md",
                RelativePath = $"notes/note-{i:D2}.md",
                MimeType = "text/markdown",
                SizeBytes = 1024 + i,
                StoragePath = $"C:/data/task-612/notes/note-{i:D2}.md",
                Caption = $"参考笔记 {i:D2} " + new string('N', 60),
                UpdatedAtUtc = now.AddMinutes(-100 + i)
            });
        }
        for (int i = 1; i <= 20; i++)
        {
            attachments.Add(new TaskAttachment
            {
                Id = $"att-rev-{i}",
                FileName = $"review-r{i:D2}.md",
                RelativePath = $"reviews/review-r{i:D2}.md",
                MimeType = "text/markdown",
                SizeBytes = 4096 + i,
                StoragePath = $"C:/data/task-612/reviews/review-r{i:D2}.md",
                Caption = $"第 {i:D2} 轮评审报告 " + new string('R', 60),
                UpdatedAtUtc = now.AddMinutes(-60 + i)
            });
        }
        Assert.Equal(40, attachments.Count);

        // 30 存储文件（独立于附件 ID，验证 Top 12 优先级：walkthrough > plan > HANDOFF_STATE.md > 最新 reviews/ > 其余）
        List<TaskStorageFileInfo> workspaceFiles =
        [
            new TaskStorageFileInfo
            {
                RelativePath = "walkthrough.md",
                FileName = "walkthrough.md",
                Role = "walkthrough",
                SizeBytes = 2048,
                StoragePath = "C:/data/task-612/walkthrough.md",
                UpdatedAtUtc = now.AddMinutes(-200)
            },
            new TaskStorageFileInfo
            {
                RelativePath = "plan.md",
                FileName = "plan.md",
                Role = "plan",
                SizeBytes = 3072,
                StoragePath = "C:/data/task-612/plan.md",
                UpdatedAtUtc = now.AddMinutes(-190)
            },
            new TaskStorageFileInfo
            {
                RelativePath = "HANDOFF_STATE.md",
                FileName = "HANDOFF_STATE.md",
                Role = "markdown",
                SizeBytes = 1024,
                StoragePath = "C:/data/task-612/HANDOFF_STATE.md",
                UpdatedAtUtc = now.AddMinutes(-180)
            }
        ];
        for (int i = 1; i <= 12; i++)
        {
            workspaceFiles.Add(new TaskStorageFileInfo
            {
                RelativePath = $"reviews/ws-review-{i:D2}.md",
                FileName = $"ws-review-{i:D2}.md",
                Role = "markdown",
                SizeBytes = 2048,
                StoragePath = $"C:/data/task-612/reviews/ws-review-{i:D2}.md",
                Caption = $"审阅产物 {i:D2} " + new string('W', 50),
                UpdatedAtUtc = now.AddMinutes(-50 + i)
            });
        }
        for (int i = 1; i <= 15; i++)
        {
            workspaceFiles.Add(new TaskStorageFileInfo
            {
                RelativePath = $"scratch/misc-{i:D2}.txt",
                FileName = $"misc-{i:D2}.txt",
                Role = "text",
                SizeBytes = 512,
                StoragePath = $"C:/data/task-612/scratch/misc-{i:D2}.txt",
                Caption = $"杂项文件 {i:D2} " + new string('M', 50),
                UpdatedAtUtc = now.AddMinutes(-100 + i)
            });
        }
        Assert.Equal(30, workspaceFiles.Count);

        // 15 未读消息
        List<TaskMessage> unreadMessages = Enumerable.Range(1, 15)
            .Select(i => new TaskMessage
            {
                Id = i,
                TaskId = 612,
                SenderRole = Enum_MessageSenderRole.User,
                Kind = Enum_MessageKind.Instruction,
                Content = $"未读指令 #{i:D2}：" + new string('U', 320),
                CreatedAtUtc = now.AddMinutes(-30 + i)
            })
            .ToList();

        // 160 个大型前置已完成工单（即使采用 1 行紧凑前置交付格式，总计仍 > 32 KB，必然触发全部 4 级 32 KB 尾部折叠）
        List<PrerequisiteHandoff> prerequisites = Enumerable.Range(101, 160)
            .Select(id => new PrerequisiteHandoff
            {
                TaskId = id,
                Title = $"前置优化子单 #{id} " + new string('T', 40),
                Status = Enum_TaskStatus.Done,
                MergedCommitHash = $"abcdef0123456789{id}",
                CompletionSummary = $"完成模块 #{id} 的重构与压测验证：" + new string('S', 320),
                ChangedFiles = Enumerable.Range(1, 12).Select(f => $"Src/Module{id}/SubComponent_{f:D2}_Implementation.cs").ToList(),
                ReviewSummary = $"Passed（reviewer）：模块 #{id} 无回归，覆盖率达标 " + new string('V', 180),
                WalkthroughAbsolutePath = $"C:/data/task-{id}/walkthrough.md"
            })
            .ToList();

        const string stablePrefix = """
            ## 共享工作流技能与固定约束（StablePrefix）
            - STABLE_PREFIX_ANCHOR_START
            - 必须严格遵守全局锁序与只读边界，最大化 Prompt Prefix Cache 命中率。
            - STABLE_PREFIX_ANCHOR_END
            """;

        const string stepToken = "stk_stage2_pkg3_token_9876543210";
        string stepPrompt = $"""
            请执行当前评审步骤并产出结构化报告。

            ## 步骤推进命令
            完成后请执行：`agentboard wf advance --step-token {stepToken} --summary "review done"`
            """;

        // Part A：不带超大 Prerequisites 时，验证 Top 10 附件（非 reviews 核心/图片 + 最新 2 份 reviews/）、Top 12 存储文件优先级与未读消息预算
        TaskDetailSnapshot mediumDetail = new()
        {
            Task = task,
            StorageDirPath = "C:/data/task-612",
            Attachments = attachments,
            WorkspaceFiles = workspaceFiles,
            Messages = unreadMessages,
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        string mediumPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            mediumDetail,
            config,
            stepId: "code_review/reviewer_a",
            stepPrompt: stepPrompt,
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Paseo,
            stableWorkflowPrefix: stablePrefix);

        Assert.True(
            Encoding.UTF8.GetByteCount(mediumPrompt) <= BoardCoreConsts.DEFAULT_WORKFLOW_INITIAL_PROMPT_MAX_BYTES,
            $"中等大快照体积超 32 KB：{Encoding.UTF8.GetByteCount(mediumPrompt)} B");
        // 附件 Top 10：包含核心文件 walkthrough.md、图片 flamegraph.png、最新 2 份 reviews（r20/r19），折叠其余 30 个
        Assert.Contains("walkthrough.md", mediumPrompt);
        Assert.Contains("flamegraph.png", mediumPrompt);
        Assert.Contains("reviews/review-r20.md", mediumPrompt);
        Assert.Contains("reviews/review-r19.md", mediumPrompt);
        Assert.DoesNotContain("reviews/review-r01.md", mediumPrompt);
        Assert.Contains("另有 30 个附件已折叠", mediumPrompt);
        // 存储文件 Top 12：优先保留 walkthrough.md > plan.md > HANDOFF_STATE.md > 最新 reviews/，折叠其余 18 个
        Assert.Contains("plan.md", mediumPrompt);
        Assert.Contains("HANDOFF_STATE.md", mediumPrompt);
        Assert.Contains("reviews/ws-review-12.md", mediumPrompt);
        Assert.DoesNotContain("scratch/misc-01.txt", mediumPrompt);
        Assert.Contains("另有 18 个存储文件已折叠", mediumPrompt);
        // 未读消息复用 SelectUnreadMessagesWithinBudget（15 条中仅附带最新 5 条，折叠较早 10 条）
        Assert.Contains("未读指令 #15", mediumPrompt);
        Assert.DoesNotContain("未读指令 #01", mediumPrompt);
        Assert.Contains("较早的 10 条未读消息已折叠", mediumPrompt);

        // Part B：叠加 160 个超大 Prerequisites（未折叠 > 32 KB）-> 触发 32 KB 尾部折叠兜底
        TaskDetailSnapshot hugeDetail = new()
        {
            Task = task,
            StorageDirPath = "C:/data/task-612",
            Attachments = attachments,
            WorkspaceFiles = workspaceFiles,
            Messages = unreadMessages,
            Prerequisites = prerequisites,
            Dependents = [],
            Events = []
        };

        string hugePrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            hugeDetail,
            config,
            stepId: "code_review/reviewer_a",
            stepPrompt: stepPrompt,
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Paseo,
            stableWorkflowPrefix: stablePrefix);

        int hugeBytes = Encoding.UTF8.GetByteCount(hugePrompt);
        Assert.True(
            hugeBytes <= BoardCoreConsts.DEFAULT_WORKFLOW_INITIAL_PROMPT_MAX_BYTES,
            $"超大快照折叠后仍超出 32 KB：{hugeBytes} bytes > {BoardCoreConsts.DEFAULT_WORKFLOW_INITIAL_PROMPT_MAX_BYTES} bytes");

        // 1) 顶部 StablePrefix 与前置所有核心区字节级完全一致（Prefix Cache 零破坏）
        const string stableEndMarker = "STABLE_PREFIX_ANCHOR_END";
        int endMedium = mediumPrompt.IndexOf(stableEndMarker, StringComparison.Ordinal);
        int endHuge = hugePrompt.IndexOf(stableEndMarker, StringComparison.Ordinal);
        Assert.True(endMedium > 0 && endHuge > 0);
        Assert.Equal(
            mediumPrompt[..(endMedium + stableEndMarker.Length)],
            hugePrompt[..(endHuge + stableEndMarker.Length)]);

        // 2) 核心任务要求、批准范围与排除区 100% 完整保留
        Assert.Contains("Src/AgentBoard.Core/**", hugePrompt);
        Assert.Contains("McpAppUi/**", hugePrompt);
        Assert.Contains("STABLE_PREFIX_ANCHOR_START", hugePrompt);

        // 3) 尾部 StepToken 与 wf advance 指令 100% 完整保留
        Assert.Contains(stepToken, hugePrompt);
        Assert.Contains($"agentboard wf advance --step-token {stepToken}", hugePrompt);

        // 4) 确认尾部 4 个易变区已按 32 KB 预算折叠并给出 CLI 查看指引（且 Paseo 绑定态不泄露 --repo）
        Assert.Contains("已按 32 KB 预算折叠", hugePrompt);
        Assert.Contains("agentboard file list", hugePrompt);
        Assert.Contains("agentboard msg list", hugePrompt);
        Assert.Contains("agentboard task get <id>", hugePrompt);
        Assert.DoesNotContain("--repo", hugePrompt);
    }

    // 行为: TaskContextHydrator 对指向已存在目录的 contextRef 折叠为单行目录参考提示，不再输出未找到文件或读取失败报错噪音
    [Fact]
    public void TaskContextHydrator_FoldsExistingDirectoryContextRef_IntoSingleConciseHint()
    {
        string repoDir = Path.Combine(_tempDir, "dir-ref-repo");
        string subDir = Path.Combine(repoDir, "Src", "Engine");
        Directory.CreateDirectory(subDir);
        File.WriteAllText(Path.Combine(subDir, "Core.cs"), "public class Core {}\n");

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-dirref",
            RepositoryName = "DirRefRepo",
            RepositoryRoot = repoDir
        };

        HydratedContextPack pack = TaskContextHydrator.Hydrate(
            repoDir,
            ["Src/Engine | 核心目录", "Src/Engine/"],
            config);

        Assert.Empty(pack.Snippets);
        Assert.Single(pack.DeferredRefs);
        Assert.True(TaskContextHydrator.IsDirectoryDeferredRef(pack.DeferredRefs[0]));
        Assert.Equal("Src/Engine", pack.DeferredRefs[0].RelativePath);
        Assert.DoesNotContain("未找到该文件", pack.DeferredRefs[0].Reason);
        Assert.DoesNotContain("读取文件失败", pack.DeferredRefs[0].Reason);

        TaskDetailSnapshot detail = new()
        {
            Task = new TaskItem { Id = 19, Title = "目录参考测试", ExecutionMode = Enum_ExecutionMode.Workflow },
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        string prompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            detail,
            config,
            stepId: "explore",
            stepPrompt: "梳理目录",
            hydratedContext: pack,
            promptProfile: HarnessPromptProfile.Paseo);

        Assert.Contains("- 目录参考：`Src/Engine`（核心目录）（目录本身不全文内联，请按需读取其中目标文件）", prompt);
        Assert.DoesNotContain("未内联锚点", prompt);
        Assert.DoesNotContain("未找到该文件", prompt);
        Assert.DoesNotContain("无法读取", prompt);
    }

    // 行为: 传统 BuildInitialPrompt 保持零增重（全 5 Harness <= 1400 B、RemoteBridge <= 1200 B）且保留 HydratedContext 的 dispatch-context.md 磁盘包指针
    [Fact]
    public void BuildInitialPrompt_PreservesSlimByteBudget_AndKeepsHydratedDispatchContextPointer()
    {
        BoardProjectConfig config = new()
        {
            RepositoryId = "agentboard-cbd9f2c7",
            RepositoryName = "AgentBoard",
            RepositoryRoot = "D:/Workspace/AgentBoard",
            BaseBranch = "main",
            ReviewPolicy = Enum_ReviewPolicy.Agent,
            VerifyPresets = new Dictionary<string, List<string>>
            {
                ["affected"] = ["dotnet test --filter Affected"],
                ["default"] = ["dotnet test AgentBoard.sln -c Debug"]
            }
        };

        TaskDetailSnapshot leafSubtask = new()
        {
            Task = new TaskItem
            {
                Id = 28,
                ParentTaskId = 25,
                Title = "示例执行子单",
                Description = "D",
                Priority = 790,
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                AutoMerge = true,
                RequireWalkthrough = false
            },
            ParentTask = new TaskItem { Id = 25, Title = "统筹父单", Status = Enum_TaskStatus.Blocked },
            StorageDirPath = Path.Combine(_tempDir, "task-storage", "task-28"),
            Tags = [new TagItem { Id = 1, Name = "编码" }],
            Prerequisites = [],
            Dependents = [],
            Events = [],
            // 即使 WorkspaceFiles 混入内部临时文件，也不能诱发存储区块输出而撑爆 1400B/1200B 红线
            WorkspaceFiles =
            [
                new TaskStorageFileInfo
                {
                    RelativePath = ".internal/dispatch-prompt-28-aaaa1111.md",
                    FileName = "dispatch-prompt-28-aaaa1111.md",
                    StoragePath = Path.Combine(_tempDir, "task-storage", "task-28", ".internal", "dispatch-prompt-28-aaaa1111.md"),
                    SizeBytes = 2048
                }
            ]
        };

        (string Name, HarnessPromptProfile Profile)[] profiles =
        [
            ("Antigravity", HarnessPromptProfile.Antigravity),
            ("Paseo", HarnessPromptProfile.Paseo),
            ("ClaudeCode", HarnessPromptProfile.ClaudeCode),
            ("Codex", HarnessPromptProfile.Codex),
            ("RemoteBridge", HarnessPromptProfile.RemoteBridge)
        ];

        foreach ((string profileName, HarnessPromptProfile profile) in profiles)
        {
            string prompt = TaskPromptBuilder.BuildInitialPrompt(
                leafSubtask,
                config,
                worktreePath: "D:/wt/pool-0",
                branchName: "task/t-28",
                promptProfile: profile,
                vcsCapabilities: VcsCapabilities.GitDefault);

            int bytes = Encoding.UTF8.GetByteCount(prompt);
            Assert.True(bytes <= 1400, $"[{profileName}] 超出 1400 B 红线：{bytes} B");
            if (profile == HarnessPromptProfile.RemoteBridge)
            {
                Assert.True(bytes <= 1200, $"[RemoteBridge] 超出 1200 B 红线：{bytes} B");
            }
            Assert.DoesNotContain(".internal", prompt, StringComparison.OrdinalIgnoreCase);
        }

        // HydratedContext 自带的 dispatch-context.md 磁盘包指针必须继续保留（改用非代码纯文本文档触发全文水合溢写，兼容 Phase1CollaborationAndReviewTests）
        string bigFile = Path.Combine(_tempDir, "Docs", "BigFile.txt");
        Directory.CreateDirectory(Path.GetDirectoryName(bigFile)!);
        File.WriteAllLines(bigFile, Enumerable.Range(1, 90).Select(i => $"line {i:D2} " + new string('X', 40)));
        string storageDir = Path.Combine(_tempDir, "hydrate-disk-pack");

        HydratedContextPack pack = TaskContextHydrator.Hydrate(
            _tempDir,
            ["Docs/BigFile.txt"],
            new BoardProjectConfig
            {
                RepositoryRoot = _tempDir,
                ContextHydrationMaxTotalBytes = 1500,
                ContextHydrationMaxSnippetBytes = 1400
            },
            repositoryRootFallback: null,
            storageDirPath: storageDir);

        Assert.False(string.IsNullOrWhiteSpace(pack.DiskPackPath));
        string initialWithHydration = TaskPromptBuilder.BuildInitialPrompt(leafSubtask, config, _tempDir, "task/t-28", hydratedContext: pack);
        string wfWithHydration = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(leafSubtask, config, "plan", "起草方案", hydratedContext: pack);
        Assert.Contains("dispatch-context.md", initialWithHydration);
        Assert.Contains("dispatch-context.md", wfWithHydration);
    }

    // 行为: TaskExecutionCoordinator 派发工单时将 AdapterLaunchRequest.PromptTempDirectory 统一指向 task-storage/.internal
    [Fact]
    public async Task TaskExecutionCoordinator_SetsPromptTempDirectoryToInternalSubdir()
    {
        string repoDir = Path.Combine(_tempDir, "coord-repo");
        string dataDir = Path.Combine(_tempDir, "coord-data");
        Directory.CreateDirectory(repoDir);

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-coord-internal",
            RepositoryName = "CoordRepo",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            DefaultAdapter = "stub"
        };

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskAttachmentService attService = new(new SqliteTaskAttachmentRepository(dbPath), taskRepo, config, notifier);
        TaskStorageService storage = new(taskRepo, config, notifier, attService);
        TaskBoardService board = new(taskRepo, config, notifier, attachmentService: attService, storageService: storage);

        CapturingAdapter adapter = new("stub");
        HarnessAdapterRegistry registry = new([adapter]);
        SessionWakeHub wakeHub = new(notifier);
        StubVcsProvider vcsProvider = new(repoDir);
        using TaskExecutionCoordinator coordinator = new(
            board,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            vcsProvider);

        TaskItem task = board.CreateTask(new CreateTaskRequest
        {
            Title = "校验内部临时目录",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            PublishImmediately = true
        });
        TaskItem claimed = board.TryClaimNextQueuedTask(_ => true)!;

        await coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        Assert.NotNull(adapter.LastLaunchRequest);
        string expectedInternalDir = Path.GetFullPath(Path.Combine(
            storage.GetTaskStorageDir(task.Id, createIfMissing: false),
            BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME));
        Assert.Equal(expectedInternalDir, Path.GetFullPath(adapter.LastLaunchRequest!.PromptTempDirectory!));
    }

    private sealed class CapturingAdapter(string name) : IHarnessAdapter
    {
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public AdapterLaunchRequest? LastLaunchRequest { get; private set; }

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LastLaunchRequest = request;
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"sess-{request.Task.Id}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class StubVcsProvider(string workspacePath) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.DirectoryDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-1");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = workspacePath,
                BaselineId = "base-1"
            });

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) =>
            Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(null);

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base-1", Fingerprint = "fp-1", IsClean = true });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) =>
            Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "ref-1" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("ref-1");

        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken) =>
            Task.FromResult<VcsCommitInspection?>(null);
    }
}
