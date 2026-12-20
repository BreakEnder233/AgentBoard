using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public sealed record CoverageDropEvaluation(
    bool Tripped,
    int ObservedCases,
    long? BaselineCases,
    string? FailureMessage,
    TestDiagnosticItem? Diagnostic);

/// <summary>
/// 全量测试用例覆盖骤降熔断保护：在常规队列与合并验证队列中共用同一判定逻辑，
/// 防止动态分片或测试发现缺陷导致大比例用例被静默跳过。
/// </summary>
public static class TestCoverageDropGuard
{
    public static bool IsImplicitFullSuitePreset(
        string? verifyPreset,
        IEnumerable<string?> stepCommands)
    {
        string trimmed = string.IsNullOrWhiteSpace(verifyPreset)
            ? BoardCoreConsts.VERIFY_PRESET_DEFAULT
            : verifyPreset.Trim();
        if (!string.Equals(trimmed, BoardCoreConsts.VERIFY_PRESET_DEFAULT, StringComparison.OrdinalIgnoreCase) &&
            !string.Equals(trimmed, "full", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        return stepCommands.Any(cmd =>
            !string.IsNullOrWhiteSpace(cmd) &&
            (cmd.Contains("dotnet test", StringComparison.OrdinalIgnoreCase) ||
             cmd.Contains("pytest", StringComparison.OrdinalIgnoreCase) ||
             cmd.Contains("go test", StringComparison.OrdinalIgnoreCase)));
    }

    public static async Task<CoverageDropEvaluation> EvaluateAsync(
        IProcessRunner processRunner,
        BoardProjectConfig effectiveConfig,
        IReadOnlyList<ExpandedVerifyStep> executedSteps,
        IReadOnlyList<TestRunStepResult> stepResults,
        bool isFullSuiteRun,
        bool profilingEnabled,
        bool allSucceeded,
        long? preRunFullBaselineCases,
        string workingDirectory,
        TaskItem? task,
        IVcsWorkspaceProvider? vcsProvider,
        CancellationToken cancellationToken = default)
    {
        int observedCases = stepResults.Sum(s => s.CollectedReport?.Cases.Count ?? 0);
        if (!allSucceeded ||
            !isFullSuiteRun ||
            !profilingEnabled ||
            preRunFullBaselineCases is not >= 20)
        {
            return new CoverageDropEvaluation(false, observedCases, preRunFullBaselineCases, null, null);
        }

        IReadOnlyList<string>? extraGlobs = effectiveConfig.SmartTest?.Profiling?.ExtraReportGlobs;
        bool hasReportCapableStep = stepResults.Any(s => s.CollectedReport is not null) ||
            executedSteps.Any(s => TestReportCollector.IsReportCollectionSupported(s, extraGlobs));
        if (!hasReportCapableStep)
        {
            return new CoverageDropEvaluation(false, observedCases, preRunFullBaselineCases, null, null);
        }

        if (observedCases >= (long)Math.Floor(preRunFullBaselineCases.Value * 0.90))
        {
            return new CoverageDropEvaluation(false, observedCases, preRunFullBaselineCases, null, null);
        }

        bool significantDeletion = await HasSignificantTestDeletionAsync(
            processRunner,
            workingDirectory,
            effectiveConfig,
            preRunFullBaselineCases.Value - observedCases,
            task,
            vcsProvider,
            cancellationToken).ConfigureAwait(false);
        if (significantDeletion)
        {
            return new CoverageDropEvaluation(false, observedCases, preRunFullBaselineCases, null, null);
        }

        double dropPct = (1.0 - ((double)observedCases / preRunFullBaselineCases.Value)) * 100.0;
        string failureMessage =
            $"触发测试覆盖骤降熔断（COVERAGE_DROP_CIRCUIT_BREAKER）：本次全量运行仅执行 {observedCases} 条用例，低于近 5 次全量基线中位数 {preRunFullBaselineCases.Value} 条的 90%（降幅 {dropPct:F1}%），已阻止通过并禁止写入已验证缓存。";
        TestDiagnosticItem diag = new()
        {
            Code = "COVERAGE_DROP_CIRCUIT_BREAKER",
            Severity = "Error",
            Title = "全量测试用例数异常骤降（熔断拦截）",
            Message = failureMessage,
            Suggestion = "请检查 SmartTest 分片或测试发现配置是否遗漏套件或根目录测试文件。"
        };
        return new CoverageDropEvaluation(true, observedCases, preRunFullBaselineCases, failureMessage, diag);
    }

    private static async Task<bool> HasSignificantTestDeletionAsync(
        IProcessRunner processRunner,
        string workingDirectory,
        BoardProjectConfig config,
        long droppedCases,
        TaskItem? task,
        IVcsWorkspaceProvider? vcsProvider,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(workingDirectory) || !Directory.Exists(workingDirectory))
        {
            return false;
        }

        if (vcsProvider is not null && !vcsProvider.Capabilities.SupportsLocalCommit)
        {
            return await HasSignificantNonGitTestDeletionAsync(
                task,
                vcsProvider,
                droppedCases,
                cancellationToken).ConfigureAwait(false);
        }

        try
        {
            string baseRef = string.IsNullOrWhiteSpace(task?.BaselineCommitHash)
                ? (string.IsNullOrWhiteSpace(config.RemoteName) ? config.BaseBranch : $"{config.RemoteName}/{config.BaseBranch}")
                : task.BaselineCommitHash;
            TimeSpan timeout = config.GitCommandTimeoutSeconds > 0
                ? TimeSpan.FromSeconds(config.GitCommandTimeoutSeconds)
                : TimeSpan.FromSeconds(30);
            CommandExecutionResult numstat = await processRunner.RunAsync(
                GitConsts.GIT_EXECUTABLE,
                ["-c", "core.quotepath=false", "diff", "--numstat", $"{baseRef}...HEAD"],
                workingDirectory,
                timeout,
                cancellationToken).ConfigureAwait(false);
            if (!numstat.Succeeded || string.IsNullOrWhiteSpace(numstat.StandardOutput))
            {
                return false;
            }

            long deletedTestLines = 0;
            foreach (string rawLine in numstat.StandardOutput.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
            {
                string[] parts = rawLine.Split('\t');
                if (parts.Length < 3 || !long.TryParse(parts[1], out long deleted))
                {
                    continue;
                }

                string path = parts[2].Replace('\\', '/');
                if (path.Contains("test", StringComparison.OrdinalIgnoreCase) ||
                    path.Contains("spec", StringComparison.OrdinalIgnoreCase))
                {
                    deletedTestLines += deleted;
                }
            }

            return deletedTestLines >= Math.Max(50, droppedCases * 2);
        }
        catch
        {
            return false;
        }
    }

    private static async Task<bool> HasSignificantNonGitTestDeletionAsync(
        TaskItem? task,
        IVcsWorkspaceProvider vcsProvider,
        long droppedCases,
        CancellationToken cancellationToken)
    {
        if (task is null)
        {
            return false;
        }

        try
        {
            IReadOnlySet<string>? changedPaths = await vcsProvider
                .ListChangedPathsAsync(task, cancellationToken)
                .ConfigureAwait(false);
            if (changedPaths is null || changedPaths.Count == 0)
            {
                return false;
            }

            long deletedTestLines = 0;
            foreach (string rawPath in changedPaths)
            {
                cancellationToken.ThrowIfCancellationRequested();
                string path = ScopePathMatcher.NormalizePath(rawPath);
                if (string.IsNullOrEmpty(path) ||
                    (!path.Contains("test", StringComparison.OrdinalIgnoreCase) &&
                     !path.Contains("spec", StringComparison.OrdinalIgnoreCase)))
                {
                    continue;
                }

                byte[]? baselineBytes;
                try
                {
                    baselineBytes = await vcsProvider
                        .ExportBaselineBytesAsync(task, path, cancellationToken)
                        .ConfigureAwait(false);
                }
                catch (InvalidOperationException)
                {
                    // 原地备份缺失可信基线时跳过单文件，避免中断其余测试文件的删测统计
                    continue;
                }
                if (baselineBytes is null || baselineBytes.Length == 0 || LooksLikeBinary(baselineBytes))
                {
                    continue;
                }

                byte[]? currentBytes = await vcsProvider
                    .ExportBytesAsync(task, path, cancellationToken)
                    .ConfigureAwait(false);
                if (currentBytes is { Length: > 0 } && LooksLikeBinary(currentBytes))
                {
                    continue;
                }

                long baselineLines = CountTextLines(baselineBytes);
                long currentLines = currentBytes is { Length: > 0 } ? CountTextLines(currentBytes) : 0;
                if (baselineLines > currentLines)
                {
                    deletedTestLines += baselineLines - currentLines;
                }
            }

            return deletedTestLines >= Math.Max(50, droppedCases * 2);
        }
        catch
        {
            return false;
        }
    }

    private static bool LooksLikeBinary(byte[] bytes)
    {
        int checkLen = Math.Min(bytes.Length, 8192);
        for (int i = 0; i < checkLen; i++)
        {
            if (bytes[i] == 0)
            {
                return true;
            }
        }

        return false;
    }

    private static long CountTextLines(byte[] bytes)
    {
        if (bytes.Length == 0)
        {
            return 0;
        }

        string text = Encoding.UTF8.GetString(bytes);
        if (string.IsNullOrEmpty(text))
        {
            return 0;
        }

        long lines = 1;
        for (int i = 0; i < text.Length; i++)
        {
            if (text[i] == '\n')
            {
                lines++;
            }
        }

        if (text[^1] == '\n')
        {
            lines--;
        }

        return Math.Max(0, lines);
    }
}
