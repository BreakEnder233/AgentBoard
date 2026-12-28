using System.Text.Json;
using AgentBoard.Adapters.Constants;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Adapters.Paseo;

internal sealed class PaseoWorkspaceCoordinator
{
    private readonly IPaseoCliRunner _cliRunner;
    private readonly ILogger _logger;

    public PaseoWorkspaceCoordinator(IPaseoCliRunner cliRunner, ILogger? logger = null)
    {
        _cliRunner = cliRunner;
        _logger = logger ?? NullLogger.Instance;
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

        if (taskId > 0)
        {
            string? existingWorkspaceId = await TryFindExistingTaskWorkspaceAsync(taskId, repoWorkingDir, cancellationToken)
                .ConfigureAwait(false);
            if (!string.IsNullOrWhiteSpace(existingWorkspaceId))
            {
                return (existingWorkspaceId, false);
            }
        }

        string effectiveWorkspaceTitle = taskId > 0 && !IsTaskWorkspaceTitle(workspaceTitle)
            ? (string.IsNullOrWhiteSpace(workspaceTitle) ? $"[#{taskId}]" : $"[#{taskId}] {workspaceTitle.Trim()}")
            : workspaceTitle;

        string? createdWorkspaceId = await CreateTaskWorkspaceAsync(repoWorkingDir, effectiveWorkspaceTitle, cancellationToken)
            .ConfigureAwait(false);
        return string.IsNullOrWhiteSpace(createdWorkspaceId)
            ? (null, false)
            : (createdWorkspaceId, true);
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
        string? existingWorkspaceId = await TryFindExistingDelegationWorkspaceAsync(trimmedRootRunId, workingDir, cancellationToken)
            .ConfigureAwait(false);
        if (!string.IsNullOrWhiteSpace(existingWorkspaceId))
        {
            return (existingWorkspaceId, false);
        }

        string marker = BuildDelegationWorkspaceMarker(trimmedRootRunId);
        string effectiveWorkspaceTitle = !string.IsNullOrWhiteSpace(workspaceTitle) &&
                                         workspaceTitle.Contains(marker, StringComparison.Ordinal)
            ? workspaceTitle.Trim()
            : (string.IsNullOrWhiteSpace(workspaceTitle) ? marker : $"{marker} {workspaceTitle.Trim()}");

        string? createdWorkspaceId = await CreateTaskWorkspaceAsync(workingDir, effectiveWorkspaceTitle, cancellationToken)
            .ConfigureAwait(false);
        return string.IsNullOrWhiteSpace(createdWorkspaceId)
            ? (null, false)
            : (createdWorkspaceId, true);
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
                arrayEl.TryGetProperty("projects", out JsonElement nested))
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
                root.TryGetProperty("agents", out JsonElement nested))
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
                    item.TryGetProperty("workspace", out JsonElement itemWs) &&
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
        if (item.TryGetProperty("archived", out JsonElement archivedEl) &&
            archivedEl.ValueKind == JsonValueKind.True)
        {
            return true;
        }

        if (item.TryGetProperty("archivedAt", out JsonElement archivedAtEl) &&
            archivedAtEl.ValueKind == JsonValueKind.String &&
            !string.IsNullOrWhiteSpace(archivedAtEl.GetString()))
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

            if (root.TryGetProperty("workspace", out JsonElement wsEl) && wsEl.ValueKind == JsonValueKind.Object)
            {
                string? nested = TryGetString(wsEl, "workspaceId") ?? TryGetString(wsEl, "id");
                if (!string.IsNullOrWhiteSpace(nested))
                {
                    return nested.Trim();
                }
            }

            if (root.TryGetProperty("agent", out JsonElement agentEl) && agentEl.ValueKind == JsonValueKind.Object)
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

    private static string? TryGetString(JsonElement element, string propertyName)
    {
        return element.TryGetProperty(propertyName, out JsonElement value) && value.ValueKind == JsonValueKind.String
            ? value.GetString()
            : null;
    }
}
