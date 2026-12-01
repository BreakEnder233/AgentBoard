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
                // 主服务重启或短暂抖动时自动重连等待。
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
