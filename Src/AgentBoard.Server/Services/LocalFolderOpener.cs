using System.Diagnostics;

namespace AgentBoard.Server.Services;

/// <summary>
/// 在本机操作系统文件管理器中打开指定目录（Windows 资源管理器 / macOS Finder / Linux xdg-open）。
/// </summary>
public static class LocalFolderOpener
{
    /// <summary>
    /// 仅供单元测试注入以拦截真实外部进程拉起。
    /// </summary>
    public static Func<string, bool>? CustomOpenHandler { get; set; }

    public static string OpenDirectory(string directoryPath)
    {
        if (string.IsNullOrWhiteSpace(directoryPath))
        {
            throw new ArgumentException("目录路径不能为空。", nameof(directoryPath));
        }

        string fullPath = Path.GetFullPath(directoryPath.Trim());
        Directory.CreateDirectory(fullPath);

        Func<string, bool>? handler = CustomOpenHandler;
        if (handler is not null)
        {
            if (!handler(fullPath))
            {
                throw new InvalidOperationException($"无法打开目录：{fullPath}");
            }
            return fullPath;
        }

        ProcessStartInfo psi;
        if (OperatingSystem.IsWindows())
        {
            psi = new ProcessStartInfo("explorer.exe")
            {
                UseShellExecute = false
            };
            psi.ArgumentList.Add(fullPath);
        }
        else if (OperatingSystem.IsMacOS())
        {
            psi = new ProcessStartInfo("open")
            {
                UseShellExecute = false
            };
            psi.ArgumentList.Add(fullPath);
        }
        else
        {
            psi = new ProcessStartInfo("xdg-open")
            {
                UseShellExecute = false
            };
            psi.ArgumentList.Add(fullPath);
        }

        Process? process = Process.Start(psi);
        if (process is null)
        {
            throw new InvalidOperationException($"未能启动系统文件管理器打开目录：{fullPath}");
        }

        return fullPath;
    }
}
