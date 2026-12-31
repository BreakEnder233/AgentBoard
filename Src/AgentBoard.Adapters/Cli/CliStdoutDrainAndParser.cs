using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using AgentBoard.Adapters.Models;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Adapters.Cli;

/// <summary>
/// 托管 CLI 子进程 stdout/stderr 流式排空、原生会话 ID（如 Codex <c>thread_id</c>）提取、
/// 用量快照缓存与最后输出缓存。
/// <para>
/// 严格保证在 stdout/stderr 读至 EOF、解析完用量与原生会话 ID 并触发退出回调前绝不释放 <see cref="Process"/> 句柄。
/// </para>
/// </summary>
internal sealed class CliStdoutDrainAndParser
{
    private const int MAX_CLI_STDOUT_CAPTURE_BYTES = 32 * 1024;
    private const int MAX_CLI_USAGE_CACHE_ENTRIES = 500;
    private const int MAX_CAPTURED_LINE_CHARS = 512 * 1024;
    private const int MAX_CLI_LAST_OUTPUT_CHARS = 16384;

    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private static readonly Regex NativeSessionIdTextRegex = new(
        @"(?:^|[\s|\[\(\{,])(?:session\s*id|thread[_\s]*id)\s*[:=]\s*[""']?([A-Za-z0-9._-]{6,128})[""']?",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private readonly string _adapterName;
    private readonly bool _captureNativeSessionIdFromOutput;
    private readonly ILogger _logger;

    private readonly ConcurrentDictionary<string, AdapterSessionUsage> _sessionUsage = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, string> _sessionLastOutput = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, (long Generation, Task DrainTask)> _stdoutDrainTasks = new(StringComparer.Ordinal);
    private readonly ConcurrentDictionary<string, long> _sessionDrainGenerations = new(StringComparer.Ordinal);

    public CliStdoutDrainAndParser(
        string adapterName,
        bool captureNativeSessionIdFromOutput,
        ILogger logger)
    {
        _adapterName = adapterName;
        _captureNativeSessionIdFromOutput = captureNativeSessionIdFromOutput;
        _logger = logger;
    }

    public bool HasLastOutput(string sessionId) => _sessionLastOutput.ContainsKey(sessionId);

    public bool TryGetLastOutput(string sessionId, out string? output) =>
        _sessionLastOutput.TryGetValue(sessionId, out output);

    public bool TryGetUsage(string sessionId, out AdapterSessionUsage? usage) =>
        _sessionUsage.TryGetValue(sessionId, out usage);

    public void TryRecordSessionUsage(string sessionId, AdapterSessionUsage usage)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || usage is null)
        {
            return;
        }

        EnsureUsageCacheCapacity(sessionId);

        _sessionUsage.AddOrUpdate(
            sessionId,
            usage,
            (_, existing) => AdapterUsageParser.CombineSessionUsage(sessionId, existing, usage));
    }

    public bool RemoveSessionCache(string sessionId, long invalidationGeneration)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        string key = sessionId.Trim();
        AdvanceGeneration(key, invalidationGeneration);

        bool removed = _sessionUsage.TryRemove(key, out _);
        removed |= _sessionLastOutput.TryRemove(key, out _);
        removed |= _stdoutDrainTasks.TryRemove(key, out _);
        return removed;
    }

    public async Task WaitForDrainBoundedAsync(
        string sessionId,
        TimeSpan timeout,
        CancellationToken cancellationToken,
        string timeoutLogTemplate)
    {
        if (_stdoutDrainTasks.TryGetValue(sessionId, out (long Generation, Task DrainTask) entry) && !entry.DrainTask.IsCompleted)
        {
            try
            {
                await entry.DrainTask.WaitAsync(timeout, cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, timeoutLogTemplate, sessionId);
            }
        }
    }

    public async Task WaitForDrainForUsageAsync(
        string sessionId,
        bool processStillRunning,
        CancellationToken cancellationToken)
    {
        if (_stdoutDrainTasks.TryGetValue(sessionId, out (long Generation, Task DrainTask) entry) && !entry.DrainTask.IsCompleted)
        {
            // 若子进程仍在运行（例如卡在 wf advance 等待服务端返回）且流式回调已实时捕获用量，
            // 仅做极短等待即刻返回实时快照，避免 500ms 阻塞；进程已退出或尚无实时快照时等待至多 500ms 排空尾行。
            TimeSpan waitBudget = processStillRunning && _sessionUsage.ContainsKey(sessionId)
                ? TimeSpan.FromMilliseconds(25)
                : TimeSpan.FromMilliseconds(500);
            try
            {
                await entry.DrainTask.WaitAsync(waitBudget, cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "查询 CLI 会话 {SessionId} 用量时等待 stdout 排空未完成，降级返回实时快照。", sessionId);
            }
        }
    }

    public async Task WaitForDrainToCompletionAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (_stdoutDrainTasks.TryGetValue(sessionId, out (long Generation, Task DrainTask) entry) && !entry.DrainTask.IsCompleted)
        {
            await entry.DrainTask.WaitAsync(cancellationToken).ConfigureAwait(false);
        }
    }

    public void TrackStdoutDrain(
        string sessionId,
        RefCountedProcessHandle handle,
        string entryKey,
        Action<string, string> onNativeSessionIdCaptured,
        Action<string, RefCountedProcessHandle, string> onProcessExited,
        Action<string, AdapterSessionUsage?> onSessionProcessExited)
    {
        long launchGeneration = handle.LaunchGeneration;
        AdvanceGeneration(sessionId, launchGeneration);

        if (!handle.TryAddRef())
        {
            return;
        }

        AdapterSessionUsage? baselineUsage = _sessionUsage.TryGetValue(sessionId, out AdapterSessionUsage? existing)
            ? existing
            : null;
        Task drainTask = DrainStdoutForUsageAsync(
            handle,
            _adapterName,
            sessionId,
            entryKey,
            baselineUsage,
            onNativeSessionIdCaptured,
            onProcessExited,
            onSessionProcessExited);
        _stdoutDrainTasks.AddOrUpdate(
            sessionId,
            (launchGeneration, drainTask),
            (_, existingEntry) => existingEntry.Generation > launchGeneration
                ? existingEntry
                : (launchGeneration, drainTask));
    }

    public static AdapterSessionUsage? TryParseCliUsageOutput(string adapterName, string sessionId, string? outputText)
    {
        return AdapterUsageParser.TryParseFromCliOutput(adapterName, sessionId, outputText);
    }

    public static bool TryExtractNativeSessionIdFromLine(string? line, out string nativeSessionId)
    {
        nativeSessionId = string.Empty;
        if (string.IsNullOrWhiteSpace(line))
        {
            return false;
        }

        string trimmed = line.Trim();
        if (trimmed.StartsWith('{') && trimmed.EndsWith('}'))
        {
            try
            {
                using JsonDocument doc = JsonDocument.Parse(trimmed);
                if (doc.RootElement.ValueKind == JsonValueKind.Object)
                {
                    if (TryReadNonEmptyStringProperty(doc.RootElement, "thread_id", out string threadId) &&
                        IsPlausibleNativeSessionId(threadId))
                    {
                        nativeSessionId = threadId;
                        return true;
                    }

                    string? eventType = TryReadNonEmptyStringProperty(doc.RootElement, "type", out string parsedType)
                        ? parsedType
                        : null;
                    bool isSessionStartEvent = string.Equals(eventType, "thread.started", StringComparison.OrdinalIgnoreCase)
                        || string.Equals(eventType, "session.started", StringComparison.OrdinalIgnoreCase);
                    if (isSessionStartEvent)
                    {
                        foreach (string propName in new[] { "threadId", "session_id", "sessionId", "id" })
                        {
                            if (TryReadNonEmptyStringProperty(doc.RootElement, propName, out string candidate) &&
                                IsPlausibleNativeSessionId(candidate))
                            {
                                nativeSessionId = candidate;
                                return true;
                            }
                        }
                    }
                }
            }
            catch (JsonException)
            {
                // 非法或截断 JSON 行继续走纯文本兜底正则匹配。
            }
        }

        Match match = NativeSessionIdTextRegex.Match(trimmed);
        if (match.Success)
        {
            string candidate = match.Groups[1].Value.Trim();
            if (IsPlausibleNativeSessionId(candidate))
            {
                nativeSessionId = candidate;
                return true;
            }
        }

        return false;
    }

    private async Task DrainStdoutForUsageAsync(
        RefCountedProcessHandle handle,
        string adapterName,
        string sessionId,
        string entryKey,
        AdapterSessionUsage? baselineUsage,
        Action<string, string> onNativeSessionIdCaptured,
        Action<string, RefCountedProcessHandle, string> onProcessExited,
        Action<string, AdapterSessionUsage?> onSessionProcessExited)
    {
        long launchGeneration = handle.LaunchGeneration;
        AdapterUsageParser.CliUsageStreamAccumulator streamAccumulator = new(adapterName, sessionId);
        try
        {
            void OnOutputLine(string line)
            {
                if (!IsCurrentGeneration(sessionId, launchGeneration))
                {
                    return;
                }

                if (_captureNativeSessionIdFromOutput &&
                    TryExtractNativeSessionIdFromLine(line, out string nativeId))
                {
                    onNativeSessionIdCaptured(sessionId, nativeId);
                }

                if (streamAccumulator.TryProcessLine(line, out AdapterSessionUsage? processUsage, out string? unpackedResult))
                {
                    if (!IsCurrentGeneration(sessionId, launchGeneration))
                    {
                        return;
                    }

                    if (processUsage is not null)
                    {
                        AdapterSessionUsage combined = AdapterUsageParser.CombineSessionUsage(sessionId, baselineUsage, processUsage);
                        SetSessionUsageSnapshot(sessionId, combined);
                    }

                    if (!string.IsNullOrWhiteSpace(unpackedResult))
                    {
                        TryRecordSessionLastOutput(sessionId, unpackedResult);
                    }
                }
            }

            Task<string?> stdoutTask = ReadTailTextAsync(handle.Process.StandardOutput.BaseStream, OnOutputLine);
            Task<string?> stderrTask = ReadTailTextAsync(handle.Process.StandardError.BaseStream, OnOutputLine);
            string?[] texts = await Task.WhenAll(stdoutTask, stderrTask).ConfigureAwait(false);

            if (IsCurrentGeneration(sessionId, launchGeneration))
            {
                string? unpackedFinalText = streamAccumulator.UnpackedResultText;
                string? primaryText = !string.IsNullOrWhiteSpace(unpackedFinalText)
                    ? unpackedFinalText
                    : (!string.IsNullOrWhiteSpace(texts[0]) ? texts[0] : texts[1]);
                if (!string.IsNullOrWhiteSpace(primaryText))
                {
                    TryRecordSessionLastOutput(sessionId, primaryText);
                }

                // EOF 若流式已采集到结构化用量，严禁再用 tail 二次解析叠加
                if (!streamAccumulator.HasStructuredUsage)
                {
                    AdapterSessionUsage? parsed = TryParseCliUsageOutput(adapterName, sessionId, texts[0])
                        ?? TryParseCliUsageOutput(adapterName, sessionId, texts[1]);
                    if (parsed is not null)
                    {
                        AdapterSessionUsage combined = AdapterUsageParser.CombineSessionUsage(sessionId, baselineUsage, parsed);
                        SetSessionUsageSnapshot(sessionId, combined);
                    }
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "读取 CLI 会话 {SessionId} stdout/stderr 流发生异常（可能因进程被取消或提前关闭）。", sessionId);
        }
        finally
        {
            try
            {
                bool exited = await handle.WaitForExitBoundedAsync(TimeSpan.FromSeconds(1), CancellationToken.None).ConfigureAwait(false);
                if (exited)
                {
                    onProcessExited(sessionId, handle, entryKey);
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "等待并清理 CLI 会话 {SessionId} 退出状态时发生异常。", sessionId);
            }

            try
            {
                if (IsCurrentGeneration(sessionId, launchGeneration))
                {
                    AdapterSessionUsage? finalUsage = _sessionUsage.TryGetValue(sessionId, out AdapterSessionUsage? latest)
                        ? latest
                        : null;
                    onSessionProcessExited(sessionId, finalUsage);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "执行 CLI 会话 {SessionId} 退出订阅回调时发生未捕获异常。", sessionId);
            }
            finally
            {
                // 仅释放排空任务持有的引用；若子进程提前关管道但尚未退出，追踪表仍持有 1 个引用，待 Exited 后自动回收，零泄漏且零提前 Dispose。
                handle.ReleaseRef();
            }
        }
    }

    private void AdvanceGeneration(string sessionId, long generation)
    {
        _sessionDrainGenerations.AddOrUpdate(
            sessionId,
            generation,
            (_, current) => generation > current ? generation : current);
    }

    private bool IsCurrentGeneration(string sessionId, long launchGeneration)
    {
        return !_sessionDrainGenerations.TryGetValue(sessionId, out long current) || current <= launchGeneration;
    }

    private void SetSessionUsageSnapshot(string sessionId, AdapterSessionUsage usage)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || usage is null)
        {
            return;
        }

        EnsureUsageCacheCapacity(sessionId);
        _sessionUsage[sessionId] = usage;
    }

    private void EnsureUsageCacheCapacity(string sessionId)
    {
        if (_sessionUsage.Count >= MAX_CLI_USAGE_CACHE_ENTRIES && !_sessionUsage.ContainsKey(sessionId))
        {
            foreach (string staleKey in _sessionUsage.Keys.Take(MAX_CLI_USAGE_CACHE_ENTRIES / 2))
            {
                _sessionUsage.TryRemove(staleKey, out _);
                _sessionLastOutput.TryRemove(staleKey, out _);
                _stdoutDrainTasks.TryRemove(staleKey, out _);
            }
        }
    }

    private void TryRecordSessionLastOutput(string sessionId, string outputText)
    {
        if (string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(outputText))
        {
            return;
        }

        if (_sessionLastOutput.Count >= MAX_CLI_USAGE_CACHE_ENTRIES && !_sessionLastOutput.ContainsKey(sessionId))
        {
            foreach (string staleKey in _sessionLastOutput.Keys.Take(MAX_CLI_USAGE_CACHE_ENTRIES / 2))
            {
                _sessionLastOutput.TryRemove(staleKey, out _);
                _stdoutDrainTasks.TryRemove(staleKey, out _);
            }
        }

        string trimmed = outputText.Trim();
        if (trimmed.Length > MAX_CLI_LAST_OUTPUT_CHARS)
        {
            trimmed = trimmed[^MAX_CLI_LAST_OUTPUT_CHARS..];
        }

        _sessionLastOutput[sessionId] = trimmed;
    }

    private static async Task<string?> ReadTailTextAsync(Stream stream, Action<string>? onLine = null)
    {
        byte[] buffer = new byte[4096];
        using MemoryStream tailStream = new();
        Decoder? decoder = onLine is not null ? Utf8NoBom.GetDecoder() : null;
        char[]? charBuffer = onLine is not null ? new char[4096] : null;
        StringBuilder? lineBuilder = onLine is not null ? new StringBuilder() : null;

        while (true)
        {
            int read = await stream.ReadAsync(buffer, CancellationToken.None).ConfigureAwait(false);
            if (read <= 0)
            {
                break;
            }

            if (onLine is not null && decoder is not null && charBuffer is not null && lineBuilder is not null)
            {
                int decodedCount = decoder.GetChars(buffer, 0, read, charBuffer, 0, flush: false);
                for (int i = 0; i < decodedCount; i++)
                {
                    char ch = charBuffer[i];
                    if (ch == '\n')
                    {
                        string completedLine = lineBuilder.ToString().TrimEnd('\r');
                        lineBuilder.Clear();
                        if (!string.IsNullOrWhiteSpace(completedLine))
                        {
                            onLine(completedLine);
                        }
                    }
                    else if (lineBuilder.Length < MAX_CAPTURED_LINE_CHARS)
                    {
                        lineBuilder.Append(ch);
                    }
                }
            }

            tailStream.Write(buffer, 0, read);
            if (tailStream.Length > MAX_CLI_STDOUT_CAPTURE_BYTES * 2)
            {
                byte[] raw = tailStream.GetBuffer();
                int total = (int)tailStream.Length;
                int start = Math.Max(0, total - MAX_CLI_STDOUT_CAPTURE_BYTES);
                byte[] trimmed = new byte[total - start];
                Buffer.BlockCopy(raw, start, trimmed, 0, trimmed.Length);
                tailStream.SetLength(0);
                tailStream.Write(trimmed, 0, trimmed.Length);
            }
        }

        if (onLine is not null && decoder is not null && charBuffer is not null && lineBuilder is not null)
        {
            int flushCount = decoder.GetChars(buffer, 0, 0, charBuffer, 0, flush: true);
            for (int i = 0; i < flushCount && lineBuilder.Length < MAX_CAPTURED_LINE_CHARS; i++)
            {
                lineBuilder.Append(charBuffer[i]);
            }

            if (lineBuilder.Length > 0)
            {
                string trailingLine = lineBuilder.ToString().TrimEnd('\r');
                lineBuilder.Clear();
                if (!string.IsNullOrWhiteSpace(trailingLine))
                {
                    onLine(trailingLine);
                }
            }
        }

        if (tailStream.Length == 0)
        {
            return null;
        }

        byte[] finalBytes = tailStream.ToArray();
        int offset = finalBytes.Length > MAX_CLI_STDOUT_CAPTURE_BYTES
            ? finalBytes.Length - MAX_CLI_STDOUT_CAPTURE_BYTES
            : 0;
        return Utf8NoBom.GetString(finalBytes, offset, finalBytes.Length - offset);
    }

    private static bool TryReadNonEmptyStringProperty(JsonElement obj, string propertyName, out string value)
    {
        value = string.Empty;
        if (obj.TryGetProperty(propertyName, out JsonElement prop) && prop.ValueKind == JsonValueKind.String)
        {
            string? text = prop.GetString()?.Trim();
            if (!string.IsNullOrWhiteSpace(text))
            {
                value = text;
                return true;
            }
        }

        return false;
    }

    private static bool IsPlausibleNativeSessionId(string value)
    {
        if (string.IsNullOrWhiteSpace(value) || value.Length is < 6 or > 128)
        {
            return false;
        }

        foreach (char ch in value)
        {
            if (char.IsWhiteSpace(ch))
            {
                return false;
            }
        }

        return value.Any(char.IsLetterOrDigit);
    }
}
