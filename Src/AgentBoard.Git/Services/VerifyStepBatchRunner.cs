using System.Diagnostics;
using System.Text;
using AgentBoard.Core.Models;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 公共验证步骤批次执行器：供托管测试队列与合并队列共用。
/// 相邻且持有相同非空 ParallelBatchId 的步骤使用 Task.WhenAll 并行运行，各自缓存独立日志与结果，
/// 并在全部收尾后按固定声明顺序线程安全归并写入与触发步间让路检查。
/// </summary>
public static class VerifyStepBatchRunner
{
    public static async Task<VerifyBatchRunOutcome> RunAsync(VerifyBatchRunRequest request)
    {
        ArgumentNullException.ThrowIfNull(request);
        int totalSteps = request.Steps.Count;
        int currentIndex = Math.Max(0, request.StartStepIndex);

        try
        {
            while (currentIndex < totalSteps)
            {
                if (request.ShouldYieldBeforeBatch?.Invoke(currentIndex) == true)
                {
                    return new VerifyBatchRunOutcome
                    {
                        Succeeded = true,
                        Yielded = true,
                        NextStepIndex = currentIndex
                    };
                }

                int batchEndIndex = FindBatchEndIndex(request.Steps, currentIndex);
                int batchSize = batchEndIndex - currentIndex + 1;
                List<int> activeStepNumbers = new(batchSize);
                for (int idx = currentIndex; idx <= batchEndIndex; idx++)
                {
                    activeStepNumbers.Add(idx + 1);
                }

                string batchDisplay = batchSize > 1
                    ? $"并行批次 ({batchSize} 项进行中)"
                    : request.Steps[currentIndex].DisplayCommand;
                request.OnBatchStarting?.Invoke(activeStepNumbers, batchDisplay);

                ProcessExecutionPolicyHelper.RemovePerWorktreeTestHostExecutables(request.WorkingDirectory);

                BatchItemOutcome[] outcomes = await ExecuteBatchStepsAsync(
                    request,
                    currentIndex,
                    batchEndIndex).ConfigureAwait(false);

                List<string> failures = [];
                int failFastCancelledCount = 0;
                foreach (BatchItemOutcome item in outcomes)
                {
                    WriteOrderedStepLog(request, item, totalSteps);
                    TestRunStepResult stepResult = BuildStepResult(item, request.OutputSnippetMaxLength);
                    request.OnStepCommitted?.Invoke(stepResult, item.StepIndex);

                    if (item.CancelledByFailFast)
                    {
                        failFastCancelledCount++;
                    }
                    else if (!stepResult.Succeeded)
                    {
                        failures.Add(item.Exception is not null
                            ? $"步骤执行异常（{item.Step.DisplayCommand}）：{item.Exception.Message}"
                            : $"步骤执行失败（exit={stepResult.ExitCode}）：{item.Step.DisplayCommand}");
                    }
                }

                if (failures.Count > 0 || failFastCancelledCount > 0)
                {
                    string baseMessage = failures.Count switch
                    {
                        0 => "同批次步骤触发 Fail-Fast 提前终止",
                        1 => failures[0],
                        _ => string.Join("；", failures)
                    };
                    string failureMessage = failFastCancelledCount > 0
                        ? $"{baseMessage}（另有 {failFastCancelledCount} 个同批次步骤因 Fail-Fast 提前终止）"
                        : baseMessage;
                    return new VerifyBatchRunOutcome
                    {
                        Succeeded = false,
                        Yielded = false,
                        NextStepIndex = currentIndex,
                        FailureMessage = failureMessage
                    };
                }

                currentIndex = batchEndIndex + 1;
                string completedDisplay = batchSize > 1
                    ? $"并行批次 ({batchSize} 项已完成)"
                    : request.Steps[batchEndIndex].DisplayCommand;
                request.OnBatchCompleted?.Invoke(currentIndex, totalSteps, completedDisplay);
            }

            return new VerifyBatchRunOutcome
            {
                Succeeded = true,
                Yielded = false,
                NextStepIndex = totalSteps
            };
        }
        finally
        {
            TestReportCollector.TryCleanupDirectory(request.ReportTempRootDirectory);
        }
    }

    private static int FindBatchEndIndex(IReadOnlyList<ExpandedVerifyStep> steps, int startIndex)
    {
        string? batchId = steps[startIndex].ParallelBatchId;
        if (string.IsNullOrWhiteSpace(batchId))
        {
            return startIndex;
        }

        int endIndex = startIndex;
        while (endIndex + 1 < steps.Count
            && string.Equals(steps[endIndex + 1].ParallelBatchId, batchId, StringComparison.Ordinal))
        {
            endIndex++;
        }

        return endIndex;
    }

    private static async Task<BatchItemOutcome> ExecuteSingleStepAsync(
        VerifyBatchRunRequest request,
        int stepIndex,
        CancellationToken stepToken = default)
    {
        CancellationToken effectiveToken = stepToken == default ? request.CancellationToken : stepToken;
        ExpandedVerifyStep step = request.Steps[stepIndex];
        StepResourceBudget? dynamicBudget = request.ResolveDynamicResourceBudget?.Invoke();
        int? resolvedMaxCpuCores = dynamicBudget?.MaxCpuCores ?? request.EffectiveTestMaxCpuCores;
        int? resolvedStepOverrideCores = step.OverrideMaxCpuCores.HasValue && resolvedMaxCpuCores.HasValue && resolvedMaxCpuCores.Value > 0
            ? Math.Min(step.OverrideMaxCpuCores.Value, resolvedMaxCpuCores.Value)
            : step.OverrideMaxCpuCores;
        ProcessExecutionOptions executionOptions = ProcessExecutionPolicyHelper.BuildTestExecutionOptions(
            request.Config,
            resolvedMaxCpuCores,
            step.ParallelPolicy,
            resolvedStepOverrideCores,
            step.OverrideCoreStartOffset,
            dynamicBudget?.UseBelowNormalPriority);

        TimeSpan stepTimeout = request.StepTimeout ?? ProcessTimeoutHelper.Resolve(request.Config.VerifyStepTimeoutSeconds);
        int allocatedCores = ResolveAllocatedCoresForStep(executionOptions);
        PreparedReportStep prepared = TestReportCollector.PrepareStepForReportCollection(
            step,
            request.ReportTempRootDirectory,
            stepIndex,
            request.EnableTestReportCollection);
        ExpandedVerifyStep effectiveStep = prepared.EffectiveStep;

        Stopwatch sw = Stopwatch.StartNew();
        try
        {
            CommandExecutionResult cmdResult = effectiveStep.ShellCommand is not null
                ? await request.ProcessRunner.RunShellCommandAsync(
                    effectiveStep.ShellCommand,
                    request.WorkingDirectory,
                    stepTimeout,
                    executionOptions,
                    effectiveToken).ConfigureAwait(false)
                : await request.ProcessRunner.RunAsync(
                    effectiveStep.Executable!,
                    effectiveStep.Arguments!,
                    request.WorkingDirectory,
                    stepTimeout,
                    executionOptions,
                    effectiveToken).ConfigureAwait(false);

            sw.Stop();
            ParsedTestReport? parsedReport = TestReportCollector.CollectStepReport(
                prepared,
                cmdResult.StandardOutput,
                request.WorkingDirectory,
                request.ExtraReportGlobs);
            return new BatchItemOutcome(stepIndex, step, cmdResult, allocatedCores, parsedReport, sw.ElapsedMilliseconds, Exception: null);
        }
        catch (OperationCanceledException) when (request.CancellationToken.IsCancellationRequested)
        {
            TestReportCollector.TryCleanupDirectory(prepared.TempReportDir);
            throw;
        }
        catch (OperationCanceledException) when (effectiveToken.IsCancellationRequested)
        {
            sw.Stop();
            TestReportCollector.TryCleanupDirectory(prepared.TempReportDir);
            CommandExecutionResult failFastResult = new()
            {
                ExitCode = -1,
                StandardError = "[FailFast] 同批次其他步骤已失败，本步骤提前终止。"
            };
            return new BatchItemOutcome(
                stepIndex,
                step,
                failFastResult,
                allocatedCores,
                CollectedReport: null,
                sw.ElapsedMilliseconds,
                Exception: null,
                CancelledByFailFast: true);
        }
        catch (Exception ex)
        {
            sw.Stop();
            ParsedTestReport? parsedReport = TestReportCollector.CollectStepReport(
                prepared,
                standardOutput: null,
                request.WorkingDirectory,
                request.ExtraReportGlobs);
            return new BatchItemOutcome(stepIndex, step, CommandResult: null, allocatedCores, parsedReport, sw.ElapsedMilliseconds, ex);
        }
    }

    private static async Task<BatchItemOutcome[]> ExecuteBatchStepsAsync(
        VerifyBatchRunRequest request,
        int startIndex,
        int endIndex)
    {
        int count = endIndex - startIndex + 1;
        if (count == 1)
        {
            return [await ExecuteSingleStepAsync(request, startIndex, request.CancellationToken).ConfigureAwait(false)];
        }

        using CancellationTokenSource? batchCts = request.FailFastInBatch
            ? CancellationTokenSource.CreateLinkedTokenSource(request.CancellationToken)
            : null;
        CancellationToken stepToken = batchCts?.Token ?? request.CancellationToken;

        Task<BatchItemOutcome>[] tasks = new Task<BatchItemOutcome>[count];
        for (int offset = 0; offset < count; offset++)
        {
            int stepIndex = startIndex + offset;
            tasks[offset] = RunStepWithFailFastAsync(request, stepIndex, stepToken, batchCts);
        }

        return await Task.WhenAll(tasks).ConfigureAwait(false);
    }

    private static async Task<BatchItemOutcome> RunStepWithFailFastAsync(
        VerifyBatchRunRequest request,
        int stepIndex,
        CancellationToken stepToken,
        CancellationTokenSource? batchCts)
    {
        BatchItemOutcome outcome = await ExecuteSingleStepAsync(request, stepIndex, stepToken).ConfigureAwait(false);
        bool stepFailedIndependently = !outcome.CancelledByFailFast
            && (outcome.Exception is not null || outcome.CommandResult?.Succeeded != true);
        if (stepFailedIndependently && batchCts is not null && !request.CancellationToken.IsCancellationRequested)
        {
            try
            {
                batchCts.Cancel();
            }
            catch (ObjectDisposedException)
            {
                // 忽略并发释放时的竞态
            }
        }

        return outcome;
    }

    private static int ResolveAllocatedCoresForStep(ProcessExecutionOptions options)
    {
        int effective = ProcessExecutionPolicyHelper.ResolveEffectiveCpuCores(options, Environment.ProcessorCount);
        if (effective > 0)
        {
            return effective;
        }

        IReadOnlyList<CpuCoreInfo> topo = CpuTopologyHelper.GetSystemTopology();
        return topo.Count > 0 ? topo.Count : Math.Max(1, CpuTopologyHelper.BuildFallbackTopology(Environment.ProcessorCount).Count);
    }

    private static void WriteOrderedStepLog(
        VerifyBatchRunRequest request,
        BatchItemOutcome item,
        int totalSteps)
    {
        if (request.AppendLogLine is null)
        {
            return;
        }

        string batchTag = string.IsNullOrWhiteSpace(item.Step.ParallelBatchId)
            ? string.Empty
            : $" (并行批次 {item.Step.ParallelBatchId})";
        request.AppendLogLine(string.Empty);
        request.AppendLogLine($"=== [STEP {item.StepIndex + 1}/{totalSteps}]{batchTag} {item.Step.DisplayCommand} ===");

        if (item.CommandResult is not null && !string.IsNullOrWhiteSpace(item.CommandResult.CombinedOutput))
        {
            request.AppendLogLine(item.CommandResult.CombinedOutput);
        }
        else if (item.Exception is not null)
        {
            request.AppendLogLine($"[Exception] {item.Exception}");
        }
    }

    private static TestRunStepResult BuildStepResult(BatchItemOutcome item, int snippetMaxLength)
    {
        if (item.CommandResult is not null)
        {
            return new TestRunStepResult
            {
                Command = item.Step.DisplayCommand,
                ExitCode = item.CommandResult.ExitCode,
                Succeeded = item.CommandResult.Succeeded,
                DurationMs = item.DurationMs,
                OutputSnippet = TrimTail(item.CommandResult.CombinedOutput, snippetMaxLength),
                AllocatedCores = item.AllocatedCores,
                CollectedReport = item.CollectedReport
            };
        }

        return new TestRunStepResult
        {
            Command = item.Step.DisplayCommand,
            ExitCode = -1,
            Succeeded = false,
            DurationMs = item.DurationMs,
            OutputSnippet = TrimTail(item.Exception?.ToString() ?? string.Empty, snippetMaxLength),
            AllocatedCores = item.AllocatedCores,
            CollectedReport = item.CollectedReport
        };
    }

    private static string TrimTail(string text, int maxLength)
    {
        if (string.IsNullOrEmpty(text) || text.Length <= maxLength)
        {
            return text;
        }

        return text[^maxLength..];
    }

    private sealed record BatchItemOutcome(
        int StepIndex,
        ExpandedVerifyStep Step,
        CommandExecutionResult? CommandResult,
        int AllocatedCores,
        ParsedTestReport? CollectedReport,
        long DurationMs,
        Exception? Exception,
        bool CancelledByFailFast = false);
}
