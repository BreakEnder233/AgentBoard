using System.Diagnostics;
using System.Globalization;
using AgentBoard.Adapters.Constants;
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
        long taskId,
        string? repositoryId,
        string? toolProfile,
        string? sessionId = null,
        string? serverUrl = null,
        IReadOnlyDictionary<string, string?>? sourceEnv = null)
    {
        ArgumentNullException.ThrowIfNull(startInfo);

        if (sourceEnv is not null)
        {
            startInfo.Environment.Clear();
            foreach ((string key, string? value) in sourceEnv)
            {
                if (!string.IsNullOrWhiteSpace(key) && value is not null)
                {
                    startInfo.Environment[key] = value;
                }
            }
        }

        startInfo.Environment[AdapterConsts.ENV_AGENTBOARD_TASK_ID] = taskId.ToString(CultureInfo.InvariantCulture);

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
