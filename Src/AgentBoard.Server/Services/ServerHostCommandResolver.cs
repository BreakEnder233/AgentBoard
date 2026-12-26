using System.Diagnostics;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Protocol;

namespace AgentBoard.Server.Services;

public sealed record ServerHostInvocation(
    string FileName,
    IReadOnlyList<string> PrefixArguments,
    Enum_UpdateInstallMode InstallMode,
    string InstallRootDirectory,
    string? StableExecutablePath)
{
    public string FormatCommandLine(params string[] trailingArgs)
    {
        List<string> tokens = [FormatCommandToken(FileName, forcePathFormatting: LooksLikePath(FileName))];

        foreach (string prefixArg in PrefixArguments)
        {
            if (string.IsNullOrEmpty(prefixArg))
            {
                continue;
            }

            tokens.Add(FormatCommandToken(prefixArg, forcePathFormatting: true));
        }

        foreach (string trailingArg in trailingArgs)
        {
            if (string.IsNullOrEmpty(trailingArg))
            {
                continue;
            }

            tokens.Add(FormatCommandToken(trailingArg, forcePathFormatting: false));
        }

        return string.Join(' ', tokens);
    }

    public ProcessStartInfo CreateProcessStartInfo(IEnumerable<string> trailingArgs, bool useShellExecuteHidden = false)
    {
        ArgumentNullException.ThrowIfNull(trailingArgs);

        List<string> allArgs = new(PrefixArguments.Count + 8);
        foreach (string prefixArg in PrefixArguments)
        {
            allArgs.Add(prefixArg);
        }

        foreach (string trailingArg in trailingArgs)
        {
            allArgs.Add(trailingArg);
        }

        if (useShellExecuteHidden && OperatingSystem.IsWindows())
        {
            return new ProcessStartInfo
            {
                FileName = FileName,
                Arguments = string.Join(' ', allArgs.Select(QuoteWindowsProcessArg)),
                UseShellExecute = true,
                WindowStyle = ProcessWindowStyle.Hidden
            };
        }

        ProcessStartInfo startInfo = new()
        {
            FileName = FileName,
            UseShellExecute = false,
            CreateNoWindow = true
        };

        if (useShellExecuteHidden)
        {
            startInfo.RedirectStandardInput = true;
            startInfo.RedirectStandardOutput = true;
            startInfo.RedirectStandardError = true;
        }

        foreach (string arg in allArgs)
        {
            startInfo.ArgumentList.Add(arg);
        }

        return startInfo;
    }

    private static bool LooksLikePath(string value)
    {
        return value.Contains('/', StringComparison.Ordinal) ||
               value.Contains('\\', StringComparison.Ordinal) ||
               Path.IsPathRooted(value);
    }

    private static string FormatCommandToken(string value, bool forcePathFormatting)
    {
        string normalized = forcePathFormatting ? value.Replace('\\', '/') : value;
        if (forcePathFormatting || NeedsQuoting(normalized))
        {
            string escaped = normalized.Replace("\"", "\\\"", StringComparison.Ordinal);
            return $"\"{escaped}\"";
        }

        return normalized;
    }

    private static bool NeedsQuoting(string value)
    {
        foreach (char ch in value)
        {
            if (char.IsWhiteSpace(ch) || ch == '"')
            {
                return true;
            }
        }

        return false;
    }

    private static string QuoteWindowsProcessArg(string value)
    {
        if (string.IsNullOrEmpty(value))
        {
            return "\"\"";
        }

        if (!NeedsQuoting(value))
        {
            return value;
        }

        string escaped = value.Replace("\"", "\\\"", StringComparison.Ordinal);
        return $"\"{escaped}\"";
    }
}

/// <summary>
/// 统一解析当前 AgentBoard.Server 启动宿主（自包含 ReleaseBundle .exe 或源码 GitSource dotnet .dll），
/// 消除各处对 dotnet "&lt;Assembly.Location&gt;" 的硬编码。
/// </summary>
public static class ServerHostCommandResolver
{
    public const string RELEASE_META_FILE_NAME = "release-meta.json";
    public const string CURRENT_APP_SUBDIR = "current";
    public const string SERVER_SUBDIR = "server";
    public const string SERVER_DLL_NAME = "AgentBoard.Server.dll";
    public const string SERVER_EXE_NAME_WINDOWS = "AgentBoard.Server.exe";
    public const string SERVER_EXE_NAME_UNIX = "AgentBoard.Server";
    public const string DOTNET_HOST = "dotnet";
    public const string OLD_RUNTIME_DIR_NAME = ".old-runtime";
    public const string TARGET_FRAMEWORK_SUBDIR = "net10.0";
    public const string SOLUTION_FILE_NAME = "AgentBoard.sln";
    public const string CLI_EXECUTABLE_NAME = "agentboard";

    /// <summary>
    /// 统一生成托管等待命令：默认优先生成短小的 <c>agentboard wait ...</c> CLI 命令（适配 Claude Code / Paseo 权限白名单与全 5 大 Harness），
    /// 并保留 <c>preferCli: false</c> 走底层 <c>AgentBoard.Server --wait-*</c> 兼容格式。
    /// </summary>
    public static string FormatWaitCommand(
        string waitSubcommand,
        IReadOnlyList<string> positionalArgs,
        string? serverUrl = null,
        string? repoId = null,
        bool preferCli = true,
        string? userHomePath = null)
    {
        string normalizedKind = string.IsNullOrWhiteSpace(waitSubcommand)
            ? throw new ArgumentException("waitSubcommand 不能为空。", nameof(waitSubcommand))
            : waitSubcommand.Trim().ToLowerInvariant();
        string effectiveServerUrl = !string.IsNullOrWhiteSpace(serverUrl)
            ? serverUrl.Trim()
            : (Environment.GetEnvironmentVariable(ProtocolConsts.ENV_SERVER_URL)
                ?? $"http://{BoardCoreConsts.DEFAULT_HOST}:{BoardCoreConsts.DEFAULT_PORT}");

        if (preferCli)
        {
            List<string> tokens = [CLI_EXECUTABLE_NAME, "wait", normalizedKind];
            foreach (string arg in positionalArgs)
            {
                if (!string.IsNullOrWhiteSpace(arg))
                {
                    tokens.Add(FormatCliToken(arg.Trim()));
                }
            }

            if (!string.IsNullOrWhiteSpace(repoId))
            {
                tokens.Add("--repo");
                tokens.Add(FormatCliToken(repoId.Trim()));
            }

            if (!string.IsNullOrWhiteSpace(effectiveServerUrl))
            {
                tokens.Add("--server");
                tokens.Add(FormatCliToken(effectiveServerUrl));
            }

            return string.Join(' ', tokens);
        }

        List<string> legacyArgs = normalizedKind switch
        {
            "test" when positionalArgs.Count >= 1 => ["--wait-test", positionalArgs[0], "--server-url", effectiveServerUrl],
            "collab" when positionalArgs.Count >= 1 => ["--wait-collab", positionalArgs[0], "--server-url", effectiveServerUrl],
            "merge" when positionalArgs.Count >= 1 => ["--wait-merge", positionalArgs[0], "--server-url", effectiveServerUrl],
            "task" when positionalArgs.Count >= 1 => ["--wait-task", positionalArgs[0], "--server-url", effectiveServerUrl],
            "wf-step" when positionalArgs.Count >= 2 => ["--wait-workflow-step", positionalArgs[0], "--execution-id", positionalArgs[1], "--server-url", effectiveServerUrl],
            _ => throw new ArgumentException($"不支持的等待命令类型或参数不足：{normalizedKind}", nameof(waitSubcommand))
        };

        if (!string.IsNullOrWhiteSpace(repoId))
        {
            legacyArgs.Add("--repo-id");
            legacyArgs.Add(repoId.Trim());
        }

        return ResolveCurrent(userHomePath).FormatCommandLine([.. legacyArgs]);
    }

    private static string FormatCliToken(string value)
    {
        foreach (char ch in value)
        {
            if (char.IsWhiteSpace(ch) || ch == '"')
            {
                return $"\"{value.Replace("\"", "\\\"", StringComparison.Ordinal)}\"";
            }
        }

        return value;
    }

    public static ServerHostInvocation ResolveCurrent(string? userHomePath = null)
    {
        return Resolve(
            processPath: Environment.ProcessPath,
            baseDirectory: AppContext.BaseDirectory,
            assemblyLocation: typeof(ServerHostCommandResolver).Assembly.Location,
            userHomePath: userHomePath);
    }

    public static ServerHostInvocation Resolve(
        string? processPath,
        string baseDirectory,
        string? assemblyLocation,
        string? userHomePath = null)
    {
        string normalizedBaseDir = NormalizeDirectoryPath(
            string.IsNullOrWhiteSpace(baseDirectory) ? AppContext.BaseDirectory : baseDirectory);

        string? releaseMetaDir = TryFindReleaseMetaDirectory(normalizedBaseDir);
        bool isSelfContainedHost = IsSelfContainedServerProcess(processPath);

        if (releaseMetaDir is not null || isSelfContainedHost)
        {
            string userHome = UserBoardConfigStore.ResolveUserHomeDirectory(userHomePath);
            string exeName = OperatingSystem.IsWindows() ? SERVER_EXE_NAME_WINDOWS : SERVER_EXE_NAME_UNIX;
            string stableCandidate = Path.Combine(
                userHome,
                UserConfigConsts.APP_SUBDIR,
                CURRENT_APP_SUBDIR,
                SERVER_SUBDIR,
                exeName);
            string? stableExePath = File.Exists(stableCandidate)
                ? Path.GetFullPath(stableCandidate)
                : null;

            string resolvedExePath;
            if (!string.IsNullOrWhiteSpace(stableExePath))
            {
                resolvedExePath = stableExePath;
            }
            else if (isSelfContainedHost && !string.IsNullOrWhiteSpace(processPath))
            {
                resolvedExePath = Path.GetFullPath(processPath);
            }
            else
            {
                string baseExeCandidate = Path.Combine(normalizedBaseDir, exeName);
                if (File.Exists(baseExeCandidate))
                {
                    resolvedExePath = Path.GetFullPath(baseExeCandidate);
                }
                else if (!string.IsNullOrWhiteSpace(processPath))
                {
                    resolvedExePath = Path.GetFullPath(processPath);
                }
                else
                {
                    resolvedExePath = Path.GetFullPath(baseExeCandidate);
                }
            }

            string installRoot = releaseMetaDir ?? normalizedBaseDir;
            return new ServerHostInvocation(
                FileName: resolvedExePath,
                PrefixArguments: [],
                InstallMode: Enum_UpdateInstallMode.ReleaseBundle,
                InstallRootDirectory: installRoot,
                StableExecutablePath: stableExePath);
        }

        string dllPath = ResolveGitSourceDllPath(assemblyLocation, normalizedBaseDir);
        string? gitRepoRoot = TryDetectGitRepoRoot(normalizedBaseDir);
        if (gitRepoRoot is null)
        {
            string? dllDir = Path.GetDirectoryName(dllPath);
            if (!string.IsNullOrWhiteSpace(dllDir))
            {
                gitRepoRoot = TryDetectGitRepoRoot(dllDir);
            }
        }

        return new ServerHostInvocation(
            FileName: DOTNET_HOST,
            PrefixArguments: [dllPath],
            InstallMode: Enum_UpdateInstallMode.GitSource,
            InstallRootDirectory: gitRepoRoot ?? normalizedBaseDir,
            StableExecutablePath: null);
    }

    public static string? TryDetectGitRepoRoot(string startDir)
    {
        if (string.IsNullOrWhiteSpace(startDir))
        {
            return null;
        }

        string fullPath;
        try
        {
            fullPath = Path.GetFullPath(startDir.Trim());
        }
        catch
        {
            return null;
        }

        if (File.Exists(fullPath))
        {
            fullPath = Path.GetDirectoryName(fullPath) ?? fullPath;
        }

        DirectoryInfo? current = new(fullPath);
        while (current is not null)
        {
            string slnPath = Path.Combine(current.FullName, SOLUTION_FILE_NAME);
            string gitPath = Path.Combine(current.FullName, ".git");
            if (File.Exists(slnPath) && (Directory.Exists(gitPath) || File.Exists(gitPath)))
            {
                return NormalizeDirectoryPath(current.FullName);
            }

            current = current.Parent;
        }

        return null;
    }

    private static string? TryFindReleaseMetaDirectory(string baseDir)
    {
        if (File.Exists(Path.Combine(baseDir, RELEASE_META_FILE_NAME)))
        {
            return baseDir;
        }

        DirectoryInfo? parent = Directory.GetParent(baseDir);
        if (parent is not null && File.Exists(Path.Combine(parent.FullName, RELEASE_META_FILE_NAME)))
        {
            return NormalizeDirectoryPath(parent.FullName);
        }

        return null;
    }

    private static bool IsSelfContainedServerProcess(string? processPath)
    {
        if (string.IsNullOrWhiteSpace(processPath))
        {
            return false;
        }

        string fileName = Path.GetFileName(processPath.Trim());
        return string.Equals(fileName, SERVER_EXE_NAME_WINDOWS, StringComparison.OrdinalIgnoreCase) ||
               string.Equals(fileName, SERVER_EXE_NAME_UNIX, StringComparison.OrdinalIgnoreCase);
    }

    private static string ResolveGitSourceDllPath(string? assemblyLocation, string baseDir)
    {
        string rawDllPath = !string.IsNullOrWhiteSpace(assemblyLocation)
            ? Path.GetFullPath(assemblyLocation.Trim())
            : Path.GetFullPath(Path.Combine(baseDir, SERVER_DLL_NAME));

        string? dllDirPath = Path.GetDirectoryName(rawDllPath);
        if (string.IsNullOrWhiteSpace(dllDirPath))
        {
            return rawDllPath;
        }

        DirectoryInfo? dir = new(dllDirPath);
        while (dir is not null)
        {
            if (string.Equals(dir.Name, OLD_RUNTIME_DIR_NAME, StringComparison.OrdinalIgnoreCase))
            {
                DirectoryInfo? buildConfigParent = dir.Parent;
                if (buildConfigParent is not null)
                {
                    string canonicalDll = Path.GetFullPath(Path.Combine(
                        buildConfigParent.FullName,
                        TARGET_FRAMEWORK_SUBDIR,
                        SERVER_DLL_NAME));
                    if (File.Exists(canonicalDll))
                    {
                        return canonicalDll;
                    }
                }

                break;
            }

            dir = dir.Parent;
        }

        return rawDllPath;
    }

    private static string NormalizeDirectoryPath(string path)
    {
        string full = Path.GetFullPath(path.Trim());
        string root = Path.GetPathRoot(full) ?? string.Empty;
        if (!string.Equals(full, root, StringComparison.OrdinalIgnoreCase))
        {
            full = full.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        }

        return full;
    }
}
