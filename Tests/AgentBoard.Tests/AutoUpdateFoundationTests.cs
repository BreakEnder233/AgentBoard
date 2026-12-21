using System.Diagnostics;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class AutoUpdateFoundationTests : IDisposable
{
    private readonly string _tempRoot;

    public AutoUpdateFoundationTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-update-foundation-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略测试临时目录清理时的文件占用。
        }
    }

    // 行为: AgentBoard/自动更新配置与全局子目录路径解析
    [Fact]
    public void UserBoardConfigStore_UpdateFeedUrl_AndDirectories_WorkAsExpected()
    {
        string userHome = Path.Combine(_tempRoot, "home");
        UserBoardConfigStore store = new(userHome);

        Assert.Equal(Path.Combine(store.UserHomeDirectory, UserConfigConsts.APP_SUBDIR), store.AppDirectory);
        Assert.Equal(Path.Combine(store.UserHomeDirectory, UserConfigConsts.UPDATES_SUBDIR), store.UpdatesDirectory);
        Assert.Equal(string.Empty, store.Load().UpdateFeedUrl);

        UserBoardConfig updated = store.UpdatePreferences(updateFeedUrl: "  https://mirror.example.com/agentboard/manifest.json  ");
        Assert.Equal("https://mirror.example.com/agentboard/manifest.json", updated.UpdateFeedUrl);
        Assert.Equal("https://mirror.example.com/agentboard/manifest.json", store.Load().UpdateFeedUrl);

        // 允许清空回退默认源
        UserBoardConfig cleared = store.UpdatePreferences(updateFeedUrl: "   ");
        Assert.Equal(string.Empty, cleared.UpdateFeedUrl);
        Assert.Equal(string.Empty, store.Load().UpdateFeedUrl);

        // 非法协议/URI 抛出 ArgumentException
        Assert.Throws<ArgumentException>(() => store.UpdatePreferences(updateFeedUrl: "ftp://example.com/manifest.json"));
        Assert.Throws<ArgumentException>(() => store.UpdatePreferences(updateFeedUrl: "not-a-valid-uri"));
        Assert.Throws<ArgumentException>(() => store.UpdatePreferences(updateFeedUrl: "file:///C:/manifest.json"));
    }

    // 行为: AgentBoard/多仓库管理器与 MCP 透传 UpdateFeedUrl 与生效源
    [Fact]
    public async Task BoardRepositoryManager_And_McpDispatcher_PassThroughUpdateFeedUrl()
    {
        string userHome = Path.Combine(_tempRoot, "home-mcp");
        UserBoardConfigStore store = new(userHome);
        BoardLogStore logStore = new(
            store.ResolveGlobalLogsRootPath(),
            store.ResolveGlobalTestLogsRootPath(),
            7,
            10);
        BoardRepositoryManager manager = new(
            store,
            new BoardChangeNotifier(),
            new HarnessAdapterRegistry([]),
            new ProcessRunner(),
            logStore,
            NullLoggerFactory.Instance);
        MultiRepoMcpDispatcher mcp = new(manager, NullLogger<MultiRepoMcpDispatcher>.Instance);

        using (JsonDocument initialDoc = JsonDocument.Parse(JsonSerializer.Serialize(manager.BuildUserConfigPayload())))
        {
            Assert.Equal(string.Empty, initialDoc.RootElement.GetProperty("updateFeedUrl").GetString());
            Assert.Equal(UserConfigConsts.DEFAULT_UPDATE_FEED_URL, initialDoc.RootElement.GetProperty("effectiveUpdateFeedUrl").GetString());
        }

        string? updateResp = await mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"board_manage_repositories","arguments":{"action":"update_user_config","updateFeedUrl":"http://127.0.0.1:9000/manifest.json"}}}""",
            CancellationToken.None);
        Assert.NotNull(updateResp);
        using (JsonDocument doc = JsonDocument.Parse(updateResp!))
        {
            JsonElement structured = doc.RootElement.GetProperty("result").GetProperty("structuredContent");
            Assert.Equal("http://127.0.0.1:9000/manifest.json", structured.GetProperty("updateFeedUrl").GetString());
            Assert.Equal("http://127.0.0.1:9000/manifest.json", structured.GetProperty("effectiveUpdateFeedUrl").GetString());
        }

        string? clearResp = await mcp.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"board_manage_repositories","arguments":{"action":"update_user_config","updateFeedUrl":""}}}""",
            CancellationToken.None);
        Assert.NotNull(clearResp);
        using (JsonDocument doc = JsonDocument.Parse(clearResp!))
        {
            JsonElement structured = doc.RootElement.GetProperty("result").GetProperty("structuredContent");
            Assert.Equal(string.Empty, structured.GetProperty("updateFeedUrl").GetString());
            Assert.Equal(UserConfigConsts.DEFAULT_UPDATE_FEED_URL, structured.GetProperty("effectiveUpdateFeedUrl").GetString());
        }
    }

    // 行为: AgentBoard/自动更新互斥锁读写过期与停机令牌常量时间校验
    [Fact]
    public void UpdateLockHelper_Lifecycle_Expiration_Corruption_AndTokenValidation()
    {
        string userHome = Path.Combine(_tempRoot, "lock-home");
        string lockPath = UpdateLockHelper.GetLockFilePath(userHome);
        Assert.EndsWith(Path.Combine(UserConfigConsts.UPDATES_SUBDIR, UpdateLockHelper.LOCK_FILE_NAME), lockPath);
        Assert.False(UpdateLockHelper.TryReadActiveLock(userHome, out _));
        Assert.False(UpdateLockHelper.ValidateShutdownToken(userHome, "secret-token"));

        UpdateLockInfo written = UpdateLockHelper.WriteLock(userHome, "secret-token-123", "0.5.0", TimeSpan.FromMinutes(2));
        Assert.Equal("secret-token-123", written.Token);
        Assert.Equal("0.5.0", written.TargetVersion);
        Assert.True(File.Exists(lockPath));

        Assert.True(UpdateLockHelper.TryReadActiveLock(userHome, out UpdateLockInfo? read));
        Assert.NotNull(read);
        Assert.Equal("0.5.0", read!.TargetVersion);
        Assert.True(UpdateLockHelper.ValidateShutdownToken(userHome, "secret-token-123"));
        Assert.False(UpdateLockHelper.ValidateShutdownToken(userHome, "wrong-token"));
        Assert.False(UpdateLockHelper.ValidateShutdownToken(userHome, string.Empty));

        // 错误 token 不应删除锁
        Assert.False(UpdateLockHelper.ReleaseLock(userHome, expectedToken: "wrong-token"));
        Assert.True(UpdateLockHelper.TryReadActiveLock(userHome, out _));

        // 正确 token 释放锁
        Assert.True(UpdateLockHelper.ReleaseLock(userHome, expectedToken: "secret-token-123"));
        Assert.False(File.Exists(lockPath));
        Assert.False(UpdateLockHelper.TryReadActiveLock(userHome, out _));

        // 过期锁返回 false
        Directory.CreateDirectory(Path.GetDirectoryName(lockPath)!);
        File.WriteAllText(lockPath, """{"token":"expired-tok","startedAtUtc":"2020-01-01T00:00:00Z","expiresAtUtc":"2020-01-01T00:01:00Z","targetVersion":"0.4.1"}""");
        Assert.False(UpdateLockHelper.TryReadActiveLock(userHome, out _));
        Assert.False(UpdateLockHelper.ValidateShutdownToken(userHome, "expired-tok"));

        // 损坏 JSON 返回 false
        File.WriteAllText(lockPath, "{not-valid-json");
        Assert.False(UpdateLockHelper.TryReadActiveLock(userHome, out _));
        Assert.True(UpdateLockHelper.ReleaseLock(userHome));
    }

    // 行为: AgentBoard/统一启动宿主解析器支持 ReleaseBundle 稳定入口与 GitSource 源码双模式
    [Fact]
    public void ServerHostCommandResolver_SupportsReleaseBundle_AndGitSource_IncludingOldRuntimeCorrection()
    {
        string userHome = Path.Combine(_tempRoot, "resolver-home");
        string exeName = OperatingSystem.IsWindows()
            ? ServerHostCommandResolver.SERVER_EXE_NAME_WINDOWS
            : ServerHostCommandResolver.SERVER_EXE_NAME_UNIX;

        // 1) ReleaseBundle（无稳定入口时回退当前进程 exe，release-meta.json 位于父目录）
        string releaseRoot = Path.Combine(_tempRoot, "release-0.4.0");
        string releaseServerDir = Path.Combine(releaseRoot, "server");
        Directory.CreateDirectory(releaseServerDir);
        File.WriteAllText(Path.Combine(releaseRoot, ServerHostCommandResolver.RELEASE_META_FILE_NAME), """{"version":"0.4.0"}""");
        string releaseExe = Path.Combine(releaseServerDir, exeName);
        File.WriteAllText(releaseExe, string.Empty);

        ServerHostInvocation bundleFallback = ServerHostCommandResolver.Resolve(
            processPath: releaseExe,
            baseDirectory: releaseServerDir,
            assemblyLocation: Path.Combine(releaseServerDir, ServerHostCommandResolver.SERVER_DLL_NAME),
            userHomePath: userHome);
        Assert.Equal(Enum_UpdateInstallMode.ReleaseBundle, bundleFallback.InstallMode);
        Assert.Equal(Path.GetFullPath(releaseRoot), bundleFallback.InstallRootDirectory);
        Assert.Equal(Path.GetFullPath(releaseExe), bundleFallback.FileName);
        Assert.Empty(bundleFallback.PrefixArguments);
        Assert.Null(bundleFallback.StableExecutablePath);

        string bundleCmd = bundleFallback.FormatCommandLine("--wait-test", "run-1", "--server-url", "http://127.0.0.1:48080");
        Assert.StartsWith($"\"{Path.GetFullPath(releaseExe).Replace('\\', '/')}\" --wait-test run-1", bundleCmd, StringComparison.Ordinal);

        // 2) ReleaseBundle 存在稳定入口 <UserHome>/app/current/server/AgentBoard.Server(.exe) 时优先使用稳定入口
        string stableServerDir = Path.Combine(userHome, UserConfigConsts.APP_SUBDIR, "current", "server");
        Directory.CreateDirectory(stableServerDir);
        string stableExe = Path.Combine(stableServerDir, exeName);
        File.WriteAllText(stableExe, string.Empty);

        ServerHostInvocation bundleStable = ServerHostCommandResolver.Resolve(
            processPath: releaseExe,
            baseDirectory: releaseServerDir,
            assemblyLocation: Path.Combine(releaseServerDir, ServerHostCommandResolver.SERVER_DLL_NAME),
            userHomePath: userHome);
        Assert.Equal(Enum_UpdateInstallMode.ReleaseBundle, bundleStable.InstallMode);
        Assert.Equal(Path.GetFullPath(stableExe), bundleStable.FileName);
        Assert.Equal(Path.GetFullPath(stableExe), bundleStable.StableExecutablePath);

        // 3) GitSource 检测根目录与 .old-runtime 自动修正
        string repoRoot = Path.Combine(_tempRoot, "fake-repo");
        Directory.CreateDirectory(Path.Combine(repoRoot, ".git"));
        File.WriteAllText(Path.Combine(repoRoot, "AgentBoard.sln"), string.Empty);
        string canonicalBinDir = Path.Combine(repoRoot, "Src", "AgentBoard.Server", "bin", "Release", "net10.0");
        string oldRuntimeDir = Path.Combine(repoRoot, "Src", "AgentBoard.Server", "bin", "Release", ".old-runtime", "20261210-120000");
        Directory.CreateDirectory(canonicalBinDir);
        Directory.CreateDirectory(oldRuntimeDir);
        string canonicalDll = Path.Combine(canonicalBinDir, ServerHostCommandResolver.SERVER_DLL_NAME);
        string oldRuntimeDll = Path.Combine(oldRuntimeDir, ServerHostCommandResolver.SERVER_DLL_NAME);
        File.WriteAllText(canonicalDll, string.Empty);
        File.WriteAllText(oldRuntimeDll, string.Empty);

        Assert.Equal(Path.GetFullPath(repoRoot), ServerHostCommandResolver.TryDetectGitRepoRoot(oldRuntimeDir));

        ServerHostInvocation gitInvocation = ServerHostCommandResolver.Resolve(
            processPath: OperatingSystem.IsWindows() ? @"C:\Program Files\dotnet\dotnet.exe" : "/usr/bin/dotnet",
            baseDirectory: oldRuntimeDir,
            assemblyLocation: oldRuntimeDll,
            userHomePath: userHome);
        Assert.Equal(Enum_UpdateInstallMode.GitSource, gitInvocation.InstallMode);
        Assert.Equal(ServerHostCommandResolver.DOTNET_HOST, gitInvocation.FileName);
        Assert.Equal(Path.GetFullPath(repoRoot), gitInvocation.InstallRootDirectory);
        Assert.Single(gitInvocation.PrefixArguments);
        Assert.Equal(Path.GetFullPath(canonicalDll), gitInvocation.PrefixArguments[0]);
        Assert.Null(gitInvocation.StableExecutablePath);

        string gitCmd = gitInvocation.FormatCommandLine("--wait-collab", "42", "--server-url", "http://127.0.0.1:48080");
        Assert.Equal(
            $"dotnet \"{Path.GetFullPath(canonicalDll).Replace('\\', '/')}\" --wait-collab 42 --server-url http://127.0.0.1:48080",
            gitCmd);

        ProcessStartInfo psi = gitInvocation.CreateProcessStartInfo(["--daemon", "--host", "127.0.0.1", "--port", "48080"], useShellExecuteHidden: true);
        Assert.Equal(ServerHostCommandResolver.DOTNET_HOST, psi.FileName);
        if (OperatingSystem.IsWindows())
        {
            Assert.True(psi.UseShellExecute);
            Assert.Equal(ProcessWindowStyle.Hidden, psi.WindowStyle);
            Assert.Contains("--daemon", psi.Arguments, StringComparison.Ordinal);
        }
        else
        {
            Assert.False(psi.UseShellExecute);
            Assert.Contains("--daemon", psi.ArgumentList);
        }
    }

    // 行为: AgentBoard/UpdateApplier通过current和bin双Junction实现Server+CLI原子切换与回滚并同步server-host.json
    [Fact]
    public void UpdateApplier_CliBinJunction_AndServerHostJson_SwitchAndRollbackAtomically()
    {
        string userHome = Path.Combine(_tempRoot, "junction-home");
        string appDir = Path.Combine(userHome, UserConfigConsts.APP_SUBDIR);
        string releasesDir = Path.Combine(appDir, UpdateService.RELEASES_SUBDIR);
        string currentLink = Path.Combine(appDir, UpdateService.CURRENT_SUBDIR);
        string binLink = Path.Combine(userHome, "bin");

        string v1Dir = Path.Combine(releasesDir, "v0.5.0");
        string v2Dir = Path.Combine(releasesDir, "v0.6.0");
        Directory.CreateDirectory(Path.Combine(v1Dir, "server"));
        Directory.CreateDirectory(Path.Combine(v1Dir, "cli"));
        Directory.CreateDirectory(Path.Combine(v2Dir, "server"));
        Directory.CreateDirectory(Path.Combine(v2Dir, "cli"));

        string cliExeName = OperatingSystem.IsWindows() ? "agentboard.exe" : "agentboard";
        string srvExeName = OperatingSystem.IsWindows()
            ? ServerHostCommandResolver.SERVER_EXE_NAME_WINDOWS
            : ServerHostCommandResolver.SERVER_EXE_NAME_UNIX;

        File.WriteAllText(Path.Combine(v1Dir, "server", srvExeName), "server-0.5.0");
        File.WriteAllText(Path.Combine(v1Dir, "cli", cliExeName), "cli-0.5.0");
        File.WriteAllText(Path.Combine(v2Dir, "server", srvExeName), "server-0.6.0");
        File.WriteAllText(Path.Combine(v2Dir, "cli", cliExeName), "cli-0.6.0");

        List<string> logs = [];

        // 1. 初始激活 v0.5.0 并建立 bin -> current/cli Junction 与 server-host.json
        UpdateApplier.SwitchCurrentDirectoryLink(currentLink, v1Dir, logs.Add);
        UpdateApplier.EnsureCliBinDirectoryLink(userHome, currentLink, logs.Add);
        UpdateApplier.WriteServerHostDescriptor(
            userHome,
            "http://127.0.0.1:18490/",
            Path.Combine(currentLink, "server", srvExeName),
            currentLink,
            nameof(Enum_UpdateInstallMode.ReleaseBundle),
            "boot-v1",
            logs.Add);

        Assert.True(File.GetAttributes(binLink).HasFlag(FileAttributes.ReparsePoint));
        Assert.Equal("cli-0.5.0", File.ReadAllText(Path.Combine(binLink, cliExeName)));
        Assert.Equal("server-0.5.0", File.ReadAllText(Path.Combine(currentLink, "server", srvExeName)));

        string hostJsonPath = Path.Combine(userHome, ProtocolConsts.SERVER_HOST_FILE_NAME);
        Assert.True(File.Exists(hostJsonPath));
        ServerHostDescriptor? desc1 = JsonSerializer.Deserialize(
            File.ReadAllText(hostJsonPath),
            CliProtocolJsonContext.Default.ServerHostDescriptor);
        Assert.NotNull(desc1);
        Assert.Equal("http://127.0.0.1:18490", desc1!.ServerUrl);
        Assert.Equal("ReleaseBundle", desc1.InstallMode);
        Assert.Equal("boot-v1", desc1.BootId);

        // 2. 原子切换 current -> v0.6.0，bin Junction 无需重建即同步指向 cli-0.6.0
        UpdateApplier.SwitchCurrentDirectoryLink(currentLink, v2Dir, logs.Add);
        UpdateApplier.EnsureCliBinDirectoryLink(userHome, currentLink, logs.Add);
        Assert.Equal("cli-0.6.0", File.ReadAllText(Path.Combine(binLink, cliExeName)));
        Assert.Equal("server-0.6.0", File.ReadAllText(Path.Combine(currentLink, "server", srvExeName)));

        // 3. 回滚 current -> v0.5.0，Server 与 CLI 同步原子回退（bin 指向稳定 current/cli 时幂等跳过重建）
        UpdateApplier.SwitchCurrentDirectoryLink(currentLink, v1Dir, logs.Add);
        UpdateApplier.EnsureCliBinDirectoryLink(userHome, currentLink, logs.Add);
        Assert.Equal("cli-0.5.0", File.ReadAllText(Path.Combine(binLink, cliExeName)));
        Assert.Equal("server-0.5.0", File.ReadAllText(Path.Combine(currentLink, "server", srvExeName)));
        Assert.Contains(logs, l => l.Contains("无需重建", StringComparison.Ordinal));

        // 4. 回滚至不含 cli/ 的旧版本 v0.4.0：清理悬空 bin 链接并恢复旧单体 agent-board Skill
        string v0Dir = Path.Combine(releasesDir, "v0.4.0");
        Directory.CreateDirectory(Path.Combine(v0Dir, "server"));
        Directory.CreateDirectory(Path.Combine(v0Dir, "plugin", "skills", "agent-board"));
        File.WriteAllText(Path.Combine(v0Dir, "plugin", "skills", "agent-board", "SKILL.md"), "legacy-skill");
        Directory.CreateDirectory(Path.Combine(userHome, "skills", "agent-board-orchestrator"));
        File.WriteAllText(Path.Combine(userHome, "skills", "agent-board-orchestrator", "SKILL.md"), "modern-skill");

        UpdateApplier.SwitchCurrentDirectoryLink(currentLink, v0Dir, logs.Add);
        UpdateApplier.EnsureCliBinDirectoryLink(userHome, currentLink, logs.Add);
        UpdateApplier.SyncUserHomeSkillFiles(userHome, currentLink, logs.Add);

        Assert.False(Directory.Exists(binLink));
        Assert.True(File.Exists(Path.Combine(userHome, "skills", "agent-board", "SKILL.md")));
        Assert.False(Directory.Exists(Path.Combine(userHome, "skills", "agent-board-orchestrator")));
    }
}
