using AgentBoard.Core.Enums;

namespace AgentBoard.Git.Vcs;

/// <summary>
/// 统一 VCS 仓库类型探测工具：合并全仓 .git（目录或 worktree 文件）与 .svn 目录探测，
/// 消除 Server / Git 层多处重复的文件系统裸探测逻辑。
/// </summary>
public static class VcsDetectionHelper
{
    public static bool IsGitDirectory(string? dirPath)
    {
        if (string.IsNullOrWhiteSpace(dirPath))
        {
            return false;
        }

        string dotGit = Path.Combine(dirPath, ".git");
        return Directory.Exists(dotGit) || File.Exists(dotGit);
    }

    public static bool SafeIsGitDirectory(string? dirPath)
    {
        try
        {
            return IsGitDirectory(dirPath);
        }
        catch
        {
            return false;
        }
    }

    public static bool IsSvnDirectory(string? dirPath)
    {
        if (string.IsNullOrWhiteSpace(dirPath))
        {
            return false;
        }

        return Directory.Exists(Path.Combine(dirPath, ".svn"));
    }

    public static Enum_VcsKind DetectVcsKind(string? dirPath)
    {
        if (IsGitDirectory(dirPath))
        {
            return Enum_VcsKind.Git;
        }

        if (IsSvnDirectory(dirPath))
        {
            return Enum_VcsKind.Svn;
        }

        return Enum_VcsKind.Directory;
    }

    public static Enum_VcsKind SafeDetectVcsKind(string? dirPath)
    {
        try
        {
            return DetectVcsKind(dirPath);
        }
        catch
        {
            return Enum_VcsKind.Directory;
        }
    }

    public static string DetectVcsKindName(string? dirPath) => DetectVcsKind(dirPath) switch
    {
        Enum_VcsKind.Git => "Git",
        Enum_VcsKind.Svn => "Svn",
        _ => "Directory"
    };

    public static string SafeDetectVcsKindName(string? dirPath) => SafeDetectVcsKind(dirPath) switch
    {
        Enum_VcsKind.Git => "Git",
        Enum_VcsKind.Svn => "Svn",
        _ => "Directory"
    };
}
