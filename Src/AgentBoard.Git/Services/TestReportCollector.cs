using System.Text.RegularExpressions;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public sealed record PreparedReportStep(
    ExpandedVerifyStep EffectiveStep,
    string? TempReportDir,
    bool ExpectGoTestJson);

/// <summary>
/// 非侵入式测试报告注入与采集器：将 `.trx` / JUnit 报告输出路径自动重定向到 Worktree 外的专属数据目录，
/// 执行完毕后统一解析并清理临时文件，严禁污染目标仓库工作区或破坏 Git 洁净态判定。
/// </summary>
public static partial class TestReportCollector
{
    public static bool IsReportCollectionSupported(ExpandedVerifyStep step, IReadOnlyList<string>? extraReportGlobs = null)
    {
        ArgumentNullException.ThrowIfNull(step);
        if (extraReportGlobs is { Count: > 0 })
        {
            return true;
        }

        if (step.ShellCommand is not null)
        {
            string cmd = step.ShellCommand;
            return (IsSingleInvocationDotnetTest(cmd) &&
                    !cmd.Contains("--logger", StringComparison.OrdinalIgnoreCase) &&
                    !cmd.Contains("--results-directory", StringComparison.OrdinalIgnoreCase)) ||
                   (PytestCommandPattern().IsMatch(cmd) &&
                    !HasUnquotedChainOperator(cmd) &&
                    !cmd.Contains("--junitxml", StringComparison.OrdinalIgnoreCase)) ||
                   GoTestJsonPattern().IsMatch(cmd);
        }

        if (!string.IsNullOrWhiteSpace(step.Executable) && step.Arguments is not null)
        {
            string exeName = Path.GetFileNameWithoutExtension(step.Executable);
            IReadOnlyList<string> args = step.Arguments;
            if (string.Equals(exeName, GitConsts.DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase) &&
                args.Count > 0 &&
                string.Equals(args[0], SmartTestConsts.DOTNET_TEST_SUBCOMMAND, StringComparison.OrdinalIgnoreCase))
            {
                return !args.Any(a => a.Contains("trx", StringComparison.OrdinalIgnoreCase) || a.StartsWith("--logger", StringComparison.OrdinalIgnoreCase)) &&
                       !args.Any(a => a.StartsWith("--results-directory", StringComparison.OrdinalIgnoreCase));
            }

            if (string.Equals(exeName, "pytest", StringComparison.OrdinalIgnoreCase))
            {
                return !args.Any(a => a.StartsWith("--junitxml", StringComparison.OrdinalIgnoreCase));
            }

            return string.Equals(exeName, "go", StringComparison.OrdinalIgnoreCase) &&
                   args.Count > 0 &&
                   string.Equals(args[0], "test", StringComparison.OrdinalIgnoreCase) &&
                   args.Any(a => string.Equals(a, "-json", StringComparison.OrdinalIgnoreCase));
        }

        return false;
    }

    public static PreparedReportStep PrepareStepForReportCollection(
        ExpandedVerifyStep step,
        string? reportRootDir,
        int stepIndex,
        bool enabled)
    {
        ArgumentNullException.ThrowIfNull(step);
        if (!enabled || string.IsNullOrWhiteSpace(reportRootDir))
        {
            return new PreparedReportStep(step, TempReportDir: null, ExpectGoTestJson: false);
        }

        string stepDir = Path.GetFullPath(Path.Combine(reportRootDir, $"step-{stepIndex + 1}"));

        if (step.ShellCommand is not null)
        {
            return PrepareShellStep(step, stepDir, stepIndex);
        }

        if (!string.IsNullOrWhiteSpace(step.Executable) && step.Arguments is not null)
        {
            return PrepareArgsStep(step, stepDir, stepIndex);
        }

        return new PreparedReportStep(step, TempReportDir: null, ExpectGoTestJson: false);
    }

    public static ParsedTestReport? CollectStepReport(
        PreparedReportStep prepared,
        string? standardOutput,
        string? workingDirectory = null,
        IReadOnlyList<string>? extraReportGlobs = null)
    {
        try
        {
            List<ParsedTestCaseResult> combinedCases = [];
            HashSet<string> formats = new(StringComparer.OrdinalIgnoreCase);

            if (!string.IsNullOrWhiteSpace(prepared.TempReportDir) && Directory.Exists(prepared.TempReportDir))
            {
                ParsedTestReport dirReport = TestReportParser.ParseDirectory(prepared.TempReportDir);
                if (dirReport.Cases.Count > 0)
                {
                    formats.Add(dirReport.Format);
                    combinedCases.AddRange(dirReport.Cases);
                }
            }

            if (prepared.ExpectGoTestJson && !string.IsNullOrWhiteSpace(standardOutput))
            {
                ParsedTestReport goReport = TestReportParser.ParseGoTestJson(standardOutput);
                if (goReport.Cases.Count > 0)
                {
                    formats.Add(goReport.Format);
                    combinedCases.AddRange(goReport.Cases);
                }
            }

            if (extraReportGlobs is { Count: > 0 } && !string.IsNullOrWhiteSpace(workingDirectory) && Directory.Exists(workingDirectory))
            {
                CollectExtraGlobReports(workingDirectory, extraReportGlobs, combinedCases, formats);
            }

            return combinedCases.Count > 0
                ? new ParsedTestReport { Format = string.Join('+', formats), Cases = combinedCases }
                : null;
        }
        finally
        {
            TryCleanupDirectory(prepared.TempReportDir);
        }
    }

    public static void TryCleanupDirectory(string? directoryPath)
    {
        if (string.IsNullOrWhiteSpace(directoryPath) || !Directory.Exists(directoryPath))
        {
            return;
        }

        try
        {
            Directory.Delete(directoryPath, recursive: true);
        }
        catch
        {
            // 忽略文件锁延迟清理。
        }
    }

    private static PreparedReportStep PrepareArgsStep(ExpandedVerifyStep step, string stepDir, int stepIndex)
    {
        string exeName = Path.GetFileNameWithoutExtension(step.Executable!);
        IReadOnlyList<string> args = step.Arguments!;

        if (string.Equals(exeName, GitConsts.DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase) &&
            args.Count > 0 &&
            string.Equals(args[0], SmartTestConsts.DOTNET_TEST_SUBCOMMAND, StringComparison.OrdinalIgnoreCase))
        {
            bool hasLogger = args.Any(a => a.Contains("trx", StringComparison.OrdinalIgnoreCase) || a.StartsWith("--logger", StringComparison.OrdinalIgnoreCase));
            bool hasResultsDir = args.Any(a => a.StartsWith("--results-directory", StringComparison.OrdinalIgnoreCase));
            if (hasLogger || hasResultsDir)
            {
                return new PreparedReportStep(step, TempReportDir: null, ExpectGoTestJson: false);
            }

            Directory.CreateDirectory(stepDir);
            string trxFileName = $"step-{stepIndex + 1}.trx";
            List<string> updatedArgs = new(args.Count + 4);
            int doubleDashIdx = -1;
            for (int i = 0; i < args.Count; i++)
            {
                if (string.Equals(args[i], "--", StringComparison.Ordinal))
                {
                    doubleDashIdx = i;
                    break;
                }
            }

            string[] injected = ["--logger", $"trx;LogFileName={trxFileName}", "--results-directory", stepDir];
            if (doubleDashIdx >= 0)
            {
                for (int i = 0; i < doubleDashIdx; i++)
                {
                    updatedArgs.Add(args[i]);
                }
                updatedArgs.AddRange(injected);
                for (int i = doubleDashIdx; i < args.Count; i++)
                {
                    updatedArgs.Add(args[i]);
                }
            }
            else
            {
                updatedArgs.AddRange(args);
                updatedArgs.AddRange(injected);
            }

            return new PreparedReportStep(
                new ExpandedVerifyStep
                {
                    DisplayCommand = step.DisplayCommand,
                    Executable = step.Executable,
                    Arguments = updatedArgs,
                    ParallelBatchId = step.ParallelBatchId,
                    ParallelPolicy = step.ParallelPolicy,
                    OverrideMaxCpuCores = step.OverrideMaxCpuCores,
                    OverrideCoreStartOffset = step.OverrideCoreStartOffset
                },
                TempReportDir: stepDir,
                ExpectGoTestJson: false);
        }

        if (string.Equals(exeName, "pytest", StringComparison.OrdinalIgnoreCase))
        {
            if (args.Any(a => a.StartsWith("--junitxml", StringComparison.OrdinalIgnoreCase)))
            {
                return new PreparedReportStep(step, TempReportDir: null, ExpectGoTestJson: false);
            }

            Directory.CreateDirectory(stepDir);
            string xmlPath = Path.Combine(stepDir, $"step-{stepIndex + 1}.xml");
            List<string> updatedArgs = [.. args, $"--junitxml={xmlPath}"];
            return new PreparedReportStep(
                new ExpandedVerifyStep
                {
                    DisplayCommand = step.DisplayCommand,
                    Executable = step.Executable,
                    Arguments = updatedArgs,
                    ParallelBatchId = step.ParallelBatchId,
                    ParallelPolicy = step.ParallelPolicy,
                    OverrideMaxCpuCores = step.OverrideMaxCpuCores,
                    OverrideCoreStartOffset = step.OverrideCoreStartOffset
                },
                TempReportDir: stepDir,
                ExpectGoTestJson: false);
        }

        bool isGoJson = string.Equals(exeName, "go", StringComparison.OrdinalIgnoreCase) &&
            args.Count > 0 &&
            string.Equals(args[0], "test", StringComparison.OrdinalIgnoreCase) &&
            args.Any(a => string.Equals(a, "-json", StringComparison.OrdinalIgnoreCase));
        return new PreparedReportStep(step, TempReportDir: null, ExpectGoTestJson: isGoJson);
    }

    private static PreparedReportStep PrepareShellStep(ExpandedVerifyStep step, string stepDir, int stepIndex)
    {
        string cmd = step.ShellCommand!;
        if (IsSingleInvocationDotnetTest(cmd) &&
            !cmd.Contains("--logger", StringComparison.OrdinalIgnoreCase) &&
            !cmd.Contains("--results-directory", StringComparison.OrdinalIgnoreCase))
        {
            Directory.CreateDirectory(stepDir);
            string trxFileName = $"step-{stepIndex + 1}.trx";
            string injection = $"--logger \"trx;LogFileName={trxFileName}\" --results-directory \"{stepDir}\"";
            string updatedCmd = InsertBeforeRunSettingsSeparator(cmd, injection);
            return new PreparedReportStep(
                CloneWithShellCommand(step, updatedCmd),
                TempReportDir: stepDir,
                ExpectGoTestJson: false);
        }

        if (PytestCommandPattern().IsMatch(cmd) &&
            !HasUnquotedChainOperator(cmd) &&
            !cmd.Contains("--junitxml", StringComparison.OrdinalIgnoreCase))
        {
            Directory.CreateDirectory(stepDir);
            string xmlPath = Path.Combine(stepDir, $"step-{stepIndex + 1}.xml");
            string updatedCmd = $"{cmd.TrimEnd()} --junitxml=\"{xmlPath}\"";
            return new PreparedReportStep(
                CloneWithShellCommand(step, updatedCmd),
                TempReportDir: stepDir,
                ExpectGoTestJson: false);
        }

        bool isGoJson = GoTestJsonPattern().IsMatch(cmd);
        return new PreparedReportStep(step, TempReportDir: null, ExpectGoTestJson: isGoJson);
    }

    private static ExpandedVerifyStep CloneWithShellCommand(ExpandedVerifyStep step, string shellCommand)
    {
        return new ExpandedVerifyStep
        {
            DisplayCommand = step.DisplayCommand,
            ShellCommand = shellCommand,
            ParallelBatchId = step.ParallelBatchId,
            ParallelPolicy = step.ParallelPolicy,
            OverrideMaxCpuCores = step.OverrideMaxCpuCores,
            OverrideCoreStartOffset = step.OverrideCoreStartOffset
        };
    }

    private static bool IsSingleInvocationDotnetTest(string command)
    {
        return DotnetTestShellStartPattern().IsMatch(command) && !HasUnquotedChainOperator(command);
    }

    private static bool HasUnquotedChainOperator(string command)
    {
        bool inSingle = false;
        bool inDouble = false;
        for (int i = 0; i < command.Length; i++)
        {
            char ch = command[i];
            if (ch == '\'' && !inDouble) inSingle = !inSingle;
            else if (ch == '"' && !inSingle) inDouble = !inDouble;
            else if (!inSingle && !inDouble)
            {
                if (ch == ';') return true;
                if (ch == '&' && i + 1 < command.Length && command[i + 1] == '&') return true;
                if (ch == '|' && i + 1 < command.Length && command[i + 1] == '|') return true;
            }
        }
        return false;
    }

    private static string InsertBeforeRunSettingsSeparator(string command, string injection)
    {
        bool inSingle = false;
        bool inDouble = false;
        for (int i = 0; i < command.Length; i++)
        {
            char ch = command[i];
            if (ch == '\'' && !inDouble) inSingle = !inSingle;
            else if (ch == '"' && !inSingle) inDouble = !inDouble;
            else if (!inSingle && !inDouble && ch == '-' && i + 1 < command.Length && command[i + 1] == '-')
            {
                bool prevSpace = i == 0 || char.IsWhiteSpace(command[i - 1]);
                bool nextSpaceOrEnd = i + 2 >= command.Length || char.IsWhiteSpace(command[i + 2]);
                if (prevSpace && nextSpaceOrEnd)
                {
                    string prefix = command[..i].TrimEnd();
                    string suffix = command[i..];
                    return $"{prefix} {injection} {suffix}";
                }
            }
        }

        return $"{command.TrimEnd()} {injection}";
    }

    private static void CollectExtraGlobReports(
        string workingDirectory,
        IReadOnlyList<string> extraGlobs,
        List<ParsedTestCaseResult> targetCases,
        HashSet<string> formats)
    {
        ScopePathMatcher.ScopeRuleSet rules = ScopePathMatcher.Compile(extraGlobs);
        string fullRoot = Path.GetFullPath(workingDirectory);
        foreach (string ext in new[] { "*.trx", "*.xml" })
        {
            foreach (string file in Directory.EnumerateFiles(fullRoot, ext, SearchOption.AllDirectories))
            {
                string rel = NonCodePathClassifier.NormalizePath(Path.GetRelativePath(fullRoot, file));
                if (!rules.IsMatch(rel))
                {
                    continue;
                }

                ParsedTestReport parsed = file.EndsWith(".trx", StringComparison.OrdinalIgnoreCase)
                    ? TestReportParser.ParseTrx(file)
                    : TestReportParser.ParseJUnit(file);
                if (parsed.Cases.Count > 0)
                {
                    formats.Add(parsed.Format);
                    targetCases.AddRange(parsed.Cases);
                }
            }
        }
    }

    [GeneratedRegex(@"^\s*dotnet(?:\.exe)?\s+test(?=$|\s)", RegexOptions.IgnoreCase)]
    private static partial Regex DotnetTestShellStartPattern();

    [GeneratedRegex(@"^\s*(?:python(?:\d+)?\s+-m\s+|uv\s+run\s+)?pytest(?=$|\s)", RegexOptions.IgnoreCase)]
    private static partial Regex PytestCommandPattern();

    [GeneratedRegex(@"(?:^|\s)go(?:\.exe)?\s+test\b.*\s-json(?=$|\s)", RegexOptions.IgnoreCase)]
    private static partial Regex GoTestJsonPattern();
}
