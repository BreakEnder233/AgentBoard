using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Prompts;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class TaskAttachmentTests : IDisposable
{
    private readonly string _tempDir;
    private readonly BoardProjectConfig _config;
    private readonly SqliteTaskRepository _taskRepo;
    private readonly SqliteTaskAttachmentRepository _attachmentRepo;
    private readonly TaskAttachmentService _attachmentService;
    private readonly TaskMessageService _messageService;
    private readonly TaskBoardService _boardService;
    private readonly BoardMcpToolDispatcher _mcp;

    public TaskAttachmentTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardAttachmentTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);

        _config = new BoardProjectConfig
        {
            RepositoryName = "AttachmentRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "data"),
            DefaultAdapter = "fake"
        };

        string dbPath = _config.ResolveDatabasePath();
        _taskRepo = new SqliteTaskRepository(dbPath);
        _taskRepo.Initialize();

        BoardChangeNotifier notifier = new();
        _attachmentRepo = new SqliteTaskAttachmentRepository(dbPath);
        SqliteTaskMessageRepository messageRepo = new(dbPath);
        _attachmentService = new TaskAttachmentService(_attachmentRepo, _taskRepo, _config, notifier);
        _messageService = new TaskMessageService(_taskRepo, messageRepo, notifier, _attachmentService);
        _boardService = new TaskBoardService(
            _taskRepo,
            _config,
            notifier,
            messageService: _messageService,
            attachmentService: _attachmentService);

        McpAndCoordinatorIntegrationTests.FakeHarnessAdapter fakeAdapter = new("fake");
        HarnessAdapterRegistry registry = new([fakeAdapter]);
        SessionWakeHub wakeHub = new(notifier);
        CollaborationWaitHub collabHub = new(_boardService, _messageService, notifier);
        TaskExecutionCoordinator coordinator = new(
            _boardService,
            new McpAndCoordinatorIntegrationTests.FakeGitWorkspaceManager(),
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            collaborationWaitHub: collabHub,
            messageService: _messageService);

        _mcp = new BoardMcpToolDispatcher(
            _boardService,
            coordinator,
            registry,
            wakeHub,
            messageService: _messageService,
            collabWaitHub: collabHub,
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
            // 忽略临时文件句柄延迟释放。
        }
    }

    // 行为: AgentBoard附件/工单建单与更新支持图片和文件附件持久化且独立于源文件
    [Fact]
    public void CreateAndUpdateTask_WithImageAndFileAttachments_PersistsAndSyncsCorrectly()
    {
        string sourceImgPath = Path.Combine(_tempDir, "mockup.png");
        byte[] pngHeader = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x01, 0x02];
        File.WriteAllBytes(sourceImgPath, pngHeader);

        TaskAttachment preUploaded = _attachmentService.UploadFromBytes(
            "spec.md",
            "text/markdown",
            Encoding.UTF8.GetBytes("# 需求规范"));

        TaskItem created = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "制作新 UI 界面",
            Description = "请严格参考附图配色",
            AttachmentIds = [preUploaded.Id],
            AttachmentPaths = ["mockup.png"],
            PublishImmediately = false
        });

        // 删除源文件后，受管目录里的副本仍可完整读取。
        File.Delete(sourceImgPath);

        TaskDetailSnapshot detail = _boardService.GetTaskDetail(created.Id)!;
        Assert.Equal(2, detail.Attachments.Count);
        TaskAttachment docAtt = Assert.Single(detail.Attachments, a => a.Id == preUploaded.Id);
        TaskAttachment imgAtt = Assert.Single(detail.Attachments, a => a.IsImage);

        Assert.Equal("spec.md", docAtt.FileName);
        Assert.False(docAtt.IsImage);
        Assert.Equal("mockup.png", imgAtt.FileName);
        Assert.Equal("image/png", imgAtt.MimeType);
        Assert.True(File.Exists(imgAtt.StoragePath));
        Assert.Equal(pngHeader, _attachmentService.ReadAttachmentBytes(imgAtt.Id).Bytes);

        BoardSnapshot snapshot = _boardService.GetBoardSnapshot();
        Assert.Equal(2, snapshot.AttachmentCounts[created.Id]);

        // 编辑工单同步附件：移除 spec.md，保留 mockup.png，并追加一个新文件。
        string extraFile = Path.Combine(_tempDir, "palette.json");
        File.WriteAllText(extraFile, "{\"primary\":\"#5e8bff\"}");
        _boardService.UpdateTask(created.Id, new UpdateTaskRequest
        {
            AttachmentIds = [imgAtt.Id],
            AddAttachmentPaths = [extraFile]
        });

        TaskDetailSnapshot updated = _boardService.GetTaskDetail(created.Id)!;
        Assert.Equal(2, updated.Attachments.Count);
        Assert.Contains(updated.Attachments, a => a.Id == imgAtt.Id);
        Assert.Contains(updated.Attachments, a => a.FileName == "palette.json");
        Assert.Null(_attachmentService.GetAttachment(docAtt.Id));
        Assert.False(File.Exists(docAtt.StoragePath));
    }

    // 行为: AgentBoard附件/消息栏支持纯附件与图文发送并自动向子会话提示词注入附件路径
    [Fact]
    public void SendMessageAndInitialPrompt_IncludesTaskAndMessageAttachments()
    {
        string refImage = Path.Combine(_tempDir, "ref_layout.webp");
        File.WriteAllBytes(refImage, [0x52, 0x49, 0x46, 0x46, 0x10, 0x20, 0x30]);

        TaskItem task = _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "实现 HUD 面板",
            Description = "按参考图布局",
            AttachmentPaths = [refImage],
            PublishImmediately = false
        });

        // 允许只发附件不填文字。
        TaskAttachment msgDoc = _attachmentService.UploadFromBytes(
            "hud_tokens.json",
            "application/json",
            Encoding.UTF8.GetBytes("{\"gap\":8}"));
        TaskMessage sent = _messageService.SendMessage(task.Id, new SendTaskMessageRequest
        {
            SenderRole = Enum_MessageSenderRole.User,
            Kind = Enum_MessageKind.Instruction,
            Content = string.Empty,
            AttachmentIds = [msgDoc.Id]
        });

        Assert.Single(sent.Attachments);
        Assert.Equal("hud_tokens.json", sent.Attachments[0].FileName);

        IReadOnlyList<TaskMessage> unacked = _messageService.GetUnackedInstructions(task.Id);
        Assert.Single(unacked);
        Assert.Single(unacked[0].Attachments);

        TaskDetailSnapshot detail = _boardService.GetTaskDetail(task.Id)!;
        string prompt = TaskPromptBuilder.BuildInitialPrompt(detail, _config, worktreePath: "D:/wt", branchName: "task/t-1");
        Assert.Contains("## 工单附件与参考图", prompt);
        Assert.Contains("ref_layout.webp", prompt);
        Assert.Contains(detail.Attachments[0].StoragePath, prompt);
        Assert.Contains("read_file", prompt);
        Assert.Contains("## 工单信箱未读消息（启动时已附带）", prompt);
        Assert.Contains("hud_tokens.json", prompt);
        Assert.Contains(sent.Attachments[0].StoragePath, prompt);
        Assert.Contains($"task-{task.Id}/", sent.Attachments[0].StoragePath);
    }

    // 行为: AgentBoard附件/MCP工具端到端支持上传、批量建单导入、读取内容、发消息带图与删除
    [Fact]
    public async Task McpAttachmentTools_EndToEndUploadBatchCreateMessageAndDelete_Works()
    {
        string localRef = Path.Combine(_tempDir, "design_ref.png");
        byte[] sampleBytes = [0x89, 0x50, 0x4E, 0x47, 0x0A, 0x0B, 0x0C];
        File.WriteAllBytes(localRef, sampleBytes);

        // 1. 通过 MCP upload_base64 上传图片
        JsonElement uploadRes = await CallMcpToolAsync("board_manage_attachments", new
        {
            action = "upload_base64",
            fileName = "clipboard.png",
            mimeType = "image/png",
            contentBase64 = Convert.ToBase64String(sampleBytes)
        });
        string uploadedId = uploadRes.GetProperty("attachment").GetProperty("id").GetString()!;

        // 2. 通过 MCP read_content 读回 base64（供 MCP App 侧边栏预览与下载）
        JsonElement readRes = await CallMcpToolAsync("board_manage_attachments", new
        {
            action = "read_content",
            attachmentId = uploadedId
        });
        Assert.Equal(Convert.ToBase64String(sampleBytes), readRes.GetProperty("dataBase64").GetString());

        // 3. 批量建单同时携带 attachmentIds 与 attachmentPaths
        JsonElement batchRes = await CallMcpToolAsync("board_create_task_batch", new
        {
            tasks = new object[]
            {
                new
                {
                    tempKey = "t1",
                    title = "批量子单带参考图",
                    attachmentIds = new[] { uploadedId },
                    attachmentPaths = new[] { localRef },
                    publishImmediately = false
                }
            }
        });
        long taskId = batchRes.GetProperty("tasks")[0].GetProperty("id").GetInt64();

        // 4. 通过 MCP 发送仅含路径附件的消息
        JsonElement msgRes = await CallMcpToolAsync("board_send_message", new
        {
            targetTaskId = taskId,
            kind = "Notice",
            attachmentPaths = new[] { localRef }
        });
        Assert.Equal(1, msgRes.GetProperty("message").GetProperty("attachments").GetArrayLength());

        // 5. 通过 MCP list 列出工单与消息附件
        JsonElement listRes = await CallMcpToolAsync("board_manage_attachments", new
        {
            action = "list",
            taskId
        });
        Assert.Equal(2, listRes.GetProperty("attachments").GetArrayLength());

        // 6. 删除指定附件
        JsonElement delRes = await CallMcpToolAsync("board_manage_attachments", new
        {
            action = "delete",
            attachmentId = uploadedId
        });
        Assert.True(delRes.GetProperty("deleted").GetBoolean());
        Assert.Single(_attachmentService.GetTaskAttachments(taskId));
    }

    // 行为: AgentBoard附件/异常边界校验空消息、重复绑定与目录越界访问
    [Fact]
    public void AttachmentValidation_RejectsEmptyMessageDuplicateBindAndPathTraversal()
    {
        TaskItem task1 = _boardService.CreateTask(new CreateTaskRequest { Title = "工单1", PublishImmediately = false });
        TaskItem task2 = _boardService.CreateTask(new CreateTaskRequest { Title = "工单2", PublishImmediately = false });

        // 正文与附件均为空应拒绝
        Assert.Throws<ArgumentException>(() => _messageService.SendMessage(task1.Id, new SendTaskMessageRequest
        {
            Content = "   "
        }));

        // 不存在的本地文件路径应拒绝
        Assert.Throws<FileNotFoundException>(() => _boardService.CreateTask(new CreateTaskRequest
        {
            Title = "缺失文件",
            AttachmentPaths = [Path.Combine(_tempDir, "not_found.png")],
            PublishImmediately = false
        }));

        // 已绑定到工单 1 的附件不能再次绑定到工单 2
        TaskAttachment bound = _attachmentService.UploadFromBytes("a.txt", "text/plain", Encoding.UTF8.GetBytes("hi"), taskId: task1.Id);
        Assert.Throws<InvalidOperationException>(() => _attachmentService.AttachToTask(task2.Id, [bound.Id], null));

        // 篡改存储路径指向受管附件目录外时，读取必须抛出 UnauthorizedAccessException
        string outsideFile = Path.Combine(_tempDir, "secret.txt");
        File.WriteAllText(outsideFile, "secret");
        TaskAttachment tampered = new()
        {
            Id = "att_tampered001",
            FileName = "secret.txt",
            MimeType = "text/plain",
            SizeBytes = 6,
            IsImage = false,
            StoragePath = outsideFile.Replace('\\', '/'),
            CreatedAtUtc = DateTimeOffset.UtcNow
        };
        _attachmentRepo.InsertAttachment(tampered);
        Assert.Throws<UnauthorizedAccessException>(() => _attachmentService.ReadAttachmentBytes(tampered.Id));
    }

    private async Task<JsonElement> CallMcpToolAsync(string toolName, object arguments)
    {
        string rpc = JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = toolName, arguments }
        });

        string? resp = await _mcp.HandleJsonRpcAsync(rpc, CancellationToken.None);
        Assert.NotNull(resp);
        using JsonDocument doc = JsonDocument.Parse(resp);
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean(), result.ToString());
        return result.GetProperty("structuredContent").Clone();
    }
}
