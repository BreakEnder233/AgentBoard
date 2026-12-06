using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Git.Models;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

internal sealed class BoardMcpTestHandler
{
    private readonly TestExecutionQueueService? _testQueueService;

    public BoardMcpTestHandler(TestExecutionQueueService? testQueueService)
    {
        _testQueueService = testQueueService;
    }

    public async Task<object> HandleRunTestsAsync(JsonElement args, CancellationToken cancellationToken)
    {
        TestExecutionQueueService queue = _testQueueService ?? throw new InvalidOperationException("托管测试队列服务未启用。");
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        string? preset = McpJsonArgReader.GetString(args, "verifyPreset") ?? McpJsonArgReader.GetString(args, "preset");
        string? filter = McpJsonArgReader.GetString(args, "filter");
        string? testTarget = McpJsonArgReader.GetString(args, "testTarget");
        bool skipConflictPrecheck = McpJsonArgReader.GetBool(args, "skipConflictPrecheck") ?? false;

        if (!skipConflictPrecheck)
        {
            MergeConflictPrecheckResult precheck = await queue
                .CheckMergeConflictsBeforeTestAsync(taskId, preset, filter, cancellationToken)
                .ConfigureAwait(false);
            if (precheck.HasConflicts)
            {
                string baseRefLabel = string.IsNullOrWhiteSpace(precheck.BaseRef) ? "main" : precheck.BaseRef;
                return new
                {
                    blockedByMergeConflict = true,
                    taskId,
                    verifyPreset = preset,
                    baseRef = baseRefLabel,
                    conflictingFiles = precheck.ConflictingFiles,
                    message = precheck.Summary,
                    instruction = $"检测到当前分支与最新基线 {baseRefLabel} 存在合并冲突，继续运行完整测试将会在合并阶段失败。请先在当前 Worktree 中执行 `git rebase {baseRefLabel}` 解决冲突并提交后，再重新调用 board_run_tests（若确需忽略冲突强行跑测，可传入 skipConflictPrecheck=true）。"
                };
            }
        }

        TestRunRecord record = await queue
            .EnqueueTaskTestRunAsync(taskId, preset, filter, testTarget, cancellationToken)
            .ConfigureAwait(false);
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
