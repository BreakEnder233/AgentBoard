using System.Globalization;
using System.Net;
using System.Text;
using System.Text.Json;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

/// <summary>
/// 复刻并统一 6 类服务端长轮询等待协议（无轮询阻塞 + 服务短暂重启自动重连）：
/// - wait test <runId> -> GET /api/tests/{runId}/wait
/// - wait collab [taskId] -> GET /api/tasks/{taskId}/wait-collaboration
/// - wait merge [taskId] -> GET /api/tasks/{taskId}/wait-merge
/// - wait task <taskId> -> GET /api/tasks/{taskId}/wait-dispatch
/// - wait wf-step <runId> <execId> -> GET /api/workflows/runs/{runId}/executions/{execId}/wait
/// - wait wf-run <wfdId> [--timeout S] -> GET /api/workflows/runs/{runId}/wait
/// </summary>
internal static class WaitClient
{
    public static Task<int> RunTestWaitAsync(
        ResolvedCliContext context,
        string runId,
        CancellationToken cancellationToken,
        string? repoOverride = null)
    {
        string route = $"/api/tests/{Uri.EscapeDataString(runId.Trim())}/wait";
        return RunLongPollAsync(
            context,
            route,
            repoOverride,
            notFoundLabel: $"托管测试运行记录 {runId}",
            onSuccess: root =>
            {
                if (!context.TextOutput)
                {
                    Console.WriteLine(CliJson.SerializeElement(root, context.Pretty));
                    return true;
                }

                PrintTestWaitText(root, runId);
                return true;
            },
            cancellationToken);
    }

    public static Task<int> RunCollaborationWaitAsync(
        ResolvedCliContext context,
        long callerTaskId,
        CancellationToken cancellationToken,
        string? repoOverride = null)
    {
        string route = $"/api/tasks/{callerTaskId.ToString(CultureInfo.InvariantCulture)}/wait-collaboration";
        return RunLongPollAsync(
            context,
            route,
            repoOverride,
            notFoundLabel: $"工单 #{callerTaskId}",
            onSuccess: root =>
            {
                if (!context.TextOutput)
                {
                    Console.WriteLine(CliJson.SerializeElement(root, context.Pretty));
                    return true;
                }

                PrintCollaborationWaitText(root, callerTaskId);
                return true;
            },
            cancellationToken);
    }

    public static Task<int> RunMergeWaitAsync(
        ResolvedCliContext context,
        long taskId,
        CancellationToken cancellationToken,
        string? repoOverride = null)
    {
        string route = $"/api/tasks/{taskId.ToString(CultureInfo.InvariantCulture)}/wait-merge";
        return RunLongPollAsync(
            context,
            route,
            repoOverride,
            notFoundLabel: $"工单 #{taskId}",
            onSuccess: root =>
            {
                if (!context.TextOutput)
                {
                    Console.WriteLine(CliJson.SerializeElement(root, context.Pretty));
                    return true;
                }

                PrintMergeWaitText(root, taskId);
                return true;
            },
            cancellationToken);
    }

    public static async Task<int> RunTaskDispatchWaitAsync(
        ResolvedCliContext context,
        long taskId,
        CancellationToken cancellationToken,
        string? repoOverride = null,
        int? timeoutSeconds = null)
    {
        if (timeoutSeconds is <= 0)
        {
            throw new CliUsageException($"--timeout 需要正整数秒数，实际收到：{timeoutSeconds}");
        }

        string route = $"/api/tasks/{taskId.ToString(CultureInfo.InvariantCulture)}/wait-dispatch";
        using CancellationTokenSource? timeoutCts = timeoutSeconds is > 0
            ? CancellationTokenSource.CreateLinkedTokenSource(cancellationToken)
            : null;
        if (timeoutCts is not null)
        {
            timeoutCts.CancelAfter(TimeSpan.FromSeconds(timeoutSeconds!.Value));
        }

        CancellationToken effectiveCt = timeoutCts?.Token ?? cancellationToken;
        try
        {
            return await RunLongPollAsync(
                context,
                route,
                repoOverride,
                notFoundLabel: $"工单 #{taskId}",
                onSuccess: root =>
                {
                    string outcome = GetString(root, "outcome") ?? string.Empty;
                    if (!string.Equals(outcome, "DISPATCHED", StringComparison.OrdinalIgnoreCase) &&
                        !string.Equals(outcome, "CANCELLED", StringComparison.OrdinalIgnoreCase) &&
                        !string.Equals(outcome, "REPLACED", StringComparison.OrdinalIgnoreCase))
                    {
                        return false;
                    }

                    if (!context.TextOutput)
                    {
                        Console.WriteLine(CliJson.SerializeElement(root, context.Pretty));
                        return true;
                    }

                    PrintDispatchWaitText(root, taskId, outcome);
                    return true;
                },
                effectiveCt).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested && timeoutSeconds is > 0)
        {
            string reason = $"等待工单 #{taskId} 派发或终态超时（>{timeoutSeconds.Value}s）。";
            if (!context.TextOutput)
            {
                using MemoryStream ms = new();
                using (Utf8JsonWriter writer = new(ms, new JsonWriterOptions { Indented = context.Pretty }))
                {
                    writer.WriteStartObject();
                    writer.WriteString("outcome", "TIMEOUT");
                    writer.WriteNumber("taskId", taskId);
                    writer.WriteString("reason", reason);
                    writer.WriteEndObject();
                }

                Console.WriteLine(Encoding.UTF8.GetString(ms.ToArray()));
            }
            else
            {
                Console.WriteLine($"[TIMEOUT] {reason}");
            }

            return CliExitCodes.Success;
        }
    }

    public static Task<int> RunWorkflowStepWaitAsync(
        ResolvedCliContext context,
        string runId,
        string executionId,
        CancellationToken cancellationToken,
        string? repoOverride = null)
    {
        string route = $"/api/workflows/runs/{Uri.EscapeDataString(runId.Trim())}/executions/{Uri.EscapeDataString(executionId.Trim())}/wait";
        return RunLongPollAsync(
            context,
            route,
            repoOverride,
            notFoundLabel: $"工作流步骤执行记录 {runId}/{executionId}",
            onSuccess: root =>
            {
                if (!context.TextOutput)
                {
                    Console.WriteLine(CliJson.SerializeElement(root, context.Pretty));
                    return true;
                }

                PrintWorkflowStepWaitText(root, runId, executionId);
                return true;
            },
            cancellationToken);
    }

    public static async Task<int> RunWorkflowRunWaitAsync(
        ResolvedCliContext context,
        string runId,
        int? timeoutSeconds,
        CancellationToken cancellationToken,
        string? repoOverride = null)
    {
        if (timeoutSeconds is <= 0)
        {
            throw new CliUsageException($"--timeout 需要正整数秒数，实际收到：{timeoutSeconds}");
        }

        string trimmedRunId = runId.Trim();
        string route = $"/api/workflows/runs/{Uri.EscapeDataString(trimmedRunId)}/wait";
        IReadOnlyList<KeyValuePair<string, string>>? extraQuery = timeoutSeconds is > 0
            ? [new KeyValuePair<string, string>("timeoutSeconds", timeoutSeconds.Value.ToString(CultureInfo.InvariantCulture))]
            : null;

        using CancellationTokenSource? timeoutCts = timeoutSeconds is > 0
            ? CancellationTokenSource.CreateLinkedTokenSource(cancellationToken)
            : null;
        if (timeoutCts is not null)
        {
            timeoutCts.CancelAfter(TimeSpan.FromSeconds(timeoutSeconds!.Value));
        }

        CancellationToken effectiveCt = timeoutCts?.Token ?? cancellationToken;
        try
        {
            return await RunLongPollAsync(
                context,
                route,
                repoOverride,
                notFoundLabel: $"委派工作流运行 {trimmedRunId}",
                onSuccess: root =>
                {
                    if (!context.TextOutput)
                    {
                        Console.WriteLine(CliJson.SerializeElement(root, context.Pretty));
                        return true;
                    }

                    PrintWorkflowRunWaitText(root, trimmedRunId);
                    return true;
                },
                effectiveCt,
                extraQuery: extraQuery,
                treatRequestTimeoutAsFatal: true).ConfigureAwait(false);
        }
        catch (OperationCanceledException ex) when (!cancellationToken.IsCancellationRequested && timeoutSeconds is > 0)
        {
            throw new CliTimeoutException(
                $"等待委派工作流运行 {trimmedRunId} 终结超时（>{timeoutSeconds.Value}s）。",
                ex);
        }
    }

    private static async Task<int> RunLongPollAsync(
        ResolvedCliContext context,
        string route,
        string? repoOverride,
        string notFoundLabel,
        Func<JsonElement, bool> onSuccess,
        CancellationToken cancellationToken,
        IEnumerable<KeyValuePair<string, string>>? extraQuery = null,
        bool treatRequestTimeoutAsFatal = false)
    {
        using SocketsHttpHandler handler = new() { UseProxy = false };
        using HttpClient httpClient = new(handler) { Timeout = Timeout.InfiniteTimeSpan };
        string? effectiveRepo = ResolvedCliContext.FirstNonEmpty(repoOverride, context.RepoId);

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpRequestMessage req = context.BuildContextRequest(HttpMethod.Get, route, effectiveRepo, extraQuery: extraQuery);
                using HttpResponseMessage response = await httpClient.SendAsync(req, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode == HttpStatusCode.NotFound)
                {
                    Console.Error.WriteLine($"找不到 {notFoundLabel}（HTTP 404）：{body}");
                    return CliExitCodes.NotFound;
                }

                if (response.StatusCode == HttpStatusCode.Conflict)
                {
                    Console.Error.WriteLine($"{notFoundLabel} 或对应仓库状态冲突（HTTP 409）：{body}");
                    return CliExitCodes.ConflictOrGovernanceGate;
                }

                if (response.StatusCode == HttpStatusCode.BadRequest)
                {
                    Console.Error.WriteLine($"等待参数无效（HTTP 400）：{body}");
                    return CliExitCodes.InvalidArguments;
                }

                if (response.StatusCode == HttpStatusCode.Forbidden)
                {
                    Console.Error.WriteLine($"无权访问 {notFoundLabel}（HTTP 403）：{body}");
                    return CliExitCodes.Forbidden;
                }

                if (treatRequestTimeoutAsFatal && response.StatusCode == HttpStatusCode.RequestTimeout)
                {
                    throw new CliTimeoutException($"等待 {notFoundLabel} 超时（HTTP 408）：{body}");
                }

                if (!response.IsSuccessStatusCode)
                {
                    await Task.Delay(TimeSpan.FromSeconds(2), cancellationToken).ConfigureAwait(false);
                    continue;
                }

                using JsonDocument doc = JsonDocument.Parse(body);
                if (onSuccess(doc.RootElement))
                {
                    return CliExitCodes.Success;
                }

                await Task.Delay(TimeSpan.FromSeconds(2), cancellationToken).ConfigureAwait(false);
            }
            catch (CliTimeoutException)
            {
                throw;
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                return CliExitCodes.Interrupted;
            }
            catch
            {
                // 服务端短暂重启或网络抖动：自动重连等待
                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(2), cancellationToken).ConfigureAwait(false);
                }
                catch (OperationCanceledException)
                {
                    return CliExitCodes.Interrupted;
                }
            }
        }

        return CliExitCodes.Interrupted;
    }

    private static void PrintTestWaitText(JsonElement root, string runId)
        => WriteTestWaitText(root, runId, Console.Out);

    internal static void WriteTestWaitText(JsonElement root, string runId, TextWriter output)
    {
        long taskId = GetLong(root, "taskId");
        string status = GetString(root, "status") ?? string.Empty;
        string preset = GetString(root, "verifyPreset") ?? string.Empty;
        string? filter = GetString(root, "filter");
        string? summary = GetString(root, "summary");
        string? errorMessage = GetString(root, "errorMessage");
        string? logFilePath = GetString(root, "logFilePath");
        bool reusable = root.TryGetProperty("reusableForMerge", out JsonElement rEl) && rEl.ValueKind == JsonValueKind.True;

        output.WriteLine($"[AgentBoard] 工单 #{taskId} 托管测试结束（RunId={runId}, Status={status}, Preset={preset}{(string.IsNullOrWhiteSpace(filter) ? string.Empty : $", Filter={filter}")}）");
        if (!string.IsNullOrWhiteSpace(summary))
        {
            output.WriteLine($"[AgentBoard] 摘要：{summary}");
        }

        if (reusable)
        {
            output.WriteLine("[AgentBoard] 该次验证在干净代码树上全部通过，合并队列可直接复用结果。");
        }

        if (!string.IsNullOrWhiteSpace(errorMessage) && !string.Equals(errorMessage, summary, StringComparison.Ordinal))
        {
            output.WriteLine($"[AgentBoard] 错误：{errorMessage}");
        }

        if (!string.IsNullOrWhiteSpace(logFilePath))
        {
            output.WriteLine($"[AgentBoard] 完整日志：{logFilePath}");
        }

        if (root.TryGetProperty("steps", out JsonElement stepsEl) && stepsEl.ValueKind == JsonValueKind.Array && stepsEl.GetArrayLength() > 0)
        {
            output.WriteLine();
            output.WriteLine("## 执行步骤明细");
            foreach (JsonElement step in stepsEl.EnumerateArray())
            {
                string cmd = GetString(step, "command") ?? string.Empty;
                int exitCode = step.TryGetProperty("exitCode", out JsonElement ecEl) && ecEl.TryGetInt32(out int ec) ? ec : -1;
                long durationMs = GetLong(step, "durationMs");
                bool ok = step.TryGetProperty("succeeded", out JsonElement okEl) && okEl.ValueKind == JsonValueKind.True;
                output.WriteLine($"- [{(ok ? "PASS" : "FAIL")}] {cmd}（exit={exitCode}, {durationMs / 1000.0:F1}s）");
                if (!ok)
                {
                    string? snippet = GetString(step, "outputSnippet");
                    if (!string.IsNullOrWhiteSpace(snippet))
                    {
                        output.WriteLine("```text");
                        output.WriteLine(snippet);
                        output.WriteLine("```");
                    }
                }
            }
        }

        if (root.TryGetProperty("diagnostics", out JsonElement diagsEl) &&
            diagsEl.ValueKind == JsonValueKind.Array &&
            diagsEl.GetArrayLength() > 0)
        {
            List<JsonElement> alertDiags = [];
            foreach (JsonElement diag in diagsEl.EnumerateArray())
            {
                if (diag.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                string? severity = GetString(diag, "severity");
                if (string.Equals(severity, "Warning", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(severity, "Error", StringComparison.OrdinalIgnoreCase))
                {
                    alertDiags.Add(diag);
                }
            }

            if (alertDiags.Count > 0)
            {
                output.WriteLine();
                output.WriteLine("## 诊断与性能短板提示");
                foreach (JsonElement diag in alertDiags)
                {
                    string severity = GetString(diag, "severity") ?? "Warning";
                    string code = GetString(diag, "code") ?? "DIAGNOSTIC";
                    string title = GetString(diag, "title") ?? string.Empty;
                    string? message = GetString(diag, "message");
                    string? suggestion = GetString(diag, "suggestion");

                    output.WriteLine($"- [{severity}][{code}] {title}");
                    if (!string.IsNullOrWhiteSpace(message))
                    {
                        output.WriteLine($"  {message}");
                    }

                    if (!string.IsNullOrWhiteSpace(suggestion))
                    {
                        output.WriteLine($"  建议：{suggestion}");
                    }
                }
            }
        }
    }

    private static void PrintCollaborationWaitText(JsonElement root, long callerTaskId)
    {
        string outcome = GetString(root, "outcome") ?? string.Empty;
        string reason = GetString(root, "reason") ?? string.Empty;
        Console.WriteLine($"[AgentBoard] 工单 #{callerTaskId} 协作等待结束（Outcome={outcome}）：{reason}");

        if (root.TryGetProperty("targets", out JsonElement targetsEl) && targetsEl.ValueKind == JsonValueKind.Array && targetsEl.GetArrayLength() > 0)
        {
            Console.WriteLine();
            Console.WriteLine("## 目标工单最新状态");
            foreach (JsonElement target in targetsEl.EnumerateArray())
            {
                long id = GetLong(target, "taskId");
                string title = GetString(target, "title") ?? string.Empty;
                string status = GetString(target, "status") ?? string.Empty;
                string? summary = GetString(target, "completionSummary");
                string? lastError = GetString(target, "lastError");
                Console.WriteLine($"- 工单 #{id}《{title}》[{status}]");
                if (!string.IsNullOrWhiteSpace(summary))
                {
                    Console.WriteLine($"  交付摘要：{summary}");
                }

                if (!string.IsNullOrWhiteSpace(lastError))
                {
                    Console.WriteLine($"  异常说明：{lastError}");
                }
            }
        }

        if (root.TryGetProperty("unreadMessages", out JsonElement msgsEl) && msgsEl.ValueKind == JsonValueKind.Array && msgsEl.GetArrayLength() > 0)
        {
            Console.WriteLine();
            Console.WriteLine("## 未读工单信箱消息");
            foreach (JsonElement msg in msgsEl.EnumerateArray())
            {
                long msgId = GetLong(msg, "id");
                string kind = GetString(msg, "kind") ?? string.Empty;
                string content = GetString(msg, "content") ?? string.Empty;
                Console.WriteLine($"- [消息#{msgId}][{kind}] {(string.IsNullOrWhiteSpace(content) ? "（附带文件/图片）" : content)}");
            }
        }
    }

    private static void PrintMergeWaitText(JsonElement root, long taskId)
    {
        string outcome = GetString(root, "outcome") ?? string.Empty;
        string message = GetString(root, "message") ?? string.Empty;
        string? mergedHash = GetString(root, "mergedCommitHash");
        string? retryPrompt = GetString(root, "retryPrompt");

        Console.WriteLine($"[AgentBoard] 工单 #{taskId} 合并结果通知（Outcome={outcome}）：{message}");
        if (!string.IsNullOrWhiteSpace(mergedHash))
        {
            Console.WriteLine($"[AgentBoard] 主分支合入提交：{mergedHash}");
        }

        if (!string.IsNullOrWhiteSpace(retryPrompt))
        {
            Console.WriteLine();
            Console.WriteLine(retryPrompt);
        }
    }

    private static void PrintDispatchWaitText(JsonElement root, long taskId, string outcome)
    {
        if (string.Equals(outcome, "DISPATCHED", StringComparison.OrdinalIgnoreCase))
        {
            Console.WriteLine($"[AgentBoard] 工单 #{taskId} 前置条件已全部满足，当前会话已被唤醒！");
            string? worktree = GetString(root, "worktreePath");
            string? branch = GetString(root, "branchName");
            if (!string.IsNullOrWhiteSpace(worktree))
            {
                Console.WriteLine(FormatDispatchWorkspaceLine(worktree, branch));
            }

            string? prompt = GetString(root, "prompt");
            if (!string.IsNullOrWhiteSpace(prompt))
            {
                Console.WriteLine();
                Console.WriteLine(prompt);
            }
        }
        else if (string.Equals(outcome, "CANCELLED", StringComparison.OrdinalIgnoreCase))
        {
            Console.WriteLine($"[AgentBoard] 工单 #{taskId} 已撤销：{GetString(root, "reason") ?? "工单已撤销"}");
        }
        else
        {
            Console.WriteLine($"[AgentBoard] 工单 #{taskId} 等待连接已被新连接接管。");
        }
    }

    private static void PrintWorkflowStepWaitText(JsonElement root, string runId, string executionId)
    {
        string outcome = GetString(root, "outcome") ?? string.Empty;
        string runStatus = root.TryGetProperty("runStatus", out JsonElement rsEl) ? rsEl.ToString() : string.Empty;
        string? stepId = GetString(root, "stepId");
        string? nextStepId = GetString(root, "nextStepId");
        string? nextExecId = GetString(root, "nextExecutionId");
        string? verdict = GetString(root, "verdict");
        string? summary = GetString(root, "summary");
        string? error = GetString(root, "error");

        Console.WriteLine($"[AgentBoard] 工作流步骤状态已变更（RunId={runId}, ExecutionId={executionId}, Step={stepId ?? "-"}, Outcome={outcome}, RunStatus={runStatus}）");
        if (!string.IsNullOrWhiteSpace(verdict))
        {
            Console.WriteLine($"[AgentBoard] Verdict：{verdict}");
        }

        if (!string.IsNullOrWhiteSpace(nextStepId))
        {
            Console.WriteLine($"[AgentBoard] 下一节点：{nextStepId}（ExecutionId={nextExecId ?? "-"}）");
        }

        if (!string.IsNullOrWhiteSpace(summary))
        {
            Console.WriteLine($"[AgentBoard] 摘要：{summary}");
        }

        if (!string.IsNullOrWhiteSpace(error) && !string.Equals(error, summary, StringComparison.Ordinal))
        {
            Console.WriteLine($"[AgentBoard] 错误：{error}");
        }
    }

    private static void PrintWorkflowRunWaitText(JsonElement root, string runId)
    {
        string outcome = GetString(root, "outcome") ?? string.Empty;
        string runStatus = root.TryGetProperty("runStatus", out JsonElement rsEl) ? rsEl.ToString() : string.Empty;
        string? dispatchMode = GetString(root, "effectiveDispatchMode");
        string? isolation = GetString(root, "isolationGuarantee");
        string? storageDir = GetString(root, "storageDirPath");
        string? summary = GetString(root, "outcomeSummary");
        string? error = GetString(root, "lastError");
        bool dirtyWarn = root.TryGetProperty("dirtyWorkspaceWarning", out JsonElement dwEl) && dwEl.ValueKind == JsonValueKind.True;

        Console.WriteLine($"[AgentBoard] 委派运行已结束（RunId={runId}, Outcome={outcome}, RunStatus={runStatus}, Mode={dispatchMode ?? "-"}, Isolation={isolation ?? "-"}{(dirtyWarn ? ", DirtyWorkspaceWarning=true" : string.Empty)}）");
        if (!string.IsNullOrWhiteSpace(storageDir))
        {
            Console.WriteLine($"[AgentBoard] 产物目录：{storageDir}");
        }

        if (!string.IsNullOrWhiteSpace(summary))
        {
            Console.WriteLine($"[AgentBoard] 摘要：{summary}");
        }

        if (!string.IsNullOrWhiteSpace(error) && !string.Equals(error, summary, StringComparison.Ordinal))
        {
            Console.WriteLine($"[AgentBoard] 错误：{error}");
        }
    }

    internal static string FormatDispatchWorkspaceLine(string worktree, string? branch)
    {
        return string.IsNullOrWhiteSpace(branch)
            ? $"[AgentBoard] 专属工作区：{worktree}"
            : $"[AgentBoard] 专属 Worktree：{worktree}（分支：{branch.Trim()}）";
    }

    private static string? GetString(JsonElement el, string prop)
    {
        return el.TryGetProperty(prop, out JsonElement val) && val.ValueKind == JsonValueKind.String
            ? val.GetString()
            : null;
    }

    private static long GetLong(JsonElement el, string prop)
    {
        return el.TryGetProperty(prop, out JsonElement val) && val.TryGetInt64(out long n)
            ? n
            : 0;
    }
}
