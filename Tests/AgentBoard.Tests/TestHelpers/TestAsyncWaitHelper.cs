using System.Diagnostics;
using System.Text;
using AgentBoard.Workflow.Engine;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Tests.TestHelpers;

/// <summary>
/// 统一测试异步等待与子进程超时执行基座：
/// 1) WaitUntilAsync：替代固定小次数 for+Task.Delay 与静默超时轮询，默认 15s 充裕预算并在超时时输出诊断上下文；
/// 2) WaitUntilWorkflowStepReadyAsync：等待工作流步骤落库进入 Running（且默认已落库 SessionId），彻底消除 2 核 CI 下抢在会话拉起完成前推进的半就绪竞态；
/// 3) RunProcessWithTimeoutAsync：异步并发排空 stdout/stderr、带显式 CancellationToken 的 WaitForExitAsync 与超时杀进程树保护。
/// </summary>
internal static class TestAsyncWaitHelper
{
    public static readonly TimeSpan DefaultTimeout = TimeSpan.FromSeconds(15);
    public static readonly TimeSpan DefaultProcessTimeout = TimeSpan.FromSeconds(20);
    private static readonly TimeSpan PostKillDrainTimeout = TimeSpan.FromSeconds(2);
    private static readonly UTF8Encoding Utf8NoBom = new(encoderShouldEmitUTF8Identifier: false);

    public readonly record struct ProcessRunResult(
        bool TimedOut,
        int ExitCode,
        string StandardOutput,
        string StandardError)
    {
        public bool Succeeded => !TimedOut && ExitCode == 0;
    }

    public static async Task WaitUntilAsync(
        Func<bool> condition,
        TimeSpan? timeout = null,
        int pollIntervalMs = 25,
        string? failureMessage = null,
        Func<string>? diagnosticsProvider = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(condition);
        TimeSpan effectiveTimeout = timeout ?? DefaultTimeout;
        int delayMs = Math.Max(10, pollIntervalMs);
        DateTimeOffset deadline = DateTimeOffset.UtcNow + effectiveTimeout;

        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (condition())
            {
                return;
            }

            if (DateTimeOffset.UtcNow >= deadline)
            {
                break;
            }

            await Task.Delay(delayMs, cancellationToken).ConfigureAwait(false);
        }

        if (condition())
        {
            return;
        }

        throw BuildTimeoutException(effectiveTimeout, failureMessage, diagnosticsProvider);
    }

    public static async Task WaitUntilAsync(
        Func<Task<bool>> condition,
        TimeSpan? timeout = null,
        int pollIntervalMs = 25,
        string? failureMessage = null,
        Func<string>? diagnosticsProvider = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(condition);
        TimeSpan effectiveTimeout = timeout ?? DefaultTimeout;
        int delayMs = Math.Max(10, pollIntervalMs);
        DateTimeOffset deadline = DateTimeOffset.UtcNow + effectiveTimeout;

        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (await condition().ConfigureAwait(false))
            {
                return;
            }

            if (DateTimeOffset.UtcNow >= deadline)
            {
                break;
            }

            await Task.Delay(delayMs, cancellationToken).ConfigureAwait(false);
        }

        if (await condition().ConfigureAwait(false))
        {
            return;
        }

        throw BuildTimeoutException(effectiveTimeout, failureMessage, diagnosticsProvider);
    }

    public static async Task<T> WaitUntilValueAsync<T>(
        Func<T?> probe,
        Func<T?, bool>? isReady = null,
        TimeSpan? timeout = null,
        int pollIntervalMs = 25,
        string? failureMessage = null,
        Func<string>? diagnosticsProvider = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(probe);
        Func<T?, bool> predicate = isReady ?? (static value => value is not null);
        TimeSpan effectiveTimeout = timeout ?? DefaultTimeout;
        int delayMs = Math.Max(10, pollIntervalMs);
        DateTimeOffset deadline = DateTimeOffset.UtcNow + effectiveTimeout;

        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();
            T? candidate = probe();
            if (predicate(candidate))
            {
                return candidate!;
            }

            if (DateTimeOffset.UtcNow >= deadline)
            {
                break;
            }

            await Task.Delay(delayMs, cancellationToken).ConfigureAwait(false);
        }

        T? finalCandidate = probe();
        if (predicate(finalCandidate))
        {
            return finalCandidate!;
        }

        throw BuildTimeoutException(effectiveTimeout, failureMessage, diagnosticsProvider);
    }

    /// <summary>
    /// 等待工作流运行切换到目标步骤且当前步骤执行记录已进入 Running（默认同时校验 SessionId 已落库）。
    /// </summary>
    public static async Task<WorkflowRunRecord> WaitUntilWorkflowStepReadyAsync(
        IWorkflowRunRepository repo,
        string runId,
        string expectedStepId,
        TimeSpan? timeout = null,
        bool requireSessionId = true,
        bool throwOnTerminal = true,
        int pollIntervalMs = 30,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(repo);
        TimeSpan effectiveTimeout = timeout ?? DefaultTimeout;
        int delayMs = Math.Max(10, pollIntervalMs);
        DateTimeOffset deadline = DateTimeOffset.UtcNow + effectiveTimeout;

        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();
            WorkflowRunRecord? run = repo.GetRun(runId);
            if (run is not null && string.Equals(run.CurrentStepId, expectedStepId, StringComparison.Ordinal))
            {
                WorkflowStepExecutionRecord? exec = !string.IsNullOrWhiteSpace(run.CurrentExecutionId)
                    ? repo.GetStepExecution(run.CurrentExecutionId)
                    : null;
                if (exec is not null
                    && exec.Status == WorkflowStepExecutionStatus.Running
                    && (!requireSessionId || !string.IsNullOrWhiteSpace(exec.SessionId)))
                {
                    return run;
                }
            }

            if (throwOnTerminal && run is not null && run.IsTerminal)
            {
                throw new InvalidOperationException(
                    $"工作流 {runId} 在进入目标步骤 '{expectedStepId}' 前意外终结：Status={run.Status}, CurrentStepId='{run.CurrentStepId}', LastError={run.LastError}");
            }

            if (DateTimeOffset.UtcNow >= deadline)
            {
                break;
            }

            await Task.Delay(delayMs, cancellationToken).ConfigureAwait(false);
        }

        WorkflowRunRecord? latest = repo.GetRun(runId);
        WorkflowStepExecutionRecord? latestExec = latest is not null && !string.IsNullOrWhiteSpace(latest.CurrentExecutionId)
            ? repo.GetStepExecution(latest.CurrentExecutionId)
            : null;
        throw new TimeoutException(
            $"等待工作流 {runId} 进入步骤 '{expectedStepId}' 就绪超时（{effectiveTimeout.TotalSeconds:0.##}s）：" +
            $"CurrentStepId='{latest?.CurrentStepId}', RunStatus={latest?.Status}, " +
            $"CurrentExecutionId='{latest?.CurrentExecutionId}', ExecStatus={latestExec?.Status}, " +
            $"ExecSessionId='{latestExec?.SessionId}', LastError={latest?.LastError}");
    }

    /// <summary>
    /// 启动子进程并并发异步排空 stdout/stderr，按超时等待退出并在超时后强杀整个进程树。
    /// </summary>
    public static async Task<ProcessRunResult> RunProcessWithTimeoutAsync(
        ProcessStartInfo startInfo,
        TimeSpan? timeout = null,
        string? standardInput = null,
        CancellationToken cancellationToken = default)
    {
        ArgumentNullException.ThrowIfNull(startInfo);
        TimeSpan effectiveTimeout = timeout ?? DefaultProcessTimeout;

        startInfo.UseShellExecute = false;
        startInfo.RedirectStandardOutput = true;
        startInfo.RedirectStandardError = true;
        startInfo.StandardOutputEncoding ??= Encoding.UTF8;
        startInfo.StandardErrorEncoding ??= Encoding.UTF8;
        if (standardInput is not null)
        {
            startInfo.RedirectStandardInput = true;
            startInfo.StandardInputEncoding ??= Utf8NoBom;
        }

        using Process process = Process.Start(startInfo)
            ?? throw new InvalidOperationException($"无法启动测试子进程：{startInfo.FileName}");

        Task<string> stdoutTask = process.StandardOutput.ReadToEndAsync();
        Task<string> stderrTask = process.StandardError.ReadToEndAsync();

        if (standardInput is not null)
        {
            await process.StandardInput.WriteAsync(standardInput.AsMemory(), cancellationToken).ConfigureAwait(false);
            await process.StandardInput.FlushAsync(cancellationToken).ConfigureAwait(false);
            process.StandardInput.Close();
        }

        using CancellationTokenSource timeoutCts = new(effectiveTimeout);
        using CancellationTokenSource linkedCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken, timeoutCts.Token);

        bool timedOut = false;
        try
        {
            await process.WaitForExitAsync(linkedCts.Token).ConfigureAwait(false);
        }
        catch (OperationCanceledException) when (timeoutCts.IsCancellationRequested && !cancellationToken.IsCancellationRequested)
        {
            timedOut = true;
            TryKillProcessTree(process);
        }
        catch (OperationCanceledException)
        {
            TryKillProcessTree(process);
            _ = await DrainStreamWithBoundAsync(stdoutTask, TimeSpan.FromMilliseconds(500)).ConfigureAwait(false);
            _ = await DrainStreamWithBoundAsync(stderrTask, TimeSpan.FromMilliseconds(500)).ConfigureAwait(false);
            throw;
        }

        string stdout = await DrainStreamWithBoundAsync(stdoutTask, PostKillDrainTimeout).ConfigureAwait(false);
        string stderr = await DrainStreamWithBoundAsync(stderrTask, PostKillDrainTimeout).ConfigureAwait(false);
        int exitCode = timedOut ? -1 : process.ExitCode;
        return new ProcessRunResult(timedOut, exitCode, stdout, stderr);
    }

    /// <summary>
    /// 同步辅助入口：用于在非 async 的短小测试夹具方法（如创建目录联接）中安全执行子进程并检查超时与退出码。
    /// </summary>
    public static ProcessRunResult RunProcessWithTimeout(
        ProcessStartInfo startInfo,
        TimeSpan? timeout = null,
        string? standardInput = null)
    {
        return Task.Run(() => RunProcessWithTimeoutAsync(startInfo, timeout, standardInput)).GetAwaiter().GetResult();
    }

    private static void TryKillProcessTree(Process process)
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
            // 进程可能在 Kill 前已自行退出。
        }
    }

    private static async Task<string> DrainStreamWithBoundAsync(Task<string> readTask, TimeSpan bound)
    {
        try
        {
            return await readTask.WaitAsync(bound).ConfigureAwait(false);
        }
        catch
        {
            return string.Empty;
        }
    }

    private static TimeoutException BuildTimeoutException(
        TimeSpan timeout,
        string? failureMessage,
        Func<string>? diagnosticsProvider)
    {
        string baseMsg = string.IsNullOrWhiteSpace(failureMessage)
            ? $"等待条件在 {timeout.TotalSeconds:0.##}s 内未满足。"
            : $"{failureMessage}（超时 {timeout.TotalSeconds:0.##}s）";
        if (diagnosticsProvider is null)
        {
            return new TimeoutException(baseMsg);
        }

        string? diag = null;
        try
        {
            diag = diagnosticsProvider();
        }
        catch (Exception ex)
        {
            diag = $"<diagnostics failed: {ex.Message}>";
        }

        return new TimeoutException(string.IsNullOrWhiteSpace(diag) ? baseMsg : $"{baseMsg} | {diag}");
    }
}
