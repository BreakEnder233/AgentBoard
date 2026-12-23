using System.Text;
using AgentBoard.Adapters.Cli;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;

namespace AgentBoard.Tests.TestHelpers;

/// <summary>
/// 统一测试 CLI 子进程桩脚本与捕获等待基座：
/// 1) 轻量 .cmd/.sh 桩脚本统一先写 .tmp 临时文件再原子重命名（move /Y / mv -f），彻底规避 Windows 多行 >> 重定向与轮询读锁冲突；
/// 2) 轮询读取统一采用 FileShare.ReadWrite | FileShare.Delete，绝不阻断子进程写句柄；
/// 3) 轮询等待默认 ≥25s 且支持校验 CliHarnessAdapter 会话退出态，超时附带完整诊断上下文。
/// </summary>
internal static class TestCliStubHelper
{
    public const string DEFAULT_END_MARKER = "END_CAPTURE";
    public static readonly TimeSpan DefaultTimeout = TimeSpan.FromSeconds(25);
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);

    /// <summary>
    /// 创建跨平台轻量级 CLI 环境变量 / 参数 / stdin 捕获脚本（写 .tmp 后原子发布到 captureFile）。
    /// </summary>
    public static string CreateAtomicCaptureScript(
        string directory,
        string baseName,
        string captureFile,
        bool captureStdin = true,
        string endMarker = DEFAULT_END_MARKER)
    {
        Directory.CreateDirectory(directory);
        string tmpFile = $"{captureFile}.tmp";

        if (OperatingSystem.IsWindows())
        {
            string path = Path.Combine(directory, $"{baseName}.cmd");
            StringBuilder sb = new();
            sb.Append("@echo off\r\n");
            // 重定向放行首（>"..." echo ... / >>"..." echo ...），防止环境变量以数字 0-9 结尾时被 cmd.exe 误解析为句柄重定向（如 0>> / 2>>）。
            sb.Append($">\"{tmpFile}\" echo ROLE=%AGENTBOARD_ROLE%\r\n");
            sb.Append($">>\"{tmpFile}\" echo PROFILE=%AGENTBOARD_TOOL_PROFILE%\r\n");
            sb.Append($">>\"{tmpFile}\" echo REPO=%AGENTBOARD_REPO_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo TASK=%AGENTBOARD_TASK_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo SID=%AGENTBOARD_SESSION_ID%\r\n");
            sb.Append($">>\"{tmpFile}\" echo URL=%AGENTBOARD_SERVER_URL%\r\n");
            sb.Append($">>\"{tmpFile}\" echo ARGS=%*\r\n");
            if (captureStdin)
            {
                sb.Append($">>\"{tmpFile}\" findstr \"^\"\r\n");
            }
            if (!string.IsNullOrEmpty(endMarker))
            {
                sb.Append($">>\"{tmpFile}\" echo {endMarker}\r\n");
            }
            sb.Append($"move /Y \"{tmpFile}\" \"{captureFile}\" >nul\r\n");
            sb.Append("exit /b 0\r\n");
            File.WriteAllText(path, sb.ToString(), Encoding.ASCII);
            return path;
        }
        else
        {
            string path = Path.Combine(directory, $"{baseName}.sh");
            StringBuilder sb = new();
            sb.Append("#!/bin/sh\n");
            sb.Append($"printf 'ROLE=%s\\nPROFILE=%s\\nREPO=%s\\nTASK=%s\\nSID=%s\\nURL=%s\\nARGS=%s\\n' \"$AGENTBOARD_ROLE\" \"$AGENTBOARD_TOOL_PROFILE\" \"$AGENTBOARD_REPO_ID\" \"$AGENTBOARD_TASK_ID\" \"$AGENTBOARD_SESSION_ID\" \"$AGENTBOARD_SERVER_URL\" \"$*\" > \"{tmpFile}\"\n");
            if (captureStdin)
            {
                sb.Append($"cat >> \"{tmpFile}\"\n");
            }
            if (!string.IsNullOrEmpty(endMarker))
            {
                sb.Append($"printf '\\n{endMarker}\\n' >> \"{tmpFile}\"\n");
            }
            sb.Append($"mv -f \"{tmpFile}\" \"{captureFile}\"\n");
            sb.Append("exit 0\n");
            File.WriteAllText(path, sb.ToString(), Utf8NoBom);
            File.SetUnixFileMode(path, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return path;
        }
    }

    /// <summary>
    /// 创建仅捕获命令行参数的轻量原子脚本（可选消费 stdin 防止大输入管道写阻塞）。
    /// </summary>
    public static string CreateAtomicArgsCaptureScript(
        string directory,
        string baseName,
        string captureFile,
        bool drainStdin = false)
    {
        Directory.CreateDirectory(directory);
        string tmpFile = $"{captureFile}.tmp";

        if (OperatingSystem.IsWindows())
        {
            string path = Path.Combine(directory, $"{baseName}.cmd");
            StringBuilder sb = new();
            sb.Append("@echo off\r\n");
            sb.Append($"> \"{tmpFile}\" echo %*\r\n");
            if (drainStdin)
            {
                sb.Append("more > nul\r\n");
            }
            sb.Append($"move /Y \"{tmpFile}\" \"{captureFile}\" >nul\r\n");
            sb.Append("exit /b 0\r\n");
            File.WriteAllText(path, sb.ToString(), Encoding.ASCII);
            return path;
        }
        else
        {
            string path = Path.Combine(directory, $"{baseName}.sh");
            StringBuilder sb = new();
            sb.Append("#!/bin/sh\n");
            sb.Append($"printf '%s\\n' \"$*\" > \"{tmpFile}\"\n");
            if (drainStdin)
            {
                sb.Append("cat > /dev/null\n");
            }
            sb.Append($"mv -f \"{tmpFile}\" \"{captureFile}\"\n");
            sb.Append("exit 0\n");
            File.WriteAllText(path, sb.ToString(), Utf8NoBom);
            File.SetUnixFileMode(path, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            return path;
        }
    }

    /// <summary>
    /// 使用 FileShare.ReadWrite | FileShare.Delete 安全读取文件内容，绝不与外部子进程写句柄冲突。
    /// </summary>
    public static async Task<string> ReadAllTextSharedAsync(
        string filePath,
        Encoding? encoding = null,
        CancellationToken cancellationToken = default)
    {
        await using FileStream fs = new(
            filePath,
            FileMode.Open,
            FileAccess.Read,
            FileShare.ReadWrite | FileShare.Delete);
        using StreamReader reader = new(fs, encoding ?? Encoding.UTF8);
        return await reader.ReadToEndAsync(cancellationToken).ConfigureAwait(false);
    }

    /// <summary>
    /// 等待捕获文件就绪并返回完整文本：若提供 adapter 与 sessionId，同时校验子进程进入 Exited 状态。
    /// </summary>
    public static async Task<string> WaitForCaptureFileAsync(
        string filePath,
        TimeSpan? timeout = null,
        CliHarnessAdapter? adapter = null,
        string? sessionId = null,
        string? requiredMarker = DEFAULT_END_MARKER,
        CancellationToken cancellationToken = default)
    {
        DateTimeOffset deadline = DateTimeOffset.UtcNow + (timeout ?? DefaultTimeout);
        string? lastText = null;
        AdapterSessionStatus? lastStatus = null;

        while (DateTimeOffset.UtcNow < deadline)
        {
            cancellationToken.ThrowIfCancellationRequested();

            bool processExited = true;
            if (adapter is not null && !string.IsNullOrWhiteSpace(sessionId))
            {
                lastStatus = await adapter.GetSessionStatusAsync(sessionId, cancellationToken).ConfigureAwait(false);
                processExited = lastStatus.RunState == Enum_SessionRunState.Exited;
            }

            if (processExited && File.Exists(filePath))
            {
                try
                {
                    string text = await ReadAllTextSharedAsync(filePath, Encoding.UTF8, cancellationToken).ConfigureAwait(false);
                    lastText = text;
                    bool markerMatched = string.IsNullOrEmpty(requiredMarker)
                        ? !string.IsNullOrWhiteSpace(text)
                        : text.Contains(requiredMarker, StringComparison.Ordinal);
                    if (markerMatched)
                    {
                        return text;
                    }
                }
                catch
                {
                    // 等待子进程完成写入或原子重命名
                }
            }

            await Task.Delay(30, cancellationToken).ConfigureAwait(false);
        }

        string tmpPath = $"{filePath}.tmp";
        throw new TimeoutException(
            $"等待捕获文件超时：{filePath} (exists={File.Exists(filePath)}, tmpExists={File.Exists(tmpPath)}, " +
            $"sessionState={lastStatus?.RunState}, sessionSummary={lastStatus?.Summary ?? "<null>"}, " +
            $"lastTextLen={lastText?.Length ?? 0})");
    }
}
