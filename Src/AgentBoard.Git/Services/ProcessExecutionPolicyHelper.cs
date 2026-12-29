using System.Diagnostics;
using System.Globalization;
using System.Numerics;
using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 托管测试与合并验证进程策略助手：按真实物理核心拓扑计算 CPU 亲和掩码、区分构建与测试注入资源环境变量，
/// 并在运行测试前清理各工作区自带的 testhost.exe 副本，使 VSTest 改用系统固定路径的 dotnet.exe 避免反复触发防火墙弹窗。
/// </summary>
public static partial class ProcessExecutionPolicyHelper
{
    public static ProcessExecutionOptions BuildTestExecutionOptions(
        BoardProjectConfig config,
        int? maxCpuCoresOverride = null,
        Enum_TestParallelPolicy parallelPolicy = Enum_TestParallelPolicy.Default,
        int? overrideMaxCpuCores = null,
        int? overrideCoreStartOffset = null,
        bool? useBelowNormalPriorityOverride = null)
    {
        ArgumentNullException.ThrowIfNull(config);
        return new ProcessExecutionOptions
        {
            MaxCpuCores = maxCpuCoresOverride ?? config.TestMaxCpuCores,
            UseBelowNormalPriority = useBelowNormalPriorityOverride ?? config.TestUseBelowNormalPriority,
            ParallelPolicy = parallelPolicy,
            OverrideMaxCpuCores = overrideMaxCpuCores,
            OverrideCoreStartOffset = overrideCoreStartOffset
        };
    }

    public static int ResolveEffectiveCpuCores(int requestedMaxCpuCores, int totalLogicalProcessors)
    {
        if (requestedMaxCpuCores <= 0 || totalLogicalProcessors <= 1 || requestedMaxCpuCores >= totalLogicalProcessors)
        {
            return 0;
        }

        return Math.Clamp(requestedMaxCpuCores, 1, Math.Min(ProcessPolicyConsts.MAX_AFFINITY_MASK_BITS, totalLogicalProcessors - 1));
    }

    public static int ResolveEffectiveCpuCores(ProcessExecutionOptions? options, int totalLogicalProcessors)
    {
        if (options is null)
        {
            return 0;
        }

        if (options.OverrideMaxCpuCores is { } overrideMax && overrideMax > 0)
        {
            return ResolveEffectiveCpuCores(overrideMax, totalLogicalProcessors);
        }

        if (options.MaxCpuCores > 0)
        {
            return ResolveEffectiveCpuCores(options.MaxCpuCores, totalLogicalProcessors);
        }

        if (options.ExplicitAffinityMask is { } explicitMask && explicitMask != 0 && totalLogicalProcessors > 1)
        {
            int maskBitCount = BitOperations.PopCount(unchecked((ulong)(long)explicitMask));
            return ResolveEffectiveCpuCores(maskBitCount, totalLogicalProcessors);
        }

        return 0;
    }

    /// <summary>
    /// 按分档并发策略计算 xUnit 集合并行线程数：
    /// StrictSingleThread 固定 1；ServerSafe 取可用核一半且不限核时不超物理核一半或 8；LogicFast 放开至全部可用核。
    /// </summary>
    public static int ResolveXunitMaxParallelThreads(int requestedMaxCpuCores, int totalLogicalProcessors)
    {
        return ResolveXunitMaxParallelThreads(
            requestedMaxCpuCores,
            totalLogicalProcessors,
            Enum_TestParallelPolicy.Default,
            topologyOverride: null);
    }

    public static int ResolveXunitMaxParallelThreads(
        int requestedMaxCpuCores,
        int totalLogicalProcessors,
        Enum_TestParallelPolicy parallelPolicy,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        int effectiveCores = ResolveEffectiveCpuCores(requestedMaxCpuCores, totalLogicalProcessors);
        return ResolveXunitMaxParallelThreadsFromEffective(
            effectiveCores,
            totalLogicalProcessors,
            parallelPolicy,
            topologyOverride);
    }

    public static int ResolveXunitMaxParallelThreads(
        ProcessExecutionOptions? options,
        int totalLogicalProcessors,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        if (options is null)
        {
            return 0;
        }

        int effectiveCores = ResolveEffectiveCpuCores(options, totalLogicalProcessors);
        return ResolveXunitMaxParallelThreadsFromEffective(
            effectiveCores,
            totalLogicalProcessors,
            options.ParallelPolicy,
            topologyOverride);
    }

    private static int ResolveXunitMaxParallelThreadsFromEffective(
        int effectiveCores,
        int totalLogicalProcessors,
        Enum_TestParallelPolicy parallelPolicy,
        IReadOnlyList<CpuCoreInfo>? topologyOverride)
    {
        switch (parallelPolicy)
        {
            case Enum_TestParallelPolicy.StrictSingleThread:
                return 1;

            case Enum_TestParallelPolicy.ServerSafe:
                if (effectiveCores > 0)
                {
                    return Math.Max(1, effectiveCores / 2);
                }

                int physicalCores = ResolvePhysicalCoreCount(totalLogicalProcessors, topologyOverride);
                return Math.Min(ProcessPolicyConsts.XUNIT_DEFAULT_MAX_PARALLEL_THREADS, Math.Max(1, physicalCores / 2));

            case Enum_TestParallelPolicy.LogicFast:
                return effectiveCores > 0 ? effectiveCores : 0;

            case Enum_TestParallelPolicy.Default:
            default:
                return effectiveCores > 0 ? Math.Max(1, effectiveCores / 2) : 0;
        }
    }

    private static int ResolvePhysicalCoreCount(
        int totalLogicalProcessors,
        IReadOnlyList<CpuCoreInfo>? topologyOverride)
    {
        if (topologyOverride is { Count: > 0 })
        {
            return topologyOverride.Count;
        }

        if (totalLogicalProcessors == Environment.ProcessorCount)
        {
            IReadOnlyList<CpuCoreInfo> sysTopology = CpuTopologyHelper.GetSystemTopology();
            if (sysTopology.Count > 0)
            {
                return sysTopology.Count;
            }
        }

        return Math.Max(1, CpuTopologyHelper.BuildFallbackTopology(totalLogicalProcessors).Count);
    }

    public static string ApplyCommandPoliciesToShellCommand(
        string shellCommand,
        ProcessExecutionOptions? options,
        int? totalLogicalProcessorsOverride = null,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        string updated = ApplyXunitParallelLimitToShellCommand(shellCommand, options, totalLogicalProcessorsOverride, topologyOverride);
        return ApplyBuildOptionsToShellCommand(updated, options, totalLogicalProcessorsOverride, topologyOverride);
    }

    public static IReadOnlyList<string> ApplyCommandPoliciesToArguments(
        string fileName,
        IReadOnlyList<string> arguments,
        ProcessExecutionOptions? options,
        int? totalLogicalProcessorsOverride = null,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        IReadOnlyList<string> updated = ApplyXunitParallelLimitToArguments(fileName, arguments, options, totalLogicalProcessorsOverride, topologyOverride);
        return ApplyBuildOptionsToArguments(fileName, updated, options, totalLogicalProcessorsOverride, topologyOverride);
    }

    public static string ApplyXunitParallelLimitToShellCommand(
        string shellCommand,
        ProcessExecutionOptions? options,
        int? totalLogicalProcessorsOverride = null,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        if (options is null || string.IsNullOrWhiteSpace(shellCommand))
        {
            return shellCommand;
        }

        int total = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int maxParallel = ResolveXunitMaxParallelThreads(options, total, topologyOverride);
        if (maxParallel <= 0 ||
            !IsDotnetTestShellCommand(shellCommand) ||
            shellCommand.Contains("xUnit.MaxParallelThreads", StringComparison.OrdinalIgnoreCase))
        {
            return shellCommand;
        }

        bool hasRunSettingsSeparator = shellCommand.Contains(" -- ", StringComparison.Ordinal) ||
                                       shellCommand.TrimEnd().EndsWith(" --", StringComparison.Ordinal);
        return hasRunSettingsSeparator
            ? $"{shellCommand} xUnit.MaxParallelThreads={maxParallel}"
            : $"{shellCommand} -- xUnit.MaxParallelThreads={maxParallel}";
    }

    public static IReadOnlyList<string> ApplyXunitParallelLimitToArguments(
        string fileName,
        IReadOnlyList<string> arguments,
        ProcessExecutionOptions? options,
        int? totalLogicalProcessorsOverride = null,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        if (options is null ||
            arguments.Count == 0 ||
            !string.Equals(Path.GetFileNameWithoutExtension(fileName), GitConsts.DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase) ||
            !string.Equals(arguments[0], ProcessPolicyConsts.DOTNET_TEST_SUBCOMMAND, StringComparison.OrdinalIgnoreCase))
        {
            return arguments;
        }

        int total = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int maxParallel = ResolveXunitMaxParallelThreads(options, total, topologyOverride);
        if (maxParallel <= 0 ||
            arguments.Any(a => a.Contains("xUnit.MaxParallelThreads", StringComparison.OrdinalIgnoreCase)))
        {
            return arguments;
        }

        List<string> updated = [.. arguments];
        if (!updated.Contains("--", StringComparer.Ordinal))
        {
            updated.Add("--");
        }
        updated.Add($"xUnit.MaxParallelThreads={maxParallel}");
        return updated;
    }

    public static string ApplyBuildOptionsToShellCommand(
        string shellCommand,
        ProcessExecutionOptions? options,
        int? totalLogicalProcessorsOverride = null,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        if (options is null || string.IsNullOrWhiteSpace(shellCommand) || !IsDotnetBuildShellCommand(shellCommand))
        {
            return shellCommand;
        }

        int total = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int effectiveCores = ResolveEffectiveCpuCores(options, total);
        nint affinityMask = ResolveAffinityMask(options, totalLogicalProcessorsOverride, topologyOverride);
        if (effectiveCores <= 0 && affinityMask == 0)
        {
            return shellCommand;
        }

        List<string> extraFlags = BuildMissingMsbuildFlags(
            effectiveCores,
            affinityMask,
            hasUseSharedCompilation: shellCommand.Contains("UseSharedCompilation", StringComparison.OrdinalIgnoreCase),
            hasSharedCompilationId: shellCommand.Contains("SharedCompilationId", StringComparison.OrdinalIgnoreCase),
            hasMaxCpuSwitch: HasMsbuildMaxCpuSwitch(shellCommand));

        if (extraFlags.Count == 0)
        {
            return shellCommand;
        }

        string joined = string.Join(' ', extraFlags);
        int separatorIndex = shellCommand.IndexOf(" -- ", StringComparison.Ordinal);
        if (separatorIndex >= 0)
        {
            return $"{shellCommand[..separatorIndex]} {joined}{shellCommand[separatorIndex..]}";
        }

        return $"{shellCommand.TrimEnd()} {joined}";
    }

    public static IReadOnlyList<string> ApplyBuildOptionsToArguments(
        string fileName,
        IReadOnlyList<string> arguments,
        ProcessExecutionOptions? options,
        int? totalLogicalProcessorsOverride = null,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        if (options is null ||
            arguments.Count == 0 ||
            !string.Equals(Path.GetFileNameWithoutExtension(fileName), GitConsts.DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase) ||
            !string.Equals(arguments[0], ProcessPolicyConsts.DOTNET_BUILD_SUBCOMMAND, StringComparison.OrdinalIgnoreCase))
        {
            return arguments;
        }

        int total = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int effectiveCores = ResolveEffectiveCpuCores(options, total);
        nint affinityMask = ResolveAffinityMask(options, totalLogicalProcessorsOverride, topologyOverride);
        if (effectiveCores <= 0 && affinityMask == 0)
        {
            return arguments;
        }

        List<string> extraFlags = BuildMissingMsbuildFlags(
            effectiveCores,
            affinityMask,
            hasUseSharedCompilation: arguments.Any(a => a.Contains("UseSharedCompilation", StringComparison.OrdinalIgnoreCase)),
            hasSharedCompilationId: arguments.Any(a => a.Contains("SharedCompilationId", StringComparison.OrdinalIgnoreCase)),
            hasMaxCpuSwitch: HasMsbuildMaxCpuSwitch(arguments));

        if (extraFlags.Count == 0)
        {
            return arguments;
        }

        List<string> updated = [.. arguments];
        int separatorIndex = updated.IndexOf("--");
        if (separatorIndex >= 0)
        {
            updated.InsertRange(separatorIndex, extraFlags);
        }
        else
        {
            updated.AddRange(extraFlags);
        }

        return updated;
    }

    public static nint BuildProcessorAffinityMask(
        int requestedMaxCpuCores,
        int totalLogicalProcessors,
        int coreStartOffset = 0,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        int effective = ResolveEffectiveCpuCores(requestedMaxCpuCores, totalLogicalProcessors);
        if (effective <= 0)
        {
            return 0;
        }

        IReadOnlyList<CpuCoreInfo> topology = topologyOverride ?? CpuTopologyHelper.BuildFallbackTopology(totalLogicalProcessors);
        IReadOnlyList<int> preferredOrder = CpuTopologyHelper.OrderLogicalProcessors(topology);
        return CpuTopologyHelper.BuildAffinityMaskFromOrder(preferredOrder, effective, coreStartOffset);
    }

    public static nint ResolveAffinityMask(
        ProcessExecutionOptions? options,
        int? totalLogicalProcessorsOverride = null,
        IReadOnlyList<CpuCoreInfo>? topologyOverride = null)
    {
        if (options is null)
        {
            return 0;
        }

        if (options.ExplicitAffinityMask is { } explicitMask && explicitMask != 0)
        {
            return explicitMask;
        }

        int total = totalLogicalProcessorsOverride ?? Environment.ProcessorCount;
        int effective = ResolveEffectiveCpuCores(options, total);
        if (effective <= 0)
        {
            return 0;
        }

        IReadOnlyList<int> preferredOrder = topologyOverride is not null
            ? CpuTopologyHelper.OrderLogicalProcessors(topologyOverride)
            : totalLogicalProcessorsOverride.HasValue
                ? CpuTopologyHelper.OrderLogicalProcessors(CpuTopologyHelper.BuildFallbackTopology(total))
                : CpuTopologyHelper.GetSystemPreferredLogicalOrder();

        int startOffset = options.OverrideCoreStartOffset ?? options.CoreStartOffset;
        return CpuTopologyHelper.BuildAffinityMaskFromOrder(preferredOrder, effective, startOffset);
    }

    public static void ApplyStartInfoOptions(ProcessStartInfo startInfo, ProcessExecutionOptions? options)
    {
        if (options is null)
        {
            return;
        }

        int effectiveCores = ResolveEffectiveCpuCores(options, Environment.ProcessorCount);
        if (effectiveCores > 0)
        {
            startInfo.Environment["DOTNET_PROCESSOR_COUNT"] = effectiveCores.ToString(CultureInfo.InvariantCulture);
            startInfo.Environment["MSBUILDDISABLENODEREUSE"] = "1";
            startInfo.Environment["DOTNET_CLI_DO_NOT_USE_MSBUILD_SERVER"] = "1";

            // 仅对 dotnet build 启用按亲和掩码隔离的受控共享编译并设置短 TTL；普通命令与 dotnet test 维持关闭共享编译。
            // 同时对称清理可能从父级托管进程继承的互斥环境变量，避免外层 dotnet test / dotnet build 污染子 ProcessStartInfo。
            if (IsDotnetBuildStartInfo(startInfo))
            {
                startInfo.Environment.Remove("UseSharedCompilation");
                startInfo.Environment["VBCSCOMPILER_TTL"] = ProcessPolicyConsts.VBCSCOMPILER_TTL_SECONDS;
            }
            else
            {
                startInfo.Environment["UseSharedCompilation"] = "false";
                startInfo.Environment.Remove("VBCSCOMPILER_TTL");
            }
        }

        if (options.EnvironmentVariables is not null)
        {
            foreach (KeyValuePair<string, string> kvp in options.EnvironmentVariables)
            {
                startInfo.Environment[kvp.Key] = kvp.Value;
            }
        }
    }

    public static void ApplyRunningProcessOptions(Process process, ProcessExecutionOptions? options)
    {
        if (options is null)
        {
            return;
        }

        try
        {
            if (options.UseBelowNormalPriority && !process.HasExited)
            {
                process.PriorityClass = ProcessPriorityClass.BelowNormal;
            }
        }
        catch
        {
            // 进程可能在设置优先级瞬间已退出或受权限限制。
        }

        if (OperatingSystem.IsWindows())
        {
            nint affinityMask = ResolveAffinityMask(options);
            if (affinityMask != 0)
            {
                try
                {
                    if (!process.HasExited)
                    {
                        process.ProcessorAffinity = affinityMask;
                    }
                }
                catch
                {
                    // 进程可能已退出或处于受限处理器组。
                }
            }
        }
    }

    public static int RemovePerWorktreeTestHostExecutables(string workingDirectory)
    {
        if (!OperatingSystem.IsWindows() || string.IsNullOrWhiteSpace(workingDirectory) || !Directory.Exists(workingDirectory))
        {
            return 0;
        }

        int removedCount = 0;
        foreach (string testsRoot in DiscoverTestDirectoriesForCleanup(workingDirectory))
        {
            foreach (string exeName in ProcessPolicyConsts.TEST_HOST_EXE_NAMES)
            {
                IEnumerable<string> matches;
                try
                {
                    matches = Directory.EnumerateFiles(testsRoot, exeName, SearchOption.AllDirectories);
                }
                catch
                {
                    continue;
                }

                foreach (string filePath in matches)
                {
                    try
                    {
                        File.Delete(filePath);
                        removedCount++;
                    }
                    catch
                    {
                        // 忽略被占用或已被其他步骤删除的残留文件。
                    }
                }
            }
        }

        return removedCount;
    }

    private static IEnumerable<string> DiscoverTestDirectoriesForCleanup(string workingDirectory)
    {
        HashSet<string> results = new(StringComparer.OrdinalIgnoreCase);
        Queue<(string Dir, int Depth)> queue = new();
        queue.Enqueue((workingDirectory, 0));

        while (queue.Count > 0)
        {
            (string current, int depth) = queue.Dequeue();
            IEnumerable<string> subDirs;
            try
            {
                subDirs = Directory.EnumerateDirectories(current);
            }
            catch
            {
                continue;
            }

            foreach (string subDir in subDirs)
            {
                DirectoryInfo di = new(subDir);
                if (!string.IsNullOrEmpty(di.LinkTarget) ||
                    (di.Attributes & FileAttributes.ReparsePoint) != 0)
                {
                    continue;
                }

                string name = di.Name;
                if (name.StartsWith('.') ||
                    string.Equals(name, "bin", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(name, "obj", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(name, "node_modules", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                if (string.Equals(name, "tests", StringComparison.OrdinalIgnoreCase) ||
                    string.Equals(name, "test", StringComparison.OrdinalIgnoreCase) ||
                    name.EndsWith(".Tests", StringComparison.OrdinalIgnoreCase))
                {
                    results.Add(subDir);
                    continue;
                }

                if (depth < 2)
                {
                    queue.Enqueue((subDir, depth + 1));
                }
            }
        }

        return results;
    }

    private static List<string> BuildMissingMsbuildFlags(
        int effectiveCores,
        nint affinityMask,
        bool hasUseSharedCompilation,
        bool hasSharedCompilationId,
        bool hasMaxCpuSwitch)
    {
        List<string> flags = [];
        if (affinityMask != 0)
        {
            if (!hasUseSharedCompilation)
            {
                flags.Add("-p:UseSharedCompilation=true");
            }

            if (!hasSharedCompilationId)
            {
                ulong unsignedMask = unchecked((ulong)(long)affinityMask);
                flags.Add($"-p:SharedCompilationId={ProcessPolicyConsts.SHARED_COMPILATION_ID_PREFIX}{unsignedMask:X}");
            }
        }

        if (effectiveCores > 0 && !hasMaxCpuSwitch)
        {
            flags.Add($"-m:{effectiveCores}");
        }

        return flags;
    }

    private static bool IsDotnetBuildStartInfo(ProcessStartInfo startInfo)
    {
        string exeName = Path.GetFileNameWithoutExtension(startInfo.FileName);
        if (string.Equals(exeName, GitConsts.DOTNET_EXECUTABLE, StringComparison.OrdinalIgnoreCase))
        {
            if (startInfo.ArgumentList.Count > 0)
            {
                return string.Equals(startInfo.ArgumentList[0], ProcessPolicyConsts.DOTNET_BUILD_SUBCOMMAND, StringComparison.OrdinalIgnoreCase);
            }

            return IsDotnetBuildShellCommand($"dotnet {startInfo.Arguments}");
        }

        if (ProcessPolicyConsts.SHELL_EXECUTABLE_NAMES.Contains(exeName, StringComparer.OrdinalIgnoreCase))
        {
            if (startInfo.ArgumentList.Count > 0)
            {
                string commandBody = startInfo.ArgumentList[^1];
                return IsDotnetBuildShellCommand(commandBody);
            }

            return !string.IsNullOrWhiteSpace(startInfo.Arguments) && IsDotnetBuildShellCommand(startInfo.Arguments);
        }

        return false;
    }

    private static bool IsDotnetBuildShellCommand(string command)
    {
        return DotnetBuildPattern().IsMatch(command) && !DotnetTestPattern().IsMatch(command);
    }

    private static bool IsDotnetTestShellCommand(string command)
    {
        return DotnetTestPattern().IsMatch(command);
    }

    private static bool HasMsbuildMaxCpuSwitch(string command)
    {
        return MsbuildMaxCpuPattern().IsMatch(command);
    }

    private static bool HasMsbuildMaxCpuSwitch(IReadOnlyList<string> arguments)
    {
        foreach (string arg in arguments)
        {
            if (MsbuildMaxCpuArgPattern().IsMatch(arg.Trim()))
            {
                return true;
            }
        }

        return false;
    }

    [GeneratedRegex(@"(?:^|[\s;&|""'()])dotnet(?:\.exe)?\s+build(?=$|[\s;&|""'])", RegexOptions.IgnoreCase)]
    private static partial Regex DotnetBuildPattern();

    [GeneratedRegex(@"(?:^|[\s;&|""'()])dotnet(?:\.exe)?\s+test(?=$|[\s;&|""'])", RegexOptions.IgnoreCase)]
    private static partial Regex DotnetTestPattern();

    [GeneratedRegex(@"(?:^|\s)[-/](?:m|maxcpucount)(?:[:=]\d+|\s|$)", RegexOptions.IgnoreCase)]
    private static partial Regex MsbuildMaxCpuPattern();

    [GeneratedRegex(@"^[-/](?:m|maxcpucount)(?:[:=].*)?$", RegexOptions.IgnoreCase)]
    private static partial Regex MsbuildMaxCpuArgPattern();
}
