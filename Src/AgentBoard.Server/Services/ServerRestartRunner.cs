using System.Diagnostics;
using System.Globalization;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;

namespace AgentBoard.Server.Services;

/// <summary>
/// 独立短生命周期重启助手（通过 --restart-server 启动）：
/// 等待旧 AgentBoard.Server 进程退出并释放端口后，以相同监听配置拉起新守护进程，并等待健康检查通过后清理状态锁。
/// </summary>
public static class ServerRestartRunner
{
    private const int OLD_PROCESS_WAIT_TIMEOUT_SECONDS = 10;
    private const int PORT_RELEASE_SETTLE_MS = 250;
    private const int HEALTH_CHECK_TIMEOUT_SECONDS = 25;

    public static async Task<int> RunAsync(
        int oldPid,
        string host,
        int port,
        string? userHomePath,
        string? explicitRepoPath,
        string? explicitConfigPath,
        string? lockToken)
    {
        PaseoCliRunner.ClearCurrentProcessTransientPaseoContextEnvVars();

        string resolvedUserHome = UserBoardConfigStore.ResolveUserHomeDirectory(userHomePath);
        string effectiveHost = string.IsNullOrWhiteSpace(host) ? BoardCoreConsts.DEFAULT_HOST : host.Trim();
        int effectivePort = port > 0 ? port : BoardCoreConsts.DEFAULT_PORT;

        try
        {
            await WaitForOldProcessExitAsync(oldPid).ConfigureAwait(false);
            await Task.Delay(PORT_RELEASE_SETTLE_MS).ConfigureAwait(false);

            ServerHostInvocation invocation = ServerHostCommandResolver.ResolveCurrent(resolvedUserHome);
            List<string> daemonArgs =
            [
                "--daemon",
                "--host",
                effectiveHost,
                "--port",
                effectivePort.ToString(CultureInfo.InvariantCulture),
                "--user-home",
                resolvedUserHome
            ];

            if (!string.IsNullOrWhiteSpace(explicitRepoPath))
            {
                daemonArgs.Add("--repo");
                daemonArgs.Add(explicitRepoPath);
            }

            if (!string.IsNullOrWhiteSpace(explicitConfigPath))
            {
                daemonArgs.Add("--config");
                daemonArgs.Add(explicitConfigPath);
            }

            ProcessStartInfo startInfo = invocation.CreateProcessStartInfo(daemonArgs, useShellExecuteHidden: true);
            if (!startInfo.UseShellExecute)
            {
                startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_WORKSPACE_ID);
                startInfo.Environment.Remove(AdapterConsts.ENV_PASEO_AGENT_CWD);
            }

            Process? launched = Process.Start(startInfo);
            if (launched is null)
            {
                return 1;
            }

            bool healthy = await WaitForHealthyAsync(effectiveHost, effectivePort).ConfigureAwait(false);
            return healthy ? 0 : 2;
        }
        catch
        {
            return 1;
        }
        finally
        {
            ServerLifecycleStateHelper.ClearState(resolvedUserHome, lockToken);
        }
    }

    private static async Task WaitForOldProcessExitAsync(int oldPid)
    {
        if (oldPid <= 0 || oldPid == Environment.ProcessId)
        {
            return;
        }

        Process? oldProc = null;
        try
        {
            oldProc = Process.GetProcessById(oldPid);
        }
        catch (ArgumentException)
        {
            return;
        }
        catch (InvalidOperationException)
        {
            return;
        }

        using (oldProc)
        {
            using CancellationTokenSource waitCts = new(TimeSpan.FromSeconds(OLD_PROCESS_WAIT_TIMEOUT_SECONDS));
            try
            {
                if (!oldProc.HasExited)
                {
                    await oldProc.WaitForExitAsync(waitCts.Token).ConfigureAwait(false);
                }

                return;
            }
            catch (OperationCanceledException)
            {
                // 超时后尝试强制结束旧进程，避免端口长期占用导致重启失败。
            }
            catch
            {
                return;
            }

            try
            {
                if (!oldProc.HasExited)
                {
                    oldProc.Kill(entireProcessTree: false);
                    using CancellationTokenSource killWaitCts = new(TimeSpan.FromSeconds(3));
                    await oldProc.WaitForExitAsync(killWaitCts.Token).ConfigureAwait(false);
                }
            }
            catch
            {
                // 忽略旧进程退出竞态异常。
            }
        }
    }

    private static async Task<bool> WaitForHealthyAsync(string listenHost, int listenPort)
    {
        string connectHost = listenHost is "0.0.0.0" or "*" or "+" or "::"
            ? BoardCoreConsts.DEFAULT_HOST
            : listenHost;
        string statusUrl = $"http://{connectHost}:{listenPort}/api/system/status";

        using SocketsHttpHandler handler = new() { UseProxy = false };
        using HttpClient client = new(handler) { Timeout = TimeSpan.FromSeconds(2) };
        DateTimeOffset deadline = DateTimeOffset.UtcNow.AddSeconds(HEALTH_CHECK_TIMEOUT_SECONDS);
        while (DateTimeOffset.UtcNow < deadline)
        {
            try
            {
                using HttpResponseMessage response = await client.GetAsync(statusUrl).ConfigureAwait(false);
                if (response.IsSuccessStatusCode)
                {
                    return true;
                }
            }
            catch
            {
                // 服务尚未就绪，继续轮询。
            }

            await Task.Delay(350).ConfigureAwait(false);
        }

        return false;
    }
}
