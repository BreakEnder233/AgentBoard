using System.Collections.Concurrent;
using System.Globalization;
using System.Text.Json;
using AgentBoard.Adapters.Constants;
using AgentBoard.Core.Services;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Adapters.Paseo;

internal sealed class PaseoWorkspaceCoordinator
{
    private const int MAX_OWNERSHIP_CACHE_ENTRIES = 2048;

    private readonly IPaseoCliRunner _cliRunner;
    private readonly ILogger _logger;
    private readonly ConcurrentDictionary<string, RefCountedAsyncLock> _workspaceShardLocks = new(StringComparer.OrdinalIgnoreCase);
    private readonly Lock _shardMapLock = new();
    private readonly ConcurrentDictionary<string, string> _workspaceOwnerKeyCache = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<string, (string WorkspaceId, string OwnerKey)> _sessionOwnerCache = new(StringComparer.OrdinalIgnoreCase);
    private long _workspaceLifecycleEpoch;
    private int _activeLifecycleOps;

    public PaseoWorkspaceCoordinator(IPaseoCliRunner cliRunner, ILogger? logger = null)
    {
        _cliRunner = cliRunner;
        _logger = logger ?? NullLogger.Instance;
    }

    internal int ActiveShardLockCount => _workspaceShardLocks.Count;
    internal long CurrentLifecycleEpoch => Volatile.Read(ref _workspaceLifecycleEpoch);
    internal int ActiveLifecycleOpCount => Volatile.Read(ref _activeLifecycleOps);

    public IDisposable EnterLifecycleOperationScope()
    {
        Interlocked.Increment(ref _activeLifecycleOps);
        Interlocked.Increment(ref _workspaceLifecycleEpoch);
        return new LifecycleOperationScope(this);
    }

    public async Task<T> ExecuteUnderWorkspaceLockAsync<T>(
        string ownerKey,
        Func<CancellationToken, Task<T>> action,
        CancellationToken cancellationToken)
    {
        string normalizedKey = NormalizeOwnerKey(ownerKey);
        RefCountedAsyncLock gate = AcquireShardGate(normalizedKey);
        bool entered = false;
        try
        {
            await gate.WaitAsync(cancellationToken).ConfigureAwait(false);
            entered = true;
            return await action(cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            if (entered)
            {
                Interlocked.Increment(ref _workspaceLifecycleEpoch);
            }

            ReleaseShardGate(normalizedKey, gate, entered);
        }
    }

    public async Task ExecuteUnderWorkspaceLockAsync(
        string ownerKey,
        Func<CancellationToken, Task> action,
        CancellationToken cancellationToken)
    {
        _ = await ExecuteUnderWorkspaceLockAsync(
            ownerKey,
            async ct =>
            {
                await action(ct).ConfigureAwait(false);
                return true;
            },
            cancellationToken).ConfigureAwait(false);
    }

    public void RecordSessionWorkspaceOwnership(string? sessionId, string? workspaceId, string? ownerKey)
    {
        string? trimmedWs = string.IsNullOrWhiteSpace(workspaceId) ? null : workspaceId.Trim();
        string? trimmedOwner = string.IsNullOrWhiteSpace(ownerKey) ? null : ownerKey.Trim();
        if (!string.IsNullOrWhiteSpace(trimmedWs) && !string.IsNullOrWhiteSpace(trimmedOwner))
        {
            CacheWorkspaceOwnerKey(trimmedWs, trimmedOwner);
        }

        if (!string.IsNullOrWhiteSpace(sessionId) &&
            !string.IsNullOrWhiteSpace(trimmedWs) &&
            !string.IsNullOrWhiteSpace(trimmedOwner))
        {
            if (_sessionOwnerCache.Count >= MAX_OWNERSHIP_CACHE_ENTRIES && !_sessionOwnerCache.ContainsKey(sessionId.Trim()))
            {
                foreach (string staleKey in _sessionOwnerCache.Keys.Take(MAX_OWNERSHIP_CACHE_ENTRIES / 2))
                {
                    _sessionOwnerCache.TryRemove(staleKey, out _);
                }
            }

            _sessionOwnerCache[sessionId.Trim()] = (trimmedWs, trimmedOwner);
        }
    }

    public bool TryGetCachedOwnerKeyForSession(string? sessionId, out string? ownerKey)
    {
        ownerKey = null;
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return false;
        }

        if (_sessionOwnerCache.TryGetValue(sessionId.Trim(), out (string WorkspaceId, string OwnerKey) entry) &&
            !string.IsNullOrWhiteSpace(entry.OwnerKey))
        {
            ownerKey = entry.OwnerKey;
            return true;
        }

        return false;
    }

    public bool TryGetCachedOwnerKeyForWorkspace(string? workspaceId, out string? ownerKey)
    {
        ownerKey = null;
        if (string.IsNullOrWhiteSpace(workspaceId))
        {
            return false;
        }

        return _workspaceOwnerKeyCache.TryGetValue(workspaceId.Trim(), out ownerKey) &&
               !string.IsNullOrWhiteSpace(ownerKey);
    }

    public async Task<(string OwnerKey, bool? KnownManagedFromListing)> ResolveWorkspaceOwnerKeyAsync(
        string workspaceId,
        CancellationToken cancellationToken)
    {
        string trimmedWsId = workspaceId.Trim();
        if (_workspaceOwnerKeyCache.TryGetValue(trimmedWsId, out string? cachedOwnerKey) &&
            !string.IsNullOrWhiteSpace(cachedOwnerKey))
        {
            return (cachedOwnerKey, null);
        }

        try
        {
            PaseoCliResult list = await _cliRunner
                .RunAsync(["workspace", "ls", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (list.IsSuccess && !string.IsNullOrWhiteSpace(list.StdOut))
            {
                string? workspaceName = TryFindWorkspaceName(list.StdOut, trimmedWsId);
                string? parsedOwnerKey = TryParseOwnerKeyFromWorkspaceTitle(workspaceName);
                bool isManaged = IsManagedWorkspaceTitle(workspaceName);
                if (!string.IsNullOrWhiteSpace(parsedOwnerKey))
                {
                    CacheWorkspaceOwnerKey(trimmedWsId, parsedOwnerKey);
                    return (parsedOwnerKey, isManaged);
                }

                return (BuildFallbackWorkspaceOwnerKey(trimmedWsId), isManaged);
            }
        }
        catch
        {
            // 查询失败时回退至 ws:{workspaceId} 分片键。
        }

        return (BuildFallbackWorkspaceOwnerKey(trimmedWsId), null);
    }

    public async Task<(string? WorkspaceId, bool NewlyCreated)> FindOrCreateTaskWorkspaceAsync(
        long taskId,
        string repoWorkingDir,
        string workspaceTitle,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(repoWorkingDir))
        {
            return (null, false);
        }

        string? ownerKey = taskId > 0 ? BuildTaskOwnerKey(taskId) : null;
        if (taskId > 0)
        {
            string? existingWorkspaceId = await TryFindExistingTaskWorkspaceAsync(taskId, repoWorkingDir, cancellationToken)
                .ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(existingWorkspaceId))
            {
                CacheWorkspaceOwnerKey(existingWorkspaceId, ownerKey);
                return (existingWorkspaceId, false);
            }
        }

        string effectiveWorkspaceTitle = taskId > 0 && !IsTaskWorkspaceTitle(workspaceTitle)
            ? (string.IsNullOrWhiteSpace(workspaceTitle) ? $"[#{taskId}]" : $"[#{taskId}] {workspaceTitle.Trim()}")
            : workspaceTitle;

        string? createdWorkspaceId = await CreateTaskWorkspaceAsync(repoWorkingDir, effectiveWorkspaceTitle, cancellationToken)
            .ConfigureAwait(false);
        if (string.IsNullOrWhiteSpace(createdWorkspaceId))
        {
            return (null, false);
        }

        CacheWorkspaceOwnerKey(createdWorkspaceId, ownerKey);
        return (createdWorkspaceId, true);
    }

    public async Task<(string? WorkspaceId, bool NewlyCreated)> FindOrCreateDelegationWorkspaceAsync(
        string rootRunId,
        string workingDir,
        string workspaceTitle,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(rootRunId) || string.IsNullOrWhiteSpace(workingDir))
        {
            return (null, false);
        }

        string trimmedRootRunId = rootRunId.Trim();
        string ownerKey = BuildDelegationOwnerKey(trimmedRootRunId);
        string? existingWorkspaceId = await TryFindExistingDelegationWorkspaceAsync(trimmedRootRunId, workingDir, cancellationToken)
            .ConfigureAwait(false);
        if (!string.IsNullOrWhiteSpace(existingWorkspaceId))
        {
            CacheWorkspaceOwnerKey(existingWorkspaceId, ownerKey);
            return (existingWorkspaceId, false);
        }

        string marker = BuildDelegationWorkspaceMarker(trimmedRootRunId);
        string effectiveWorkspaceTitle = !string.IsNullOrWhiteSpace(workspaceTitle) &&
                                         workspaceTitle.Contains(marker, StringComparison.Ordinal)
            ? workspaceTitle.Trim()
            : (string.IsNullOrWhiteSpace(workspaceTitle) ? marker : $"{marker} {workspaceTitle.Trim()}");

        string? createdWorkspaceId = await CreateTaskWorkspaceAsync(workingDir, effectiveWorkspaceTitle, cancellationToken)
            .ConfigureAwait(false);
        if (string.IsNullOrWhiteSpace(createdWorkspaceId))
        {
            return (null, false);
        }

        CacheWorkspaceOwnerKey(createdWorkspaceId, ownerKey);
        return (createdWorkspaceId, true);
    }

    public async Task<string?> CreateTaskWorkspaceAsync(
        string repoWorkingDir,
        string workspaceTitle,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(repoWorkingDir))
        {
            return null;
        }

        string? projectId = await TryResolveProjectIdAsync(repoWorkingDir, cancellationToken).ConfigureAwait(false);
        List<string> args =
        [
            "workspace", "create",
            "--isolation", "local",
            "--path", repoWorkingDir,
            "--title", workspaceTitle,
            "--json"
        ];

        if (!string.IsNullOrWhiteSpace(projectId))
        {
            args.Add("--project");
            args.Add(projectId);
        }

        try
        {
            PaseoCliResult createResult = await _cliRunner
                .RunAsync(args, workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!createResult.IsSuccess || string.IsNullOrWhiteSpace(createResult.StdOut))
            {
                return null;
            }

            return ExtractWorkspaceId(createResult.StdOut);
        }
        catch
        {
            return null;
        }
    }

    public async Task TryRenameTaskWorkspaceAsync(
        string sessionId,
        string newTitle,
        CancellationToken cancellationToken)
    {
        string? workspaceId = await TryGetAgentWorkspaceIdAsync(sessionId, cancellationToken).ConfigureAwait(false);
        if (string.IsNullOrWhiteSpace(workspaceId))
        {
            return;
        }

        if (!await IsDedicatedTaskWorkspaceAsync(workspaceId, cancellationToken).ConfigureAwait(false))
        {
            return;
        }

        try
        {
            await _cliRunner
                .RunAsync(["workspace", "rename", workspaceId, newTitle, "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
        }
        catch
        {
            // 忽略工作区重命名失败，不影响主流程。
        }
    }

    public async Task TryArchiveTaskWorkspaceIfOwnedAsync(
        string? workspaceId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(workspaceId))
        {
            return;
        }

        if (!await IsDedicatedTaskWorkspaceAsync(workspaceId, cancellationToken).ConfigureAwait(false))
        {
            _logger.LogDebug(
                "跳过归档 Paseo 工作区 {WorkspaceId}：未识别为 AgentBoard 专用工单工作区或查询工作区列表失败。",
                workspaceId);
            return;
        }

        await TryArchiveKnownManagedWorkspaceAsync(workspaceId, cancellationToken).ConfigureAwait(false);
    }

    public async Task TryArchiveKnownManagedWorkspaceAsync(
        string? workspaceId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(workspaceId))
        {
            return;
        }

        try
        {
            PaseoCliResult archiveResult = await _cliRunner
                .RunAsync(["workspace", "archive", workspaceId, "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!archiveResult.IsSuccess)
            {
                string detail = !string.IsNullOrWhiteSpace(archiveResult.StdErr)
                    ? archiveResult.StdErr.Trim()
                    : archiveResult.StdOut.Trim();
                _logger.LogWarning(
                    "归档 Paseo 专用工作区 {WorkspaceId} 返回非零退出码（exit={ExitCode}），可能导致工作区残留：{Detail}",
                    workspaceId,
                    archiveResult.ExitCode,
                    detail.Length > 300 ? detail[..300] + "..." : detail);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(
                ex,
                "归档 Paseo 专用工作区 {WorkspaceId} 时发生异常（不影响主流程，但可能导致工作区残留）",
                workspaceId);
        }
    }

    public async Task<(string? WorkspaceId, bool HasOtherActiveAgents)> TryGetAgentWorkspaceOwnershipAsync(
        string sessionId,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return (null, false);
        }

        try
        {
            // paseo inspect 不返回 workspaceId，需通过全局会话列表按 id 匹配，并顺便判断同工作区是否仍有其他活跃会话。
            PaseoCliResult listResult = await _cliRunner
                .RunAsync(["ls", "--global", "--all", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!listResult.IsSuccess || string.IsNullOrWhiteSpace(listResult.StdOut))
            {
                return (null, false);
            }

            return ExtractAgentWorkspaceOwnership(listResult.StdOut, sessionId);
        }
        catch
        {
            return (null, false);
        }
    }

    public async Task<string?> TryGetAgentWorkspaceIdAsync(string sessionId, CancellationToken cancellationToken)
    {
        (string? workspaceId, _) = await TryGetAgentWorkspaceOwnershipAsync(sessionId, cancellationToken).ConfigureAwait(false);
        return workspaceId;
    }

    private async Task<string?> TryFindExistingTaskWorkspaceAsync(
        long taskId,
        string repoWorkingDir,
        CancellationToken cancellationToken)
    {
        try
        {
            PaseoCliResult listResult = await _cliRunner
                .RunAsync(["workspace", "ls", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!listResult.IsSuccess || string.IsNullOrWhiteSpace(listResult.StdOut))
            {
                return null;
            }

            return TryFindActiveTaskWorkspaceId(listResult.StdOut, taskId, repoWorkingDir);
        }
        catch
        {
            return null;
        }
    }

    private async Task<string?> TryFindExistingDelegationWorkspaceAsync(
        string rootRunId,
        string workingDir,
        CancellationToken cancellationToken)
    {
        try
        {
            PaseoCliResult listResult = await _cliRunner
                .RunAsync(["workspace", "ls", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!listResult.IsSuccess || string.IsNullOrWhiteSpace(listResult.StdOut))
            {
                return null;
            }

            return TryFindActiveDelegationWorkspaceId(listResult.StdOut, rootRunId, workingDir);
        }
        catch
        {
            return null;
        }
    }

    private async Task<string?> TryResolveProjectIdAsync(string repoWorkingDir, CancellationToken cancellationToken)
    {
        try
        {
            PaseoCliResult result = await _cliRunner
                .RunAsync(["project", "ls", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!result.IsSuccess || string.IsNullOrWhiteSpace(result.StdOut))
            {
                return null;
            }

            return TryMatchProjectIdByPath(result.StdOut, repoWorkingDir);
        }
        catch
        {
            return null;
        }
    }

    private async Task<bool> IsDedicatedTaskWorkspaceAsync(string workspaceId, CancellationToken cancellationToken)
    {
        try
        {
            PaseoCliResult list = await _cliRunner
                .RunAsync(["workspace", "ls", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!list.IsSuccess || string.IsNullOrWhiteSpace(list.StdOut))
            {
                return false;
            }

            string? workspaceName = TryFindWorkspaceName(list.StdOut, workspaceId);
            return IsManagedWorkspaceTitle(workspaceName);
        }
        catch
        {
            return false;
        }
    }

    internal static string? TryMatchProjectIdByPath(string json, string targetPath)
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
                PaseoJsonHelper.TryGetPropertyIgnoreCase(arrayEl, "projects", out JsonElement nested))
            {
                arrayEl = nested;
            }

            if (arrayEl.ValueKind != JsonValueKind.Array)
            {
                return null;
            }

            StringComparison comparison = OperatingSystem.IsWindows()
                ? StringComparison.OrdinalIgnoreCase
                : StringComparison.Ordinal;

            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                string? path = TryGetString(item, "path");
                string? projectId = TryGetString(item, "projectId") ?? TryGetString(item, "id");
                if (string.IsNullOrWhiteSpace(path) || string.IsNullOrWhiteSpace(projectId))
                {
                    continue;
                }

                if (string.Equals(NormalizePathForCompare(path), normalizedTarget, comparison))
                {
                    return projectId.Trim();
                }
            }
        }
        catch
        {
            // 忽略解析异常。
        }

        return null;
    }

    internal static (string? WorkspaceId, bool HasOtherActiveAgents) ExtractAgentWorkspaceOwnership(string json, string sessionId)
    {
        if (string.IsNullOrWhiteSpace(json) || string.IsNullOrWhiteSpace(sessionId))
        {
            return (null, false);
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(json);
            JsonElement root = doc.RootElement;
            JsonElement arrayEl = root;
            if (root.ValueKind == JsonValueKind.Object &&
                PaseoJsonHelper.TryGetPropertyIgnoreCase(root, "agents", out JsonElement nested))
            {
                arrayEl = nested;
            }

            if (arrayEl.ValueKind != JsonValueKind.Array)
            {
                return (ExtractWorkspaceId(json), false);
            }

            string? targetWorkspaceId = null;
            List<(string Id, string? WorkspaceId, bool IsArchived)> entries = [];
            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                string? id = TryGetString(item, "id") ?? TryGetString(item, "agentId");
                if (string.IsNullOrWhiteSpace(id))
                {
                    continue;
                }

                string? itemWsId = TryGetString(item, "workspaceId");
                if (string.IsNullOrWhiteSpace(itemWsId) &&
                    PaseoJsonHelper.TryGetPropertyIgnoreCase(item, "workspace", out JsonElement itemWs) &&
                    itemWs.ValueKind == JsonValueKind.Object)
                {
                    itemWsId = TryGetString(itemWs, "workspaceId") ?? TryGetString(itemWs, "id");
                }

                string? trimmedWsId = string.IsNullOrWhiteSpace(itemWsId) ? null : itemWsId.Trim();
                bool isArchived = IsItemArchived(item);
                entries.Add((id.Trim(), trimmedWsId, isArchived));

                if (string.Equals(id.Trim(), sessionId.Trim(), StringComparison.OrdinalIgnoreCase))
                {
                    targetWorkspaceId = trimmedWsId;
                }
            }

            if (string.IsNullOrWhiteSpace(targetWorkspaceId))
            {
                return (null, false);
            }

            bool hasOtherActive = entries.Any(entry =>
                !entry.IsArchived &&
                !string.Equals(entry.Id, sessionId.Trim(), StringComparison.OrdinalIgnoreCase) &&
                string.Equals(entry.WorkspaceId, targetWorkspaceId, StringComparison.OrdinalIgnoreCase));

            return (targetWorkspaceId, hasOtherActive);
        }
        catch
        {
            return (null, false);
        }
    }

    internal static string? TryFindActiveTaskWorkspaceId(string json, long taskId, string? repoWorkingDir)
    {
        if (string.IsNullOrWhiteSpace(json) || taskId <= 0)
        {
            return null;
        }

        return TryFindActiveMarkedWorkspaceId(json, $"[#{taskId}]", repoWorkingDir);
    }

    internal static string? TryFindActiveDelegationWorkspaceId(string json, string rootRunId, string? workingDir)
    {
        if (string.IsNullOrWhiteSpace(json) || string.IsNullOrWhiteSpace(rootRunId))
        {
            return null;
        }

        return TryFindActiveMarkedWorkspaceId(json, BuildDelegationWorkspaceMarker(rootRunId.Trim()), workingDir);
    }

    private static string? TryFindActiveMarkedWorkspaceId(string json, string marker, string? targetWorkingDir)
    {
        string? normalizedTargetPath = string.IsNullOrWhiteSpace(targetWorkingDir)
            ? null
            : NormalizePathForCompare(targetWorkingDir);
        StringComparison pathComparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        try
        {
            using JsonDocument doc = JsonDocument.Parse(json);
            JsonElement arrayEl = doc.RootElement;
            if (arrayEl.ValueKind == JsonValueKind.Object &&
                PaseoJsonHelper.TryGetPropertyIgnoreCase(arrayEl, "workspaces", out JsonElement nested))
            {
                arrayEl = nested;
            }

            if (arrayEl.ValueKind != JsonValueKind.Array)
            {
                return null;
            }

            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.Object || IsItemArchived(item))
                {
                    continue;
                }

                string? wsId = TryGetString(item, "workspaceId") ?? TryGetString(item, "id");
                string? title = TryGetString(item, "title");
                string? wsName = !string.IsNullOrWhiteSpace(title) ? title : TryGetString(item, "name");
                if (string.IsNullOrWhiteSpace(wsId) || string.IsNullOrWhiteSpace(wsName))
                {
                    continue;
                }

                if (!wsName.Contains(marker, StringComparison.Ordinal))
                {
                    continue;
                }

                string? wsPath = TryGetString(item, "path") ?? TryGetString(item, "cwd");
                if (!string.IsNullOrWhiteSpace(normalizedTargetPath) &&
                    !string.IsNullOrWhiteSpace(wsPath) &&
                    !string.Equals(NormalizePathForCompare(wsPath), normalizedTargetPath, pathComparison))
                {
                    continue;
                }

                return wsId.Trim();
            }
        }
        catch
        {
            // 忽略解析异常。
        }

        return null;
    }

    private static bool IsItemArchived(JsonElement item)
    {
        if (PaseoJsonHelper.TryGetBoolIgnoreCase(item, "archived", out bool archivedFlag) && archivedFlag)
        {
            return true;
        }

        string? archivedAt = TryGetString(item, "archivedAt");
        if (!string.IsNullOrWhiteSpace(archivedAt))
        {
            return true;
        }

        string? status = TryGetString(item, "status");
        return string.Equals(status, "archived", StringComparison.OrdinalIgnoreCase);
    }

    internal static string? ExtractWorkspaceId(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return null;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(json);
            JsonElement root = doc.RootElement;
            string? direct = TryGetString(root, "workspaceId") ?? TryGetString(root, "id");
            if (!string.IsNullOrWhiteSpace(direct) && direct.StartsWith("wks_", StringComparison.OrdinalIgnoreCase))
            {
                return direct.Trim();
            }

            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(root, "workspace", out JsonElement wsEl) && wsEl.ValueKind == JsonValueKind.Object)
            {
                string? nested = TryGetString(wsEl, "workspaceId") ?? TryGetString(wsEl, "id");
                if (!string.IsNullOrWhiteSpace(nested))
                {
                    return nested.Trim();
                }
            }

            if (PaseoJsonHelper.TryGetPropertyIgnoreCase(root, "agent", out JsonElement agentEl) && agentEl.ValueKind == JsonValueKind.Object)
            {
                string? fromAgent = TryGetString(agentEl, "workspaceId");
                if (!string.IsNullOrWhiteSpace(fromAgent))
                {
                    return fromAgent.Trim();
                }
            }

            return TryGetString(root, "workspaceId")?.Trim();
        }
        catch
        {
            return null;
        }
    }

    internal static string? TryFindWorkspaceName(string json, string workspaceId)
    {
        if (string.IsNullOrWhiteSpace(json) || string.IsNullOrWhiteSpace(workspaceId))
        {
            return null;
        }

        try
        {
            using JsonDocument doc = JsonDocument.Parse(json);
            JsonElement arrayEl = doc.RootElement;
            if (arrayEl.ValueKind == JsonValueKind.Object &&
                PaseoJsonHelper.TryGetPropertyIgnoreCase(arrayEl, "workspaces", out JsonElement nested))
            {
                arrayEl = nested;
            }

            if (arrayEl.ValueKind != JsonValueKind.Array)
            {
                return null;
            }

            foreach (JsonElement item in arrayEl.EnumerateArray())
            {
                if (item.ValueKind != JsonValueKind.Object || IsItemArchived(item))
                {
                    continue;
                }

                string? id = TryGetString(item, "workspaceId") ?? TryGetString(item, "id");
                if (string.Equals(id, workspaceId, StringComparison.OrdinalIgnoreCase))
                {
                    string? title = TryGetString(item, "title");
                    return !string.IsNullOrWhiteSpace(title) ? title : TryGetString(item, "name");
                }
            }
        }
        catch
        {
            // 忽略解析异常。
        }

        return null;
    }

    internal static string BuildTaskOwnerKey(long taskId) => $"task:{taskId.ToString(CultureInfo.InvariantCulture)}";

    internal static string BuildDelegationOwnerKey(string rootRunId) => $"wfd:{rootRunId.Trim()}";

    internal static string BuildFallbackWorkspaceOwnerKey(string workspaceId) => $"ws:{workspaceId.Trim()}";

    internal static string? TryParseOwnerKeyFromWorkspaceTitle(string? title)
    {
        if (string.IsNullOrWhiteSpace(title))
        {
            return null;
        }

        int wfdStart = title.IndexOf(AdapterConsts.PASEO_DELEGATION_WORKSPACE_MARKER_PREFIX, StringComparison.Ordinal);
        if (wfdStart >= 0)
        {
            int valueStart = wfdStart + AdapterConsts.PASEO_DELEGATION_WORKSPACE_MARKER_PREFIX.Length;
            int wfdEnd = title.IndexOf(']', valueStart);
            if (wfdEnd > valueStart)
            {
                string rootRunId = title[valueStart..wfdEnd].Trim();
                if (!string.IsNullOrWhiteSpace(rootRunId))
                {
                    return BuildDelegationOwnerKey(rootRunId);
                }
            }
        }

        int searchFrom = 0;
        while (searchFrom < title.Length)
        {
            int taskStart = title.IndexOf("[#", searchFrom, StringComparison.Ordinal);
            if (taskStart < 0)
            {
                break;
            }

            int idStart = taskStart + 2;
            int taskEnd = title.IndexOf(']', idStart);
            if (taskEnd < 0)
            {
                break;
            }

            string candidate = title[idStart..taskEnd].Trim();
            if (long.TryParse(candidate, NumberStyles.None, CultureInfo.InvariantCulture, out long taskId) && taskId > 0)
            {
                return BuildTaskOwnerKey(taskId);
            }

            searchFrom = taskEnd + 1;
        }

        return null;
    }

    private void CacheWorkspaceOwnerKey(string? workspaceId, string? ownerKey)
    {
        if (string.IsNullOrWhiteSpace(workspaceId) || string.IsNullOrWhiteSpace(ownerKey))
        {
            return;
        }

        string trimmedWs = workspaceId.Trim();
        if (_workspaceOwnerKeyCache.Count >= MAX_OWNERSHIP_CACHE_ENTRIES && !_workspaceOwnerKeyCache.ContainsKey(trimmedWs))
        {
            foreach (string staleKey in _workspaceOwnerKeyCache.Keys.Take(MAX_OWNERSHIP_CACHE_ENTRIES / 2))
            {
                _workspaceOwnerKeyCache.TryRemove(staleKey, out _);
            }
        }

        _workspaceOwnerKeyCache[trimmedWs] = ownerKey.Trim();
    }

    private RefCountedAsyncLock AcquireShardGate(string ownerKey)
    {
        lock (_shardMapLock)
        {
            while (true)
            {
                RefCountedAsyncLock gate = _workspaceShardLocks.GetOrAdd(ownerKey, static _ => new RefCountedAsyncLock());
                if (gate.TryAddRef())
                {
                    return gate;
                }

                _workspaceShardLocks.TryRemove(new KeyValuePair<string, RefCountedAsyncLock>(ownerKey, gate));
            }
        }
    }

    private void ReleaseShardGate(string ownerKey, RefCountedAsyncLock gate, bool enteredSemaphore)
    {
        if (enteredSemaphore)
        {
            gate.ReleaseSemaphore();
        }

        lock (_shardMapLock)
        {
            // 仅当当前调用方是最后一个引用时才退役移除，彻底避免正在等待同一分片的并发调用方分裂成两把锁。
            if (gate.RefCount == 1)
            {
                gate.MarkRetired();
                _workspaceShardLocks.TryRemove(new KeyValuePair<string, RefCountedAsyncLock>(ownerKey, gate));
            }

            gate.ReleaseRef();
        }
    }

    private static string NormalizeOwnerKey(string ownerKey) =>
        string.IsNullOrWhiteSpace(ownerKey) ? "ws:default" : ownerKey.Trim();

    private sealed class LifecycleOperationScope(PaseoWorkspaceCoordinator coordinator) : IDisposable
    {
        private int _disposed;

        public void Dispose()
        {
            if (Interlocked.Exchange(ref _disposed, 1) == 0)
            {
                Interlocked.Increment(ref coordinator._workspaceLifecycleEpoch);
                Interlocked.Decrement(ref coordinator._activeLifecycleOps);
            }
        }
    }

    internal static string BuildDelegationWorkspaceMarker(string rootRunId) =>
        $"{AdapterConsts.PASEO_DELEGATION_WORKSPACE_MARKER_PREFIX}{rootRunId}]";

    internal static bool IsManagedWorkspaceTitle(string? name) =>
        IsTaskWorkspaceTitle(name) || IsDelegationWorkspaceTitle(name);

    internal static bool IsDelegationWorkspaceTitle(string? name)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            return false;
        }

        return name.Contains(AdapterConsts.PASEO_DELEGATION_WORKSPACE_MARKER_PREFIX, StringComparison.Ordinal);
    }

    internal static bool IsTaskWorkspaceTitle(string? name)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            return false;
        }

        return name.Contains("[#", StringComparison.Ordinal);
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

    private static string? TryGetString(JsonElement element, string propertyName) =>
        PaseoJsonHelper.TryGetStringIgnoreCase(element, propertyName);
}
