using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Services;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

[CollectionDefinition(nameof(LocalFolderOpenerStaticHookCollection), DisableParallelization = true)]
public sealed class LocalFolderOpenerStaticHookCollection;

[Collection(nameof(LocalFolderOpenerStaticHookCollection))]
public sealed class ModelSyncBatchEditAndFolderTests : IDisposable
{
    private readonly string _tempRoot;

    public ModelSyncBatchEditAndFolderTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-enh-v041-{Guid.NewGuid():N}");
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
            // 忽略临时目录清理异常。
        }
    }

    // 行为: AgentBoard/修改用户级默认模型与档位配置时自动同步使用默认项或对应档位的未开始工单，不影响已开始与显式定制工单
    [Fact]
    public async Task UpdateUserPreferences_SyncsUnstartedDefaultTierAndLegacyTasks_PreservesExplicitAndStarted()
    {
        (BoardRepositoryManager manager, BoardRepositoryContext ctx) = await CreateManagerWithRepoAsync("repo-user-sync");

        // 初始化用户默认模型与档位
        manager.UpdateUserPreferences(
            defaultAdapter: AdapterConsts.ADAPTER_PASEO,
            defaultModel: "gemini-4-neon",
            modelTiers: new UserModelTiersPatch
            {
                Pro = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE, Model = "opus" },
                Flash = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_PASEO, Model = "gemini-4-hydrogen" },
                Lite = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_CODEX, Model = "gpt-5.1-codex-mini" }
            });

        // 1) 未开始-默认工单（Queued）
        TaskItem defaultQueued = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "默认排队工单",
            PublishImmediately = true
        });
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_DEFAULT, defaultQueued.ModelSource);
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, defaultQueued.AdapterName);
        Assert.Equal("gemini-4-neon", defaultQueued.Model);

        // 2) 未开始-草稿默认工单（Draft）
        TaskItem defaultDraft = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "默认草稿工单",
            PublishImmediately = false
        });

        // 3) 未开始-档位工单（Pro 档位）
        TaskItem tierProTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "Pro 档位工单",
            Model = "pro",
            PublishImmediately = true
        });
        Assert.Equal("tier:pro", tierProTask.ModelSource);
        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, tierProTask.AdapterName);
        Assert.Equal("opus", tierProTask.Model);

        // 4) 未开始-旧版未记录 ModelSource 但值与旧默认一致的工单
        TaskItem legacyTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "旧版兼容工单",
            PublishImmediately = true
        });
        legacyTask.ModelSource = null;
        ctx.TaskRepository.UpdateTask(legacyTask);

        // 5) 未开始-显式定制其他模型的工单（不应被默认修改覆盖）
        TaskItem explicitTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "显式指定模型工单",
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            Model = "gpt-5.3-codex",
            PublishImmediately = true
        });
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_EXPLICIT, explicitTask.ModelSource);

        // 6) 已开始（Running）的默认工单（不应被默认修改覆盖）
        TaskItem runningTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "进行中工单",
            PublishImmediately = true
        });
        Assert.NotNull(ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == runningTask.Id));

        // 7) 已归档的未开始默认工单（不应被修改）
        TaskItem archivedDraft = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "归档草稿",
            PublishImmediately = false
        });
        ctx.BoardService.ArchiveTask(archivedDraft.Id, archived: true);

        // 修改用户级默认执行环境/模型 + 修改 Pro 档位映射
        (_, int syncedCount) = manager.UpdateUserPreferencesWithSync(
            defaultAdapter: AdapterConsts.ADAPTER_CODEX,
            defaultModel: "gpt-5.4-codex",
            modelTiers: new UserModelTiersPatch
            {
                Pro = new UserModelTierConfig { AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY, Model = "gemini-4-neon-high" }
            });

        Assert.Equal(4, syncedCount);

        TaskItem afterQueued = ctx.BoardService.GetTaskDetail(defaultQueued.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_CODEX, afterQueued.AdapterName);
        Assert.Equal("gpt-5.4-codex", afterQueued.Model);
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_DEFAULT, afterQueued.ModelSource);

        TaskItem afterDraft = ctx.BoardService.GetTaskDetail(defaultDraft.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_CODEX, afterDraft.AdapterName);
        Assert.Equal("gpt-5.4-codex", afterDraft.Model);

        TaskItem afterTier = ctx.BoardService.GetTaskDetail(tierProTask.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_ANTIGRAVITY, afterTier.AdapterName);
        Assert.Equal("gemini-4-neon-high", afterTier.Model);
        Assert.Equal("tier:pro", afterTier.ModelSource);

        TaskItem afterLegacy = ctx.BoardService.GetTaskDetail(legacyTask.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_CODEX, afterLegacy.AdapterName);
        Assert.Equal("gpt-5.4-codex", afterLegacy.Model);
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_DEFAULT, afterLegacy.ModelSource);

        TaskItem afterExplicit = ctx.BoardService.GetTaskDetail(explicitTask.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_CODEX, afterExplicit.AdapterName);
        Assert.Equal("gpt-5.3-codex", afterExplicit.Model);

        TaskItem afterRunning = ctx.BoardService.GetTaskDetail(runningTask.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, afterRunning.AdapterName);
        Assert.Equal("gemini-4-neon", afterRunning.Model);

        TaskItem afterArchived = ctx.BoardService.GetTaskDetail(archivedDraft.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, afterArchived.AdapterName);
        Assert.Equal("gemini-4-neon", afterArchived.Model);
    }

    // 行为: AgentBoard/修改与清除仓库级别默认模型配置时仅同步该仓库未开始默认工单，不影响其他仓库
    [Fact]
    public async Task UpdateRepositoryDefaultModel_SyncsTargetRepoOnly_AndRestoresUserDefaultWhenCleared()
    {
        (BoardRepositoryManager manager, BoardRepositoryContext repoA) = await CreateManagerWithRepoAsync("repo-a");
        string repoBPath = Path.Combine(_tempRoot, "repo-b");
        Directory.CreateDirectory(repoBPath);
        BoardRepositorySummary repoBSummary = await manager.AddOrCreateRepositoryAsync(
            path: repoBPath,
            name: "repo-b",
            vcsKind: Enum_VcsKind.Directory,
            activate: false);
        BoardRepositoryContext repoB = manager.ResolveRequiredContext(repoBSummary.Id);

        manager.UpdateUserPreferences(
            defaultAdapter: AdapterConsts.ADAPTER_PASEO,
            defaultModel: "gemini-4-neon");

        TaskItem taskA = repoA.BoardService.CreateTask(new CreateTaskRequest { Title = "A仓默认工单", PublishImmediately = true });
        TaskItem taskB = repoB.BoardService.CreateTask(new CreateTaskRequest { Title = "B仓默认工单", PublishImmediately = true });
        Assert.Equal("gemini-4-neon", taskA.Model);
        Assert.Equal("gemini-4-neon", taskB.Model);

        // 为仓库 A 设置仓库级默认模型覆写
        (BoardRepositorySummary updatedA, int syncedA) = await manager.UpdateRepositorySettingsWithSyncAsync(
            repoId: repoA.RepoId,
            defaultAdapter: AdapterConsts.ADAPTER_CLAUDE_CODE,
            defaultModel: "opus");

        Assert.Equal(1, syncedA);
        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, updatedA.ConfiguredDefaultAdapter);
        Assert.Equal("opus", updatedA.ConfiguredDefaultModel);
        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, updatedA.EffectiveDefaultAdapter);
        Assert.Equal("opus", updatedA.EffectiveDefaultModel);

        TaskItem afterTaskA = repoA.BoardService.GetTaskDetail(taskA.Id)!.Task;
        TaskItem afterTaskB = repoB.BoardService.GetTaskDetail(taskB.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, afterTaskA.AdapterName);
        Assert.Equal("opus", afterTaskA.Model);
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, afterTaskB.AdapterName);
        Assert.Equal("gemini-4-neon", afterTaskB.Model);

        // 清除仓库 A 的仓库级覆写，恢复继承用户默认
        (BoardRepositorySummary resetA, int syncedReset) = await manager.UpdateRepositorySettingsWithSyncAsync(
            repoId: repoA.RepoId,
            defaultAdapter: "",
            defaultModel: "");

        Assert.Equal(1, syncedReset);
        Assert.Null(resetA.ConfiguredDefaultAdapter);
        Assert.Null(resetA.ConfiguredDefaultModel);
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, resetA.EffectiveDefaultAdapter);
        Assert.Equal("gemini-4-neon", resetA.EffectiveDefaultModel);

        TaskItem restoredTaskA = repoA.BoardService.GetTaskDetail(taskA.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, restoredTaskA.AdapterName);
        Assert.Equal("gemini-4-neon", restoredTaskA.Model);
    }

    // 行为: AgentBoard/批量编辑工单仅更新传入字段，未改动字段在各工单内严格维持原样并安全跳过终态工单
    [Fact]
    public async Task BatchUpdateTasks_UpdatesOnlyChangedFields_PreservesUntouchedPerTask_AndSkipsTerminal()
    {
        (BoardRepositoryManager manager, BoardRepositoryContext ctx) = await CreateManagerWithRepoAsync("repo-batch");
        manager.UpdateUserPreferences(
            defaultAdapter: AdapterConsts.ADAPTER_PASEO,
            defaultModel: "gemini-4-neon");

        TagItem tagBackend = ctx.TagService.CreateTag(new CreateTagRequest { Name = "后端" });
        TagItem tagFrontend = ctx.TagService.CreateTag(new CreateTagRequest { Name = "前端" });
        TagItem tagUrgent = ctx.TagService.CreateTag(new CreateTagRequest { Name = "加急" });

        TaskItem parent = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "统筹父单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });

        TaskItem t1 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工单1-高优",
            Description = "说明1",
            Priority = 80,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            AutoMerge = true,
            AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE,
            Model = "opus",
            VerifyPreset = "fast",
            TagIds = [tagBackend.Id],
            PublishImmediately = false
        });

        TaskItem t2 = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "工单2-低优",
            Description = "说明2",
            Priority = 20,
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            AutoMerge = false,
            AdapterName = AdapterConsts.ADAPTER_CODEX,
            Model = "gpt-5.3-codex",
            VerifyPreset = "skip",
            TagIds = [tagFrontend.Id],
            PublishImmediately = true
        });

        TaskItem doneTask = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "已完成工单",
            Priority = 50,
            PublishImmediately = true
        });
        Assert.NotNull(ctx.BoardService.TryClaimNextQueuedTask(t => t.Id == doneTask.Id));
        ctx.BoardService.MarkCompletedManually(doneTask.Id, "abc123", "ok", autoDetected: false);

        // 仅批量修改 RequireWalkthrough、ParentTaskId、追加标签 tagUrgent、并发布草稿；
        // Priority / ExecutionMode / AutoMerge / AdapterName / Model / VerifyPreset / Title / Description 均未改动！
        BatchUpdateTasksResult result = ctx.BoardService.BatchUpdateTasks(new BatchUpdateTasksRequest
        {
            TaskIds = [t1.Id, t2.Id, doneTask.Id],
            RequireWalkthrough = true,
            ParentTaskId = parent.Id,
            AddTagIds = [tagUrgent.Id],
            PublishDrafts = true
        });

        Assert.Equal(3, result.RequestedCount);
        Assert.Equal(2, result.UpdatedCount);
        Assert.Equal(1, result.SkippedCount);
        Assert.Single(result.FailedTasks);
        Assert.Equal(doneTask.Id, result.FailedTasks[0].TaskId);

        TaskItem after1 = ctx.BoardService.GetTaskDetail(t1.Id)!.Task;
        Assert.Equal("工单1-高优", after1.Title);
        Assert.Equal("说明1", after1.Description);
        Assert.Equal(80, after1.Priority);
        Assert.Equal(Enum_ExecutionMode.AutoImplement, after1.ExecutionMode);
        Assert.True(after1.AutoMerge);
        Assert.Equal(AdapterConsts.ADAPTER_CLAUDE_CODE, after1.AdapterName);
        Assert.Equal("opus", after1.Model);
        Assert.Equal("fast", after1.VerifyPreset);
        Assert.True(after1.RequireWalkthrough);
        Assert.Equal(parent.Id, after1.ParentTaskId);
        Assert.Equal(Enum_TaskStatus.Queued, after1.Status);
        Assert.Equal(new[] { tagBackend.Id, tagUrgent.Id }.OrderBy(x => x), after1.TagIds.OrderBy(x => x));

        TaskItem after2 = ctx.BoardService.GetTaskDetail(t2.Id)!.Task;
        Assert.Equal("工单2-低优", after2.Title);
        Assert.Equal("说明2", after2.Description);
        Assert.Equal(20, after2.Priority);
        Assert.Equal(Enum_ExecutionMode.PlanOnly, after2.ExecutionMode);
        Assert.False(after2.AutoMerge);
        Assert.Equal(AdapterConsts.ADAPTER_CODEX, after2.AdapterName);
        Assert.Equal("gpt-5.3-codex", after2.Model);
        Assert.Equal("skip", after2.VerifyPreset);
        Assert.True(after2.RequireWalkthrough);
        Assert.Equal(parent.Id, after2.ParentTaskId);
        Assert.Equal(new[] { tagFrontend.Id, tagUrgent.Id }.OrderBy(x => x), after2.TagIds.OrderBy(x => x));

        // 批量将两个工单重置为跟随默认模型（UseDefaultModel = true），且不改动其他字段
        string rpcReq = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_update_task",
                arguments = new
                {
                    taskIds = new[] { t1.Id, t2.Id },
                    useDefaultModel = true,
                    clearParentTaskId = true
                }
            }
        });
        string? rpcResp = await ctx.McpDispatcher.HandleJsonRpcAsync(rpcReq, CancellationToken.None);
        Assert.NotNull(rpcResp);
        using JsonDocument doc = JsonDocument.Parse(rpcResp!);
        Assert.False(doc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());

        TaskItem reset1 = ctx.BoardService.GetTaskDetail(t1.Id)!.Task;
        TaskItem reset2 = ctx.BoardService.GetTaskDetail(t2.Id)!.Task;
        Assert.Equal(AdapterConsts.ADAPTER_PASEO, reset1.AdapterName);
        Assert.Equal("gemini-4-neon", reset1.Model);
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_DEFAULT, reset1.ModelSource);
        Assert.Null(reset1.ParentTaskId);
        Assert.Equal(80, reset1.Priority);
        Assert.Equal(20, reset2.Priority);
        Assert.Equal(BoardCoreConsts.MODEL_SOURCE_DEFAULT, reset2.ModelSource);
    }

    // 行为: AgentBoard/打开工单文件空间支持自动补建目录并安全调用系统文件管理器
    [Fact]
    public async Task OpenTaskStorageFolder_CreatesDirAndInvokesOpener_ViaMcpAction()
    {
        (_, BoardRepositoryContext ctx) = await CreateManagerWithRepoAsync("repo-open-folder");
        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "文件空间测试工单",
            PublishImmediately = true
        });

        string? openedDir = null;
        Func<string, bool>? previousHandler = LocalFolderOpener.CustomOpenHandler;
        LocalFolderOpener.CustomOpenHandler = path =>
        {
            openedDir = path;
            return true;
        };

        try
        {
            string rpcReq = JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id = 2,
                method = "tools/call",
                @params = new
                {
                    name = "board_manage_attachments",
                    arguments = new
                    {
                        action = "open_folder",
                        taskId = task.Id
                    }
                }
            });
            string? rpcResp = await ctx.McpDispatcher.HandleJsonRpcAsync(rpcReq, CancellationToken.None);
            Assert.NotNull(rpcResp);
            using JsonDocument doc = JsonDocument.Parse(rpcResp!);
            JsonElement res = doc.RootElement.GetProperty("result");
            Assert.False(res.GetProperty("isError").GetBoolean());
            JsonElement sc = res.GetProperty("structuredContent");
            Assert.True(sc.GetProperty("opened").GetBoolean());
            Assert.NotNull(openedDir);
            Assert.True(Directory.Exists(openedDir));
            Assert.EndsWith($"task-{task.Id}", openedDir!, StringComparison.OrdinalIgnoreCase);

            // 不存在的工单返回错误
            string badReq = JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id = 3,
                method = "tools/call",
                @params = new
                {
                    name = "board_manage_attachments",
                    arguments = new
                    {
                        action = "open_folder",
                        taskId = 999999
                    }
                }
            });
            string? badResp = await ctx.McpDispatcher.HandleJsonRpcAsync(badReq, CancellationToken.None);
            using JsonDocument badDoc = JsonDocument.Parse(badResp!);
            Assert.True(badDoc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }
        finally
        {
            LocalFolderOpener.CustomOpenHandler = previousHandler;
        }
    }

    private async Task<(BoardRepositoryManager Manager, BoardRepositoryContext Context)> CreateManagerWithRepoAsync(string repoName)
    {
        string userHome = Path.Combine(_tempRoot, $"home-{Guid.NewGuid():N}");
        string repoPath = Path.Combine(_tempRoot, repoName);
        Directory.CreateDirectory(repoPath);

        UserBoardConfigStore userStore = new(userHome);
        BoardChangeNotifier notifier = new();
        HarnessAdapterRegistry registry = new(
        [
            new StubAdapter(AdapterConsts.ADAPTER_PASEO, "Paseo", true,
            [
                new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_PASEO, ModelId = "gemini-4-neon", DisplayName = "Gemini 4 Neon" },
                new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_PASEO, ModelId = "gemini-4-hydrogen", DisplayName = "Gemini 4 Hydrogen" }
            ]),
            new StubAdapter(AdapterConsts.ADAPTER_CLAUDE_CODE, "Claude Code", true,
            [
                new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_CLAUDE_CODE, ModelId = "opus", DisplayName = "Claude Opus" }
            ]),
            new StubAdapter(AdapterConsts.ADAPTER_CODEX, "Codex", true,
            [
                new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_CODEX, ModelId = "gpt-5.4-codex", DisplayName = "GPT-5.4 Codex" },
                new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_CODEX, ModelId = "gpt-5.3-codex", DisplayName = "GPT-5.3 Codex" },
                new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_CODEX, ModelId = "gpt-5.1-codex-mini", DisplayName = "GPT-5.1 Mini" }
            ]),
            new StubAdapter(AdapterConsts.ADAPTER_ANTIGRAVITY, "Antigravity", true,
            [
                new AdapterModelOption { AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY, ModelId = "gemini-4-neon-high", DisplayName = "Gemini 4 Neon (High)" }
            ])
        ]);

        BoardLogStore logStore = new(Path.Combine(userHome, "logs"), Path.Combine(userHome, "test-logs"));
        BoardRepositoryManager manager = new(
            userStore,
            notifier,
            registry,
            new ProcessRunner(),
            logStore,
            NullLoggerFactory.Instance);

        BoardRepositorySummary summary = await manager.AddOrCreateRepositoryAsync(
            path: repoPath,
            name: repoName,
            vcsKind: Enum_VcsKind.Directory,
            activate: true);

        BoardRepositoryContext ctx = manager.ResolveRequiredContext(summary.Id);
        return (manager, ctx);
    }

    private sealed class StubAdapter(
        string name,
        string displayName,
        bool isAvailable,
        IReadOnlyList<AdapterModelOption> models) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => isAvailable;
        public string StatusSummary => isAvailable ? "就绪" : "未连";
        public HarnessCapabilities Capabilities => new()
        {
            DisplayName = displayName,
            TransportKind = Enum_HarnessTransportKind.LocalCli
        };
        public IReadOnlyList<AdapterModelOption> GetBuiltInModels() => models;
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "s1", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Idle });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(true);
        public string BuildSessionOpenHint(string sessionId) => sessionId;
    }
}
