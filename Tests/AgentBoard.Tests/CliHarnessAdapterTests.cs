using System.Text;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Tests;

public sealed class CliHarnessAdapterTests : IDisposable
{
    private readonly string _tempRoot;

    public CliHarnessAdapterTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-cli-tests-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理异常。
        }
    }

    // 行为: AgentBoard/CliCommandLineGuard对常规提示词放行而对超长或转义膨胀提示词拦截
    [Fact]
    public void ExceedsDirectArgLimit_DirectExecutable_ChecksEscapedAndUtf8Limits()
    {
        Assert.False(CliCommandLineGuard.ExceedsDirectArgLimit(
            "短提示词",
            ["run", "--json"],
            isWindowsCmdWrapper: false));

        string over24K = new('a', AdapterConsts.CLI_WINDOWS_SAFE_COMMAND_LINE_LENGTH + 1);
        Assert.True(CliCommandLineGuard.ExceedsDirectArgLimit(
            over24K,
            ["run", "--json"],
            isWindowsCmdWrapper: false));

        // 13,000 个引号或反斜杠原长未到 24,000，但经转义估算超过 26,000
        string escapeHeavy = new('"', 13_000);
        Assert.True(CliCommandLineGuard.ExceedsDirectArgLimit(
            escapeHeavy,
            ["run"],
            isWindowsCmdWrapper: false));

        // 结合较长 UTF-8 多字节文本：约 33,000 个 3 字节中文虽未超过 96 KB 仍超 24K 字符上限
        string utf8Mid = new('中', 12_000);
        Assert.False(CliCommandLineGuard.ExceedsDirectArgLimit(
            utf8Mid,
            ["run"],
            isWindowsCmdWrapper: false));
    }

    // 行为: AgentBoard/CliCommandLineGuard对Windows批处理包装器校验换行与长度上限
    [Fact]
    public void ExceedsDirectArgLimit_WindowsCmdWrapper_RejectsMultilineAndOver2K()
    {
        Assert.False(CliCommandLineGuard.ExceedsDirectArgLimit(
            "单行短提示词",
            ["run"],
            isWindowsCmdWrapper: true));

        Assert.True(CliCommandLineGuard.ExceedsDirectArgLimit(
            "第一行\n第二行",
            ["run"],
            isWindowsCmdWrapper: true));

        Assert.True(CliCommandLineGuard.ExceedsDirectArgLimit(
            new string('x', AdapterConsts.PASEO_CMD_PROMPT_SAFE_LENGTH + 1),
            ["run"],
            isWindowsCmdWrapper: true));
    }

    // 行为: AgentBoard/CliHarnessAdapter常规短提示词保持直接命令行参数模式而超长UTF8提示词自动切换stdin传输
    [Fact]
    public async Task LaunchAndSendPrompt_LongMultilineUtf8Prompt_UsesStdinTemplatesAndPreservesBytes()
    {
        string shortOut = Path.Combine(_tempRoot, "short-launch.txt");
        string longLaunchOut = Path.Combine(_tempRoot, "long-launch.txt");
        string longResumeOut = Path.Combine(_tempRoot, "long-resume.txt");

        string exe = OperatingSystem.IsWindows() ? ResolveWindowsPowerShellHost() : "sh";
        IReadOnlyList<string> shortArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-NonInteractive", "-Command", $"[System.IO.File]::WriteAllText('{EscapePsSingleQuoted(shortOut)}', '{{prompt}}', (New-Object System.Text.UTF8Encoding($false)))"]
            : ["-c", $"printf '%s' '{{prompt}}' > \"{shortOut}\""];
        IReadOnlyList<string> stdinLaunchArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-NonInteractive", "-Command", BuildPsReadStdinToFileCommand(longLaunchOut)]
            : ["-c", $"cat > \"{longLaunchOut}\""];
        IReadOnlyList<string> shortResumeArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-NonInteractive", "-Command", "exit 1"]
            : ["-c", "exit 1"];
        IReadOnlyList<string> stdinResumeArgs = OperatingSystem.IsWindows()
            ? ["-NoProfile", "-NonInteractive", "-Command", BuildPsReadStdinToFileCommand(longResumeOut)]
            : ["-c", $"cat > \"{longResumeOut}\""];

        CliHarnessAdapter adapter = new(new CliHarnessProfile
        {
            Name = "claude-code",
            Executable = exe,
            ArgumentTemplates = shortArgs,
            ResumeArgumentTemplates = shortResumeArgs,
            StdinArgumentTemplates = stdinLaunchArgs,
            StdinResumeArgumentTemplates = stdinResumeArgs,
            UseGuidSessionId = true
        }, _tempRoot);

        // 1) 短提示词走 ArgumentTemplates
        AdapterLaunchResult shortLaunched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 1, Title = "短提示", ExecutionMode = Enum_ExecutionMode.PlanOnly },
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            SessionTitle = "短提示",
            Prompt = "short-ok",
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        await WaitForProcessAndFileAsync(adapter, shortLaunched.SessionId, shortOut);
        Assert.Equal("short-ok", await File.ReadAllTextAsync(shortOut, Encoding.UTF8));

        // 2) 超长（>= 35,000 字符）含中文/换行/引号/反斜杠的提示词自动切换 stdin
        string longPrompt = BuildLongMultilinePrompt(35_000);
        AdapterLaunchResult longLaunched = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 397, Title = "超长启动", ExecutionMode = Enum_ExecutionMode.AutoImplement },
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            SessionTitle = "超长启动",
            Prompt = longPrompt,
            RepositoryRoot = _tempRoot
        }, CancellationToken.None);

        await WaitForProcessAndFileAsync(adapter, longLaunched.SessionId, longLaunchOut);
        string actualLaunch = await File.ReadAllTextAsync(longLaunchOut, Encoding.UTF8);
        Assert.Equal(longPrompt, actualLaunch);

        // 3) SendPromptToSessionAsync 超长文本自动切换 StdinResumeArgumentTemplates
        string longFollowUp = BuildLongMultilinePrompt(35_000, suffix: "\n[追发裁决指令]");
        bool resumed = await adapter.SendPromptToSessionAsync(longLaunched.SessionId, longFollowUp, CancellationToken.None);
        Assert.True(resumed);

        await WaitForProcessAndFileAsync(adapter, longLaunched.SessionId, longResumeOut);
        string actualResume = await File.ReadAllTextAsync(longResumeOut, Encoding.UTF8);
        Assert.Equal(longFollowUp, actualResume);
    }

    private static string ResolveWindowsPowerShellHost()
    {
        string? pathEnv = Environment.GetEnvironmentVariable("PATH");
        if (!string.IsNullOrWhiteSpace(pathEnv))
        {
            foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
            {
                string candidate = Path.Combine(dir.Trim(), "pwsh.exe");
                if (File.Exists(candidate))
                {
                    return "pwsh";
                }
            }
        }

        return "powershell";
    }

    private static async Task WaitForProcessAndFileAsync(CliHarnessAdapter adapter, string sessionId, string filePath)
    {
        for (int i = 0; i < 400; i++)
        {
            AdapterSessionStatus status = await adapter.GetSessionStatusAsync(sessionId, CancellationToken.None);
            if (status.RunState == Enum_SessionRunState.Exited && File.Exists(filePath))
            {
                return;
            }

            await Task.Delay(50);
        }

        Assert.True(File.Exists(filePath), $"等待子进程写入输出文件超时：{filePath}");
    }

    private static string BuildPsReadStdinToFileCommand(string outputPath)
    {
        string escaped = EscapePsSingleQuoted(outputPath);
        return $"$r = New-Object System.IO.StreamReader([Console]::OpenStandardInput(), [System.Text.Encoding]::UTF8); $t = $r.ReadToEnd(); [System.IO.File]::WriteAllText('{escaped}', $t, (New-Object System.Text.UTF8Encoding($false)))";
    }

    private static string EscapePsSingleQuoted(string value) => value.Replace("'", "''", StringComparison.Ordinal);

    private static string BuildLongMultilinePrompt(int minLength, string suffix = "")
    {
        const string chunk = "工单 #397 测试 \"双引号\" '单引号' 与 \\反斜杠\\ D:\\Workspace\\GalaxyBox\\Engine\\src\n";
        StringBuilder sb = new(minLength + chunk.Length + suffix.Length);
        while (sb.Length < minLength)
        {
            sb.Append(chunk);
        }

        sb.Append(suffix);
        return sb.ToString();
    }
}
