using System.Diagnostics;
using System.Globalization;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;

namespace AgentBoard.Adapters.Helpers;

/// <summary>
/// 跨适配器共享的 AgentBoard 服务地址解析与子进程环境变量/PATH 注入工具。
/// </summary>
public static class HarnessEnvironmentHelper
{
    public static void ApplyAgentBoardEnvironment(
        ProcessStartInfo startInfo,
        AdapterLaunchRequest request,
        string? sessionId = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        ArgumentNullException.ThrowIfNull(startInfo);
        ArgumentNullException.ThrowIfNull(request);

        if (request.IsDelegation)
        {
            DelegationLaunchContext delegation = request.RequireDelegationContext();
            ApplyDelegationEnvironment(
                startInfo,
                delegation,
                request.EffectiveRepositoryId,
                request.ToolProfile,
                sessionId,
                request.ServerUrl,
                sourceEnv);
            return;
        }

        ApplyAgentBoardEnvironment(
            startInfo,
            request.RequireTask().Id,
            request.EffectiveRepositoryId,
            request.ToolProfile,
            sessionId,
            request.ServerUrl,
            sourceEnv);
    }

    public static void ApplyAgentBoardEnvironment(
        ProcessStartInfo startInfo,
        long taskId,
        string? repositoryId,
        string? toolProfile,
        string? sessionId = null,
        string? serverUrl = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        ArgumentNullException.ThrowIfNull(startInfo);
        InitializeSourceEnvironmentIfProvided(startInfo, sourceEnv);

        startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_TASK_ID] = taskId.ToString(CultureInfo.InvariantCulture);
        RemoveDelegationEnvironmentVariables(startInfo);
        ApplyCommonAgentBoardEnvironment(startInfo, repositoryId, toolProfile, sessionId, serverUrl, sourceEnv);
    }

    public static void ApplyDelegationEnvironment(
        ProcessStartInfo startInfo,
        DelegationLaunchContext delegation,
        string? repositoryId = null,
        string? toolProfile = null,
        string? sessionId = null,
        string? serverUrl = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        ArgumentNullException.ThrowIfNull(startInfo);
        ArgumentNullException.ThrowIfNull(delegation);
        if (string.IsNullOrWhiteSpace(delegation.RunId))
        {
            throw new ArgumentException("DelegationLaunchContext.RunId 不能为空。", nameof(delegation));
        }

        InitializeSourceEnvironmentIfProvided(startInfo, sourceEnv);

        // Delegation 模式严禁注入 AGENTBOARD_TASK_ID，避免子代理误判自身隶属某个工单或沿用宿主遗留 TASK_ID。
        startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TASK_ID);

        string runId = delegation.RunId.Trim();
        string rootRunId = !string.IsNullOrWhiteSpace(delegation.RootRunId) ? delegation.RootRunId.Trim() : runId;
        startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_WORKFLOW_RUN_ID] = runId;
        startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_ROOT_RUN_ID] = rootRunId;

        if (!string.IsNullOrWhiteSpace(delegation.ParentRunId))
        {
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID] = delegation.ParentRunId.Trim();
        }
        else
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID);
        }

        startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH] =
            delegation.DelegationDepth.ToString(CultureInfo.InvariantCulture);

        string? effectiveRepoId = !string.IsNullOrWhiteSpace(repositoryId)
            ? repositoryId
            : delegation.RepoId;
        ApplyCommonAgentBoardEnvironment(startInfo, effectiveRepoId, toolProfile, sessionId, serverUrl, sourceEnv);
    }

    /// <summary>
    /// 构建跨适配器（如 Paseo <c>--env</c>）共享的 AgentBoard 启动环境变量键值对，
    /// 确保 Task 与 Delegation 模式的环境变量注入策略完全一致。
    /// </summary>
    public static IReadOnlyList<KeyValuePair<string, string>> BuildLaunchEnvironmentEntries(
        AdapterLaunchRequest request,
        string? sessionId = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        ArgumentNullException.ThrowIfNull(request);
        List<KeyValuePair<string, string>> entries = [];

        if (request.IsDelegation)
        {
            DelegationLaunchContext delegation = request.RequireDelegationContext();
            string runId = delegation.RunId.Trim();
            string rootRunId = !string.IsNullOrWhiteSpace(delegation.RootRunId) ? delegation.RootRunId.Trim() : runId;
            entries.Add(new KeyValuePair<string, string>(AdapterConsts.ENV_AGENTBOARD_WORKFLOW_RUN_ID, runId));
            entries.Add(new KeyValuePair<string, string>(AdapterConsts.ENV_AGENTBOARD_ROOT_RUN_ID, rootRunId));
            if (!string.IsNullOrWhiteSpace(delegation.ParentRunId))
            {
                entries.Add(new KeyValuePair<string, string>(AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID, delegation.ParentRunId.Trim()));
            }
            entries.Add(new KeyValuePair<string, string>(
                AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH,
                delegation.DelegationDepth.ToString(CultureInfo.InvariantCulture)));
        }
        else
        {
            entries.Add(new KeyValuePair<string, string>(
                AdapterConsts.ENV_AGENTBOARD_TASK_ID,
                request.RequireTask().Id.ToString(CultureInfo.InvariantCulture)));
        }

        string? effectiveRepoId = request.EffectiveRepositoryId;
        if (!string.IsNullOrWhiteSpace(effectiveRepoId))
        {
            entries.Add(new KeyValuePair<string, string>(AdapterConsts.ENV_AGENTBOARD_REPO_ID, effectiveRepoId));
        }

        if (!string.IsNullOrWhiteSpace(request.ToolProfile))
        {
            string normalizedRole = request.ToolProfile.Trim();
            entries.Add(new KeyValuePair<string, string>(AdapterConsts.ENV_AGENTBOARD_ROLE, normalizedRole));
            entries.Add(new KeyValuePair<string, string>(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE, normalizedRole));
        }

        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            entries.Add(new KeyValuePair<string, string>(AdapterConsts.ENV_AGENTBOARD_SESSION_ID, sessionId.Trim()));
        }

        entries.Add(new KeyValuePair<string, string>(
            AdapterConsts.ENV_AGENTBOARD_SERVER_URL,
            ResolveAgentBoardServerUrl(request.ServerUrl, sourceEnv)));

        return entries;
    }

    public static void RemoveDelegationEnvironmentVariables(ProcessStartInfo startInfo)
    {
        ArgumentNullException.ThrowIfNull(startInfo);
        startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_WORKFLOW_RUN_ID);
        startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_ROOT_RUN_ID);
        startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_PARENT_RUN_ID);
        startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_DELEGATION_DEPTH);
    }

    private static void InitializeSourceEnvironmentIfProvided(
        ProcessStartInfo startInfo,
        IReadOnlyDictionary<string, string?>? sourceEnv)
    {
        if (sourceEnv is null)
        {
            return;
        }

        startInfo.Environment.Clear();
        foreach ((string key, string? value) in sourceEnv)
        {
            if (!string.IsNullOrWhiteSpace(key) && value is not null)
            {
                startInfo.Environment[key] = value;
            }
        }
    }

    private static void ApplyCommonAgentBoardEnvironment(
        ProcessStartInfo startInfo,
        string? repositoryId,
        string? toolProfile,
        string? sessionId,
        string? serverUrl,
        IReadOnlyDictionary<string, string?>? sourceEnv)
    {
        if (!string.IsNullOrWhiteSpace(repositoryId))
        {
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_REPO_ID] = repositoryId.Trim();
        }
        else
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_REPO_ID);
        }

        if (!string.IsNullOrWhiteSpace(toolProfile))
        {
            string normalizedRole = toolProfile.Trim();
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE] = normalizedRole;
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_ROLE] = normalizedRole;
        }
        else
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_TOOL_PROFILE);
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_ROLE);
        }

        if (!string.IsNullOrWhiteSpace(sessionId))
        {
            startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_SESSION_ID] = sessionId.Trim();
        }
        else
        {
            startInfo.Environment.Remove(AdapterConsts.ENV_AGENTBOARD_SESSION_ID);
        }

        string effectiveServerUrl = ResolveAgentBoardServerUrl(serverUrl, sourceEnv);
        startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_SERVER_URL] = effectiveServerUrl;

        PrependAgentBoardBinToPath(startInfo, userHomeOverride: null, sourceEnv: sourceEnv);
    }

    public static string ResolveAgentBoardServerUrl(
        string? explicitServerUrl = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        if (!string.IsNullOrWhiteSpace(explicitServerUrl))
        {
            return explicitServerUrl.Trim().TrimEnd('/');
        }

        string? envUrl = sourceEnv is not null
            ? TryGetEnvValue(sourceEnv, AdapterConsts.ENV_AGENTBOARD_SERVER_URL)
            : Environment.GetEnvironmentVariable(AdapterConsts.ENV_AGENTBOARD_SERVER_URL);
        if (!string.IsNullOrWhiteSpace(envUrl))
        {
            return envUrl.Trim().TrimEnd('/');
        }

        return $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}";
    }

    public static void PrependAgentBoardBinToPath(
        ProcessStartInfo startInfo,
        string? userHomeOverride = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        ArgumentNullException.ThrowIfNull(startInfo);

        string? effectiveHomeOverride = userHomeOverride;
        if (string.IsNullOrWhiteSpace(effectiveHomeOverride) && sourceEnv is not null)
        {
            effectiveHomeOverride = TryGetEnvValue(sourceEnv, UserConfigConsts.USER_HOME_ENV_VAR);
        }

        string userHome = UserBoardConfigStore.ResolveUserHomeDirectory(effectiveHomeOverride);
        string binDir = Path.Combine(userHome, "bin");
        string pathKey = "PATH";
        string? existingPath = null;

        foreach (string key in startInfo.Environment.Keys)
        {
            if (string.Equals(key, "PATH", StringComparison.OrdinalIgnoreCase))
            {
                pathKey = key;
                existingPath = startInfo.Environment[key];
                break;
            }
        }

        if (string.IsNullOrWhiteSpace(existingPath))
        {
            startInfo.Environment[pathKey] = binDir;
            return;
        }

        StringComparison cmp = OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        string[] segments = existingPath.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries);
        if (segments.Length > 0 && string.Equals(segments[0].Trim(), binDir, cmp))
        {
            return;
        }

        startInfo.Environment[pathKey] = $"{binDir}{Path.PathSeparator}{existingPath}";
    }

    private static string? TryGetEnvValue(IReadOnlyDictionary<string, string?> env, string name)
    {
        if (env.TryGetValue(name, out string? exact))
        {
            return exact;
        }

        foreach ((string key, string? value) in env)
        {
            if (string.Equals(key, name, StringComparison.OrdinalIgnoreCase))
            {
                return value;
            }
        }

        return null;
    }
}
