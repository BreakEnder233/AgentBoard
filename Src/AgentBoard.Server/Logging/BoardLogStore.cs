using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;
using AgentBoard.Core.Constants;
using Microsoft.Extensions.Logging;

namespace AgentBoard.Server.Logging;

/// <summary>
/// 服务端运行日志的线程安全内存环形缓冲区与滚动文件存储。
/// 无论是否运行在 --daemon 后台模式，均持续持久化运行日志并提供查询与尾部读取。
/// </summary>
public sealed class BoardLogStore : IDisposable
{
    private const string SERVER_LOG_FILE_PREFIX = "agentboard-";
    private const string SERVER_LOG_FILE_EXT = ".log";
    private const int CLEANUP_INTERVAL_MINUTES = 60;

    private static readonly Regex TaskIdPattern = new(
        @"(?:工单\s*#|task\s*#|\bTaskId\s*[=:]\s*|\b#)(\d{1,8})\b",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private readonly object _gate = new();
    private readonly string _logsRootPath;
    private readonly string _testLogsRootPath;
    private readonly long _maxFileBytes;
    private readonly int _retentionDays;
    private readonly int _testLogRetentionDays;
    private readonly long _testLogMaxTotalBytes;
    private readonly int _bufferCapacity;
    private readonly Queue<BoardLogEntry> _recentEntries;

    private long _nextEntryId;
    private string? _activeDateKey;
    private int _activeRollIndex;
    private string? _activeFilePath;
    private StreamWriter? _writer;
    private long _activeFileBytes;
    private DateTimeOffset _lastCleanupUtc = DateTimeOffset.MinValue;
    private bool _disposed;

    public BoardLogStore(
        string logsRootPath,
        string testLogsRootPath,
        int retentionDays = BoardCoreConsts.DEFAULT_LOG_RETENTION_DAYS,
        int maxFileSizeMb = BoardCoreConsts.DEFAULT_LOG_MAX_FILE_SIZE_MB,
        int bufferCapacity = BoardCoreConsts.DEFAULT_LOG_BUFFER_CAPACITY,
        int testLogRetentionDays = BoardCoreConsts.DEFAULT_TEST_LOG_RETENTION_DAYS,
        int testLogMaxTotalMb = BoardCoreConsts.DEFAULT_TEST_LOG_MAX_TOTAL_MB)
    {
        _logsRootPath = Path.GetFullPath(logsRootPath);
        _testLogsRootPath = Path.GetFullPath(testLogsRootPath);
        _retentionDays = Math.Clamp(retentionDays, 1, 365);
        _maxFileBytes = Math.Clamp(maxFileSizeMb, 1, 256) * 1024L * 1024L;
        _testLogRetentionDays = Math.Clamp(testLogRetentionDays, 1, 365);
        _testLogMaxTotalBytes = Math.Clamp(testLogMaxTotalMb, 1, 8192) * 1024L * 1024L;
        _bufferCapacity = Math.Clamp(bufferCapacity, 100, 10000);
        _recentEntries = new Queue<BoardLogEntry>(_bufferCapacity);

        Directory.CreateDirectory(_logsRootPath);
        Directory.CreateDirectory(_testLogsRootPath);
        CleanupExpiredFilesUnsafe(DateTimeOffset.UtcNow);
    }

    public BoardLogCleanupResult RunRetentionCleanup(DateTimeOffset? nowUtc = null)
    {
        lock (_gate)
        {
            if (_disposed)
            {
                return new BoardLogCleanupResult(0, 0, 0);
            }

            return CleanupExpiredFilesUnsafe(nowUtc ?? DateTimeOffset.UtcNow);
        }
    }

    public string LogsRootPath => _logsRootPath;
    public string TestLogsRootPath => _testLogsRootPath;

    public void Append(
        LogLevel level,
        string category,
        int eventId,
        string message,
        Exception? exception = null,
        DateTimeOffset? timestampUtc = null)
    {
        DateTimeOffset now = timestampUtc ?? DateTimeOffset.UtcNow;
        string safeMessage = message ?? string.Empty;
        string? exceptionText = exception?.ToString();
        long? extractedTaskId = TryExtractTaskId(safeMessage) ?? TryExtractTaskId(exceptionText);

        lock (_gate)
        {
            if (_disposed)
            {
                return;
            }

            BoardLogEntry entry = new()
            {
                Id = ++_nextEntryId,
                TimestampUtc = now,
                Level = level.ToString(),
                Category = string.IsNullOrWhiteSpace(category) ? "AgentBoard" : category,
                EventId = eventId,
                Message = safeMessage,
                Exception = exceptionText,
                TaskId = extractedTaskId
            };

            if (_recentEntries.Count >= _bufferCapacity)
            {
                _recentEntries.Dequeue();
            }
            _recentEntries.Enqueue(entry);

            TryWriteToDiskUnsafe(entry);
        }
    }

    public IReadOnlyList<BoardLogEntry> QueryEntries(
        string? minLevel = null,
        string? category = null,
        string? search = null,
        long? taskId = null,
        int limit = BoardCoreConsts.DEFAULT_LOG_QUERY_LIMIT,
        long? afterId = null)
    {
        int clampedLimit = Math.Clamp(limit, 1, BoardCoreConsts.MAX_LOG_QUERY_LIMIT);
        LogLevel parsedMinLevel = ParseMinLevel(minLevel, LogLevel.Trace);
        string? categoryFilter = string.IsNullOrWhiteSpace(category) ? null : category.Trim();
        string? searchFilter = string.IsNullOrWhiteSpace(search) ? null : search.Trim();

        List<BoardLogEntry> snapshot;
        lock (_gate)
        {
            snapshot = [.. _recentEntries];
        }

        IEnumerable<BoardLogEntry> filtered = snapshot;
        if (afterId.HasValue)
        {
            filtered = filtered.Where(item => item.Id > afterId.Value);
        }

        if (parsedMinLevel > LogLevel.Trace)
        {
            filtered = filtered.Where(item => ParseMinLevel(item.Level, LogLevel.Information) >= parsedMinLevel);
        }

        if (categoryFilter is not null)
        {
            filtered = filtered.Where(item => item.Category.Contains(categoryFilter, StringComparison.OrdinalIgnoreCase));
        }

        if (taskId.HasValue)
        {
            filtered = filtered.Where(item => item.TaskId == taskId.Value);
        }

        if (searchFilter is not null)
        {
            filtered = filtered.Where(item =>
                item.Message.Contains(searchFilter, StringComparison.OrdinalIgnoreCase) ||
                item.Category.Contains(searchFilter, StringComparison.OrdinalIgnoreCase) ||
                (!string.IsNullOrEmpty(item.Exception) && item.Exception.Contains(searchFilter, StringComparison.OrdinalIgnoreCase)));
        }

        List<BoardLogEntry> matched = filtered.ToList();
        if (matched.Count <= clampedLimit)
        {
            return matched;
        }

        return matched.GetRange(matched.Count - clampedLimit, clampedLimit);
    }

    public IReadOnlyList<BoardLogFileInfo> ListLogFiles(string? kind = null)
    {
        string normalizedKind = string.IsNullOrWhiteSpace(kind) ? "all" : kind.Trim().ToLowerInvariant();
        List<BoardLogFileInfo> results = [];

        if (normalizedKind is "all" or "server")
        {
            CollectLogFiles(_logsRootPath, "server", "*.log", results);
        }

        if (normalizedKind is "all" or "test")
        {
            CollectLogFiles(_testLogsRootPath, "test", "*.log", results);
        }

        return results
            .OrderByDescending(file => file.LastModifiedUtc)
            .ThenBy(file => file.FileName, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public (BoardLogFileInfo FileInfo, string Content, int TotalLines, bool Truncated) ReadLogFileTail(
        string kind,
        string fileName,
        int tailLines = BoardCoreConsts.DEFAULT_LOG_TAIL_LINES)
    {
        string normalizedKind = string.Equals(kind, "test", StringComparison.OrdinalIgnoreCase) ? "test" : "server";
        string safeFileName = ValidateSafeFileName(fileName);
        string rootDir = normalizedKind == "test" ? _testLogsRootPath : _logsRootPath;
        string fullPath = Path.GetFullPath(Path.Combine(rootDir, safeFileName));
        EnsurePathWithinRoot(fullPath, rootDir);

        if (!File.Exists(fullPath))
        {
            throw new FileNotFoundException($"找不到日志文件：{safeFileName}", safeFileName);
        }

        int clampedLines = Math.Clamp(tailLines, 1, BoardCoreConsts.MAX_LOG_TAIL_LINES);
        Queue<string> ring = new(clampedLines);
        int totalLines = 0;

        using FileStream fs = new(fullPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
        using StreamReader reader = new(fs, Encoding.UTF8, detectEncodingFromByteOrderMarks: true);
        while (reader.ReadLine() is { } line)
        {
            totalLines++;
            if (ring.Count == clampedLines)
            {
                ring.Dequeue();
            }
            ring.Enqueue(line);
        }

        FileInfo fi = new(fullPath);
        BoardLogFileInfo meta = new()
        {
            Kind = normalizedKind,
            FileName = fi.Name,
            FullPath = fi.FullName.Replace('\\', '/'),
            SizeBytes = fi.Length,
            LastModifiedUtc = fi.LastWriteTimeUtc
        };

        return (meta, string.Join('\n', ring), totalLines, totalLines > clampedLines);
    }

    public static LogLevel ParseMinLevel(string? value, LogLevel fallback = LogLevel.Information)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return fallback;
        }

        return Enum.TryParse(value.Trim(), ignoreCase: true, out LogLevel parsed)
            ? parsed
            : fallback;
    }

    public void Dispose()
    {
        lock (_gate)
        {
            if (_disposed)
            {
                return;
            }
            _disposed = true;
            CloseWriterUnsafe();
        }
    }

    private void TryWriteToDiskUnsafe(BoardLogEntry entry)
    {
        try
        {
            string line = FormatDiskLine(entry);
            int byteCount = Encoding.UTF8.GetByteCount(line) + Environment.NewLine.Length;
            EnsureWriterReadyUnsafe(entry.TimestampUtc, byteCount);
            if (_writer is null)
            {
                return;
            }

            _writer.WriteLine(line);
            _writer.Flush();
            _activeFileBytes += byteCount;
        }
        catch
        {
            // 日志落盘异常不得反噬主业务流程，静默关闭并等待下次自动重开。
            CloseWriterUnsafe();
        }
    }

    private void EnsureWriterReadyUnsafe(DateTimeOffset timestampUtc, int incomingBytes)
    {
        string dateKey = timestampUtc.ToLocalTime().ToString("yyyyMMdd", CultureInfo.InvariantCulture);
        bool needRotateByDate = !string.Equals(_activeDateKey, dateKey, StringComparison.Ordinal);
        bool needRotateBySize = _writer is not null && (_activeFileBytes + incomingBytes > _maxFileBytes);

        if (_writer is not null && !needRotateByDate && !needRotateBySize)
        {
            return;
        }

        CloseWriterUnsafe();
        Directory.CreateDirectory(_logsRootPath);

        if (needRotateByDate)
        {
            _activeDateKey = dateKey;
            _activeRollIndex = ResolveInitialRollIndexUnsafe(dateKey);
        }
        else if (needRotateBySize)
        {
            _activeRollIndex++;
        }

        string targetPath = BuildServerLogFilePath(dateKey, _activeRollIndex);
        while (File.Exists(targetPath) && new FileInfo(targetPath).Length + incomingBytes > _maxFileBytes)
        {
            _activeRollIndex++;
            targetPath = BuildServerLogFilePath(dateKey, _activeRollIndex);
        }

        FileStream fs = new(targetPath, FileMode.Append, FileAccess.Write, FileShare.ReadWrite);
        _writer = new StreamWriter(fs, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
        _activeFilePath = targetPath;
        _activeFileBytes = fs.Length;

        if ((timestampUtc - _lastCleanupUtc).TotalMinutes >= CLEANUP_INTERVAL_MINUTES)
        {
            CleanupExpiredFilesUnsafe(timestampUtc);
        }
    }

    private int ResolveInitialRollIndexUnsafe(string dateKey)
    {
        int index = 0;
        while (true)
        {
            string candidate = BuildServerLogFilePath(dateKey, index);
            if (!File.Exists(candidate))
            {
                return index;
            }

            FileInfo fi = new(candidate);
            if (fi.Length < _maxFileBytes)
            {
                return index;
            }

            index++;
        }
    }

    private string BuildServerLogFilePath(string dateKey, int rollIndex)
    {
        string fileName = rollIndex == 0
            ? $"{SERVER_LOG_FILE_PREFIX}{dateKey}{SERVER_LOG_FILE_EXT}"
            : $"{SERVER_LOG_FILE_PREFIX}{dateKey}.{rollIndex}{SERVER_LOG_FILE_EXT}";
        return Path.Combine(_logsRootPath, fileName);
    }

    private BoardLogCleanupResult CleanupExpiredFilesUnsafe(DateTimeOffset nowUtc)
    {
        _lastCleanupUtc = nowUtc;
        DateTime serverCutoffUtc = nowUtc.UtcDateTime.AddDays(-_retentionDays);
        int serverDeleted = 0;
        int testDeleted = 0;
        long bytesReclaimed = 0;

        try
        {
            if (Directory.Exists(_logsRootPath))
            {
                foreach (string path in Directory.GetFiles(_logsRootPath, $"{SERVER_LOG_FILE_PREFIX}*{SERVER_LOG_FILE_EXT}"))
                {
                    if (string.Equals(path, _activeFilePath, StringComparison.OrdinalIgnoreCase))
                    {
                        continue;
                    }

                    try
                    {
                        FileInfo fi = new(path);
                        if (fi.LastWriteTimeUtc < serverCutoffUtc)
                        {
                            long len = fi.Length;
                            fi.Delete();
                            serverDeleted++;
                            bytesReclaimed += len;
                        }
                    }
                    catch
                    {
                        // 忽略占用或权限问题，下次再清理。
                    }
                }
            }
        }
        catch
        {
            // 忽略目录枚举异常。
        }

        // 清理 test-logs/ 过期与超限文件：跳过最近 5 分钟内修改的文件以保护运行中的测试。
        try
        {
            if (Directory.Exists(_testLogsRootPath))
            {
                DateTime testAgeCutoffUtc = nowUtc.UtcDateTime.AddDays(-_testLogRetentionDays);
                DateTime activeGuardUtc = nowUtc.UtcDateTime.AddMinutes(-5);
                List<(FileInfo Info, long Length, DateTime LastWriteUtc)> surviving = [];

                foreach (string pattern in (string[])["*.log", "*.trx", "*.txt"])
                {
                    foreach (string path in Directory.GetFiles(_testLogsRootPath, pattern))
                    {
                        try
                        {
                            FileInfo fi = new(path);
                            DateTime mtime = fi.LastWriteTimeUtc;
                            long len = fi.Length;
                            if (mtime >= activeGuardUtc)
                            {
                                surviving.Add((fi, len, mtime));
                                continue;
                            }

                            if (mtime < testAgeCutoffUtc)
                            {
                                fi.Delete();
                                testDeleted++;
                                bytesReclaimed += len;
                                continue;
                            }

                            surviving.Add((fi, len, mtime));
                        }
                        catch
                        {
                            // 忽略占用或并发删除。
                        }
                    }
                }

                long totalTestBytes = surviving.Sum(x => x.Length);
                if (totalTestBytes > _testLogMaxTotalBytes)
                {
                    foreach (var entry in surviving.OrderBy(x => x.LastWriteUtc))
                    {
                        if (totalTestBytes <= _testLogMaxTotalBytes)
                        {
                            break;
                        }

                        if (entry.LastWriteUtc >= activeGuardUtc)
                        {
                            continue;
                        }

                        try
                        {
                            entry.Info.Delete();
                            totalTestBytes -= entry.Length;
                            testDeleted++;
                            bytesReclaimed += entry.Length;
                        }
                        catch
                        {
                            // 忽略被测试 runner 占用的文件。
                        }
                    }
                }
            }
        }
        catch
        {
            // 忽略测试日志枚举异常。
        }

        return new BoardLogCleanupResult(serverDeleted, testDeleted, bytesReclaimed);
    }

    private void CloseWriterUnsafe()
    {
        if (_writer is null)
        {
            return;
        }

        try
        {
            _writer.Flush();
            _writer.Dispose();
        }
        catch
        {
            // 忽略关闭异常。
        }
        finally
        {
            _writer = null;
            _activeFilePath = null;
            _activeFileBytes = 0;
        }
    }

    private static string FormatDiskLine(BoardLogEntry entry)
    {
        string timeText = entry.TimestampUtc.ToLocalTime().ToString("yyyy-MM-dd HH:mm:ss.fff zzz", CultureInfo.InvariantCulture);
        string shortLevel = entry.Level switch
        {
            nameof(LogLevel.Trace) => "TRC",
            nameof(LogLevel.Debug) => "DBG",
            nameof(LogLevel.Information) => "INF",
            nameof(LogLevel.Warning) => "WRN",
            nameof(LogLevel.Error) => "ERR",
            nameof(LogLevel.Critical) => "CRT",
            _ => "INF"
        };
        string taskTag = entry.TaskId.HasValue ? $" [#{entry.TaskId.Value}]" : string.Empty;
        string header = $"{timeText} [{shortLevel}] [{entry.Category}]{taskTag} {entry.Message}";
        return string.IsNullOrWhiteSpace(entry.Exception)
            ? header
            : $"{header}{Environment.NewLine}{entry.Exception}";
    }

    private static long? TryExtractTaskId(string? text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return null;
        }

        Match match = TaskIdPattern.Match(text);
        if (!match.Success)
        {
            return null;
        }

        return long.TryParse(match.Groups[1].Value, out long parsed) && parsed > 0
            ? parsed
            : null;
    }

    private static void CollectLogFiles(string dir, string kind, string pattern, List<BoardLogFileInfo> target)
    {
        if (!Directory.Exists(dir))
        {
            return;
        }

        foreach (string path in Directory.GetFiles(dir, pattern))
        {
            try
            {
                FileInfo fi = new(path);
                target.Add(new BoardLogFileInfo
                {
                    Kind = kind,
                    FileName = fi.Name,
                    FullPath = fi.FullName.Replace('\\', '/'),
                    SizeBytes = fi.Length,
                    LastModifiedUtc = fi.LastWriteTimeUtc
                });
            }
            catch
            {
                // 跳过并发删除的文件。
            }
        }
    }

    private static string ValidateSafeFileName(string fileName)
    {
        if (string.IsNullOrWhiteSpace(fileName))
        {
            throw new ArgumentException("必须指定日志文件名。", nameof(fileName));
        }

        string trimmed = fileName.Trim();
        if (trimmed.Contains('/') || trimmed.Contains('\\') || trimmed.Contains("..", StringComparison.Ordinal))
        {
            throw new ArgumentException("日志文件名包含非法路径字符。", nameof(fileName));
        }

        return trimmed;
    }

    private static void EnsurePathWithinRoot(string fullPath, string rootDir)
    {
        string normalizedRoot = Path.GetFullPath(rootDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        string normalizedFull = Path.GetFullPath(fullPath);
        if (!normalizedFull.StartsWith(normalizedRoot, StringComparison.OrdinalIgnoreCase))
        {
            throw new UnauthorizedAccessException("拒绝访问日志目录之外的路径。");
        }
    }
}

public sealed record BoardLogCleanupResult(int ServerLogsDeleted, int TestLogsDeleted, long BytesReclaimed);
