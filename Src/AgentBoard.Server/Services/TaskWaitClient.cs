using System.Text.Json;

namespace AgentBoard.Server.Services;

public static class TaskWaitClient
{
    public static async Task<int> RunAsync(string serverBaseUrl, long taskId, CancellationToken cancellationToken)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        string endpoint = $"{normalizedBaseUrl}/api/tasks/{taskId}/wait-dispatch";
        using HttpClient httpClient = new() { Timeout = Timeout.InfiniteTimeSpan };

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpResponseMessage response = await httpClient.GetAsync(endpoint, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode == System.Net.HttpStatusCode.NotFound)
                {
                    Console.Error.WriteLine($"找不到工单 #{taskId}：{body}");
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

    public static async Task<int> RunCollaborationWaitAsync(string serverBaseUrl, long callerTaskId, CancellationToken cancellationToken)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        string endpoint = $"{normalizedBaseUrl}/api/tasks/{callerTaskId}/wait-collaboration";
        using HttpClient httpClient = new() { Timeout = Timeout.InfiniteTimeSpan };

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpResponseMessage response = await httpClient.GetAsync(endpoint, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode == System.Net.HttpStatusCode.NotFound)
                {
                    Console.Error.WriteLine($"找不到工单 #{callerTaskId}：{body}");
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
                        Console.WriteLine($"- [消息#{msgId}][{kind}][{fromTask}] {content}");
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

    public static async Task<int> RunMergeWaitAsync(string serverBaseUrl, long taskId, CancellationToken cancellationToken)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        string endpoint = $"{normalizedBaseUrl}/api/tasks/{taskId}/wait-merge";
        using HttpClient httpClient = new() { Timeout = Timeout.InfiniteTimeSpan };

        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                using HttpResponseMessage response = await httpClient.GetAsync(endpoint, cancellationToken).ConfigureAwait(false);
                string body = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);

                if (response.StatusCode == System.Net.HttpStatusCode.NotFound)
                {
                    Console.Error.WriteLine($"找不到工单 #{taskId}：{body}");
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
}
