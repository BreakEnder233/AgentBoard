using System.Diagnostics;
using System.Globalization;
using System.IO.Compression;
using System.Net.Http.Headers;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Protocol;

namespace AgentBoard.Server.Services;

/// <summary>
/// AgentBoard 自动更新核心引擎：负责本地安装形态探测、手动检查更新（ReleaseBundle / GitSource）、
/// 流式下载与 SHA256 校验解压、脱壳热更新器启动与结果管理。
/// 严格遵循手动触发原则：构造与状态查询不发任何外网请求或 git fetch。
/// </summary>
public sealed class UpdateService
{
    public const string HTTP_CLIENT_NAME = "AgentBoard.Updater";
    public const string USER_AGENT = "AgentBoard-Updater";
    public const string LAST_RESULT_FILE_NAME = "last-result.json";
    public const string PENDING_PLAN_FILE_NAME = "pending-update.json";
    public const string STAGING_SUBDIR = "staging";
    public const string RUNNER_SUBDIR = "runner";
    public const string RELEASES_SUBDIR = "releases";
    public const string CURRENT_SUBDIR = "current";
    public const string SHUTDOWN_TOKEN_HEADER = "X-AgentBoard-Update-Token";

    private static readonly TimeSpan CheckHttpTimeout = TimeSpan.FromSeconds(20);
    private static readonly TimeSpan GitLocalTimeout = TimeSpan.FromSeconds(5);
    private static readonly TimeSpan GitRemoteTimeout = TimeSpan.FromSeconds(120);
    private static readonly TimeSpan UpdateLockTtl = TimeSpan.FromMinutes(10);
    private static readonly TimeSpan LocalGitCacheTtl = TimeSpan.FromSeconds(5);
    private static readonly TimeSpan ProgressNotifyInterval = TimeSpan.FromMilliseconds(250);

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        WriteIndented = true,
        Converters = { new JsonStringEnumConverter() }
    };

    private readonly UserBoardConfigStore _userConfigStore;
    private readonly BoardRepositoryManager _repoManager;
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IProcessRunner _processRunner;
    private readonly BoardChangeNotifier _notifier;
    private readonly ILogger<UpdateService> _logger;
    private readonly ServerHostInvocation _hostInvocation;

    private readonly Lock _stateLock = new();
    private readonly string _currentVersion;
    private string _currentCommit;
    private readonly DateTimeOffset? _builtAtUtc;
    private readonly string _installDirectory;

    private string? _gitBranch;
    private string? _gitUpstream;
    private DateTimeOffset _lastLocalGitProbeUtc = DateTimeOffset.MinValue;

    private Enum_UpdateOperationState _state = Enum_UpdateOperationState.Idle;
    private string _stageMessage = string.Empty;
    private double? _progressPercent;
    private long _downloadedBytes;
    private long? _totalBytes;
    private double? _bytesPerSecond;
    private string? _targetVersion;
    private string? _errorMessage;

    private UpdateCheckResult? _lastCheck;
    private UpdateManifest? _lastManifest;
    private string? _lastResolvedDownloadUrl;
    private CancellationTokenSource? _activeOperationCts;

    public UpdateService(
        UserBoardConfigStore userConfigStore,
        BoardRepositoryManager repoManager,
        IHttpClientFactory httpClientFactory,
        IProcessRunner processRunner,
        BoardChangeNotifier notifier,
        ILogger<UpdateService> logger,
        ServerHostInvocation? hostInvocationOverride = null)
    {
        _userConfigStore = userConfigStore;
        _repoManager = repoManager;
        _httpClientFactory = httpClientFactory;
        _processRunner = processRunner;
        _notifier = notifier;
        _logger = logger;

        BootId = Guid.NewGuid().ToString("N");
        _hostInvocation = hostInvocationOverride ?? ServerHostCommandResolver.ResolveCurrent(_userConfigStore.UserHomeDirectory);
        InstallMode = _hostInvocation.InstallMode;
        _installDirectory = _hostInvocation.InstallRootDirectory;

        (_currentVersion, _currentCommit, _builtAtUtc) = ProbeLocalBuildMetadata(InstallMode, _installDirectory);

        // 启动时仅执行本地只读探测与旧临时脱壳/.old-runtime 目录清理，绝不发起任何外网请求或 git fetch。
        TryCleanupStaleRunners(_userConfigStore.UpdatesDirectory);
        CleanupStaleOldRuntimeDirectories(Path.Combine(_installDirectory, ServerHostCommandResolver.OLD_RUNTIME_DIR_NAME), TimeSpan.FromDays(3));
        CleanupStaleOldRuntimeDirectories(Path.Combine(_installDirectory, "Src", "AgentBoard.Server", "bin", "Release", ServerHostCommandResolver.OLD_RUNTIME_DIR_NAME), TimeSpan.FromDays(3));
        CleanupStaleOldRuntimeDirectories(Path.Combine(_userConfigStore.UserHomeDirectory, "old-runtime"), TimeSpan.FromDays(3));
        if (InstallMode == Enum_UpdateInstallMode.GitSource)
        {
            TryRefreshLocalGitMetadata(force: true);
        }
    }

    public string BootId { get; }
    public Enum_UpdateInstallMode InstallMode { get; }

    /// <summary>
    /// 返回当前纯本地内存/磁盘更新状态（绝对不发任何外网请求或 git fetch）。
    /// </summary>
    public UpdateStatusPayload GetStatus()
    {
        UserBoardConfig userConfig = _userConfigStore.Load();
        string configuredFeedUrl = userConfig.UpdateFeedUrl ?? string.Empty;
        string effectiveFeedUrl;
        try
        {
            effectiveFeedUrl = ResolveEffectiveManifestUrl(configuredFeedUrl);
        }
        catch
        {
            effectiveFeedUrl = UserConfigConsts.DEFAULT_UPDATE_FEED_URL;
        }

        if (InstallMode == Enum_UpdateInstallMode.GitSource)
        {
            TryRefreshLocalGitMetadata(force: false);
        }

        IReadOnlyList<BoardRepositoryContext> loadedContexts = _repoManager.GetAllLoadedContexts();
        int activeMergeCount = loadedContexts.Count(c => c.RuntimeController.ActiveMergeTaskId.HasValue);
        int activeTestCount = loadedContexts.Sum(c => c.TestQueueService.ActiveCount);
        LastUpdateResult? lastResult = ReadLastResult(_userConfigStore.UserHomeDirectory);

        lock (_stateLock)
        {
            return new UpdateStatusPayload
            {
                BootId = BootId,
                InstallMode = InstallMode,
                CurrentVersion = _currentVersion,
                CurrentCommit = _currentCommit,
                BuiltAtUtc = _builtAtUtc,
                InstallDirectory = _installDirectory,
                DefaultFeedUrl = UserConfigConsts.DEFAULT_UPDATE_FEED_URL,
                ConfiguredFeedUrl = configuredFeedUrl,
                EffectiveFeedUrl = effectiveFeedUrl,
                GitBranch = InstallMode == Enum_UpdateInstallMode.GitSource ? _gitBranch : null,
                GitUpstream = InstallMode == Enum_UpdateInstallMode.GitSource ? _gitUpstream : null,
                LastCheck = CloneCheckResult(_lastCheck),
                State = _state,
                StageMessage = _stageMessage,
                ProgressPercent = _progressPercent,
                DownloadedBytes = _downloadedBytes,
                TotalBytes = _totalBytes,
                BytesPerSecond = _bytesPerSecond,
                TargetVersion = _targetVersion,
                ErrorMessage = _errorMessage,
                ActiveMergeCount = activeMergeCount,
                ActiveTestCount = activeTestCount,
                LastResult = lastResult
            };
        }
    }

    /// <summary>
    /// 手动触发检查更新并返回最新状态快照。
    /// </summary>
    public async Task<UpdateStatusPayload> CheckForUpdatesAsync(CancellationToken cancellationToken = default)
    {
        CancellationTokenSource opCts;
        lock (_stateLock)
        {
            EnsureNoActiveOperationLocked();
            opCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            _activeOperationCts = opCts;
            _state = Enum_UpdateOperationState.Checking;
            _stageMessage = InstallMode == Enum_UpdateInstallMode.GitSource
                ? "正在检查 Git 上游更新..."
                : "正在检查新版本发布信息...";
            _progressPercent = null;
            _downloadedBytes = 0;
            _totalBytes = null;
            _bytesPerSecond = null;
            _targetVersion = null;
            _errorMessage = null;
        }

        _notifier.NotifyChanged("update_status_changed");

        try
        {
            UpdateCheckResult result;
            if (InstallMode == Enum_UpdateInstallMode.ReleaseBundle)
            {
                result = await CheckReleaseBundleAsync(opCts.Token).ConfigureAwait(false);
            }
            else
            {
                result = await CheckGitSourceAsync(opCts.Token).ConfigureAwait(false);
            }

            lock (_stateLock)
            {
                _lastCheck = result;
                _state = Enum_UpdateOperationState.Idle;
                _stageMessage = result.HasUpdate
                    ? $"发现新版本：{result.LatestVersion}"
                    : "当前已是最新版本。";
                _errorMessage = null;
            }
        }
        catch (OperationCanceledException) when (opCts.IsCancellationRequested)
        {
            lock (_stateLock)
            {
                _state = Enum_UpdateOperationState.Idle;
                _stageMessage = "已取消检查更新。";
                _errorMessage = null;
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "检查更新失败（Mode={InstallMode}）", InstallMode);
            lock (_stateLock)
            {
                _state = Enum_UpdateOperationState.Failed;
                _errorMessage = ex.Message;
                _stageMessage = $"检查更新失败：{ex.Message}";
            }
        }
        finally
        {
            lock (_stateLock)
            {
                if (ReferenceEquals(_activeOperationCts, opCts))
                {
                    _activeOperationCts = null;
                }
            }

            opCts.Dispose();
            _notifier.NotifyChanged("update_status_changed");
        }

        return GetStatus();
    }

    /// <summary>
    /// 启动后台异步更新准备与脱壳热切换流程，立即返回当前状态快照。
    /// </summary>
    public UpdateStatusPayload StartApplyUpdate(bool forceDuringMerge = false)
    {
        UpdateCheckResult checkSnapshot;
        UpdateManifest? manifestSnapshot;
        string? downloadUrlSnapshot;
        CancellationTokenSource opCts;

        lock (_stateLock)
        {
            EnsureNoActiveOperationLocked();
            if (_lastCheck is null)
            {
                throw new InvalidOperationException("请先执行一次检查更新，再应用更新。");
            }

            if (!_lastCheck.HasUpdate)
            {
                throw new InvalidOperationException("当前已是最新版本，无需更新。");
            }

            if (!_lastCheck.CanApply)
            {
                throw new InvalidOperationException(_lastCheck.BlockedReason ?? "当前环境不满足自动更新条件。");
            }

            if (InstallMode == Enum_UpdateInstallMode.ReleaseBundle &&
                (_lastManifest is null || string.IsNullOrWhiteSpace(_lastResolvedDownloadUrl)))
            {
                throw new InvalidOperationException("缺少有效的发布清单信息，请重新检查更新。");
            }

            checkSnapshot = CloneCheckResult(_lastCheck)!;
            manifestSnapshot = _lastManifest;
            downloadUrlSnapshot = _lastResolvedDownloadUrl;

            opCts = new CancellationTokenSource();
            _activeOperationCts = opCts;
            _targetVersion = checkSnapshot.LatestVersion;
            _errorMessage = null;
            _downloadedBytes = 0;
            _bytesPerSecond = null;

            if (InstallMode == Enum_UpdateInstallMode.ReleaseBundle)
            {
                _state = Enum_UpdateOperationState.Downloading;
                _stageMessage = $"正在下载 v{checkSnapshot.LatestVersion} 安装包...";
                _progressPercent = 0;
                _totalBytes = checkSnapshot.AssetSizeBytes;
            }
            else
            {
                _state = Enum_UpdateOperationState.Pulling;
                _stageMessage = "正在拉取 Git 上游最新提交...";
                _progressPercent = null;
                _totalBytes = null;
            }
        }

        // 启动新一轮更新时立即清除历史 last-result.json，避免切换完成后前端抢先读到上一次陈旧结果。
        DeleteLastResult(_userConfigStore.UserHomeDirectory);
        _notifier.NotifyChanged("update_status_changed");

        _ = Task.Run(
            () => ExecuteApplyBackgroundAsync(forceDuringMerge, checkSnapshot, manifestSnapshot, downloadUrlSnapshot, opCts),
            CancellationToken.None);

        return GetStatus();
    }

    /// <summary>
    /// 取消尚未进入 Switching 阶段的检查/下载/准备任务。
    /// </summary>
    public UpdateStatusPayload CancelUpdate()
    {
        CancellationTokenSource? toCancel = null;
        lock (_stateLock)
        {
            if (_state == Enum_UpdateOperationState.Switching)
            {
                throw new InvalidOperationException("更新已进入脱壳切换阶段，无法取消。");
            }

            if (_activeOperationCts is not null)
            {
                toCancel = _activeOperationCts;
                _stageMessage = "正在取消更新...";
            }
        }

        if (toCancel is not null)
        {
            try
            {
                toCancel.Cancel();
            }
            catch (ObjectDisposedException)
            {
                // 任务刚刚结束，忽略。
            }

            _notifier.NotifyChanged("update_status_changed");
        }

        return GetStatus();
    }

    /// <summary>
    /// 删除最近一次更新结果记录（&lt;UserHome&gt;/updates/last-result.json）。
    /// </summary>
    public UpdateStatusPayload DismissLastResult()
    {
        DeleteLastResult(_userConfigStore.UserHomeDirectory);
        _notifier.NotifyChanged("update_status_changed");
        return GetStatus();
    }

    /// <summary>
    /// 流式下载 ReleaseBundle zip、校验 SHA256 并防 Zip-Slip 解压到目标版本目录。
    /// </summary>
    public async Task<(string TargetReleaseDirectory, string StagingDirectory)> DownloadAndStageReleaseAsync(
        UpdateManifest manifest,
        string downloadUrl,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(manifest);
        if (string.IsNullOrWhiteSpace(manifest.Version))
        {
            throw new ArgumentException("发布清单缺少 version 字段。", nameof(manifest));
        }

        if (string.IsNullOrWhiteSpace(manifest.Sha256))
        {
            throw new ArgumentException("发布清单缺少 sha256 字段。", nameof(manifest));
        }

        ValidateHttpOrHttpsUri(downloadUrl, nameof(downloadUrl));

        string normalizedVersion = NormalizeVersionDisplay(manifest.Version);
        string safeVersionFolder = SanitizePathSegment(normalizedVersion);
        string stagingDir = Path.Combine(_userConfigStore.UpdatesDirectory, STAGING_SUBDIR, safeVersionFolder);
        string packagePath = Path.Combine(stagingDir, "package.zip");
        string targetReleaseDir = Path.Combine(_userConfigStore.AppDirectory, RELEASES_SUBDIR, $"v{safeVersionFolder}");

        TryDeleteDirectoryQuietly(stagingDir);
        Directory.CreateDirectory(stagingDir);

        UpdateOperationProgress(
            Enum_UpdateOperationState.Downloading,
            $"正在下载 v{normalizedVersion} 安装包...",
            progressPercent: 0,
            downloadedBytes: 0,
            totalBytes: manifest.SizeBytes,
            bytesPerSecond: null,
            targetVersion: normalizedVersion);

        try
        {
            HttpClient client = CreateUpdaterHttpClient();
            using HttpRequestMessage request = new(HttpMethod.Get, downloadUrl);
            request.Headers.UserAgent.Clear();
            request.Headers.UserAgent.ParseAdd(USER_AGENT);

            using HttpResponseMessage response = await client
                .SendAsync(request, HttpCompletionOption.ResponseHeadersRead, cancellationToken)
                .ConfigureAwait(false);
            response.EnsureSuccessStatusCode();

            long? totalBytes = response.Content.Headers.ContentLength ?? manifest.SizeBytes;
            long downloaded = 0;
            Stopwatch sw = Stopwatch.StartNew();
            DateTimeOffset lastNotify = DateTimeOffset.MinValue;

            await using (Stream sourceStream = await response.Content.ReadAsStreamAsync(cancellationToken).ConfigureAwait(false))
            await using (FileStream targetStream = new(
                packagePath,
                FileMode.Create,
                FileAccess.Write,
                FileShare.None,
                bufferSize: 81920,
                useAsync: true))
            {
                byte[] buffer = new byte[81920];
                while (true)
                {
                    int read = await sourceStream.ReadAsync(buffer, cancellationToken).ConfigureAwait(false);
                    if (read <= 0)
                    {
                        break;
                    }

                    await targetStream.WriteAsync(buffer.AsMemory(0, read), cancellationToken).ConfigureAwait(false);
                    downloaded += read;

                    DateTimeOffset now = DateTimeOffset.UtcNow;
                    if (now - lastNotify >= ProgressNotifyInterval)
                    {
                        lastNotify = now;
                        double elapsedSec = Math.Max(0.05, sw.Elapsed.TotalSeconds);
                        double speed = downloaded / elapsedSec;
                        double? pct = totalBytes is > 0
                            ? Math.Clamp(downloaded * 100.0 / totalBytes.Value, 0.0, 100.0)
                            : null;

                        UpdateOperationProgress(
                            Enum_UpdateOperationState.Downloading,
                            $"正在下载 v{normalizedVersion} 安装包...",
                            progressPercent: pct,
                            downloadedBytes: downloaded,
                            totalBytes: totalBytes,
                            bytesPerSecond: speed,
                            targetVersion: normalizedVersion);
                    }
                }
            }

            double finalElapsed = Math.Max(0.05, sw.Elapsed.TotalSeconds);
            UpdateOperationProgress(
                Enum_UpdateOperationState.Verifying,
                "正在校验安装包 SHA256...",
                progressPercent: 100,
                downloadedBytes: downloaded,
                totalBytes: totalBytes ?? downloaded,
                bytesPerSecond: downloaded / finalElapsed,
                targetVersion: normalizedVersion);

            string actualSha256 = await ComputeFileSha256HexAsync(packagePath, cancellationToken).ConfigureAwait(false);
            string expectedSha256 = manifest.Sha256.Trim().ToLowerInvariant();
            if (!string.Equals(actualSha256, expectedSha256, StringComparison.OrdinalIgnoreCase))
            {
                TryDeleteFileQuietly(packagePath);
                TryDeleteDirectoryQuietly(stagingDir);
                throw new InvalidOperationException($"安装包 SHA256 校验失败：期望 {expectedSha256}，实际 {actualSha256}。");
            }

            cancellationToken.ThrowIfCancellationRequested();

            UpdateOperationProgress(
                Enum_UpdateOperationState.Extracting,
                $"正在解压 v{normalizedVersion} 程序文件...",
                progressPercent: 100,
                downloadedBytes: downloaded,
                totalBytes: totalBytes ?? downloaded,
                bytesPerSecond: null,
                targetVersion: normalizedVersion);

            ExtractZipSafely(packagePath, targetReleaseDir, cancellationToken);
            return (targetReleaseDir, stagingDir);
        }
        catch
        {
            TryDeleteFileQuietly(packagePath);
            TryDeleteDirectoryQuietly(stagingDir);
            throw;
        }
    }

    /// <summary>
    /// 语义化版本对比（支持 v 前缀、预发布版本 &lt; 同主版本正式版、忽略 +metadata）。
    /// </summary>
    public static int CompareVersions(string a, string b)
    {
        SemVerParts left = ParseSemVer(a);
        SemVerParts right = ParseSemVer(b);

        int maxCoreLen = Math.Max(left.Core.Length, right.Core.Length);
        for (int i = 0; i < maxCoreLen; i++)
        {
            int l = i < left.Core.Length ? left.Core[i] : 0;
            int r = i < right.Core.Length ? right.Core[i] : 0;
            if (l != r)
            {
                return l.CompareTo(r);
            }
        }

        bool leftHasPre = left.PreRelease.Length > 0;
        bool rightHasPre = right.PreRelease.Length > 0;
        if (!leftHasPre && !rightHasPre)
        {
            return 0;
        }

        if (leftHasPre && !rightHasPre)
        {
            return -1;
        }

        if (!leftHasPre && rightHasPre)
        {
            return 1;
        }

        int minPreLen = Math.Min(left.PreRelease.Length, right.PreRelease.Length);
        for (int i = 0; i < minPreLen; i++)
        {
            string lToken = left.PreRelease[i];
            string rToken = right.PreRelease[i];
            bool lNum = long.TryParse(lToken, NumberStyles.None, CultureInfo.InvariantCulture, out long lVal);
            bool rNum = long.TryParse(rToken, NumberStyles.None, CultureInfo.InvariantCulture, out long rVal);

            if (lNum && rNum)
            {
                if (lVal != rVal)
                {
                    return lVal.CompareTo(rVal);
                }
            }
            else if (lNum != rNum)
            {
                return lNum ? -1 : 1;
            }
            else
            {
                int cmp = string.CompareOrdinal(lToken, rToken);
                if (cmp != 0)
                {
                    return cmp;
                }
            }
        }

        return left.PreRelease.Length.CompareTo(right.PreRelease.Length);
    }

    /// <summary>
    /// 解析生效的 manifest URL 与（可选）安装包 downloadUrl：
    /// 支持自定义 .json URL、目录前缀自动补 /manifest.json、相对路径解析、GitHub 代理前缀自动重写及严格 http/https 协议校验。
    /// </summary>
    public static ResolvedUpdateUrls ResolveUpdateUrls(string? configuredFeedUrl, string? rawDownloadUrl = null)
    {
        string manifestUrl = ResolveEffectiveManifestUrl(configuredFeedUrl);
        if (string.IsNullOrWhiteSpace(rawDownloadUrl))
        {
            return new ResolvedUpdateUrls(manifestUrl, null);
        }

        string trimmedDownload = rawDownloadUrl.Trim();
        string resolvedDownload;

        if (Uri.TryCreate(trimmedDownload, UriKind.Absolute, out Uri? absDownloadUri))
        {
            ValidateHttpOrHttpsUri(absDownloadUri, nameof(rawDownloadUrl));
            resolvedDownload = trimmedDownload;
        }
        else
        {
            if (trimmedDownload.StartsWith("\\\\", StringComparison.Ordinal) ||
                trimmedDownload.Contains("://", StringComparison.Ordinal))
            {
                throw new ArgumentException($"下载地址格式非法：{trimmedDownload}", nameof(rawDownloadUrl));
            }

            Uri manifestUri = new(manifestUrl, UriKind.Absolute);
            if (!Uri.TryCreate(manifestUri, trimmedDownload, out Uri? combinedUri))
            {
                throw new ArgumentException($"无法基于清单地址解析相对下载地址：{trimmedDownload}", nameof(rawDownloadUrl));
            }

            ValidateHttpOrHttpsUri(combinedUri, nameof(rawDownloadUrl));
            resolvedDownload = combinedUri.AbsoluteUri;
        }

        // 若自定义更新源包含 GitHub 代理前缀（如 https://ghfast.top/https://github.com/...），
        // 且清单中的 downloadUrl 指向 https://github.com/...，自动补齐相同代理前缀。
        if (!string.IsNullOrWhiteSpace(configuredFeedUrl))
        {
            const string githubOriginPrefix = "https://github.com/";
            int githubIndex = manifestUrl.IndexOf(githubOriginPrefix, 1, StringComparison.OrdinalIgnoreCase);
            if (githubIndex > 0)
            {
                string proxyPrefix = manifestUrl[..githubIndex];
                if (resolvedDownload.StartsWith(githubOriginPrefix, StringComparison.OrdinalIgnoreCase) &&
                    !resolvedDownload.StartsWith(proxyPrefix, StringComparison.OrdinalIgnoreCase))
                {
                    resolvedDownload = proxyPrefix + resolvedDownload;
                }
            }
        }

        ValidateHttpOrHttpsUri(resolvedDownload, nameof(rawDownloadUrl));
        return new ResolvedUpdateUrls(manifestUrl, resolvedDownload);
    }

    public static string ResolveEffectiveManifestUrl(string? configuredFeedUrl)
    {
        if (string.IsNullOrWhiteSpace(configuredFeedUrl))
        {
            return UserConfigConsts.DEFAULT_UPDATE_FEED_URL;
        }

        string trimmed = configuredFeedUrl.Trim();
        Uri feedUri = ValidateHttpOrHttpsUri(trimmed, nameof(configuredFeedUrl));

        if (feedUri.AbsolutePath.EndsWith(".json", StringComparison.OrdinalIgnoreCase))
        {
            return trimmed;
        }

        int queryOrFragmentIndex = trimmed.IndexOfAny(['?', '#']);
        string basePart = queryOrFragmentIndex >= 0 ? trimmed[..queryOrFragmentIndex] : trimmed;
        string suffix = queryOrFragmentIndex >= 0 ? trimmed[queryOrFragmentIndex..] : string.Empty;
        string normalized = $"{basePart.TrimEnd('/')}/manifest.json{suffix}";
        ValidateHttpOrHttpsUri(normalized, nameof(configuredFeedUrl));
        return normalized;
    }

    public static string GetLastResultFilePath(string userHomeDirectory)
    {
        return Path.Combine(
            UserBoardConfigStore.ResolveUserHomeDirectory(userHomeDirectory),
            UserConfigConsts.UPDATES_SUBDIR,
            LAST_RESULT_FILE_NAME);
    }

    public static LastUpdateResult? ReadLastResult(string userHomeDirectory)
    {
        string path = GetLastResultFilePath(userHomeDirectory);
        if (!File.Exists(path))
        {
            return null;
        }

        try
        {
            string json = File.ReadAllText(path, Encoding.UTF8);
            if (string.IsNullOrWhiteSpace(json))
            {
                return null;
            }

            return JsonSerializer.Deserialize<LastUpdateResult>(json, JsonOptions);
        }
        catch
        {
            return null;
        }
    }

    public static void WriteLastResult(string userHomeDirectory, LastUpdateResult result)
    {
        ArgumentNullException.ThrowIfNull(result);
        string path = GetLastResultFilePath(userHomeDirectory);
        string? dir = Path.GetDirectoryName(path);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        string tempPath = $"{path}.{Guid.NewGuid():N}.tmp";
        string json = JsonSerializer.Serialize(result, JsonOptions);
        try
        {
            File.WriteAllText(tempPath, json, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            File.Move(tempPath, path, overwrite: true);
        }
        finally
        {
            TryDeleteFileQuietly(tempPath);
        }
    }

    public static bool DeleteLastResult(string userHomeDirectory)
    {
        string path = GetLastResultFilePath(userHomeDirectory);
        if (!File.Exists(path))
        {
            return false;
        }

        try
        {
            File.Delete(path);
            return true;
        }
        catch
        {
            return false;
        }
    }

    private async Task<UpdateCheckResult> CheckReleaseBundleAsync(CancellationToken cancellationToken)
    {
        UserBoardConfig userConfig = _userConfigStore.Load();
        string configuredFeedUrl = userConfig.UpdateFeedUrl ?? string.Empty;
        string manifestUrl = ResolveEffectiveManifestUrl(configuredFeedUrl);

        HttpClient client = CreateUpdaterHttpClient();
        using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(CheckHttpTimeout);

        using HttpRequestMessage request = new(HttpMethod.Get, manifestUrl);
        request.Headers.UserAgent.Clear();
        request.Headers.UserAgent.ParseAdd(USER_AGENT);
        request.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        using HttpResponseMessage response = await client.SendAsync(request, timeoutCts.Token).ConfigureAwait(false);
        response.EnsureSuccessStatusCode();

        string body = await response.Content.ReadAsStringAsync(timeoutCts.Token).ConfigureAwait(false);
        UpdateManifest? manifest = JsonSerializer.Deserialize<UpdateManifest>(body, JsonOptions);
        if (manifest is null || string.IsNullOrWhiteSpace(manifest.Version))
        {
            throw new InvalidOperationException("更新清单格式无效：缺少 version 字段。");
        }

        if (string.IsNullOrWhiteSpace(manifest.DownloadUrl))
        {
            throw new InvalidOperationException("更新清单格式无效：缺少 downloadUrl 字段。");
        }

        if (string.IsNullOrWhiteSpace(manifest.Sha256))
        {
            throw new InvalidOperationException("更新清单格式无效：缺少 sha256 字段。");
        }

        ResolvedUpdateUrls resolved = ResolveUpdateUrls(configuredFeedUrl, manifest.DownloadUrl);
        string latestVersion = NormalizeVersionDisplay(manifest.Version);
        bool hasUpdate = CompareVersions(latestVersion, _currentVersion) > 0;

        lock (_stateLock)
        {
            _lastManifest = manifest;
            _lastResolvedDownloadUrl = resolved.DownloadUrl;
        }

        return new UpdateCheckResult
        {
            CheckedAtUtc = DateTimeOffset.UtcNow,
            HasUpdate = hasUpdate,
            CanApply = hasUpdate,
            BlockedReason = null,
            CurrentVersion = _currentVersion,
            LatestVersion = latestVersion,
            LatestCommit = string.IsNullOrWhiteSpace(manifest.Commit) ? null : manifest.Commit.Trim(),
            PublishedAtUtc = manifest.BuiltAtUtc,
            ReleaseNotes = manifest.ReleaseNotes ?? string.Empty,
            AssetSizeBytes = manifest.SizeBytes,
            BehindCount = 0,
            AheadCount = 0,
            DirtyFileCount = 0,
            GitBranch = null,
            GitUpstream = null
        };
    }

    private async Task<UpdateCheckResult> CheckGitSourceAsync(CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(_installDirectory) || !HasGitMarker(_installDirectory))
        {
            throw new InvalidOperationException($"未检测到有效的 Git 源码仓库目录：{_installDirectory}");
        }

        CommandExecutionResult branchRes = await _processRunner
            .RunAsync("git", ["rev-parse", "--abbrev-ref", "HEAD"], _installDirectory, GitLocalTimeout, cancellationToken)
            .ConfigureAwait(false);
        string branch = branchRes.Succeeded ? branchRes.StandardOutput.Trim() : string.Empty;

        lock (_stateLock)
        {
            _gitBranch = string.IsNullOrWhiteSpace(branch) ? null : branch;
            _lastLocalGitProbeUtc = DateTimeOffset.UtcNow;
        }

        if (!branchRes.Succeeded || string.IsNullOrWhiteSpace(branch) || string.Equals(branch, "HEAD", StringComparison.Ordinal))
        {
            lock (_stateLock)
            {
                _gitUpstream = null;
            }

            return new UpdateCheckResult
            {
                CheckedAtUtc = DateTimeOffset.UtcNow,
                HasUpdate = false,
                CanApply = false,
                BlockedReason = "当前处于游离 HEAD 状态，无法自动更新",
                CurrentVersion = _currentVersion,
                LatestVersion = _currentVersion,
                GitBranch = string.IsNullOrWhiteSpace(branch) ? null : branch,
                GitUpstream = null
            };
        }

        CommandExecutionResult upstreamRes = await _processRunner
            .RunAsync("git", ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"], _installDirectory, GitLocalTimeout, cancellationToken)
            .ConfigureAwait(false);
        string upstream = upstreamRes.Succeeded ? upstreamRes.StandardOutput.Trim() : string.Empty;

        lock (_stateLock)
        {
            _gitUpstream = string.IsNullOrWhiteSpace(upstream) ? null : upstream;
            _lastLocalGitProbeUtc = DateTimeOffset.UtcNow;
        }

        if (!upstreamRes.Succeeded || string.IsNullOrWhiteSpace(upstream))
        {
            return new UpdateCheckResult
            {
                CheckedAtUtc = DateTimeOffset.UtcNow,
                HasUpdate = false,
                CanApply = false,
                BlockedReason = "当前分支未配置远端上游追踪分支",
                CurrentVersion = _currentVersion,
                LatestVersion = _currentVersion,
                GitBranch = branch,
                GitUpstream = null
            };
        }

        // 解析当前分支上游所属 remote 名，仅拉取对应远端，严格固定跟踪当前检出分支的上游。
        string remoteName = await ResolveBranchRemoteNameAsync(_installDirectory, branch, upstream, cancellationToken)
            .ConfigureAwait(false);
        CommandExecutionResult fetchRes = await _processRunner
            .RunAsync("git", ["fetch", remoteName], _installDirectory, GitRemoteTimeout, cancellationToken)
            .ConfigureAwait(false);
        if (!fetchRes.Succeeded)
        {
            string err = string.IsNullOrWhiteSpace(fetchRes.StandardError)
                ? fetchRes.StandardOutput.Trim()
                : fetchRes.StandardError.Trim();
            throw new InvalidOperationException($"执行 git fetch {remoteName} 失败：{err}");
        }

        CommandExecutionResult revListRes = await _processRunner
            .RunAsync("git", ["rev-list", "--left-right", "--count", "HEAD...@{u}"], _installDirectory, GitLocalTimeout, cancellationToken)
            .ConfigureAwait(false);
        if (!revListRes.Succeeded)
        {
            throw new InvalidOperationException($"对比本地与上游提交失败：{revListRes.StandardError.Trim()}");
        }

        (int aheadCount, int behindCount) = ParseAheadBehindCount(revListRes.StandardOutput);

        CommandExecutionResult statusRes = await _processRunner
            .RunAsync("git", ["status", "--porcelain"], _installDirectory, GitLocalTimeout, cancellationToken)
            .ConfigureAwait(false);
        int dirtyFileCount = CountNonEmptyLines(statusRes.StandardOutput);

        CommandExecutionResult headShortRes = await _processRunner
            .RunAsync("git", ["rev-parse", "--short", "HEAD"], _installDirectory, GitLocalTimeout, cancellationToken)
            .ConfigureAwait(false);
        if (headShortRes.Succeeded && !string.IsNullOrWhiteSpace(headShortRes.StandardOutput))
        {
            lock (_stateLock)
            {
                _currentCommit = headShortRes.StandardOutput.Trim();
            }
        }

        CommandExecutionResult upstreamShortRes = await _processRunner
            .RunAsync("git", ["rev-parse", "--short", "@{u}"], _installDirectory, GitLocalTimeout, cancellationToken)
            .ConfigureAwait(false);
        string? latestCommit = upstreamShortRes.Succeeded && !string.IsNullOrWhiteSpace(upstreamShortRes.StandardOutput)
            ? upstreamShortRes.StandardOutput.Trim()
            : null;

        string releaseNotes = string.Empty;
        if (behindCount > 0)
        {
            CommandExecutionResult logRes = await _processRunner
                .RunAsync("git", ["log", "--format=%h %s", "HEAD..@{u}", "-n", "30"], _installDirectory, GitLocalTimeout, cancellationToken)
                .ConfigureAwait(false);
            if (logRes.Succeeded)
            {
                releaseNotes = logRes.StandardOutput.Trim();
            }
        }

        bool hasUpdate = behindCount > 0;
        bool canApply;
        string? blockedReason = null;
        if (!hasUpdate)
        {
            canApply = false;
        }
        else if (dirtyFileCount > 0)
        {
            canApply = false;
            blockedReason = $"检测到 {dirtyFileCount} 个未提交本地改动，请先提交或暂存后再更新。";
        }
        else if (aheadCount > 0)
        {
            canApply = false;
            blockedReason = $"本地分支领先上游 {aheadCount} 个提交且存在分叉，请先手动合并/变基。";
        }
        else
        {
            canApply = true;
        }

        string latestVersion = hasUpdate && !string.IsNullOrWhiteSpace(latestCommit)
            ? $"{_currentVersion} ({latestCommit})"
            : _currentVersion;

        return new UpdateCheckResult
        {
            CheckedAtUtc = DateTimeOffset.UtcNow,
            HasUpdate = hasUpdate,
            CanApply = canApply,
            BlockedReason = blockedReason,
            CurrentVersion = _currentVersion,
            LatestVersion = latestVersion,
            LatestCommit = latestCommit,
            PublishedAtUtc = null,
            ReleaseNotes = releaseNotes,
            AssetSizeBytes = null,
            BehindCount = behindCount,
            AheadCount = aheadCount,
            DirtyFileCount = dirtyFileCount,
            GitBranch = branch,
            GitUpstream = upstream
        };
    }

    private async Task ExecuteApplyBackgroundAsync(
        bool forceDuringMerge,
        UpdateCheckResult checkSnapshot,
        UpdateManifest? manifestSnapshot,
        string? downloadUrlSnapshot,
        CancellationTokenSource opCts)
    {
        string? lockTokenWritten = null;
        string? runnerDirCreated = null;
        string? stagingDirCreated = null;

        try
        {
            if (InstallMode == Enum_UpdateInstallMode.ReleaseBundle)
            {
                (string targetReleaseDir, string stagingDir) = await DownloadAndStageReleaseAsync(
                    manifestSnapshot!,
                    downloadUrlSnapshot!,
                    opCts.Token).ConfigureAwait(false);
                stagingDirCreated = stagingDir;

                opCts.Token.ThrowIfCancellationRequested();

                string exeName = OperatingSystem.IsWindows()
                    ? ServerHostCommandResolver.SERVER_EXE_NAME_WINDOWS
                    : ServerHostCommandResolver.SERVER_EXE_NAME_UNIX;
                string newServerExe = Path.Combine(targetReleaseDir, ServerHostCommandResolver.SERVER_SUBDIR, exeName);
                if (!File.Exists(newServerExe))
                {
                    throw new FileNotFoundException($"解压后的安装包中未找到新版服务可执行文件：{newServerExe}", newServerExe);
                }

                string shutdownToken = GenerateShutdownToken();
                PendingUpdatePlan plan = BuildPendingPlan(
                    mode: Enum_UpdateInstallMode.ReleaseBundle,
                    toVersion: NormalizeVersionDisplay(manifestSnapshot!.Version),
                    forceDuringMerge: forceDuringMerge,
                    shutdownToken: shutdownToken,
                    previousReleaseDirectory: ResolveCurrentReleaseDirectory(),
                    targetReleaseDirectory: targetReleaseDir,
                    gitRepoRoot: null,
                    stagingDirectory: stagingDir);

                string planPath = WritePendingPlan(plan);

                EnterSwitchingState($"正在启动新版更新器切换至 v{plan.ToVersion}...");
                UpdateLockHelper.WriteLock(_userConfigStore.UserHomeDirectory, shutdownToken, plan.ToVersion, UpdateLockTtl);
                lockTokenWritten = shutdownToken;

                LaunchDetachedUpdater(newServerExe, ["--apply-update", planPath]);
            }
            else
            {
                opCts.Token.ThrowIfCancellationRequested();

                UpdateOperationProgress(
                    Enum_UpdateOperationState.Pulling,
                    "正在复核 Git 工作区并执行快进拉取...",
                    progressPercent: null,
                    downloadedBytes: 0,
                    totalBytes: null,
                    bytesPerSecond: null,
                    targetVersion: checkSnapshot.LatestVersion);

                CommandExecutionResult statusRes = await _processRunner
                    .RunAsync("git", ["status", "--porcelain"], _installDirectory, GitLocalTimeout, opCts.Token)
                    .ConfigureAwait(false);
                int dirtyCount = CountNonEmptyLines(statusRes.StandardOutput);
                if (dirtyCount > 0)
                {
                    throw new InvalidOperationException($"检测到 {dirtyCount} 个未提交本地改动，已中止自动拉取。");
                }

                CommandExecutionResult pullRes = await _processRunner
                    .RunAsync("git", ["pull", "--ff-only"], _installDirectory, GitRemoteTimeout, opCts.Token)
                    .ConfigureAwait(false);
                if (!pullRes.Succeeded)
                {
                    string err = string.IsNullOrWhiteSpace(pullRes.StandardError)
                        ? pullRes.StandardOutput.Trim()
                        : pullRes.StandardError.Trim();
                    throw new InvalidOperationException($"执行 git pull --ff-only 失败：{err}");
                }

                opCts.Token.ThrowIfCancellationRequested();

                runnerDirCreated = PrepareDetachedRunnerCopy();
                string runnerDll = Path.Combine(runnerDirCreated, ServerHostCommandResolver.SERVER_DLL_NAME);
                if (!File.Exists(runnerDll))
                {
                    throw new FileNotFoundException($"脱壳运行目录缺少 {ServerHostCommandResolver.SERVER_DLL_NAME}：{runnerDll}", runnerDll);
                }

                string shutdownToken = GenerateShutdownToken();
                PendingUpdatePlan plan = BuildPendingPlan(
                    mode: Enum_UpdateInstallMode.GitSource,
                    toVersion: checkSnapshot.LatestVersion,
                    forceDuringMerge: forceDuringMerge,
                    shutdownToken: shutdownToken,
                    previousReleaseDirectory: null,
                    targetReleaseDirectory: null,
                    gitRepoRoot: _installDirectory,
                    stagingDirectory: null);

                string planPath = WritePendingPlan(plan);

                EnterSwitchingState("正在启动脱壳热更新器执行编译与热切换...");
                UpdateLockHelper.WriteLock(_userConfigStore.UserHomeDirectory, shutdownToken, plan.ToVersion, UpdateLockTtl);
                lockTokenWritten = shutdownToken;

                LaunchDetachedUpdater(ServerHostCommandResolver.DOTNET_HOST, [runnerDll, "--apply-update", planPath]);
            }
        }
        catch (OperationCanceledException) when (opCts.IsCancellationRequested)
        {
            if (lockTokenWritten is not null)
            {
                UpdateLockHelper.ReleaseLock(_userConfigStore.UserHomeDirectory, lockTokenWritten);
            }

            TryDeleteDirectoryQuietly(stagingDirCreated);
            TryDeleteDirectoryQuietly(runnerDirCreated);

            lock (_stateLock)
            {
                _state = Enum_UpdateOperationState.Idle;
                _stageMessage = "已取消更新。";
                _progressPercent = null;
                _downloadedBytes = 0;
                _totalBytes = null;
                _bytesPerSecond = null;
                _targetVersion = null;
                _errorMessage = null;
            }

            _notifier.NotifyChanged("update_status_changed");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "执行自动更新准备/切换失败（Mode={InstallMode}）", InstallMode);
            if (lockTokenWritten is not null)
            {
                UpdateLockHelper.ReleaseLock(_userConfigStore.UserHomeDirectory, lockTokenWritten);
            }

            TryDeleteDirectoryQuietly(stagingDirCreated);
            TryDeleteDirectoryQuietly(runnerDirCreated);

            lock (_stateLock)
            {
                _state = Enum_UpdateOperationState.Failed;
                _errorMessage = ex.Message;
                _stageMessage = $"更新失败：{ex.Message}";
                _bytesPerSecond = null;
            }

            _notifier.NotifyChanged("update_status_changed");
        }
        finally
        {
            lock (_stateLock)
            {
                if (ReferenceEquals(_activeOperationCts, opCts))
                {
                    _activeOperationCts = null;
                }
            }

            opCts.Dispose();
        }
    }

    private void EnterSwitchingState(string message)
    {
        lock (_stateLock)
        {
            _state = Enum_UpdateOperationState.Switching;
            _stageMessage = message;
            _bytesPerSecond = null;
        }

        _notifier.NotifyChanged("update_status_changed");
    }

    private PendingUpdatePlan BuildPendingPlan(
        Enum_UpdateInstallMode mode,
        string toVersion,
        bool forceDuringMerge,
        string shutdownToken,
        string? previousReleaseDirectory,
        string? targetReleaseDirectory,
        string? gitRepoRoot,
        string? stagingDirectory)
    {
        (string baseUrl, string host, int port) = ResolveCurrentServerEndpoint();
        Dictionary<string, SavedRepoRuntimeSnapshot> savedRuntime = new(StringComparer.OrdinalIgnoreCase);
        List<string> loadedRepoIds = [];

        foreach (BoardRepositoryContext ctx in _repoManager.GetAllLoadedContexts())
        {
            loadedRepoIds.Add(ctx.RepoId);
            savedRuntime[ctx.RepoId] = new SavedRepoRuntimeSnapshot
            {
                DispatchPaused = ctx.RuntimeController.DispatchPaused,
                QueuesPaused = ctx.RuntimeController.QueuesPaused,
                MaxConcurrency = ctx.RuntimeController.EffectiveMaxConcurrency,
                MaxConcurrentTestRuns = ctx.RuntimeController.EffectiveMaxConcurrentTestRuns,
                TestMaxCpuCores = ctx.RuntimeController.EffectiveTestMaxCpuCores
            };
        }

        return new PendingUpdatePlan
        {
            Mode = mode,
            OldPid = Environment.ProcessId,
            OldBootId = BootId,
            ServerBaseUrl = baseUrl,
            ListenHost = host,
            ListenPort = port,
            UserHomeDirectory = _userConfigStore.UserHomeDirectory,
            FromVersion = _currentVersion,
            ToVersion = toVersion,
            PreviousReleaseDirectory = previousReleaseDirectory,
            TargetReleaseDirectory = targetReleaseDirectory,
            GitRepoRoot = gitRepoRoot,
            StagingDirectory = stagingDirectory,
            ForceDuringMerge = forceDuringMerge,
            ShutdownToken = shutdownToken,
            SavedRuntime = savedRuntime,
            LoadedRepoIds = loadedRepoIds
        };
    }

    private string WritePendingPlan(PendingUpdatePlan plan)
    {
        Directory.CreateDirectory(_userConfigStore.UpdatesDirectory);
        string planPath = Path.Combine(_userConfigStore.UpdatesDirectory, PENDING_PLAN_FILE_NAME);
        string tempPath = $"{planPath}.{Guid.NewGuid():N}.tmp";
        string json = JsonSerializer.Serialize(plan, JsonOptions);
        try
        {
            File.WriteAllText(tempPath, json, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            File.Move(tempPath, planPath, overwrite: true);
            return planPath;
        }
        finally
        {
            TryDeleteFileQuietly(tempPath);
        }
    }

    private (string BaseUrl, string Host, int Port) ResolveCurrentServerEndpoint()
    {
        string? envUrl = Environment.GetEnvironmentVariable(ProtocolConsts.ENV_SERVER_URL);
        if (!string.IsNullOrWhiteSpace(envUrl) &&
            Uri.TryCreate(envUrl.Trim(), UriKind.Absolute, out Uri? parsed))
        {
            string normalized = parsed.GetLeftPart(UriPartial.Authority).TrimEnd('/');
            return (normalized, parsed.Host, parsed.Port);
        }

        UserBoardConfig cfg = _userConfigStore.Load();
        string host = string.IsNullOrWhiteSpace(cfg.ServerHost) ? BoardCoreConsts.DEFAULT_HOST : cfg.ServerHost.Trim();
        int port = cfg.ServerPort is >= 1024 and <= 65535 ? cfg.ServerPort : BoardCoreConsts.DEFAULT_PORT;
        return ($"http://{host}:{port}", host, port);
    }

    private string? ResolveCurrentReleaseDirectory()
    {
        string currentLink = Path.Combine(_userConfigStore.AppDirectory, CURRENT_SUBDIR);
        if (Directory.Exists(currentLink))
        {
            try
            {
                DirectoryInfo info = new(currentLink);
                FileSystemInfo? target = info.ResolveLinkTarget(returnFinalTarget: true);
                if (target is not null && Directory.Exists(target.FullName))
                {
                    return Path.GetFullPath(target.FullName);
                }
            }
            catch
            {
                // 回退到当前安装目录。
            }
        }

        return Directory.Exists(_installDirectory) ? _installDirectory : null;
    }

    private string PrepareDetachedRunnerCopy()
    {
        string runnerRoot = Path.Combine(_userConfigStore.UpdatesDirectory, RUNNER_SUBDIR);
        string runnerDir = Path.Combine(runnerRoot, Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(runnerDir);

        string sourceBase = AppContext.BaseDirectory;
        foreach (string file in Directory.GetFiles(sourceBase, "*", SearchOption.TopDirectoryOnly))
        {
            string fileName = Path.GetFileName(file);
            File.Copy(file, Path.Combine(runnerDir, fileName), overwrite: true);
        }

        // 复制本机运行所需的原生依赖（如 e_sqlite3），排除 wwwroot 与 .old-runtime。
        string runtimesSrc = Path.Combine(sourceBase, "runtimes");
        if (Directory.Exists(runtimesSrc))
        {
            CopyDirectoryRecursive(runtimesSrc, Path.Combine(runnerDir, "runtimes"));
        }

        return runnerDir;
    }

    private static void LaunchDetachedUpdater(string fileName, IReadOnlyList<string> arguments)
    {
        PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();

        ProcessStartInfo startInfo;
        if (OperatingSystem.IsWindows())
        {
            startInfo = new ProcessStartInfo
            {
                FileName = fileName,
                Arguments = string.Join(' ', arguments.Select(QuoteWindowsArg)),
                UseShellExecute = true,
                WindowStyle = ProcessWindowStyle.Hidden
            };
        }
        else
        {
            startInfo = new ProcessStartInfo
            {
                FileName = fileName,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardInput = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_ID);
            startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_WORKSPACE_ID);
            startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_CWD);
            foreach (string arg in arguments)
            {
                startInfo.ArgumentList.Add(arg);
            }
        }

        Process? proc = Process.Start(startInfo);
        if (proc is null)
        {
            throw new InvalidOperationException($"无法启动脱壳热更新器进程：{fileName}");
        }
    }

    private HttpClient CreateUpdaterHttpClient()
    {
        return _httpClientFactory.CreateClient(HTTP_CLIENT_NAME);
    }

    private void EnsureNoActiveOperationLocked()
    {
        if (_state is Enum_UpdateOperationState.Checking
            or Enum_UpdateOperationState.Downloading
            or Enum_UpdateOperationState.Verifying
            or Enum_UpdateOperationState.Extracting
            or Enum_UpdateOperationState.Pulling
            or Enum_UpdateOperationState.Draining
            or Enum_UpdateOperationState.Switching)
        {
            throw new InvalidOperationException($"当前正在执行更新操作（{_state}），请稍候再试。");
        }
    }

    private void UpdateOperationProgress(
        Enum_UpdateOperationState state,
        string stageMessage,
        double? progressPercent,
        long downloadedBytes,
        long? totalBytes,
        double? bytesPerSecond,
        string? targetVersion)
    {
        lock (_stateLock)
        {
            _state = state;
            _stageMessage = stageMessage;
            _progressPercent = progressPercent;
            _downloadedBytes = downloadedBytes;
            _totalBytes = totalBytes;
            _bytesPerSecond = bytesPerSecond;
            _targetVersion = targetVersion;
            _errorMessage = null;
        }

        _notifier.NotifyChanged("update_status_changed");
    }

    private void TryRefreshLocalGitMetadata(bool force)
    {
        if (InstallMode != Enum_UpdateInstallMode.GitSource || !HasGitMarker(_installDirectory))
        {
            return;
        }

        DateTimeOffset now = DateTimeOffset.UtcNow;
        lock (_stateLock)
        {
            if (!force && (now - _lastLocalGitProbeUtc) < LocalGitCacheTtl)
            {
                return;
            }

            if (!force && _state != Enum_UpdateOperationState.Idle && _state != Enum_UpdateOperationState.Failed)
            {
                return;
            }

            _lastLocalGitProbeUtc = now;
        }

        string? branch = RunLocalGitTrimSync(_installDirectory, ["rev-parse", "--abbrev-ref", "HEAD"]);
        string? upstream = RunLocalGitTrimSync(_installDirectory, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]);
        string? shortCommit = RunLocalGitTrimSync(_installDirectory, ["rev-parse", "--short", "HEAD"]);

        lock (_stateLock)
        {
            _gitBranch = branch;
            _gitUpstream = upstream;
            if (!string.IsNullOrWhiteSpace(shortCommit))
            {
                _currentCommit = shortCommit;
            }
        }
    }

    private async Task<string> ResolveBranchRemoteNameAsync(
        string repoRoot,
        string branch,
        string upstream,
        CancellationToken cancellationToken)
    {
        CommandExecutionResult cfgRes = await _processRunner
            .RunAsync("git", ["config", "--get", $"branch.{branch}.remote"], repoRoot, GitLocalTimeout, cancellationToken)
            .ConfigureAwait(false);
        if (cfgRes.Succeeded && !string.IsNullOrWhiteSpace(cfgRes.StandardOutput))
        {
            return cfgRes.StandardOutput.Trim();
        }

        int slashIdx = upstream.IndexOf('/');
        return slashIdx > 0 ? upstream[..slashIdx] : "origin";
    }

    private static (string Version, string Commit, DateTimeOffset? BuiltAtUtc) ProbeLocalBuildMetadata(
        Enum_UpdateInstallMode mode,
        string installDirectory)
    {
        if (mode == Enum_UpdateInstallMode.ReleaseBundle)
        {
            ReleaseMetaInfo? meta = TryReadReleaseMeta(installDirectory);
            if (meta is not null && !string.IsNullOrWhiteSpace(meta.Version))
            {
                return (
                    NormalizeVersionDisplay(meta.Version),
                    (meta.Commit ?? string.Empty).Trim(),
                    meta.BuiltAtUtc);
            }
        }

        Assembly asm = typeof(UpdateService).Assembly;
        string? infoVersion = asm.GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion;
        string version = string.Empty;
        string commit = string.Empty;

        if (!string.IsNullOrWhiteSpace(infoVersion))
        {
            int plusIdx = infoVersion.IndexOf('+');
            if (plusIdx >= 0)
            {
                version = NormalizeVersionDisplay(infoVersion[..plusIdx]);
                commit = NormalizeCommitDisplay(infoVersion[(plusIdx + 1)..]);
            }
            else
            {
                version = NormalizeVersionDisplay(infoVersion);
            }
        }

        if (string.IsNullOrWhiteSpace(version))
        {
            Version? asmVer = asm.GetName().Version;
            version = asmVer is not null
                ? $"{asmVer.Major}.{asmVer.Minor}.{Math.Max(0, asmVer.Build)}"
                : "0.4.0";
        }

        if (string.IsNullOrWhiteSpace(commit) &&
            mode == Enum_UpdateInstallMode.GitSource &&
            HasGitMarker(installDirectory))
        {
            commit = RunLocalGitTrimSync(installDirectory, ["rev-parse", "--short", "HEAD"]) ?? string.Empty;
        }

        return (version, commit, null);
    }

    private static ReleaseMetaInfo? TryReadReleaseMeta(string installDirectory)
    {
        string[] candidates =
        [
            Path.Combine(installDirectory, ServerHostCommandResolver.RELEASE_META_FILE_NAME),
            Path.Combine(AppContext.BaseDirectory, ServerHostCommandResolver.RELEASE_META_FILE_NAME),
            Path.Combine(Directory.GetParent(AppContext.BaseDirectory.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar))?.FullName ?? AppContext.BaseDirectory, ServerHostCommandResolver.RELEASE_META_FILE_NAME)
        ];

        foreach (string path in candidates)
        {
            if (string.IsNullOrWhiteSpace(path) || !File.Exists(path))
            {
                continue;
            }

            try
            {
                string json = File.ReadAllText(path, Encoding.UTF8);
                ReleaseMetaInfo? parsed = JsonSerializer.Deserialize<ReleaseMetaInfo>(json, JsonOptions);
                if (parsed is not null && !string.IsNullOrWhiteSpace(parsed.Version))
                {
                    return parsed;
                }
            }
            catch
            {
                // 忽略损坏的 release-meta.json，回退程序集版本。
            }
        }

        return null;
    }

    private static void ExtractZipSafely(string zipPath, string destinationDir, CancellationToken cancellationToken)
    {
        TryDeleteDirectoryQuietly(destinationDir);
        Directory.CreateDirectory(destinationDir);

        string fullDestDir = Path.GetFullPath(destinationDir);
        string destPrefix = fullDestDir.EndsWith(Path.DirectorySeparatorChar)
            ? fullDestDir
            : fullDestDir + Path.DirectorySeparatorChar;
        StringComparison pathComparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        try
        {
            using ZipArchive archive = ZipFile.OpenRead(zipPath);
            foreach (ZipArchiveEntry entry in archive.Entries)
            {
                cancellationToken.ThrowIfCancellationRequested();

                if (string.IsNullOrEmpty(entry.FullName))
                {
                    continue;
                }

                string normalizedEntryName = entry.FullName.Replace('/', Path.DirectorySeparatorChar);
                string targetPath = Path.GetFullPath(Path.Combine(fullDestDir, normalizedEntryName));

                bool isRootSelf = string.Equals(targetPath, fullDestDir, pathComparison);
                if (!isRootSelf && !targetPath.StartsWith(destPrefix, pathComparison))
                {
                    throw new InvalidOperationException($"安装包包含非法越界路径（Zip-Slip）：{entry.FullName}");
                }

                if (entry.FullName.EndsWith('/') || entry.FullName.EndsWith('\\'))
                {
                    Directory.CreateDirectory(targetPath);
                    continue;
                }

                string? parentDir = Path.GetDirectoryName(targetPath);
                if (!string.IsNullOrWhiteSpace(parentDir))
                {
                    Directory.CreateDirectory(parentDir);
                }

                entry.ExtractToFile(targetPath, overwrite: true);
            }
        }
        catch
        {
            TryDeleteDirectoryQuietly(destinationDir);
            throw;
        }
    }

    private static async Task<string> ComputeFileSha256HexAsync(string filePath, CancellationToken cancellationToken)
    {
        await using FileStream stream = new(
            filePath,
            FileMode.Open,
            FileAccess.Read,
            FileShare.Read,
            bufferSize: 81920,
            useAsync: true);
        byte[] hash = await SHA256.HashDataAsync(stream, cancellationToken).ConfigureAwait(false);
        return Convert.ToHexString(hash).ToLowerInvariant();
    }

    private static Uri ValidateHttpOrHttpsUri(string rawUri, string paramName)
    {
        if (!Uri.TryCreate(rawUri, UriKind.Absolute, out Uri? uri))
        {
            throw new ArgumentException($"地址不是合法的绝对 URL：{rawUri}", paramName);
        }

        ValidateHttpOrHttpsUri(uri, paramName);
        return uri;
    }

    private static void ValidateHttpOrHttpsUri(Uri uri, string paramName)
    {
        if (!string.Equals(uri.Scheme, Uri.UriSchemeHttp, StringComparison.OrdinalIgnoreCase) &&
            !string.Equals(uri.Scheme, Uri.UriSchemeHttps, StringComparison.OrdinalIgnoreCase))
        {
            throw new ArgumentException($"地址仅允许 http:// 或 https:// 协议，当前为：{uri.Scheme}", paramName);
        }
    }

    private static (int Ahead, int Behind) ParseAheadBehindCount(string stdout)
    {
        string[] parts = stdout.Split([' ', '\t', '\r', '\n'], StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length >= 2 &&
            int.TryParse(parts[0], NumberStyles.Integer, CultureInfo.InvariantCulture, out int ahead) &&
            int.TryParse(parts[1], NumberStyles.Integer, CultureInfo.InvariantCulture, out int behind))
        {
            return (ahead, behind);
        }

        return (0, 0);
    }

    private static int CountNonEmptyLines(string text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return 0;
        }

        int count = 0;
        foreach (string line in text.Split('\n'))
        {
            if (!string.IsNullOrWhiteSpace(line))
            {
                count++;
            }
        }

        return count;
    }

    private static bool HasGitMarker(string? directory)
    {
        if (string.IsNullOrWhiteSpace(directory) || !Directory.Exists(directory))
        {
            return false;
        }

        string gitPath = Path.Combine(directory, ".git");
        return Directory.Exists(gitPath) || File.Exists(gitPath);
    }

    private static string? RunLocalGitTrimSync(string workingDirectory, IReadOnlyList<string> args)
    {
        try
        {
            ProcessStartInfo psi = new()
            {
                FileName = "git",
                WorkingDirectory = workingDirectory,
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

            using Process? proc = Process.Start(psi);
            if (proc is null)
            {
                return null;
            }

            string output = proc.StandardOutput.ReadToEnd();
            if (!proc.WaitForExit(5000))
            {
                try { proc.Kill(entireProcessTree: true); } catch { }
                return null;
            }

            if (proc.ExitCode != 0)
            {
                return null;
            }

            string trimmed = output.Trim();
            return string.IsNullOrEmpty(trimmed) ? null : trimmed;
        }
        catch
        {
            return null;
        }
    }

    private static void TryCleanupStaleRunners(string updatesDirectory)
    {
        string runnerRoot = Path.Combine(updatesDirectory, RUNNER_SUBDIR);
        if (!Directory.Exists(runnerRoot))
        {
            return;
        }

        try
        {
            foreach (string dir in Directory.GetDirectories(runnerRoot))
            {
                TryDeleteDirectoryQuietly(dir);
            }
        }
        catch
        {
            // 启动期尽力清理残留脱壳目录，忽略锁定或权限异常。
        }
    }

    public static int CleanupStaleOldRuntimeDirectories(
        string oldRuntimeRoot,
        TimeSpan maxAge,
        DateTimeOffset? nowUtc = null)
    {
        if (string.IsNullOrWhiteSpace(oldRuntimeRoot) || !Directory.Exists(oldRuntimeRoot))
        {
            return 0;
        }

        DateTime now = (nowUtc ?? DateTimeOffset.UtcNow).UtcDateTime;
        DateTime ageCutoff = now - maxAge;
        DateTime safetyCutoff = now.AddMinutes(-60);
        int deleted = 0;

        try
        {
            List<DirectoryInfo> dirs = new DirectoryInfo(oldRuntimeRoot)
                .GetDirectories()
                .OrderByDescending(d => d.LastWriteTimeUtc)
                .ToList();

            // 保留最近 60 分钟内或未超 maxAge 的目录，仅清理超龄历史退避目录。
            foreach (DirectoryInfo dir in dirs)
            {
                DateTime mtime = dir.LastWriteTimeUtc;
                if (mtime >= safetyCutoff || mtime >= ageCutoff)
                {
                    continue;
                }

                try
                {
                    dir.Delete(recursive: true);
                    deleted++;
                }
                catch
                {
                    // 旧进程尚未退出或 DLL 仍被占用时跳过。
                }
            }
        }
        catch
        {
            // 忽略目录枚举异常。
        }

        return deleted;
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

    private static SemVerParts ParseSemVer(string raw)
    {
        string cleaned = (raw ?? string.Empty).Trim();
        if (cleaned.StartsWith('v') || cleaned.StartsWith('V'))
        {
            cleaned = cleaned[1..];
        }

        int plusIdx = cleaned.IndexOf('+');
        if (plusIdx >= 0)
        {
            cleaned = cleaned[..plusIdx];
        }

        string corePart = cleaned;
        string prePart = string.Empty;
        int dashIdx = cleaned.IndexOf('-');
        if (dashIdx >= 0)
        {
            corePart = cleaned[..dashIdx];
            prePart = cleaned[(dashIdx + 1)..];
        }

        string[] coreTokens = corePart.Split('.', StringSplitOptions.RemoveEmptyEntries);
        int[] core = new int[coreTokens.Length];
        for (int i = 0; i < coreTokens.Length; i++)
        {
            core[i] = int.TryParse(coreTokens[i], NumberStyles.None, CultureInfo.InvariantCulture, out int num)
                ? num
                : 0;
        }

        string[] preRelease = string.IsNullOrWhiteSpace(prePart)
            ? []
            : prePart.Split('.', StringSplitOptions.RemoveEmptyEntries);

        return new SemVerParts(core, preRelease);
    }

    private static string NormalizeVersionDisplay(string version)
    {
        string trimmed = (version ?? string.Empty).Trim();
        if (trimmed.Length > 1 && (trimmed[0] == 'v' || trimmed[0] == 'V') && char.IsAsciiDigit(trimmed[1]))
        {
            trimmed = trimmed[1..];
        }

        return trimmed;
    }

    private static string NormalizeCommitDisplay(string commit)
    {
        string trimmed = (commit ?? string.Empty).Trim();
        if (trimmed.Length > 12 && trimmed.All(Uri.IsHexDigit))
        {
            return trimmed[..7];
        }

        return trimmed;
    }

    private static string SanitizePathSegment(string value)
    {
        StringBuilder sb = new(value.Length);
        foreach (char ch in value)
        {
            if (char.IsAsciiLetterOrDigit(ch) || ch is '.' or '-' or '_')
            {
                sb.Append(ch);
            }
            else
            {
                sb.Append('_');
            }
        }

        string result = sb.ToString().Trim('.');
        return string.IsNullOrWhiteSpace(result) ? "release" : result;
    }

    private static string GenerateShutdownToken()
    {
        return Convert.ToHexString(RandomNumberGenerator.GetBytes(32)).ToLowerInvariant();
    }

    private static string QuoteWindowsArg(string arg)
    {
        if (string.IsNullOrEmpty(arg))
        {
            return "\"\"";
        }

        if (!arg.Any(ch => char.IsWhiteSpace(ch) || ch == '"'))
        {
            return arg;
        }

        return $"\"{arg.Replace("\"", "\\\"", StringComparison.Ordinal)}\"";
    }

    private static UpdateCheckResult? CloneCheckResult(UpdateCheckResult? source)
    {
        if (source is null)
        {
            return null;
        }

        return new UpdateCheckResult
        {
            CheckedAtUtc = source.CheckedAtUtc,
            HasUpdate = source.HasUpdate,
            CanApply = source.CanApply,
            BlockedReason = source.BlockedReason,
            CurrentVersion = source.CurrentVersion,
            LatestVersion = source.LatestVersion,
            LatestCommit = source.LatestCommit,
            PublishedAtUtc = source.PublishedAtUtc,
            ReleaseNotes = source.ReleaseNotes,
            AssetSizeBytes = source.AssetSizeBytes,
            BehindCount = source.BehindCount,
            AheadCount = source.AheadCount,
            DirtyFileCount = source.DirtyFileCount,
            GitBranch = source.GitBranch,
            GitUpstream = source.GitUpstream
        };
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
            // 忽略清理异常。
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
            // 忽略清理异常。
        }
    }

    private readonly record struct SemVerParts(int[] Core, string[] PreRelease);
}
