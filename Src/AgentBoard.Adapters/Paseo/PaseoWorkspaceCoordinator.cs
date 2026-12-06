using System.Text.Json;

namespace AgentBoard.Adapters.Paseo;

internal sealed class PaseoWorkspaceCoordinator
{
    private readonly IPaseoCliRunner _cliRunner;

    public PaseoWorkspaceCoordinator(IPaseoCliRunner cliRunner)
    {
        _cliRunner = cliRunner;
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
            return;
        }

        try
        {
            await _cliRunner
                .RunAsync(["workspace", "archive", workspaceId, "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
        }
        catch
        {
            // 忽略工作区归档失败，不影响主流程。
        }
    }

    public async Task<string?> TryGetAgentWorkspaceIdAsync(string sessionId, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
        }

        try
        {
            // paseo inspect 不返回 workspaceId，需通过全局会话列表按 id 匹配。
            PaseoCliResult listResult = await _cliRunner
                .RunAsync(["ls", "--global", "--all", "--json"], workingDirectory: null, cancellationToken)
                .ConfigureAwait(false);
            if (!listResult.IsSuccess || string.IsNullOrWhiteSpace(listResult.StdOut))
            {
                return null;
            }

            return ExtractAgentWorkspaceId(listResult.StdOut, sessionId);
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
            return IsTaskWorkspaceTitle(workspaceName);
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

    internal static string? ExtractAgentWorkspaceId(string json, string sessionId)
    {
        if (string.IsNullOrWhiteSpace(json) || string.IsNullOrWhiteSpace(sessionId))
        {
            return null;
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

            if (arrayEl.ValueKind == JsonValueKind.Array)
            {
                foreach (JsonElement item in arrayEl.EnumerateArray())
                {
                    if (item.ValueKind != JsonValueKind.Object)
                    {
                        continue;
                    }

                    string? id = TryGetString(item, "id") ?? TryGetString(item, "agentId");
                    if (!string.Equals(id, sessionId, StringComparison.OrdinalIgnoreCase))
                    {
                        continue;
                    }

                    string? workspaceId = TryGetString(item, "workspaceId");
                    if (!string.IsNullOrWhiteSpace(workspaceId))
                    {
                        return workspaceId.Trim();
                    }

                    if (item.TryGetProperty("workspace", out JsonElement itemWs) && itemWs.ValueKind == JsonValueKind.Object)
                    {
                        string? nestedWsId = TryGetString(itemWs, "workspaceId") ?? TryGetString(itemWs, "id");
                        if (!string.IsNullOrWhiteSpace(nestedWsId))
                        {
                            return nestedWsId.Trim();
                        }
                    }

                    return null;
                }

                return null;
            }

            return ExtractWorkspaceId(json);
        }
        catch
        {
            return null;
        }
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
                    return TryGetString(item, "title") ?? TryGetString(item, "name");
                }
            }
        }
        catch
        {
            // 忽略解析异常。
        }

        return null;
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
