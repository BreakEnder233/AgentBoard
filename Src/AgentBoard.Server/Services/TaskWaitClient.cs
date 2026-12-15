using System.Text.Json;

namespace AgentBoard.Server.Services;

public static class TaskWaitClient
{
    public static async Task<int> RunAsync(string serverBaseUrl, long taskId, CancellationToken cancellationToken, string? repoId = null)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        string endpoint = AppendRepoQuery($"{normalizedBaseUrl}/api/tasks/{taskId}/wait-dispatch", repoId);
        using HttpClient httpClient = new() { Timeout = Timeout.InfiniteTimeSpan };

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpResponseMessage response = await httpClient.GetAsync(endpoint, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode is System.Net.HttpStatusCode.NotFound or System.Net.HttpStatusCode.Conflict)
                {
                    Console.Error.WriteLine($"工单 #{taskId} 或对应仓库不可用（HTTP {(int)response.StatusCode}）：{body}");
                    return 2;
                }

                if (!response.IsSuccessStatusCode)
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                    continue;
                }

                using JsonDocument doc = JsonDocument.Parse(body);
                JsonElement root = doc.RootElement;
                string outcome = root.TryGetProperty("outcome", out JsonElement outEl) ? (outEl.GetString() ?? string.Empty) : string.Empty;

                if (string.Equals(outcome, "DISPATCHED", StringComparison.OrdinalIgnoreCase))
                {
                    string prompt = root.TryGetProperty("prompt", out JsonElement pEl) ? (pEl.GetString() ?? string.Empty) : string.Empty;
                    string? worktree = root.TryGetProperty("worktreePath", out JsonElement wEl) && wEl.ValueKind == JsonValueKind.String ? wEl.GetString() : null;
                    string? branch = root.TryGetProperty("branchName", out JsonElement bEl) && bEl.ValueKind == JsonValueKind.String ? bEl.GetString() : null;

                    Console.WriteLine($"[AgentBoard] 工单 #{taskId} 前置条件已全部满足，当前会话已被唤醒并正式激活！");
                    if (!string.IsNullOrWhiteSpace(worktree))
                    {
                        Console.WriteLine($"[AgentBoard] 专属 Worktree：{worktree}（分支：{branch}）");
                    }
                    Console.WriteLine();
                    Console.WriteLine(prompt);
                    return 0;
                }

                if (string.Equals(outcome, "CANCELLED", StringComparison.OrdinalIgnoreCase))
                {
                    string reason = root.TryGetProperty("reason", out JsonElement rEl) ? (rEl.GetString() ?? "工单已撤销") : "工单已撤销";
                    Console.WriteLine($"[AgentBoard] 工单 #{taskId} 已撤销，无需继续执行：{reason}");
                    return 0;
                }

                if (string.Equals(outcome, "REPLACED", StringComparison.OrdinalIgnoreCase))
                {
                    Console.WriteLine($"[AgentBoard] 工单 #{taskId} 已由新的等待连接接管，本等待进程退出。");
                    return 0;
                }

                await Task.Delay(TimeSpan.FromSeconds(2), cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                return 0;
            }
            catch
            {
                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                }
                catch (OperationCanceledException)
                {
                    return 0;
                }
            }
        }

        return 0;
    }

    public static async Task<int> RunCollaborationWaitAsync(string serverBaseUrl, long callerTaskId, CancellationToken cancellationToken, string? repoId = null)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        string endpoint = AppendRepoQuery($"{normalizedBaseUrl}/api/tasks/{callerTaskId}/wait-collaboration", repoId);
        using HttpClient httpClient = new() { Timeout = Timeout.InfiniteTimeSpan };

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpResponseMessage response = await httpClient.GetAsync(endpoint, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode is System.Net.HttpStatusCode.NotFound or System.Net.HttpStatusCode.Conflict)
                {
                    Console.Error.WriteLine($"工单 #{callerTaskId} 或对应仓库不可用（HTTP {(int)response.StatusCode}）：{body}");
                    return 2;
                }

                if (!response.IsSuccessStatusCode)
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                    continue;
                }

                using JsonDocument doc = JsonDocument.Parse(body);
                JsonElement root = doc.RootElement;
                string outcome = root.TryGetProperty("outcome", out JsonElement outEl) ? (outEl.GetString() ?? string.Empty) : string.Empty;
                string reason = root.TryGetProperty("reason", out JsonElement rEl) ? (rEl.GetString() ?? string.Empty) : string.Empty;

                Console.WriteLine($"[AgentBoard] 工单 #{callerTaskId} 协作等待结束（Outcome={outcome}）：{reason}");

                if (root.TryGetProperty("targets", out JsonElement targetsEl) && targetsEl.ValueKind == JsonValueKind.Array && targetsEl.GetArrayLength() > 0)
                {
                    Console.WriteLine();
                    Console.WriteLine("## 目标工单最新状态");
                    foreach (JsonElement target in targetsEl.EnumerateArray())
                    {
                        long id = target.TryGetProperty("taskId", out JsonElement idEl) ? idEl.GetInt64() : 0;
                        string title = target.TryGetProperty("title", out JsonElement tEl) ? (tEl.GetString() ?? string.Empty) : string.Empty;
                        string status = target.TryGetProperty("status", out JsonElement sEl) ? (sEl.GetString() ?? string.Empty) : string.Empty;
                        string? branch = target.TryGetProperty("branchName", out JsonElement brEl) && brEl.ValueKind == JsonValueKind.String ? brEl.GetString() : null;
                        string? mergedHash = target.TryGetProperty("mergedCommitHash", out JsonElement mhEl) && mhEl.ValueKind == JsonValueKind.String ? mhEl.GetString() : null;
                        string? deliveredHash = target.TryGetProperty("deliveredBranchHash", out JsonElement dhEl) && dhEl.ValueKind == JsonValueKind.String ? dhEl.GetString() : null;
                        string? summary = target.TryGetProperty("completionSummary", out JsonElement csEl) && csEl.ValueKind == JsonValueKind.String ? csEl.GetString() : null;
                        string? lastError = target.TryGetProperty("lastError", out JsonElement leEl) && leEl.ValueKind == JsonValueKind.String ? leEl.GetString() : null;

                        string commitPart = !string.IsNullOrWhiteSpace(mergedHash)
                            ? $"合入主干：{mergedHash[..Math.Min(12, mergedHash.Length)]}"
                            : !string.IsNullOrWhiteSpace(deliveredHash)
                                ? $"分支交付：{branch}@{deliveredHash[..Math.Min(12, deliveredHash.Length)]}"
                                : "无提交";
                        Console.WriteLine($"- 工单 #{id}《{title}》[{status}]（{commitPart}）");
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
                    Console.WriteLine("## 未读工单信箱消息（已自动吐出）");
                    foreach (JsonElement msg in msgsEl.EnumerateArray())
                    {
                        long msgId = msg.TryGetProperty("id", out JsonElement midEl) ? midEl.GetInt64() : 0;
                        string role = msg.TryGetProperty("senderRole", out JsonElement roleEl) ? (roleEl.GetString() ?? string.Empty) : string.Empty;
                        string kind = msg.TryGetProperty("kind", out JsonElement kindEl) ? (kindEl.GetString() ?? string.Empty) : string.Empty;
                        string content = msg.TryGetProperty("content", out JsonElement contentEl) ? (contentEl.GetString() ?? string.Empty) : string.Empty;
                        string fromTask = msg.TryGetProperty("fromTaskId", out JsonElement ftEl) && ftEl.ValueKind == JsonValueKind.Number
                            ? $"来自工单 #{ftEl.GetInt64()}"
                            : role;
                        string displayContent = string.IsNullOrWhiteSpace(content) ? "（附带文件/图片）" : content;
                        Console.WriteLine($"- [消息#{msgId}][{kind}][{fromTask}] {displayContent}");
                        if (msg.TryGetProperty("attachments", out JsonElement attsEl) && attsEl.ValueKind == JsonValueKind.Array && attsEl.GetArrayLength() > 0)
                        {
                            foreach (JsonElement att in attsEl.EnumerateArray())
                            {
                                string fileName = att.TryGetProperty("fileName", out JsonElement fnEl) ? (fnEl.GetString() ?? "attachment") : "attachment";
                                string storagePath = att.TryGetProperty("storagePath", out JsonElement spEl) ? (spEl.GetString() ?? string.Empty) : string.Empty;
                                bool isImg = att.TryGetProperty("isImage", out JsonElement imgEl) && imgEl.ValueKind == JsonValueKind.True;
                                string kindLabel = isImg ? "图片" : "文件";
                                Console.WriteLine($"  - 附件[{kindLabel}] {fileName} -> {storagePath}（可直接用文件读取工具查看）");
                            }
                        }
                    }
                }

                return 0;
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                return 0;
            }
            catch
            {
                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                }
                catch (OperationCanceledException)
                {
                    return 0;
                }
            }
        }

        return 0;
    }

    public static async Task<int> RunMergeWaitAsync(string serverBaseUrl, long taskId, CancellationToken cancellationToken, string? repoId = null)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        string endpoint = AppendRepoQuery($"{normalizedBaseUrl}/api/tasks/{taskId}/wait-merge", repoId);
        using HttpClient httpClient = new() { Timeout = Timeout.InfiniteTimeSpan };

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpResponseMessage response = await httpClient.GetAsync(endpoint, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode is System.Net.HttpStatusCode.NotFound or System.Net.HttpStatusCode.Conflict)
                {
                    Console.Error.WriteLine($"工单 #{taskId} 或对应仓库不可用（HTTP {(int)response.StatusCode}）：{body}");
                    return 2;
                }

                if (!response.IsSuccessStatusCode)
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                    continue;
                }

                using JsonDocument doc = JsonDocument.Parse(body);
                JsonElement root = doc.RootElement;
                string outcome = root.TryGetProperty("outcome", out JsonElement outEl) ? (outEl.GetString() ?? string.Empty) : string.Empty;
                string message = root.TryGetProperty("message", out JsonElement msgEl) ? (msgEl.GetString() ?? string.Empty) : string.Empty;
                string? mergedHash = root.TryGetProperty("mergedCommitHash", out JsonElement hashEl) && hashEl.ValueKind == JsonValueKind.String
                    ? hashEl.GetString()
                    : null;
                string? retryPrompt = root.TryGetProperty("retryPrompt", out JsonElement retryEl) && retryEl.ValueKind == JsonValueKind.String
                    ? retryEl.GetString()
                    : null;

                Console.WriteLine($"[AgentBoard] 工单 #{taskId} 合并结果通知（Outcome={outcome}）：{message}");
                if (!string.IsNullOrWhiteSpace(mergedHash))
                {
                    Console.WriteLine($"[AgentBoard] 主分支合入提交：{mergedHash}");
                }

                if (string.Equals(outcome, "MERGED", StringComparison.OrdinalIgnoreCase))
                {
                    Console.WriteLine("[AgentBoard] 该工单已正式合入主分支并标记完成，请向用户简明汇报合入结果并结束任务。");
                    return 0;
                }

                if (!string.IsNullOrWhiteSpace(retryPrompt))
                {
                    Console.WriteLine();
                    Console.WriteLine(retryPrompt);
                }

                return 0;
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                return 0;
            }
            catch
            {
                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                }
                catch (OperationCanceledException)
                {
                    return 0;
                }
            }
        }

        return 0;
    }

    public static async Task<int> RunTestWaitAsync(string serverBaseUrl, string runId, CancellationToken cancellationToken, string? repoId = null)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        string endpoint = AppendRepoQuery($"{normalizedBaseUrl}/api/tests/{Uri.EscapeDataString(runId)}/wait", repoId);
        using HttpClient httpClient = new() { Timeout = Timeout.InfiniteTimeSpan };

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpResponseMessage response = await httpClient.GetAsync(endpoint, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode is System.Net.HttpStatusCode.NotFound or System.Net.HttpStatusCode.Conflict)
                {
                    Console.Error.WriteLine($"找不到托管测试运行记录 {runId} 或对应仓库不可用（HTTP {(int)response.StatusCode}）：{body}");
                    return 2;
                }

                if (!response.IsSuccessStatusCode)
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                    continue;
                }

                using JsonDocument doc = JsonDocument.Parse(body);
                JsonElement root = doc.RootElement;
                long taskId = root.TryGetProperty("taskId", out JsonElement tidEl) ? tidEl.GetInt64() : 0;
                string status = root.TryGetProperty("status", out JsonElement stEl) ? (stEl.GetString() ?? string.Empty) : string.Empty;
                string preset = root.TryGetProperty("verifyPreset", out JsonElement prEl) ? (prEl.GetString() ?? string.Empty) : string.Empty;
                string? filter = root.TryGetProperty("filter", out JsonElement flEl) && flEl.ValueKind == JsonValueKind.String ? flEl.GetString() : null;
                string? summary = root.TryGetProperty("summary", out JsonElement sumEl) && sumEl.ValueKind == JsonValueKind.String ? sumEl.GetString() : null;
                string? errorMessage = root.TryGetProperty("errorMessage", out JsonElement errEl) && errEl.ValueKind == JsonValueKind.String ? errEl.GetString() : null;
                string? logFilePath = root.TryGetProperty("logFilePath", out JsonElement logEl) && logEl.ValueKind == JsonValueKind.String ? logEl.GetString() : null;
                bool reusable = root.TryGetProperty("reusableForMerge", out JsonElement rEl) && rEl.ValueKind == JsonValueKind.True;

                Console.WriteLine($"[AgentBoard] 工单 #{taskId} 托管测试结束（RunId={runId}, Status={status}, Preset={preset}{(string.IsNullOrWhiteSpace(filter) ? string.Empty : $", Filter={filter}")}）");
                if (!string.IsNullOrWhiteSpace(summary))
                {
                    Console.WriteLine($"[AgentBoard] 摘要：{summary}");
                }
                if (reusable)
                {
                    Console.WriteLine("[AgentBoard] 该次验证在干净代码树上全部通过，若直接提交合并且变基到主干无代码文件冲突，合并队列将直接复用本次结果跳过重复验证。");
                }
                if (!string.IsNullOrWhiteSpace(errorMessage) && !string.Equals(errorMessage, summary, StringComparison.Ordinal))
                {
                    Console.WriteLine($"[AgentBoard] 错误：{errorMessage}");
                }
                if (!string.IsNullOrWhiteSpace(logFilePath))
                {
                    Console.WriteLine($"[AgentBoard] 完整日志：{logFilePath}");
                }

                if (root.TryGetProperty("profile", out JsonElement profEl) && profEl.ValueKind == JsonValueKind.Object)
                {
                    int totalCases = profEl.TryGetProperty("totalCases", out JsonElement tcEl) ? tcEl.GetInt32() : 0;
                    double effPar = profEl.TryGetProperty("effectiveParallelism", out JsonElement epEl) ? epEl.GetDouble() : 0;
                    double effRatio = profEl.TryGetProperty("parallelismEfficiencyRatio", out JsonElement erEl) ? erEl.GetDouble() : 0;
                    if (totalCases > 0)
                    {
                        string topSuiteText = string.Empty;
                        if (profEl.TryGetProperty("topSlowSuites", out JsonElement topArr) && topArr.ValueKind == JsonValueKind.Array && topArr.GetArrayLength() > 0)
                        {
                            JsonElement top0 = topArr[0];
                            string sk = top0.TryGetProperty("suiteKey", out JsonElement skEl) ? (skEl.GetString() ?? string.Empty) : string.Empty;
                            long ld = top0.TryGetProperty("latestDurationMs", out JsonElement ldEl) ? ldEl.GetInt64() : 0;
                            if (!string.IsNullOrWhiteSpace(sk))
                            {
                                topSuiteText = $" | Top1慢测: {sk} ({ld / 1000.0:F1}s)";
                            }
                        }

                        Console.WriteLine($"[Profile] 用例={totalCases} | 有效并行度={effPar:F2}x (效率 {effRatio * 100:F0}%){topSuiteText}");
                    }
                }

                if (root.TryGetProperty("diagnostics", out JsonElement diagArr) && diagArr.ValueKind == JsonValueKind.Array && diagArr.GetArrayLength() > 0)
                {
                    foreach (JsonElement diag in diagArr.EnumerateArray())
                    {
                        string severity = diag.TryGetProperty("severity", out JsonElement svEl) ? (svEl.GetString() ?? "Info") : "Info";
                        string code = diag.TryGetProperty("code", out JsonElement cdEl) ? (cdEl.GetString() ?? string.Empty) : string.Empty;
                        string title = diag.TryGetProperty("title", out JsonElement ttEl) ? (ttEl.GetString() ?? string.Empty) : string.Empty;
                        string? suggestion = diag.TryGetProperty("suggestion", out JsonElement sgEl) && sgEl.ValueKind == JsonValueKind.String ? sgEl.GetString() : null;
                        Console.WriteLine($"[Diagnostic:{severity}:{code}] {title}{(string.IsNullOrWhiteSpace(suggestion) ? string.Empty : $" -> {suggestion}")}");
                    }
                }

                if (root.TryGetProperty("steps", out JsonElement stepsEl) && stepsEl.ValueKind == JsonValueKind.Array && stepsEl.GetArrayLength() > 0)
                {
                    Console.WriteLine();
                    Console.WriteLine("## 执行步骤明细");
                    foreach (JsonElement step in stepsEl.EnumerateArray())
                    {
                        string cmd = step.TryGetProperty("command", out JsonElement cEl) ? (cEl.GetString() ?? string.Empty) : string.Empty;
                        int exitCode = step.TryGetProperty("exitCode", out JsonElement ecEl) ? ecEl.GetInt32() : -1;
                        long durationMs = step.TryGetProperty("durationMs", out JsonElement durEl) ? durEl.GetInt64() : 0;
                        bool ok = step.TryGetProperty("succeeded", out JsonElement okEl) && okEl.ValueKind == JsonValueKind.True;
                        Console.WriteLine($"- [{(ok ? "PASS" : "FAIL")}] {cmd}（exit={exitCode}, {durationMs / 1000.0:F1}s）");
                        if (!ok && step.TryGetProperty("outputSnippet", out JsonElement outEl) && outEl.ValueKind == JsonValueKind.String)
                        {
                            string snippet = outEl.GetString() ?? string.Empty;
                            if (!string.IsNullOrWhiteSpace(snippet))
                            {
                                Console.WriteLine("```text");
                                Console.WriteLine(snippet);
                                Console.WriteLine("```");
                            }
                        }
                    }
                }

                return 0;
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                return 0;
            }
            catch
            {
                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                }
                catch (OperationCanceledException)
                {
                    return 0;
                }
            }
        }

        return 0;
    }

    public static async Task<int> RunWorkflowStepWaitAsync(
        string serverBaseUrl,
        string runId,
        string executionId,
        CancellationToken cancellationToken,
        string? repoId = null)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        string endpoint = AppendRepoQuery(
            $"{normalizedBaseUrl}/api/workflows/runs/{Uri.EscapeDataString(runId)}/executions/{Uri.EscapeDataString(executionId)}/wait",
            repoId);
        using HttpClient httpClient = new() { Timeout = Timeout.InfiniteTimeSpan };

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpResponseMessage response = await httpClient.GetAsync(endpoint, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode is System.Net.HttpStatusCode.NotFound or System.Net.HttpStatusCode.BadRequest or System.Net.HttpStatusCode.Conflict)
                {
                    Console.Error.WriteLine($"找不到工作流步骤执行记录 {runId}/{executionId} 或仓库不可用（HTTP {(int)response.StatusCode}）：{body}");
                    return 2;
                }

                if (!response.IsSuccessStatusCode)
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                    continue;
                }

                using JsonDocument doc = JsonDocument.Parse(body);
                JsonElement root = doc.RootElement;
                string outcome = root.TryGetProperty("outcome", out JsonElement outEl) ? (outEl.GetString() ?? string.Empty) : string.Empty;
                string runStatus = root.TryGetProperty("runStatus", out JsonElement rsEl) ? rsEl.ToString() : string.Empty;
                string? stepId = root.TryGetProperty("stepId", out JsonElement sidEl) && sidEl.ValueKind == JsonValueKind.String ? sidEl.GetString() : null;
                string? nextStepId = root.TryGetProperty("nextStepId", out JsonElement nsEl) && nsEl.ValueKind == JsonValueKind.String ? nsEl.GetString() : null;
                string? nextExecId = root.TryGetProperty("nextExecutionId", out JsonElement neEl) && neEl.ValueKind == JsonValueKind.String ? neEl.GetString() : null;
                string? verdict = root.TryGetProperty("verdict", out JsonElement vEl) && vEl.ValueKind == JsonValueKind.String ? vEl.GetString() : null;
                string? summary = root.TryGetProperty("summary", out JsonElement sumEl) && sumEl.ValueKind == JsonValueKind.String ? sumEl.GetString() : null;
                string? error = root.TryGetProperty("error", out JsonElement errEl) && errEl.ValueKind == JsonValueKind.String ? errEl.GetString() : null;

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

                return 0;
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                return 0;
            }
            catch
            {
                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken).ConfigureAwait(false);
                }
                catch (OperationCanceledException)
                {
                    return 0;
                }
            }
        }

        return 0;
    }

    private static string AppendRepoQuery(string endpoint, string? repoId)
    {
        if (string.IsNullOrWhiteSpace(repoId))
        {
            return endpoint;
        }

        string separator = endpoint.Contains('?', StringComparison.Ordinal) ? "&" : "?";
        return $"{endpoint}{separator}repo={Uri.EscapeDataString(repoId.Trim())}";
    }
}
