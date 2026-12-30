using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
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
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class TaskContextHydrationTests : IDisposable
{
    private readonly string _tempDir;
    private readonly BoardProjectConfig _config;
    private readonly SqliteTaskRepository _taskRepo;
    private readonly TagService _tagService;
    private readonly TaskAttachmentService _attachmentService;
    private readonly TaskBoardService _boardService;
    private readonly CapturingHarnessAdapter _adapter;
    private readonly StubWorktreeVcsProvider _vcsProvider;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly BoardMcpToolDispatcher _mcp;

    public TaskContextHydrationTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardContextHydrationTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);

        _config = new BoardProjectConfig
        {
            RepositoryId = "repo-ctx-1",
            RepositoryName = "ContextRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "data"),
            DefaultAdapter = "fake"
        };

        string dbPath = _config.ResolveDatabasePath();
        _taskRepo = new SqliteTaskRepository(dbPath);
        _taskRepo.Initialize();

        BoardChangeNotifier notifier = new();
        SqliteTagRepository tagRepo = new(dbPath);
        SqliteTaskAttachmentRepository attRepo = new(dbPath);
        _tagService = new TagService(tagRepo, notifier);
        _attachmentService = new TaskAttachmentService(attRepo, _taskRepo, _config, notifier);
        _boardService = new TaskBoardService(
            _taskRepo,
            _config,
            notifier,
            tagService: _tagService,
            attachmentService: _attachmentService);

        _adapter = new CapturingHarnessAdapter("fake");
        _vcsProvider = new StubWorktreeVcsProvider(_tempDir);
        HarnessAdapterRegistry registry = new([_adapter]);
        SessionWakeHub wakeHub = new(notifier);
        _coordinator = new TaskExecutionCoordinator(
            _boardService,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            _vcsProvider);

        _mcp = new BoardMcpToolDispatcher(
            _boardService,
            _coordinator,
            registry,
            wakeHub,
            tagService: _tagService,
            attachmentService: _attachmentService);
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
            // 忽略临时目录清理异常
        }
    }

    [Fact]
    public void Hydrate_LineRange_Symbol_WholeFile_AndNote_Works()
    {
        string sampleCs = Path.Combine(_tempDir, "Src", "Sample.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(sampleCs)!);
        File.WriteAllText(sampleCs, string.Join('\n',
        [
            "namespace Demo;",
            "",
            "public sealed class SampleService",
            "{",
            "    public int Compute(int x)",
            "    {",
            "        int y = x + 1;",
            "        return y * 2;",
            "    }",
            "",
            "    public string Greet(string name)",
            "    {",
            "        return $\"Hello, {name}\";",
            "    }",
            "}"
        ]));

        string tinyMd = Path.Combine(_tempDir, "docs", "note.md");
        Directory.CreateDirectory(Path.GetDirectoryName(tinyMd)!);
        File.WriteAllText(tinyMd, "# Note\nCore contract");

        HydratedContextPack pack = TaskContextHydrator.Hydrate(
            _tempDir,
            [
                @"Src\Sample.cs:1-4 | 类头声明",
                "Src/Sample.cs#Greet | 问候方法",
                "docs/note.md | 契约说明"
            ],
            _config);

        Assert.Equal(3, pack.Snippets.Count);
        Assert.Empty(pack.DeferredRefs);

        Assert.Equal("Src/Sample.cs", pack.Snippets[0].RelativePath);
        Assert.Equal("Src/Sample.cs:1-4", pack.Snippets[0].OriginalRef);
        Assert.Equal(1, pack.Snippets[0].StartLine);
        Assert.Equal(4, pack.Snippets[0].EndLine);
        Assert.Equal("类头声明", pack.Snippets[0].Note);
        Assert.Equal("csharp", pack.Snippets[0].Language);
        Assert.True(pack.Snippets[0].IsIndexOnly);
        Assert.Contains("SampleService L3-L15", pack.Snippets[0].Content);
        Assert.InRange(pack.Snippets[0].ContentBytes, 1, 250);

        Assert.Equal("Src/Sample.cs", pack.Snippets[1].RelativePath);
        Assert.Equal("Src/Sample.cs#Greet", pack.Snippets[1].OriginalRef);
        Assert.Equal("Greet", pack.Snippets[1].SymbolName);
        Assert.True(pack.Snippets[1].IsIndexOnly);
        Assert.Contains("Greet L11-L14", pack.Snippets[1].Content);
        Assert.InRange(pack.Snippets[1].ContentBytes, 1, 250);

        Assert.Equal("docs/note.md", pack.Snippets[2].RelativePath);
        Assert.Equal("markdown", pack.Snippets[2].Language);
        Assert.False(pack.Snippets[2].IsIndexOnly);
        Assert.Contains("2: Core contract", pack.Snippets[2].Content);
    }

    [Fact]
    public void Hydrate_MergesOverlappingAndAdjacentRanges_InSameFile()
    {
        string file = Path.Combine(_tempDir, "Src", "Lines.txt");
        Directory.CreateDirectory(Path.GetDirectoryName(file)!);
        File.WriteAllLines(file, Enumerable.Range(1, 40).Select(i => $"line-{i}"));

        HydratedContextPack pack = TaskContextHydrator.Hydrate(
            _tempDir,
            [
                "Src/Lines.txt:5-12 | 第一段",
                "Src/Lines.txt:10-18 | 重叠段",
                "Src/Lines.txt:20-25 | 相邻段"
            ],
            _config);

        Assert.Single(pack.Snippets);
        Assert.Equal(5, pack.Snippets[0].StartLine);
        Assert.Equal(25, pack.Snippets[0].EndLine);
        Assert.Contains("5: line-5", pack.Snippets[0].Content);
        Assert.Contains("25: line-25", pack.Snippets[0].Content);
        Assert.Contains("第一段", pack.Snippets[0].Note);
        Assert.Contains("重叠段", pack.Snippets[0].Note);
    }

    [Fact]
    public void Hydrate_EnforcesSandbox_SensitiveAndBinaryGuards()
    {
        File.WriteAllText(Path.Combine(_tempDir, ".env"), "API_KEY=secret");
        File.WriteAllText(Path.Combine(_tempDir, "secret_key"), "top-secret");
        File.WriteAllBytes(Path.Combine(_tempDir, "bin.dat"), [1, 2, 0, 4, 5]);

        string outsideFile = Path.Combine(Path.GetTempPath(), $"outside-{Guid.NewGuid():N}.txt");
        File.WriteAllText(outsideFile, "outside-secret");
        try
        {
            HydratedContextPack pack = TaskContextHydrator.Hydrate(
                _tempDir,
                [
                    "../outside.txt",
                    outsideFile,
                    ".env",
                    "secret_key",
                    "bin.dat",
                    "Missing/NotCreatedYet.cs:1-20 | 待新建"
                ],
                _config);

            Assert.Empty(pack.Snippets);
            Assert.Equal(6, pack.DeferredRefs.Count);
            Assert.Contains(pack.DeferredRefs, r => r.OriginalRef == ".env" && r.Reason.Contains("敏感"));
            Assert.Contains(pack.DeferredRefs, r => r.OriginalRef == "bin.dat" && r.Reason.Contains("二进制"));
            Assert.Contains(pack.DeferredRefs, r => r.OriginalRef == "../outside.txt" && r.Reason.Contains("越界"));
            Assert.Contains(pack.DeferredRefs, r => r.OriginalRef == outsideFile.Replace('\\', '/') && r.Reason.Contains("拒绝"));
            Assert.Contains(pack.DeferredRefs, r => r.OriginalRef == "Missing/NotCreatedYet.cs:1-20" && r.Note == "待新建");
        }
        finally
        {
            if (File.Exists(outsideFile)) File.Delete(outsideFile);
        }
    }

    [Fact]
    public void Hydrate_RespectsSnippetAndTotalByteBudgets()
    {
        string big1 = Path.Combine(_tempDir, "Docs", "Big1.txt");
        string big2 = Path.Combine(_tempDir, "Docs", "Big2.txt");
        string big3 = Path.Combine(_tempDir, "Docs", "Big3.txt");
        Directory.CreateDirectory(Path.GetDirectoryName(big1)!);
        File.WriteAllLines(big1, Enumerable.Range(1, 200).Select(i => $"// line {i} " + new string('A', 60)));
        File.WriteAllLines(big2, Enumerable.Range(1, 200).Select(i => $"// line {i} " + new string('B', 60)));
        File.WriteAllLines(big3, Enumerable.Range(1, 200).Select(i => $"// line {i} " + new string('C', 60)));

        BoardProjectConfig tightConfig = new()
        {
            RepositoryRoot = _tempDir,
            ContextHydrationMaxSnippetBytes = 1024,
            ContextHydrationMaxTotalBytes = 1400,
            ContextHydrationMaxRefs = 5
        };

        string packDir = Path.Combine(_tempDir, "task-storage-budget");
        HydratedContextPack pack = TaskContextHydrator.Hydrate(
            _tempDir,
            ["Docs/Big1.txt", "Docs/Big2.txt", "Docs/Big3.txt"],
            tightConfig,
            storageDirPath: packDir,
            repositoryRootFallback: null);

        Assert.True(pack.BudgetTruncated);
        // Pass-1 公平分摊：1400 字节总预算按 MIN_REMAINING_BUDGET_BYTES(512) 容纳前 2 条并各自公平截取 ~700 字节，第 3 条延后，完整切片导出到 dispatch-context.md
        Assert.Equal(2, pack.Snippets.Count);
        Assert.All(pack.Snippets, s =>
        {
            Assert.False(s.IsIndexOnly);
            Assert.True(s.Truncated);
            Assert.True(s.ContentBytes <= 1024);
        });
        Assert.True(pack.TotalBytes <= 1400);
        Assert.Single(pack.DeferredRefs);
        Assert.Equal("Docs/Big3.txt", pack.DeferredRefs[0].RelativePath);
        Assert.Contains("超出上下文内联预算", pack.DeferredRefs[0].Reason);
        Assert.False(string.IsNullOrWhiteSpace(pack.DiskPackPath));
        Assert.True(File.Exists(pack.DiskPackPath!));

        // 代码文件（.cs）生成紧凑符号+行号地图（IsIndexOnly=true，<=250B），不内联大段源码且不生成无用 dispatch-context.md
        string codeFile = Path.Combine(_tempDir, "Src", "BigCode.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(codeFile)!);
        File.WriteAllLines(codeFile,
        [
            "namespace Demo;",
            "public sealed class BigCodeService",
            "{",
            "    public int Alpha(int x) { return x + 1; }",
            "    public int Beta(int x) { return x + 2; }",
            "}"
        ]);
        string codePackDir = Path.Combine(_tempDir, "task-storage-code-index");
        HydratedContextPack codePack = TaskContextHydrator.Hydrate(
            _tempDir,
            ["Src/BigCode.cs | 核心服务"],
            tightConfig,
            repositoryRootFallback: null,
            storageDirPath: codePackDir);
        Assert.Single(codePack.Snippets);
        Assert.True(codePack.Snippets[0].IsIndexOnly);
        Assert.False(codePack.BudgetTruncated);
        Assert.Null(codePack.DiskPackPath);
        Assert.InRange(codePack.Snippets[0].ContentBytes, 1, 250);
        Assert.Contains("BigCodeService L2-L6", codePack.Snippets[0].Content);
        Assert.Contains("Alpha L4-L4", codePack.Snippets[0].Content);
    }

    [Fact]
    public async Task ParentSharedContext_PersistsViaMcpAndBuildsByteIdenticalPrefixForSiblings()
    {
        string srcFile = Path.Combine(_tempDir, "Src", "Core.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(srcFile)!);
        File.WriteAllText(srcFile, "namespace Demo;\npublic class Core\n{\n    public void Run() {}\n}\n");

        string sharedDoc = """
            # 共享调研底稿
            - 核心模块：`Src/Core.cs`
            - 禁止修改 `McpAppUi/` 目录
            """;

        JsonElement parentRes = await InvokeMcpAsync("board_create_task", new
        {
            title = "总需求父单",
            description = "统筹拆分子单",
            executionMode = "PlanOnly",
            autoMerge = false,
            publishImmediately = false,
            sharedContextContent = sharedDoc
        });
        long parentId = parentRes.GetProperty("id").GetInt64();

        // 验证 context.md 已自动写入父单存储空间
        string parentDir = _boardService.Storage.GetTaskStorageDir(parentId, createIfMissing: false);
        Assert.True(File.Exists(Path.Combine(parentDir, "context.md")));

        JsonElement batchRes = await InvokeMcpAsync("board_create_task_batch", new
        {
            tasks = new object[]
            {
                new
                {
                    tempKey = "c1",
                    title = "子单A：扩展核心逻辑",
                    description = "改动 Core.Run",
                    parentTaskId = parentId,
                    publishImmediately = false,
                    contextRefs = new[] { "Src/Core.cs#Run | 核心入口" },
                    excludedScopes = new[] { "McpAppUi/" }
                },
                new
                {
                    tempKey = "c2",
                    title = "子单B：补充核心测试",
                    description = "测试 Core.Run",
                    parentTaskId = parentId,
                    publishImmediately = false,
                    contextRefs = new[] { "Src/Core.cs:1-5 | 类定义" },
                    excludedScopes = new[] { "McpAppUi/" }
                }
            }
        });

        long child1Id = batchRes.GetProperty("tasks")[0].GetProperty("id").GetInt64();
        long child2Id = batchRes.GetProperty("tasks")[1].GetProperty("id").GetInt64();

        TaskDetailSnapshot detail1 = _boardService.GetTaskDetail(child1Id)!;
        TaskDetailSnapshot detail2 = _boardService.GetTaskDetail(child2Id)!;

        Assert.NotNull(detail1.ParentContext);
        Assert.Equal("context.md", detail1.ParentContext!.SharedContextDocRelativePath);
        Assert.Contains("共享调研底稿", detail1.ParentContext.SharedContextInlineContent);

        HydratedContextPack pack1 = TaskContextHydrator.Hydrate(_tempDir, detail1.Task.ContextRefs, _config);
        HydratedContextPack pack2 = TaskContextHydrator.Hydrate(_tempDir, detail2.Task.ContextRefs, _config);

        string prompt1 = TaskPromptBuilder.BuildInitialPrompt(detail1, _config, Path.Combine(_tempDir, "wt1"), "task/t-1", hydratedContext: pack1);
        string prompt2 = TaskPromptBuilder.BuildInitialPrompt(detail2, _config, Path.Combine(_tempDir, "wt2"), "task/t-2", hydratedContext: pack2);

        const string divider = "\n---\n";
        int idx1 = prompt1.Replace("\r\n", "\n").IndexOf(divider, StringComparison.Ordinal);
        int idx2 = prompt2.Replace("\r\n", "\n").IndexOf(divider, StringComparison.Ordinal);
        Assert.True(idx1 > 0 && idx2 > 0);
        // 验证同一父单下两个并行子单的共享前缀字节级完全一致（利于命中 Prompt Prefix Cache）
        Assert.Equal(
            prompt1.Replace("\r\n", "\n")[..idx1],
            prompt2.Replace("\r\n", "\n")[..idx2]);

        Assert.True(pack1.Snippets[0].IsIndexOnly);
        Assert.Contains("预水合代码上下文", prompt1);
        Assert.Contains("Src/Core.cs#Run", prompt1);
        Assert.Contains("Run L4-L4", prompt1);
        Assert.Contains("已排除区域", prompt1);
        Assert.Contains("McpAppUi/", prompt1);
        Assert.Contains("严禁重复全仓探索", prompt1);
    }

    [Fact]
    public void PrerequisiteChangedFilesAndWalkthrough_PropagateToDownstreamPrompt()
    {
        TaskItem pre = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "前置基础模块",
            Description = "新增基础接口",
            PublishImmediately = true
        });
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.BindExecutionContext(pre.Id, "sess-pre", "Pre", "task/t-pre", _tempDir);
        _boardService.Storage.WriteTextDocument(pre.Id, "walkthrough.md", "# Walkthrough\nDone");
        _boardService.MarkSubmittedForMerge(pre.Id, "新增 IFoo 接口", walkthroughDocPath: "walkthrough.md");
        _boardService.MarkMergeSucceeded(
            pre.Id,
            "abcdef1234567890",
            changedFiles: ["Src/IFoo.cs", "Tests/FooTests.cs"]);

        TaskItem downstream = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "下游实现模块",
            Description = "实现 IFoo",
            DependencyIds = [pre.Id],
            PublishImmediately = true
        });

        TaskDetailSnapshot detail = _boardService.GetTaskDetail(downstream.Id)!;
        Assert.Single(detail.Prerequisites);
        Assert.Equal(["Src/IFoo.cs", "Tests/FooTests.cs"], detail.Prerequisites[0].ChangedFiles);
        Assert.False(string.IsNullOrWhiteSpace(detail.Prerequisites[0].WalkthroughAbsolutePath));

        string prompt = TaskPromptBuilder.BuildInitialPrompt(detail, _config, _tempDir, "task/t-down");
        Assert.Contains("改动文件（2）：`Src/IFoo.cs`、`Tests/FooTests.cs`", prompt);
        Assert.Contains("Walkthrough：", prompt);
    }

    [Fact]
    public async Task DispatchClaimedTask_HydratesContextFromWorktreeAndRecordsNotice()
    {
        string targetFile = Path.Combine(_tempDir, "Src", "Engine.cs");
        Directory.CreateDirectory(Path.GetDirectoryName(targetFile)!);
        File.WriteAllText(targetFile, "public class Engine { public int Version => 42; }\n");

        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "升级引擎版本",
            Description = "将 Version 改为 43",
            ContextRefs = ["Src/Engine.cs:1-1 | 版本属性"],
            ExcludedScopes = ["Docs/"],
            PublishImmediately = true
        });

        TaskItem claimed = _boardService.TryClaimNextQueuedTask(_ => true)!;
        Assert.Equal(task.Id, claimed.Id);

        await _coordinator.DispatchClaimedTaskAsync(claimed, CancellationToken.None);

        Assert.NotNull(_adapter.LastLaunchRequest);
        Assert.Contains("Src/Engine.cs", _adapter.LastLaunchRequest!.Prompt);
        Assert.Contains("Engine L1-L1", _adapter.LastLaunchRequest.Prompt);
        Assert.Contains("版本属性", _adapter.LastLaunchRequest.Prompt);
        Assert.Contains("Docs/", _adapter.LastLaunchRequest.Prompt);

        TaskDetailSnapshot detail = _boardService.GetTaskDetail(task.Id)!;
        Assert.Contains(detail.Events, e => e.Message.Contains("派发上下文水合完成"));
    }

    [Fact]
    public async Task UpdateTask_UpdatesContextRefsExcludedScopesAndSharedContext()
    {
        JsonElement createRes = await InvokeMcpAsync("board_create_task", new
        {
            title = "可更新上下文的工单",
            description = "初稿",
            publishImmediately = false
        });
        long taskId = createRes.GetProperty("id").GetInt64();

        JsonElement updateRes = await InvokeMcpAsync("board_update_task", new
        {
            taskId,
            contextRefs = new[] { "Src/A.cs:1-20", "Src/B.cs#Init" },
            excludedScopes = new[] { "Legacy/" },
            sharedContextContent = "# Updated Context\nKey facts"
        });

        Assert.Equal(2, updateRes.GetProperty("contextRefs").GetArrayLength());
        Assert.Equal("Legacy/", updateRes.GetProperty("excludedScopes")[0].GetString());

        TaskItem reloaded = _taskRepo.GetTask(taskId)!;
        Assert.Equal(["Src/A.cs:1-20", "Src/B.cs#Init"], reloaded.ContextRefs);
        Assert.Equal(["Legacy/"], reloaded.ExcludedScopes);

        string contextPath = Path.Combine(_boardService.Storage.GetTaskStorageDir(taskId, createIfMissing: false), "context.md");
        Assert.True(File.Exists(contextPath));
        Assert.Contains("Updated Context", File.ReadAllText(contextPath, Encoding.UTF8));
    }

    private async Task<JsonElement> InvokeMcpAsync(string toolName, object arguments)
    {
        string? raw = await _mcp.HandleJsonRpcAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        }), CancellationToken.None);

        Assert.NotNull(raw);
        using JsonDocument doc = JsonDocument.Parse(raw!);
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean(), result.GetProperty("content")[0].GetProperty("text").GetString());
        return result.GetProperty("structuredContent").Clone();
    }

    private sealed class CapturingHarnessAdapter(string name) : IHarnessAdapter
    {
        public string Name { get; } = name;
        public bool IsAvailable => true;
        public string StatusSummary => "ready";
        public AdapterLaunchRequest? LastLaunchRequest { get; private set; }

        public IReadOnlyList<AdapterModelOption> GetBuiltInModels() => [];

        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
        {
            LastLaunchRequest = request;
            return Task.FromResult(new AdapterLaunchResult
            {
                SessionId = $"sess-{request.Task.Id}",
                SessionTitle = request.SessionTitle
            });
        }

        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
            => Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });

        public Task SendMessageAsync(string sessionId, string message, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task UpdateSessionMetadataAsync(string sessionId, string? title, IReadOnlyList<string>? tags, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task ArchiveSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.CompletedTask;
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }

    private sealed class StubWorktreeVcsProvider(string worktreePath) : IVcsWorkspaceProvider
    {
        public VcsCapabilities Capabilities => VcsCapabilities.GitDefault;
        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken)
            => Task.FromResult<string?>("base123");

        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsWorkspaceLease
            {
                BranchName = $"task/t-{task.Id}",
                WorkspacePath = worktreePath,
                BaselineId = "base123"
            });

        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken)
            => Task.CompletedTask;

        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<IReadOnlySet<string>?>(null);

        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult(new VcsCandidateSnapshot { BaselineId = "base123", Fingerprint = "base123", CommitOrRevision = "branch123", IsClean = true });

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult<byte[]?>(null);

        public Task<VcsApplyResult> ApplyToBaselineAsync(
            TaskItem task,
            VcsCandidateSnapshot? expectedSubmittedCandidate,
            Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard,
            CancellationToken cancellationToken)
            => Task.FromResult(new VcsApplyResult { Succeeded = true, DeliveredRef = "merged123" });

        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);

        public Task<string?> VerifyReadyForDeliveryAsync(TaskItem task, CancellationToken cancellationToken)
            => Task.FromResult<string?>("branch123");

        public Task<VcsCommitInspection?> InspectCommitsAsync(TaskItem task, int maxCommits, bool includeDiffStat, CancellationToken cancellationToken)
            => Task.FromResult<VcsCommitInspection?>(new VcsCommitInspection { BranchName = task.BranchName ?? "" });
    }
}
