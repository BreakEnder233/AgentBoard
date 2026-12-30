using System.Globalization;
using System.Text.Json;
using AgentBoard.Core.Configuration;
using AgentBoard.Protocol;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Primitives;

namespace AgentBoard.Server.Endpoints;

internal static class RepoRequestResolver
{
    public const string HEADER_REPO = ProtocolConsts.HEADER_REPO;

    public static string? ExtractRepoSelector(HttpContext httpContext)
    {
        string? repo = httpContext.Request.Query[ProtocolConsts.QUERY_REPO].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(repo))
        {
            return repo.Trim();
        }

        string? repoId = httpContext.Request.Query[ProtocolConsts.QUERY_REPO_ID].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(repoId))
        {
            return repoId.Trim();
        }

        string? header = httpContext.Request.Headers[HEADER_REPO].FirstOrDefault();
        if (!string.IsNullOrWhiteSpace(header))
        {
            return header.Trim();
        }

        return null;
    }

    public static BoardRepositoryContext ResolveRequired(HttpContext httpContext, BoardRepositoryManager manager)
    {
        return manager.ResolveRequiredContext(ExtractRepoSelector(httpContext));
    }

    public static BoardRepositoryContext? ResolveOptional(HttpContext httpContext, BoardRepositoryManager manager)
    {
        return manager.TryGetContext(ExtractRepoSelector(httpContext));
    }

    /// <summary>
    /// 使用 5 级多仓路由（显式 Query/Header -> X-AgentBoard-Session -> X-AgentBoard-Root-Session -> X-AgentBoard-Cwd -> 全局激活仓）
    /// 解析 HTTP 请求对应的仓库上下文，供 /api/attachments* 与 /wait* 端点复用。
    /// </summary>
    public static (BoardRepositoryContext? Context, RepoRoutingResolution Routing) ResolveWithFiveTierRouting(
        HttpContext httpContext,
        BoardRepositoryManager manager,
        bool requireRegisteredWorkspaceCwd = false)
    {
        McpRequestContext reqCtx = BoardRequestContextResolver.ExtractRequestContext(httpContext.Request);
        RepoRoutingResolution routing = BoardRequestContextResolver.ResolveRepoRouting(
            manager,
            args: default,
            session: null,
            requestContext: reqCtx,
            requireRegisteredWorkspaceCwd: requireRegisteredWorkspaceCwd);
        if (routing.HasError)
        {
            return (null, routing);
        }

        BoardRepositoryContext? ctx = manager.TryGetContext(routing.RepoSelector);
        return (ctx, routing);
    }
}

public sealed record RepoRoutingResolution(
    string? RepoSelector,
    string? ErrorCode = null,
    string? ErrorMessage = null,
    object? ErrorPayload = null)
{
    public bool HasError => !string.IsNullOrWhiteSpace(ErrorCode);
}

/// <summary>
/// 供 /api/cli/invoke 与 /mcp 共享的 5 级多仓路由与防跨仓串单上下文解析器：
/// 1. 显式参数（--repo / args.repoId）
/// 2. 请求 Header / UTF-8 Query 或会话默认绑定
/// 3. 宿主会话反查（X-AgentBoard-Session 精确反查 repoId+taskId；X-AgentBoard-Root-Session 仅反查 repoId，严禁隐式绑定写 taskId）
/// 4. X-AgentBoard-Cwd 最长前缀匹配（未登记项目目录直接拦截返回 UNREGISTERED_WORKSPACE_REPO）
/// 5. 全局激活仓库（仅无未登记项目 cwd 冲突时）
/// </summary>
public static class BoardRequestContextResolver
{
    public static McpRequestContext ExtractRequestContext(HttpRequest request)
    {
        string? repoId = FirstNonEmpty(
            request.Query[ProtocolConsts.QUERY_REPO_ID].FirstOrDefault(),
            request.Query[ProtocolConsts.QUERY_REPO].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_REPO].FirstOrDefault());

        string? adapterSessionId = FirstNonEmpty(
            request.Query[ProtocolConsts.QUERY_SESSION_ID].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_SESSION].FirstOrDefault());

        string? rootAdapterSessionId = FirstNonEmpty(
            request.Query[ProtocolConsts.QUERY_ROOT_SESSION_ID].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_ROOT_SESSION].FirstOrDefault());

        string? clientCwd = FirstNonEmpty(
            request.Query[ProtocolConsts.QUERY_CWD].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_CWD].FirstOrDefault());

        string? toolProfile = FirstNonEmpty(
            request.Query[ProtocolConsts.QUERY_PROFILE].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_TOOL_PROFILE].FirstOrDefault());

        string? role = FirstNonEmpty(
            request.Query[ProtocolConsts.QUERY_ROLE].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_ROLE].FirstOrDefault());

        long? taskId = TryParsePositiveLong(request.Query[ProtocolConsts.QUERY_TASK_ID].FirstOrDefault())
            ?? TryParsePositiveLong(request.Headers[ProtocolConsts.HEADER_TASK].FirstOrDefault());

        string? rawMode = FirstNonEmpty(
            request.Query[ProtocolConsts.QUERY_MCP_MODE].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_MCP_MODE].FirstOrDefault());
        McpExposureMode? exposureMode = McpToolCatalog.TryParseExposureMode(rawMode, out McpExposureMode parsedMode)
            ? parsedMode
            : null;

        string? adapterName = FirstNonEmpty(
            request.Query[ProtocolConsts.QUERY_ADAPTER].FirstOrDefault(),
            request.Headers[ProtocolConsts.HEADER_ADAPTER].FirstOrDefault());

        string? orchestratorToken = FirstNonEmpty(
            request.Headers[ProtocolConsts.HEADER_ORCHESTRATOR_TOKEN].FirstOrDefault());

        return new McpRequestContext(
            RepoId: repoId,
            AdapterSessionId: adapterSessionId,
            ClientCwd: clientCwd,
            ToolProfile: toolProfile,
            TaskId: taskId,
            RootAdapterSessionId: rootAdapterSessionId,
            Role: role,
            ExposureMode: exposureMode,
            AdapterName: adapterName,
            OrchestratorToken: orchestratorToken);
    }

    public static string? ExtractRepoSelectorFromArgs(JsonElement args)
    {
        if (args.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        return McpJsonArgReader.GetString(args, "repoId")
            ?? McpJsonArgReader.GetString(args, "repo")
            ?? McpJsonArgReader.GetString(args, "repositoryPath")
            ?? McpJsonArgReader.GetString(args, "worktreePath");
    }

    public static RepoRoutingResolution ResolveRepoRouting(
        BoardRepositoryManager repoManager,
        JsonElement args,
        McpSessionState? session,
        McpRequestContext? requestContext,
        bool requireRegisteredWorkspaceCwd,
        string? explicitRepoOverride = null)
    {
        // 1. 显式工具参数 / CLI --repo（最高优先级）。
        string? explicitArgRepo = FirstNonEmpty(explicitRepoOverride, ExtractRepoSelectorFromArgs(args));
        if (!string.IsNullOrWhiteSpace(explicitArgRepo))
        {
            return new RepoRoutingResolution(explicitArgRepo);
        }

        // 2. 请求级 Query/Header 或会话级默认 repoId 绑定。
        string? boundRepo = FirstNonEmpty(requestContext?.RepoId, session?.DefaultRepoId);
        if (!string.IsNullOrWhiteSpace(boundRepo))
        {
            return new RepoRoutingResolution(boundRepo);
        }

        // 3. 宿主会话反查仓库：先精确匹配 X-AgentBoard-Session，再退化使用 X-AgentBoard-Root-Session（仅用于反查 repoId）。
        string? boundAdapterSessionId = FirstNonEmpty(requestContext?.AdapterSessionId, session?.BoundAdapterSessionId);
        if (!string.IsNullOrWhiteSpace(boundAdapterSessionId))
        {
            string? repoBySession = repoManager.TryResolveRepoIdBySessionId(boundAdapterSessionId);
            if (!string.IsNullOrWhiteSpace(repoBySession))
            {
                return new RepoRoutingResolution(repoBySession);
            }
        }

        string? rootAdapterSessionId = FirstNonEmpty(requestContext?.RootAdapterSessionId, session?.RootAdapterSessionId);
        if (!string.IsNullOrWhiteSpace(rootAdapterSessionId))
        {
            string? repoByRootSession = repoManager.TryResolveRepoIdBySessionId(rootAdapterSessionId);
            if (!string.IsNullOrWhiteSpace(repoByRootSession))
            {
                return new RepoRoutingResolution(repoByRootSession);
            }
        }

        // 4. 请求级 Query/Header 或会话级工作区 cwd 最长前缀反查仓库。
        string? clientCwd = FirstNonEmpty(requestContext?.ClientCwd, session?.ClientCwd);
        if (!string.IsNullOrWhiteSpace(clientCwd))
        {
            string? repoByCwd = repoManager.TryResolveRepoIdByWorkspacePath(clientCwd);
            if (!string.IsNullOrWhiteSpace(repoByCwd))
            {
                return new RepoRoutingResolution(repoByCwd);
            }

            if (requireRegisteredWorkspaceCwd && !IsGenericNonProjectCwd(clientCwd, repoManager.UserConfigStore.UserHomeDirectory))
            {
                string message =
                    $"当前工作目录 '{clientCwd}' 未登记到 AgentBoard，已拦截防止误操作其他激活仓库。请显式传入 --repo <repoId>，或先执行 agentboard repo add \"{clientCwd}\" 登记该仓库。";
                return new RepoRoutingResolution(
                    RepoSelector: null,
                    ErrorCode: CliErrorCodes.UNREGISTERED_WORKSPACE_REPO,
                    ErrorMessage: message,
                    ErrorPayload: new
                    {
                        code = CliErrorCodes.UNREGISTERED_WORKSPACE_REPO,
                        cwd = clientCwd,
                        message,
                        suggestedActions = new[]
                        {
                            $"agentboard repo add \"{clientCwd}\"",
                            "在命令或工具参数中显式传入目标仓库 --repo <repoId>"
                        }
                    });
            }
        }

        // 5. 无任何有效绑定或项目 cwd 时回退到 ActiveRepositoryId（保持既有行为兼容）。
        return new RepoRoutingResolution(null);
    }

    /// <summary>
    /// 解析目标仓库内的隐式绑定工单 ID（防跨仓串单；严格禁止使用 X-AgentBoard-Root-Session 反查或隐式绑定 taskId）。
    /// </summary>
    public static long? ResolveBoundTaskId(
        BoardRepositoryManager repoManager,
        JsonElement args,
        BoardRepositoryContext targetContext,
        McpSessionState? session,
        McpRequestContext? requestContext,
        long? explicitTaskIdOverride = null,
        string? explicitRepoOverride = null)
    {
        string targetRepoId = targetContext.Config.RepositoryId;
        string? explicitArgRepo = FirstNonEmpty(explicitRepoOverride, ExtractRepoSelectorFromArgs(args));
        string? boundAdapterSessionId = FirstNonEmpty(requestContext?.AdapterSessionId, session?.BoundAdapterSessionId);
        string? rootAdapterSessionId = FirstNonEmpty(requestContext?.RootAdapterSessionId, session?.RootAdapterSessionId);
        string? clientCwd = FirstNonEmpty(requestContext?.ClientCwd, session?.ClientCwd);

        string? ResolveRepoIdOrNull(string? repoSelector)
        {
            if (string.IsNullOrWhiteSpace(repoSelector))
            {
                return null;
            }

            return repoManager.TryGetContext(repoSelector)?.Config.RepositoryId ?? repoSelector.Trim();
        }

        string? requestRepoId = ResolveRepoIdOrNull(requestContext?.RepoId);
        string? sessionRepoId = ResolveRepoIdOrNull(session?.DefaultRepoId);
        string? inferredRepoId = !string.IsNullOrWhiteSpace(boundAdapterSessionId)
            ? repoManager.TryResolveRepoIdBySessionId(boundAdapterSessionId)
            : null;
        if (string.IsNullOrWhiteSpace(inferredRepoId) && !string.IsNullOrWhiteSpace(rootAdapterSessionId))
        {
            inferredRepoId = repoManager.TryResolveRepoIdBySessionId(rootAdapterSessionId);
        }

        if (string.IsNullOrWhiteSpace(inferredRepoId) && !string.IsNullOrWhiteSpace(clientCwd))
        {
            inferredRepoId = repoManager.TryResolveRepoIdByWorkspacePath(clientCwd);
        }

        // 显式请求级 TaskId（例如 CLI --task 或 X-AgentBoard-Task）
        long? explicitTaskId = explicitTaskIdOverride is > 0
            ? explicitTaskIdOverride
            : (requestContext?.TaskId is > 0 ? requestContext.TaskId : null);
        if (explicitTaskId is > 0)
        {
            if (explicitTaskIdOverride is > 0)
            {
                return explicitTaskId.Value;
            }

            string? requestOwnerRepoId = FirstNonEmpty(requestRepoId, sessionRepoId, inferredRepoId);
            if (!string.IsNullOrWhiteSpace(requestOwnerRepoId))
            {
                return string.Equals(requestOwnerRepoId, targetRepoId, StringComparison.OrdinalIgnoreCase)
                    ? explicitTaskId.Value
                    : null;
            }

            return string.IsNullOrWhiteSpace(explicitArgRepo) ? explicitTaskId.Value : null;
        }

        // 防跨仓串单：会话级 DefaultTaskId 仅当会话自身归属仓库与 targetContext 一致时才可采用。
        if (session?.DefaultTaskId is > 0)
        {
            string? sessionOwnerRepoId = FirstNonEmpty(sessionRepoId, inferredRepoId);
            if (!string.IsNullOrWhiteSpace(sessionOwnerRepoId))
            {
                return string.Equals(sessionOwnerRepoId, targetRepoId, StringComparison.OrdinalIgnoreCase)
                    ? session.DefaultTaskId.Value
                    : null;
            }

            return string.IsNullOrWhiteSpace(explicitArgRepo) && string.IsNullOrWhiteSpace(requestRepoId)
                ? session.DefaultTaskId.Value
                : null;
        }

        // 仅当会话/cwd 未指向其他仓库时，在目标仓库内反查绑定任务；
        // 严禁将 rootAdapterSessionId 传入 TryResolveTaskIdBySessionOrWorkspace，防止子会话误绑定到父/根会话工单。
        string? effectiveOwnerRepoId = FirstNonEmpty(requestRepoId, sessionRepoId, inferredRepoId);
        if (!string.IsNullOrWhiteSpace(effectiveOwnerRepoId) &&
            !string.Equals(effectiveOwnerRepoId, targetRepoId, StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        return targetContext.TryResolveTaskIdBySessionOrWorkspace(boundAdapterSessionId, clientCwd);
    }

    private static readonly string[] HarnessPluginRelativeSubdirs =
    [
        ".agentboard",
        Path.Combine(".gemini", "config", "plugins"),
        Path.Combine(".gemini", "antigravity"),
        Path.Combine(".gemini", "antigravity-cli"),
        Path.Combine(".claude", "plugins"),
        Path.Combine(".codex", "plugins"),
        Path.Combine(".paseo", "plugins"),
        Path.Combine(".dsh", "profiles")
    ];

    private static readonly string[] HarnessPluginSlashMarkers =
    [
        "/.gemini/config/plugins",
        "/.gemini/antigravity",
        "/.gemini/antigravity-cli",
        "/.claude/plugins",
        "/.codex/plugins",
        "/.paseo/plugins",
        "/.dsh/profiles"
    ];

    public static bool IsGenericNonProjectCwd(string? rawCwd, string? userHomeDirectory = null)
    {
        if (string.IsNullOrWhiteSpace(rawCwd))
        {
            return true;
        }

        string normalized;
        try
        {
            string trimmed = rawCwd.Trim();
            if (!Path.IsPathFullyQualified(trimmed) ||
                trimmed.Contains("://", StringComparison.Ordinal))
            {
                return true;
            }

            normalized = UserBoardConfigStore.NormalizeRepositoryPath(trimmed);
        }
        catch
        {
            return true;
        }

        string? pathRoot = Path.GetPathRoot(normalized);
        if (!string.IsNullOrWhiteSpace(pathRoot) && UserBoardConfigStore.PathsEqual(normalized, pathRoot))
        {
            return true;
        }

        string?[] genericDirs =
        [
            Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
            Environment.GetEnvironmentVariable("HOME"),
            Environment.GetFolderPath(Environment.SpecialFolder.Windows),
            Environment.GetFolderPath(Environment.SpecialFolder.System),
            Environment.GetFolderPath(Environment.SpecialFolder.SystemX86),
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
            Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),
            Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),
            AppContext.BaseDirectory,
            userHomeDirectory,
            Path.GetTempPath()
        ];

        foreach (string? dir in genericDirs)
        {
            if (string.IsNullOrWhiteSpace(dir))
            {
                continue;
            }

            try
            {
                string normalizedGeneric = UserBoardConfigStore.NormalizeRepositoryPath(dir);
                if (UserBoardConfigStore.PathsEqual(normalized, normalizedGeneric))
                {
                    return true;
                }
            }
            catch
            {
                // 忽略异常环境路径
            }
        }

        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        // 严禁将 Path.GetTempPath() 作为前缀（单测会在 temp 下创建未登记项目目录），仅对自有安装/用户数据目录与各 Harness 插件目录做前缀匹配。
        if (IsSameOrSubPath(normalized, userHomeDirectory, comparison) ||
            IsSameOrSubPath(normalized, AppContext.BaseDirectory, comparison))
        {
            return true;
        }

        string? userHomeParent = null;
        if (!string.IsNullOrWhiteSpace(userHomeDirectory))
        {
            try
            {
                string normalizedUserHome = UserBoardConfigStore.NormalizeRepositoryPath(userHomeDirectory);
                userHomeParent = Path.GetDirectoryName(normalizedUserHome);
            }
            catch
            {
                userHomeParent = null;
            }
        }

        string?[] homeRoots =
        [
            Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
            Environment.GetEnvironmentVariable("HOME"),
            userHomeParent
        ];

        foreach (string? homeRoot in homeRoots)
        {
            if (string.IsNullOrWhiteSpace(homeRoot))
            {
                continue;
            }

            foreach (string relativeSubdir in HarnessPluginRelativeSubdirs)
            {
                try
                {
                    string candidatePrefix = Path.Combine(homeRoot, relativeSubdir);
                    if (IsSameOrSubPath(normalized, candidatePrefix, comparison))
                    {
                        return true;
                    }
                }
                catch
                {
                    // 忽略异常环境路径
                }
            }
        }

        string slashPath = normalized.Replace('\\', '/');
        foreach (string marker in HarnessPluginSlashMarkers)
        {
            if (slashPath.EndsWith(marker, comparison) ||
                slashPath.Contains(marker + "/", comparison))
            {
                return true;
            }
        }

        return false;
    }

    private static bool IsSameOrSubPath(string normalizedCandidate, string? rawPrefix, StringComparison comparison)
    {
        if (string.IsNullOrWhiteSpace(rawPrefix))
        {
            return false;
        }

        try
        {
            string normalizedPrefix = UserBoardConfigStore.NormalizeRepositoryPath(rawPrefix);
            string? prefixRoot = Path.GetPathRoot(normalizedPrefix);
            if (!string.IsNullOrWhiteSpace(prefixRoot) &&
                UserBoardConfigStore.PathsEqual(normalizedPrefix, prefixRoot))
            {
                return false;
            }

            if (UserBoardConfigStore.PathsEqual(normalizedCandidate, normalizedPrefix))
            {
                return true;
            }

            return normalizedCandidate.StartsWith(normalizedPrefix + Path.DirectorySeparatorChar, comparison);
        }
        catch
        {
            return false;
        }
    }

    private static long? TryParsePositiveLong(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        return long.TryParse(raw.Trim(), NumberStyles.Integer, CultureInfo.InvariantCulture, out long parsed) && parsed > 0
            ? parsed
            : null;
    }

    private static string? FirstNonEmpty(params string?[] candidates)
    {
        foreach (string? value in candidates)
        {
            if (!string.IsNullOrWhiteSpace(value))
            {
                return value.Trim();
            }
        }

        return null;
    }
}
