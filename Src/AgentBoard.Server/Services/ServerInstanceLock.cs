using System.Text;

namespace AgentBoard.Server.Services;

/// <summary>
/// 后台服务启动期单实例互斥锁：
/// 在 WebApplicationBuilder / BoardRepositoryManager / SQLite 启动恢复之前即对 (userHome, port)
/// 获取操作系统独占文件锁（FileShare.None），彻底杜绝二次重复拉起进程在 Kestrel 报端口冲突前
/// 抢先打开生产 SQLite 并执行 TestExecutionQueue / WorkflowStartupRecovery 污染活进程状态。
/// </summary>
public sealed class ServerInstanceLock : IDisposable
{
    private readonly FileStream _lockStream;
    public string LockFilePath { get; }

    private ServerInstanceLock(FileStream lockStream, string lockFilePath)
    {
        _lockStream = lockStream;
        LockFilePath = lockFilePath;
    }

    public static bool TryAcquire(
        string userHomeDirectory,
        int port,
        out ServerInstanceLock? acquired,
        out string? existingOwnerInfo,
        out string lockFilePath)
    {
        string locksDir = Path.Combine(userHomeDirectory, "locks");
        Directory.CreateDirectory(locksDir);
        lockFilePath = Path.Combine(locksDir, $"server-{port}.lock");

        try
        {
            // FileAccess.ReadWrite + FileShare.Read：阻止任何其他进程以写入模式打开锁文件（跨进程互斥），
            // 同时允许后续拉起的进程只读解析锁文件内的 PID/端口诊断信息。
            FileStream stream = new(
                lockFilePath,
                FileMode.OpenOrCreate,
                FileAccess.ReadWrite,
                FileShare.Read);

            try
            {
                string ownerLine = $"pid={Environment.ProcessId}; port={port}; startedAtUtc={DateTimeOffset.UtcNow:O}\n";
                byte[] bytes = Encoding.UTF8.GetBytes(ownerLine);
                stream.SetLength(0);
                stream.Write(bytes, 0, bytes.Length);
                stream.Flush(flushToDisk: false);
            }
            catch
            {
                // 写入元信息失败不影响独占句柄本身。
            }

            acquired = new ServerInstanceLock(stream, lockFilePath);
            existingOwnerInfo = null;
            return true;
        }
        catch (IOException)
        {
            acquired = null;
            existingOwnerInfo = TryReadExistingOwnerQuietly(lockFilePath);
            return false;
        }
        catch (UnauthorizedAccessException)
        {
            acquired = null;
            existingOwnerInfo = TryReadExistingOwnerQuietly(lockFilePath);
            return false;
        }
    }

    private static string? TryReadExistingOwnerQuietly(string lockFilePath)
    {
        try
        {
            using FileStream readStream = new(
                lockFilePath,
                FileMode.Open,
                FileAccess.Read,
                FileShare.ReadWrite | FileShare.Delete);
            using StreamReader reader = new(readStream, Encoding.UTF8);
            string text = reader.ReadToEnd().Trim();
            return string.IsNullOrWhiteSpace(text) ? null : text;
        }
        catch
        {
            return null;
        }
    }

    public void Dispose()
    {
        try
        {
            _lockStream.Dispose();
        }
        catch
        {
            // ignore dispose errors
        }
    }
}
