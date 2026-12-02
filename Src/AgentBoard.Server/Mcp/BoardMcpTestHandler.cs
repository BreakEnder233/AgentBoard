using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

internal sealed class BoardMcpTestHandler
{
    private readonly TestExecutionQueueService? _testQueueService;

    public BoardMcpTestHandler(TestExecutionQueueService? testQueueService)
    {
        _testQueueService = testQueueService;
    }

    public object HandleRunTests(JsonElement args)
    {
        TestExecutionQueueService queue = _testQueueService ?? throw new InvalidOperationException("托管测试队列服务未启用。");
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string? preset = McpJsonArgReader.GetString(args, "verifyPreset") ?? McpJsonArgReader.GetString(args, "preset");
        string? filter = McpJsonArgReader.GetString(args, "filter");
        string? testTarget = McpJsonArgReader.GetString(args, "testTarget");

        TestRunRecord record = queue.EnqueueTaskTestRun(taskId, preset, filter, testTarget);
        TestQueueSnapshot snapshot = queue.GetSnapshot();
        string waitTestCommand = BuildWaitTestCommand(record.RunId);

        return new
        {
            runId = record.RunId,
            taskId = record.TaskId,
            kind = record.Kind,
            verifyPreset = record.VerifyPreset,
            filter = record.Filter,
            status = record.Status,
            queuePosition = record.QueuePosition,
            activeTestRuns = snapshot.ActiveCount,
            queuedTestRuns = snapshot.QueuedCount,
            maxConcurrentTestRuns = snapshot.MaxConcurrentTestRuns,
            waitTestCommand,
            instruction = "请立即以非守护后台命令运行 waitTestCommand（WaitMsBeforeAsync=500, IsDaemon=false）并结束本轮进入零消耗等待；测试排队并执行完毕后会自动唤醒并吐出完整结果与日志路径，切勿轮询或自行重复运行全量测试（等待期间若收到系统 30 分钟自动闲置提醒且命令未退出，请勿调用任何工具，直接结束本轮继续等待）。"
        };
    }

    public object HandleGetTestQueue(JsonElement args)
    {
        TestExecutionQueueService queue = _testQueueService ?? throw new InvalidOperationException("托管测试队列服务未启用。");
        string? runId = McpJsonArgReader.GetString(args, "runId");
        if (!string.IsNullOrWhiteSpace(runId))
        {
            TestRunRecord record = queue.GetRun(runId.Trim())
                ?? throw new KeyNotFoundException($"找不到测试运行记录：{runId}");
            return record;
        }

        return queue.GetSnapshot();
    }

    private static string BuildWaitTestCommand(string runId)
    {
        string serverUrl = Environment.GetEnvironmentVariable("AGENTBOARD_SERVER_URL")
            ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
        string assemblyPath = typeof(BoardMcpTestHandler).Assembly.Location.Replace('\\', '/');
        return $"dotnet \"{assemblyPath}\" --wait-test {runId} --server-url {serverUrl}";
    }
}
