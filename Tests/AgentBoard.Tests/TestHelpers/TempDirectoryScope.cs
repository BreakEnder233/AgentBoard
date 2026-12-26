using System.Text;
using Microsoft.Data.Sqlite;

namespace AgentBoard.Tests.TestHelpers;

/// <summary>
/// 统一测试临时目录 RAII 作用域：自动创建隔离目录，释放时清理 SQLite 连接池、解除只读属性并尽力递归删除。
/// </summary>
internal sealed class TempDirectoryScope : IDisposable
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private bool _disposed;

    public TempDirectoryScope(string? prefix = null)
    {
        string safePrefix = string.IsNullOrWhiteSpace(prefix) ? "ab-test" : prefix.Trim();
        RootPath = Path.Combine(Path.GetTempPath(), $"{safePrefix}-{Guid.NewGuid():N}");
        Directory.CreateDirectory(RootPath);
    }

    public string RootPath { get; }

    public string Combine(params string[] segments)
    {
        string current = RootPath;
        foreach (string segment in segments)
        {
            current = Path.Combine(current, segment);
        }

        return current;
    }

    public string CreateSubDirectory(params string[] segments)
    {
        string path = Combine(segments);
        Directory.CreateDirectory(path);
        return path;
    }

    public string WriteTextFile(string relativePath, string content)
    {
        string fullPath = Path.Combine(RootPath, relativePath);
        string? parentDir = Path.GetDirectoryName(fullPath);
        if (!string.IsNullOrWhiteSpace(parentDir))
        {
            Directory.CreateDirectory(parentDir);
        }

        File.WriteAllText(fullPath, content, Utf8NoBom);
        return fullPath;
    }

    public void Dispose()
    {
        if (_disposed)
        {
            return;
        }

        _disposed = true;
        TryDeleteDirectory(RootPath);
    }

    internal static void TryDeleteDirectory(string directoryPath)
    {
        if (string.IsNullOrWhiteSpace(directoryPath) || !Directory.Exists(directoryPath))
        {
            return;
        }

        try
        {
            SqliteConnection.ClearAllPools();
        }
        catch
        {
            // 忽略 SQLite 池清理异常。
        }

        for (int attempt = 0; attempt < 3; attempt++)
        {
            try
            {
                ClearReadOnlyAttributes(directoryPath);
                Directory.Delete(directoryPath, recursive: true);
                return;
            }
            catch
            {
                if (attempt < 2)
                {
                    Thread.Sleep(40);
                }
            }
        }
    }

    private static void ClearReadOnlyAttributes(string directoryPath)
    {
        try
        {
            foreach (string file in Directory.EnumerateFiles(directoryPath, "*", SearchOption.AllDirectories))
            {
                try
                {
                    FileAttributes attrs = File.GetAttributes(file);
                    if ((attrs & FileAttributes.ReadOnly) != 0)
                    {
                        File.SetAttributes(file, attrs & ~FileAttributes.ReadOnly);
                    }
                }
                catch
                {
                    // 忽略单文件属性清除异常。
                }
            }
        }
        catch
        {
            // 忽略目录枚举异常。
        }
    }
}
