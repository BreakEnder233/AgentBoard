using System.Globalization;
using System.Text;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Adapters.Paseo;

public sealed class PaseoHarnessAdapter : IHarnessAdapter, IProbeableHarnessAdapter, IModelRefreshableHarnessAdapter
{
    private readonly IPaseoCliRunner _cliRunner;
    private readonly PaseoModelResolver _modelResolver;
    private readonly PaseoWorkspaceCoordinator _workspaceCoordinator;
    private readonly string _fallbackWorkingDir;
    private readonly object _probeLock = new();
    private DaemonProbeSnapshot? _cachedProbe;
    private bool _probeInFlight;

    public PaseoHarnessAdapter(IPaseoCliRunner cliRunner, string fallbackWorkingDir = "", ILogger? logger = null)
    {
        _cliRunner = cliRunner;
        _modelResolver = new PaseoModelResolver(cliRunner);
        _workspaceCoordinator = new PaseoWorkspaceCoordinator(cliRunner, logger);
        _fallbackWorkingDir = fallbackWorkingDir;
    }

    public string Name => AdapterConsts.ADAPTER_PASEO;

    public HarnessCapabilities Capabilities { get; } = new()
    {
        DisplayName = AdapterConsts.DISPLAY_NAME_PASEO,
        TransportKind = Enum_HarnessTransportKind.LocalCli,
        SupportsLiveProbe = true,
        SupportsConnectionConfig = false,
        SupportsDynamicModelSync = true,
        SupportsInterruptWithoutArchive = true,
        SupportsSessionResume = true,
        SupportsLiveSteering = true,
        SteeringDegradationReason = null,
        PromptProfile = HarnessPromptProfile.Paseo
    };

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

    public string ResolveUnconfiguredTierFallback(string tierKey, string fallbackModel) =>
        _modelResolver.ResolveUnconfiguredTierFallback(tierKey, fallbackModel);

    public async Task<HarnessProbeResult> ProbeAsync(bool clearOnFailure, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled)
        {
            string notInstalled = "未找到 paseo CLI（请安装 Paseo Desktop 或将 paseo 加入 PATH）";
            return new HarnessProbeResult
            {
                AdapterName = Name,
                Connected = false,
                StatusSummary = notInstalled,
                Message = notInstalled,
                SyncedModelCount = 0
            };
        }

        DaemonProbeSnapshot snapshot = await ExecuteDaemonProbeAsync(cancellationToken).ConfigureAwait(false);
        lock (_probeLock)
        {
            _cachedProbe = snapshot;
        }

        return new HarnessProbeResult
        {
            AdapterName = Name,
            Connected = snapshot.IsReady,
            StatusSummary = snapshot.Summary,
            Message = snapshot.Summary,
            SyncedModelCount = GetBuiltInModels().Count
        };
    }

    public Task<IReadOnlyList<AdapterModelOption>> RefreshModelsAsync(CancellationToken cancellationToken)
    {
        return _modelResolver.ForceRefreshModelsAsync(cancellationToken);
    }

    public async Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled)
        {
            throw new InvalidOperationException("未找到 paseo CLI，无法通过 Paseo 拉起会话。");
        }

        string repoWorkingDir = !string.IsNullOrWhiteSpace(request.RepositoryRoot)
            ? request.RepositoryRoot
            : (!string.IsNullOrWhiteSpace(_fallbackWorkingDir)
                ? _fallbackWorkingDir
                : (request.WorktreePath ?? Directory.GetCurrentDirectory()));
        // 只读模式（如独立 Diff 审查）跳过共享工单工作区创建，直接使用只读 --cwd 与 --mode plan 避免冲突与写入。
        string effectiveWorkingDir = !string.IsNullOrWhiteSpace(request.WorktreePath) && Directory.Exists(request.WorktreePath)
            ? request.WorktreePath
            : repoWorkingDir;
        (string? taskWorkspaceId, bool workspaceNewlyCreated) = request.ReadOnlyMode
            ? (null, false)
            : await _workspaceCoordinator
                .FindOrCreateTaskWorkspaceAsync(request.Task.Id, repoWorkingDir, request.SessionTitle, cancellationToken)
                .ConfigureAwait(false);

        string? createdAgentId = null;
        string? writtenPromptFile = null;
        try
        {
            (string provider, string model) = _modelResolver.ResolveProviderAndModelForLaunch(request.EffectiveModel);
            Enum_ReadOnlyModeKind readOnlyKind = request.ReadOnlyModeKind;
            bool isCodexInteractiveReadOnly =
                readOnlyKind == Enum_ReadOnlyModeKind.InteractiveCli &&
                string.Equals(provider, AdapterConsts.ADAPTER_CODEX, StringComparison.OrdinalIgnoreCase);

            List<string> args =
            [
                "run",
                "--no-wait",
                "--json",
                "--provider", provider,
                "--model", model
            ];

            if (!isCodexInteractiveReadOnly)
            {
                string paseoMode = readOnlyKind != Enum_ReadOnlyModeKind.None
                    ? AdapterConsts.PASEO_READ_ONLY_MODE
                    : AdapterConsts.PASEO_DEFAULT_MODE;
                args.Add("--mode");
                args.Add(paseoMode);
            }

            args.Add("--title");
            args.Add(request.SessionTitle);

            if (!string.IsNullOrWhiteSpace(taskWorkspaceId))
            {
                args.Add("--workspace");
                args.Add(taskWorkspaceId);
            }
            else
            {
                args.Add("--cwd");
                args.Add(request.ReadOnlyMode ? effectiveWorkingDir : repoWorkingDir);
            }

            args.Add("--env");
            args.Add($"{AdapterConsts.ENV_AGENTBOARD_TASK_ID}={request.Task.Id}");
            if (!string.IsNullOrWhiteSpace(request.RepositoryId))
            {
                args.Add("--env");
                args.Add($"{AdapterConsts.ENV_AGENTBOARD_REPO_ID}={request.RepositoryId.Trim()}");
            }
            if (!string.IsNullOrWhiteSpace(request.ToolProfile))
            {
                string normalizedRole = request.ToolProfile.Trim();
                args.Add("--env");
                args.Add($"{AdapterConsts.ENV_AGENTBOARD_ROLE}={normalizedRole}");
                args.Add("--env");
                args.Add($"{AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE}={normalizedRole}");
            }
            args.Add("--env");
            args.Add($"{AdapterConsts.ENV_AGENTBOARD_SERVER_URL}={CliHarnessAdapter.ResolveAgentBoardServerUrl(request.ServerUrl)}");

            args.Add("--label");
            args.Add($"{AdapterConsts.PASEO_SOURCE_LABEL_KEY}={AdapterConsts.PASEO_SOURCE_LABEL_VALUE}");
            args.Add("--label");
            args.Add($"{AdapterConsts.PASEO_TASK_LABEL_KEY}={request.Task.Id}");
            if (!string.IsNullOrWhiteSpace(request.RepositoryId))
            {
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_REPO_LABEL_KEY}={request.RepositoryId.Trim()}");
            }
            if (!string.IsNullOrWhiteSpace(request.ToolProfile))
            {
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_PROFILE_LABEL_KEY}={request.ToolProfile.Trim()}");
            }
            if (request.ReadOnlyMode)
            {
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_READ_ONLY_LABEL_KEY}=true");
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_READ_ONLY_KIND_LABEL_KEY}={(readOnlyKind == Enum_ReadOnlyModeKind.InteractiveCli ? "interactive_cli" : "strict_no_network")}");
            }

            foreach (string tag in request.Tags.Where(static t => !string.IsNullOrWhiteSpace(t)).Distinct(StringComparer.OrdinalIgnoreCase))
            {
                args.Add("--label");
                args.Add($"tag={tag.Trim()}");
            }

            string effectivePrompt = isCodexInteractiveReadOnly &&
                !request.Prompt.StartsWith("[只读", StringComparison.Ordinal)
                ? $"[只读模式（InteractiveCli）] 严禁修改、新建或删除工作区内的任何源码文件，仅允许读取代码、向工单存储空间写入文档并调用 agentboard CLI；服务端将在提交/推进前强校验工作区树指纹。\n\n{request.Prompt}"
                : request.Prompt;

            bool usePromptFile = CliCommandLineGuard.ExceedsDirectArgLimit(
                effectivePrompt,
                args,
                isWindowsCmdWrapper: !_cliRunner.SupportsDirectMultiLineArgs);

            string initialPrompt;
            if (usePromptFile)
            {
                AdapterLaunchRequest promptFileRequest = string.Equals(effectivePrompt, request.Prompt, StringComparison.Ordinal)
                    ? request
                    : new AdapterLaunchRequest
                    {
                        Task = request.Task,
                        SessionTitle = request.SessionTitle,
                        Prompt = effectivePrompt,
                        ExecutionMode = request.ExecutionMode,
                        RepositoryRoot = request.RepositoryRoot,
                        WorktreePath = request.WorktreePath,
                        ModelOverride = request.ModelOverride,
                        ReadOnlyModeKind = request.ReadOnlyModeKind,
                        PromptTempDirectory = request.PromptTempDirectory,
                        RepositoryId = request.RepositoryId,
                        ToolProfile = request.ToolProfile,
                        ServerUrl = request.ServerUrl,
                        Tags = request.Tags
                    };
                writtenPromptFile = await WriteSingleTurnPromptFileAsync(promptFileRequest, cancellationToken).ConfigureAwait(false);
                // 保持单行，避免 Windows .cmd 封装层截断多行参数；仅需一轮直接读取文件并开始执行。
                string safeTitle = request.SessionTitle.Replace('\r', ' ').Replace('\n', ' ');
                initialPrompt = $"工单 #{request.Task.Id}（{safeTitle}）完整任务指令已写入：{writtenPromptFile} 。请立即使用文件读取工具读取该文件全部内容并严格按指令直接开始执行，无需等待后续消息或回复就绪确认。";
            }
            else
            {
                initialPrompt = effectivePrompt;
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

            createdAgentId = agentId;

            return new AdapterLaunchResult
            {
                SessionId = agentId,
                SessionTitle = request.SessionTitle,
                OpenHint = BuildSessionOpenHint(agentId)
            };
        }
        catch
        {
            TryDeleteFileQuietly(writtenPromptFile);
            await CleanupFailedLaunchAsync(createdAgentId, taskWorkspaceId, workspaceNewlyCreated).ConfigureAwait(false);
            throw;
        }
    }

    public async Task<bool> SendPromptToSessionAsync(string sessionId, string prompt, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(prompt))
        {
            return false;
        }

        try
        {
            await SendPromptViaTempFileAsync(sessionId.Trim(), prompt, workingDir: null, cancellationToken).ConfigureAwait(false);
            return true;
        }
        catch
        {
            return false;
        }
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

        AdapterSessionStatus parsed = ParseInspectStatus(sessionId, result.StdOut);
        if (parsed.RunState is Enum_SessionRunState.Idle or Enum_SessionRunState.Exited)
        {
            string? assistantText = await TryFetchLastAssistantLogTextAsync(sessionId, cancellationToken).ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(assistantText))
            {
                return new AdapterSessionStatus
                {
                    RunState = parsed.RunState,
                    Title = parsed.Title,
                    Summary = assistantText,
                    OpenHint = parsed.OpenHint,
                    UpdateTimeUtc = parsed.UpdateTimeUtc
                };
            }
        }

        return parsed;
    }

    public async Task<AdapterSessionUsage?> GetSessionUsageAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string trimmedId = sessionId.Trim();
        try
        {
            PaseoCliResult inspectResult = await _cliRunner
                .RunAsync(["inspect", trimmedId, "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (inspectResult.IsSuccess && !string.IsNullOrWhiteSpace(inspectResult.StdOut))
            {
                AdapterSessionUsage? inspectUsage = TryParseUsageFromInspectJson(trimmedId, inspectResult.StdOut);
                if (HasMeaningfulUsage(inspectUsage))
                {
                    return inspectUsage;
                }
            }

            // paseo inspect 未返回 Token 用量时，兜底读取 paseo logs <sessionId> --json 提取。
            PaseoCliResult logsResult = await _cliRunner
                .RunAsync(["logs", trimmedId, "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!logsResult.IsSuccess || string.IsNullOrWhiteSpace(logsResult.StdOut))
            {
                return null;
            }

            return TryParseUsageFromLogsJson(trimmedId, logsResult.StdOut);
        }
        catch
        {
            return null;
        }
    }

    internal static AdapterSessionUsage? TryParseUsageFromInspectJson(string sessionId, string rawJson)
    {
        return AdapterUsageParser.TryParseFromJsonString(sessionId, AdapterConsts.ADAPTER_PASEO, rawJson, "paseo:inspect");
    }

    internal static AdapterSessionUsage? TryParseUsageFromLogsJson(string sessionId, string? rawLogs)
    {
        if (string.IsNullOrWhiteSpace(rawLogs))
        {
            return null;
        }

        string trimmed = rawLogs.Trim();
        AdapterSessionUsage? parsedFromDoc = null;
        try
        {
            using JsonDocument doc = JsonDocument.Parse(trimmed);
            parsedFromDoc = ExtractUsageFromLogsElement(sessionId, doc.RootElement);
        }
        catch
        {
            // 兼容 JSONL 多行日志流。
        }

        if (HasMeaningfulUsage(parsedFromDoc))
        {
            return WithPaseoLogsSource(parsedFromDoc!);
        }

        if (trimmed.IndexOf('\n') >= 0)
        {
            AdapterUsageParser.CliUsageStreamAccumulator accumulator = new(AdapterConsts.ADAPTER_PASEO, sessionId);
            AdapterSessionUsage? fallbackCombined = null;
            string[] lines = trimmed.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
            foreach (string rawLine in lines)
            {
                string line = rawLine.Trim();
                if (line.Length < 2 || line[0] != '{' || line[^1] != '}')
                {
                    continue;
                }

                if (accumulator.TryProcessLine(line, out _, out _))
                {
                    continue;
                }

                try
                {
                    using JsonDocument lineDoc = JsonDocument.Parse(line);
                    AdapterSessionUsage? nested = ExtractUsageFromLogsElement(sessionId, lineDoc.RootElement);
                    if (HasMeaningfulUsage(nested))
                    {
                        fallbackCombined = AdapterUsageParser.CombineSessionUsage(sessionId, fallbackCombined, nested!);
                    }
                }
                catch
                {
                    // 忽略非 JSON 行。
                }
            }

            AdapterSessionUsage? streamed = accumulator.GetCurrentProcessUsage();
            if (HasMeaningfulUsage(streamed))
            {
                return WithPaseoLogsSource(streamed!);
            }

            if (HasMeaningfulUsage(fallbackCombined))
            {
                return WithPaseoLogsSource(fallbackCombined!);
            }
        }

        return null;
    }

    private static AdapterSessionUsage? ExtractUsageFromLogsElement(string sessionId, JsonElement element)
    {
        if (element.ValueKind == JsonValueKind.Array)
        {
            return ExtractUsageFromLogsArray(sessionId, element);
        }

        if (element.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        foreach (string listKey in new[] { "entries", "logs", "messages", "items", "events", "timeline" })
        {
            if (element.TryGetProperty(listKey, out JsonElement listEl) && listEl.ValueKind == JsonValueKind.Array)
            {
                AdapterSessionUsage? fromList = ExtractUsageFromLogsArray(sessionId, listEl);
                if (HasMeaningfulUsage(fromList))
                {
                    return fromList;
                }
            }
        }

        AdapterSessionUsage? direct = AdapterUsageParser.TryParseFromJsonElement(
            sessionId,
            AdapterConsts.ADAPTER_PASEO,
            element,
            "paseo:logs");
        if (HasMeaningfulUsage(direct))
        {
            return direct;
        }

        foreach (string nestedKey in new[] { "payload", "data", "entry", "item", "message" })
        {
            if (element.TryGetProperty(nestedKey, out JsonElement nestedEl) &&
                nestedEl.ValueKind is JsonValueKind.Object or JsonValueKind.Array)
            {
                AdapterSessionUsage? nestedUsage = ExtractUsageFromLogsElement(sessionId, nestedEl);
                if (HasMeaningfulUsage(nestedUsage))
                {
                    return nestedUsage;
                }
            }
        }

        return null;
    }

    private static AdapterSessionUsage? ExtractUsageFromLogsArray(string sessionId, JsonElement arrayEl)
    {
        AdapterSessionUsage? finalResultUsage = null;
        AdapterSessionUsage? accumulated = null;
        Dictionary<string, AdapterSessionUsage> byMessageId = new(StringComparer.Ordinal);
        string? lastModel = null;

        foreach (JsonElement item in arrayEl.EnumerateArray())
        {
            if (item.ValueKind != JsonValueKind.Object)
            {
                continue;
            }

            AdapterSessionUsage? itemUsage = AdapterUsageParser.TryParseFromJsonElement(
                sessionId,
                AdapterConsts.ADAPTER_PASEO,
                item,
                "paseo:logs");
            if (!HasMeaningfulUsage(itemUsage))
            {
                foreach (string nestedKey in new[] { "payload", "data", "entry", "item", "message" })
                {
                    if (item.TryGetProperty(nestedKey, out JsonElement nestedEl) && nestedEl.ValueKind == JsonValueKind.Object)
                    {
                        itemUsage = AdapterUsageParser.TryParseFromJsonElement(
                            sessionId,
                            AdapterConsts.ADAPTER_PASEO,
                            nestedEl,
                            "paseo:logs");
                        if (HasMeaningfulUsage(itemUsage))
                        {
                            break;
                        }
                    }
                }
            }

            if (!HasMeaningfulUsage(itemUsage))
            {
                continue;
            }

            if (!string.IsNullOrWhiteSpace(itemUsage!.Model))
            {
                lastModel = itemUsage.Model;
            }

            string? entryType = TryGetString(item, "type") ?? TryGetString(item, "kind") ?? TryGetString(item, "event");
            if (string.Equals(entryType, "result", StringComparison.OrdinalIgnoreCase) ||
                string.Equals(entryType, "summary", StringComparison.OrdinalIgnoreCase))
            {
                finalResultUsage = itemUsage;
                continue;
            }

            string? msgId = null;
            if (item.TryGetProperty("message", out JsonElement msgEl) && msgEl.ValueKind == JsonValueKind.Object)
            {
                msgId = TryGetString(msgEl, "id");
            }
            msgId ??= TryGetString(item, "messageId");

            if (!string.IsNullOrWhiteSpace(msgId))
            {
                if (byMessageId.TryGetValue(msgId, out AdapterSessionUsage? existing))
                {
                    long mergedInput = Math.Max(existing.InputTokens, itemUsage.InputTokens);
                    long mergedCached = Math.Max(existing.CachedTokens, itemUsage.CachedTokens);
                    if (mergedCached > mergedInput)
                    {
                        mergedInput = mergedCached;
                    }

                    byMessageId[msgId] = new AdapterSessionUsage
                    {
                        SessionId = sessionId,
                        AdapterName = AdapterConsts.ADAPTER_PASEO,
                        Model = !string.IsNullOrWhiteSpace(itemUsage.Model) ? itemUsage.Model : existing.Model,
                        InputTokens = mergedInput,
                        OutputTokens = Math.Max(existing.OutputTokens, itemUsage.OutputTokens),
                        CachedTokens = mergedCached,
                        EstimatedCostUsd = Math.Max(existing.EstimatedCostUsd, itemUsage.EstimatedCostUsd),
                        DurationMs = Math.Max(existing.DurationMs, itemUsage.DurationMs),
                        Source = "paseo:logs"
                    };
                }
                else
                {
                    byMessageId[msgId] = itemUsage;
                }
            }
            else
            {
                accumulated = AdapterUsageParser.CombineSessionUsage(sessionId, accumulated, itemUsage);
            }
        }

        if (HasMeaningfulUsage(finalResultUsage))
        {
            return new AdapterSessionUsage
            {
                SessionId = sessionId,
                AdapterName = AdapterConsts.ADAPTER_PASEO,
                Model = !string.IsNullOrWhiteSpace(finalResultUsage!.Model) ? finalResultUsage.Model : (lastModel ?? string.Empty),
                InputTokens = finalResultUsage.InputTokens,
                OutputTokens = finalResultUsage.OutputTokens,
                CachedTokens = finalResultUsage.CachedTokens,
                EstimatedCostUsd = finalResultUsage.EstimatedCostUsd,
                DurationMs = finalResultUsage.DurationMs,
                Source = "paseo:logs"
            };
        }

        AdapterSessionUsage? total = accumulated;
        foreach (AdapterSessionUsage msgUsage in byMessageId.Values)
        {
            total = AdapterUsageParser.CombineSessionUsage(sessionId, total, msgUsage);
        }

        return HasMeaningfulUsage(total) ? WithPaseoLogsSource(total!) : null;
    }

    private static bool HasMeaningfulUsage(AdapterSessionUsage? usage)
    {
        return usage is not null &&
            (usage.InputTokens > 0 || usage.OutputTokens > 0 || usage.CachedTokens > 0 || usage.EstimatedCostUsd > 0m);
    }

    private static AdapterSessionUsage WithPaseoLogsSource(AdapterSessionUsage usage)
    {
        return new AdapterSessionUsage
        {
            SessionId = usage.SessionId,
            AdapterName = AdapterConsts.ADAPTER_PASEO,
            Model = usage.Model,
            InputTokens = usage.InputTokens,
            OutputTokens = usage.OutputTokens,
            CachedTokens = usage.CachedTokens,
            EstimatedCostUsd = usage.EstimatedCostUsd,
            DurationMs = usage.DurationMs,
            Source = "paseo:logs"
        };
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

        (string? workspaceId, bool hasOtherActiveAgents) = await _workspaceCoordinator
            .TryGetAgentWorkspaceOwnershipAsync(sessionId, cancellationToken)
            .ConfigureAwait(false);

        PaseoCliResult result = await _cliRunner
            .RunAsync(["archive", sessionId, "--force", "--json"], workingDirectory: null, cancellationToken)
            .ConfigureAwait(false);

        bool archivedOrAlreadyArchived = result.IsSuccess || IsAlreadyArchivedError(result);
        if (archivedOrAlreadyArchived && !hasOtherActiveAgents)
        {
            await _workspaceCoordinator
                .TryArchiveTaskWorkspaceIfOwnedAsync(workspaceId, cancellationToken)
                .ConfigureAwait(false);
        }

        return archivedOrAlreadyArchived;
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

        if (result.IsSuccess)
        {
            await _workspaceCoordinator
                .TryRenameTaskWorkspaceAsync(sessionId, mergedTitle, cancellationToken)
                .ConfigureAwait(false);
        }

        return result.IsSuccess;
    }

    public string BuildSessionOpenHint(string sessionId) =>
        string.IsNullOrWhiteSpace(sessionId) ? "paseo ls" : $"paseo agent open {sessionId}";

    private static async Task<string> WriteSingleTurnPromptFileAsync(
        AdapterLaunchRequest request,
        CancellationToken cancellationToken)
    {
        string targetDir;
        bool usingGlobalTemp = false;
        if (!string.IsNullOrWhiteSpace(request.PromptTempDirectory))
        {
            targetDir = request.PromptTempDirectory;
        }
        else
        {
            targetDir = Path.Combine(Path.GetTempPath(), "agentboard-paseo-prompts");
            usingGlobalTemp = true;
        }

        Directory.CreateDirectory(targetDir);
        if (usingGlobalTemp)
        {
            CleanupExpiredTempPromptFiles(targetDir, TimeSpan.FromDays(7));
        }

        string filePath = Path.Combine(
            targetDir,
            $"dispatch-prompt-{request.Task.Id}-{Guid.NewGuid().ToString("N")[..8]}.md");
        await File.WriteAllTextAsync(
            filePath,
            request.Prompt,
            new UTF8Encoding(encoderShouldEmitUTF8Identifier: false),
            cancellationToken).ConfigureAwait(false);
        return filePath;
    }

    private static void CleanupExpiredTempPromptFiles(string dir, TimeSpan maxAge)
    {
        try
        {
            DateTime cutoffUtc = DateTime.UtcNow - maxAge;
            foreach (string path in Directory.EnumerateFiles(dir, "dispatch-prompt-*.md"))
            {
                if (File.GetLastWriteTimeUtc(path) < cutoffUtc)
                {
                    File.Delete(path);
                }
            }
        }
        catch
        {
            // 忽略过期提示词文件清理异常。
        }
    }

    private static void TryDeleteFileQuietly(string? filePath)
    {
        if (string.IsNullOrWhiteSpace(filePath))
        {
            return;
        }

        try
        {
            if (File.Exists(filePath))
            {
                File.Delete(filePath);
            }
        }
        catch
        {
            // 忽略提示词文件清理异常。
        }
    }

    private async Task SendPromptViaTempFileAsync(
        string agentId,
        string prompt,
        string? workingDir,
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

    private async Task CleanupFailedLaunchAsync(string? createdAgentId, string? taskWorkspaceId, bool workspaceNewlyCreated)
    {
        if (!string.IsNullOrWhiteSpace(createdAgentId))
        {
            try
            {
                await _cliRunner
                    .RunAsync(["archive", createdAgentId, "--force", "--json"], workingDirectory: null, CancellationToken.None)
                    .ConfigureAwait(false);
            }
            catch
            {
                // 忽略回滚归档会话失败，优先保留原始启动异常与工作区清理。
            }
        }

        // 仅回滚本次新建的工作区；复用既有共享工单工作区时严禁因单步启动失败而误毁整个工作区。
        if (workspaceNewlyCreated)
        {
            await _workspaceCoordinator
                .TryArchiveTaskWorkspaceIfOwnedAsync(taskWorkspaceId, CancellationToken.None)
                .ConfigureAwait(false);
        }
    }

    private DaemonProbeSnapshot ProbeDaemon()
    {
        DaemonProbeSnapshot snapshot;
        bool shouldStartRefresh = false;
        lock (_probeLock)
        {
            bool isFresh = _cachedProbe is not null &&
                (DateTimeOffset.UtcNow - _cachedProbe.CheckedAtUtc).TotalSeconds < AdapterConsts.PASEO_DAEMON_PROBE_CACHE_SECONDS;
            if (!isFresh && !_probeInFlight)
            {
                _probeInFlight = true;
                shouldStartRefresh = true;
            }

            snapshot = _cachedProbe ?? new DaemonProbeSnapshot(
                false,
                "正在后台检测 Paseo 守护进程状态...",
                DateTimeOffset.MinValue);
        }

        if (shouldStartRefresh)
        {
            _ = Task.Run(RefreshDaemonProbeInBackgroundAsync);
        }

        return snapshot;
    }

    private async Task RefreshDaemonProbeInBackgroundAsync()
    {
        try
        {
            DaemonProbeSnapshot snapshot = await ExecuteDaemonProbeAsync(CancellationToken.None).ConfigureAwait(false);
            lock (_probeLock)
            {
                _cachedProbe = snapshot;
            }
        }
        catch
        {
            // ExecuteDaemonProbeAsync 内部已兜底捕获异常并生成失败快照。
        }
        finally
        {
            lock (_probeLock)
            {
                _probeInFlight = false;
            }
        }
    }

    private async Task<DaemonProbeSnapshot> ExecuteDaemonProbeAsync(CancellationToken cancellationToken)
    {
        try
        {
            PaseoCliResult result = await _cliRunner
                .RunAsync(["daemon", "status", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);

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
            // awaiting_permission / permission 表示会话仍处于活跃执行/等待权限确认中，严禁误判为已完成 Idle。
            "running" or "working" or "busy" or "starting" or "pending" or "initializing" or "active"
                or "awaiting_permission" or "permission" => Enum_SessionRunState.Running,
            "idle" or "ready" or "waiting" => Enum_SessionRunState.Idle,
            "cancelling" or "stopping" or "interrupting" => Enum_SessionRunState.Cancelling,
            "archived" or "closed" or "exited" or "stopped" or "completed" or "error" or "failed" => Enum_SessionRunState.Exited,
            _ => Enum_SessionRunState.Unknown
        };
    }

    private async Task<string?> TryFetchLastAssistantLogTextAsync(string sessionId, CancellationToken cancellationToken)
    {
        try
        {
            PaseoCliResult logsResult = await _cliRunner
                .RunAsync(["logs", sessionId.Trim(), "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!logsResult.IsSuccess || string.IsNullOrWhiteSpace(logsResult.StdOut))
            {
                return null;
            }

            return ExtractLastAssistantTextFromLogs(logsResult.StdOut);
        }
        catch
        {
            return null;
        }
    }

    internal static string? ExtractLastAssistantTextFromLogs(string rawLogs)
    {
        if (string.IsNullOrWhiteSpace(rawLogs))
        {
            return null;
        }

        string trimmed = rawLogs.Trim();
        try
        {
            using JsonDocument doc = JsonDocument.Parse(trimmed);
            string? fromDoc = ExtractLastAssistantTextFromElement(doc.RootElement);
            if (!string.IsNullOrWhiteSpace(fromDoc))
            {
                return fromDoc;
            }
        }
        catch
        {
            // 兼容 JSONL 多行事件流。
        }

        if (trimmed.IndexOf('\n') >= 0)
        {
            string[] lines = trimmed.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
            for (int i = lines.Length - 1; i >= 0; i--)
            {
                string line = lines[i].Trim();
                if (line.Length < 2 || line[0] != '{' || line[^1] != '}')
                {
                    continue;
                }

                try
                {
                    using JsonDocument lineDoc = JsonDocument.Parse(line);
                    string? found = ExtractLastAssistantTextFromElement(lineDoc.RootElement);
                    if (!string.IsNullOrWhiteSpace(found))
                    {
                        return found;
                    }
                }
                catch
                {
                    // 忽略非 JSON 行。
                }
            }
        }

        return null;
    }

    private static string? ExtractLastAssistantTextFromElement(JsonElement element)
    {
        if (element.ValueKind == JsonValueKind.Array)
        {
            for (int i = element.GetArrayLength() - 1; i >= 0; i--)
            {
                string? found = ExtractLastAssistantTextFromElement(element[i]);
                if (!string.IsNullOrWhiteSpace(found))
                {
                    return found;
                }
            }

            return null;
        }

        if (element.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        foreach (string listKey in new[] { "entries", "logs", "messages", "items", "events", "timeline" })
        {
            if (element.TryGetProperty(listKey, out JsonElement listEl) && listEl.ValueKind == JsonValueKind.Array)
            {
                string? found = ExtractLastAssistantTextFromElement(listEl);
                if (!string.IsNullOrWhiteSpace(found))
                {
                    return found;
                }
            }
        }

        if (IsAssistantLogEntry(element))
        {
            string? direct = ExtractMessageTextPayload(element);
            if (!string.IsNullOrWhiteSpace(direct))
            {
                return direct;
            }
        }

        foreach (string nestedKey in new[] { "message", "item", "payload", "data", "entry" })
        {
            if (element.TryGetProperty(nestedKey, out JsonElement nestedEl) && nestedEl.ValueKind is JsonValueKind.Object or JsonValueKind.Array)
            {
                string? nestedText = ExtractLastAssistantTextFromElement(nestedEl);
                if (!string.IsNullOrWhiteSpace(nestedText))
                {
                    return nestedText;
                }
            }
        }

        return null;
    }

    private static bool IsAssistantLogEntry(JsonElement obj)
    {
        string? role = TryGetString(obj, "role") ?? TryGetString(obj, "sender") ?? TryGetString(obj, "author");
        if (!string.IsNullOrWhiteSpace(role) &&
            role.Trim().Equals("assistant", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        string? type = TryGetString(obj, "type") ?? TryGetString(obj, "kind") ?? TryGetString(obj, "event");
        if (!string.IsNullOrWhiteSpace(type))
        {
            string normalized = type.Trim().ToLowerInvariant();
            if (normalized is "assistant" or "assistant_message" or "agent_message" or "assistant.message" or "message.assistant")
            {
                return true;
            }
        }

        return false;
    }

    private static string? ExtractMessageTextPayload(JsonElement obj)
    {
        string? directText = TryGetString(obj, "text");
        if (!string.IsNullOrWhiteSpace(directText))
        {
            return directText.Trim();
        }

        if (obj.TryGetProperty("content", out JsonElement contentEl))
        {
            string? fromContent = ExtractTextFromContentElement(contentEl);
            if (!string.IsNullOrWhiteSpace(fromContent))
            {
                return fromContent;
            }
        }

        if (obj.TryGetProperty("parts", out JsonElement partsEl))
        {
            string? fromParts = ExtractTextFromContentElement(partsEl);
            if (!string.IsNullOrWhiteSpace(fromParts))
            {
                return fromParts;
            }
        }

        string? directMessage = TryGetString(obj, "message");
        if (!string.IsNullOrWhiteSpace(directMessage))
        {
            return directMessage.Trim();
        }

        return null;
    }

    private static string? ExtractTextFromContentElement(JsonElement el)
    {
        if (el.ValueKind == JsonValueKind.String)
        {
            string? s = el.GetString();
            return string.IsNullOrWhiteSpace(s) ? null : s.Trim();
        }

        if (el.ValueKind == JsonValueKind.Array)
        {
            List<string> chunks = [];
            foreach (JsonElement item in el.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.String)
                {
                    string? s = item.GetString();
                    if (!string.IsNullOrWhiteSpace(s))
                    {
                        chunks.Add(s.Trim());
                    }
                }
                else if (item.ValueKind == JsonValueKind.Object)
                {
                    string? chunk = TryGetString(item, "text") ?? TryGetString(item, "content");
                    if (!string.IsNullOrWhiteSpace(chunk))
                    {
                        chunks.Add(chunk.Trim());
                    }
                }
            }

            return chunks.Count > 0 ? string.Join("\n", chunks) : null;
        }

        if (el.ValueKind == JsonValueKind.Object)
        {
            return (TryGetString(el, "text") ?? TryGetString(el, "content"))?.Trim();
        }

        return null;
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

    private static bool IsAlreadyArchivedError(PaseoCliResult result)
    {
        string? errorCode = TryExtractErrorCode(result);
        if (string.Equals(errorCode, "AGENT_ALREADY_ARCHIVED", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }

        return result.StdErr.Contains("already archived", StringComparison.OrdinalIgnoreCase) ||
               result.StdOut.Contains("already archived", StringComparison.OrdinalIgnoreCase);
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
