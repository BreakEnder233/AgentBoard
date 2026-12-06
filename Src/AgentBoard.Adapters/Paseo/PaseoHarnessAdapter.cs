using System.Globalization;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Paseo;

public sealed class PaseoHarnessAdapter : IHarnessAdapter
{
    private readonly IPaseoCliRunner _cliRunner;
    private readonly PaseoModelResolver _modelResolver;
    private readonly string _fallbackWorkingDir;
    private readonly object _probeLock = new();
    private DaemonProbeSnapshot? _cachedProbe;

    public PaseoHarnessAdapter(IPaseoCliRunner cliRunner, string fallbackWorkingDir)
    {
        _cliRunner = cliRunner;
        _modelResolver = new PaseoModelResolver(cliRunner);
        _fallbackWorkingDir = fallbackWorkingDir;
    }

    public string Name => AdapterConsts.ADAPTER_PASEO;

    public bool IsAvailable
    {
        get
        {
            if (!_cliRunner.IsCliInstalled)
            {
                return false;
            }

            DaemonProbeSnapshot probe = ProbeDaemon();
            return probe.IsReady;
        }
    }

    public string StatusSummary
    {
        get
        {
            if (!_cliRunner.IsCliInstalled)
            {
                return "未找到 paseo CLI（请安装 Paseo Desktop 或将 paseo 加入 PATH）";
            }

            DaemonProbeSnapshot probe = ProbeDaemon();
            return probe.Summary;
        }
    }

    public IReadOnlyList<AdapterModelOption> GetBuiltInModels() => _modelResolver.GetBuiltInModels();

    public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled)
        {
            throw new InvalidOperationException("未找到 paseo CLI，无法通过 Paseo 拉起会话。");
        }

        // 统一归入主仓库对应的 Paseo 工作区/项目，避免每个 pool-* worktree 目录在 Paseo 中生成杂散项目。
        string repoWorkingDir = _fallbackWorkingDir;
        string? existingWorkspaceId = await TryResolveWorkspaceIdAsync(repoWorkingDir, cancellationToken).ConfigureAwait(false);
        (string provider, string model) = PaseoModelResolver.ResolveProviderAndModel(request.Task.Model);

        bool useDeferredPromptFile = !_cliRunner.SupportsDirectMultiLineArgs &&
            (request.Prompt.Length > AdapterConsts.PASEO_CMD_PROMPT_SAFE_LENGTH ||
             request.Prompt.Contains('\n', StringComparison.Ordinal) ||
             request.Prompt.Contains('\r', StringComparison.Ordinal));

        string initialPrompt = useDeferredPromptFile
            ? $"工单 #{request.Task.Id}（{request.SessionTitle}）已启动，请等待并严格执行紧随其后的完整任务指令。"
            : request.Prompt;

        List<string> args =
        [
            "run",
            "--no-wait",
            "--json",
            "--provider", provider,
            "--model", model,
            "--mode", AdapterConsts.PASEO_DEFAULT_MODE,
            "--title", request.SessionTitle
        ];

        if (!string.IsNullOrWhiteSpace(existingWorkspaceId))
        {
            args.Add("--workspace");
            args.Add(existingWorkspaceId);
        }
        else
        {
            args.Add("--cwd");
            args.Add(repoWorkingDir);
        }

        args.Add("--label");
        args.Add($"{AdapterConsts.PASEO_SOURCE_LABEL_KEY}={AdapterConsts.PASEO_SOURCE_LABEL_VALUE}");
        args.Add("--label");
        args.Add($"{AdapterConsts.PASEO_TASK_LABEL_KEY}={request.Task.Id}");

        foreach (string tag in request.Tags.Where(static t => !string.IsNullOrWhiteSpace(t)).Distinct(StringComparer.OrdinalIgnoreCase))
        {
            args.Add("--label");
            args.Add($"tag={tag.Trim()}");
        }

        args.Add(initialPrompt);

        PaseoCliResult runResult = await _cliRunner.RunAsync(args, repoWorkingDir, cancellationToken).ConfigureAwait(false);
        if (!runResult.IsSuccess)
        {
            string errDetail = ExtractCliErrorMessage(runResult);
            throw new InvalidOperationException($"通过 Paseo 拉起会话失败：{errDetail}");
        }

        string? agentId = ExtractAgentId(runResult.StdOut);
        if (string.IsNullOrWhiteSpace(agentId))
        {
            throw new InvalidOperationException($"paseo run 未返回有效的 agent id。原始输出：{runResult.StdOut}");
        }

        if (useDeferredPromptFile)
        {
            await SendPromptViaTempFileAsync(agentId, request.Prompt, repoWorkingDir, cancellationToken).ConfigureAwait(false);
        }

        return new AdapterLaunchResult
        {
            SessionId = agentId,
            SessionTitle = request.SessionTitle,
            OpenHint = BuildSessionOpenHint(agentId)
        };
    }

    public async Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(sessionId))
        {
            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Unknown,
                OpenHint = BuildSessionOpenHint(sessionId)
            };
        }

        PaseoCliResult result = await _cliRunner
            .RunAsync(["inspect", sessionId, "--json"], workingDirectory: null, cancellationToken)
            .ConfigureAwait(false);

        if (!result.IsSuccess)
        {
            string? errorCode = TryExtractErrorCode(result);
            if (IsNotFoundErrorCode(errorCode) ||
                result.StdErr.Contains("not found", StringComparison.OrdinalIgnoreCase) ||
                result.StdOut.Contains("not found", StringComparison.OrdinalIgnoreCase))
            {
                return new AdapterSessionStatus
                {
                    RunState = Enum_SessionRunState.NotFound,
                    OpenHint = BuildSessionOpenHint(sessionId)
                };
            }

            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Unknown,
                Summary = ExtractCliErrorMessage(result),
                OpenHint = BuildSessionOpenHint(sessionId)
            };
        }

        return ParseInspectStatus(sessionId, result.StdOut);
    }

    public async Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        PaseoCliResult result = await _cliRunner
            .RunAsync(["stop", sessionId, "--json"], workingDirectory: null, cancellationToken)
            .ConfigureAwait(false);
        return result.IsSuccess;
    }

    public async Task<bool> ArchiveSessionAsync(string sessionId, bool archived, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(sessionId) || !archived)
        {
            return false;
        }

        PaseoCliResult result = await _cliRunner
            .RunAsync(["archive", sessionId, "--force", "--json"], workingDirectory: null, cancellationToken)
            .ConfigureAwait(false);
        return result.IsSuccess;
    }

    public async Task<IReadOnlyList<string>> ListTaskSessionIdsAsync(long taskId, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || taskId <= 0)
        {
            return [];
        }

        PaseoCliResult result = await _cliRunner
            .RunAsync(
                ["ls", "--global", "--all", "--label", $"{AdapterConsts.PASEO_TASK_LABEL_KEY}={taskId}", "--json"],
                workingDirectory: null,
                cancellationToken)
            .ConfigureAwait(false);

        if (!result.IsSuccess || string.IsNullOrWhiteSpace(result.StdOut))
        {
            return [];
        }

        return ParseAgentIdList(result.StdOut);
    }

    public async Task<bool> MarkSessionMergedAsync(
        string sessionId,
        long taskId,
        string? currentTitle,
        string mergedCommitHash,
        CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        string baseTitle = string.IsNullOrWhiteSpace(currentTitle) ? $"[#{taskId}]" : currentTitle.Trim();
        string mergedTitle = baseTitle.StartsWith(AdapterConsts.MERGED_TITLE_PREFIX, StringComparison.Ordinal)
            ? baseTitle
            : $"{AdapterConsts.MERGED_TITLE_PREFIX}{baseTitle}";

        string shortHash = string.IsNullOrWhiteSpace(mergedCommitHash)
            ? "merged"
            : mergedCommitHash[..Math.Min(8, mergedCommitHash.Length)];

        PaseoCliResult result = await _cliRunner
            .RunAsync(
                [
                    "agent", "update", sessionId,
                    "--name", mergedTitle,
                    "--label", $"{AdapterConsts.PASEO_MERGED_LABEL_KEY}={shortHash}",
                    "--json"
                ],
                workingDirectory: null,
                cancellationToken)
            .ConfigureAwait(false);
        return result.IsSuccess;
    }

    public string BuildSessionOpenHint(string sessionId) =>
        string.IsNullOrWhiteSpace(sessionId) ? "paseo ls" : $"paseo agent open {sessionId}";

    private async Task<string?> TryResolveWorkspaceIdAsync(string repoWorkingDir, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(repoWorkingDir))
        {
            return null;
        }

        try
        {
            PaseoCliResult result = await _cliRunner
                .RunAsync(["workspace", "ls", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!result.IsSuccess || string.IsNullOrWhiteSpace(result.StdOut))
            {
                return null;
            }

            return TryMatchWorkspaceIdByCwd(result.StdOut, repoWorkingDir);
        }
        catch
        {
            return null;
        }
    }

    internal static string? TryMatchWorkspaceIdByCwd(string json, string targetPath)
    {
        if (string.IsNullOrWhiteSpace(json) || string.IsNullOrWhiteSpace(targetPath))
        {
            return null;
        }

        string normalizedTarget = NormalizePathForCompare(targetPath);
        try
        {
            using JsonDocument doc = JsonDocument.Parse(json);
            JsonElement arrayEl = doc.RootElement;
            if (arrayEl.ValueKind == JsonValueKind.Object &&
                arrayEl.TryGetProperty("workspaces", out JsonElement nested))
            {
                arrayEl = nested;
            }

            if (arrayEl.ValueKind != JsonValueKind.Array)
            {
                return null;
            }

            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                if (item.TryGetProperty("background", out JsonElement bgEl) && bgEl.ValueKind == JsonValueKind.True)
                {
                    continue;
                }

                string? cwd = TryGetString(item, "cwd") ?? TryGetString(item, "path");
                string? workspaceId = TryGetString(item, "workspaceId") ?? TryGetString(item, "id");
                if (string.IsNullOrWhiteSpace(cwd) || string.IsNullOrWhiteSpace(workspaceId))
                {
                    continue;
                }

                if (string.Equals(NormalizePathForCompare(cwd), normalizedTarget, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
                {
                    return workspaceId.Trim();
                }
            }
        }
        catch
        {
            // 忽略解析异常，回退 --cwd 启动。
        }

        return null;
    }

    private static string NormalizePathForCompare(string path)
    {
        try
        {
            return Path.GetFullPath(path).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        }
        catch
        {
            return path.Trim().TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        }
    }

    private async Task SendPromptViaTempFileAsync(
        string agentId,
        string prompt,
        string workingDir,
        CancellationToken cancellationToken)
    {
        string tempFile = Path.Combine(Path.GetTempPath(), $"agentboard-paseo-prompt-{Guid.NewGuid():N}.txt");
        try
        {
            await File.WriteAllTextAsync(tempFile, prompt, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false), cancellationToken).ConfigureAwait(false);
            PaseoCliResult sendResult = await _cliRunner
                .RunAsync(
                    ["send", agentId, "--no-wait", "--behavior", "queue", "--prompt-file", tempFile, "--json"],
                    workingDir,
                    cancellationToken)
                .ConfigureAwait(false);

            if (!sendResult.IsSuccess)
            {
                throw new InvalidOperationException($"Paseo 会话 {agentId} 已创建，但投递完整任务指令失败：{ExtractCliErrorMessage(sendResult)}");
            }
        }
        finally
        {
            try
            {
                if (File.Exists(tempFile))
                {
                    File.Delete(tempFile);
                }
            }
            catch
            {
                // 忽略临时文件清理异常。
            }
        }
    }

    private DaemonProbeSnapshot ProbeDaemon()
    {
        lock (_probeLock)
        {
            if (_cachedProbe is not null &&
                (DateTimeOffset.UtcNow - _cachedProbe.CheckedAtUtc).TotalSeconds < AdapterConsts.PASEO_DAEMON_PROBE_CACHE_SECONDS)
            {
                return _cachedProbe;
            }
        }

        DaemonProbeSnapshot snapshot = ExecuteDaemonProbe();
        lock (_probeLock)
        {
            _cachedProbe = snapshot;
        }
        return snapshot;
    }

    private DaemonProbeSnapshot ExecuteDaemonProbe()
    {
        try
        {
            PaseoCliResult result = _cliRunner
                .RunAsync(["daemon", "status", "--json"], workingDirectory: null, CancellationToken.None)
                .GetAwaiter()
                .GetResult();

            if (!result.IsSuccess || string.IsNullOrWhiteSpace(result.StdOut))
            {
                return new DaemonProbeSnapshot(false, $"Paseo 守护进程不可用：{ExtractCliErrorMessage(result)}", DateTimeOffset.UtcNow);
            }

            using JsonDocument doc = JsonDocument.Parse(result.StdOut);
            JsonElement root = doc.RootElement;
            string? localDaemon = TryGetString(root, "localDaemon");
            string? connectedDaemon = TryGetString(root, "connectedDaemon");
            string? listen = TryGetString(root, "listen");
            string? configuredListen = TryGetString(root, "configuredListen");
            string? hostname = TryGetString(root, "hostname");

            bool ready = string.Equals(localDaemon, "ready", StringComparison.OrdinalIgnoreCase)
                || string.Equals(localDaemon, "running", StringComparison.OrdinalIgnoreCase)
                || string.Equals(connectedDaemon, "ready", StringComparison.OrdinalIgnoreCase)
                || !string.IsNullOrWhiteSpace(listen);

            string summary = ready
                ? $"已连接 Paseo（{listen ?? configuredListen ?? hostname ?? "local"}，默认提供商：{AdapterConsts.PASEO_DEFAULT_PROVIDER}）"
                : $"Paseo 守护进程未就绪（localDaemon={localDaemon ?? "unknown"}，请启动 Paseo Desktop 或运行 paseo daemon start）";

            return new DaemonProbeSnapshot(ready, summary, DateTimeOffset.UtcNow);
        }
        catch (Exception ex)
        {
            return new DaemonProbeSnapshot(false, $"检测 Paseo 状态失败：{ex.Message}", DateTimeOffset.UtcNow);
        }
    }

    private AdapterSessionStatus ParseInspectStatus(string sessionId, string json)
    {
        try
        {
            using JsonDocument doc = JsonDocument.Parse(string.IsNullOrWhiteSpace(json) ? "{}" : json);
            JsonElement root = doc.RootElement;
            if (root.TryGetProperty("agent", out JsonElement nested) && nested.ValueKind == JsonValueKind.Object)
            {
                root = nested;
            }

            string? status = TryGetString(root, "status") ?? TryGetString(root, "state");
            bool isArchived = root.TryGetProperty("archived", out JsonElement archivedEl) && archivedEl.ValueKind == JsonValueKind.True;
            string? title = TryGetString(root, "title") ?? TryGetString(root, "name");
            DateTimeOffset? updatedAt = TryParseTimestamp(TryGetString(root, "updatedAt") ?? TryGetString(root, "lastActivityAt"));

            Enum_SessionRunState runState = isArchived ? Enum_SessionRunState.Exited : MapAgentStatus(status);
            return new AdapterSessionStatus
            {
                RunState = runState,
                Title = title,
                Summary = status,
                OpenHint = BuildSessionOpenHint(sessionId),
                UpdateTimeUtc = updatedAt
            };
        }
        catch
        {
            return new AdapterSessionStatus
            {
                RunState = Enum_SessionRunState.Unknown,
                OpenHint = BuildSessionOpenHint(sessionId)
            };
        }
    }

    internal static Enum_SessionRunState MapAgentStatus(string? rawStatus)
    {
        if (string.IsNullOrWhiteSpace(rawStatus))
        {
            return Enum_SessionRunState.Unknown;
        }

        return rawStatus.Trim().ToLowerInvariant() switch
        {
            "running" or "working" or "busy" or "starting" or "pending" or "initializing" or "active" => Enum_SessionRunState.Running,
            "idle" or "ready" or "waiting" or "awaiting_permission" or "permission" => Enum_SessionRunState.Idle,
            "cancelling" or "stopping" or "interrupting" => Enum_SessionRunState.Cancelling,
            "archived" or "closed" or "exited" or "stopped" or "completed" or "error" or "failed" => Enum_SessionRunState.Exited,
            _ => Enum_SessionRunState.Unknown
        };
    }

    internal static string? ExtractAgentId(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return null;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(json);
            JsonElement root = doc.RootElement;
            string? direct = TryGetString(root, "agentId") ?? TryGetString(root, "id");
            if (!string.IsNullOrWhiteSpace(direct))
            {
                return direct.Trim();
            }

            if (root.TryGetProperty("agent", out JsonElement agentEl) && agentEl.ValueKind == JsonValueKind.Object)
            {
                return (TryGetString(agentEl, "agentId") ?? TryGetString(agentEl, "id"))?.Trim();
            }
        }
        catch
        {
            // 非 JSON 时忽略。
        }

        return null;
    }

    internal static IReadOnlyList<string> ParseAgentIdList(string json)
    {
        List<string> ids = [];
        try
        {
            using JsonDocument doc = JsonDocument.Parse(json);
            JsonElement arrayEl = doc.RootElement;
            if (arrayEl.ValueKind == JsonValueKind.Object &&
                arrayEl.TryGetProperty("agents", out JsonElement nested))
            {
                arrayEl = nested;
            }

            if (arrayEl.ValueKind != JsonValueKind.Array)
            {
                return ids;
            }

            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                string? id = TryGetString(item, "id") ?? TryGetString(item, "agentId");
                if (!string.IsNullOrWhiteSpace(id))
                {
                    ids.Add(id.Trim());
                }
            }
        }
        catch
        {
            // 忽略解析异常。
        }

        return ids;
    }

    private static string? TryExtractErrorCode(PaseoCliResult result)
    {
        string payload = !string.IsNullOrWhiteSpace(result.StdErr) ? result.StdErr : result.StdOut;
        if (string.IsNullOrWhiteSpace(payload))
        {
            return null;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(payload);
            if (doc.RootElement.TryGetProperty("error", out JsonElement errEl) &&
                errEl.ValueKind == JsonValueKind.Object)
            {
                return TryGetString(errEl, "code");
            }
        }
        catch
        {
            // 非 JSON 错误输出。
        }

        return null;
    }

    private static string ExtractCliErrorMessage(PaseoCliResult result)
    {
        string payload = !string.IsNullOrWhiteSpace(result.StdErr) ? result.StdErr : result.StdOut;
        if (string.IsNullOrWhiteSpace(payload))
        {
            return $"exit={result.ExitCode}";
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(payload);
            if (doc.RootElement.TryGetProperty("error", out JsonElement errEl) &&
                errEl.ValueKind == JsonValueKind.Object)
            {
                string? code = TryGetString(errEl, "code");
                string? message = TryGetString(errEl, "message");
                if (!string.IsNullOrWhiteSpace(message))
                {
                    return string.IsNullOrWhiteSpace(code) ? message : $"[{code}] {message}";
                }
            }
        }
        catch
        {
            // 非 JSON 时直接返回原文本。
        }

        return payload.Length > 300 ? payload[..300] + "..." : payload;
    }

    private static bool IsNotFoundErrorCode(string? errorCode)
    {
        if (string.IsNullOrWhiteSpace(errorCode))
        {
            return false;
        }

        return errorCode.Contains("NOT_FOUND", StringComparison.OrdinalIgnoreCase);
    }

    private static DateTimeOffset? TryParseTimestamp(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return null;
        }

        return DateTimeOffset.TryParse(value, CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal, out DateTimeOffset parsed)
            ? parsed.ToUniversalTime()
            : null;
    }

    private static string? TryGetString(JsonElement element, string propertyName)
    {
        return element.TryGetProperty(propertyName, out JsonElement value) && value.ValueKind == JsonValueKind.String
            ? value.GetString()
            : null;
    }

    private sealed record DaemonProbeSnapshot(bool IsReady, string Summary, DateTimeOffset CheckedAtUtc);
}
