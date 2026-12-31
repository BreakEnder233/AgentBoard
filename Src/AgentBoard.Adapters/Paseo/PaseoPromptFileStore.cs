using System.Text;
using AgentBoard.Core.Constants;

namespace AgentBoard.Adapters.Paseo;

/// <summary>
/// Paseo 长提示词单轮指令落盘、过期临时文件清理与通过 <c>--prompt-file</c> 追发消息的临时文件存储。
/// </summary>
internal sealed class PaseoPromptFileStore
{
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);
    private readonly IPaseoCliRunner _cliRunner;

    public PaseoPromptFileStore(IPaseoCliRunner cliRunner)
    {
        _cliRunner = cliRunner;
    }

    public static async Task<string> WriteSingleTurnPromptFileAsync(
        long taskId,
        string promptContent,
        string? promptTempDirectory,
        CancellationToken cancellationToken) =>
        await WriteSingleTurnPromptFileCoreAsync(taskId.ToString(System.Globalization.CultureInfo.InvariantCulture), promptContent, promptTempDirectory, cancellationToken)
            .ConfigureAwait(false);

    public static async Task<string> WriteSingleTurnPromptFileForDelegationAsync(
        string runId,
        string promptContent,
        string? promptTempDirectory,
        CancellationToken cancellationToken)
    {
        string safeOwner = string.IsNullOrWhiteSpace(runId)
            ? "delegation"
            : runId.Trim().Replace('/', '_').Replace('\\', '_');
        return await WriteSingleTurnPromptFileCoreAsync(safeOwner, promptContent, promptTempDirectory, cancellationToken)
            .ConfigureAwait(false);
    }

    private static async Task<string> WriteSingleTurnPromptFileCoreAsync(
        string ownerTag,
        string promptContent,
        string? promptTempDirectory,
        CancellationToken cancellationToken)
    {
        string targetDir;
        bool usingGlobalTemp = false;
        if (!string.IsNullOrWhiteSpace(promptTempDirectory))
        {
            targetDir = promptTempDirectory;
        }
        else
        {
            targetDir = Path.Combine(Path.GetTempPath(), "agentboard-paseo-prompts");
            usingGlobalTemp = true;
        }

        Directory.CreateDirectory(targetDir);

        string filePath = Path.Combine(
            targetDir,
            $"dispatch-prompt-{ownerTag}-{Guid.NewGuid().ToString("N")[..8]}.md");
        await File.WriteAllTextAsync(
            filePath,
            promptContent,
            Utf8NoBom,
            cancellationToken).ConfigureAwait(false);

        if (ShouldRunRollingCleanup(targetDir, usingGlobalTemp))
        {
            CleanupExpiredAndOverflowPromptFiles(
                targetDir,
                maxAge: TimeSpan.FromDays(7),
                maxRetainedCount: BoardCoreConsts.MAX_RETAINED_INTERNAL_DISPATCH_PROMPTS,
                minRetentionWindow: TimeSpan.FromMinutes(BoardCoreConsts.INTERNAL_DISPATCH_PROMPT_MIN_RETENTION_MINUTES));
        }

        return filePath.Replace('\\', '/');
    }

    public static string BuildSingleTurnPromptInstruction(long taskId, string sessionTitle, string writtenPromptFile)
    {
        // 保持单行，避免 Windows .cmd 封装层截断多行参数；路径统一使用 '/' 避免 Windows 混斜杠。
        string safeTitle = sessionTitle.Replace('\r', ' ').Replace('\n', ' ');
        string normalizedPath = writtenPromptFile.Replace('\\', '/');
        return $"工单 #{taskId}（{safeTitle}）完整任务指令已写入：{normalizedPath} 。请立即使用文件读取工具读取该文件全部内容并严格按指令直接开始执行，无需等待后续消息或回复就绪确认。";
    }

    public static string BuildSingleTurnPromptInstructionForDelegation(string runId, string sessionTitle, string writtenPromptFile)
    {
        string safeTitle = sessionTitle.Replace('\r', ' ').Replace('\n', ' ');
        string normalizedPath = writtenPromptFile.Replace('\\', '/');
        return $"只读委派 {runId}（{safeTitle}）完整指令已写入：{normalizedPath} 。请立即使用文件读取工具读取该文件全部内容并严格按只读指令直接开始执行，无需等待后续消息或回复就绪确认。";
    }

    public static void TryDeleteFileQuietly(string? filePath)
    {
        if (string.IsNullOrWhiteSpace(filePath))
        {
            return;
        }

        try
        {
            if (File.Exists(filePath))
            {
                File.Delete(filePath);
            }
        }
        catch
        {
            // 忽略提示词文件清理异常。
        }
    }

    public async Task SendPromptViaTempFileAsync(
        string agentId,
        string prompt,
        string? workingDir,
        Func<PaseoCliResult, string> extractErrorMessage,
        CancellationToken cancellationToken,
        string behavior = "queue")
    {
        string effectiveBehavior = string.IsNullOrWhiteSpace(behavior) ? "queue" : behavior.Trim();
        string tempFile = Path.Combine(Path.GetTempPath(), $"agentboard-paseo-prompt-{Guid.NewGuid():N}.txt");
        try
        {
            await File.WriteAllTextAsync(tempFile, prompt, Utf8NoBom, cancellationToken).ConfigureAwait(false);
            PaseoCliResult sendResult = await _cliRunner
                .RunAsync(
                    ["send", agentId, "--no-wait", "--behavior", effectiveBehavior, "--prompt-file", tempFile, "--json"],
                    workingDir,
                    cancellationToken)
                .ConfigureAwait(false);

            if (!sendResult.IsSuccess)
            {
                throw new InvalidOperationException($"Paseo 会话 {agentId} 已创建，但投递完整任务指令失败：{extractErrorMessage(sendResult)}");
            }
        }
        finally
        {
            TryDeleteFileQuietly(tempFile);
        }
    }

    internal static bool ShouldRunRollingCleanup(string targetDir, bool usingGlobalTemp)
    {
        if (usingGlobalTemp)
        {
            return true;
        }

        if (string.IsNullOrWhiteSpace(targetDir))
        {
            return false;
        }

        string trimmed = targetDir.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string leafName = Path.GetFileName(trimmed);
        return string.Equals(leafName, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME, StringComparison.OrdinalIgnoreCase);
    }

    internal static void CleanupExpiredAndOverflowPromptFiles(
        string dir,
        TimeSpan maxAge,
        int maxRetainedCount,
        TimeSpan minRetentionWindow,
        DateTime? utcNowOverride = null)
    {
        try
        {
            if (!Directory.Exists(dir))
            {
                return;
            }

            DateTime nowUtc = utcNowOverride ?? DateTime.UtcNow;
            DateTime ttlCutoffUtc = nowUtc - maxAge;
            DateTime minRetentionCutoffUtc = nowUtc - minRetentionWindow;
            int retainLimit = Math.Max(0, maxRetainedCount);

            List<(string Path, DateTime LastWriteTimeUtc)> surviving = [];

            foreach (string path in Directory.EnumerateFiles(dir, "dispatch-prompt-*.md"))
            {
                DateTime lastWriteUtc;
                try
                {
                    if (!File.Exists(path))
                    {
                        continue;
                    }

                    lastWriteUtc = File.GetLastWriteTimeUtc(path);
                }
                catch
                {
                    continue;
                }

                if (lastWriteUtc < ttlCutoffUtc)
                {
                    TryDeleteFileQuietly(path);
                    continue;
                }

                surviving.Add((path, lastWriteUtc));
            }

            if (surviving.Count <= retainLimit)
            {
                return;
            }

            surviving.Sort(static (a, b) =>
            {
                int cmp = b.LastWriteTimeUtc.CompareTo(a.LastWriteTimeUtc);
                return cmp != 0 ? cmp : StringComparer.OrdinalIgnoreCase.Compare(b.Path, a.Path);
            });

            for (int i = retainLimit; i < surviving.Count; i++)
            {
                if (surviving[i].LastWriteTimeUtc < minRetentionCutoffUtc)
                {
                    TryDeleteFileQuietly(surviving[i].Path);
                }
            }
        }
        catch
        {
            // 忽略过期提示词文件清理异常。
        }
    }
}
