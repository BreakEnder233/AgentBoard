namespace AgentBoard.Server.Services;

public sealed record FileSystemBreadcrumb(string Label, string FullPath);

public sealed record FileSystemQuickAccessItem(string Label, string FullPath, string Kind);

public sealed record FileSystemEntry(
    string Name,
    string FullPath,
    bool IsDirectory,
    bool IsGitRepository,
    long? SizeBytes,
    string VcsKind = "Directory");

public sealed record FileSystemBrowseResult(
    string CurrentPath,
    string? ParentPath,
    bool IsRootList,
    bool IsGitRepository,
    bool RequestedPathMissing,
    IReadOnlyList<FileSystemBreadcrumb> Breadcrumbs,
    IReadOnlyList<FileSystemQuickAccessItem> QuickAccess,
    IReadOnlyList<FileSystemEntry> Entries,
    bool Truncated,
    string VcsKind = "Directory");

public sealed record CreateDirectoryResult(string FullPath, string Name);

/// <summary>
/// 本地文件系统浏览与新建目录服务，供 Web 与 MCP 客户端的路径选择器使用。
/// </summary>
public static class FileSystemBrowseService
{
    private const int MAX_ENTRIES = 500;
    private const string ROOTS_SENTINEL = "__roots__";

    public static FileSystemBrowseResult Browse(
        string? path,
        string? mode = "directory",
        bool includeHidden = false,
        IEnumerable<string>? quickRoots = null)
    {
        bool includeFiles = string.Equals(mode, "all", StringComparison.OrdinalIgnoreCase)
            || string.Equals(mode, "file", StringComparison.OrdinalIgnoreCase);
        List<FileSystemQuickAccessItem> quickAccess = BuildQuickAccess(quickRoots);

        string trimmed = (path ?? string.Empty).Trim();
        if (string.IsNullOrEmpty(trimmed) || string.Equals(trimmed, ROOTS_SENTINEL, StringComparison.OrdinalIgnoreCase))
        {
            return BuildRootsResult(quickAccess, requestedPathMissing: false);
        }

        string normalized;
        try
        {
            normalized = Path.GetFullPath(trimmed);
        }
        catch
        {
            return BuildRootsResult(quickAccess, requestedPathMissing: true);
        }

        bool requestedMissing = false;
        if (!Directory.Exists(normalized))
        {
            requestedMissing = true;
            string? candidate = normalized;
            while (!string.IsNullOrEmpty(candidate) && !Directory.Exists(candidate))
            {
                DirectoryInfo? parent = Directory.GetParent(candidate);
                candidate = parent?.FullName;
            }

            if (string.IsNullOrEmpty(candidate) || !Directory.Exists(candidate))
            {
                return BuildRootsResult(quickAccess, requestedPathMissing: true);
            }

            normalized = candidate;
        }

        DirectoryInfo dirInfo = new(normalized);
        string? parentPath = dirInfo.Parent?.FullName;
        List<FileSystemBreadcrumb> breadcrumbs = BuildBreadcrumbs(dirInfo);
        string currentVcs = SafeDetectVcsKind(dirInfo.FullName);
        bool currentIsGit = string.Equals(currentVcs, "Git", StringComparison.Ordinal);

        List<FileSystemEntry> entries = [];
        bool truncated = false;

        try
        {
            IEnumerable<DirectoryInfo> dirs = dirInfo.EnumerateDirectories()
                .Where(d => includeHidden || !IsHiddenEntry(d))
                .OrderBy(d => d.Name, StringComparer.OrdinalIgnoreCase);

            foreach (DirectoryInfo sub in dirs)
            {
                if (entries.Count >= MAX_ENTRIES)
                {
                    truncated = true;
                    break;
                }

                string subVcs = SafeDetectVcsKind(sub.FullName);
                entries.Add(new FileSystemEntry(
                    Name: sub.Name,
                    FullPath: sub.FullName,
                    IsDirectory: true,
                    IsGitRepository: string.Equals(subVcs, "Git", StringComparison.Ordinal),
                    SizeBytes: null,
                    VcsKind: subVcs));
            }

            if (includeFiles && !truncated)
            {
                IEnumerable<FileInfo> files = dirInfo.EnumerateFiles()
                    .Where(f => includeHidden || !IsHiddenEntry(f))
                    .OrderBy(f => f.Name, StringComparer.OrdinalIgnoreCase);

                foreach (FileInfo file in files)
                {
                    if (entries.Count >= MAX_ENTRIES)
                    {
                        truncated = true;
                        break;
                    }

                    long? size = null;
                    try
                    {
                        size = file.Length;
                    }
                    catch
                    {
                        // 忽略无权读取大小的文件。
                    }

                    entries.Add(new FileSystemEntry(
                        Name: file.Name,
                        FullPath: file.FullName,
                        IsDirectory: false,
                        IsGitRepository: false,
                        SizeBytes: size));
                }
            }
        }
        catch (UnauthorizedAccessException)
        {
            // 无权访问时返回空条目并允许继续返回上级。
        }
        catch (IOException)
        {
            // 设备不可用或短暂 IO 错误时降级为空列表。
        }

        return new FileSystemBrowseResult(
            CurrentPath: dirInfo.FullName,
            ParentPath: parentPath,
            IsRootList: false,
            IsGitRepository: currentIsGit,
            RequestedPathMissing: requestedMissing,
            Breadcrumbs: breadcrumbs,
            QuickAccess: quickAccess,
            Entries: entries,
            Truncated: truncated,
            VcsKind: currentVcs);
    }

    public static CreateDirectoryResult CreateDirectory(string parentPath, string folderName)
    {
        if (string.IsNullOrWhiteSpace(parentPath))
        {
            throw new ArgumentException("父目录路径不能为空。");
        }

        string trimmedParent = Path.GetFullPath(parentPath.Trim());
        if (!Directory.Exists(trimmedParent))
        {
            throw new DirectoryNotFoundException($"父目录不存在：{trimmedParent}");
        }

        string cleanName = (folderName ?? string.Empty).Trim();
        if (string.IsNullOrEmpty(cleanName) || cleanName is "." or "..")
        {
            throw new ArgumentException("文件夹名称无效。");
        }

        if (cleanName.IndexOfAny(['/', '\\']) >= 0 || cleanName.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0)
        {
            throw new ArgumentException("文件夹名称不能包含路径分隔符或非法字符。");
        }

        string combined = Path.GetFullPath(Path.Combine(trimmedParent, cleanName));
        string parentWithSep = trimmedParent.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        if (!combined.StartsWith(parentWithSep, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
        {
            throw new ArgumentException("文件夹路径越界，已拒绝创建。");
        }

        DirectoryInfo created = Directory.CreateDirectory(combined);
        return new CreateDirectoryResult(created.FullName, created.Name);
    }

    private static FileSystemBrowseResult BuildRootsResult(
        List<FileSystemQuickAccessItem> quickAccess,
        bool requestedPathMissing)
    {
        List<FileSystemEntry> entries = [];
        try
        {
            foreach (DriveInfo drive in DriveInfo.GetDrives())
            {
                if (!drive.IsReady)
                {
                    continue;
                }

                string label = string.IsNullOrWhiteSpace(drive.VolumeLabel)
                    ? drive.Name.TrimEnd('\\')
                    : $"{drive.Name.TrimEnd('\\')} ({drive.VolumeLabel})";
                entries.Add(new FileSystemEntry(
                    Name: label,
                    FullPath: drive.RootDirectory.FullName,
                    IsDirectory: true,
                    IsGitRepository: false,
                    SizeBytes: null));
            }
        }
        catch
        {
            // 忽略枚举驱动器异常。
        }

        if (entries.Count == 0)
        {
            string root = Path.GetPathRoot(Environment.CurrentDirectory) ?? "/";
            entries.Add(new FileSystemEntry(root, root, true, false, null));
        }

        return new FileSystemBrowseResult(
            CurrentPath: string.Empty,
            ParentPath: null,
            IsRootList: true,
            IsGitRepository: false,
            RequestedPathMissing: requestedPathMissing,
            Breadcrumbs: [],
            QuickAccess: quickAccess,
            Entries: entries,
            Truncated: false);
    }

    private static List<FileSystemQuickAccessItem> BuildQuickAccess(IEnumerable<string>? quickRoots)
    {
        List<FileSystemQuickAccessItem> items = [];
        HashSet<string> seen = new(OperatingSystem.IsWindows() ? StringComparer.OrdinalIgnoreCase : StringComparer.Ordinal);

        void TryAdd(string label, string? fullPath, string kind)
        {
            if (string.IsNullOrWhiteSpace(fullPath))
            {
                return;
            }

            try
            {
                string normalized = Path.GetFullPath(fullPath.Trim());
                if (Directory.Exists(normalized) && seen.Add(normalized))
                {
                    items.Add(new FileSystemQuickAccessItem(label, normalized, kind));
                }
            }
            catch
            {
                // 忽略非法路径。
            }
        }

        string userProfile = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        TryAdd("用户主目录", userProfile, "home");
        TryAdd("桌面", Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), "desktop");
        TryAdd("文档", Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), "docs");

        if (quickRoots is not null)
        {
            foreach (string raw in quickRoots)
            {
                if (string.IsNullOrWhiteSpace(raw))
                {
                    continue;
                }

                try
                {
                    string norm = Path.GetFullPath(raw.Trim());
                    if (Directory.Exists(norm))
                    {
                        string name = Path.GetFileName(norm.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar));
                        TryAdd(string.IsNullOrEmpty(name) ? norm : name, norm, "repo");
                        string? parent = Directory.GetParent(norm)?.FullName;
                        if (!string.IsNullOrWhiteSpace(parent))
                        {
                            string parentName = Path.GetFileName(parent.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar));
                            TryAdd(string.IsNullOrEmpty(parentName) ? parent : $"{parentName}/", parent, "workspace");
                        }
                    }
                }
                catch
                {
                    // 忽略无效快捷路径。
                }
            }
        }

        try
        {
            foreach (DriveInfo drive in DriveInfo.GetDrives())
            {
                if (drive.IsReady)
                {
                    TryAdd(drive.Name.TrimEnd('\\'), drive.RootDirectory.FullName, "drive");
                }
            }
        }
        catch
        {
            // 忽略枚举驱动器异常。
        }

        return items;
    }

    private static List<FileSystemBreadcrumb> BuildBreadcrumbs(DirectoryInfo dirInfo)
    {
        List<FileSystemBreadcrumb> chain = [];
        DirectoryInfo? cursor = dirInfo;
        while (cursor is not null)
        {
            string label = string.IsNullOrEmpty(cursor.Name)
                ? cursor.FullName.TrimEnd('\\')
                : cursor.Name.TrimEnd('\\');
            chain.Add(new FileSystemBreadcrumb(string.IsNullOrEmpty(label) ? cursor.FullName : label, cursor.FullName));
            cursor = cursor.Parent;
        }
        chain.Reverse();
        return chain;
    }

    private static bool IsHiddenEntry(FileSystemInfo info)
    {
        if (info.Name.StartsWith('.'))
        {
            return true;
        }

        try
        {
            return (info.Attributes & FileAttributes.Hidden) != 0;
        }
        catch
        {
            return false;
        }
    }

    private static string DetectVcsKind(string dirPath)
    {
        if (IsGitDir(dirPath))
        {
            return "Git";
        }

        if (Directory.Exists(Path.Combine(dirPath, ".svn")))
        {
            return "Svn";
        }

        return "Directory";
    }

    private static string SafeDetectVcsKind(string dirPath)
    {
        try
        {
            return DetectVcsKind(dirPath);
        }
        catch
        {
            return "Directory";
        }
    }

    private static bool IsGitDir(string dirPath)
    {
        string dotGit = Path.Combine(dirPath, ".git");
        return Directory.Exists(dotGit) || File.Exists(dotGit);
    }

    private static bool SafeIsGitDir(string dirPath)
    {
        try
        {
            return IsGitDir(dirPath);
        }
        catch
        {
            return false;
        }
    }
}
