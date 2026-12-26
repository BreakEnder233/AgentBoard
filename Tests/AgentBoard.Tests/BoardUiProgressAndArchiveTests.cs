using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Server.Services;

namespace AgentBoard.Tests;

public sealed class BoardUiProgressAndArchiveTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;
    private readonly BoardProjectConfig _config;
    private readonly BoardChangeNotifier _notifier = new();
    private readonly SqliteTaskRepository _taskRepo;
    private readonly SqliteTagRepository _tagRepo;
    private readonly SqliteTaskTimelineRepository _timelineRepo;
    private readonly SqliteTestQueueStateRepository _queueStateRepo;
    private readonly TagService _tagService;
    private readonly TaskBoardService _boardService;
    private readonly TimelineAnalyticsService _timelineService;

    public BoardUiProgressAndArchiveTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardUiProgressTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");

        _config = new BoardProjectConfig
        {
            RepositoryName = "UiRedesignRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = _tempDir,
            MaxConcurrency = 4,
            MaxConcurrentTestRuns = 2
        };

        _taskRepo = new SqliteTaskRepository(_dbPath);
        _taskRepo.Initialize();
        _tagRepo = new SqliteTagRepository(_dbPath);
        _timelineRepo = new SqliteTaskTimelineRepository(_dbPath);
        _queueStateRepo = new SqliteTestQueueStateRepository(_dbPath);
        _queueStateRepo.Initialize();
        _tagService = new TagService(_tagRepo, _notifier);
        _boardService = new TaskBoardService(_taskRepo, _config, _notifier, _tagService, _timelineRepo);
        _timelineService = new TimelineAnalyticsService(_taskRepo, _timelineRepo, _tagService, _boardService.Runtime);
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

    // 行为: AgentBoard/历史耗时统计按同核数中位数估算并抵抗尖峰异常值，持久化重启后可恢复
    [Fact]
    public void TestDurationStats_ComputesMedianPerCoreTier_AndPersistsAcrossRestart()
    {
        TestDurationStatsService stats = new(_queueStateRepo);
        Assert.Null(stats.EstimateStepDurationMs("dotnet test Engine/GalaxyBox.sln", 8));

        stats.RecordSample("dotnet test Engine/GalaxyBox.sln", 8, 20_000);
        stats.RecordSample("dotnet test Engine/GalaxyBox.sln", 8, 22_000);
        stats.RecordSample("dotnet test Engine/GalaxyBox.sln", 8, 180_000); // 偶发卡顿尖峰

        Assert.Equal(22_000, stats.EstimateStepDurationMs("dotnet test Engine/GalaxyBox.sln", 8));
        // 新核数档位样本不足时降级使用同命令全局中位数。
        Assert.Equal(22_000, stats.EstimateStepDurationMs("dotnet test Engine/GalaxyBox.sln", 4));

        // 重启后从 SQLite 恢复历史样本。
        TestDurationStatsService reloaded = new(_queueStateRepo);
        Assert.Equal(22_000, reloaded.EstimateStepDurationMs("dotnet test Engine/GalaxyBox.sln", 8));
    }

    // 行为: AgentBoard/时间线分析默认排除已归档工单并统计隐藏数量，按需开启后可完整复盘
    [Fact]
    public void TimelineAnalytics_ExcludesArchivedByDefault_AndReportsExcludedCount()
    {
        TaskItem activeTask = CreateAndRunTask("活跃工单");
        TaskItem archivedTask = CreateAndRunTask("已归档旧单");
        _boardService.MarkCompletedManually(archivedTask.Id, "abc1234", "完成", autoDetected: false);
        _boardService.ArchiveTask(archivedTask.Id, archived: true);

        TimelineReport defaultReport = _timelineService.BuildReport(null, null);
        Assert.Equal(1, defaultReport.ExcludedArchivedTaskCount);
        Assert.Single(defaultReport.Tasks);
        Assert.Equal(activeTask.Id, defaultReport.Tasks[0].TaskId);

        TimelineReport fullReport = _timelineService.BuildReport(null, null, includeArchived: true);
        Assert.Equal(0, fullReport.ExcludedArchivedTaskCount);
        Assert.Equal(2, fullReport.Tasks.Count);
    }

    // 行为: AgentBoard/归档箱支持独立分页按归档时间倒序查询且看板快照准确区分活跃与归档计数
    [Fact]
    public void ArchivedInbox_SupportsPagingAndSnapshotCounts()
    {
        TaskItem active = _boardService.CreateTask(new CreateTaskRequest { Title = "活跃单", PublishImmediately = true });
        List<long> archivedIds = [];
        for (int i = 0; i < 4; i++)
        {
            TaskItem item = _boardService.CreateTask(new CreateTaskRequest { Title = $"归档单-{i}", PublishImmediately = true });
            _boardService.ArchiveTask(item.Id, archived: true);
            archivedIds.Add(item.Id);
        }

        BoardSnapshot snap = _boardService.GetBoardSnapshot();
        Assert.Equal(5, snap.TotalTaskCount);
        Assert.Equal(1, snap.ActiveTotalTaskCount);
        Assert.Equal(4, snap.ArchivedTaskCount);
        Assert.Single(snap.Tasks);
        Assert.Equal(active.Id, snap.Tasks[0].Id);

        TaskFilterQuery pageQuery = new() { ArchivedOnly = true, IncludeArchived = true, Offset = 1, Limit = 2 };
        Assert.Equal(4, _boardService.CountMatchingTasks(pageQuery));
        IReadOnlyList<TaskItem> page = _boardService.ListTasks(pageQuery);
        Assert.Equal(2, page.Count);
        Assert.All(page, item => Assert.True(item.IsArchived));
    }

    // 行为: AgentBoard/合并进度追踪器与快照构建器准确暴露实时阶段、排队顺位与合并独占锁阻塞态
    [Fact]
    public void MergeQueueSnapshot_ExposesActiveStageOrderAndLockBlocking()
    {
        TaskItem t1 = CreateAndRunTask("先合单", priority: 60);
        TaskItem t2 = CreateAndRunTask("后合单", priority: 40);
        _boardService.MarkSubmittedForMerge(t1.Id, "done1");
        _boardService.MarkSubmittedForMerge(t2.Id, "done2");

        MergeProgressTracker tracker = new(_notifier);
        tracker.BeginMerge(t1.Id, t1.Title);
        tracker.ReportStage(t1.Id, Enum_MergeStage.Rebasing, "变基到 origin/main");
        _boardService.Runtime.SetActiveMergeTaskId(t1.Id);
        _boardService.Runtime.SetMergeLockTaskId(t1.Id);

        BoardSnapshotPayloadBuilder builder = new(
            _boardService,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(_notifier),
            mergeProgressTracker: tracker);

        MergeQueueSnapshot mq = builder.BuildMergeQueueSnapshot();
        Assert.NotNull(mq.Active);
        Assert.Equal(t1.Id, mq.Active!.TaskId);
        Assert.Equal(Enum_MergeStage.Rebasing, mq.Active.Stage);
        Assert.Equal(3, mq.Active.StageIndex);
        Assert.Single(mq.Queued);
        Assert.Equal(t2.Id, mq.Queued[0].TaskId);
        Assert.Equal(1, mq.Queued[0].QueuePosition);
        Assert.True(mq.Queued[0].BlockedByMergeLock);

        tracker.EndMerge(t1.Id);
        Assert.Null(tracker.GetActiveStatus());
    }

    // 行为: AgentBoard/快照准确暴露工单进入当前状态的精确时间且编辑元信息不会覆盖该进入时间
    [Fact]
    public void BoardSnapshot_TracksStatusEnteredAtUtc_AndIgnoresMetadataEdits()
    {
        TaskItem planCreated = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "先待审核单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            PublishImmediately = true
        });
        TaskItem planClaimed = _boardService.TryClaimNextQueuedTask(_ => true)!;
        _boardService.MarkPlanSubmitted(planClaimed.Id, "方案已提交", null);

        Thread.Sleep(25);

        TaskItem failTask = CreateAndRunTask("后需介入单");
        _boardService.MarkBlockedOrFailed(failTask.Id, "模拟异常失败", isBlockedReport: false);

        BoardSnapshot beforeEdit = _boardService.GetBoardSnapshot();
        Assert.True(beforeEdit.StatusEnteredAtUtcByTaskId.TryGetValue(planClaimed.Id, out DateTimeOffset planEnteredAt));
        Assert.True(beforeEdit.StatusEnteredAtUtcByTaskId.TryGetValue(failTask.Id, out DateTimeOffset failEnteredAt));
        Assert.True(planEnteredAt < failEnteredAt);

        Thread.Sleep(25);
        _boardService.UpdateTask(planClaimed.Id, new UpdateTaskRequest { Title = "先待审核单（已补标题）" });

        BoardSnapshot afterEdit = _boardService.GetBoardSnapshot();
        Assert.Equal(planEnteredAt, afterEdit.StatusEnteredAtUtcByTaskId[planClaimed.Id]);
        Assert.True(afterEdit.StatusEnteredAtUtcByTaskId[planClaimed.Id] < afterEdit.StatusEnteredAtUtcByTaskId[failTask.Id]);
    }

    // 行为: AgentBoard/文件系统浏览服务支持根目录枚举、Git仓库识别、缺失路径自动回溯与防越界新建目录
    [Fact]
    public void FileSystemBrowseService_BrowsesDetectsGitAndCreatesDirectoriesSafely()
    {
        FileSystemBrowseResult roots = FileSystemBrowseService.Browse(null);
        Assert.True(roots.IsRootList);
        Assert.NotEmpty(roots.Entries);

        string sandbox = Path.Combine(_tempDir, "FsBrowseSandbox");
        string repoDir = Path.Combine(sandbox, "DemoGitRepo");
        Directory.CreateDirectory(Path.Combine(repoDir, ".git"));
        Directory.CreateDirectory(Path.Combine(sandbox, "PlainFolder"));

        FileSystemBrowseResult browseSandbox = FileSystemBrowseService.Browse(sandbox, "directory", includeHidden: false);
        Assert.False(browseSandbox.IsRootList);
        Assert.False(browseSandbox.RequestedPathMissing);
        Assert.Equal(Path.GetFullPath(sandbox), browseSandbox.CurrentPath);

        FileSystemEntry? gitEntry = browseSandbox.Entries.FirstOrDefault(e => e.Name == "DemoGitRepo");
        FileSystemEntry? plainEntry = browseSandbox.Entries.FirstOrDefault(e => e.Name == "PlainFolder");
        Assert.NotNull(gitEntry);
        Assert.True(gitEntry!.IsGitRepository);
        Assert.NotNull(plainEntry);
        Assert.False(plainEntry!.IsGitRepository);

        string missingPath = Path.Combine(repoDir, "nonexistent", "deep");
        FileSystemBrowseResult fallback = FileSystemBrowseService.Browse(missingPath);
        Assert.True(fallback.RequestedPathMissing);
        Assert.Equal(Path.GetFullPath(repoDir), fallback.CurrentPath);
        Assert.True(fallback.IsGitRepository);

        CreateDirectoryResult created = FileSystemBrowseService.CreateDirectory(sandbox, "NewSubDir");
        Assert.True(Directory.Exists(created.FullPath));
        Assert.Equal("NewSubDir", created.Name);

        Assert.Throws<ArgumentException>(() => FileSystemBrowseService.CreateDirectory(sandbox, "../Escape"));
        Assert.Throws<ArgumentException>(() => FileSystemBrowseService.CreateDirectory(sandbox, "a/b"));
    }

    // 行为: AgentBoard/前端产物与看板快照完整暴露 Workflow 字段、待审批态且不泄漏审批凭证
    [Fact]
    public void WorkflowUiBundleAndSnapshot_ExposeWorkflowFieldsWithoutApprovalNonceLeak()
    {
        TagItem wfTag = _tagService.CreateTag(new CreateTagRequest
        {
            Name = "工作流默认标签",
            Color = "#6366f1",
            DefaultWorkflowId = "builtin:plan-review-implement",
            DefaultWorkflowInputs = new Dictionary<string, string> { ["target"] = "ui-r1" }
        });

        TaskItem wfTask = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "Workflow UI 快照验证单",
            ExecutionMode = Enum_ExecutionMode.Workflow,
            WorkflowId = "builtin:plan-review-implement",
            WorkflowInputs = new Dictionary<string, string> { ["focus"] = "frontend" },
            TagIds = [wfTag.Id],
            PublishImmediately = true
        });

        BoardSnapshotPayloadBuilder builder = new(
            _boardService,
            new HarnessAdapterRegistry([]),
            new SessionWakeHub(_notifier));

        object payload = builder.Build(null, null, null, null);
        System.Text.Json.JsonSerializerOptions jsonOpts = new(System.Text.Json.JsonSerializerDefaults.Web);
        jsonOpts.Converters.Add(new System.Text.Json.Serialization.JsonStringEnumConverter());
        string json = System.Text.Json.JsonSerializer.Serialize(payload, jsonOpts);
        Assert.Contains("\"Workflow\"", json);
        Assert.Contains("builtin:plan-review-implement", json);
        Assert.Contains("workflowRunStatusByTaskId", json);
        Assert.Contains("defaultWorkflowInputs", json);
        Assert.Contains("workflowInputs", json);
        Assert.DoesNotContain("approvalNonce", json, StringComparison.OrdinalIgnoreCase);

        string repoRoot = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", ".."));
        string wwwrootDir = Path.Combine(repoRoot, "Src", "AgentBoard.Server", "wwwroot");
        string indexHtml = File.ReadAllText(Path.Combine(wwwrootDir, "index.html"));
        string appJs = File.ReadAllText(Path.Combine(wwwrootDir, "app.js"));
        string mcpAppHtml = File.ReadAllText(Path.Combine(wwwrootDir, "mcp-app.html"));

        Assert.Contains("inWorkflowId", indexHtml);
        Assert.Contains("wfApprovalNote", appJs);
        Assert.Contains("wfRetryMode", appJs);
        Assert.Contains("actWorkflowAbort", appJs);
        Assert.Contains("workflowRunStatusByTaskId", appJs);
        Assert.Contains("workflowInputs", appJs);
        Assert.Contains("clearWorkflowInputs", appJs);
        Assert.Contains("defaultWorkflowInputs", appJs);
        Assert.Contains("clearDefaultWorkflowInputs", appJs);
        Assert.Contains("KeepDependentsBlocked", appJs);
        Assert.Contains("requireNoteOnReject", appJs);
        Assert.DoesNotContain("暂未持久化自定义 inputs", appJs);
        Assert.DoesNotContain("WaitingVerify\"===t.status", appJs);
        Assert.DoesNotContain("t.status===\"WaitingVerify\"", appJs);
        Assert.DoesNotContain("workflowLibraryModal", indexHtml);
        Assert.Contains("viewWorkflowsBtn", indexHtml);
        Assert.Contains("sessionLocalModal", indexHtml);
        Assert.Contains("wfStudioTrustCommandVerify", appJs);
        Assert.Contains("agentboard.workflow.nodes.v1", appJs);
        Assert.Contains("expectedSourceSha256", appJs);
        Assert.Contains("wf-canvas-world", appJs);
        Assert.Contains("tagDefaultWorkflowId", indexHtml);
        Assert.Contains("board_ui_call", mcpAppHtml);
        Assert.Contains("actualSourceSha256", mcpAppHtml);
        Assert.Contains("board_workflow_approval", mcpAppHtml);
        Assert.Contains("wfApprovalNote", mcpAppHtml);
        Assert.Contains("workflowRunStatusByTaskId", mcpAppHtml);
        Assert.Contains("workflowInputs", mcpAppHtml);
        Assert.Contains("KeepDependentsBlocked", mcpAppHtml);
        Assert.DoesNotContain("暂未持久化自定义 inputs", mcpAppHtml);
        Assert.DoesNotContain("workflowLibraryModal", mcpAppHtml);
        Assert.Contains("viewWorkflowsBtn", mcpAppHtml);
        Assert.Contains("wfStudioTrustCommandVerify", mcpAppHtml);
        Assert.Contains("agentboard.workflow.nodes.v1", mcpAppHtml);
        Assert.Contains("expectedSourceSha256", mcpAppHtml);
        Assert.Contains("sessionLocalModal", mcpAppHtml);
        Assert.Contains("tagDefaultWorkflowId", mcpAppHtml);
        Assert.Equal("builtin:plan-review-implement", wfTask.WorkflowId);
    }

    // 行为: AgentBoard/双端 UI 审计 R1 修复契约校验（Paseo Hooks 顺序、WorkflowInputs 接入、状态一致性与安全中止策略）
    [Fact]
    public void WorkflowUiAuditR1Contracts_EnforceHooksInputsStatusAndAbortPolicies()
    {
        string repoRoot = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", ".."));

        string paseoDetailPath = Path.Combine(repoRoot, "paseo-agent-board", "client", "task-detail-panel.tsx");
        string paseoDetail = File.ReadAllText(paseoDetailPath);
        string paseoWorkflowCard = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "task-detail", "TaskWorkflowRunCard.tsx"));
        int wfCardFnIdx = paseoWorkflowCard.IndexOf("export function TaskWorkflowRunCard(", StringComparison.Ordinal);
        int memoIdx = paseoWorkflowCard.IndexOf("const stepProgressNodes = useMemo(", wfCardFnIdx >= 0 ? wfCardFnIdx : 0, StringComparison.Ordinal);
        int firstReturnIdx = paseoWorkflowCard.IndexOf("return (", wfCardFnIdx >= 0 ? wfCardFnIdx : 0, StringComparison.Ordinal);
        Assert.True(wfCardFnIdx > 0 && memoIdx > wfCardFnIdx && firstReturnIdx > memoIdx,
            "TaskWorkflowRunCard 中的 stepProgressNodes useMemo 必须位于所有条件早返回与 JSX return 之前。");
        Assert.DoesNotContain("task.status === \"WaitingVerify\"", paseoDetail);
        Assert.DoesNotContain("task.status === \"WaitingVerify\"", paseoWorkflowCard);
        Assert.Contains("wfRun?.run.status === \"WaitingVerify\"", paseoDetail);
        Assert.Contains("cascadePolicy: \"KeepDependentsBlocked\"", paseoDetail);
        Assert.Contains("waitKind={task.waitKind}", paseoDetail);
        Assert.Contains("requireNoteOnReject", paseoWorkflowCard);

        string paseoBoard = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "board-screen.tsx"));
        Assert.DoesNotContain("task.status === \"WaitingVerify\"", paseoBoard);
        Assert.Contains("t.waitKind === \"WorkflowApproval\"", paseoBoard);
        Assert.Contains("workflowRunStatusByTaskId", paseoBoard);
        Assert.Contains("WorkflowLibraryPanel", paseoBoard);
        Assert.Contains("sessionLocalBadge", paseoBoard);

        string paseoCreate = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "create-task-panel.tsx"));
        Assert.Contains("editingTask?.workflowInputs", paseoCreate);
        Assert.Contains("clearWorkflowInputs", paseoCreate);
        Assert.Contains("tag.parentId", paseoCreate);
        Assert.DoesNotContain("默认按工作流默认值执行", paseoCreate);

        string paseoPanelsBarrel = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "management-panels.tsx"));
        Assert.Contains("WorkflowLibraryPanel", paseoPanelsBarrel);
        string paseoPanels = string.Join(
            "\n",
            Directory.GetFiles(Path.Combine(repoRoot, "paseo-agent-board", "client", "panels"), "*.tsx", SearchOption.TopDirectoryOnly)
                .OrderBy(p => p, StringComparer.Ordinal)
                .Select(File.ReadAllText));
        Assert.Contains("editingOriginal", paseoPanels);
        Assert.Contains("defaultWorkflowInputs", paseoPanels);
        Assert.Contains("clearDefaultWorkflowInputs", paseoPanels);
        Assert.Contains("detail.currentPrompt", paseoPanels);
        Assert.Contains("export function WorkflowLibraryPanel", paseoPanels);
        Assert.DoesNotContain("暂未持久化自定义 inputs", paseoPanels);

        string paseoServerBarrel = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "server", "board.ts"));
        Assert.Contains("from \"./queries\"", paseoServerBarrel);
        Assert.Contains("from \"./parsers\"", paseoServerBarrel);
        string paseoServer = string.Join(
            "\n",
            Directory.GetFiles(Path.Combine(repoRoot, "paseo-agent-board", "server"), "*.ts", SearchOption.TopDirectoryOnly)
                .OrderBy(p => p, StringComparer.Ordinal)
                .Select(File.ReadAllText));
        Assert.Contains("workflowRunStatusByTaskId", paseoServer);
        Assert.Contains("case \"workflow-preview\":", paseoServer);
        Assert.Contains("currentPrompt,", paseoServer);
        Assert.Contains("defaultWorkflowInputs:", paseoServer);
        Assert.Contains("workflowInputs:", paseoServer);

        string mcpDetailDir = Path.Combine(repoRoot, "McpAppUi", "src", "components", "detailDrawer");
        string mcpDetail = string.Join(
            "\n",
            new[] { Path.Combine(repoRoot, "McpAppUi", "src", "components", "detailDrawer.ts") }
                .Concat(Directory.GetFiles(mcpDetailDir, "*.ts", SearchOption.TopDirectoryOnly).OrderBy(p => p, StringComparer.Ordinal))
                .Select(File.ReadAllText));
        Assert.DoesNotContain("t.status === 'WaitingVerify'", mcpDetail);
        Assert.DoesNotContain("task.status === 'WaitingVerify'", mcpDetail);
        Assert.Contains("getWorkflowApprovalCacheKey", mcpDetail);
        Assert.Contains("clearWorkflowApprovalCacheForRun", mcpDetail);
        Assert.Contains("effectiveSessionActivity", mcpDetail);
        Assert.Contains("'KeepDependentsBlocked'", mcpDetail);
        Assert.Contains("驳回必填说明", mcpDetail);

        string mcpUtils = File.ReadAllText(Path.Combine(repoRoot, "McpAppUi", "src", "utils.ts"));
        Assert.Contains("&#39;", mcpUtils);
        Assert.Contains("getTaskStatusLabel", mcpUtils);
    }

    // 行为: AgentBoard/双端看板的已归档分区顶层工单均按单号倒序排列且子单保持升序
    [Fact]
    public void ArchivedSectionTopLevelOrder_BothUisSortDescendingByTaskId()
    {
        string repoRoot = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", ".."));

        string mcpBoardView = File.ReadAllText(Path.Combine(repoRoot, "McpAppUi", "src", "views", "boardView.ts"));
        Assert.Contains("buildTaskForest(archivedTasks, 'desc')", mcpBoardView);
        Assert.Contains("rootOrder === 'desc'", mcpBoardView);

        string paseoPrimitives = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "ui-primitives.tsx"));
        Assert.Contains("rootOrder: \"asc\" | \"desc\" = \"asc\"", paseoPrimitives);
        Assert.Contains("b.id - a.id", paseoPrimitives);

        string paseoBoard = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "board-screen.tsx"));
        Assert.Contains("buildTaskForest(archivedTasks, \"desc\")", paseoBoard);
    }

    // 行为: AgentBoard/Web与MCP App及Paseo插件完整接入一键休眠控制、状态横幅、性能计划会话联动与UserPaused已休眠徽标
    [Fact]
    public void HibernateUiAndPaseoContracts_ExposeControlsBannerPerfPlanAndUserPausedBadges()
    {
        string repoRoot = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", ".."));
        string wwwrootDir = Path.Combine(repoRoot, "Src", "AgentBoard.Server", "wwwroot");
        string indexHtml = File.ReadAllText(Path.Combine(wwwrootDir, "index.html"));
        string appJs = File.ReadAllText(Path.Combine(wwwrootDir, "app.js"));
        string mcpAppHtml = File.ReadAllText(Path.Combine(wwwrootDir, "mcp-app.html"));

        // 1. Web & MCP App 顶栏控制、休眠横幅、报告弹窗与性能计划联动
        Assert.Contains("hibernateBtn", indexHtml);
        Assert.Contains("hibernateBanner", indexHtml);
        Assert.Contains("hibernateReportModal", indexHtml);
        Assert.Contains("pauseDispatchBtn", indexHtml);

        Assert.Contains("/api/system/hibernate-status", appJs);
        Assert.Contains("/api/system/hibernate", appJs);
        Assert.Contains("/api/system/resume", appJs);
        Assert.Contains("manualStopRequired", appJs);
        Assert.Contains("pendingMerges", appJs);
        Assert.Contains("suspendActiveSessions", appJs);
        Assert.Contains("perfPresetSessions", appJs);
        Assert.Contains("UserPaused", appJs);
        Assert.Contains("已休眠", appJs);
        Assert.Contains("连带休眠会话", appJs);

        Assert.Contains("hibernateBtn", mcpAppHtml);
        Assert.Contains("hibernateBanner", mcpAppHtml);
        Assert.Contains("hibernateReportModal", mcpAppHtml);
        Assert.Contains("hibernate_status", mcpAppHtml);
        Assert.Contains("hibernate_all", mcpAppHtml);
        Assert.Contains("resume_all", mcpAppHtml);
        Assert.Contains("manualStopRequired", mcpAppHtml);
        Assert.Contains("pendingMerges", mcpAppHtml);
        Assert.Contains("suspendActiveSessions", mcpAppHtml);
        Assert.Contains("perfPresetSessions", mcpAppHtml);
        Assert.Contains("UserPaused", mcpAppHtml);
        Assert.Contains("已休眠", mcpAppHtml);

        // 2. Paseo 插件 Schema、服务端代理、顶栏休眠控制、性能预设联动与工单已休眠状态
        string paseoShared = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "shared", "board.ts"));
        Assert.Contains("hibernateActive:", paseoShared);
        Assert.Contains("userPausedTaskCount:", paseoShared);
        Assert.Contains("suspendActiveSessions:", paseoShared);
        Assert.Contains("hibernate_status", paseoShared);
        Assert.Contains("\"hibernate\"", paseoShared);
        Assert.Contains("\"resume\"", paseoShared);

        string paseoServer = string.Join(
            "\n",
            Directory.GetFiles(Path.Combine(repoRoot, "paseo-agent-board", "server"), "*.ts", SearchOption.TopDirectoryOnly)
                .OrderBy(p => p, StringComparer.Ordinal)
                .Select(File.ReadAllText));
        Assert.Contains("/api/system/hibernate-status", paseoServer);
        Assert.Contains("/api/system/hibernate", paseoServer);
        Assert.Contains("/api/system/resume", paseoServer);
        Assert.Contains("suspendActiveSessions:", paseoServer);

        string paseoBoard = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "board-screen.tsx"));
        string paseoTaskCard = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "TaskCard.tsx"));
        Assert.Contains("action: \"hibernate\"", paseoBoard);
        Assert.Contains("action: \"resume\"", paseoBoard);
        Assert.Contains("休眠全部", paseoBoard);
        Assert.Contains("恢复全部", paseoBoard);
        Assert.Contains("task.waitKind === \"UserPaused\"", paseoTaskCard);

        string paseoPerf = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "performance-panel.tsx"));
        Assert.Contains("suspendActiveSessions:", paseoPerf);
        Assert.Contains("连带休眠会话", paseoPerf);

        string paseoPrimitives = File.ReadAllText(Path.Combine(repoRoot, "paseo-agent-board", "client", "ui-primitives.tsx"));
        Assert.Contains("waitKind === \"UserPaused\"", paseoPrimitives);
        Assert.Contains("已休眠", paseoPrimitives);
    }

    // 行为: AgentBoard/McpBoardTransport维护pinnedRepoId与displayedRepoId并在非全局工具调用时透传外层repoId
    [Fact]
    public void McpTransport_TracksAndForwardsRepoIdForBoardUiCall()
    {
        string repoRoot = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", ".."));
        string mcpTransportPath = Path.Combine(repoRoot, "McpAppUi", "src", "mcpTransport.ts");
        string mcpTransport = File.ReadAllText(mcpTransportPath);

        Assert.Contains("pinnedRepoId", mcpTransport);
        Assert.Contains("displayedRepoId", mcpTransport);
        Assert.Contains("GLOBAL_NO_REPO_TOOLS", mcpTransport);
        Assert.Contains("callArgs.repoId", mcpTransport);
    }

    private TaskItem CreateAndRunTask(string title, int priority = 50)
    {
        TaskItem created = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = title,
            Priority = priority,
            PublishImmediately = true
        });
        TaskItem claimed = _boardService.TryClaimNextQueuedTask(_ => true)!;
        return claimed;
    }
}
