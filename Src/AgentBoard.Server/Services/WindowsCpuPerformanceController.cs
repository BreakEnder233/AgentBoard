using System.Globalization;
using System.Text.RegularExpressions;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Services;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// Windows 电源方案最大处理器状态（PROCTHROTTLEMAX）控制器，基于系统内置 powercfg 命令实现。
/// </summary>
public sealed partial class WindowsCpuPerformanceController : ISystemCpuPerformanceController
{
    private const string POWERCFG_EXE = "powercfg";
    private const string SCHEME_CURRENT = "SCHEME_CURRENT";
    private const string SUB_PROCESSOR = "SUB_PROCESSOR";
    private const string PROCTHROTTLEMAX = "PROCTHROTTLEMAX";
    private static readonly TimeSpan CommandTimeout = TimeSpan.FromSeconds(10);

    private readonly IProcessRunner _processRunner;

    public WindowsCpuPerformanceController(IProcessRunner processRunner)
    {
        _processRunner = processRunner;
    }

    public bool IsSupported => OperatingSystem.IsWindows();

    public async Task<int?> GetMaxCpuPerformancePercentAsync(CancellationToken cancellationToken)
    {
        if (!IsSupported)
        {
            return null;
        }

        CommandExecutionResult result = await _processRunner.RunAsync(
            POWERCFG_EXE,
            ["/q", SCHEME_CURRENT, SUB_PROCESSOR, PROCTHROTTLEMAX],
            Environment.CurrentDirectory,
            CommandTimeout,
            cancellationToken).ConfigureAwait(false);

        if (!result.Succeeded)
        {
            return null;
        }

        return ParseAcThrottleMaxPercent(result.StandardOutput);
    }

    public async Task<(bool Succeeded, string? ErrorMessage)> SetMaxCpuPerformancePercentAsync(
        int percent,
        CancellationToken cancellationToken)
    {
        if (!IsSupported)
        {
            return (false, "仅支持在 Windows 系统上自动调节最大 CPU 性能。");
        }

        int clamped = Math.Clamp(
            percent,
            PerformancePlanConsts.MIN_CPU_PERFORMANCE_PERCENT,
            PerformancePlanConsts.MAX_CPU_PERFORMANCE_PERCENT);
        string valueArg = clamped.ToString(CultureInfo.InvariantCulture);

        CommandExecutionResult setAc = await _processRunner.RunAsync(
            POWERCFG_EXE,
            ["/setacvalueindex", SCHEME_CURRENT, SUB_PROCESSOR, PROCTHROTTLEMAX, valueArg],
            Environment.CurrentDirectory,
            CommandTimeout,
            cancellationToken).ConfigureAwait(false);
        if (!setAc.Succeeded)
        {
            return (false, string.IsNullOrWhiteSpace(setAc.CombinedOutput)
                ? $"powercfg 设置交流电源最大处理器状态失败（退出码 {setAc.ExitCode}）。"
                : setAc.CombinedOutput.Trim());
        }

        // 同步设置直流电源（笔记本电池模式）；台式机若不支持可忽略非致命错误。
        _ = await _processRunner.RunAsync(
            POWERCFG_EXE,
            ["/setdcvalueindex", SCHEME_CURRENT, SUB_PROCESSOR, PROCTHROTTLEMAX, valueArg],
            Environment.CurrentDirectory,
            CommandTimeout,
            cancellationToken).ConfigureAwait(false);

        CommandExecutionResult activate = await _processRunner.RunAsync(
            POWERCFG_EXE,
            ["/setactive", SCHEME_CURRENT],
            Environment.CurrentDirectory,
            CommandTimeout,
            cancellationToken).ConfigureAwait(false);
        if (!activate.Succeeded)
        {
            return (false, string.IsNullOrWhiteSpace(activate.CombinedOutput)
                ? $"powercfg 激活当前电源方案失败（退出码 {activate.ExitCode}）。"
                : activate.CombinedOutput.Trim());
        }

        return (true, null);
    }

    public static int? ParseAcThrottleMaxPercent(string output)
    {
        if (string.IsNullOrWhiteSpace(output))
        {
            return null;
        }

        foreach (string line in output.Split(['\r', '\n'], StringSplitOptions.RemoveEmptyEntries))
        {
            if (line.Contains("AC Power Setting Index", StringComparison.OrdinalIgnoreCase) ||
                line.Contains("交流电源设置索引", StringComparison.Ordinal))
            {
                Match hexMatch = HexValueRegex().Match(line);
                if (hexMatch.Success &&
                    int.TryParse(hexMatch.Groups[1].Value, NumberStyles.HexNumber, CultureInfo.InvariantCulture, out int value))
                {
                    return Math.Clamp(value, 0, 100);
                }
            }
        }

        // 兜底：powercfg /q 输出末尾最后两个十六进制值分别为当前 AC 和 DC 索引。
        MatchCollection allHex = HexValueRegex().Matches(output);
        if (allHex.Count >= 2 &&
            int.TryParse(allHex[^2].Groups[1].Value, NumberStyles.HexNumber, CultureInfo.InvariantCulture, out int fallbackValue) &&
            fallbackValue is >= 0 and <= 100)
        {
            return fallbackValue;
        }

        return null;
    }

    [GeneratedRegex(@"0x([0-9a-fA-F]+)", RegexOptions.Compiled)]
    private static partial Regex HexValueRegex();
}
