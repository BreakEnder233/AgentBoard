using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class TaskStorageAndWalkthroughTests : IDisposable
{
    private readonly string _tempDir;
    private readonly BoardProjectConfig _config;
    private readonly SqliteTaskRepository _taskRepo;
    private readonly TagService _tagService;
    private readonly TaskAttachmentService _attachmentService;
    private readonly TaskBoardService _boardService;
    private readonly TaskExecutionCoordinator _coordinator;
    private readonly BoardMcpToolDispatcher _mcp;

    public TaskStorageAndWalkthroughTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardStorageWtTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);

        _config = new BoardProjectConfig
        {
            RepositoryName = "StorageWtRepo",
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

        HarnessAdapterRegistry registry = new([new McpAndCoordinatorIntegrationTests.FakeHarnessAdapter("fake")]);
        SessionWakeHub wakeHub = new(notifier);
        _coordinator = new TaskExecutionCoordinator(
            _boardService,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            new McpAndCoordinatorIntegrationTests.FakeVcsWorkspaceProvider());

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
            // 忽略临时目录清理异常。
        }
    }

    [Fact]
    public void TaskStorage_SupportsRelativeDocsEditingAssetsAndSurvivesArchive()
    {
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "维护计划文档与相对路径图片",
            Description = "测试工单专属存储空间",
            PublishImmediately = true
        });

        string storageDir = _boardService.Storage.GetTaskStorageDir(task.Id, createIfMissing: false);
        Assert.True(Directory.Exists(storageDir));

        // 写入方案文档并标记为 plan
        TaskStorageFileInfo planFile = _boardService.Storage.WriteTextDocument(
            task.Id,
            "docs/plan.md",
            "# 方案\n\n步骤1：草稿\n![架构](./assets/arch.png)",
            "初版方案");
        _boardService.SetTaskDocumentRole(task.Id, planFile.RelativePath, markAsPlan: true, markAsWalkthrough: false);

        // 在相对路径写入图片资源
        byte[] fakePng = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];
        TaskStorageFileInfo imgFile = _boardService.Storage.WriteBinaryFile(
            task.Id,
            "docs/assets/arch.png",
            fakePng,
            "image/png",
            "架构图");

        // 局部编辑计划文档
        (TaskStorageFileInfo edited, int replacedCount) = _boardService.Storage.EditTextDocument(
            task.Id,
            "docs/plan.md",
            oldText: "步骤1：草稿",
            newText: "步骤1：已确认接口边界",
            appendText: "\n## 补充说明\n已按评审意见调整。");
        Assert.Equal(1, replacedCount);
        Assert.Equal("docs/plan.md", edited.RelativePath);

        // 防御路径穿越
        Assert.Throws<ArgumentException>(() => _boardService.Storage.WriteTextDocument(task.Id, "../escape.md", "bad"));
        Assert.Throws<ArgumentException>(() => _boardService.Storage.ReadFileBytes(task.Id, "../../escape.md"));

        // 标记完成并归档后，专属存储空间文档与图片依然完整可读
        _boardService.TryClaimNextQueuedTask(_ => true);
        _boardService.MarkCompletedManually(task.Id, "abc1234", "完成");
        _boardService.ArchiveTask(task.Id, true);

        TaskDetailSnapshot? archivedDetail = _boardService.GetTaskDetail(task.Id);
        Assert.NotNull(archivedDetail);
        Assert.True(archivedDetail!.Task.IsArchived);
        Assert.Equal(2, archivedDetail.WorkspaceFiles.Count);
        Assert.Contains(archivedDetail.WorkspaceFiles, f => f.RelativePath == "docs/plan.md" && f.Role == "plan");
        Assert.Contains(archivedDetail.WorkspaceFiles, f => f.RelativePath == imgFile.RelativePath && f.IsImage);

        (_, string content, _, _, _) = _boardService.Storage.ReadTextDocument(task.Id, "docs/plan.md");
        Assert.Contains("步骤1：已确认接口边界", content);
        Assert.Contains("已按评审意见调整", content);

        (_, byte[] imgBytes) = _boardService.Storage.ReadFileBytes(task.Id, "docs/assets/arch.png");
        Assert.Equal(fakePng, imgBytes);
    }

    [Fact]
    public void RequireWalkthrough_InheritsFromTagAndBlocksClosureUntilWrittenInTaskStorage()
    {
        TagItem devTag = _tagService.CreateTag(new CreateTagRequest
        {
            Name = "核心开发",
            DefaultRequireWalkthrough = true
        });

        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "实现核心特性",
            Description = "需要提交 Walkthrough",
            TagIds = [devTag.Id],
            AutoMerge = true,
            PublishImmediately = true
        });

        Assert.True(task.RequireWalkthrough);
        Assert.Null(task.WalkthroughDocPath);

        _boardService.TryClaimNextQueuedTask(_ => true);

        // 未填写 Walkthrough 时，提交合并、分支交付与手动完成全部拦截
        Assert.Throws<InvalidOperationException>(() => _boardService.MarkSubmittedForMerge(task.Id, "试图直接提交"));
        Assert.Throws<InvalidOperationException>(() => _boardService.MarkDeliveredOnBranch(task.Id, "deadbeef", "试图分支交付"));
        Assert.Throws<InvalidOperationException>(() => _boardService.MarkCompletedManually(task.Id, "deadbeef", "试图手动关闭"));

        // 写入空白文件仍然拦截
        _boardService.Storage.WriteTextDocument(task.Id, "walkthrough.md", "   \n\t  ");
        Assert.Throws<InvalidOperationException>(() => _boardService.MarkCompletedManually(task.Id, "deadbeef", "空文件关闭", walkthroughDocPath: "walkthrough.md"));

        // 指向外部路径仍然拦截
        string outsideDoc = Path.Combine(_tempDir, "outside-wt.md");
        File.WriteAllText(outsideDoc, "# 外部文件");
        Assert.Throws<InvalidOperationException>(() => _boardService.MarkCompletedManually(task.Id, "deadbeef", "外部路径关闭", walkthroughDocPath: outsideDoc));

        // 写入实质 Walkthrough 到工单存储空间后成功关闭并记录独立字段
        _boardService.Storage.WriteTextDocument(task.Id, "walkthrough.md", "# 改动总结\n\n## 核心结论\n已完成核心特性与验证。");
        TaskItem completed = _boardService.MarkCompletedManually(task.Id, "deadbeef", "验收通过", walkthroughDocPath: "walkthrough.md");

        Assert.Equal(Enum_TaskStatus.Done, completed.Status);
        Assert.Equal("walkthrough.md", completed.WalkthroughDocPath);
    }

    [Fact]
    public void RequireWalkthrough_DoesNotBlockCancellation_AndPromptIncludesRequirement()
    {
        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "可能被取消的需求",
            Description = "测试取消不受 Walkthrough 阻塞",
            RequireWalkthrough = true,
            PublishImmediately = true
        });

        TaskDetailSnapshot detail = _boardService.GetTaskDetail(task.Id)!;
        string prompt = TaskPromptBuilder.BuildInitialPrompt(detail, _config, "C:/wt", "task/t-1");
        Assert.Contains("Walkthrough 交付硬性要求", prompt);
        Assert.Contains(detail.StorageDirPath, prompt);

        // 撤销工单不受 Walkthrough 阻塞
        IReadOnlyList<TaskItem> cancelled = _boardService.CancelTask(task.Id, Enum_CancelCascadePolicy.DetachDependents, "需求作废");
        Assert.Single(cancelled);
        Assert.Equal(Enum_TaskStatus.Cancelled, cancelled[0].Status);
    }

    [Fact]
    public async Task McpWorkflow_WriteEditReadDocumentAndCloseWithWalkthrough()
    {
        // 通过 MCP 创建要求 Walkthrough 的工单
        JsonElement createRes = await CallMcpToolAsync("board_create_task", new
        {
            title = "MCP 文档与 Walkthrough 闭环",
            requireWalkthrough = true,
            publishImmediately = true
        });
        long taskId = createRes.GetProperty("id").GetInt64();
        Assert.True(createRes.GetProperty("requireWalkthrough").GetBoolean());

        _boardService.TryClaimNextQueuedTask(_ => true);

        // 1. 写入计划文档并局部编辑
        await CallMcpToolAsync("board_manage_attachments", new
        {
            action = "write_text",
            taskId,
            relativePath = "plan.md",
            content = "# 计划\n待完善",
            markAsPlan = true
        });
        await CallMcpToolAsync("board_manage_attachments", new
        {
            action = "edit_text",
            taskId,
            relativePath = "plan.md",
            oldText = "待完善",
            newText = "已完成方案细化"
        });
        JsonElement readPlan = await CallMcpToolAsync("board_manage_attachments", new
        {
            action = "read_text",
            taskId,
            relativePath = "plan.md"
        });
        Assert.Contains("已完成方案细化", readPlan.GetProperty("content").GetString());

        // 2. 未写 Walkthrough 直接调 board_complete_task 应返回 isError=true
        string? failedCloseRaw = await _mcp.HandleJsonRpcAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 99,
            method = "tools/call",
            @params = new { name = "board_complete_task", arguments = new { taskId, summary = "尝试关闭" } }
        }), CancellationToken.None);
        using (JsonDocument errDoc = JsonDocument.Parse(failedCloseRaw!))
        {
            Assert.True(errDoc.RootElement.GetProperty("result").GetProperty("isError").GetBoolean());
        }

        // 3. 携带 walkthroughContent 一步落盘并成功关闭
        JsonElement completeRes = await CallMcpToolAsync("board_complete_task", new
        {
            taskId,
            summary = "全部完成",
            walkthroughDocPath = "walkthrough.md",
            walkthroughContent = "# Walkthrough\n\n## 核心结论\n通过 MCP 完成闭环验证。"
        });
        Assert.Equal("Done", completeRes.GetProperty("status").GetString());
        Assert.Equal("walkthrough.md", completeRes.GetProperty("walkthroughDocPath").GetString());
    }

    [Fact]
    public void Walkthrough_DefaultOffDoesNotPrompt_AndOnlyWrapUpSessionPromptsWhenEnabled()
    {
        // 1. 默认未开启仓库 Walkthrough 时，Prompt 中不出现任何 Walkthrough 引导
        TaskItem defaultTask = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "普通开发任务",
            Description = "常规功能开发"
        });
        Assert.False(defaultTask.RequireWalkthrough);
        string defaultPrompt = TaskPromptBuilder.BuildInitialPrompt(_boardService.GetTaskDetail(defaultTask.Id)!, _config, "C:/wt", "task/t-1");
        Assert.DoesNotContain("Walkthrough", defaultPrompt, StringComparison.OrdinalIgnoreCase);

        // 2. 仓库开启 RequireWalkthroughByDefault 后：
        //    - 统筹父单 RequireWalkthrough=true，且方案阶段（尚无子单）不提示硬性交付；
        //    - 子单不继承 RequireWalkthrough（保持 false），子单 Prompt 不包含 Walkthrough 引导；
        //    - 父单进入收尾会话（PlanOnly 且有子单）时，Prompt 明确要求编写 Walkthrough。
        _config.RequireWalkthroughByDefault = true;

        TaskItem parentTask = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "统筹总单",
            ExecutionMode = Enum_ExecutionMode.PlanOnly
        });
        Assert.True(parentTask.RequireWalkthrough);

        string planStagePrompt = TaskPromptBuilder.BuildInitialPrompt(_boardService.GetTaskDetail(parentTask.Id)!, _config, null, null);
        Assert.DoesNotContain("Walkthrough 交付硬性要求", planStagePrompt);

        TaskItem subtask = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "实现子单",
            ParentTaskId = parentTask.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement
        });
        Assert.False(subtask.RequireWalkthrough);

        string subtaskPrompt = TaskPromptBuilder.BuildInitialPrompt(_boardService.GetTaskDetail(subtask.Id)!, _config, "C:/wt-sub", "task/t-sub");
        Assert.DoesNotContain("Walkthrough", subtaskPrompt, StringComparison.OrdinalIgnoreCase);

        string wrapUpPrompt = TaskPromptBuilder.BuildInitialPrompt(_boardService.GetTaskDetail(parentTask.Id)!, _config, null, null);
        Assert.Contains("Walkthrough 交付硬性要求", wrapUpPrompt);

        // 3. 极少数显式要求的高复杂度子单仍支持单独开启 Walkthrough，并在 Prompt 中明确提示
        TaskItem complexSubtask = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "高复杂度核心子单",
            ParentTaskId = parentTask.Id,
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            RequireWalkthrough = true
        });
        Assert.True(complexSubtask.RequireWalkthrough);

        string complexSubtaskPrompt = TaskPromptBuilder.BuildInitialPrompt(_boardService.GetTaskDetail(complexSubtask.Id)!, _config, "C:/wt-complex", "task/t-complex");
        Assert.Contains("Walkthrough 交付硬性要求", complexSubtaskPrompt);
    }

    private async Task<JsonElement> CallMcpToolAsync(string toolName, object arguments)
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
}
