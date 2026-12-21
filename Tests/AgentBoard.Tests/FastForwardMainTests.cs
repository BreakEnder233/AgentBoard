using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using Xunit;

namespace AgentBoard.Tests;

public sealed class FastForwardMainTests : IDisposable
{
    private readonly string _rootDir;
    private readonly ProcessRunner _runner = new();

    public FastForwardMainTests()
    {
        _rootDir = Path.Combine(Path.GetTempPath(), $"ab-ffmain-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_rootDir);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_rootDir))
            {
                Directory.Delete(_rootDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录句柄占用。
        }
    }

    // 行为: AgentBoard/强制快进本地 main 抛弃本地脏改动与分叉提交并对齐远端，支持可选清理未跟踪文件
    [Fact]
    public async Task ForceFastForwardLocalMain_DiscardsLocalChangesAndDivergedCommits_AndRespectsCleanUntrackedFlag()
    {
        string remoteDir = Path.Combine(_rootDir, "remote.git");
        string localDir = Path.Combine(_rootDir, "local");
        string peerDir = Path.Combine(_rootDir, "peer");

        await RunGitAsync(_rootDir, ["init", "--bare", "-b", "main", remoteDir]);
        await RunGitAsync(_rootDir, ["clone", "-c", "core.autocrlf=false", remoteDir, localDir]);
        await ConfigureGitUserAsync(localDir);

        File.WriteAllText(Path.Combine(localDir, "README.md"), "v1\n");
        await RunGitAsync(localDir, ["add", "README.md"]);
        await RunGitAsync(localDir, ["commit", "-m", "initial"]);
        await RunGitAsync(localDir, ["branch", "-M", "main"]);
        await RunGitAsync(localDir, ["push", "-u", "origin", "main"]);
        await RunGitAsync(remoteDir, ["symbolic-ref", "HEAD", "refs/heads/main"]);

        // 另一个克隆向远端推送新提交 v2
        await RunGitAsync(_rootDir, ["clone", "-c", "core.autocrlf=false", remoteDir, peerDir]);
        await ConfigureGitUserAsync(peerDir);
        File.WriteAllText(Path.Combine(peerDir, "README.md"), "v2-from-remote\n");
        await RunGitAsync(peerDir, ["add", "README.md"]);
        await RunGitAsync(peerDir, ["commit", "-m", "remote update"]);
        await RunGitAsync(peerDir, ["push", "origin", "main"]);
        string remoteHead = (await RunGitAsync(peerDir, ["rev-parse", "HEAD"])).StandardOutput.Trim();

        // 本地制造分叉提交 + 已跟踪文件未提交脏改动 + 未跟踪文件
        File.WriteAllText(Path.Combine(localDir, "README.md"), "local-diverged-commit\n");
        await RunGitAsync(localDir, ["add", "README.md"]);
        await RunGitAsync(localDir, ["commit", "-m", "local diverged"]);
        File.WriteAllText(Path.Combine(localDir, "README.md"), "local-uncommitted-dirty\n");
        string untrackedPath = Path.Combine(localDir, "untracked.tmp");
        File.WriteAllText(untrackedPath, "temp");

        BoardProjectConfig config = new()
        {
            RepositoryName = "TestRepo",
            RepositoryRoot = localDir,
            BaseBranch = "main",
            RemoteName = "origin",
            AutoPush = true
        };
        GitWorkspaceManager manager = new(config, _runner);

        // 1) 不清理未跟踪文件时：重置到远端提交且保留未跟踪文件
        FastForwardMainResult resultKeepUntracked = await manager.ForceFastForwardLocalMainAsync(
            cleanUntracked: false,
            CancellationToken.None);
        Assert.True(resultKeepUntracked.Succeeded, resultKeepUntracked.Message);
        Assert.Equal(remoteHead, resultKeepUntracked.NewCommitHash);
        Assert.False(resultKeepUntracked.CleanedUntracked);
        Assert.Equal("v2-from-remote\n", File.ReadAllText(Path.Combine(localDir, "README.md")));
        Assert.True(File.Exists(untrackedPath));

        // 2) 切到其他分支并勾选清理未跟踪文件时：强制切回 main 且清理未跟踪文件
        await RunGitAsync(localDir, ["checkout", "-b", "temp-branch"]);
        FastForwardMainResult resultClean = await manager.ForceFastForwardLocalMainAsync(
            cleanUntracked: true,
            CancellationToken.None);
        Assert.True(resultClean.Succeeded, resultClean.Message);
        Assert.True(resultClean.CleanedUntracked);
        Assert.False(File.Exists(untrackedPath));
        string currentBranch = (await RunGitAsync(localDir, ["rev-parse", "--abbrev-ref", "HEAD"])).StandardOutput.Trim();
        Assert.Equal("main", currentBranch);
    }

    private async Task ConfigureGitUserAsync(string repoDir)
    {
        await RunGitAsync(repoDir, ["config", "user.name", "Tester"]);
        await RunGitAsync(repoDir, ["config", "user.email", "tester@example.com"]);
        await RunGitAsync(repoDir, ["config", "core.autocrlf", "false"]);
    }

    private async Task<CommandExecutionResult> RunGitAsync(string workDir, IReadOnlyList<string> args)
    {
        CommandExecutionResult res = await _runner.RunAsync("git", args, workDir, TimeSpan.FromSeconds(30), CancellationToken.None);
        Assert.True(res.Succeeded, $"git {string.Join(' ', args)} failed: {res.CombinedOutput}");
        return res;
    }
}
