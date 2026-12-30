using System.Globalization;
using System.Net;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using AgentBoard.Protocol;

namespace AgentBoard.Cli;

internal sealed record CliInvokeCallResult(
    int ExitCode,
    int HttpStatusCode,
    CliInvokeResponse? Response,
    string RawBody,
    string? BootId);

internal sealed class BoardApiClient : IDisposable
{
    internal static readonly TimeSpan DefaultRequestTimeout = TimeSpan.FromSeconds(120);
    internal static readonly TimeSpan ParentAuditRequestTimeout = TimeSpan.FromMinutes(30);
    internal static readonly TimeSpan SubmitRequestTimeout = TimeSpan.FromMinutes(15);

    private readonly HttpClient _httpClient;
    private readonly ResolvedCliContext _context;

    public BoardApiClient(ResolvedCliContext context)
    {
        _context = context;
        _httpClient = new HttpClient
        {
            Timeout = Timeout.InfiniteTimeSpan
        };
    }

    public HttpClient HttpClient => _httpClient;

    internal static TimeSpan ResolveToolRequestTimeout(string toolName, JsonObject? args)
    {
        if (string.Equals(toolName, "board_manage_governance", StringComparison.OrdinalIgnoreCase) &&
            args is not null &&
            args.TryGetPropertyValue("action", out JsonNode? actionNode))
        {
            string? action = actionNode?.GetValue<string>()?.Trim();
            if (string.Equals(action, "run_parent_audit", StringComparison.OrdinalIgnoreCase))
            {
                return ParentAuditRequestTimeout;
            }
        }

        if (string.Equals(toolName, "board_submit_for_merge", StringComparison.OrdinalIgnoreCase))
        {
            return SubmitRequestTimeout;
        }

        return DefaultRequestTimeout;
    }

    public async Task<CliInvokeCallResult> InvokeToolAsync(
        string toolName,
        JsonObject? args,
        CancellationToken cancellationToken,
        string? repoOverride = null,
        long? taskIdOverride = null,
        TimeSpan? timeoutOverride = null,
        string? orchestratorTokenOverride = null,
        string? runIdHint = null)
    {
        CliInvokeRequest payload = new()
        {
            Tool = toolName,
            Args = args is not null && args.Count > 0 ? CliJson.ToJsonElement(args) : null,
            RepoId = ResolvedCliContext.FirstNonEmpty(repoOverride, _context.RepoId),
            TaskId = taskIdOverride is > 0 ? taskIdOverride : _context.TaskId,
            IfRevision = _context.IfRevision,
            IdempotencyKey = _context.IdempotencyKey,
            Brief = _context.Brief ? true : null
        };
        string requestBody = CliJson.Serialize(payload, CliProtocolJsonContext.Default.CliInvokeRequest, pretty: false);
        TimeSpan effectiveTimeout = timeoutOverride ?? ResolveToolRequestTimeout(toolName, args);

        using HttpResponseMessage response = await SendWithAutoStartAsync(
            () =>
            {
                HttpRequestMessage req = _context.BuildContextRequest(
                    HttpMethod.Post,
                    ProtocolConsts.ROUTE_CLI_INVOKE,
                    repoOverride,
                    taskIdOverride,
                    orchestratorTokenOverride: orchestratorTokenOverride,
                    runIdHint: runIdHint);
                req.Content = new StringContent(requestBody, Encoding.UTF8, "application/json");
                return req;
            },
            cancellationToken,
            effectiveTimeout).ConfigureAwait(false);

        string rawBody = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        string? bootId = AntigravityEnvSync.TryReadBootIdHeader(response);

        // 稳态 0 额外 RTT 静默顺带同步 Antigravity 环境变量
        await AntigravityEnvSync
            .TryPiggybackSyncAsync(_httpClient, _context, bootId, cancellationToken)
            .ConfigureAwait(false);

        CliInvokeResponse? parsed = null;
        if (!string.IsNullOrWhiteSpace(rawBody))
        {
            try
            {
                parsed = JsonSerializer.Deserialize(rawBody, CliProtocolJsonContext.Default.CliInvokeResponse);
            }
            catch
            {
                // 服务端异常时可能返回非标准错误体
            }
        }

        int statusCode = (int)response.StatusCode;
        int exitCode = parsed is not null && parsed.Ok && statusCode is >= 200 and < 300
            ? CliExitCodes.Success
            : CliExitCodes.FromHttpStatusAndErrorCode(statusCode, parsed?.Error?.Code);

        if (exitCode == CliExitCodes.Success && parsed is not null)
        {
            TryCacheOrchestratorTokenFromResponse(parsed, repoOverride, taskIdOverride);
        }

        return new CliInvokeCallResult(exitCode, statusCode, parsed, rawBody, bootId);
    }

    public async Task<CliInvokeCallResult> RetryChildTaskAsync(
        long taskId,
        long fromTaskId,
        string reason,
        string? retryMode,
        CancellationToken cancellationToken,
        string? repoOverride = null)
    {
        CliRetryTaskRequest payload = new()
        {
            FromTaskId = fromTaskId,
            Reason = reason,
            RepoId = ResolvedCliContext.FirstNonEmpty(repoOverride, _context.RepoId),
            RetryMode = string.IsNullOrWhiteSpace(retryMode) ? null : retryMode.Trim(),
            IfRevision = _context.IfRevision
        };
        string requestBody = CliJson.Serialize(payload, CliProtocolJsonContext.Default.CliRetryTaskRequest, pretty: false);
        string route = $"{ProtocolConsts.ROUTE_CLI_TASKS_PREFIX}/{taskId}/retry";

        using HttpResponseMessage response = await SendWithAutoStartAsync(
            () =>
            {
                HttpRequestMessage req = _context.BuildContextRequest(
                    HttpMethod.Post,
                    route,
                    repoOverride,
                    taskIdOverride: taskId);
                req.Content = new StringContent(requestBody, Encoding.UTF8, "application/json");
                return req;
            },
            cancellationToken).ConfigureAwait(false);

        string rawBody = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        string? bootId = AntigravityEnvSync.TryReadBootIdHeader(response);

        await AntigravityEnvSync
            .TryPiggybackSyncAsync(_httpClient, _context, bootId, cancellationToken)
            .ConfigureAwait(false);

        CliInvokeResponse? parsed = null;
        if (!string.IsNullOrWhiteSpace(rawBody))
        {
            try
            {
                parsed = JsonSerializer.Deserialize(rawBody, CliProtocolJsonContext.Default.CliInvokeResponse);
            }
            catch
            {
                // 非标准错误体
            }
        }

        int statusCode = (int)response.StatusCode;
        int exitCode = parsed is not null && parsed.Ok && statusCode is >= 200 and < 300
            ? CliExitCodes.Success
            : CliExitCodes.FromHttpStatusAndErrorCode(statusCode, parsed?.Error?.Code);

        return new CliInvokeCallResult(exitCode, statusCode, parsed, rawBody, bootId);
    }

    public async Task<CliInvokeCallResult> StartWorkflowDelegationAsync(
        CliWorkflowDelegateRequest payload,
        CancellationToken cancellationToken,
        string? repoOverride = null)
    {
        string requestBody = CliJson.Serialize(payload, CliProtocolJsonContext.Default.CliWorkflowDelegateRequest, pretty: false);
        using HttpResponseMessage response = await SendWithAutoStartAsync(
            () =>
            {
                HttpRequestMessage req = _context.BuildContextRequest(
                    HttpMethod.Post,
                    ProtocolConsts.ROUTE_CLI_WF_DELEGATIONS,
                    repoOverride);
                req.Content = new StringContent(requestBody, Encoding.UTF8, "application/json");
                return req;
            },
            cancellationToken).ConfigureAwait(false);

        return await ParseCliEnvelopeResponseAsync(response, cancellationToken).ConfigureAwait(false);
    }

    public async Task<CliInvokeCallResult> ListWorkflowDelegationsAsync(
        bool activeOnly,
        string? status,
        string? rootRunId,
        int? limit,
        int? offset,
        CancellationToken cancellationToken)
    {
        List<KeyValuePair<string, string>> query = [];
        if (activeOnly)
        {
            query.Add(new KeyValuePair<string, string>("activeOnly", "true"));
        }
        if (!string.IsNullOrWhiteSpace(status))
        {
            query.Add(new KeyValuePair<string, string>("status", status.Trim()));
        }
        if (!string.IsNullOrWhiteSpace(rootRunId))
        {
            query.Add(new KeyValuePair<string, string>("rootRunId", rootRunId.Trim()));
        }
        if (limit.HasValue)
        {
            query.Add(new KeyValuePair<string, string>("limit", limit.Value.ToString(CultureInfo.InvariantCulture)));
        }
        if (offset.HasValue)
        {
            query.Add(new KeyValuePair<string, string>("offset", offset.Value.ToString(CultureInfo.InvariantCulture)));
        }

        using HttpResponseMessage response = await SendWithAutoStartAsync(
            () => _context.BuildContextRequest(
                HttpMethod.Get,
                ProtocolConsts.ROUTE_CLI_WF_DELEGATIONS,
                extraQuery: query),
            cancellationToken).ConfigureAwait(false);

        return await ParseCliEnvelopeResponseAsync(response, cancellationToken).ConfigureAwait(false);
    }

    public async Task<CliInvokeCallResult> CancelWorkflowDelegationAsync(
        string runId,
        string? reason,
        CancellationToken cancellationToken)
    {
        CliWorkflowDelegateCancelRequest payload = new()
        {
            Reason = string.IsNullOrWhiteSpace(reason) ? null : reason.Trim()
        };
        string requestBody = CliJson.Serialize(payload, CliProtocolJsonContext.Default.CliWorkflowDelegateCancelRequest, pretty: false);
        string route = $"{ProtocolConsts.ROUTE_CLI_WF_DELEGATIONS}/{Uri.EscapeDataString(runId.Trim())}/cancel";

        using HttpResponseMessage response = await SendWithAutoStartAsync(
            () =>
            {
                HttpRequestMessage req = _context.BuildContextRequest(HttpMethod.Post, route);
                req.Content = new StringContent(requestBody, Encoding.UTF8, "application/json");
                return req;
            },
            cancellationToken).ConfigureAwait(false);

        return await ParseCliEnvelopeResponseAsync(response, cancellationToken).ConfigureAwait(false);
    }

    private async Task<CliInvokeCallResult> ParseCliEnvelopeResponseAsync(
        HttpResponseMessage response,
        CancellationToken cancellationToken)
    {
        string rawBody = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        string? bootId = AntigravityEnvSync.TryReadBootIdHeader(response);

        await AntigravityEnvSync
            .TryPiggybackSyncAsync(_httpClient, _context, bootId, cancellationToken)
            .ConfigureAwait(false);

        CliInvokeResponse? parsed = null;
        if (!string.IsNullOrWhiteSpace(rawBody))
        {
            try
            {
                parsed = JsonSerializer.Deserialize(rawBody, CliProtocolJsonContext.Default.CliInvokeResponse);
            }
            catch
            {
                // 非标准错误体
            }
        }

        int statusCode = (int)response.StatusCode;
        int exitCode = parsed is not null && parsed.Ok && statusCode is >= 200 and < 300
            ? CliExitCodes.Success
            : CliExitCodes.FromHttpStatusAndErrorCode(statusCode, parsed?.Error?.Code);

        if (exitCode == CliExitCodes.Success && parsed is not null)
        {
            TryCacheOrchestratorTokenFromResponse(parsed, repoOverride: null, taskIdOverride: null);
        }

        return new CliInvokeCallResult(exitCode, statusCode, parsed, rawBody, bootId);
    }

    private void TryCacheOrchestratorTokenFromResponse(
        CliInvokeResponse response,
        string? repoOverride,
        long? taskIdOverride)
    {
        if (response.Data is not JsonElement dataEl || dataEl.ValueKind != JsonValueKind.Object)
        {
            return;
        }

        if (!dataEl.TryGetProperty("orchestratorToken", out JsonElement tokEl)
            || tokEl.ValueKind != JsonValueKind.String)
        {
            return;
        }

        string? token = tokEl.GetString();
        if (string.IsNullOrWhiteSpace(token))
        {
            return;
        }

        long? taskId = taskIdOverride;
        if (taskId is null or <= 0)
        {
            if (dataEl.TryGetProperty("id", out JsonElement idEl)
                && idEl.ValueKind == JsonValueKind.Number
                && idEl.TryGetInt64(out long id)
                && id > 0)
            {
                taskId = id;
            }
            else if (dataEl.TryGetProperty("taskId", out JsonElement tidEl)
                && tidEl.ValueKind == JsonValueKind.Number
                && tidEl.TryGetInt64(out long tid)
                && tid > 0)
            {
                taskId = tid;
            }
            else if (dataEl.TryGetProperty("tasks", out JsonElement tasksEl) && tasksEl.ValueKind == JsonValueKind.Array)
            {
                foreach (JsonElement firstTask in tasksEl.EnumerateArray())
                {
                    if (firstTask.ValueKind == JsonValueKind.Object
                        && firstTask.TryGetProperty("id", out JsonElement ftId)
                        && ftId.ValueKind == JsonValueKind.Number
                        && ftId.TryGetInt64(out long parsedFirstId)
                        && parsedFirstId > 0)
                    {
                        taskId = parsedFirstId;
                        break;
                    }
                }
            }
        }

        string? runId = null;
        if (dataEl.TryGetProperty("runId", out JsonElement runIdEl) && runIdEl.ValueKind == JsonValueKind.String)
        {
            runId = runIdEl.GetString();
        }

        string? repoId = ResolvedCliContext.FirstNonEmpty(response.Meta?.RepoId, repoOverride, _context.RepoId);
        _context.SaveOrchestratorToken(token, repoId, taskId, runId);
    }

    public async Task<(int ExitCode, string RawBody, int StatusCode)> GetSystemStatusAsync(CancellationToken cancellationToken)
    {
        using HttpResponseMessage response = await SendWithAutoStartAsync(
            () => _context.BuildContextRequest(HttpMethod.Get, ProtocolConsts.ROUTE_SYSTEM_STATUS),
            cancellationToken).ConfigureAwait(false);

        string rawBody = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        string? bootId = AntigravityEnvSync.TryReadBootIdHeader(response);
        if (string.IsNullOrWhiteSpace(bootId) && !string.IsNullOrWhiteSpace(rawBody))
        {
            try
            {
                SystemStatusLiteDto? dto = JsonSerializer.Deserialize(rawBody, CliProtocolJsonContext.Default.SystemStatusLiteDto);
                bootId = dto?.BootId;
            }
            catch { }
        }

        await AntigravityEnvSync
            .TryPiggybackSyncAsync(_httpClient, _context, bootId, cancellationToken)
            .ConfigureAwait(false);

        int statusCode = (int)response.StatusCode;
        int exitCode = response.IsSuccessStatusCode
            ? CliExitCodes.Success
            : CliExitCodes.FromHttpStatusAndErrorCode(statusCode);
        return (exitCode, rawBody, statusCode);
    }

    /// <summary>
    /// 流式 multipart/form-data 上传大附件到 POST /api/attachments。
    /// </summary>
    public async Task<(int ExitCode, string RawBody, int StatusCode)> UploadAttachmentMultipartAsync(
        string localFilePath,
        long? taskId,
        long? messageId,
        string? caption,
        string? relativePath,
        bool overwrite,
        string? mimeType,
        CancellationToken cancellationToken)
    {
        string fullPath = Path.GetFullPath(localFilePath);
        if (!File.Exists(fullPath))
        {
            throw new CliUsageException($"待上传文件不存在：{fullPath}");
        }

        string fileName = Path.GetFileName(fullPath);
        string contentType = string.IsNullOrWhiteSpace(mimeType) ? GuessMimeType(fileName) : mimeType.Trim();
        if (!MediaTypeHeaderValue.TryParse(contentType, out MediaTypeHeaderValue? parsedMediaType))
        {
            throw new CliUsageException($"--mime-type 格式无效：{contentType}");
        }

        using HttpResponseMessage response = await SendWithAutoStartAsync(
            () =>
            {
                MultipartFormDataContent form = new();
                FileStream fs = new(fullPath, FileMode.Open, FileAccess.Read, FileShare.Read, bufferSize: 64 * 1024, useAsync: true);
                StreamContent fileContent = new(fs);
                fileContent.Headers.ContentType = new MediaTypeHeaderValue(parsedMediaType.MediaType!);
                form.Add(fileContent, "file", fileName);

                long? effectiveTaskId = taskId is > 0 ? taskId : _context.TaskId;
                if (effectiveTaskId is > 0)
                {
                    form.Add(new StringContent(effectiveTaskId.Value.ToString(CultureInfo.InvariantCulture)), "taskId");
                }

                if (messageId is > 0)
                {
                    form.Add(new StringContent(messageId.Value.ToString(CultureInfo.InvariantCulture)), "messageId");
                }

                if (!string.IsNullOrWhiteSpace(caption))
                {
                    form.Add(new StringContent(caption, Encoding.UTF8), "caption");
                }

                if (!string.IsNullOrWhiteSpace(relativePath))
                {
                    form.Add(new StringContent(relativePath, Encoding.UTF8), "relativePath");
                }

                if (overwrite)
                {
                    form.Add(new StringContent("true"), "overwrite");
                }

                HttpRequestMessage req = _context.BuildContextRequest(
                    HttpMethod.Post,
                    ProtocolConsts.ROUTE_ATTACHMENTS,
                    taskIdOverride: effectiveTaskId);
                req.Content = form;
                return req;
            },
            cancellationToken).ConfigureAwait(false);

        string rawBody = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
        string? bootId = AntigravityEnvSync.TryReadBootIdHeader(response);
        await AntigravityEnvSync
            .TryPiggybackSyncAsync(_httpClient, _context, bootId, cancellationToken)
            .ConfigureAwait(false);

        int statusCode = (int)response.StatusCode;
        int exitCode = response.IsSuccessStatusCode
            ? CliExitCodes.Success
            : CliExitCodes.FromHttpStatusAndErrorCode(statusCode);
        return (exitCode, rawBody, statusCode);
    }

    /// <summary>
    /// 流式下载附件 GET /api/attachments/{attachmentId}?download=true。
    /// </summary>
    public async Task<(int ExitCode, int StatusCode, string? SavedPath, long BytesWritten, string? ErrorBody)> DownloadAttachmentAsync(
        string attachmentId,
        string? outputPath,
        CancellationToken cancellationToken)
    {
        string route = $"{ProtocolConsts.ROUTE_ATTACHMENTS}/{Uri.EscapeDataString(attachmentId)}";
        using HttpResponseMessage response = await SendWithAutoStartAsync(
            () => _context.BuildContextRequest(
                HttpMethod.Get,
                route,
                extraQuery: [new KeyValuePair<string, string>("download", "true")]),
            cancellationToken).ConfigureAwait(false);

        int statusCode = (int)response.StatusCode;
        if (!response.IsSuccessStatusCode)
        {
            string err = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
            return (CliExitCodes.FromHttpStatusAndErrorCode(statusCode), statusCode, null, 0, err);
        }

        string? bootId = AntigravityEnvSync.TryReadBootIdHeader(response);
        await AntigravityEnvSync
            .TryPiggybackSyncAsync(_httpClient, _context, bootId, cancellationToken)
            .ConfigureAwait(false);

        if (!string.IsNullOrWhiteSpace(outputPath))
        {
            string fullOut = Path.GetFullPath(outputPath);
            string? dir = Path.GetDirectoryName(fullOut);
            if (!string.IsNullOrWhiteSpace(dir))
            {
                Directory.CreateDirectory(dir);
            }

            await using Stream src = await response.Content.ReadAsStreamAsync(cancellationToken).ConfigureAwait(false);
            await using FileStream dst = new(fullOut, FileMode.Create, FileAccess.Write, FileShare.None, bufferSize: 64 * 1024, useAsync: true);
            await src.CopyToAsync(dst, cancellationToken).ConfigureAwait(false);
            return (CliExitCodes.Success, statusCode, fullOut, dst.Length, null);
        }

        await using Stream stream = await response.Content.ReadAsStreamAsync(cancellationToken).ConfigureAwait(false);
        await using Stream stdout = Console.OpenStandardOutput();
        await stream.CopyToAsync(stdout, cancellationToken).ConfigureAwait(false);
        await stdout.FlushAsync(cancellationToken).ConfigureAwait(false);
        return (CliExitCodes.Success, statusCode, null, 0, null);
    }

    private async Task<HttpResponseMessage> SendWithAutoStartAsync(
        Func<HttpRequestMessage> requestFactory,
        CancellationToken cancellationToken,
        TimeSpan? requestTimeout = null)
    {
        TimeSpan effectiveTimeout = requestTimeout ?? DefaultRequestTimeout;
        using CancellationTokenSource? timeoutCts = effectiveTimeout == Timeout.InfiniteTimeSpan
            ? null
            : CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        if (timeoutCts is not null)
        {
            timeoutCts.CancelAfter(effectiveTimeout);
        }

        CancellationToken effectiveCt = timeoutCts?.Token ?? cancellationToken;

        // 乐观直连优先：仅在连接拒绝/网络不可达时触发 --auto-start
        try
        {
            using HttpRequestMessage firstReq = requestFactory();
            return await _httpClient.SendAsync(firstReq, HttpCompletionOption.ResponseHeadersRead, effectiveCt).ConfigureAwait(false);
        }
        catch (OperationCanceledException ex) when (!cancellationToken.IsCancellationRequested)
        {
            throw new CliTimeoutException(
                $"等待 AgentBoard 服务端响应超时（>{(int)effectiveTimeout.TotalSeconds}s，URL={_context.ServerBaseUrl}）。",
                ex);
        }
        catch (HttpRequestException ex) when (IsConnectionFailure(ex))
        {
            if (!_context.AutoStartEnabled)
            {
                throw new CliUnreachableException($"无法连接 AgentBoard 服务端（{_context.ServerBaseUrl}）：{ex.Message}", ex);
            }

            bool started = await ServerAutoStarter
                .EnsureServerRunningAsync(_httpClient, _context.ServerBaseUrl, _context.UserHomeDirectory, effectiveCt)
                .ConfigureAwait(false);
            if (!started)
            {
                throw new CliUnreachableException($"AgentBoard 服务端不可达（{_context.ServerBaseUrl}），自动拉起失败或正处于停机/更新避让期。", ex);
            }

            try
            {
                using HttpRequestMessage retryReq = requestFactory();
                return await _httpClient.SendAsync(retryReq, HttpCompletionOption.ResponseHeadersRead, effectiveCt).ConfigureAwait(false);
            }
            catch (OperationCanceledException retryCancelEx) when (!cancellationToken.IsCancellationRequested)
            {
                throw new CliTimeoutException(
                    $"等待 AgentBoard 服务端响应超时（>{(int)effectiveTimeout.TotalSeconds}s，URL={_context.ServerBaseUrl}）。",
                    retryCancelEx);
            }
            catch (HttpRequestException retryEx)
            {
                throw new CliUnreachableException($"自动拉起后仍无法连接 AgentBoard 服务端（{_context.ServerBaseUrl}）：{retryEx.Message}", retryEx);
            }
        }
    }

    private static bool IsConnectionFailure(HttpRequestException ex)
    {
        return ex.StatusCode is null || ex.StatusCode == HttpStatusCode.ServiceUnavailable;
    }

    private static string GuessMimeType(string fileName)
    {
        string ext = Path.GetExtension(fileName).ToLowerInvariant();
        return ext switch
        {
            ".png" => "image/png",
            ".jpg" or ".jpeg" => "image/jpeg",
            ".gif" => "image/gif",
            ".webp" => "image/webp",
            ".svg" => "image/svg+xml",
            ".md" => "text/markdown",
            ".txt" or ".log" => "text/plain",
            ".json" => "application/json",
            ".yaml" or ".yml" => "application/yaml",
            ".pdf" => "application/pdf",
            ".zip" => "application/zip",
            _ => "application/octet-stream"
        };
    }

    public void Dispose()
    {
        _httpClient.Dispose();
    }
}
