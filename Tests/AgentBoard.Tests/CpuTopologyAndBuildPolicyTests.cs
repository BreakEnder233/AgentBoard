using System.Diagnostics;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;

namespace AgentBoard.Tests;

public sealed class CpuTopologyAndBuildPolicyTests
{
    // 行为: AgentBoard/AMD对称超线程拓扑按物理核轮询选核且支持起始核偏移无重叠子集掩码
    [Fact]
    public void OrderLogicalProcessors_Amd8Core16Thread_PicksOneThreadPerCoreFirstWithOffset()
    {
        List<CpuCoreInfo> amd8C16T = Enumerable.Range(0, 8)
            .Select(p => new CpuCoreInfo(0, p, [p * 2, (p * 2) + 1]))
            .ToList();

        IReadOnlyList<int> order = CpuTopologyHelper.OrderLogicalProcessors(amd8C16T);
        Assert.Equal([0, 2, 4, 6, 8, 10, 12, 14, 1, 3, 5, 7, 9, 11, 13, 15], order);

        Assert.Equal((nint)0x5555, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(8, 16, topologyOverride: amd8C16T));
        Assert.Equal((nint)0x0055, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(4, 16, coreStartOffset: 0, topologyOverride: amd8C16T));
        Assert.Equal((nint)0x5500, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(4, 16, coreStartOffset: 4, topologyOverride: amd8C16T));
    }

    // 行为: AgentBoard/Intel混合大小核拓扑优先使用高能效P核首线程再E核最后P核超线程
    [Fact]
    public void OrderLogicalProcessors_IntelHybridPCoresAndECores_PrioritizesEfficiencyClassDescending()
    {
        List<CpuCoreInfo> hybrid =
        [
            new(0, 2, [4]),
            new(1, 1, [2, 3]),
            new(0, 3, [5]),
            new(1, 0, [0, 1]),
            new(0, 4, [6]),
            new(0, 5, [7])
        ];

        IReadOnlyList<int> order = CpuTopologyHelper.OrderLogicalProcessors(hybrid);
        Assert.Equal([0, 2, 4, 5, 6, 7, 1, 3], order);

        Assert.Equal((nint)0b0000_0101, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(2, 8, topologyOverride: hybrid));
        Assert.Equal((nint)0b0011_0101, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(4, 8, topologyOverride: hybrid));
        Assert.Equal((nint)0b1111_0101, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(6, 8, topologyOverride: hybrid));
    }

    // 行为: AgentBoard/非SMT与退化拓扑确定性选核并正确解码Win32逻辑处理器缓冲区
    [Fact]
    public void TopologyHelper_NonSmtFallbackAndWin32BufferDecode_WorkDeterministically()
    {
        List<CpuCoreInfo> nonSmt = Enumerable.Range(0, 4).Select(i => new CpuCoreInfo(0, i, [i])).ToList();
        Assert.Equal([0, 1, 2, 3], CpuTopologyHelper.OrderLogicalProcessors(nonSmt));
        Assert.Equal((nint)0x03, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(2, 4, coreStartOffset: 0, topologyOverride: nonSmt));
        Assert.Equal((nint)0x0C, ProcessExecutionPolicyHelper.BuildProcessorAffinityMask(2, 4, coreStartOffset: 2, topologyOverride: nonSmt));

        IReadOnlyList<int> fallback6 = CpuTopologyHelper.OrderLogicalProcessors(CpuTopologyHelper.BuildFallbackTopology(6));
        Assert.Equal([0, 2, 4, 1, 3, 5], fallback6);

        byte[] win32Buffer = BuildSyntheticWin32ProcessorCoreBuffer((1, 0b11UL), (0, 0b100UL));
        IReadOnlyList<CpuCoreInfo> parsed = CpuTopologyHelper.ParseLogicalProcessorInformationBuffer(win32Buffer, pointerSize: 8);
        Assert.Equal(2, parsed.Count);
        Assert.Equal((byte)1, parsed[0].EfficiencyClass);
        Assert.Equal([0, 1], parsed[0].LogicalProcessorIndices);
        Assert.Equal((byte)0, parsed[1].EfficiencyClass);
        Assert.Equal([2], parsed[1].LogicalProcessorIndices);
    }

    // 行为: AgentBoard/dotnet_build命令在Shell与参数列表双形式下注入按亲和掩码隔离的共享编译与并发数
    [Fact]
    public void ApplyBuildOptions_DotnetBuild_InjectsSharedCompilationAndParallelLimitInBothForms()
    {
        ProcessExecutionOptions options = new() { MaxCpuCores = 8, CoreStartOffset = 0 };
        string shellResult = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToShellCommand(
            "dotnet build Engine/GalaxyBox.sln",
            options,
            totalLogicalProcessorsOverride: 16);
        Assert.Contains("-p:UseSharedCompilation=true", shellResult);
        Assert.Contains("-p:SharedCompilationId=agentboard-m5555", shellResult);
        Assert.Contains("-m:8", shellResult);
        Assert.DoesNotContain("xUnit.MaxParallelThreads", shellResult);

        string explicitMax = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToShellCommand(
            "dotnet build Engine/GalaxyBox.sln -m:4",
            new ProcessExecutionOptions { ExplicitAffinityMask = 0x5500 },
            totalLogicalProcessorsOverride: 16);
        Assert.Contains("-p:SharedCompilationId=agentboard-m5500", explicitMax);
        Assert.DoesNotContain("-m:8", explicitMax);

        IReadOnlyList<string> argsResult = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToArguments(
            "dotnet",
            ["build", "Engine/GalaxyBox.sln"],
            options,
            totalLogicalProcessorsOverride: 16);
        Assert.Contains("-p:UseSharedCompilation=true", argsResult);
        Assert.Contains("-p:SharedCompilationId=agentboard-m5555", argsResult);
        Assert.Contains("-m:8", argsResult);
    }

    // 行为: AgentBoard/StartInfo环境变量策略区分dotnet_build与dotnet_test，仅build启用共享编译TTL
    [Fact]
    public void ApplyStartInfoOptions_DistinguishesDotnetBuildFromDotnetTest()
    {
        if (Environment.ProcessorCount <= 1)
        {
            return;
        }

        ProcessExecutionOptions options = new() { MaxCpuCores = 1, UseBelowNormalPriority = true };

        ProcessStartInfo directBuild = new("dotnet");
        directBuild.ArgumentList.Add("build");
        directBuild.ArgumentList.Add("Engine/GalaxyBox.sln");
        ProcessExecutionPolicyHelper.ApplyStartInfoOptions(directBuild, options);
        Assert.False(directBuild.Environment.ContainsKey("UseSharedCompilation"));
        Assert.Equal("120", directBuild.Environment["VBCSCOMPILER_TTL"]);
        Assert.Equal("1", directBuild.Environment["DOTNET_PROCESSOR_COUNT"]);

        ProcessStartInfo shellBuild = new("pwsh.exe");
        shellBuild.ArgumentList.Add("-NoProfile");
        shellBuild.ArgumentList.Add("-Command");
        shellBuild.ArgumentList.Add("dotnet build Engine/GalaxyBox.sln");
        ProcessExecutionPolicyHelper.ApplyStartInfoOptions(shellBuild, options);
        Assert.False(shellBuild.Environment.ContainsKey("UseSharedCompilation"));
        Assert.Equal("120", shellBuild.Environment["VBCSCOMPILER_TTL"]);

        ProcessStartInfo testStart = new("dotnet");
        testStart.ArgumentList.Add("test");
        testStart.ArgumentList.Add("Engine/GalaxyBox.sln");
        ProcessExecutionPolicyHelper.ApplyStartInfoOptions(testStart, options);
        Assert.Equal("false", testStart.Environment["UseSharedCompilation"]);
        Assert.False(testStart.Environment.ContainsKey("VBCSCOMPILER_TTL"));

        string testCmd = ProcessExecutionPolicyHelper.ApplyCommandPoliciesToShellCommand(
            "dotnet test Engine/GalaxyBox.sln --no-build",
            new ProcessExecutionOptions { MaxCpuCores = 8 },
            totalLogicalProcessorsOverride: 16);
        Assert.Equal("dotnet test Engine/GalaxyBox.sln --no-build -- xUnit.MaxParallelThreads=4", testCmd);
        Assert.DoesNotContain("SharedCompilationId", testCmd);
    }

    private static byte[] BuildSyntheticWin32ProcessorCoreBuffer(params (byte EfficiencyClass, ulong Mask)[] cores)
    {
        const int recordSize = 48;
        byte[] buffer = new byte[cores.Length * recordSize];
        for (int i = 0; i < cores.Length; i++)
        {
            int offset = i * recordSize;
            BitConverter.TryWriteBytes(buffer.AsSpan(offset, 4), 0); // RelationProcessorCore
            BitConverter.TryWriteBytes(buffer.AsSpan(offset + 4, 4), recordSize);
            buffer[offset + 9] = cores[i].EfficiencyClass;
            BitConverter.TryWriteBytes(buffer.AsSpan(offset + 30, 2), (ushort)1); // GroupCount
            BitConverter.TryWriteBytes(buffer.AsSpan(offset + 32, 8), cores[i].Mask);
            BitConverter.TryWriteBytes(buffer.AsSpan(offset + 40, 2), (ushort)0); // Group 0
        }

        return buffer;
    }
}
