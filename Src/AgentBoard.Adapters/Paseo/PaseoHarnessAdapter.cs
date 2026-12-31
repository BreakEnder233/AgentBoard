using System.Globalization;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Helpers;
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
    private readonly PaseoPromptFileStore _promptFileStore;
    private readonly string _fallbackWorkingDir;
    private readonly object _probeLock = new();
    private DaemonProbeSnapshot? _cachedProbe;
    private bool _probeInFlight;

    internal TimeSpan UsageBackfillMaxWait { get; init; } = TimeSpan.FromSeconds(30);
    internal TimeSpan UsageBackfillPollInterval { get; init; } = TimeSpan.FromSeconds(1);
    internal int ActiveWorkspaceShardLockCount => _workspaceCoordinator.ActiveShardLockCount;

    public PaseoHarnessAdapter(IPaseoCliRunner cliRunner, string fallbackWorkingDir = "", ILogger? logger = null)
    {
        _cliRunner = cliRunner;
        _modelResolver = new PaseoModelResolver(cliRunner);
        _workspaceCoordinator = new PaseoWorkspaceCoordinator(cliRunner, logger);
        _promptFileStore = new PaseoPromptFileStore(cliRunner);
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
        SupportsAuthoritativeSessionLookup = true,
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

        bool isDelegation = request.IsDelegation;
        DelegationLaunchContext? delegation = isDelegation ? request.RequireDelegationContext() : null;
        TaskItem? task = isDelegation ? null : request.RequireTask();

        string effectiveWorkingDir;
        if (isDelegation)
        {
            string? candidateDir = !string.IsNullOrWhiteSpace(delegation!.WorkingDirectory)
                ? delegation.WorkingDirectory.Trim()
                : request.WorktreePath;
            effectiveWorkingDir = !string.IsNullOrWhiteSpace(candidateDir) && Directory.Exists(candidateDir)
                ? candidateDir
                : (!string.IsNullOrWhiteSpace(candidateDir) ? candidateDir : repoWorkingDir);
        }
        else
        {
            effectiveWorkingDir = !string.IsNullOrWhiteSpace(request.WorktreePath) && Directory.Exists(request.WorktreePath)
                ? request.WorktreePath
                : repoWorkingDir;
        }

        string? effectiveRootRunId = isDelegation
            ? (!string.IsNullOrWhiteSpace(delegation!.RootRunId) ? delegation.RootRunId.Trim() : delegation.RunId.Trim())
            : null;
        string? shardOwnerKey = isDelegation
            ? PaseoWorkspaceCoordinator.BuildDelegationOwnerKey(effectiveRootRunId!)
            : (task!.Id > 0 ? PaseoWorkspaceCoordinator.BuildTaskOwnerKey(task.Id) : null);

        using IDisposable lifecycleScope = _workspaceCoordinator.EnterLifecycleOperationScope();
        if (!string.IsNullOrWhiteSpace(shardOwnerKey))
        {
            return await _workspaceCoordinator.ExecuteUnderWorkspaceLockAsync(
                shardOwnerKey,
                ct => LaunchSessionUnderWorkspaceGuardAsync(
                    request,
                    isDelegation,
                    delegation,
                    task,
                    repoWorkingDir,
                    effectiveWorkingDir,
                    effectiveRootRunId,
                    shardOwnerKey,
                    ct),
                cancellationToken).ConfigureAwait(false);
        }

        return await LaunchSessionUnderWorkspaceGuardAsync(
            request,
            isDelegation,
            delegation,
            task,
            repoWorkingDir,
            effectiveWorkingDir,
            effectiveRootRunId,
            shardOwnerKey: null,
            cancellationToken).ConfigureAwait(false);
    }

    private async Task<AdapterLaunchResult> LaunchSessionUnderWorkspaceGuardAsync(
        AdapterLaunchRequest request,
        bool isDelegation,
        DelegationLaunchContext? delegation,
        TaskItem? task,
        string repoWorkingDir,
        string effectiveWorkingDir,
        string? effectiveRootRunId,
        string? shardOwnerKey,
        CancellationToken cancellationToken)
    {
        // Task 模式按 [#taskId] 复用工单工作区；Delegation 模式按 [WFD-ROOT:<rootRunId>] 复用可自动归档的临时只读工作区，
        // 彻底杜绝 taskId<=0 导致的永久工作区泄漏。
        (string? taskWorkspaceId, bool workspaceNewlyCreated) = isDelegation
            ? await _workspaceCoordinator
                .FindOrCreateDelegationWorkspaceAsync(effectiveRootRunId!, effectiveWorkingDir, request.SessionTitle, cancellationToken)
                .ConfigureAwait(false)
            : await _workspaceCoordinator
                .FindOrCreateTaskWorkspaceAsync(task!.Id, repoWorkingDir, request.SessionTitle, cancellationToken)
                .ConfigureAwait(false);

        string? createdAgentId = null;
        string? writtenPromptFile = null;
        try
        {
            (string provider, string model) = _modelResolver.ResolveProviderAndModelForLaunch(request.EffectiveModel);
            Enum_ReadOnlyModeKind readOnlyKind = request.ReadOnlyModeKind;

            // 全量会话统一使用 full-access 模式避免只读/规划模式卡权限弹窗，只读约束由提示词前置声明 + 服务端 6-VCS 指纹强校验保障。
            List<string> args =
            [
                "run",
                "--no-wait",
                "--json",
                "--provider", provider,
                "--model", model,
                "--mode", AdapterConsts.PASEO_DEFAULT_MODE
            ];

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
                args.Add(isDelegation || request.ReadOnlyMode ? effectiveWorkingDir : repoWorkingDir);
            }

            foreach ((string envKey, string envValue) in HarnessEnvironmentHelper.BuildLaunchEnvironmentEntries(request))
            {
                args.Add("--env");
                args.Add($"{envKey}={envValue}");
            }

            args.Add("--label");
            args.Add($"{AdapterConsts.PASEO_SOURCE_LABEL_KEY}={AdapterConsts.PASEO_SOURCE_LABEL_VALUE}");
            if (isDelegation)
            {
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_DELEGATION_RUN_LABEL_KEY}={delegation!.RunId.Trim()}");
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_DELEGATION_ROOT_LABEL_KEY}={effectiveRootRunId}");
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_DELEGATION_DEPTH_LABEL_KEY}={delegation.DelegationDepth.ToString(CultureInfo.InvariantCulture)}");
            }
            else
            {
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_TASK_LABEL_KEY}={task!.Id}");
            }

            string? effectiveRepoId = request.EffectiveRepositoryId;
            if (!string.IsNullOrWhiteSpace(effectiveRepoId))
            {
                args.Add("--label");
                args.Add($"{AdapterConsts.PASEO_REPO_LABEL_KEY}={effectiveRepoId}");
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

            string effectivePrompt = ReadOnlyPromptPrefixHelper.ApplyIfNeeded(request.Prompt, readOnlyKind);

            bool usePromptFile = CliCommandLineGuard.ExceedsDirectArgLimit(
                effectivePrompt,
                args,
                isWindowsCmdWrapper: !_cliRunner.SupportsDirectMultiLineArgs);

            string initialPrompt;
            if (usePromptFile)
            {
                if (isDelegation)
                {
                    string runId = delegation!.RunId.Trim();
                    writtenPromptFile = await PaseoPromptFileStore
                        .WriteSingleTurnPromptFileForDelegationAsync(runId, effectivePrompt, request.PromptTempDirectory, cancellationToken)
                        .ConfigureAwait(false);
                    initialPrompt = PaseoPromptFileStore.BuildSingleTurnPromptInstructionForDelegation(
                        runId,
                        request.SessionTitle,
                        writtenPromptFile);
                }
                else
                {
                    writtenPromptFile = await PaseoPromptFileStore
                        .WriteSingleTurnPromptFileAsync(task!.Id, effectivePrompt, request.PromptTempDirectory, cancellationToken)
                        .ConfigureAwait(false);
                    initialPrompt = PaseoPromptFileStore.BuildSingleTurnPromptInstruction(
                        task.Id,
                        request.SessionTitle,
                        writtenPromptFile);
                }
            }
            else
            {
                initialPrompt = effectivePrompt;
            }

            args.Add(initialPrompt);

            string runCwd = isDelegation ? effectiveWorkingDir : repoWorkingDir;
            PaseoCliResult runResult = await _cliRunner.RunAsync(args, runCwd, cancellationToken).ConfigureAwait(false);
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
            _workspaceCoordinator.RecordSessionWorkspaceOwnership(agentId, taskWorkspaceId, shardOwnerKey);

            return new AdapterLaunchResult
            {
                SessionId = agentId,
                SessionTitle = request.SessionTitle,
                OpenHint = BuildSessionOpenHint(agentId)
            };
        }
        catch
        {
            PaseoPromptFileStore.TryDeleteFileQuietly(writtenPromptFile);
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
            await _promptFileStore
                .SendPromptViaTempFileAsync(sessionId.Trim(), prompt, workingDir: null, ExtractCliErrorMessage, cancellationToken, behavior: "queue")
                .ConfigureAwait(false);
            return true;
        }
        catch
        {
            return false;
        }
    }

    public async Task<bool> SendLiveSteeringPromptAsync(string sessionId, string prompt, CancellationToken cancellationToken = default)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(sessionId) || string.IsNullOrWhiteSpace(prompt))
        {
            return false;
        }

        try
        {
            await _promptFileStore
                .SendPromptViaTempFileAsync(sessionId.Trim(), prompt, workingDir: null, ExtractCliErrorMessage, cancellationToken, behavior: "steer")
                .ConfigureAwait(false);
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
                AdapterSessionUsage? inspectUsage = PaseoLogAndUsageParser.TryParseUsageFromInspectJson(trimmedId, inspectResult.StdOut);
                if (PaseoLogAndUsageParser.HasMeaningfulUsage(inspectUsage))
                {
                    return inspectUsage;
                }
            }

            // paseo inspect 未返回 Token 用量时，兜底读取 paseo logs <sessionId> --json 提取。
            return await TryFetchUsageFromLogsAsync(trimmedId, cancellationToken).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch
        {
            return null;
        }
    }

    public async Task<AdapterSessionUsage?> WaitForSessionExitAndUsageAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        string trimmedId = sessionId.Trim();
        TimeSpan maxWait = UsageBackfillMaxWait > TimeSpan.Zero ? UsageBackfillMaxWait : TimeSpan.Zero;
        TimeSpan pollInterval = UsageBackfillPollInterval > TimeSpan.Zero
            ? UsageBackfillPollInterval
            : TimeSpan.FromMilliseconds(250);
        System.Diagnostics.Stopwatch sw = System.Diagnostics.Stopwatch.StartNew();

        try
        {
            while (true)
            {
                cancellationToken.ThrowIfCancellationRequested();

                PaseoCliResult inspectResult = await _cliRunner
                    .RunAsync(["inspect", trimmedId, "--json"], workingDirectory: null, cancellationToken)
                    .ConfigureAwait(false);
                if (!inspectResult.IsSuccess || string.IsNullOrWhiteSpace(inspectResult.StdOut))
                {
                    return null;
                }

                AdapterSessionUsage? inspectUsage = PaseoLogAndUsageParser.TryParseUsageFromInspectJson(trimmedId, inspectResult.StdOut);
                if (PaseoLogAndUsageParser.HasMeaningfulUsage(inspectUsage))
                {
                    return inspectUsage;
                }

                Enum_SessionRunState runState = ParseInspectStatus(trimmedId, inspectResult.StdOut).RunState;
                if (runState == Enum_SessionRunState.NotFound)
                {
                    return null;
                }

                // 会话已进入 Idle / Exited（或无法判定为运行中）：读取一次 logs 兜底后立即早退，不空等。
                if (runState is Enum_SessionRunState.Idle or Enum_SessionRunState.Exited or Enum_SessionRunState.Unknown)
                {
                    AdapterSessionUsage? logsUsage = await TryFetchUsageFromLogsAsync(trimmedId, cancellationToken).ConfigureAwait(false);
                    return PaseoLogAndUsageParser.HasMeaningfulUsage(logsUsage) ? logsUsage : null;
                }

                TimeSpan remaining = maxWait - sw.Elapsed;
                if (remaining <= TimeSpan.Zero)
                {
                    AdapterSessionUsage? finalLogsUsage = await TryFetchUsageFromLogsAsync(trimmedId, cancellationToken).ConfigureAwait(false);
                    return PaseoLogAndUsageParser.HasMeaningfulUsage(finalLogsUsage) ? finalLogsUsage : null;
                }

                TimeSpan delay = remaining < pollInterval ? remaining : pollInterval;
                await Task.Delay(delay, cancellationToken).ConfigureAwait(false);
            }
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch
        {
            return null;
        }
    }

    private async Task<AdapterSessionUsage?> TryFetchUsageFromLogsAsync(string trimmedId, CancellationToken cancellationToken)
    {
        PaseoCliResult logsResult = await _cliRunner
            .RunAsync(["logs", trimmedId, "--json"], workingDirectory: null, cancellationToken)
            .ConfigureAwait(false);
        if (!logsResult.IsSuccess || string.IsNullOrWhiteSpace(logsResult.StdOut))
        {
            return null;
        }

        return PaseoLogAndUsageParser.TryParseUsageFromLogsJson(trimmedId, logsResult.StdOut);
    }

    internal static AdapterSessionUsage? TryParseUsageFromInspectJson(string sessionId, string rawJson) =>
        PaseoLogAndUsageParser.TryParseUsageFromInspectJson(sessionId, rawJson);

    internal static AdapterSessionUsage? TryParseUsageFromLogsJson(string sessionId, string? rawLogs) =>
        PaseoLogAndUsageParser.TryParseUsageFromLogsJson(sessionId, rawLogs);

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

        using IDisposable lifecycleScope = _workspaceCoordinator.EnterLifecycleOperationScope();

        // 先归档当前会话，再按规范归属键（task:{taskId} / wfd:{rootRunId}，仅非托管回退 ws:{workspaceId}）分片加锁，
        // 在锁内复核同工作区是否仍存在其他活跃会话再决定是否归档工作区，彻底消除 Launch/Archive TOCTOU 与兄弟并发归档泄漏，
        // 同时保持跨工单/跨委派 100% 并发吞吐。
        PaseoCliResult result = await _cliRunner
            .RunAsync(["archive", sessionId, "--force", "--json"], workingDirectory: null, cancellationToken)
            .ConfigureAwait(false);

        bool archivedOrAlreadyArchived = result.IsSuccess || IsAlreadyArchivedError(result);
        if (!archivedOrAlreadyArchived)
        {
            return false;
        }

        if (_workspaceCoordinator.TryGetCachedOwnerKeyForSession(sessionId, out string? knownOwnerKey) &&
            !string.IsNullOrWhiteSpace(knownOwnerKey))
        {
            await _workspaceCoordinator.ExecuteUnderWorkspaceLockAsync(
                knownOwnerKey,
                async ct =>
                {
                    (string? wsId, bool hasOtherActive) = await _workspaceCoordinator
                        .TryGetAgentWorkspaceOwnershipAsync(sessionId, ct)
                        .ConfigureAwait(false);
                    if (!string.IsNullOrWhiteSpace(wsId) && !hasOtherActive)
                    {
                        await _workspaceCoordinator
                            .TryArchiveTaskWorkspaceIfOwnedAsync(wsId, ct)
                            .ConfigureAwait(false);
                    }
                },
                cancellationToken).ConfigureAwait(false);
            return true;
        }

        long epochBeforeDiscovery = _workspaceCoordinator.CurrentLifecycleEpoch;
        (string? workspaceId, bool hasOtherActiveAgents) = await _workspaceCoordinator
            .TryGetAgentWorkspaceOwnershipAsync(sessionId, cancellationToken)
            .ConfigureAwait(false);
        if (string.IsNullOrWhiteSpace(workspaceId))
        {
            return true;
        }

        bool overlappedBeforeLock = _workspaceCoordinator.ActiveLifecycleOpCount > 1 ||
            _workspaceCoordinator.CurrentLifecycleEpoch != epochBeforeDiscovery;
        if (hasOtherActiveAgents && !overlappedBeforeLock)
        {
            return true;
        }

        (string ownerKey, bool? knownManagedFromListing) = await _workspaceCoordinator
            .ResolveWorkspaceOwnerKeyAsync(workspaceId, cancellationToken)
            .ConfigureAwait(false);

        await _workspaceCoordinator.ExecuteUnderWorkspaceLockAsync(
            ownerKey,
            async ct =>
            {
                bool contested = _workspaceCoordinator.ActiveLifecycleOpCount > 1 ||
                    _workspaceCoordinator.CurrentLifecycleEpoch != epochBeforeDiscovery;
                if (contested)
                {
                    (string? freshWorkspaceId, bool freshHasOtherActive) = await _workspaceCoordinator
                        .TryGetAgentWorkspaceOwnershipAsync(sessionId, ct)
                        .ConfigureAwait(false);
                    if (!string.IsNullOrWhiteSpace(freshWorkspaceId) && !freshHasOtherActive)
                    {
                        await _workspaceCoordinator
                            .TryArchiveTaskWorkspaceIfOwnedAsync(freshWorkspaceId, ct)
                            .ConfigureAwait(false);
                    }

                    return;
                }

                if (hasOtherActiveAgents)
                {
                    return;
                }

                if (knownManagedFromListing == true)
                {
                    await _workspaceCoordinator
                        .TryArchiveKnownManagedWorkspaceAsync(workspaceId, ct)
                        .ConfigureAwait(false);
                }
                else if (knownManagedFromListing is null)
                {
                    await _workspaceCoordinator
                        .TryArchiveTaskWorkspaceIfOwnedAsync(workspaceId, ct)
                        .ConfigureAwait(false);
                }
            },
            cancellationToken).ConfigureAwait(false);

        return true;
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

    public async Task<IReadOnlyList<string>> ListDelegationSessionIdsAsync(string delegationRunId, CancellationToken cancellationToken)
    {
        if (!_cliRunner.IsCliInstalled || string.IsNullOrWhiteSpace(delegationRunId))
        {
            return [];
        }

        PaseoCliResult result = await _cliRunner
            .RunAsync(
                ["ls", "--global", "--all", "--label", $"{AdapterConsts.PASEO_DELEGATION_RUN_LABEL_KEY}={delegationRunId.Trim()}", "--json"],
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
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(root, "agent", out JsonElement nested) && nested.ValueKind == JsonValueKind.Object)
            {
                root = nested;
            }

            string? status = TryGetString(root, "status") ?? TryGetString(root, "state");
            bool isArchived = PaseoJsonHelper.TryGetBoolIgnoreCase(root, "archived", out bool archivedFlag) && archivedFlag;
            bool hasPersistence = TryReadPersistenceCapability(root);
            string? title = TryGetString(root, "title") ?? TryGetString(root, "name");
            DateTimeOffset? updatedAt = TryParseTimestamp(TryGetString(root, "updatedAt") ?? TryGetString(root, "lastActivityAt"));

            Enum_SessionRunState runState;
            string? summary = status;
            if (isArchived)
            {
                runState = Enum_SessionRunState.Exited;
            }
            else if (string.Equals(status?.Trim(), "closed", StringComparison.OrdinalIgnoreCase) && hasPersistence)
            {
                // Paseo 重启后未归档且具备持久化能力的会话状态会显示 closed，实际可通过 send 唤醒，映射为 Idle。
                runState = Enum_SessionRunState.Idle;
                summary = "closed(persistent)";
            }
            else
            {
                runState = MapAgentStatus(status);
            }

            return new AdapterSessionStatus
            {
                RunState = runState,
                Title = title,
                Summary = summary,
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

    private static bool TryReadPersistenceCapability(JsonElement root)
    {
        return PaseoJsonHelper.TryGetPropertyIgnoreCase(root, "capabilities", out JsonElement capsEl)
            && capsEl.ValueKind == JsonValueKind.Object
            && PaseoJsonHelper.TryGetBoolIgnoreCase(capsEl, "persistence", out bool persistenceFlag)
            && persistenceFlag;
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

            return PaseoLogAndUsageParser.ExtractLastAssistantTextFromLogs(logsResult.StdOut);
        }
        catch
        {
            return null;
        }
    }

    internal static string? ExtractLastAssistantTextFromLogs(string rawLogs) =>
        PaseoLogAndUsageParser.ExtractLastAssistantTextFromLogs(rawLogs);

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

            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(root, "agent", out JsonElement agentEl) && agentEl.ValueKind == JsonValueKind.Object)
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
                PaseoJsonHelper.TryGetPropertyIgnoreCase(arrayEl, "agents", out JsonElement nested))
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
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(doc.RootElement, "error", out JsonElement errEl) &&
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
            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(doc.RootElement, "error", out JsonElement errEl) &&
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

    private static string? TryGetString(JsonElement element, string propertyName) =>
        PaseoJsonHelper.TryGetStringIgnoreCase(element, propertyName);

    private sealed record DaemonProbeSnapshot(bool IsReady, string Summary, DateTimeOffset CheckedAtUtc);
}
