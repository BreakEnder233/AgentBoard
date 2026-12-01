using System.Diagnostics;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Server.Constants;

namespace AgentBoard.Server.Mcp;

public static class McpStdioBridge
{
    public static async Task<int> RunAsync(
        string serverBaseUrl,
        bool autoStartServer,
        string? autoStartRepoPath,
        CancellationToken cancellationToken)
    {
        string normalizedBaseUrl = serverBaseUrl.TrimEnd('/');
        using HttpClient httpClient = new() { Timeout = TimeSpan.FromSeconds(120) };

        if (autoStartServer)
        {
            await EnsureServerRunningAsync(httpClient, normalizedBaseUrl, autoStartRepoPath, cancellationToken).ConfigureAwait(false);
        }

        bool handshakeDone = await TrySyncAntigravityHandshakeAsync(httpClient, normalizedBaseUrl, cancellationToken).ConfigureAwait(false);

        using StreamReader stdin = new(Console.OpenStandardInput(), Encoding.UTF8);
        await using StreamWriter stdout = new(Console.OpenStandardOutput(), new UTF8Encoding(encoderShouldEmitUTF8Identifier: false))
        {
            AutoFlush = true
        };

        while (!cancellationToken.IsCancellationRequested)
        {
            string? line = await stdin.ReadLineAsync(cancellationToken).ConfigureAwait(false);
            if (line is null)
            {
                break;
            }

            if (string.IsNullOrWhiteSpace(line))
            {
                continue;
            }

            if (autoStartServer && !await IsServerAliveAsync(httpClient, normalizedBaseUrl, cancellationToken).ConfigureAwait(false))
            {
                await EnsureServerRunningAsync(httpClient, normalizedBaseUrl, autoStartRepoPath, cancellationToken).ConfigureAwait(false);
                handshakeDone = false;
            }

            if (!handshakeDone)
            {
                handshakeDone = await TrySyncAntigravityHandshakeAsync(httpClient, normalizedBaseUrl, cancellationToken).ConfigureAwait(false);
            }

            string? responseLine = await ForwardJsonRpcAsync(httpClient, normalizedBaseUrl, line, cancellationToken).ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(responseLine))
            {
                await stdout.WriteLineAsync(responseLine.AsMemory(), cancellationToken).ConfigureAwait(false);
            }
        }

        return 0;
    }

    private static async Task EnsureServerRunningAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        string? repoPath,
        CancellationToken cancellationToken)
    {
        if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
        {
            return;
        }

        Uri uri = new(serverBaseUrl);
        string entryDll = typeof(McpStdioBridge).Assembly.Location;
        if (string.IsNullOrWhiteSpace(entryDll) || !File.Exists(entryDll))
        {
            return;
        }

        List<string> args =
        [
            QuoteArg(entryDll),
            "--daemon",
            "--host",
            uri.Host,
            "--port",
            uri.Port.ToString()
        ];
        if (!string.IsNullOrWhiteSpace(repoPath))
        {
            args.Add("--repo");
            args.Add(QuoteArg(repoPath));
        }

        ProcessStartInfo startInfo;
        if (OperatingSystem.IsWindows())
        {
            // UseShellExecute=true + Hidden 确保后台服务不继承 MCP 的 stdin/stdout 管道。
            startInfo = new ProcessStartInfo
            {
                FileName = "dotnet",
                Arguments = string.Join(' ', args),
                UseShellExecute = true,
                WindowStyle = ProcessWindowStyle.Hidden
            };
        }
        else
        {
            startInfo = new ProcessStartInfo
            {
                FileName = "dotnet",
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardInput = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            startInfo.ArgumentList.Add(entryDll);
            startInfo.ArgumentList.Add("--daemon");
            startInfo.ArgumentList.Add("--host");
            startInfo.ArgumentList.Add(uri.Host);
            startInfo.ArgumentList.Add("--port");
            startInfo.ArgumentList.Add(uri.Port.ToString());
            if (!string.IsNullOrWhiteSpace(repoPath))
            {
                startInfo.ArgumentList.Add("--repo");
                startInfo.ArgumentList.Add(repoPath);
            }
        }

        try
        {
            Process.Start(startInfo);
        }
        catch
        {
            return;
        }

        for (int attempt = 0; attempt < 32 && !cancellationToken.IsCancellationRequested; attempt++)
        {
            await Task.Delay(250, cancellationToken).ConfigureAwait(false);
            if (await IsServerAliveAsync(httpClient, serverBaseUrl, cancellationToken).ConfigureAwait(false))
            {
                return;
            }
        }
    }

    private static async Task<bool> IsServerAliveAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        CancellationToken cancellationToken)
    {
        try
        {
            using CancellationTokenSource quickCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            quickCts.CancelAfter(TimeSpan.FromSeconds(2));
            using HttpResponseMessage response = await httpClient.GetAsync($"{serverBaseUrl}/api/board", quickCts.Token).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                return false;
            }

            string body = await response.Content.ReadAsStringAsync(quickCts.Token).ConfigureAwait(false);
            return body.Contains("\"snapshot\"", StringComparison.Ordinal);
        }
        catch
        {
            return false;
        }
    }

    private static async Task<bool> TrySyncAntigravityHandshakeAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        CancellationToken cancellationToken)
    {
        string? lsAddress = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_LS_ADDRESS);
        string? csrfToken = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_CSRF_TOKEN);
        string? projectId = Environment.GetEnvironmentVariable(AdapterConsts.ENV_ANTIGRAVITY_PROJECT_ID);

        if (string.IsNullOrWhiteSpace(lsAddress) || string.IsNullOrWhiteSpace(csrfToken))
        {
            return true;
        }

        try
        {
            string json = JsonSerializer.Serialize(new
            {
                lsAddress,
                csrfToken,
                projectId
            });
            using StringContent content = new(json, Encoding.UTF8, "application/json");
            using HttpResponseMessage response = await httpClient.PostAsync(
                $"{serverBaseUrl}{ServerConsts.ROUTE_ANTIGRAVITY_HANDSHAKE}",
                content,
                cancellationToken).ConfigureAwait(false);
            return response.IsSuccessStatusCode;
        }
        catch
        {
            return false;
        }
    }

    private static async Task<string?> ForwardJsonRpcAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        string requestJson,
        CancellationToken cancellationToken)
    {
        try
        {
            using StringContent content = new(requestJson, Encoding.UTF8, "application/json");
            using HttpResponseMessage response = await httpClient.PostAsync(
                $"{serverBaseUrl}{ServerConsts.ROUTE_MCP}",
                content,
                cancellationToken).ConfigureAwait(false);

            if (response.StatusCode == System.Net.HttpStatusCode.Accepted)
            {
                return null;
            }

            return await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        }
        catch (Exception ex)
        {
            object? requestId = TryExtractRequestId(requestJson);
            if (requestId is null)
            {
                return null;
            }

            return JsonSerializer.Serialize(new
            {
                jsonrpc = "2.0",
                id = requestId,
                error = new
                {
                    code = -32000,
                    message = $"无法连接到 AgentBoard 主服务（{serverBaseUrl}）：{ex.Message}。请确认 AgentBoard.Server 已启动。"
                }
            });
        }
    }

    private static string QuoteArg(string value)
    {
        return value.Contains(' ') ? $"\"{value}\"" : value;
    }

    private static object? TryExtractRequestId(string requestJson)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(requestJson);
            if (!doc.RootElement.TryGetProperty("id", out JsonElement idEl))
            {
                return null;
            }

            return idEl.ValueKind switch
            {
                JsonValueKind.Number when idEl.TryGetInt64(out long n) => n,
                JsonValueKind.String => idEl.GetString(),
                _ => null
            };
        }
        catch
        {
            return null;
        }
    }
}
