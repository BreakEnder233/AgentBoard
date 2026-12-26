using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class BoardLogStoreTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _logsDir;
    private readonly string _testLogsDir;

    public BoardLogStoreTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "AgentBoardLogTests", Guid.NewGuid().ToString("N"));
        _logsDir = Path.Combine(_tempDir, "logs");
        _testLogsDir = Path.Combine(_tempDir, "test-logs");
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
            // 忽略临时目录清理异常。
        }
    }

    [Fact]
    public void AppendAndQuery_PersistsToDiskAndFiltersByLevelTaskAndKeyword()
    {
        using BoardLogStore store = new(_logsDir, _testLogsDir, retentionDays: 7, maxFileSizeMb: 1, bufferCapacity: 200);
        store.Append(LogLevel.Information, "AgentBoard.Scheduler", 0, "工单 #42 已认领并准备派发");
        store.Append(LogLevel.Warning, "AgentBoard.Merge", 0, "工单 #42 合并遇到变基冲突");
        store.Append(LogLevel.Error, "AgentBoard.Adapter", 0, "工单 #99 探测失败", new InvalidOperationException("connection refused"));

        IReadOnlyList<BoardLogEntry> task42Entries = store.QueryEntries(taskId: 42);
        Assert.Equal(2, task42Entries.Count);
        Assert.All(task42Entries, e => Assert.Equal(42, e.TaskId));

        IReadOnlyList<BoardLogEntry> errOnly = store.QueryEntries(minLevel: "Error", search: "connection refused");
        Assert.Single(errOnly);
        Assert.Equal(99, errOnly[0].TaskId);
        Assert.Contains("InvalidOperationException", errOnly[0].Exception);

        IReadOnlyList<BoardLogFileInfo> files = store.ListLogFiles("server");
        Assert.Single(files);
        Assert.StartsWith("agentboard-", files[0].FileName);

        (BoardLogFileInfo info, string content, int totalLines, bool truncated) = store.ReadLogFileTail("server", files[0].FileName, tailLines: 50);
        Assert.Equal("server", info.Kind);
        Assert.False(truncated);
        Assert.True(totalLines >= 3);
        Assert.Contains("工单 #42 合并遇到变基冲突", content);
        Assert.Contains("connection refused", content);
    }

    [Fact]
    public void ReadLogFileTail_RejectsPathTraversalAndSupportsTestLogs()
    {
        using BoardLogStore store = new(_logsDir, _testLogsDir);
        string testLogPath = Path.Combine(_testLogsDir, "run-abc123.log");
        File.WriteAllLines(testLogPath, Enumerable.Range(1, 30).Select(i => $"line-{i}"));

        Assert.Throws<ArgumentException>(() => store.ReadLogFileTail("server", "../secret.log"));
        Assert.Throws<ArgumentException>(() => store.ReadLogFileTail("test", "..\\secret.log"));

        (_, string tail, int total, bool truncated) = store.ReadLogFileTail("test", "run-abc123.log", tailLines: 5);
        Assert.Equal(30, total);
        Assert.True(truncated);
        Assert.Equal("line-26\nline-27\nline-28\nline-29\nline-30", tail);
    }

    [Fact]
    public async Task McpBoardGetLogs_ReturnsRecentEntriesAndLogFiles()
    {
        BoardProjectConfig config = new()
        {
            RepositoryName = "LogRepo",
            RepositoryRoot = _tempDir,
            DataDirectory = Path.Combine(_tempDir, "data"),
            DefaultAdapter = "fake"
        };
        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService boardService = new(taskRepo, config, notifier);
        HarnessAdapterRegistry registry = new([new McpAndCoordinatorIntegrationTests.FakeHarnessAdapter("fake")]);
        SessionWakeHub wakeHub = new(notifier);
        TaskExecutionCoordinator coordinator = new(
            boardService,
            registry,
            wakeHub,
            NullLogger<TaskExecutionCoordinator>.Instance,
            new McpAndCoordinatorIntegrationTests.FakeVcsWorkspaceProvider());

        using BoardLogStore logStore = new(config.ResolveLogsRootPath(), config.ResolveTestLogsRootPath());
        logStore.Append(LogLevel.Warning, "AgentBoard.Test", 0, "工单 #7 出现超时警告");

        BoardMcpToolDispatcher mcp = new(boardService, coordinator, registry, wakeHub, logStore: logStore);

        string? recentRaw = await mcp.HandleJsonRpcAsync(JsonSerializer.Serialize(new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new
            {
                name = "board_get_logs",
                arguments = new { action = "recent", level = "Warning", taskId = 7 }
            }
        }), CancellationToken.None);

        Assert.NotNull(recentRaw);
        using JsonDocument doc = JsonDocument.Parse(recentRaw!);
        JsonElement structured = doc.RootElement.GetProperty("result").GetProperty("structuredContent");
        Assert.Equal(1, structured.GetProperty("count").GetInt32());
        Assert.Contains("超时警告", structured.GetProperty("entries")[0].GetProperty("message").GetString());
    }
}
