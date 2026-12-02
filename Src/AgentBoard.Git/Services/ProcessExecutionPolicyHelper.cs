using System.Diagnostics;
using AgentBoard.Core.Configuration;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// 托管测试与合并验证进程策略助手：计算 CPU 亲和掩码、注入 .NET/MSBuild 限核环境变量，
/// 并在运行测试前清理各工作区自带的 testhost.exe 副本，使 VSTest 改用系统固定路径的 dotnet.exe 避免反复触发防火墙弹窗。
/// </summary>
public static class ProcessExecutionPolicyHelper
{
    private const int MAX_AFFINITY_MASK_BITS = 63;
    private static readonly string[] TEST_HOST_EXE_NAMES = ["testhost.exe", "testhost.x86.exe"];

    public static ProcessExecutionOptions BuildTestExecutionOptions(BoardProjectConfig config, int? maxCpuCoresOverride = null)
    {
        ArgumentNullException.ThrowIfNull(config);
        return new ProcessExecutionOptions
        {
            MaxCpuCores = maxCpuCoresOverride ?? config.TestMaxCpuCores,
            UseBelowNormalPriority = config.TestUseBelowNormalPriority
        };
    }

    public static int ResolveEffectiveCpuCores(int requestedMaxCpuCores, int totalLogicalProcessors)
    {
        if (requestedMaxCpuCores <= 0 || totalLogicalProcessors <= 1 || requestedMaxCpuCores >= totalLogicalProcessors)
        {
            return 0;
        }

        return Math.Clamp(requestedMaxCpuCores, 1, Math.Min(MAX_AFFINITY_MASK_BITS, totalLogicalProcessors - 1));
    }

    /// <summary>
    /// 限制逻辑核数时同步缩放 xUnit 集合并行线程数（取可用逻辑核的一半，至少 1），
    /// 为 ServerHost 异步区块生成线程池预留算力，防止 8 并发测试挤占少数物理核引发 5000ms 启动超时。
    /// </summary>
    public static int ResolveXunitMaxParallelThreads(int requestedMaxCpuCores, int totalLogicalProcessors)
    {
        int effectiveCores = ResolveEffectiveCpuCores(requestedMaxCpuCores, totalLogicalProcessors);
        return effectiveCores > 0 ? Math.Max(1, effectiveCores / 2) : 0;
    }

    public static string ApplyXunitParallelLimitToShellCommand(
        string shellCommand,
        ProcessExecutionOptions? options,
        int? totalLogicalProcessorsOverride = null)
    {
        if (options is null || string.IsNullOrWhiteSpace(shellCommand))
        {
            return shellCommand;
        }

        int maxParallel = ResolveXunitMaxParallelThreads(options.MaxCpuCores, totalLogicalProcessorsOverride ?? Environment.ProcessorCount);
        if (maxParallel <= 0 ||
            shellCommand.IndexOf("dotnet test", StringComparison.OrdinalIgnoreCase) < 0 ||
            shellCommand.IndexOf("xUnit.MaxParallelThreads", StringComparison.OrdinalIgnoreCase) >= 0)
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
        int? totalLogicalProcessorsOverride = null)
    {
        if (options is null ||
            arguments.Count == 0 ||
            !string.Equals(Path.GetFileNameWithoutExtension(fileName), "dotnet", StringComparison.OrdinalIgnoreCase) ||
            !string.Equals(arguments[0], "test", StringComparison.OrdinalIgnoreCase))
        {
            return arguments;
        }

        int maxParallel = ResolveXunitMaxParallelThreads(options.MaxCpuCores, totalLogicalProcessorsOverride ?? Environment.ProcessorCount);
        if (maxParallel <= 0 ||
            arguments.Any(a => a.IndexOf("xUnit.MaxParallelThreads", StringComparison.OrdinalIgnoreCase) >= 0))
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

    public static nint BuildProcessorAffinityMask(int requestedMaxCpuCores, int totalLogicalProcessors)
    {
        int effective = ResolveEffectiveCpuCores(requestedMaxCpuCores, totalLogicalProcessors);
        if (effective <= 0)
        {
            return 0;
        }

        ulong mask = (1UL << effective) - 1UL;
        return unchecked((nint)mask);
    }

    public static void ApplyStartInfoOptions(ProcessStartInfo startInfo, ProcessExecutionOptions? options)
    {
        if (options is null)
        {
            return;
        }

        int effectiveCores = ResolveEffectiveCpuCores(options.MaxCpuCores, Environment.ProcessorCount);
        if (effectiveCores > 0)
        {
            startInfo.Environment["DOTNET_PROCESSOR_COUNT"] = effectiveCores.ToString();
            startInfo.Environment["MSBUILDDISABLENODEREUSE"] = "1";
            startInfo.Environment["DOTNET_CLI_DO_NOT_USE_MSBUILD_SERVER"] = "1";
            startInfo.Environment["UseSharedCompilation"] = "false";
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
            nint affinityMask = BuildProcessorAffinityMask(options.MaxCpuCores, Environment.ProcessorCount);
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
        foreach (string relativeRoot in new[] { Path.Combine("Engine", "tests"), Path.Combine("Tools", "AgentBoard", "Tests") })
        {
            string testsRoot = Path.Combine(workingDirectory, relativeRoot);
            if (!Directory.Exists(testsRoot))
            {
                continue;
            }

            foreach (string exeName in TEST_HOST_EXE_NAMES)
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
}
