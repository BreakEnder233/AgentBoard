using System.Collections.Concurrent;
using System.Text;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

/// <summary>
/// v0.12.0 Pkg-A1 确定性单测：
/// 1) 长工单描述外置落盘（TaskSpecFileStore 阈值/原子替换/同内容跳过/并发共享读/fail-soft/.internal 过滤）；
/// 2) BuildWorkflowStepInitialPrompt 渐进式描述披露（<=3072B 内联、>3072B 段落边界 <=2560B + 指针、跨步骤前缀一致、5 Harness + 6 VCS 兼容）；
/// 3) TryGetStorageRelativePath 边界（含 task-6 vs task-60 碰撞防护）与相对路径紧凑附件/存储清单，以及传统 BuildInitialPrompt 零回归；
/// 4) WorkflowCoordinator 单步与并行分支派发落盘一次并注入外置指针；
/// 5) [P0-2] 非评审槽自写 contextPrefix + record_lesson 刷新自身 StablePrefixSha256 命中复用，同时评审槽/作者槽及 fresh revert 仍强制安全轮转。
/// </summary>
public sealed class WorkflowPromptEconomyV012Tests : IDisposable
{
    private readonly string _tempRoot;

    public WorkflowPromptEconomyV012Tests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"ab-v012-pkg-a1-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理竞争。
        }
    }

    // 行为: 短描述 <=3072B 零写入；长描述 >3072B 原子写 .internal/task-spec.md（不入 ListTaskFiles）、同内容跳过重写、异常 fail-soft 返回 null
    [Fact]
    public void TaskSpecFileStore_ShortSkipped_LongWrittenAtomically_HiddenFromListTaskFiles_AndFailSoft()
    {
        string caseDir = Path.Combine(_tempRoot, "spec-store");
        string repoRoot = Path.Combine(caseDir, "repo");
        string dataDir = Path.Combine(caseDir, "data");
        Directory.CreateDirectory(repoRoot);

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-spec-store",
            RepositoryName = "SpecStoreRepo",
            RepositoryRoot = repoRoot,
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

        try
        {
            TaskItem task = board.CreateTask(new CreateTaskRequest
            {
                Title = "长描述外置存储验证",
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = "builtin:code-verify-review-loop",
                PublishImmediately = false
            });

            string storageDir = storage.GetTaskStorageDir(task.Id, createIfMissing: true);
            string internalDir = Path.Combine(storageDir, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME);

            // 1) 刚好 3072 B（临界短描述）-> 返回 null 且不创建 .internal/
            string exactInlineDesc = new('A', BoardCoreConsts.WORKFLOW_DESCRIPTION_INLINE_MAX_BYTES);
            Assert.Null(TaskSpecFileStore.EnsureWrittenIfLong(storageDir, exactInlineDesc));
            Assert.False(Directory.Exists(internalDir));

            // 2) 超过 3072 B -> 原子写入 .internal/task-spec.md，返回 `/` 风格路径且无残留 .tmp.*
            string longDesc = BuildLongStructuredDescription(targetBytes: 5600);
            string? writtenPath = TaskSpecFileStore.EnsureWrittenIfLong(storageDir, longDesc);
            Assert.NotNull(writtenPath);
            Assert.DoesNotContain("\\", writtenPath!, StringComparison.Ordinal);
            Assert.EndsWith("/.internal/task-spec.md", writtenPath!, StringComparison.OrdinalIgnoreCase);

            string physicalSpecPath = Path.Combine(internalDir, BoardCoreConsts.TASK_SPEC_INTERNAL_FILE_NAME);
            Assert.True(File.Exists(physicalSpecPath));
            Assert.Equal(longDesc, File.ReadAllText(physicalSpecPath, TestGitHelper.Utf8NoBom));
            Assert.Empty(Directory.GetFiles(internalDir, "*.tmp.*"));

            // 3) 已有内容完全一致时跳过重写（设置旧时间戳后二次调用不改写文件，且兼容并发共享读句柄）
            DateTime sentinelTime = new(2025, 1, 2, 3, 4, 5, DateTimeKind.Utc);
            File.SetLastWriteTimeUtc(physicalSpecPath, sentinelTime);
            using (FileStream sharedReader = new(physicalSpecPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
            {
                string? secondPath = TaskSpecFileStore.EnsureWrittenIfLong(storageDir, longDesc);
                Assert.Equal(writtenPath, secondPath);
            }
            Assert.Equal(sentinelTime, File.GetLastWriteTimeUtc(physicalSpecPath));

            // 4) TaskStorageService.ListTaskFiles 严禁枚举 .internal/task-spec.md
            storage.WriteTextDocument(task.Id, "plan.md", "# Plan");
            IReadOnlyList<TaskStorageFileInfo> listed = storage.ListTaskFiles(task.Id);
            Assert.Contains(listed, f => string.Equals(f.RelativePath, "plan.md", StringComparison.OrdinalIgnoreCase));
            Assert.DoesNotContain(listed, f => f.RelativePath.Contains("task-spec.md", StringComparison.OrdinalIgnoreCase));
            Assert.DoesNotContain(listed, f => f.RelativePath.Contains(".internal", StringComparison.OrdinalIgnoreCase));

            // 5) 空目录或 I/O 异常（目标存储路径是普通文件而非目录）均 fail-soft 返回 null，绝不抛异常
            Assert.Null(TaskSpecFileStore.EnsureWrittenIfLong(null, longDesc));
            Assert.Null(TaskSpecFileStore.EnsureWrittenIfLong("   ", longDesc));

            string blockerFile = Path.Combine(caseDir, "not-a-directory");
            File.WriteAllText(blockerFile, "blocker", TestGitHelper.Utf8NoBom);
            Assert.Null(TaskSpecFileStore.EnsureWrittenIfLong(blockerFile, longDesc));
        }
        finally
        {
            ClearSqlitePool(dbPath);
        }
    }

    // 行为: BuildWorkflowStepInitialPrompt 对短描述全量内联、长描述按段落边界 <=2560B + 指针、跨步骤前缀字节一致、全 5 Harness 与全 6 VCS 兼容
    [Fact]
    public void BuildWorkflowStepInitialPrompt_ProgressiveDescription_PrefixConsistency_FiveHarnesses_AndSixVcs()
    {
        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-v012",
            RepositoryName = "V012Repo",
            RepositoryRoot = "D:/Workspace/V012Repo",
            BaseBranch = "main"
        };

        // 1) 短描述 <= 3072 B 全量内联
        string shortDesc = "短描述目标：修复缓存失效并补充回归测试。\n\n## 验收\n- 单测全绿";
        TaskDetailSnapshot shortDetail = new()
        {
            Task = new TaskItem
            {
                Id = 701,
                Title = "短描述测试",
                Description = shortDesc,
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = "builtin:quick-bugfix"
            },
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        string shortPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            shortDetail,
            config,
            stepId: "reproduce",
            stepPrompt: "复现问题",
            promptProfile: HarnessPromptProfile.Paseo);
        Assert.Contains(shortDesc, shortPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("完整需求已落盘", shortPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("完整需求请按需执行", shortPrompt, StringComparison.Ordinal);

        // 2) 长描述 > 3072 B：段落边界截断 <= 2560 B，且不劈开中文多字节字符
        string longDesc = BuildLongStructuredDescription(targetBytes: 6400);
        string excerpt = TaskPromptBuilder.TruncateDescriptionAtBoundary(
            longDesc,
            BoardCoreConsts.WORKFLOW_DESCRIPTION_EXCERPT_MAX_BYTES);
        int excerptBytes = Encoding.UTF8.GetByteCount(excerpt);
        Assert.True(excerptBytes > 0 && excerptBytes <= BoardCoreConsts.WORKFLOW_DESCRIPTION_EXCERPT_MAX_BYTES,
            $"摘录字节数应 <= {BoardCoreConsts.WORKFLOW_DESCRIPTION_EXCERPT_MAX_BYTES}，实际 {excerptBytes}");
        Assert.DoesNotContain('\uFFFD', excerpt);
        Assert.DoesNotContain("TAIL_DETAIL_MARKER_ONLY_IN_FULL_SPEC", excerpt, StringComparison.Ordinal);

        TaskDetailSnapshot longDetail = new()
        {
            Task = new TaskItem
            {
                Id = 702,
                Title = "长描述渐进披露测试",
                Description = longDesc,
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = "builtin:autonomous-opt-loop"
            },
            StorageDirPath = "C:/data/task-702",
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        const string stablePrefix = "> **稳定前缀锚点**\n- STABLE_ANCHOR_V012_END";
        const string specPath = "C:/data/task-702/.internal/task-spec.md";

        // 3) 跨步骤顶部前缀字节级完全一致（保护 Prompt Prefix Cache）
        string step1Prompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            longDetail,
            config,
            stepId: "analyze/hotspot_scan",
            stepPrompt: "热点扫描",
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Paseo,
            stableWorkflowPrefix: stablePrefix,
            externalTaskSpecPath: specPath);

        string step2Prompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            longDetail,
            config,
            stepId: "code_review/reviewer_a",
            stepPrompt: "代码评审",
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Paseo,
            stableWorkflowPrefix: stablePrefix,
            externalTaskSpecPath: specPath);

        Assert.Contains("完整需求已落盘：`C:/data/task-702/.internal/task-spec.md`", step1Prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("TAIL_DETAIL_MARKER_ONLY_IN_FULL_SPEC", step1Prompt, StringComparison.Ordinal);
        Assert.DoesNotContain("--repo", step1Prompt, StringComparison.Ordinal); // Paseo 支持每会话上下文绑定

        int idx1 = step1Prompt.IndexOf("STABLE_ANCHOR_V012_END", StringComparison.Ordinal);
        int idx2 = step2Prompt.IndexOf("STABLE_ANCHOR_V012_END", StringComparison.Ordinal);
        Assert.True(idx1 > 0 && idx2 > 0);
        Assert.Equal(
            step1Prompt[..(idx1 + "STABLE_ANCHOR_V012_END".Length)],
            step2Prompt[..(idx2 + "STABLE_ANCHOR_V012_END".Length)]);

        // 4) 无外置路径时 fail-soft 降级为 agentboard task get <id>（按 SupportsPerSessionContextBinding 决定是否附带 --repo）
        string fallbackRemotePrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            longDetail,
            config,
            stepId: "draft_plan",
            stepPrompt: "起草方案",
            promptProfile: HarnessPromptProfile.RemoteBridge,
            externalTaskSpecPath: null);
        Assert.DoesNotContain("完整需求已落盘", fallbackRemotePrompt, StringComparison.Ordinal);
        Assert.Contains("agentboard task get 702 --repo repo-v012", fallbackRemotePrompt, StringComparison.Ordinal);

        string fallbackCodexPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            longDetail,
            config,
            stepId: "draft_plan",
            stepPrompt: "起草方案",
            promptProfile: HarnessPromptProfile.Codex,
            externalTaskSpecPath: null);
        Assert.DoesNotContain("完整需求已落盘", fallbackCodexPrompt, StringComparison.Ordinal);
        Assert.Contains("agentboard task get 702", fallbackCodexPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("--repo repo-v012", fallbackCodexPrompt, StringComparison.Ordinal);

        // 5) 全 5 Harness + Generic 读取工具提示与 SupportsPerSessionContextBinding --repo 规则均生效
        (HarnessPromptProfile Profile, bool ExpectRepoFlag)[] harnessCases =
        [
            (HarnessPromptProfile.Antigravity, false),
            (HarnessPromptProfile.Paseo, false),
            (HarnessPromptProfile.ClaudeCode, false),
            (HarnessPromptProfile.Codex, false),
            (HarnessPromptProfile.RemoteBridge, true),
            (HarnessPromptProfile.Generic, true)
        ];
        foreach ((HarnessPromptProfile profile, bool expectRepoFlag) in harnessCases)
        {
            string p = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
                longDetail,
                config,
                stepId: "implement",
                stepPrompt: "实现改动",
                worktreePath: "D:/wt/t-702",
                branchName: "task/t-702",
                workspaceMode: "isolated",
                promptProfile: profile,
                externalTaskSpecPath: specPath);
            Assert.Contains(specPath, p, StringComparison.Ordinal);
            if (expectRepoFlag)
            {
                Assert.Contains("--repo repo-v012", p, StringComparison.Ordinal);
            }
            else
            {
                Assert.DoesNotContain("--repo repo-v012", p, StringComparison.Ordinal);
            }
        }

        // 6) 全 6 种 VCS×隔离组合均正常输出渐进式描述与工作区边界
        VcsCapabilities[] sixVcsModes =
        [
            VcsCapabilities.GitDefault,
            new VcsCapabilities { VcsKind = Enum_VcsKind.Git, EffectiveIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup, UsesInPlaceWorkspace = true, SupportsBranch = true, SupportsLocalCommit = true },
            VcsCapabilities.SvnDefault,
            new VcsCapabilities { VcsKind = Enum_VcsKind.Svn, EffectiveIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup, UsesInPlaceWorkspace = true },
            VcsCapabilities.DirectoryDefault,
            new VcsCapabilities { VcsKind = Enum_VcsKind.Directory, EffectiveIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup, UsesInPlaceWorkspace = true }
        ];
        foreach (VcsCapabilities vcs in sixVcsModes)
        {
            string p = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
                longDetail,
                config,
                stepId: "implement",
                stepPrompt: "执行实现",
                worktreePath: "D:/wt/t-702",
                branchName: vcs.SupportsBranch ? "task/t-702" : null,
                workspaceMode: "isolated",
                promptProfile: HarnessPromptProfile.Paseo,
                vcsCapabilities: vcs,
                externalTaskSpecPath: specPath);
            Assert.Contains("完整需求已落盘", p, StringComparison.Ordinal);
            Assert.DoesNotContain("TAIL_DETAIL_MARKER_ONLY_IN_FULL_SPEC", p, StringComparison.Ordinal);
        }
    }

    // 行为: TryGetStorageRelativePath 强制尾斜杠防 task-6 误匹配 task-60；工作流相对路径紧凑渲染省体积且越界回退绝对路径；传统 BuildInitialPrompt 保持绝对路径与 1400B/1200B 零回归
    [Fact]
    public void TryGetStorageRelativePath_AndCompactRelativeLists_PreserveBoundariesAndLegacyInitialPrompt()
    {
        // 1) TryGetStorageRelativePath 严格边界（含 task-6 vs task-60 防碰撞与 .. 防逃逸）
        Assert.Equal("reviews/r1.md", TaskPromptBuilder.TryGetStorageRelativePath(@"C:\data\task-6\reviews\r1.md", "C:/data/task-6"));
        Assert.Equal("assets/img.png", TaskPromptBuilder.TryGetStorageRelativePath("C:/data/task-6/assets/img.png", "C:/data/task-6/"));
        Assert.Null(TaskPromptBuilder.TryGetStorageRelativePath("C:/data/task-60/foo.md", "C:/data/task-6"));
        Assert.Null(TaskPromptBuilder.TryGetStorageRelativePath("C:/data/task-6/../task-60/foo.md", "C:/data/task-6"));
        Assert.Null(TaskPromptBuilder.TryGetStorageRelativePath("D:/outside/doc.md", "C:/data/task-6"));
        Assert.Null(TaskPromptBuilder.TryGetStorageRelativePath("C:/data/task-6/a.md", null));

        BoardProjectConfig config = new()
        {
            RepositoryId = "repo-compact",
            RepositoryName = "CompactRepo",
            RepositoryRoot = "D:/Workspace/CompactRepo",
            BaseBranch = "main"
        };

        TaskDetailSnapshot detail = new()
        {
            Task = new TaskItem
            {
                Id = 6,
                Title = "紧凑路径渲染测试",
                Description = "验证工作流紧凑相对路径与传统初始提示词绝对路径互不干扰。",
                ExecutionMode = Enum_ExecutionMode.Workflow,
                WorkflowId = "builtin:code-verify-review-loop"
            },
            StorageDirPath = "C:/data/task-6",
            Attachments =
            [
                new TaskAttachment
                {
                    Id = "att-1",
                    FileName = "flamegraph.png",
                    RelativePath = "assets/flamegraph.png",
                    MimeType = "image/png",
                    IsImage = true,
                    SizeBytes = 65_536,
                    StoragePath = "C:/data/task-6/assets/flamegraph.png",
                    Caption = "热点火焰图"
                },
                new TaskAttachment
                {
                    Id = "att-2",
                    FileName = "review-r1.md",
                    RelativePath = "reviews/review-r1.md",
                    MimeType = "text/markdown",
                    SizeBytes = 4096,
                    StoragePath = "C:/data/task-6/reviews/review-r1.md"
                },
                new TaskAttachment
                {
                    Id = "att-outside-prefix-collision",
                    FileName = "sibling-task.md",
                    RelativePath = "sibling-task.md",
                    MimeType = "text/markdown",
                    SizeBytes = 1024,
                    StoragePath = "C:/data/task-60/sibling-task.md",
                    Caption = "越界碰撞测试"
                }
            ],
            WorkspaceFiles =
            [
                new TaskStorageFileInfo
                {
                    RelativePath = "plan.md",
                    FileName = "plan.md",
                    Role = "plan",
                    SizeBytes = 3072,
                    StoragePath = "C:/data/task-6/plan.md"
                },
                new TaskStorageFileInfo
                {
                    RelativePath = "external.md",
                    FileName = "external.md",
                    Role = "markdown",
                    SizeBytes = 2048,
                    StoragePath = "C:/data/task-60/external.md"
                }
            ],
            Prerequisites = [],
            Dependents = [],
            Events = []
        };

        // 2) 工作流提示词：顶部声明存储目录，存储内文件紧凑相对路径、去 MIME、越界项回退绝对路径
        string wfPrompt = TaskPromptBuilder.BuildWorkflowStepInitialPrompt(
            detail,
            config,
            stepId: "review",
            stepPrompt: "审查产物",
            workspaceMode: "read_only",
            promptProfile: HarnessPromptProfile.Paseo);

        Assert.Contains("存储目录：`C:/data/task-6`", wfPrompt, StringComparison.Ordinal);
        Assert.Contains("- [图片] `assets/flamegraph.png`（64.0 KB）（热点火焰图）", wfPrompt, StringComparison.Ordinal);
        Assert.Contains("- [文件] `reviews/review-r1.md`（4.0 KB）", wfPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("C:/data/task-6/assets/flamegraph.png", wfPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("C:/data/task-6/reviews/review-r1.md", wfPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("C:/data/task-6/plan.md", wfPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("image/png", wfPrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("text/markdown", wfPrompt, StringComparison.Ordinal);
        Assert.Contains("  - [方案文档] `plan.md`（3.0 KB）", wfPrompt, StringComparison.Ordinal);
        // 越界/前缀碰撞（task-60）必须回退完整绝对路径，绝不截断为相对路径
        Assert.Contains("C:/data/task-60/sibling-task.md", wfPrompt, StringComparison.Ordinal);
        Assert.Contains("C:/data/task-60/external.md", wfPrompt, StringComparison.Ordinal);

        // 3) 传统 BuildInitialPrompt 零变化：保留完整 StoragePath + MIME，且样板预算严守 1400B / 1200B
        string legacyWithAtt = TaskPromptBuilder.BuildInitialPrompt(
            detail,
            config,
            worktreePath: "D:/wt/t-6",
            branchName: "task/t-6",
            promptProfile: HarnessPromptProfile.Generic);
        Assert.Contains("C:/data/task-6/assets/flamegraph.png", legacyWithAtt, StringComparison.Ordinal);
        Assert.Contains("image/png", legacyWithAtt, StringComparison.Ordinal);
        Assert.Contains("C:/data/task-6/plan.md", legacyWithAtt, StringComparison.Ordinal);

        TaskDetailSnapshot slimLeaf = new()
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
            Tags = [new TagItem { Id = 1, Name = "编码" }],
            Prerequisites = [],
            Dependents = [],
            Events = []
        };
        foreach (HarnessPromptProfile p in new[]
        {
            HarnessPromptProfile.Antigravity,
            HarnessPromptProfile.Paseo,
            HarnessPromptProfile.ClaudeCode,
            HarnessPromptProfile.Codex,
            HarnessPromptProfile.RemoteBridge
        })
        {
            string init = TaskPromptBuilder.BuildInitialPrompt(
                slimLeaf,
                config,
                worktreePath: "D:/wt/pool-0",
                branchName: "task/t-28",
                promptProfile: p,
                vcsCapabilities: VcsCapabilities.GitDefault);
            int bytes = Encoding.UTF8.GetByteCount(init);
            Assert.True(bytes <= 1400, $"传统 BuildInitialPrompt 超出 1400B：{bytes} B");
            if (p == HarnessPromptProfile.RemoteBridge)
            {
                Assert.True(bytes <= 1200, $"RemoteBridge 传统 BuildInitialPrompt 超出 1200B：{bytes} B");
            }
        }
    }

    // 行为: WorkflowCoordinator 单步与并行分支派发均外置长描述至 .internal/task-spec.md 并传入指针，且不出现在 ListTaskFiles
    [Fact]
    public async Task WorkflowCoordinator_DispatchSingleAndParallel_ExternalizesLongDescriptionAndPassesPointer()
    {
        using V012TestHarness h = new(Path.Combine(_tempRoot, "dispatch-long-spec"));
        string yaml = """
            schemaVersion: 1
            id: long-spec-dispatch
            name: 长描述单步与并行派发测试
            kind: workflow
            entry: explore
            steps:
              - id: explore
                kind: agent
                workspace: read_only
                session: fresh
                prompt: 梳理需求
                next: dual
              - id: dual
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: branch_a
                    workspace: read_only
                    session: fresh
                    prompt: 分支 A 调研
                  - id: branch_b
                    workspace: read_only
                    session: fresh
                    prompt: 分支 B 调研
                next: done
              - id: done
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("long-spec-dispatch", yaml);

        string longDesc = BuildLongStructuredDescription(targetBytes: 5800);
        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "长描述工作流派发",
            Description = longDesc,
            WorkflowId = "repo:long-spec-dispatch",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: false);
        string expectedSpecPath = $"{storageDir.TrimEnd('/')}/.internal/task-spec.md";

        Assert.True(File.Exists(Path.Combine(storageDir, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME, BoardCoreConsts.TASK_SPEC_INTERNAL_FILE_NAME)));
        Assert.DoesNotContain(h.StorageService.ListTaskFiles(task.Id), f => f.RelativePath.Contains("task-spec.md", StringComparison.OrdinalIgnoreCase));

        // 单步派发 Prompt 含外置路径指针且不含长描述尾部
        Assert.Single(h.PrimaryAdapter.LaunchedRequests);
        string singlePrompt = h.PrimaryAdapter.LaunchedRequests[0].Prompt;
        Assert.Contains($"完整需求已落盘：`{expectedSpecPath}`", singlePrompt, StringComparison.Ordinal);
        Assert.DoesNotContain("TAIL_DETAIL_MARKER_ONLY_IN_FULL_SPEC", singlePrompt, StringComparison.Ordinal);

        // 推进进入并行双分支：两条分支冷启 Prompt 均含相同外置指针且不包含尾部全文
        WorkflowRunRecord run1 = h.WorkflowRepo.GetRun(runId)!;
        WorkflowTaskOperationResult toParallel = await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = run1.CurrentStepToken!,
            Summary = "explore done"
        }, CancellationToken.None);
        Assert.True(toParallel.Succeeded);

        Assert.Equal(3, h.PrimaryAdapter.LaunchedRequests.Count);
        foreach (AdapterLaunchRequest branchReq in h.PrimaryAdapter.LaunchedRequests.Skip(1))
        {
            Assert.Contains($"完整需求已落盘：`{expectedSpecPath}`", branchReq.Prompt, StringComparison.Ordinal);
            Assert.DoesNotContain("TAIL_DETAIL_MARKER_ONLY_IN_FULL_SPEC", branchReq.Prompt, StringComparison.Ordinal);
        }
    }

    // 行为: [P0-2] archiver 非评审槽自写 HANDOFF_STATE.md + record_lesson 新增 hard_boundary 后刷新自身 StablePrefixSha256 命中复用（R2 archive_round 与 final_hygiene），同时 author 与评审槽仍因 stable_prefix_changed 安全轮转
    [Fact]
    public async Task SelfWrittenContextPrefixAndRecordLesson_RefreshesArchiverSlotOnly_WhileRotatingAuthorAndReviewSlots()
    {
        using V012TestHarness h = new(Path.Combine(_tempRoot, "p0-2-archiver-preserve"));

        string yaml = """
            schemaVersion: 1
            id: p0-2-archiver-slot-keepalive
            name: P0-2 非评审槽自写上下文与教训保活测试
            kind: workflow
            entry: implement
            contextPrefix:
              files:
                - storage:HANDOFF_STATE.md
            defaults:
              maxSlotReuseTurns: 6
              knowledge:
                enabled: true
                sourceKind: lesson
                mode: pinned
                category: hard_boundary
                scope: task
                maxItems: 10
                maxBytes: 2048
            steps:
              - id: implement
                kind: agent
                workspace: isolated
                session: reuse
                sessionKey: author
                evidenceKind: code
                prompt: 执行本轮优化实现
                next: dual_review
              - id: dual_review
                kind: parallel
                joinMode: all
                parallelBranches:
                  - id: reviewer_a
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_a
                    evidenceKind: review
                    prompt: 评审 A
                  - id: reviewer_b
                    workspace: read_only
                    session: reuse
                    sessionKey: rev_b
                    evidenceKind: review
                    prompt: 评审 B
                next: archive_round
              - id: archive_round
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: archiver
                governanceBridge: record_lesson
                prompt: 更新 HANDOFF_STATE.md 并沉淀硬边界教训
                outputs:
                  - path: ./HANDOFF_STATE.md
                    required: false
                next: archive_check
              - id: archive_check
                kind: verify
                mode: check
                match: all
                checks:
                  - kind: artifact_exists
                    artifactPath: HANDOFF_STATE.md
                    nonEmpty: true
                onPass: decide_next
                onFail: $escalate
              - id: decide_next
                kind: decision
                workspace: read_only
                session: fresh
                prompt: 决定继续下一轮或收尾
                maxIterations: 4
                onMaxIterations: final_hygiene
                branches:
                  - name: continue
                    target: implement
                    role: pass
                    countsTowardLoop: true
                    startsNewRound: true
                  - name: finish
                    target: final_hygiene
                    role: pass
              - id: final_hygiene
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: archiver
                prompt: 终轮归档整理
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("p0-2-archiver-slot-keepalive", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "P0-2 archiver 自写保活与跨槽隔离",
            WorkflowId = "repo:p0-2-archiver-slot-keepalive",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
        File.WriteAllText(Path.Combine(storageDir, "HANDOFF_STATE.md"), "HANDOFF_STATE_V1\n", TestGitHelper.Utf8NoBom);

        // R1: implement -> author 槽冷启
        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        TaskDetailSnapshot dispatchedDetail = h.BoardService.GetTaskDetail(task.Id)!;
        string? runId = dispatchedDetail.Task.WorkflowRunId;
        Assert.True(
            !string.IsNullOrWhiteSpace(runId),
            $"WorkflowRunId 为空！Status={dispatchedDetail.Task.Status}, LastError={dispatchedDetail.Task.LastError}, Events={string.Join(" | ", dispatchedDetail.Events.Select(e => e.Message))}");
        WorkflowRunRecord runImpl1 = h.WorkflowRepo.GetRun(runId!)!;
        string authorSid1 = runImpl1.SessionSlots["author"].SessionId;
        string v1PrefixHash = runImpl1.SessionSlots["author"].StablePrefixSha256!;
        Assert.Equal(1, runImpl1.SessionSlots["author"].TurnCount);

        // R1: implement -> dual_review（rev_a, rev_b 槽冷启）
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runImpl1.CurrentStepToken!,
            Summary = "R1 实现完成"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runRev1 = h.WorkflowRepo.GetRun(runId)!;
        string revASid1 = runRev1.SessionSlots["rev_a"].SessionId;
        string revBSid1 = runRev1.SessionSlots["rev_b"].SessionId;
        Assert.True(runRev1.SessionSlots["rev_a"].IsReviewRole);
        Assert.True(runRev1.SessionSlots["rev_b"].IsReviewRole);

        foreach (WorkflowActiveParallelBranch b in runRev1.ActiveParallelBranches)
        {
            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = b.StepToken,
                Summary = $"R1 {b.BranchId} pass",
                Verdict = "pass"
            }, CancellationToken.None)).Succeeded);
        }

        // R1: archive_round -> archiver 槽冷启
        WorkflowRunRecord runArch1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("archive_round", runArch1.CurrentStepId);
        string archiverSid1 = runArch1.SessionSlots["archiver"].SessionId;
        Assert.False(runArch1.SessionSlots["archiver"].IsReviewRole);
        Assert.Equal(1, runArch1.SessionSlots["archiver"].TurnCount);
        Assert.Equal(v1PrefixHash, runArch1.SessionSlots["archiver"].StablePrefixSha256);

        // archiver 改写 HANDOFF_STATE.md 为 V2，同时经 record_lesson 写入新的 hard_boundary 教训
        File.WriteAllText(Path.Combine(storageDir, "HANDOFF_STATE.md"), "HANDOFF_STATE_V2\n", TestGitHelper.Utf8NoBom);
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runArch1.CurrentStepToken!,
            Summary = "R1 归档完成",
            Fields = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["lessons"] = """[{"title":"禁止跨线程改渲染状态","category":"hard_boundary","tags":["perf"],"content":"HB_R1_LESSON_MARKER：渲染提交只能在主线程执行"}]"""
            }
        }, CancellationToken.None)).Succeeded);

        // 校验事务内原子回写：仅 archiver 槽哈希已刷新为新值，author / rev_a / rev_b 仍保持 V1 旧哈希！
        WorkflowRunRecord afterArch1 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("decide_next", afterArch1.CurrentStepId);
        string archiverHashAfterR1 = afterArch1.SessionSlots["archiver"].StablePrefixSha256!;
        Assert.NotEqual(v1PrefixHash, archiverHashAfterR1);
        Assert.Equal(v1PrefixHash, afterArch1.SessionSlots["author"].StablePrefixSha256);
        Assert.Equal(v1PrefixHash, afterArch1.SessionSlots["rev_a"].StablePrefixSha256);
        Assert.Equal(v1PrefixHash, afterArch1.SessionSlots["rev_b"].StablePrefixSha256);

        // decide_next 走 continue -> 进入 R2 implement
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = afterArch1.CurrentStepToken!,
            BranchName = "continue",
            Summary = "继续第 2 轮"
        }, CancellationToken.None)).Succeeded);

        // R2 implement：author 槽因 stable_prefix_changed 必须安全轮转新会话，且冷启 Prompt 含 V2 与新 hard_boundary！
        WorkflowRunRecord runImpl2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("implement", runImpl2.CurrentStepId);
        string authorSid2 = runImpl2.SessionSlots["author"].SessionId;
        Assert.NotEqual(authorSid1, authorSid2);
        Assert.Equal(1, runImpl2.SessionSlots["author"].TurnCount);
        string impl2LaunchPrompt = h.PrimaryAdapter.LaunchedRequests[^1].Prompt;
        Assert.Contains("HANDOFF_STATE_V2", impl2LaunchPrompt, StringComparison.Ordinal);
        Assert.Contains("HB_R1_LESSON_MARKER", impl2LaunchPrompt, StringComparison.Ordinal);

        // R2 dual_review：rev_a / rev_b 独立评审槽必须全部安全轮转新会话！
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runImpl2.CurrentStepToken!,
            Summary = "R2 实现完成"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runRev2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("dual_review", runRev2.CurrentStepId);
        Assert.NotEqual(revASid1, runRev2.SessionSlots["rev_a"].SessionId);
        Assert.NotEqual(revBSid1, runRev2.SessionSlots["rev_b"].SessionId);
        Assert.Equal(1, runRev2.SessionSlots["rev_a"].TurnCount);
        Assert.Equal(1, runRev2.SessionSlots["rev_b"].TurnCount);

        int launchesBeforeArch2 = h.PrimaryAdapter.LaunchedRequests.Count;
        foreach (WorkflowActiveParallelBranch b in runRev2.ActiveParallelBranches)
        {
            Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
            {
                StepToken = b.StepToken,
                Summary = $"R2 {b.BranchId} pass",
                Verdict = "pass"
            }, CancellationToken.None)).Succeeded);
        }

        // R2 archive_round：archiver 槽 100% 命中复用（SessionId 不变、TurnCount 递增至 2、零新冷启）！
        WorkflowRunRecord runArch2 = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("archive_round", runArch2.CurrentStepId);
        Assert.Equal(archiverSid1, runArch2.SessionSlots["archiver"].SessionId);
        Assert.Equal(2, runArch2.SessionSlots["archiver"].TurnCount);
        Assert.Equal(launchesBeforeArch2, h.PrimaryAdapter.LaunchedRequests.Count);
        Assert.Contains(h.PrimaryAdapter.SentFollowups, f => f.SessionId == archiverSid1);

        // R2 archive_round 再次更新 HANDOFF_STATE.md (V3) + 新增第 2 条 hard_boundary -> decide_next(finish) -> final_hygiene 再次命中 archiver 复用（TurnCount=3）！
        File.WriteAllText(Path.Combine(storageDir, "HANDOFF_STATE.md"), "HANDOFF_STATE_V3\n", TestGitHelper.Utf8NoBom);
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = runArch2.CurrentStepToken!,
            Summary = "R2 归档完成",
            Fields = new Dictionary<string, string>(StringComparer.Ordinal)
            {
                ["lessons"] = """[{"title":"禁止无界缓存增长","category":"hard_boundary","tags":["perf"],"content":"HB_R2_LESSON_MARKER：缓存必须带 LRU 上限"}]"""
            }
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord decide2 = h.WorkflowRepo.GetRun(runId)!;
        int launchesBeforeFinal = h.PrimaryAdapter.LaunchedRequests.Count;
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = decide2.CurrentStepToken!,
            BranchName = "finish",
            Summary = "收敛收尾"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord runFinal = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("final_hygiene", runFinal.CurrentStepId);
        Assert.Equal(archiverSid1, runFinal.SessionSlots["archiver"].SessionId);
        Assert.Equal(3, runFinal.SessionSlots["archiver"].TurnCount);
        Assert.Equal(launchesBeforeFinal, h.PrimaryAdapter.LaunchedRequests.Count);
        Assert.Equal(2, h.PrimaryAdapter.SentFollowups.Count(f => f.SessionId == archiverSid1));
    }

    // 行为: session=fresh 的 revert_round 改写 HANDOFF_STATE.md 绝不刷新 archiver 槽哈希，后续 final_hygiene 必须安全轮转新会话
    [Fact]
    public async Task RevertRoundFreshSession_DoesNotRefreshArchiverSlot_ForcingSafeRotation()
    {
        using V012TestHarness h = new(Path.Combine(_tempRoot, "p0-2-revert-rotates-archiver"));

        string yaml = """
            schemaVersion: 1
            id: p0-2-revert-fresh-guard
            name: revert_round fresh 不刷新 archiver 槽测试
            kind: workflow
            entry: archive_round
            contextPrefix:
              files:
                - storage:HANDOFF_STATE.md
            defaults:
              maxSlotReuseTurns: 6
            steps:
              - id: archive_round
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: archiver
                prompt: 首轮归档
                outputs:
                  - path: HANDOFF_STATE.md
                    required: false
                next: revert_round
              - id: revert_round
                kind: agent
                workspace: read_only
                session: fresh
                prompt: 回滚并覆盖 HANDOFF_STATE.md
                outputs:
                  - path: HANDOFF_STATE.md
                    required: false
                next: final_hygiene
              - id: final_hygiene
                kind: agent
                workspace: read_only
                session: reuse
                sessionKey: archiver
                prompt: 终轮整理
                next: deliver
              - id: deliver
                kind: deliver
                mode: complete
            """;
        h.SaveRepoWorkflow("p0-2-revert-fresh-guard", yaml);

        TaskItem task = h.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "revert_round 不误刷 archiver 槽",
            WorkflowId = "repo:p0-2-revert-fresh-guard",
            AdapterName = "primary",
            Model = "model-a",
            PublishImmediately = true
        });

        string storageDir = h.StorageService.GetTaskStorageDir(task.Id, createIfMissing: true);
        File.WriteAllText(Path.Combine(storageDir, "HANDOFF_STATE.md"), "STATE_BEFORE_REVERT\n", TestGitHelper.Utf8NoBom);

        TaskItem claimed = h.BoardService.TryClaimNextQueuedTask(h.Coordinator.CanDispatchTask)!;
        await h.Coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        string runId = h.BoardService.GetTaskDetail(task.Id)!.Task.WorkflowRunId!;
        WorkflowRunRecord r1 = h.WorkflowRepo.GetRun(runId)!;
        string archiverSid1 = r1.SessionSlots["archiver"].SessionId;
        string hashAfterArch = r1.SessionSlots["archiver"].StablePrefixSha256!;

        // archive_round 推进至 revert_round（fresh）
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = r1.CurrentStepToken!,
            Summary = "archive done"
        }, CancellationToken.None)).Succeeded);

        WorkflowRunRecord rRevert = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("revert_round", rRevert.CurrentStepId);

        // revert_round（fresh，非 archiver）覆盖 HANDOFF_STATE.md
        File.WriteAllText(Path.Combine(storageDir, "HANDOFF_STATE.md"), "STATE_AFTER_REVERT_FRESH\n", TestGitHelper.Utf8NoBom);
        Assert.True((await h.WorkflowCoordinator.AdvanceFromAgentAsync(runId, new WorkflowAdvanceRequest
        {
            StepToken = rRevert.CurrentStepToken!,
            Summary = "revert done"
        }, CancellationToken.None)).Succeeded);

        // final_hygiene（sessionKey=archiver）必须因 archiver 槽未刷新而安全轮转至全新会话，且冷启含新状态！
        WorkflowRunRecord rFinal = h.WorkflowRepo.GetRun(runId)!;
        Assert.Equal("final_hygiene", rFinal.CurrentStepId);
        Assert.NotEqual(archiverSid1, rFinal.SessionSlots["archiver"].SessionId);
        Assert.Equal(1, rFinal.SessionSlots["archiver"].TurnCount);
        Assert.NotEqual(hashAfterArch, rFinal.SessionSlots["archiver"].StablePrefixSha256);
        Assert.Contains("STATE_AFTER_REVERT_FRESH", h.PrimaryAdapter.LaunchedRequests[^1].Prompt, StringComparison.Ordinal);
    }

    private static string BuildLongStructuredDescription(int targetBytes)
    {
        StringBuilder sb = new();
        sb.AppendLine("## 背景与核心目标");
        sb.AppendLine("优化渲染烘焙管线内存分配与冷启延迟，严格保持主线程提交与渲染确定性。");
        sb.AppendLine();
        int section = 1;
        while (Encoding.UTF8.GetByteCount(sb.ToString()) < targetBytes - 200)
        {
            sb.AppendLine($"## 子目标 {section}：模块边界与性能约束");
            sb.AppendLine($"第 {section} 段详细需求：保持锁序一致、零托管堆抖动、禁止破坏跨端协议契约，并在所有 6 种 VCS 与 5 大 Harness 模式下稳定通过回归。");
            sb.AppendLine();
            section++;
        }

        sb.AppendLine("## 尾部隐藏细节");
        sb.AppendLine("TAIL_DETAIL_MARKER_ONLY_IN_FULL_SPEC：仅应出现在外置 task-spec.md 全文中。");
        return sb.ToString();
    }

    private static void ClearSqlitePool(string dbPath)
    {
        try
        {
            string connStr = new SqliteConnectionStringBuilder
            {
                DataSource = dbPath,
                Cache = SqliteCacheMode.Shared
            }.ToString();
            using SqliteConnection conn = new(connStr);
            SqliteConnection.ClearPool(conn);
        }
        catch
        {
            // 忽略单库连接池清理异常。
        }
    }

    private sealed class V012TestHarness : IDisposable
    {
        public string RepoRoot { get; }
        public string GlobalWorkflowsRoot { get; }
        public BoardProjectConfig Config { get; }
        public SqliteTaskRepository TaskRepo { get; }
        public SqliteWorkflowRunRepository WorkflowRepo { get; }
        public TaskStorageService StorageService { get; }
        public TaskGovernanceService GovernanceService { get; }
        public RepoKnowledgeService KnowledgeService { get; }
        public TaskBoardService BoardService { get; }
        public StubHarnessAdapter PrimaryAdapter { get; }
        public WorkflowCoordinator WorkflowCoordinator { get; }
        public TaskExecutionCoordinator Coordinator { get; }

        public V012TestHarness(string baseDir)
        {
            RepoRoot = Path.Combine(baseDir, "repo");
            GlobalWorkflowsRoot = Path.Combine(baseDir, "global-workflows");
            Directory.CreateDirectory(RepoRoot);
            Directory.CreateDirectory(GlobalWorkflowsRoot);
            File.WriteAllText(Path.Combine(RepoRoot, "README.md"), "# v012\n", TestGitHelper.Utf8NoBom);

            Config = new BoardProjectConfig
            {
                RepositoryId = "repo-v012-e2e",
                RepositoryName = "V012E2ERepo",
                RepositoryRoot = RepoRoot,
                DataDirectory = Path.Combine(baseDir, "data"),
                WorktreeRoot = Path.Combine(baseDir, "worktrees"),
                BaseBranch = "main",
                DefaultAdapter = "primary",
                DefaultModel = "model-a",
                ReviewPolicy = Enum_ReviewPolicy.None,
                VerifyCommands = ["echo ok"]
            };

            BoardChangeNotifier notifier = new();
            TaskRepo = new SqliteTaskRepository(Config.ResolveDatabasePath());
            TaskRepo.Initialize();
            WorkflowRepo = new SqliteWorkflowRunRepository(TaskRepo);
            WorkflowRepo.Initialize();

            SqliteTaskMessageRepository msgRepo = new(Config.ResolveDatabasePath(), TaskRepo);
            TaskMessageService msgService = new(TaskRepo, msgRepo, notifier);
            StorageService = new TaskStorageService(TaskRepo, Config, notifier);
            SqliteTaskGovernanceRepository govRepo = new(TaskRepo);
            GovernanceService = new TaskGovernanceService(TaskRepo, govRepo, Config, StorageService, notifier, msgService);
            KnowledgeService = new RepoKnowledgeService(TaskRepo, TaskRepo, govRepo, StorageService, notifier);

            BoardRuntimeController runtime = new(Config, notifier);
            BoardService = new TaskBoardService(
                TaskRepo,
                Config,
                notifier,
                messageService: msgService,
                runtimeController: runtime,
                storageService: StorageService,
                governanceService: GovernanceService);
            BoardService.AttachKnowledgeService(KnowledgeService);
            GovernanceService.AttachKnowledgeService(KnowledgeService);

            FakeProcessRunner processRunner = new();
            TestExecutionQueueService testQueueService = new(
                BoardService,
                processRunner,
                notifier,
                NullLogger<TestExecutionQueueService>.Instance);

            StubVcsProvider vcsProvider = new(RepoRoot, Path.Combine(baseDir, "worktrees"));
            testQueueService.SetVcsProvider(vcsProvider);

            PrimaryAdapter = new StubHarnessAdapter("primary");
            HarnessAdapterRegistry adapterRegistry = new([PrimaryAdapter]);
            AdapterPromptProfileResolver profileResolver = new(adapterRegistry, BoardService);

            SessionWakeHub wakeHub = new(notifier);
            CollaborationWaitHub collabHub = new(BoardService, msgService, notifier);
            MergeWaitHub mergeHub = new(BoardService, notifier);
            WorkflowWaitHub wfHub = new(notifier);
            TaskDeliveryGateService gateService = new(BoardService, vcsProvider, GovernanceService, testQueueService, StorageService);

            WorkflowCoordinator = new WorkflowCoordinator(
                BoardService,
                WorkflowRepo,
                vcsProvider,
                adapterRegistry,
                profileResolver,
                gateService,
                wfHub,
                processRunner,
                GlobalWorkflowsRoot,
                NullLogger<WorkflowCoordinator>.Instance,
                testQueueService,
                GovernanceService,
                StorageService,
                tagService: null,
                mergeWaitHub: mergeHub,
                taskLedgerService: null,
                knowledgeService: KnowledgeService,
                resourceLockManager: null,
                steeringService: null,
                draftService: null,
                messageService: msgService);

            Coordinator = new TaskExecutionCoordinator(
                BoardService,
                gitManager: null,
                adapterRegistry,
                wakeHub,
                NullLogger<TaskExecutionCoordinator>.Instance,
                collaborationWaitHub: collabHub,
                mergeWaitHub: mergeHub,
                messageService: msgService,
                promptProfileResolver: profileResolver,
                vcsProvider: vcsProvider,
                governanceService: GovernanceService,
                processRunner: processRunner,
                deliveryGateService: gateService,
                testQueueService: testQueueService);
            Coordinator.AttachWorkflowCoordinator(WorkflowCoordinator);
            WorkflowCoordinator.AttachTaskCoordinator(Coordinator);
        }

        public void SaveRepoWorkflow(string bareId, string yaml)
        {
            string dir = Path.Combine(RepoRoot, ".agentboard", "workflows");
            Directory.CreateDirectory(dir);
            File.WriteAllText(Path.Combine(dir, $"{bareId}.yaml"), yaml, TestGitHelper.Utf8NoBom);
        }

        public void Dispose()
        {
            Coordinator.Dispose();
            WorkflowCoordinator.Dispose();
            ClearSqlitePool(Config.ResolveDatabasePath());
        }
    }

    private sealed class StubHarnessAdapter(string name) : IHarnessAdapter
    {
        private int _seq;
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "ok";
        public HarnessCapabilities Capabilities { get; } = new()
        {
            DisplayName = name,
            SupportsSessionResume = true,
            PromptProfile = HarnessPromptProfile.Paseo
        };

        public List<AdapterLaunchRequest> LaunchedRequests { get; } = [];
        public List<(string SessionId, string Prompt)> SentFollowups { get; } = [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            lock (LaunchedRequests)
            {
                LaunchedRequests.Add(request);
            }
            string sid = $"{Name}-sess-{Interlocked.Increment(ref _seq)}";
            return Task.FromResult(new AdapterLaunchResult { SessionId = sid, SessionTitle = request.SessionTitle });
        }

        public Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
        {
            lock (SentFollowups)
            {
                SentFollowups.Add((sessionId, prompt));
            }
            return Task.FromResult(true);
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);

        public string BuildSessionOpenHint(string sessionId) => $"{Name}://{sessionId}";
    }

    private sealed class StubVcsProvider : IVcsWorkspaceProvider
    {
        private readonly string _repoRoot;
        private readonly string _wtRoot;

        public StubVcsProvider(string repoRoot, string wtRoot)
        {
            _repoRoot = repoRoot;
            _wtRoot = wtRoot;
            Directory.CreateDirectory(_wtRoot);
        }

        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) =>
            Task.FromResult<string?>("base-001");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
        {
            string wt = Path.Combine(_wtRoot, $"task-{task.Id}");
            Directory.CreateDirectory(wt);
            foreach (string file in Directory.GetFiles(_repoRoot))
            {
                File.Copy(file, Path.Combine(wt, Path.GetFileName(file)), overwrite: true);
            }
            return Task.FromResult(new VcsWorkspaceLease
            {
                WorkspacePath = wt,
                BranchName = $"task/t-{task.Id}",
                BaselineId = "base-001",
                IsInPlace = false
            });
        }

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult<IReadOnlySet<string>?>(new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "Src/Demo.cs" });

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(new VcsCandidateSnapshot
            {
                BaselineId = "base-001",
                CommitOrRevision = "c-001",
                Fingerprint = "fp-001",
                IsClean = true,
                ChangedPaths = ["Src/Demo.cs"]
            });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken) =>
            Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken) => Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "merged-001" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) =>
            Task.FromResult(!string.IsNullOrWhiteSpace(task.WorktreePath) && Directory.Exists(task.WorktreePath));
    }

    private sealed class FakeProcessRunner : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(string fileName, IReadOnlyList<string> arguments, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });

        public Task<CommandExecutionResult> RunShellCommandAsync(string shellCommand, string workingDirectory, TimeSpan timeout, CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = "ok" });
    }
}
