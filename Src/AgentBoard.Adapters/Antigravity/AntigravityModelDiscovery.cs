using System.Diagnostics;
using System.Text;
using AgentBoard.Adapters.Constants;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Antigravity;

/// <summary>
/// 通过本机 Antigravity CLI（agy models）发现真实可用模型列表，避免用户手工填写模型 ID。
/// </summary>
public static class AntigravityModelDiscovery
{
    private const int CLI_TIMEOUT_SECONDS = 10;

    public static async Task<IReadOnlyList<AdapterModelOption>> DiscoverFromCliAsync(CancellationToken cancellationToken = default)
    {
        string? agyExe = ResolveAgyExecutablePath();
        if (string.IsNullOrWhiteSpace(agyExe))
        {
            return [];
        }

        try
        {
            ProcessStartInfo startInfo = new()
            {
                FileName = agyExe,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                StandardOutputEncoding = Encoding.UTF8,
                StandardErrorEncoding = Encoding.UTF8
            };
            startInfo.ArgumentList.Add("models");

            using Process process = new() { StartInfo = startInfo };
            if (!process.Start())
            {
                return [];
            }

            Task<string> stdOutTask = process.StandardOutput.ReadToEndAsync(cancellationToken);
            Task<string> stdErrTask = process.StandardError.ReadToEndAsync(cancellationToken);

            using CancellationTokenSource timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            timeoutCts.CancelAfter(TimeSpan.FromSeconds(CLI_TIMEOUT_SECONDS));

            try
            {
                await process.WaitForExitAsync(timeoutCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
            {
                TryKillProcess(process);
                return [];
            }

            string stdOut = await stdOutTask.ConfigureAwait(false);
            _ = await stdErrTask.ConfigureAwait(false);
            if (process.ExitCode != 0 || string.IsNullOrWhiteSpace(stdOut))
            {
                return [];
            }

            return ParseAgyModelsOutput(stdOut);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch
        {
            return [];
        }
    }

    public static IReadOnlyList<AdapterModelOption> ParseAgyModelsOutput(string rawOutput)
    {
        if (string.IsNullOrWhiteSpace(rawOutput))
        {
            return [];
        }

        List<AdapterModelOption> result = [];
        HashSet<string> seen = new(StringComparer.OrdinalIgnoreCase);
        int order = 0;

        foreach (string rawLine in rawOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            string line = rawLine.Trim();
            if (string.IsNullOrWhiteSpace(line))
            {
                continue;
            }

            int tabIndex = line.IndexOf('\t');
            if (tabIndex <= 0)
            {
                continue;
            }

            string modelId = line[..tabIndex].Trim();
            string displayName = line[(tabIndex + 1)..].Trim();
            if (string.IsNullOrWhiteSpace(modelId) || !seen.Add(modelId))
            {
                continue;
            }

            result.Add(new AdapterModelOption
            {
                AdapterName = AdapterConsts.ADAPTER_ANTIGRAVITY,
                ModelId = modelId,
                DisplayName = string.IsNullOrWhiteSpace(displayName) ? modelId : displayName,
                Description = "Antigravity CLI 同步可用模型",
                Source = "antigravity-cli",
                IsCustom = false,
                SortOrder = order++
            });
        }

        return result;
    }

    public static string? ResolveAgyExecutablePath()
    {
        string? pathEnv = Environment.GetEnvironmentVariable("PATH");
        string[] extensions = OperatingSystem.IsWindows()
            ? ["", ".exe", ".cmd", ".bat"]
            : [""];

        if (!string.IsNullOrWhiteSpace(pathEnv))
        {
            foreach (string dir in pathEnv.Split(Path.PathSeparator, StringSplitOptions.RemoveEmptyEntries))
            {
                foreach (string ext in extensions)
                {
                    string candidate = Path.Combine(dir.Trim(), "agy" + ext);
                    if (File.Exists(candidate))
                    {
                        return candidate;
                    }
                }
            }
        }

        if (OperatingSystem.IsWindows())
        {
            string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            if (!string.IsNullOrWhiteSpace(localAppData))
            {
                string[] windowsCandidates =
                [
                    Path.Combine(localAppData, "agy", "bin", "agy.EXE"),
                    Path.Combine(localAppData, "agy", "bin", "agy.exe"),
                    Path.Combine(localAppData, "Programs", "agy", "bin", "agy.exe")
                ];
                foreach (string candidate in windowsCandidates)
                {
                    if (File.Exists(candidate))
                    {
                        return candidate;
                    }
                }
            }
        }
        else
        {
            string home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            string[] posixCandidates =
            [
                Path.Combine(home, ".local", "bin", "agy"),
                "/usr/local/bin/agy"
            ];
            foreach (string candidate in posixCandidates)
            {
                if (File.Exists(candidate))
                {
                    return candidate;
                }
            }
        }

        return null;
    }

    private static void TryKillProcess(Process process)
    {
        try
        {
            if (!process.HasExited)
            {
                process.Kill(entireProcessTree: true);
            }
        }
        catch
        {
            // 忽略清理异常。
        }
    }
}
