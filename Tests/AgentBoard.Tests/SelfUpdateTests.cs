using System.Diagnostics;
using System.IO.Compression;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Services;
using AgentBoard.Server.Endpoints;
using AgentBoard.Server.Logging;
using AgentBoard.Server.Mcp;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class SelfUpdateTests : IDisposable
{
    private readonly string _tempRoot;

    public SelfUpdateTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-self-update-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                ForceDeleteDirectory(_tempRoot);
            }
        }
        catch
        {
            // 忽略测试临时目录清理时的瞬态占用。
        }
    }

    // 行为: AgentBoard/自动更新 SemVer 版本对比（标准版本、v 前缀、预发布版本与构建元数据）
    [Fact]
    public void CompareVersions_HandlesStandardVPrefixPreReleaseAndBuildMetadata()
    {
        Assert.True(UpdateService.CompareVersions("0.4.0", "0.5.0") < 0);
        Assert.True(UpdateService.CompareVersions("0.10.0", "0.9.9") > 0);
        Assert.Equal(0, UpdateService.CompareVersions("1.2", "1.2.0"));
        Assert.Equal(0, UpdateService.CompareVersions("v0.5.0", "0.5.0"));
        Assert.Equal(0, UpdateService.CompareVersions("V0.5.0", "0.5.0"));

        // 预发布版本小于同主版本正式版
        Assert.True(UpdateService.CompareVersions("0.5.0-beta.1", "0.5.0") < 0);
        Assert.True(UpdateService.CompareVersions("0.5.0", "0.5.0-beta.1") > 0);
        Assert.True(UpdateService.CompareVersions("0.5.0-beta.2", "0.5.0-beta.10") < 0);
        Assert.True(UpdateService.CompareVersions("0.5.0-alpha", "0.5.0-alpha.1") < 0);
        Assert.True(UpdateService.CompareVersions("0.5.0-alpha.1", "0.5.0-alpha.beta") < 0);

        // 构建元数据（+metadata）不参与版本优先级对比
        Assert.Equal(0, UpdateService.CompareVersions("0.5.0+abc123", "0.5.0+def456"));
        Assert.Equal(0, UpdateService.CompareVersions("v0.5.0+20261210", "0.5.0"));
        Assert.True(UpdateService.CompareVersions("0.5.0-rc.1+build.9", "0.5.0+build.1") < 0);
    }

    // 行为: AgentBoard/自定义更新源 URL 规范化、GitHub 代理前缀自动重写、相对路径解析与非法协议拦截
    [Fact]
    public void ResolveUpdateUrls_HandlesDefaultCustomProxyRelativeAndRejectsInvalidSchemes()
    {
        // 默认源
        ResolvedUpdateUrls defaultUrls = UpdateService.ResolveUpdateUrls(null, "https://github.com/BreakEnder233/AgentBoard/releases/download/v0.5.0/pkg.zip");
        Assert.Equal(UserConfigConsts.DEFAULT_UPDATE_FEED_URL, defaultUrls.ManifestUrl);
        Assert.Equal("https://github.com/BreakEnder233/AgentBoard/releases/download/v0.5.0/pkg.zip", defaultUrls.DownloadUrl);

        // 自定义 .json 源（忽略 query string 判断 .json 后缀）
        ResolvedUpdateUrls jsonFeed = UpdateService.ResolveUpdateUrls(
            "https://mirror.example.com/ab/custom.json?token=abc",
            "AgentBoard-win-x64.zip");
        Assert.Equal("https://mirror.example.com/ab/custom.json?token=abc", jsonFeed.ManifestUrl);
        Assert.Equal("https://mirror.example.com/ab/AgentBoard-win-x64.zip", jsonFeed.DownloadUrl);

        // 自定义目录前缀源（自动补 /manifest.json 并保留 query string）
        ResolvedUpdateUrls dirFeed = UpdateService.ResolveUpdateUrls(
            "https://mirror.example.com/agentboard/?v=1",
            "./files/AgentBoard-win-x64.zip");
        Assert.Equal("https://mirror.example.com/agentboard/manifest.json?v=1", dirFeed.ManifestUrl);
        Assert.Equal("https://mirror.example.com/agentboard/files/AgentBoard-win-x64.zip", dirFeed.DownloadUrl);

        // GitHub 代理前缀自动为 github.com downloadUrl 补齐相同前缀
        ResolvedUpdateUrls proxyJsonFeed = UpdateService.ResolveUpdateUrls(
            "https://ghfast.top/https://github.com/BreakEnder233/AgentBoard/releases/latest/download/manifest.json",
            "https://github.com/BreakEnder233/AgentBoard/releases/download/v0.5.0/AgentBoard-win-x64.zip");
        Assert.Equal(
            "https://ghfast.top/https://github.com/BreakEnder233/AgentBoard/releases/download/v0.5.0/AgentBoard-win-x64.zip",
            proxyJsonFeed.DownloadUrl);

        ResolvedUpdateUrls proxyDirFeed = UpdateService.ResolveUpdateUrls(
            "https://ghfast.top/https://github.com/BreakEnder233/AgentBoard/releases/latest/download",
            "https://github.com/BreakEnder233/AgentBoard/releases/download/v0.5.0/AgentBoard-win-x64.zip");
        Assert.Equal(
            "https://ghfast.top/https://github.com/BreakEnder233/AgentBoard/releases/latest/download/manifest.json",
            proxyDirFeed.ManifestUrl);
        Assert.Equal(
            "https://ghfast.top/https://github.com/BreakEnder233/AgentBoard/releases/download/v0.5.0/AgentBoard-win-x64.zip",
            proxyDirFeed.DownloadUrl);

        // 拒绝非 http/https 协议（防止 file://、ftp:// 等注入）
        Assert.Throws<ArgumentException>(() => UpdateService.ResolveUpdateUrls("file:///C:/manifest.json"));
        Assert.Throws<ArgumentException>(() => UpdateService.ResolveUpdateUrls("ftp://example.com/manifest.json"));
        Assert.Throws<ArgumentException>(() => UpdateService.ResolveUpdateUrls(null, "file:///C:/evil.zip"));
        Assert.Throws<ArgumentException>(() => UpdateService.ResolveUpdateUrls(null, "ftp://example.com/evil.zip"));
        Assert.Throws<ArgumentException>(() => UpdateService.ResolveUpdateUrls(null, "javascript:alert(1)"));
    }

    // 行为: AgentBoard/ReleaseBundle 零外网状态查询、手动检查、正常下载解压、SHA256 篡改拒绝清理与 Zip-Slip 防护
    [Fact]
    public async Task ReleaseBundle_ZeroNetworkStatus_Check_DownloadSha256Verify_AndZipSlipProtection()
    {
        string userHome = Path.Combine(_tempRoot, "release-home");
        string installDir = Path.Combine(userHome, UserConfigConsts.APP_SUBDIR, "releases", "v0.4.0");
        string serverDir = Path.Combine(installDir, "server");
        Directory.CreateDirectory(serverDir);

        DateTimeOffset builtAt = new(2026, 12, 1, 10, 0, 0, TimeSpan.Zero);
        File.WriteAllText(
            Path.Combine(installDir, ServerHostCommandResolver.RELEASE_META_FILE_NAME),
            JsonSerializer.Serialize(new
            {
                version = "0.4.0",
                tag = "v0.4.0",
                commit = "111aaaa",
                rid = "win-x64",
                builtAtUtc = builtAt
            }));

        // 预放一个旧的 runner 临时目录，验证启动时自动尽力清理
        string staleRunnerDir = Path.Combine(userHome, UserConfigConsts.UPDATES_SUBDIR, UpdateService.RUNNER_SUBDIR, "stale-old");
        Directory.CreateDirectory(staleRunnerDir);
        File.WriteAllText(Path.Combine(staleRunnerDir, "dummy.txt"), "old");

        // 构造合法 zip 安装包（含 server/、cli/ 与新插件 hooks.json）
        byte[] validZipBytes = CreateZipBytes(new Dictionary<string, string>
        {
            ["release-meta.json"] = """{"version":"0.5.0","commit":"222bbbb","cliAot":true}""",
            ["server/AgentBoard.Server.exe"] = "fake-exe-payload",
            ["cli/agentboard.exe"] = "fake-cli-aot-payload",
            ["plugin/hooks.json"] = """{"agentboard-env-sync":{"SessionStart":[{"type":"command","command":"agentboard sync-env --hook-mode --quiet","timeout":5}]}}"""
        });
        string validSha256 = Convert.ToHexString(SHA256.HashData(validZipBytes)).ToLowerInvariant();

        // 构造包含 Zip-Slip 越界条目的恶意 zip
        byte[] zipSlipBytes = CreateZipBytes(new Dictionary<string, string>
        {
            ["../../escaped.txt"] = "malicious"
        });
        string zipSlipSha256 = Convert.ToHexString(SHA256.HashData(zipSlipBytes)).ToLowerInvariant();

        string manifestJson = JsonSerializer.Serialize(new
        {
            version = "0.5.0",
            tag = "v0.5.0",
            commit = "222bbbb",
            rid = "win-x64",
            builtAtUtc = "2026-12-10T08:00:00Z",
            releaseNotes = "新增一键自动更新能力",
            assetName = "AgentBoard-win-x64.zip",
            downloadUrl = "https://releases.example.test/v0.5.0/AgentBoard-win-x64.zip",
            sizeBytes = validZipBytes.Length,
            sha256 = validSha256
        });

        StubHttpMessageHandler stubHandler = new(req =>
        {
            string url = req.RequestUri?.AbsoluteUri ?? string.Empty;
            if (url.EndsWith("manifest.json", StringComparison.OrdinalIgnoreCase))
            {
                return new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new StringContent(manifestJson, Encoding.UTF8, "application/json")
                };
            }

            if (url.EndsWith("AgentBoard-win-x64.zip", StringComparison.OrdinalIgnoreCase))
            {
                return new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new ByteArrayContent(validZipBytes)
                };
            }

            if (url.EndsWith("tampered.zip", StringComparison.OrdinalIgnoreCase))
            {
                byte[] corrupted = [.. validZipBytes];
                corrupted[0] ^= 0xFF;
                return new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new ByteArrayContent(corrupted)
                };
            }

            if (url.EndsWith("zipslip.zip", StringComparison.OrdinalIgnoreCase))
            {
                return new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new ByteArrayContent(zipSlipBytes)
                };
            }

            return new HttpResponseMessage(HttpStatusCode.NotFound);
        });

        UserBoardConfigStore store = new(userHome);
        store.UpdatePreferences(updateFeedUrl: "https://releases.example.test/latest");
        UpdateService service = CreateUpdateService(
            store,
            stubHandler,
            new ServerHostInvocation(
                FileName: Path.Combine(serverDir, "AgentBoard.Server.exe"),
                PrefixArguments: [],
                InstallMode: Enum_UpdateInstallMode.ReleaseBundle,
                InstallRootDirectory: installDir,
                StableExecutablePath: null));

        // 1. 启动自动清理了 stale runner 目录，且 GetStatus 绝对不触发外网请求
        Assert.False(Directory.Exists(staleRunnerDir));
        UpdateStatusPayload initialStatus = service.GetStatus();
        Assert.Equal(0, stubHandler.RequestCount);
        Assert.Equal(32, initialStatus.BootId.Length);
        Assert.Equal(Enum_UpdateInstallMode.ReleaseBundle, initialStatus.InstallMode);
        Assert.Equal("0.4.0", initialStatus.CurrentVersion);
        Assert.Equal("111aaaa", initialStatus.CurrentCommit);
        Assert.Equal(builtAt, initialStatus.BuiltAtUtc);
        Assert.Equal("https://releases.example.test/latest/manifest.json", initialStatus.EffectiveFeedUrl);
        Assert.Null(initialStatus.LastCheck);
        Assert.Equal(Enum_UpdateOperationState.Idle, initialStatus.State);

        // 2. 手动检查更新
        UpdateStatusPayload checkedStatus = await service.CheckForUpdatesAsync(CancellationToken.None);
        Assert.Equal(1, stubHandler.RequestCount);
        Assert.Contains(UpdateService.USER_AGENT, stubHandler.LastUserAgent);
        Assert.NotNull(checkedStatus.LastCheck);
        Assert.True(checkedStatus.LastCheck!.HasUpdate);
        Assert.True(checkedStatus.LastCheck.CanApply);
        Assert.Equal("0.5.0", checkedStatus.LastCheck.LatestVersion);
        Assert.Equal("222bbbb", checkedStatus.LastCheck.LatestCommit);
        Assert.Equal("新增一键自动更新能力", checkedStatus.LastCheck.ReleaseNotes);
        Assert.Equal(validZipBytes.Length, checkedStatus.LastCheck.AssetSizeBytes);

        // 3. 正常下载、SHA256 校验与解压
        UpdateManifest validManifest = new()
        {
            Version = "0.5.0",
            DownloadUrl = "https://releases.example.test/v0.5.0/AgentBoard-win-x64.zip",
            SizeBytes = validZipBytes.Length,
            Sha256 = validSha256
        };
        (string extractedDir, string stagingDir) = await service.DownloadAndStageReleaseAsync(
            validManifest,
            validManifest.DownloadUrl,
            CancellationToken.None);

        Assert.True(Directory.Exists(extractedDir));
        Assert.True(File.Exists(Path.Combine(extractedDir, "server", "AgentBoard.Server.exe")));
        Assert.Equal("fake-exe-payload", File.ReadAllText(Path.Combine(extractedDir, "server", "AgentBoard.Server.exe")));
        Assert.True(File.Exists(Path.Combine(extractedDir, "cli", "agentboard.exe")));
        Assert.Equal("fake-cli-aot-payload", File.ReadAllText(Path.Combine(extractedDir, "cli", "agentboard.exe")));
        Assert.True(File.Exists(Path.Combine(extractedDir, "plugin", "hooks.json")));
        Assert.True(Directory.Exists(stagingDir));

        // 4. SHA256 篡改时拒绝并清理临时文件
        UpdateManifest tamperedManifest = new()
        {
            Version = "0.5.1",
            DownloadUrl = "https://releases.example.test/v0.5.1/tampered.zip",
            SizeBytes = validZipBytes.Length,
            Sha256 = validSha256
        };
        InvalidOperationException shaEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            service.DownloadAndStageReleaseAsync(tamperedManifest, tamperedManifest.DownloadUrl, CancellationToken.None));
        Assert.Contains("SHA256", shaEx.Message, StringComparison.OrdinalIgnoreCase);
        Assert.False(Directory.Exists(Path.Combine(store.UpdatesDirectory, UpdateService.STAGING_SUBDIR, "0.5.1")));
        Assert.False(Directory.Exists(Path.Combine(store.AppDirectory, UpdateService.RELEASES_SUBDIR, "v0.5.1")));

        // 5. Zip-Slip 越界路径被拦截且清理目标目录
        UpdateManifest zipSlipManifest = new()
        {
            Version = "0.5.2",
            DownloadUrl = "https://releases.example.test/v0.5.2/zipslip.zip",
            SizeBytes = zipSlipBytes.Length,
            Sha256 = zipSlipSha256
        };
        InvalidOperationException slipEx = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            service.DownloadAndStageReleaseAsync(zipSlipManifest, zipSlipManifest.DownloadUrl, CancellationToken.None));
        Assert.Contains("Zip-Slip", slipEx.Message, StringComparison.OrdinalIgnoreCase);
        Assert.False(File.Exists(Path.Combine(store.AppDirectory, "escaped.txt")));
        Assert.False(Directory.Exists(Path.Combine(store.AppDirectory, UpdateService.RELEASES_SUBDIR, "v0.5.2")));
    }

    // 行为: AgentBoard/GitSource 真实本地 Git 仓库检查（落后可更、脏工作区阻断、领先分叉阻断与无上游阻断）
    [Fact]
    public async Task GitSource_RealLocalGitRepo_DetectsBehindDirtyDivergedAndNoUpstream()
    {
        string userHome = Path.Combine(_tempRoot, "git-home");
        string remoteBare = Path.Combine(_tempRoot, "remote.git");
        string seedClone = Path.Combine(_tempRoot, "seed-clone");
        string localRepo = Path.Combine(_tempRoot, "local-repo");

        Directory.CreateDirectory(remoteBare);
        RunGit(remoteBare, ["init", "--bare", "-b", "main"]);

        // 在 seedClone 初始化 main 分支并推送到 bare remote
        Directory.CreateDirectory(seedClone);
        RunGit(seedClone, ["init", "-b", "main"]);
        ConfigureGitIdentity(seedClone);
        File.WriteAllText(Path.Combine(seedClone, "AgentBoard.sln"), "");
        File.WriteAllText(Path.Combine(seedClone, "README.md"), "v1");
        RunGit(seedClone, ["add", "."]);
        RunGit(seedClone, ["commit", "-m", "initial commit"]);
        RunGit(seedClone, ["remote", "add", "origin", remoteBare]);
        RunGit(seedClone, ["push", "-u", "origin", "main"]);

        // 克隆到 localRepo
        RunGit(_tempRoot, ["clone", "-c", "core.autocrlf=false", "-b", "main", remoteBare, localRepo]);
        ConfigureGitIdentity(localRepo);

        // 远端新增 1 个提交
        File.WriteAllText(Path.Combine(seedClone, "README.md"), "v2");
        RunGit(seedClone, ["add", "README.md"]);
        RunGit(seedClone, ["commit", "-m", "feat: add self update engine"]);
        RunGit(seedClone, ["push", "origin", "main"]);

        UserBoardConfigStore store = new(userHome);
        StubHttpMessageHandler stubHandler = new(_ => throw new InvalidOperationException("GitSource 模式不应发起 HTTP 请求"));
        UpdateService service = CreateUpdateService(
            store,
            stubHandler,
            new ServerHostInvocation(
                FileName: "dotnet",
                PrefixArguments: [Path.Combine(localRepo, "AgentBoard.Server.dll")],
                InstallMode: Enum_UpdateInstallMode.GitSource,
                InstallRootDirectory: localRepo,
                StableExecutablePath: null));

        // 1. GetStatus 本地只读探测（不拉取，不报错）
        UpdateStatusPayload statusBeforeCheck = service.GetStatus();
        Assert.Equal(Enum_UpdateInstallMode.GitSource, statusBeforeCheck.InstallMode);
        Assert.Equal("main", statusBeforeCheck.GitBranch);
        Assert.Equal("origin/main", statusBeforeCheck.GitUpstream);
        Assert.Null(statusBeforeCheck.LastCheck);

        // 2. 落后上游 1 个提交且工作区干净 -> hasUpdate=true, canApply=true
        UpdateStatusPayload cleanCheck = await service.CheckForUpdatesAsync(CancellationToken.None);
        Assert.NotNull(cleanCheck.LastCheck);
        Assert.True(cleanCheck.LastCheck!.HasUpdate);
        Assert.True(cleanCheck.LastCheck.CanApply);
        Assert.Null(cleanCheck.LastCheck.BlockedReason);
        Assert.Equal(1, cleanCheck.LastCheck.BehindCount);
        Assert.Equal(0, cleanCheck.LastCheck.AheadCount);
        Assert.Equal(0, cleanCheck.LastCheck.DirtyFileCount);
        Assert.Contains("feat: add self update engine", cleanCheck.LastCheck.ReleaseNotes);

        // 3. 有未提交本地改动 -> canApply=false 且 blockedReason 明确提示
        string dirtyFile = Path.Combine(localRepo, "untracked.txt");
        File.WriteAllText(dirtyFile, "dirty");
        UpdateStatusPayload dirtyCheck = await service.CheckForUpdatesAsync(CancellationToken.None);
        Assert.True(dirtyCheck.LastCheck!.HasUpdate);
        Assert.False(dirtyCheck.LastCheck.CanApply);
        Assert.Equal(1, dirtyCheck.LastCheck.DirtyFileCount);
        Assert.NotNull(dirtyCheck.LastCheck.BlockedReason);
        Assert.Contains("未提交", dirtyCheck.LastCheck.BlockedReason);
        File.Delete(dirtyFile);

        // 4. 本地提交导致分叉（领先 1 + 落后 1）-> canApply=false
        File.WriteAllText(Path.Combine(localRepo, "local-only.txt"), "ahead");
        RunGit(localRepo, ["add", "local-only.txt"]);
        RunGit(localRepo, ["commit", "-m", "local diverged commit"]);
        UpdateStatusPayload divergedCheck = await service.CheckForUpdatesAsync(CancellationToken.None);
        Assert.True(divergedCheck.LastCheck!.HasUpdate);
        Assert.False(divergedCheck.LastCheck.CanApply);
        Assert.Equal(1, divergedCheck.LastCheck.AheadCount);
        Assert.Equal(1, divergedCheck.LastCheck.BehindCount);
        Assert.NotNull(divergedCheck.LastCheck.BlockedReason);
        Assert.Contains("分叉", divergedCheck.LastCheck.BlockedReason);

        // 5. 切到无上游追踪的本地分支 -> canApply=false
        RunGit(localRepo, ["checkout", "-b", "local-no-upstream"]);
        UpdateStatusPayload noUpstreamCheck = await service.CheckForUpdatesAsync(CancellationToken.None);
        Assert.False(noUpstreamCheck.LastCheck!.HasUpdate);
        Assert.False(noUpstreamCheck.LastCheck.CanApply);
        Assert.Equal("local-no-upstream", noUpstreamCheck.LastCheck.GitBranch);
        Assert.Null(noUpstreamCheck.LastCheck.GitUpstream);
        Assert.NotNull(noUpstreamCheck.LastCheck.BlockedReason);
        Assert.Contains("未配置远端上游", noUpstreamCheck.LastCheck.BlockedReason);
    }

    // 行为: AgentBoard/更新结果持久化 last-result.json 读写与 dismiss-result 清理
    [Fact]
    public void LastUpdateResult_ReadWriteAndDismiss_WorksAsExpected()
    {
        string userHome = Path.Combine(_tempRoot, "last-result-home");
        UserBoardConfigStore store = new(userHome);
        UpdateService service = CreateUpdateService(
            store,
            new StubHttpMessageHandler(_ => new HttpResponseMessage(HttpStatusCode.OK)),
            new ServerHostInvocation(
                FileName: Path.Combine(userHome, "AgentBoard.Server.exe"),
                PrefixArguments: [],
                InstallMode: Enum_UpdateInstallMode.ReleaseBundle,
                InstallRootDirectory: userHome,
                StableExecutablePath: null));

        Assert.Null(service.GetStatus().LastResult);

        LastUpdateResult expected = new()
        {
            FinishedAtUtc = new DateTimeOffset(2026, 12, 10, 8, 30, 0, TimeSpan.Zero),
            Succeeded = true,
            RolledBack = false,
            FromVersion = "0.4.0",
            ToVersion = "0.5.0",
            InstallMode = Enum_UpdateInstallMode.ReleaseBundle,
            Message = "已成功从 v0.4.0 更新至 v0.5.0。"
        };
        UpdateService.WriteLastResult(userHome, expected);

        UpdateStatusPayload withResult = service.GetStatus();
        Assert.NotNull(withResult.LastResult);
        Assert.True(withResult.LastResult!.Succeeded);
        Assert.False(withResult.LastResult.RolledBack);
        Assert.Equal("0.4.0", withResult.LastResult.FromVersion);
        Assert.Equal("0.5.0", withResult.LastResult.ToVersion);
        Assert.Equal(expected.Message, withResult.LastResult.Message);

        UpdateStatusPayload afterDismiss = service.DismissLastResult();
        Assert.Null(afterDismiss.LastResult);
        Assert.False(File.Exists(UpdateService.GetLastResultFilePath(userHome)));
    }

    // 行为: AgentBoard/MCP app-only 工具 board_manage_update 对模型隐藏且可通过 MultiRepoMcpDispatcher 调用
    [Fact]
    public async Task McpToolCatalog_HidesUpdateToolFromModel_AndDispatcherExecutesStatus()
    {
        // 验证 GetModelVisibleToolNames 不包含 board_manage_update（app-only 隐藏生效）
        IReadOnlyList<string> modelVisibleTools = McpToolCatalog.GetModelVisibleToolNames();
        Assert.DoesNotContain("board_manage_update", modelVisibleTools);

        // 验证 BuildToolDefinitions 包含 board_manage_update，且标记 visibility=["app"] 且无 repoId 属性
        string catalogJson = JsonSerializer.Serialize(McpToolCatalog.BuildToolDefinitions());
        using (JsonDocument catalogDoc = JsonDocument.Parse(catalogJson))
        {
            JsonElement updateTool = catalogDoc.RootElement
                .EnumerateArray()
                .First(t => t.GetProperty("name").GetString() == "board_manage_update");
            JsonElement visibility = updateTool.GetProperty("_meta").GetProperty("ui").GetProperty("visibility");
            Assert.Contains("app", visibility.EnumerateArray().Select(e => e.GetString()));
            JsonElement props = updateTool.GetProperty("inputSchema").GetProperty("properties");
            Assert.False(props.TryGetProperty("repoId", out _));
        }

        string userHome = Path.Combine(_tempRoot, "mcp-update-home");
        UserBoardConfigStore store = new(userHome);
        BoardLogStore logStore = new(store.ResolveGlobalLogsRootPath(), store.ResolveGlobalTestLogsRootPath(), 7, 10);
        BoardChangeNotifier notifier = new();
        ProcessRunner processRunner = new();
        BoardRepositoryManager manager = new(
            store,
            notifier,
            new HarnessAdapterRegistry([]),
            processRunner,
            logStore,
            NullLoggerFactory.Instance);
        StubHttpMessageHandler stubHandler = new(_ => new HttpResponseMessage(HttpStatusCode.OK));
        UpdateService updateService = new(
            store,
            manager,
            new StubHttpClientFactory(stubHandler),
            processRunner,
            notifier,
            NullLogger<UpdateService>.Instance,
            new ServerHostInvocation(
                FileName: Path.Combine(userHome, "AgentBoard.Server.exe"),
                PrefixArguments: [],
                InstallMode: Enum_UpdateInstallMode.ReleaseBundle,
                InstallRootDirectory: userHome,
                StableExecutablePath: null));

        MultiRepoMcpDispatcher dispatcher = new(manager, NullLogger<MultiRepoMcpDispatcher>.Instance, updateService);

        string? responseJson = await dispatcher.HandleJsonRpcAsync(
            """{"jsonrpc":"2.0","id":42,"method":"tools/call","params":{"name":"board_manage_update","arguments":{"action":"status"}}}""",
            CancellationToken.None);

        Assert.NotNull(responseJson);
        Assert.Equal(0, stubHandler.RequestCount);
        using JsonDocument doc = JsonDocument.Parse(responseJson!);
        JsonElement result = doc.RootElement.GetProperty("result");
        Assert.False(result.GetProperty("isError").GetBoolean());
        JsonElement structured = result.GetProperty("structuredContent");
        Assert.Equal(updateService.BootId, structured.GetProperty("bootId").GetString());
        Assert.Equal("ReleaseBundle", structured.GetProperty("installMode").GetString());
        Assert.Equal("Idle", structured.GetProperty("state").GetString());
    }

    // 行为: AgentBoard/更新 HTTP 端点状态契约与 /api/system/shutdown 停机令牌门禁校验
    [Fact]
    public async Task UpdateApiEndpoints_StatusContract_AndShutdownTokenGate()
    {
        string userHome = Path.Combine(_tempRoot, "http-endpoint-home");
        UserBoardConfigStore store = new(userHome);
        BoardLogStore logStore = new(store.ResolveGlobalLogsRootPath(), store.ResolveGlobalTestLogsRootPath(), 7, 10);
        BoardChangeNotifier notifier = new();
        ProcessRunner processRunner = new();
        BoardRepositoryManager manager = new(
            store,
            notifier,
            new HarnessAdapterRegistry([]),
            processRunner,
            logStore,
            NullLoggerFactory.Instance);
        StubHttpMessageHandler stubHandler = new(_ => new HttpResponseMessage(HttpStatusCode.OK));
        UpdateService updateService = new(
            store,
            manager,
            new StubHttpClientFactory(stubHandler),
            processRunner,
            notifier,
            NullLogger<UpdateService>.Instance,
            new ServerHostInvocation(
                FileName: Path.Combine(userHome, "AgentBoard.Server.exe"),
                PrefixArguments: [],
                InstallMode: Enum_UpdateInstallMode.ReleaseBundle,
                InstallRootDirectory: userHome,
                StableExecutablePath: null));

        WebApplicationBuilder builder = WebApplication.CreateBuilder();
        builder.WebHost.UseUrls("http://127.0.0.1:0");
        builder.Services.ConfigureHttpJsonOptions(options =>
        {
            options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
        });
        builder.Services.AddSingleton(store);
        builder.Services.AddSingleton(updateService);

        await using WebApplication app = builder.Build();
        app.MapUpdateApi();
        await app.StartAsync();

        string address = app.Services.GetRequiredService<IServer>()
            .Features.Get<IServerAddressesFeature>()!
            .Addresses.First();

        using HttpClient client = new() { BaseAddress = new Uri(address) };

        // 1. GET /api/update/status 返回 camelCase 契约且零外网请求
        using HttpResponseMessage statusResp = await client.GetAsync("/api/update/status");
        Assert.Equal(HttpStatusCode.OK, statusResp.StatusCode);
        string statusBody = await statusResp.Content.ReadAsStringAsync();
        using (JsonDocument statusDoc = JsonDocument.Parse(statusBody))
        {
            Assert.Equal(updateService.BootId, statusDoc.RootElement.GetProperty("bootId").GetString());
            Assert.Equal("ReleaseBundle", statusDoc.RootElement.GetProperty("installMode").GetString());
            Assert.Equal("Idle", statusDoc.RootElement.GetProperty("state").GetString());
        }
        Assert.Equal(0, stubHandler.RequestCount);

        // 2. POST /api/system/shutdown 缺少令牌 -> 403 Forbidden
        using (HttpResponseMessage noTokenResp = await client.PostAsync("/api/system/shutdown", content: null))
        {
            Assert.Equal(HttpStatusCode.Forbidden, noTokenResp.StatusCode);
        }

        // 3. 写入更新锁后使用错误令牌 -> 403 Forbidden
        string validToken = "unit-test-shutdown-token-123456";
        UpdateLockHelper.WriteLock(userHome, validToken, "0.5.0", TimeSpan.FromMinutes(5));
        using (HttpRequestMessage wrongReq = new(HttpMethod.Post, "/api/system/shutdown"))
        {
            wrongReq.Headers.Add(UpdateService.SHUTDOWN_TOKEN_HEADER, "wrong-token");
            using HttpResponseMessage wrongResp = await client.SendAsync(wrongReq);
            Assert.Equal(HttpStatusCode.Forbidden, wrongResp.StatusCode);
        }

        // 4. 使用合法令牌 -> 202 Accepted 并触发 StopApplication
        using (HttpRequestMessage validReq = new(HttpMethod.Post, "/api/system/shutdown"))
        {
            validReq.Headers.Add(UpdateService.SHUTDOWN_TOKEN_HEADER, validToken);
            using HttpResponseMessage validResp = await client.SendAsync(validReq);
            Assert.Equal(HttpStatusCode.Accepted, validResp.StatusCode);
        }

        await TestAsyncWaitHelper.WaitUntilAsync(
            () => app.Lifetime.ApplicationStopping.IsCancellationRequested,
            failureMessage: "等待 /api/system/shutdown 触发 ApplicationStopping 超时");

        Assert.True(app.Lifetime.ApplicationStopping.IsCancellationRequested);
    }

    [Fact]
    public async Task StartApplyUpdate_ClearsStaleLastResultImmediately()
    {
        string userHome = Path.Combine(_tempRoot, "clear-stale-home");
        string installDir = Path.Combine(userHome, "app", "releases", "v0.4.1");
        Directory.CreateDirectory(installDir);
        File.WriteAllText(
            Path.Combine(installDir, ServerHostCommandResolver.RELEASE_META_FILE_NAME),
            """{"installMode":"release","version":"0.4.1","commit":"abc1234"}""",
            new UTF8Encoding(false));

        UserBoardConfigStore store = new(userHome);
        store.UpdatePreferences(updateFeedUrl: "https://example.test/releases/manifest.json");

        // 模拟上一次更新失败回滚遗留的 last-result.json
        UpdateService.WriteLastResult(userHome, new LastUpdateResult
        {
            FinishedAtUtc = DateTimeOffset.UtcNow.AddMinutes(-10),
            Succeeded = false,
            RolledBack = true,
            FromVersion = "0.4.1",
            ToVersion = "0.6.0",
            InstallMode = Enum_UpdateInstallMode.ReleaseBundle,
            Message = "新版健康检查失败，已自动回滚至旧版本"
        });
        Assert.NotNull(UpdateService.ReadLastResult(userHome));

        TaskCompletionSource<bool> releaseDownloadTcs = new(TaskCreationOptions.RunContinuationsAsynchronously);
        StubHttpMessageHandler handler = new(req =>
        {
            if (req.RequestUri!.AbsoluteUri.EndsWith("manifest.json", StringComparison.Ordinal))
            {
                string manifestJson = JsonSerializer.Serialize(new
                {
                    version = "0.6.2",
                    downloadUrl = "https://example.test/releases/AgentBoard-win-x64-v0.6.2.zip",
                    sha256 = new string('a', 64),
                    sizeBytes = 1234
                });
                return new HttpResponseMessage(HttpStatusCode.OK)
                {
                    Content = new StringContent(manifestJson, Encoding.UTF8, "application/json")
                };
            }

            // 下载请求阻塞至测试取消，避免真正启动外部脱壳进程
            releaseDownloadTcs.Task.GetAwaiter().GetResult();
            return new HttpResponseMessage(HttpStatusCode.InternalServerError);
        });

        ServerHostInvocation hostInvocation = new(
            FileName: Path.Combine(installDir, "server", "AgentBoard.Server.exe"),
            PrefixArguments: [],
            InstallMode: Enum_UpdateInstallMode.ReleaseBundle,
            InstallRootDirectory: installDir,
            StableExecutablePath: null);
        UpdateService svc = CreateUpdateService(store, handler, hostInvocation);

        UpdateStatusPayload checkedStatus = await svc.CheckForUpdatesAsync();
        Assert.NotNull(checkedStatus.LastCheck);
        Assert.True(checkedStatus.LastCheck!.HasUpdate);
        Assert.NotNull(checkedStatus.LastResult);

        UpdateStatusPayload applyingStatus = svc.StartApplyUpdate(forceDuringMerge: false);
        Assert.Null(applyingStatus.LastResult);
        Assert.Null(UpdateService.ReadLastResult(userHome));

        svc.CancelUpdate();
        releaseDownloadTcs.TrySetResult(true);
    }

    private UpdateService CreateUpdateService(
        UserBoardConfigStore store,
        HttpMessageHandler handler,
        ServerHostInvocation hostInvocation)
    {
        BoardLogStore logStore = new(
            store.ResolveGlobalLogsRootPath(),
            store.ResolveGlobalTestLogsRootPath(),
            7,
            10);
        BoardChangeNotifier notifier = new();
        ProcessRunner processRunner = new();
        BoardRepositoryManager manager = new(
            store,
            notifier,
            new HarnessAdapterRegistry([]),
            processRunner,
            logStore,
            NullLoggerFactory.Instance);
        return new UpdateService(
            store,
            manager,
            new StubHttpClientFactory(handler),
            processRunner,
            notifier,
            NullLogger<UpdateService>.Instance,
            hostInvocation);
    }

    private static byte[] CreateZipBytes(Dictionary<string, string> entries)
    {
        using MemoryStream ms = new();
        using (ZipArchive archive = new(ms, ZipArchiveMode.Create, leaveOpen: true))
        {
            foreach ((string name, string content) in entries)
            {
                ZipArchiveEntry entry = archive.CreateEntry(name);
                using Stream entryStream = entry.Open();
                byte[] bytes = Encoding.UTF8.GetBytes(content);
                entryStream.Write(bytes, 0, bytes.Length);
            }
        }

        return ms.ToArray();
    }

    private static void ConfigureGitIdentity(string repoDir)
    {
        RunGit(repoDir, ["config", "user.email", "tester@agentboard.local"]);
        RunGit(repoDir, ["config", "user.name", "AgentBoard Tester"]);
        RunGit(repoDir, ["config", "core.autocrlf", "false"]);
    }

    private static void RunGit(string workingDir, IReadOnlyList<string> args)
    {
        ProcessStartInfo psi = new()
        {
            FileName = "git",
            WorkingDirectory = workingDir,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };
        foreach (string arg in args)
        {
            psi.ArgumentList.Add(arg);
        }

        TestAsyncWaitHelper.ProcessRunResult result = TestAsyncWaitHelper.RunProcessWithTimeout(psi, TimeSpan.FromSeconds(30));
        if (result.TimedOut)
        {
            throw new TimeoutException($"git {string.Join(' ', args)} 执行超时（30s）：{result.StandardError}\n{result.StandardOutput}");
        }
        if (result.ExitCode != 0)
        {
            throw new InvalidOperationException($"git {string.Join(' ', args)} 失败（exit={result.ExitCode}）：{result.StandardError}\n{result.StandardOutput}");
        }
    }

    private static void ForceDeleteDirectory(string path)
    {
        foreach (string file in Directory.GetFiles(path, "*", SearchOption.AllDirectories))
        {
            File.SetAttributes(file, FileAttributes.Normal);
        }

        Directory.Delete(path, recursive: true);
    }

    private sealed class StubHttpClientFactory : IHttpClientFactory
    {
        private readonly HttpMessageHandler _handler;

        public StubHttpClientFactory(HttpMessageHandler handler)
        {
            _handler = handler;
        }

        public HttpClient CreateClient(string name)
        {
            return new HttpClient(_handler, disposeHandler: false);
        }
    }

    private sealed class StubHttpMessageHandler : HttpMessageHandler
    {
        private readonly Func<HttpRequestMessage, HttpResponseMessage> _responder;

        public StubHttpMessageHandler(Func<HttpRequestMessage, HttpResponseMessage> responder)
        {
            _responder = responder;
        }

        public int RequestCount { get; private set; }
        public string LastUserAgent { get; private set; } = string.Empty;

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            RequestCount++;
            LastUserAgent = request.Headers.UserAgent.ToString();
            return Task.FromResult(_responder(request));
        }
    }
}
