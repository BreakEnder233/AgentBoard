using System.Diagnostics;
using System.Text;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using Xunit;

namespace AgentBoard.Tests.TestHelpers;

/// <summary>
/// 统一测试 Git 与子进程基座：强制显式默认分支（-b main）、关闭 core.autocrlf 与 core.quotepath、
/// 设置测试提交者身份以及无 BOM UTF-8 子进程编码，消除本机与 GitHub Actions Runner 环境漂移。
/// </summary>
internal static class TestGitHelper
{
    public static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);

    public static async Task InitRepoAsync(
        IProcessRunner runner,
        string repoDir,
        string defaultBranch = "main",
        string userName = "Test User",
        string userEmail = "test@example.com",
        CancellationToken cancellationToken = default)
    {
        Directory.CreateDirectory(repoDir);
        await RunGitOrThrowAsync(runner, repoDir, ["init", "-b", defaultBranch], cancellationToken).ConfigureAwait(false);
        await ConfigureTestRepoDefaultsAsync(runner, repoDir, userName, userEmail, cancellationToken).ConfigureAwait(false);
    }

    public static async Task InitBareRepoAsync(
        IProcessRunner runner,
        string bareDir,
        string defaultBranch = "main",
        CancellationToken cancellationToken = default)
    {
        Directory.CreateDirectory(bareDir);
        await RunGitOrThrowAsync(runner, bareDir, ["init", "--bare", "-b", defaultBranch], cancellationToken).ConfigureAwait(false);
    }

    public static async Task CloneRepoAsync(
        IProcessRunner runner,
        string remoteDir,
        string targetDir,
        string branch = "main",
        string userName = "Test User",
        string userEmail = "test@example.com",
        CancellationToken cancellationToken = default)
    {
        string parent = Path.GetDirectoryName(Path.GetFullPath(targetDir)) ?? Path.GetTempPath();
        Directory.CreateDirectory(parent);
        await RunGitOrThrowAsync(runner, parent, ["clone", "-b", branch, remoteDir, targetDir], cancellationToken).ConfigureAwait(false);
        await ConfigureTestRepoDefaultsAsync(runner, targetDir, userName, userEmail, cancellationToken).ConfigureAwait(false);
    }

    public static async Task ConfigureTestRepoDefaultsAsync(
        IProcessRunner runner,
        string repoDir,
        string userName = "Test User",
        string userEmail = "test@example.com",
        CancellationToken cancellationToken = default)
    {
        await RunGitOrThrowAsync(runner, repoDir, ["config", "user.name", userName], cancellationToken).ConfigureAwait(false);
        await RunGitOrThrowAsync(runner, repoDir, ["config", "user.email", userEmail], cancellationToken).ConfigureAwait(false);
        await RunGitOrThrowAsync(runner, repoDir, ["config", "core.autocrlf", "false"], cancellationToken).ConfigureAwait(false);
        await RunGitOrThrowAsync(runner, repoDir, ["config", "core.quotepath", "false"], cancellationToken).ConfigureAwait(false);
    }

    public static async Task CommitAllAsync(
        IProcessRunner runner,
        string repoDir,
        string message,
        CancellationToken cancellationToken = default)
    {
        await RunGitOrThrowAsync(runner, repoDir, ["add", "-A"], cancellationToken).ConfigureAwait(false);
        await RunGitOrThrowAsync(runner, repoDir, ["commit", "-m", message], cancellationToken).ConfigureAwait(false);
    }

    public static async Task<CommandExecutionResult> RunGitOrThrowAsync(
        IProcessRunner runner,
        string workingDirectory,
        IReadOnlyList<string> args,
        CancellationToken cancellationToken = default)
    {
        CommandExecutionResult res = await runner
            .RunAsync(GitConsts.GIT_EXECUTABLE, args, workingDirectory, TimeSpan.FromSeconds(30), cancellationToken)
            .ConfigureAwait(false);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed in '{workingDirectory}': {res.CombinedOutput}");
        return res;
    }

    /// <summary>
    /// 构造强制无 BOM UTF-8 编码的跨平台 ProcessStartInfo，防止英文 Windows CI 默认 CP437 损坏中文输入输出。
    /// </summary>
    public static ProcessStartInfo CreateUtf8ProcessStartInfo(
        string fileName,
        string workingDirectory,
        bool redirectStandardInput = false)
    {
        ProcessStartInfo psi = new()
        {
            FileName = fileName,
            WorkingDirectory = workingDirectory,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardInput = redirectStandardInput,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };
        if (redirectStandardInput)
        {
            psi.StandardInputEncoding = Utf8NoBom;
        }

        return psi;
    }
}
