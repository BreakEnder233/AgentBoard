using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Protocol;
using AgentBoard.Server.Mcp;

namespace AgentBoard.Server.Services;

/// <summary>
/// 脱壳热更新执行器（通过 --apply-update &lt;planPath&gt; 独立进程运行）：
/// 负责排空合并/测试队列、数据备份、优雅停旧、原子切换 Junction / 调用 Install.ps1、
/// 多 Harness 同步、新版拉起与健康检查、失败自动回滚以及锁文件释放。
/// </summary>
public static class UpdateApplier
{
    private const string UPDATER_LOG_FILE_NAME = "updater.log";
    private const int SHUTDOWN_WAIT_SECONDS = 8;
    private const int HEALTH_CHECK_TIMEOUT_SECONDS = 30;
    private const int KEEP_HISTORICAL_RELEASES = 2;

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        WriteIndented = true,
        Converters = { new JsonStringEnumConverter() }
    };

    public static async Task<int> RunAsync(string planPath)
    {
        // 启动即清除瞬态 Paseo 会话上下文，防止新版 daemon 继承已归档会话 ID。
        PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();

        PendingUpdatePlan? plan = TryLoadPlan(planPath);
        if (plan is null)
        {
            Console.Error.WriteLine($"[UpdateApplier] 无法读取更新计划文件：{planPath}");
            return 2;
        }

        string userHome = UserBoardConfigStore.ResolveUserHomeDirectory(plan.UserHomeDirectory);
        string updatesDir = Path.Combine(userHome, UserConfigConsts.UPDATES_SUBDIR);
        Directory.CreateDirectory(updatesDir);
        string logPath = Path.Combine(updatesDir, UPDATER_LOG_FILE_NAME);

        void Log(string message) => AppendUpdaterLog(logPath, message);

        Log($"=== 开始执行自动更新：Mode={plan.Mode}, From={plan.FromVersion}, To={plan.ToVersion}, OldPid={plan.OldPid}, Server={plan.ServerBaseUrl} ===");

        // 入口处强制清除历史 last-result.json（兼容从旧版服务拉起新版 UpdateApplier 的场景），
        // 避免新版（或回滚旧版）刚启动监听时前端轮询误读上一次失败/回滚记录。
        if (UpdateService.DeleteLastResult(userHome))
        {
            Log("已清除历史更新结果记录（last-result.json）。");
        }

        using HttpClient httpClient = new() { Timeout = TimeSpan.FromSeconds(10) };
        List<string> pausedRepoIds = [];
        bool queuesRestored = false;
        string? backupDir = null;

        try
        {
            // 1. 公共前置：排空队列（除非 forceDuringMerge == true）
            if (!plan.ForceDuringMerge)
            {
                pausedRepoIds = await DrainActiveQueuesAsync(httpClient, plan, userHome, Log).ConfigureAwait(false);
            }
            else
            {
                Log("用户已选择强制切换（forceDuringMerge=true），跳过队列排空等待。");
            }

            // 2. 公共前置：备份 user-config.json 与全部仓库 SQLite 数据库
            backupDir = BackupUserData(userHome, updatesDir, Log);

            // 3. 按安装模式分支执行
            if (plan.Mode == Enum_UpdateInstallMode.ReleaseBundle)
            {
                queuesRestored = await ApplyReleaseBundleAsync(httpClient, plan, userHome, backupDir, Log).ConfigureAwait(false);
            }
            else
            {
                queuesRestored = await ApplyGitSourceAsync(httpClient, plan, userHome, Log).ConfigureAwait(false);
            }

            Log("=== 自动更新执行流程结束（返回码 0）===");
            return 0;
        }
        catch (Exception ex)
        {
            Log($"[ERROR] 自动更新执行异常：{ex}");
            try
            {
                UpdateService.WriteLastResult(userHome, new LastUpdateResult
                {
                    FinishedAtUtc = DateTimeOffset.UtcNow,
                    Succeeded = false,
                    RolledBack = false,
                    FromVersion = plan.FromVersion,
                    ToVersion = plan.ToVersion,
                    InstallMode = plan.Mode,
                    Message = $"更新失败：{ex.Message}"
                });
            }
            catch
            {
                // 忽略结果写入异常。
            }

            return 1;
        }
        finally
        {
            // 无论成功失败都释放更新互斥锁。
            try
            {
                bool released = UpdateLockHelper.ReleaseLock(userHome, plan.ShutdownToken);
                Log($"释放更新互斥锁：released={released}");
            }
            catch (Exception ex)
            {
                Log($"[WARN] 释放更新互斥锁失败：{ex.Message}");
            }

            // 若队列被暂停且尚未恢复，尽力恢复 queuesPaused=false。
            if (!queuesRestored && pausedRepoIds.Count > 0)
            {
                await TryResumePausedQueuesAsync(httpClient, plan.ServerBaseUrl, pausedRepoIds, Log).ConfigureAwait(false);
            }

            TryDeleteFileQuietly(planPath);
        }
    }

    private static async Task<bool> ApplyReleaseBundleAsync(
        HttpClient httpClient,
        PendingUpdatePlan plan,
        string userHome,
        string? backupDir,
        Action<string> log)
    {
        if (string.IsNullOrWhiteSpace(plan.TargetReleaseDirectory) || !Directory.Exists(plan.TargetReleaseDirectory))
        {
            throw new DirectoryNotFoundException($"目标新版本目录不存在：{plan.TargetReleaseDirectory}");
        }

        string appDir = Path.Combine(userHome, UserConfigConsts.APP_SUBDIR);
        string currentLink = Path.Combine(appDir, UpdateService.CURRENT_SUBDIR);
        string exeName = OperatingSystem.IsWindows()
            ? ServerHostCommandResolver.SERVER_EXE_NAME_WINDOWS
            : ServerHostCommandResolver.SERVER_EXE_NAME_UNIX;
        string stableExePath = Path.Combine(currentLink, ServerHostCommandResolver.SERVER_SUBDIR, exeName);

        // 1. 优雅停止旧服务进程
        await ShutdownOldServerAsync(httpClient, plan, log).ConfigureAwait(false);

        // 2. 原子切换 <UserHome>/app/current Junction -> TargetReleaseDirectory，并联动 <UserHome>/bin -> current/cli 与 server-host.json
        log($"切换 current 链接：{currentLink} -> {plan.TargetReleaseDirectory}");
        SwitchCurrentDirectoryLink(currentLink, plan.TargetReleaseDirectory, log);
        EnsureCliBinDirectoryLink(userHome, currentLink, log);
        WriteServerHostDescriptor(
            userHome,
            plan.ServerBaseUrl,
            stableExePath,
            currentLink,
            nameof(Enum_UpdateInstallMode.ReleaseBundle),
            bootId: null,
            log);

        // 3. 同步所有已安装 Harness（遵循多 Harness 同步规范）
        await SyncInstalledHarnessesAsync(userHome, currentLink, stableExePath, plan.ServerBaseUrl, log).ConfigureAwait(false);

        // 4. 启动新版 daemon
        log($"启动新版服务：{stableExePath}");
        Process? newServerProc = LaunchDaemonServer(stableExePath, plan.ListenHost, plan.ListenPort, userHome, log);

        // 5. 健康检查（最长 30s，每 500ms 轮询 GET /api/update/status，校验 bootId != oldBootId）
        (bool healthy, string? newBootId, string? healthError) = await WaitForHealthyServerAsync(
            httpClient,
            plan.ServerBaseUrl,
            plan.OldBootId,
            TimeSpan.FromSeconds(HEALTH_CHECK_TIMEOUT_SECONDS),
            log,
            watchedProcess: newServerProc).ConfigureAwait(false);

        if (!healthy)
        {
            string failReason = healthError ?? $"新版服务在 {HEALTH_CHECK_TIMEOUT_SECONDS} 秒内未通过健康检查";
            log($"[ERROR] 新版健康检查失败，开始自动回滚：{failReason}");

            // 停止启动失败的新进程
            TryKillFailedNewServer(newServerProc, plan.TargetReleaseDirectory, stableExePath, log);

            bool rolledBack = false;
            bool rollbackResultPreWritten = false;
            if (!string.IsNullOrWhiteSpace(plan.PreviousReleaseDirectory) && Directory.Exists(plan.PreviousReleaseDirectory))
            {
                try
                {
                    log($"回滚 current 链接：{currentLink} -> {plan.PreviousReleaseDirectory}");
                    SwitchCurrentDirectoryLink(currentLink, plan.PreviousReleaseDirectory, log);
                    EnsureCliBinDirectoryLink(userHome, currentLink, log);
                    WriteServerHostDescriptor(
                        userHome,
                        plan.ServerBaseUrl,
                        stableExePath,
                        currentLink,
                        nameof(Enum_UpdateInstallMode.ReleaseBundle),
                        bootId: null,
                        log);

                    if (!string.IsNullOrWhiteSpace(backupDir))
                    {
                        RestoreUserDataBackup(userHome, backupDir, log);
                    }

                    await SyncInstalledHarnessesAsync(userHome, currentLink, stableExePath, plan.ServerBaseUrl, log).ConfigureAwait(false);

                    // 在重新拉起旧版服务前先落盘回滚结果，避免前端在旧版刚就绪瞬间抢先轮询读到 null 误判更新成功。
                    UpdateService.WriteLastResult(userHome, new LastUpdateResult
                    {
                        FinishedAtUtc = DateTimeOffset.UtcNow,
                        Succeeded = false,
                        RolledBack = true,
                        FromVersion = plan.FromVersion,
                        ToVersion = plan.ToVersion,
                        InstallMode = Enum_UpdateInstallMode.ReleaseBundle,
                        Message = $"新版健康检查失败，已自动回滚至旧版本：{failReason}"
                    });
                    rollbackResultPreWritten = true;

                    log($"重新拉起旧版服务：{stableExePath}");
                    using Process? oldServerProc = LaunchDaemonServer(stableExePath, plan.ListenHost, plan.ListenPort, userHome, log);

                    (bool oldUp, _, _) = await WaitForHealthyServerAsync(
                        httpClient,
                        plan.ServerBaseUrl,
                        oldBootIdToReject: string.Empty,
                        TimeSpan.FromSeconds(15),
                        log,
                        watchedProcess: oldServerProc).ConfigureAwait(false);
                    rolledBack = oldUp;
                    log($"旧版回滚拉起结果：online={oldUp}");
                }
                catch (Exception rollbackEx)
                {
                    log($"[ERROR] 自动回滚执行异常：{rollbackEx}");
                }
            }
            else
            {
                log($"[WARN] 未找到有效的旧版本目录（PreviousReleaseDirectory={plan.PreviousReleaseDirectory}），无法切换回旧版。");
            }

            if (!rolledBack || !rollbackResultPreWritten)
            {
                UpdateService.WriteLastResult(userHome, new LastUpdateResult
                {
                    FinishedAtUtc = DateTimeOffset.UtcNow,
                    Succeeded = false,
                    RolledBack = rolledBack,
                    FromVersion = plan.FromVersion,
                    ToVersion = plan.ToVersion,
                    InstallMode = Enum_UpdateInstallMode.ReleaseBundle,
                    Message = rolledBack
                        ? $"新版健康检查失败，已自动回滚至旧版本：{failReason}"
                        : $"新版健康检查失败且自动回滚未完全恢复：{failReason}"
                });
            }

            if (rolledBack)
            {
                await RestoreSavedRuntimesAsync(httpClient, plan, log).ConfigureAwait(false);
                return true;
            }

            return false;
        }

        newServerProc?.Dispose();
        log($"新版健康检查通过：bootId={newBootId}");
        WriteServerHostDescriptor(
            userHome,
            plan.ServerBaseUrl,
            stableExePath,
            currentLink,
            nameof(Enum_UpdateInstallMode.ReleaseBundle),
            newBootId,
            log);

        // 6. 先写入成功结果（避免前端在还原 runtime 期间轮询不到结果），再还原 runtime
        UpdateService.WriteLastResult(userHome, new LastUpdateResult
        {
            FinishedAtUtc = DateTimeOffset.UtcNow,
            Succeeded = true,
            RolledBack = false,
            FromVersion = plan.FromVersion,
            ToVersion = plan.ToVersion,
            InstallMode = Enum_UpdateInstallMode.ReleaseBundle,
            Message = $"已成功从 v{plan.FromVersion} 更新至 v{plan.ToVersion}。"
        });

        // 7. 还原 runtime（queuesPaused: false 等）
        await RestoreSavedRuntimesAsync(httpClient, plan, log).ConfigureAwait(false);

        // 8. 清理历史版本目录（保留当前版本 + 最近 2 个历史版本）与 staging
        PruneOldReleases(Path.Combine(appDir, UpdateService.RELEASES_SUBDIR), plan.TargetReleaseDirectory, log);
        TryDeleteDirectoryQuietly(plan.StagingDirectory);

        return true;
    }

    private static async Task<bool> ApplyGitSourceAsync(
        HttpClient httpClient,
        PendingUpdatePlan plan,
        string userHome,
        Action<string> log)
    {
        if (string.IsNullOrWhiteSpace(plan.GitRepoRoot) || !Directory.Exists(plan.GitRepoRoot))
        {
            throw new DirectoryNotFoundException($"Git 源码目录不存在：{plan.GitRepoRoot}");
        }

        string installScript = Path.Combine(plan.GitRepoRoot, "Install.ps1");
        if (!File.Exists(installScript))
        {
            throw new FileNotFoundException($"未找到安装热更新脚本：{installScript}", installScript);
        }

        string shellExe = ResolvePowerShellExecutable();
        List<string> scriptArgs =
        [
            "-NoProfile",
            "-ExecutionPolicy",
            "Bypass",
            "-File",
            installScript,
            "-UserHome",
            userHome,
            "-ServerUrl",
            plan.ServerBaseUrl,
            "-MergeDrainTimeoutSeconds",
            "0"
        ];
        if (plan.ForceDuringMerge)
        {
            scriptArgs.Add("-ForceDuringMerge");
        }

        log($"执行源码热更新脚本：{shellExe} {string.Join(' ', scriptArgs)}");
        (int exitCode, string stdout, string stderr) = await RunCapturedProcessAsync(
            shellExe,
            scriptArgs,
            plan.GitRepoRoot,
            Timeout.InfiniteTimeSpan).ConfigureAwait(false);

        if (!string.IsNullOrWhiteSpace(stdout))
        {
            log($"[Install.ps1 stdout]\n{stdout.Trim()}");
        }

        if (!string.IsNullOrWhiteSpace(stderr))
        {
            log($"[Install.ps1 stderr]\n{stderr.Trim()}");
        }

        log($"Install.ps1 退出码：{exitCode}");

        if (exitCode != 0)
        {
            string errDetail = string.IsNullOrWhiteSpace(stderr) ? $"Install.ps1 退出码 {exitCode}" : stderr.Trim();
            UpdateService.WriteLastResult(userHome, new LastUpdateResult
            {
                FinishedAtUtc = DateTimeOffset.UtcNow,
                Succeeded = false,
                RolledBack = false,
                FromVersion = plan.FromVersion,
                ToVersion = plan.ToVersion,
                InstallMode = Enum_UpdateInstallMode.GitSource,
                Message = $"源码热更新失败：{errDetail}"
            });
            await EnsureServerOnlineFallbackAsync(httpClient, plan, userHome, log).ConfigureAwait(false);
            return false;
        }

        (bool healthy, string? newBootId, string? healthError) = await WaitForHealthyServerAsync(
            httpClient,
            plan.ServerBaseUrl,
            plan.OldBootId,
            TimeSpan.FromSeconds(HEALTH_CHECK_TIMEOUT_SECONDS),
            log).ConfigureAwait(false);

        if (!healthy)
        {
            string errDetail = healthError ?? "源码更新后服务健康检查失败";
            log($"[ERROR] GitSource 更新后健康检查失败：{errDetail}");
            UpdateService.WriteLastResult(userHome, new LastUpdateResult
            {
                FinishedAtUtc = DateTimeOffset.UtcNow,
                Succeeded = false,
                RolledBack = false,
                FromVersion = plan.FromVersion,
                ToVersion = plan.ToVersion,
                InstallMode = Enum_UpdateInstallMode.GitSource,
                Message = $"源码更新后健康检查未通过：{errDetail}"
            });
            await EnsureServerOnlineFallbackAsync(httpClient, plan, userHome, log).ConfigureAwait(false);
            return false;
        }

        log($"GitSource 更新健康检查通过：bootId={newBootId}");
        UpdateService.WriteLastResult(userHome, new LastUpdateResult
        {
            FinishedAtUtc = DateTimeOffset.UtcNow,
            Succeeded = true,
            RolledBack = false,
            FromVersion = plan.FromVersion,
            ToVersion = plan.ToVersion,
            InstallMode = Enum_UpdateInstallMode.GitSource,
            Message = $"已从源码成功更新至 {plan.ToVersion}。"
        });
        await RestoreSavedRuntimesAsync(httpClient, plan, log).ConfigureAwait(false);
        return true;
    }

    private static async Task<List<string>> DrainActiveQueuesAsync(
        HttpClient httpClient,
        PendingUpdatePlan plan,
        string userHome,
        Action<string> log)
    {
        string baseUrl = plan.ServerBaseUrl.TrimEnd('/');
        List<string> targetRepoIds = await QueryLoadedRepoIdsAsync(httpClient, baseUrl, plan.LoadedRepoIds).ConfigureAwait(false);
        List<string> pausedRepoIds = [];

        foreach (string repoId in targetRepoIds)
        {
            if (plan.SavedRuntime.TryGetValue(repoId, out SavedRepoRuntimeSnapshot? saved) && saved.QueuesPaused)
            {
                log($"仓库 {repoId} 更新前队列已处于暂停状态，跳过瞬态排空暂停与自动恢复。");
                continue;
            }

            try
            {
                using StringContent content = new("{\"queuesPaused\":true,\"persist\":false}", Encoding.UTF8, "application/json");
                using HttpResponseMessage resp = await httpClient
                    .PutAsync($"{baseUrl}/api/runtime?repo={Uri.EscapeDataString(repoId)}", content)
                    .ConfigureAwait(false);
                if (resp.IsSuccessStatusCode)
                {
                    pausedRepoIds.Add(repoId);
                }
            }
            catch (Exception ex)
            {
                log($"[WARN] 暂停仓库 {repoId} 队列失败（忽略并继续）：{ex.Message}");
            }
        }

        if (pausedRepoIds.Count > 0)
        {
            log($"已暂停 {pausedRepoIds.Count} 个仓库队列，等待在途合并与测试排空（不设限时）...");
        }

        DateTimeOffset lastLockRenewUtc = DateTimeOffset.UtcNow;
        while (true)
        {
            (int activeMerges, int activeTests, bool reachable) = await QueryActiveWorkCountsAsync(httpClient, baseUrl).ConfigureAwait(false);
            if (!reachable || (activeMerges == 0 && activeTests == 0))
            {
                log($"队列排空完成（reachable={reachable}, activeMerges={activeMerges}, activeTests={activeTests}）。");
                return pausedRepoIds;
            }

            if (DateTimeOffset.UtcNow - lastLockRenewUtc >= TimeSpan.FromSeconds(60))
            {
                try
                {
                    UpdateLockHelper.WriteLock(userHome, plan.ShutdownToken, plan.ToVersion, TimeSpan.FromMinutes(10));
                    lastLockRenewUtc = DateTimeOffset.UtcNow;
                }
                catch (Exception ex)
                {
                    log($"[WARN] 续期更新互斥锁失败：{ex.Message}");
                }
            }

            log($"等待在途任务排空（合并={activeMerges}，测试={activeTests}）...");
            await Task.Delay(TimeSpan.FromSeconds(3)).ConfigureAwait(false);
        }
    }

    private static async Task<List<string>> QueryLoadedRepoIdsAsync(
        HttpClient httpClient,
        string baseUrl,
        List<string> fallbackIds)
    {
        try
        {
            using HttpResponseMessage resp = await httpClient.GetAsync($"{baseUrl}/api/repos").ConfigureAwait(false);
            if (!resp.IsSuccessStatusCode)
            {
                return [.. fallbackIds];
            }

            string json = await resp.Content.ReadAsStringAsync().ConfigureAwait(false);
            using JsonDocument doc = JsonDocument.Parse(json);
            if (!doc.RootElement.TryGetProperty("repositories", out JsonElement reposEl) ||
                reposEl.ValueKind != JsonValueKind.Array)
            {
                return [.. fallbackIds];
            }

            List<string> ids = [];
            foreach (JsonElement repo in reposEl.EnumerateArray())
            {
                bool isLoaded = repo.TryGetProperty("isLoaded", out JsonElement loadedEl) && loadedEl.GetBoolean();
                string? id = repo.TryGetProperty("id", out JsonElement idEl) ? idEl.GetString() : null;
                if (isLoaded && !string.IsNullOrWhiteSpace(id))
                {
                    ids.Add(id);
                }
            }

            return ids;
        }
        catch
        {
            return [.. fallbackIds];
        }
    }

    private static async Task<(int ActiveMerges, int ActiveTests, bool Reachable)> QueryActiveWorkCountsAsync(
        HttpClient httpClient,
        string baseUrl)
    {
        try
        {
            using HttpResponseMessage resp = await httpClient.GetAsync($"{baseUrl}/api/repos").ConfigureAwait(false);
            if (!resp.IsSuccessStatusCode)
            {
                return (0, 0, false);
            }

            string json = await resp.Content.ReadAsStringAsync().ConfigureAwait(false);
            using JsonDocument doc = JsonDocument.Parse(json);
            if (!doc.RootElement.TryGetProperty("repositories", out JsonElement reposEl) ||
                reposEl.ValueKind != JsonValueKind.Array)
            {
                return (0, 0, true);
            }

            int merges = 0;
            int tests = 0;
            foreach (JsonElement repo in reposEl.EnumerateArray())
            {
                if (repo.TryGetProperty("activeMergeTaskId", out JsonElement mergeEl) &&
                    mergeEl.ValueKind == JsonValueKind.Number)
                {
                    merges++;
                }

                if (repo.TryGetProperty("activeTestCount", out JsonElement testEl) &&
                    testEl.ValueKind == JsonValueKind.Number &&
                    testEl.TryGetInt32(out int t))
                {
                    tests += t;
                }
            }

            return (merges, tests, true);
        }
        catch
        {
            return (0, 0, false);
        }
    }

    private static string? BackupUserData(string userHome, string updatesDir, Action<string> log)
    {
        try
        {
            string stamp = DateTimeOffset.UtcNow.ToString("yyyyMMdd-HHmmss", CultureInfo.InvariantCulture);
            string backupDir = Path.Combine(updatesDir, $"backup-{stamp}");
            Directory.CreateDirectory(backupDir);

            string userConfigPath = Path.Combine(userHome, UserConfigConsts.USER_CONFIG_FILE_NAME);
            if (File.Exists(userConfigPath))
            {
                File.Copy(userConfigPath, Path.Combine(backupDir, UserConfigConsts.USER_CONFIG_FILE_NAME), overwrite: true);
            }

            string reposDir = Path.Combine(userHome, UserConfigConsts.REPOS_DATA_SUBDIR);
            int dbCount = 0;
            if (Directory.Exists(reposDir))
            {
                foreach (string repoSubDir in Directory.GetDirectories(reposDir))
                {
                    string repoId = Path.GetFileName(repoSubDir);
                    string dbPath = Path.Combine(repoSubDir, BoardCoreConsts.DEFAULT_DATABASE_FILE_NAME);
                    if (!File.Exists(dbPath))
                    {
                        continue;
                    }

                    string destRepoDir = Path.Combine(backupDir, UserConfigConsts.REPOS_DATA_SUBDIR, repoId);
                    Directory.CreateDirectory(destRepoDir);

                    foreach (string suffix in new[] { "", "-wal", "-shm" })
                    {
                        string src = dbPath + suffix;
                        if (File.Exists(src))
                        {
                            try
                            {
                                File.Copy(src, Path.Combine(destRepoDir, BoardCoreConsts.DEFAULT_DATABASE_FILE_NAME + suffix), overwrite: true);
                            }
                            catch (Exception ex)
                            {
                                log($"[WARN] 备份数据库文件失败（已忽略）：{src} -> {ex.Message}");
                            }
                        }
                    }

                    dbCount++;
                }
            }

            log($"已完成数据备份：{backupDir}（备份仓库数据库数：{dbCount}）");
            return backupDir;
        }
        catch (Exception ex)
        {
            log($"[WARN] 创建数据备份目录失败（不阻断更新）：{ex.Message}");
            return null;
        }
    }

    private static void RestoreUserDataBackup(string userHome, string backupDir, Action<string> log)
    {
        if (!Directory.Exists(backupDir))
        {
            return;
        }

        try
        {
            string backupConfig = Path.Combine(backupDir, UserConfigConsts.USER_CONFIG_FILE_NAME);
            if (File.Exists(backupConfig))
            {
                File.Copy(backupConfig, Path.Combine(userHome, UserConfigConsts.USER_CONFIG_FILE_NAME), overwrite: true);
            }

            string backupRepos = Path.Combine(backupDir, UserConfigConsts.REPOS_DATA_SUBDIR);
            if (Directory.Exists(backupRepos))
            {
                foreach (string repoBackupDir in Directory.GetDirectories(backupRepos))
                {
                    string repoId = Path.GetFileName(repoBackupDir);
                    string targetRepoDir = Path.Combine(userHome, UserConfigConsts.REPOS_DATA_SUBDIR, repoId);
                    Directory.CreateDirectory(targetRepoDir);

                    foreach (string file in Directory.GetFiles(repoBackupDir))
                    {
                        try
                        {
                            File.Copy(file, Path.Combine(targetRepoDir, Path.GetFileName(file)), overwrite: true);
                        }
                        catch (Exception ex)
                        {
                            log($"[WARN] 恢复备份文件失败：{file} -> {ex.Message}");
                        }
                    }
                }
            }

            log($"已从备份恢复用户配置与数据库：{backupDir}");
        }
        catch (Exception ex)
        {
            log($"[WARN] 恢复备份数据失败：{ex.Message}");
        }
    }

    private static async Task ShutdownOldServerAsync(
        HttpClient httpClient,
        PendingUpdatePlan plan,
        Action<string> log)
    {
        string baseUrl = plan.ServerBaseUrl.TrimEnd('/');
        try
        {
            using HttpRequestMessage req = new(HttpMethod.Post, $"{baseUrl}/api/system/shutdown");
            req.Headers.Add(UpdateService.SHUTDOWN_TOKEN_HEADER, plan.ShutdownToken);
            using HttpResponseMessage resp = await httpClient.SendAsync(req).ConfigureAwait(false);
            log($"已发送优雅停机请求：status={(int)resp.StatusCode}");
        }
        catch (Exception ex)
        {
            log($"[WARN] 发送优雅停机请求失败（旧服务可能已停止）：{ex.Message}");
        }

        if (plan.OldPid <= 0 || plan.OldPid == Environment.ProcessId)
        {
            return;
        }

        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(SHUTDOWN_WAIT_SECONDS);
        while (DateTimeOffset.UtcNow < deadline)
        {
            if (!IsProcessAlive(plan.OldPid))
            {
                log($"旧服务进程 PID={plan.OldPid} 已优雅退出。");
                return;
            }

            await Task.Delay(200).ConfigureAwait(false);
        }

        log($"[WARN] 旧服务进程 PID={plan.OldPid} 在 {SHUTDOWN_WAIT_SECONDS}s 内未退出，执行强制终止兜底。");
        try
        {
            using Process oldProc = Process.GetProcessById(plan.OldPid);
            oldProc.Kill(entireProcessTree: false);
            oldProc.WaitForExit(2000);
        }
        catch
        {
            // 进程可能恰好已退出。
        }
    }

    public static void SwitchCurrentDirectoryLink(string currentLinkPath, string targetDirectory, Action<string> log)
    {
        string? parentDir = Path.GetDirectoryName(currentLinkPath);
        if (!string.IsNullOrWhiteSpace(parentDir))
        {
            Directory.CreateDirectory(parentDir);
        }

        string fullTarget = Path.GetFullPath(targetDirectory);

        // 先通过 lstat (LinkTarget) 识别悬空符号链接/Junction，防止 Linux/macOS 下 Directory.Exists 对悬空软链返回 false 导致 CreateSymbolicLink 抛 IOException
        DirectoryInfo linkDirInfo = new(currentLinkPath);
        FileInfo linkFileInfo = new(currentLinkPath);
        bool isExistingLink = linkDirInfo.LinkTarget is not null || linkFileInfo.LinkTarget is not null;

        if (isExistingLink)
        {
            try
            {
                Directory.Delete(currentLinkPath, recursive: false);
            }
            catch
            {
                File.Delete(currentLinkPath);
            }
        }
        else if (Directory.Exists(currentLinkPath))
        {
            FileAttributes attrs = File.GetAttributes(currentLinkPath);
            if (attrs.HasFlag(FileAttributes.ReparsePoint))
            {
                Directory.Delete(currentLinkPath, recursive: false);
            }
            else
            {
                string displaced = $"{currentLinkPath}.bak-{DateTimeOffset.UtcNow:yyyyMMddHHmmss}";
                log($"[WARN] {currentLinkPath} 不是符号链接/Junction，已移至 {displaced}");
                Directory.Move(currentLinkPath, displaced);
            }
        }
        else if (File.Exists(currentLinkPath))
        {
            File.Delete(currentLinkPath);
        }

        if (OperatingSystem.IsWindows())
        {
            ProcessStartInfo psi = new()
            {
                FileName = "cmd.exe",
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                UseShellExecute = false,
                CreateNoWindow = true,
                StandardOutputEncoding = Encoding.UTF8,
                StandardErrorEncoding = Encoding.UTF8
            };
            psi.ArgumentList.Add("/c");
            psi.ArgumentList.Add("mklink");
            psi.ArgumentList.Add("/J");
            psi.ArgumentList.Add(currentLinkPath);
            psi.ArgumentList.Add(fullTarget);

            using Process? proc = Process.Start(psi);
            if (proc is null)
            {
                throw new InvalidOperationException("无法启动 cmd.exe 创建目录 Junction。");
            }

            string stderr = proc.StandardError.ReadToEnd();
            proc.WaitForExit(10000);
            if (proc.ExitCode != 0)
            {
                throw new InvalidOperationException($"创建目录 Junction 失败（exit={proc.ExitCode}）：{stderr.Trim()}");
            }
        }
        else
        {
            Directory.CreateSymbolicLink(currentLinkPath, fullTarget);
        }
    }

    private static async Task SyncInstalledHarnessesAsync(
        string userHome,
        string currentLink,
        string stableExePath,
        string serverBaseUrl,
        Action<string> log)
    {
        string normalizedUrl = serverBaseUrl.TrimEnd('/');
        string stableExeSlash = Path.GetFullPath(stableExePath).Replace('\\', '/');
        string defaultUserHome = Path.GetFullPath(Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
            UserConfigConsts.DEFAULT_USER_DIR_NAME));
        bool useCustomUserHome = !UserBoardConfigStore.PathsEqual(userHome, defaultUserHome);

        List<string> stdioArgs =
        [
            "--mcp-stdio",
            "--auto-start",
            "--server-url",
            normalizedUrl
        ];
        if (useCustomUserHome)
        {
            stdioArgs.Add("--user-home");
            stdioArgs.Add(userHome.Replace('\\', '/'));
        }

        // 1. 生成 <UserHome>/mcp-snippet.json
        try
        {
            string snippetPath = Path.Combine(userHome, "mcp-snippet.json");
            object snippetObj = new
            {
                mcpServers = new Dictionary<string, object>
                {
                    ["agent-board-http"] = new
                    {
                        type = "http",
                        url = $"{normalizedUrl}/mcp"
                    },
                    ["agent-board-stdio"] = new
                    {
                        command = stableExeSlash,
                        args = stdioArgs
                    }
                }
            };
            WriteUtf8NoBom(snippetPath, JsonSerializer.Serialize(snippetObj, JsonOptions) + "\n");
            log($"已刷新通用 MCP 配置片段：{snippetPath}");
        }
        catch (Exception ex)
        {
            log($"[WARN] 生成 mcp-snippet.json 失败：{ex.Message}");
        }

        // 2. 复制 SKILL.md 与 references/ 到 <UserHome>/
        SyncUserHomeSkillFiles(userHome, currentLink, log);

        string userProfile = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);

        // 3. Antigravity 插件同步
        try
        {
            string geminiRoot = Path.Combine(userProfile, ".gemini");
            string agPluginDir = Path.Combine(geminiRoot, "config", "plugins", "agent-board");
            if (Directory.Exists(geminiRoot) || Directory.Exists(agPluginDir))
            {
                string syncScriptSrc = Path.Combine(currentLink, "SyncAntigravity.ps1");
                if (File.Exists(syncScriptSrc))
                {
                    File.Copy(syncScriptSrc, Path.Combine(userHome, "SyncAntigravity.ps1"), overwrite: true);
                }

                string pluginSource = Path.Combine(currentLink, "plugin");
                if (Directory.Exists(pluginSource))
                {
                    Directory.CreateDirectory(agPluginDir);
                    foreach (string file in Directory.GetFiles(pluginSource, "*", SearchOption.TopDirectoryOnly))
                    {
                        string name = Path.GetFileName(file);
                        if (string.Equals(name, "mcp_config.json", StringComparison.OrdinalIgnoreCase) ||
                            string.Equals(name, "mcp_config.template.json", StringComparison.OrdinalIgnoreCase))
                        {
                            continue;
                        }

                        File.Copy(file, Path.Combine(agPluginDir, name), overwrite: true);
                    }

                    foreach (string subDir in Directory.GetDirectories(pluginSource, "*", SearchOption.TopDirectoryOnly))
                    {
                        string name = Path.GetFileName(subDir);
                        string destSub = Path.Combine(agPluginDir, name);
                        TryDeleteDirectoryQuietly(destSub);
                        CopyDirectoryRecursive(subDir, destSub);
                    }

                    // 显式清理旧单体 skills/agent-board 目录，避免部分文件被锁定时与双 Skill 并存
                    if (Directory.Exists(Path.Combine(pluginSource, "skills", "agent-board-orchestrator")))
                    {
                        TryDeleteDirectoryQuietly(Path.Combine(agPluginDir, "skills", "agent-board"));
                    }
                }

                IReadOnlyList<string> eagerTools = await QueryEagerMcpToolsAsync(stableExePath, log).ConfigureAwait(false);
                Dictionary<string, object> toolsMap = new(StringComparer.Ordinal);
                foreach (string toolName in eagerTools)
                {
                    toolsMap[toolName] = new { eager = true };
                }

                List<string> agStdioArgs =
                [
                    "--mcp-stdio",
                    "--auto-start",
                    "--mcp-mode",
                    ProtocolConsts.MCP_MODE_UI_ONLY,
                    "--server-url",
                    normalizedUrl
                ];
                if (useCustomUserHome)
                {
                    agStdioArgs.Add("--user-home");
                    agStdioArgs.Add(userHome.Replace('\\', '/'));
                }

                object agMcpConfig = new
                {
                    mcpServers = new Dictionary<string, object>
                    {
                        ["agent-board"] = new
                        {
                            command = stableExeSlash,
                            args = agStdioArgs,
                            tools = toolsMap
                        }
                    }
                };
                Directory.CreateDirectory(agPluginDir);
                WriteUtf8NoBom(Path.Combine(agPluginDir, "mcp_config.json"), JsonSerializer.Serialize(agMcpConfig, JsonOptions) + "\n");
                log($"[Antigravity] 已同步插件与 UI-Only mcp_config.json（Eager 工具数：{eagerTools.Count}）。");
            }
        }
        catch (Exception ex)
        {
            log($"[WARN] 同步 Antigravity 插件失败：{ex.Message}");
        }

        // 4. DeepSeek Harness (dsh) 同步
        try
        {
            string dshProfileDir = Path.Combine(userProfile, ".dsh", "profiles", "desktop");
            string dshPkgJson = Path.Combine(dshProfileDir, "package.json");
            string dshInstallScript = Path.Combine(currentLink, "dsh-agent-board", "InstallLocal.ps1");
            if (File.Exists(dshPkgJson) && File.Exists(dshInstallScript))
            {
                string shellExe = ResolvePowerShellExecutable();
                (int code, _, string err) = await RunCapturedProcessAsync(
                    shellExe,
                    ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", dshInstallScript, "-Action", "install", "-ProfileDir", dshProfileDir],
                    currentLink,
                    TimeSpan.FromSeconds(60)).ConfigureAwait(false);
                log($"[DeepSeek Harness] 同步本地插件完成（exit={code}）{(code != 0 ? $"：{err.Trim()}" : string.Empty)}");
            }
        }
        catch (Exception ex)
        {
            log($"[WARN] 同步 DeepSeek Harness 插件失败：{ex.Message}");
        }

        // 5. Paseo 插件热重载
        try
        {
            PaseoCliRunner paseoRunner = new();
            if (paseoRunner.IsCliInstalled)
            {
                using CancellationTokenSource cts = new(TimeSpan.FromSeconds(20));
                PaseoCliResult listRes = await paseoRunner.RunAsync(["plugin", "ls"], workingDirectory: null, cts.Token).ConfigureAwait(false);
                if (listRes.IsSuccess &&
                    listRes.StdOut.Contains("paseo-agent-board", StringComparison.OrdinalIgnoreCase))
                {
                    PaseoCliResult reloadRes = await paseoRunner.RunAsync(["plugin", "reload", "paseo-agent-board"], workingDirectory: null, cts.Token).ConfigureAwait(false);
                    log($"[Paseo] 已触发 paseo-agent-board 热重载（exit={reloadRes.ExitCode}）。");
                }
            }
        }
        catch (Exception ex)
        {
            log($"[WARN] 触发 Paseo 插件热重载失败：{ex.Message}");
        }
    }

    private static async Task<IReadOnlyList<string>> QueryEagerMcpToolsAsync(string stableExePath, Action<string> log)
    {
        if (File.Exists(stableExePath))
        {
            try
            {
                (int exitCode, string stdout, _) = await RunCapturedProcessAsync(
                    stableExePath,
                    ["--print-mcp-tools", "--mcp-mode", ProtocolConsts.MCP_MODE_UI_ONLY],
                    Path.GetDirectoryName(stableExePath) ?? AppContext.BaseDirectory,
                    TimeSpan.FromSeconds(15)).ConfigureAwait(false);
                if (exitCode == 0 && !string.IsNullOrWhiteSpace(stdout))
                {
                    List<string>? parsed = JsonSerializer.Deserialize<List<string>>(stdout.Trim());
                    if (parsed is { Count: > 0 })
                    {
                        return parsed;
                    }
                }
            }
            catch (Exception ex)
            {
                log($"[WARN] 调用新版 --print-mcp-tools 失败，回退 UI-Only 工具列表：{ex.Message}");
            }
        }

        return McpToolCatalog.GetUiOnlyEagerToolNames();
    }

    public static void EnsureCliBinDirectoryLink(string userHome, string currentLink, Action<string> log)
    {
        string cliDir = Path.GetFullPath(Path.Combine(currentLink, "cli"));
        string binLink = Path.Combine(userHome, "bin");
        DirectoryInfo binInfo = new(binLink);
        bool isExistingLink = binInfo.LinkTarget is not null ||
            (Directory.Exists(binLink) && File.GetAttributes(binLink).HasFlag(FileAttributes.ReparsePoint));

        if (!Directory.Exists(cliDir))
        {
            // 回滚至不含 cli/ 的旧版本时，主动清理悬空 ~/.agentboard/bin 联接
            if (isExistingLink)
            {
                try
                {
                    Directory.Delete(binLink, recursive: false);
                    log($"目标版本无 cli/ 目录，已清理悬空 CLI bin 链接：{binLink}");
                }
                catch
                {
                    // 忽略清理异常
                }
            }

            return;
        }

        // 若 bin 链接已指向稳定目标 <userHome>/app/current/cli，无需删重建，避免并发空窗
        if (isExistingLink && !string.IsNullOrWhiteSpace(binInfo.LinkTarget))
        {
            string resolvedExisting = Path.IsPathRooted(binInfo.LinkTarget)
                ? Path.GetFullPath(binInfo.LinkTarget)
                : Path.GetFullPath(Path.Combine(Path.GetDirectoryName(binLink) ?? userHome, binInfo.LinkTarget));
            if (UserBoardConfigStore.PathsEqual(resolvedExisting, cliDir))
            {
                log($"CLI bin 链接已指向稳定路径，无需重建：{binLink} -> {cliDir}");
                return;
            }
        }

        log($"联动 CLI bin 链接：{binLink} -> {cliDir}");
        SwitchCurrentDirectoryLink(binLink, cliDir, log);
    }

    public static void WriteServerHostDescriptor(
        string userHome,
        string serverBaseUrl,
        string executablePath,
        string installRootDirectory,
        string installMode,
        string? bootId,
        Action<string> log)
    {
        try
        {
            Directory.CreateDirectory(userHome);
            string hostFilePath = Path.Combine(userHome, ProtocolConsts.SERVER_HOST_FILE_NAME);
            ServerHostDescriptor descriptor = new()
            {
                ServerUrl = serverBaseUrl.TrimEnd('/'),
                UserHomeDirectory = userHome,
                ExecutablePath = Path.GetFullPath(executablePath),
                PrefixArguments = [],
                InstallRootDirectory = Path.GetFullPath(installRootDirectory),
                InstallMode = installMode,
                BootId = bootId
            };
            WriteUtf8NoBom(hostFilePath, JsonSerializer.Serialize(descriptor, JsonOptions) + "\n");
            log($"已写入 CLI 宿主描述：{hostFilePath}");
        }
        catch (Exception ex)
        {
            log($"[WARN] 写入 server-host.json 失败：{ex.Message}");
        }
    }

    public static void SyncUserHomeSkillFiles(string userHome, string currentLink, Action<string> log)
    {
        try
        {
            Directory.CreateDirectory(userHome);

            string[] rulesCandidates =
            [
                Path.Combine(currentLink, "plugin", "rules", "AGENTS.md"),
                Path.Combine(currentLink, "AGENTS.md")
            ];
            string? rulesSrc = rulesCandidates.FirstOrDefault(File.Exists);
            if (!string.IsNullOrWhiteSpace(rulesSrc))
            {
                File.Copy(rulesSrc, Path.Combine(userHome, "AGENTS.md"), overwrite: true);
                log("已同步全局规则 AGENTS.md 至用户目录。");
            }

            string userSkillsDir = Path.Combine(userHome, "skills");
            Directory.CreateDirectory(userSkillsDir);
            int syncedModernSkills = 0;
            foreach (string skillName in new[] { "agent-board-orchestrator", "agent-board-ops" })
            {
                string srcSkillDir = Path.Combine(currentLink, "plugin", "skills", skillName);
                if (!Directory.Exists(srcSkillDir))
                {
                    continue;
                }

                string destSkillDir = Path.Combine(userSkillsDir, skillName);
                TryDeleteDirectoryQuietly(destSkillDir);
                CopyDirectoryRecursive(srcSkillDir, destSkillDir);
                syncedModernSkills++;
                log($"已同步 Skill {skillName} 至用户目录。");
            }

            if (syncedModernSkills > 0)
            {
                // 清理旧单体 SKILL.md、references/ 与 skills/agent-board/ 避免残留误触发
                TryDeleteFileQuietly(Path.Combine(userHome, "SKILL.md"));
                TryDeleteDirectoryQuietly(Path.Combine(userHome, "references"));
                TryDeleteDirectoryQuietly(Path.Combine(userSkillsDir, "agent-board"));
            }
            else
            {
                // 回滚兼容：若旧版发行包仅包含旧单体 skills/agent-board，则恢复旧 Skill 并清理新版双 Skill
                string legacySkillDir = Path.Combine(currentLink, "plugin", "skills", "agent-board");
                if (Directory.Exists(legacySkillDir))
                {
                    string destLegacy = Path.Combine(userSkillsDir, "agent-board");
                    TryDeleteDirectoryQuietly(destLegacy);
                    CopyDirectoryRecursive(legacySkillDir, destLegacy);
                    TryDeleteDirectoryQuietly(Path.Combine(userSkillsDir, "agent-board-orchestrator"));
                    TryDeleteDirectoryQuietly(Path.Combine(userSkillsDir, "agent-board-ops"));
                    log("检测到旧版发行包布局，已回滚恢复旧单体 Skill agent-board。");
                }
            }
        }
        catch (Exception ex)
        {
            log($"[WARN] 同步双角色 Skill 与 AGENTS.md 失败：{ex.Message}");
        }
    }

    private static Process? LaunchDaemonServer(
        string exePath,
        string listenHost,
        int listenPort,
        string userHome,
        Action<string> log)
    {
        PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();

        ProcessStartInfo startInfo = new()
        {
            FileName = exePath,
            UseShellExecute = false,
            CreateNoWindow = true
        };
        startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_ID);
        startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_WORKSPACE_ID);
        startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_CWD);

        startInfo.ArgumentList.Add("--daemon");
        startInfo.ArgumentList.Add("--host");
        startInfo.ArgumentList.Add(string.IsNullOrWhiteSpace(listenHost) ? BoardCoreConsts.DEFAULT_HOST : listenHost);
        startInfo.ArgumentList.Add("--port");
        startInfo.ArgumentList.Add(listenPort.ToString(CultureInfo.InvariantCulture));
        startInfo.ArgumentList.Add("--user-home");
        startInfo.ArgumentList.Add(userHome);

        Process? proc = Process.Start(startInfo);
        log($"已拉起守护进程：exe={exePath}, pid={proc?.Id}");
        return proc;
    }

    private static async Task<(bool Healthy, string? BootId, string? Error)> WaitForHealthyServerAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        string oldBootIdToReject,
        TimeSpan timeout,
        Action<string> log,
        Process? watchedProcess = null)
    {
        string url = $"{serverBaseUrl.TrimEnd('/')}/api/update/status";
        DateTimeOffset deadline = DateTimeOffset.UtcNow.Add(timeout);
        Stopwatch totalSw = Stopwatch.StartNew();
        string? lastError = null;
        string? lastLoggedError = null;
        int attempt = 0;

        while (DateTimeOffset.UtcNow < deadline)
        {
            attempt++;
            Stopwatch attemptSw = Stopwatch.StartNew();
            try
            {
                using HttpResponseMessage resp = await httpClient.GetAsync(url).ConfigureAwait(false);
                if (resp.IsSuccessStatusCode)
                {
                    string json = await resp.Content.ReadAsStringAsync().ConfigureAwait(false);
                    using JsonDocument doc = JsonDocument.Parse(json);
                    string? bootId = doc.RootElement.TryGetProperty("bootId", out JsonElement bootEl)
                        ? bootEl.GetString()
                        : null;
                    if (!string.IsNullOrWhiteSpace(bootId) &&
                        (string.IsNullOrWhiteSpace(oldBootIdToReject) ||
                         !string.Equals(bootId, oldBootIdToReject, StringComparison.OrdinalIgnoreCase)))
                    {
                        log($"健康检查第 {attempt} 次通过（本次 {attemptSw.ElapsedMilliseconds}ms，累计 {totalSw.ElapsedMilliseconds}ms）：bootId={bootId}");
                        return (true, bootId, null);
                    }

                    lastError = $"服务端仍在返回旧实例 bootId={bootId}";
                }
                else
                {
                    lastError = $"HTTP {(int)resp.StatusCode}";
                }
            }
            catch (Exception ex)
            {
                lastError = ex.Message;
            }

            attemptSw.Stop();
            if (!string.Equals(lastError, lastLoggedError, StringComparison.Ordinal) ||
                attemptSw.ElapsedMilliseconds >= 2000)
            {
                log($"健康检查第 {attempt} 次未通过（本次 {attemptSw.ElapsedMilliseconds}ms，累计 {totalSw.ElapsedMilliseconds}ms）：{lastError}");
                lastLoggedError = lastError;
            }

            if (watchedProcess is not null)
            {
                try
                {
                    if (watchedProcess.HasExited)
                    {
                        int exitCode = watchedProcess.ExitCode;
                        string exitedError = $"目标服务进程（PID={watchedProcess.Id}）已提前退出（ExitCode={exitCode}）；最近探活错误：{lastError}";
                        log($"[ERROR] {exitedError}");
                        return (false, null, exitedError);
                    }
                }
                catch
                {
                    // 忽略进程句柄查询异常。
                }
            }

            await Task.Delay(500).ConfigureAwait(false);
        }

        log($"健康检查超时（{timeout.TotalSeconds:F0}s，共 {attempt} 次，累计 {totalSw.ElapsedMilliseconds}ms）：{lastError}");
        return (false, null, lastError);
    }

    private static async Task RestoreSavedRuntimesAsync(
        HttpClient httpClient,
        PendingUpdatePlan plan,
        Action<string> log)
    {
        string baseUrl = plan.ServerBaseUrl.TrimEnd('/');
        foreach ((string repoId, SavedRepoRuntimeSnapshot rt) in plan.SavedRuntime)
        {
            try
            {
                string body = JsonSerializer.Serialize(new
                {
                    dispatchPaused = rt.DispatchPaused,
                    queuesPaused = rt.QueuesPaused,
                    maxConcurrency = rt.MaxConcurrency,
                    maxConcurrentTestRuns = rt.MaxConcurrentTestRuns,
                    testMaxCpuCores = rt.TestMaxCpuCores
                }, JsonOptions);
                using StringContent content = new(body, Encoding.UTF8, "application/json");
                using HttpResponseMessage resp = await httpClient
                    .PutAsync($"{baseUrl}/api/runtime?repo={Uri.EscapeDataString(repoId)}", content)
                    .ConfigureAwait(false);
                if (!resp.IsSuccessStatusCode)
                {
                    log($"[WARN] 还原仓库 {repoId} 运行态返回 HTTP {(int)resp.StatusCode}");
                }
            }
            catch (Exception ex)
            {
                log($"[WARN] 还原仓库 {repoId} 运行态失败：{ex.Message}");
            }
        }
    }

    private static async Task TryResumePausedQueuesAsync(
        HttpClient httpClient,
        string serverBaseUrl,
        List<string> pausedRepoIds,
        Action<string> log)
    {
        string baseUrl = serverBaseUrl.TrimEnd('/');
        foreach (string repoId in pausedRepoIds)
        {
            try
            {
                using StringContent content = new("{\"queuesPaused\":false,\"persist\":false}", Encoding.UTF8, "application/json");
                await httpClient
                    .PutAsync($"{baseUrl}/api/runtime?repo={Uri.EscapeDataString(repoId)}", content)
                    .ConfigureAwait(false);
            }
            catch (Exception ex)
            {
                log($"[WARN] 尝试恢复仓库 {repoId} 队列失败：{ex.Message}");
            }
        }
    }

    private static async Task EnsureServerOnlineFallbackAsync(
        HttpClient httpClient,
        PendingUpdatePlan plan,
        string userHome,
        Action<string> log)
    {
        (bool online, _, _) = await WaitForHealthyServerAsync(
            httpClient,
            plan.ServerBaseUrl,
            oldBootIdToReject: string.Empty,
            TimeSpan.FromSeconds(3),
            log).ConfigureAwait(false);
        if (online)
        {
            return;
        }

        if (!string.IsNullOrWhiteSpace(plan.GitRepoRoot))
        {
            string releaseDll = Path.Combine(
                plan.GitRepoRoot,
                "Src",
                "AgentBoard.Server",
                "bin",
                "Release",
                ServerHostCommandResolver.TARGET_FRAMEWORK_SUBDIR,
                ServerHostCommandResolver.SERVER_DLL_NAME);
            if (File.Exists(releaseDll))
            {
                log($"[WARN] 源码更新失败且旧服务不在线，尝试重新拉起：{releaseDll}");
                PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();
                ProcessStartInfo psi = new()
                {
                    FileName = ServerHostCommandResolver.DOTNET_HOST,
                    UseShellExecute = false,
                    CreateNoWindow = true
                };
                psi.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_ID);
                psi.Environment.Remove(AdapterConsts.ENV_PASEO_WORKSPACE_ID);
                psi.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_CWD);
                psi.ArgumentList.Add(releaseDll);
                psi.ArgumentList.Add("--daemon");
                psi.ArgumentList.Add("--host");
                psi.ArgumentList.Add(string.IsNullOrWhiteSpace(plan.ListenHost) ? BoardCoreConsts.DEFAULT_HOST : plan.ListenHost);
                psi.ArgumentList.Add("--port");
                psi.ArgumentList.Add(plan.ListenPort.ToString(CultureInfo.InvariantCulture));
                psi.ArgumentList.Add("--user-home");
                psi.ArgumentList.Add(userHome);
                try { Process.Start(psi); } catch { }
            }
        }
    }

    private static void PruneOldReleases(string releasesRoot, string activeReleaseDir, Action<string> log)
    {
        if (!Directory.Exists(releasesRoot))
        {
            return;
        }

        try
        {
            string fullActive = Path.GetFullPath(activeReleaseDir);
            List<DirectoryInfo> others = new DirectoryInfo(releasesRoot)
                .GetDirectories()
                .Where(d => !UserBoardConfigStore.PathsEqual(d.FullName, fullActive))
                .OrderByDescending(d => d.LastWriteTimeUtc)
                .ToList();

            foreach (DirectoryInfo stale in others.Skip(KEEP_HISTORICAL_RELEASES))
            {
                log($"清理历史版本目录：{stale.FullName}");
                TryDeleteDirectoryQuietly(stale.FullName);
            }
        }
        catch (Exception ex)
        {
            log($"[WARN] 清理历史版本目录失败（已忽略）：{ex.Message}");
        }
    }

    private static void TryKillFailedNewServer(
        Process? newServerProc,
        string? targetReleaseDir,
        string stableExePath,
        Action<string> log)
    {
        if (newServerProc is not null)
        {
            try
            {
                if (!newServerProc.HasExited)
                {
                    log($"终止启动失败的新版进程 PID={newServerProc.Id}");
                    newServerProc.Kill(entireProcessTree: false);
                    newServerProc.WaitForExit(3000);
                }
            }
            catch
            {
                // 忽略。
            }
            finally
            {
                newServerProc.Dispose();
            }

            return;
        }

        // 兜底：若未拿到进程句柄，尝试匹配路径终止非本进程的 AgentBoard.Server。
        try
        {
            foreach (Process proc in Process.GetProcessesByName("AgentBoard.Server"))
            {
                try
                {
                    if (proc.Id == Environment.ProcessId)
                    {
                        continue;
                    }

                    string? path = proc.MainModule?.FileName;
                    if (!string.IsNullOrWhiteSpace(path) &&
                        ((!string.IsNullOrWhiteSpace(targetReleaseDir) &&
                          path.StartsWith(targetReleaseDir, StringComparison.OrdinalIgnoreCase)) ||
                         UserBoardConfigStore.PathsEqual(path, stableExePath)))
                    {
                        proc.Kill(entireProcessTree: false);
                        proc.WaitForExit(2000);
                    }
                }
                catch
                {
                    // 忽略无权限或已退出的进程。
                }
                finally
                {
                    proc.Dispose();
                }
            }
        }
        catch
        {
            // 忽略。
        }
    }

    private static PendingUpdatePlan? TryLoadPlan(string planPath)
    {
        if (string.IsNullOrWhiteSpace(planPath) || !File.Exists(planPath))
        {
            return null;
        }

        try
        {
            string json = File.ReadAllText(planPath, Encoding.UTF8);
            return JsonSerializer.Deserialize<PendingUpdatePlan>(json, JsonOptions);
        }
        catch
        {
            return null;
        }
    }

    private static bool IsProcessAlive(int pid)
    {
        try
        {
            using Process proc = Process.GetProcessById(pid);
            return !proc.HasExited;
        }
        catch
        {
            return false;
        }
    }

    private static string ResolvePowerShellExecutable()
    {
        if (IsCommandOnPath("pwsh"))
        {
            return "pwsh";
        }

        return OperatingSystem.IsWindows() ? "powershell" : "pwsh";
    }

    private static bool IsCommandOnPath(string commandName)
    {
        string? pathEnv = Environment.GetEnvironmentVariable("PATH");
        if (string.IsNullOrWhiteSpace(pathEnv))
        {
            return false;
        }

        string[] extensions = OperatingSystem.IsWindows() ? [".exe", ".cmd", ".bat", ""] : [""];
        foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
        {
            foreach (string ext in extensions)
            {
                try
                {
                    if (File.Exists(Path.Combine(dir.Trim(), commandName + ext)))
                    {
                        return true;
                    }
                }
                catch
                {
                    // 忽略非法 PATH 项。
                }
            }
        }

        return false;
    }

    private static async Task<(int ExitCode, string StdOut, string StdErr)> RunCapturedProcessAsync(
        string fileName,
        IReadOnlyList<string> arguments,
        string workingDirectory,
        TimeSpan timeout)
    {
        ProcessStartInfo psi = new()
        {
            FileName = fileName,
            WorkingDirectory = Directory.Exists(workingDirectory) ? workingDirectory : AppContext.BaseDirectory,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };
        psi.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_ID);
        psi.Environment.Remove(AdapterConsts.ENV_PASEO_WORKSPACE_ID);
        psi.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_CWD);
        foreach (string arg in arguments)
        {
            psi.ArgumentList.Add(arg);
        }

        using Process proc = new() { StartInfo = psi };
        proc.Start();
        Task<string> stdoutTask = proc.StandardOutput.ReadToEndAsync();
        Task<string> stderrTask = proc.StandardError.ReadToEndAsync();

        if (timeout > TimeSpan.Zero && timeout != Timeout.InfiniteTimeSpan)
        {
            using CancellationTokenSource cts = new(timeout);
            try
            {
                await proc.WaitForExitAsync(cts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                try { proc.Kill(entireProcessTree: true); } catch { }
                return (-1, string.Empty, $"进程执行超时（>{timeout.TotalSeconds:F0}s）：{fileName}");
            }
        }
        else
        {
            await proc.WaitForExitAsync().ConfigureAwait(false);
        }

        string stdout = await stdoutTask.ConfigureAwait(false);
        string stderr = await stderrTask.ConfigureAwait(false);
        return (proc.ExitCode, stdout, stderr);
    }

    private static void CopyDirectoryRecursive(string sourceDir, string destinationDir)
    {
        Directory.CreateDirectory(destinationDir);
        foreach (string file in Directory.GetFiles(sourceDir, "*", SearchOption.TopDirectoryOnly))
        {
            File.Copy(file, Path.Combine(destinationDir, Path.GetFileName(file)), overwrite: true);
        }

        foreach (string subDir in Directory.GetDirectories(sourceDir, "*", SearchOption.TopDirectoryOnly))
        {
            CopyDirectoryRecursive(subDir, Path.Combine(destinationDir, Path.GetFileName(subDir)));
        }
    }

    private static void WriteUtf8NoBom(string path, string content)
    {
        string? dir = Path.GetDirectoryName(path);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        File.WriteAllText(path, content, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
    }

    private static void AppendUpdaterLog(string logPath, string message)
    {
        try
        {
            string line = $"[{DateTimeOffset.UtcNow:yyyy-MM-dd HH:mm:ss.fff} UTC] {message}{Environment.NewLine}";
            File.AppendAllText(logPath, line, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
        }
        catch
        {
            // 写日志失败不阻断更新流程。
        }
    }

    private static void TryDeleteFileQuietly(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return;
        }

        try
        {
            if (File.Exists(path))
            {
                File.Delete(path);
            }
        }
        catch
        {
            // 忽略。
        }
    }

    private static void TryDeleteDirectoryQuietly(string? path)
    {
        if (string.IsNullOrWhiteSpace(path))
        {
            return;
        }

        try
        {
            if (Directory.Exists(path))
            {
                Directory.Delete(path, recursive: true);
            }
        }
        catch
        {
            // 忽略。
        }
    }
}
