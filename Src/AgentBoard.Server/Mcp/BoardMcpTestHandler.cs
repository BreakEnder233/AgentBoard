using System.Text.Json;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Git.Models;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

internal sealed class BoardMcpTestHandler
{
    private readonly TestExecutionQueueService? _testQueueService;
    private readonly AdapterPromptProfileResolver? _promptProfileResolver;
    private readonly string? _repoId;

    public BoardMcpTestHandler(
        TestExecutionQueueService? testQueueService,
        AdapterPromptProfileResolver? promptProfileResolver = null,
        string? repoId = null)
    {
        _testQueueService = testQueueService;
        _promptProfileResolver = promptProfileResolver;
        _repoId = repoId;
    }

    public async Task<object> HandleRunTestsAsync(JsonElement args, CancellationToken cancellationToken, long? defaultTaskId = null)
    {
        TestExecutionQueueService queue = _testQueueService ?? throw new InvalidOperationException("托管测试队列服务未启用。");
        long taskId = McpJsonArgReader.RequireLong(args, "taskId", defaultTaskId);
        string? preset = McpJsonArgReader.GetString(args, "verifyPreset") ?? McpJsonArgReader.GetString(args, "preset");
        string? filter = McpJsonArgReader.GetString(args, "filter");
        string? testTarget = McpJsonArgReader.GetString(args, "testTarget");
        bool skipConflictPrecheck = McpJsonArgReader.GetBool(args, "skipConflictPrecheck") ?? false;
        bool fastSlot = McpJsonArgReader.GetBool(args, "fastSlot") ?? false;
        bool forceRun = McpJsonArgReader.GetBool(args, "forceRun") ?? false;

        if (!forceRun &&
            string.IsNullOrWhiteSpace(filter) &&
            string.IsNullOrWhiteSpace(testTarget))
        {
            DocsOnlyShortcutResult shortcut = await queue
                .TryCheckDocsOnlyShortcutAsync(taskId, filter, testTarget, cancellationToken)
                .ConfigureAwait(false);
            if (shortcut.IsDocsOnly)
            {
                bool readyToSubmit = !shortcut.NeedsManualCommit;
                return new
                {
                    skipped = true,
                    reason = "docs-only",
                    readyToSubmit,
                    needsManualCommit = shortcut.NeedsManualCommit,
                    taskId,
                    changedPaths = shortcut.ChangedPaths,
                    message = shortcut.NeedsManualCommit
                        ? $"工单 #{taskId} 全部改动均为非代码文档路径（共 {shortcut.ChangedPaths.Count} 个文件），已跳过测试队列；当前仓库关闭了自动提交，请先手动 git commit 后再提交交付。"
                        : $"工单 #{taskId} 全部改动均为非代码文档路径（共 {shortcut.ChangedPaths.Count} 个文件），已自动短路跳过测试队列。",
                    instruction = shortcut.NeedsManualCommit
                        ? $"全部改动为纯文档/非代码路径（已跳过测试），因已关闭自动提交，请先手动提交工作区文档改动后再执行 `agentboard submit {taskId} -m \"...\"`（如确需强制执行测试可加 `--force`）。"
                        : $"全部改动为纯文档/非代码路径（readyToSubmit=true），无需等待测试，请直接执行 `agentboard submit {taskId} -m \"...\"` 提交交付（如确需强制执行测试可加 `--force`）。"
                };
            }
        }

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
                    instruction = $"检测到当前分支与最新基线 {baseRefLabel} 存在合并冲突，继续运行完整测试将会在合并阶段失败。请先在当前 Worktree 中执行 `git rebase {baseRefLabel}` 解决冲突并提交后，再重新执行 `agentboard test run {taskId} --wait`（若确需忽略冲突强行跑测，可加 `--skip-conflict-precheck`）。"
                };
            }
        }

        TestRunRecord record = await queue
            .EnqueueTaskTestRunAsync(taskId, preset, filter, testTarget, fastSlot, cancellationToken)
            .ConfigureAwait(false);
        TestQueueSnapshot snapshot = queue.GetSnapshot();
        string waitTestCommand = BuildWaitTestCommand(record.RunId, _repoId);
        HarnessPromptProfile profile = _promptProfileResolver?.ResolveForTask(record.TaskId) ?? HarnessPromptProfile.Generic;
        string instruction = AdapterPromptProfileResolver.BuildWaitCommandInstruction(
            profile,
            "waitTestCommand",
            "测试排队并执行完毕后会自动唤醒并吐出完整结果与日志路径，切勿轮询或自行重复运行全量测试。");
        if (snapshot.QueuesPaused)
        {
            instruction = "【告警】当前仓库合并与测试队列已暂停（queuesPaused=true），本次测试将停留在 Queued 状态不会立即开跑；请提示用户恢复队列（点击「恢复队列」或调用 PUT /api/runtime {\"queuesPaused\":false}）。 " + instruction;
        }

        return new
        {
            runId = record.RunId,
            taskId = record.TaskId,
            kind = record.Kind,
            verifyPreset = record.VerifyPreset,
            filter = record.Filter,
            status = record.Status,
            queuePosition = record.QueuePosition,
            queuesPaused = snapshot.QueuesPaused,
            activeTestRuns = snapshot.ActiveCount,
            queuedTestRuns = snapshot.QueuedCount,
            maxConcurrentTestRuns = snapshot.MaxConcurrentTestRuns,
            waitTestCommand,
            instruction
        };
    }

    public object HandleGetTestQueue(JsonElement args)
    {
        return HandleGetTestQueueAsync(args, CancellationToken.None).GetAwaiter().GetResult();
    }

    public async Task<object> HandleGetTestQueueAsync(JsonElement args, CancellationToken cancellationToken)
    {
        TestExecutionQueueService queue = _testQueueService ?? throw new InvalidOperationException("托管测试队列服务未启用。");
        string action = McpJsonArgReader.GetString(args, "action")?.Trim().ToLowerInvariant() ?? "queue";
        switch (action)
        {
            case "profiler":
            {
                int top = McpJsonArgReader.GetInt(args, "top") ?? 15;
                string? runId = McpJsonArgReader.GetString(args, "runId");
                if (!string.IsNullOrWhiteSpace(runId))
                {
                    return queue.GetRunProfile(runId.Trim())
                        ?? throw new KeyNotFoundException($"找不到测试运行 {runId} 的性能画像记录。");
                }
                return queue.GetProfilerRadar(top, top);
            }

            case "preview_smart_test":
            {
                string? preset = McpJsonArgReader.GetString(args, "preset");
                List<string>? changedPaths = McpJsonArgReader.HasProperty(args, "changedPaths")
                    ? McpJsonArgReader.GetStringList(args, "changedPaths")
                    : null;
                bool forceFull = McpJsonArgReader.GetBool(args, "forceFull") ?? false;
                return await queue.PreviewSmartTestAsync(preset, changedPaths, forceFull, cancellationToken).ConfigureAwait(false);
            }

            case "generate_smart_test":
            {
                string? preset = McpJsonArgReader.GetString(args, "preset");
                bool writeFile = McpJsonArgReader.GetBool(args, "writeFile") ?? false;
                string? outputPath = McpJsonArgReader.GetString(args, "outputPath");
                return queue.GenerateSmartTestDraft(preset, writeFile, outputPath);
            }

            case "queue":
            default:
            {
                string? runId = McpJsonArgReader.GetString(args, "runId");
                if (!string.IsNullOrWhiteSpace(runId))
                {
                    TestRunRecord record = queue.GetRun(runId.Trim())
                        ?? throw new KeyNotFoundException($"找不到测试运行记录：{runId}");
                    return record;
                }

                return queue.GetSnapshot();
            }
        }
    }

    private static string BuildWaitTestCommand(string runId, string? repoId)
    {
        return ServerHostCommandResolver.FormatWaitCommand(
            "test",
            [runId],
            repoId: repoId);
    }
}
