using System.Runtime.InteropServices;
using AgentBoard.Git.Constants;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

/// <summary>
/// CPU 物理核心拓扑解析与轮询选核辅助器：优先利用性能核及每个物理核的首个逻辑线程，避免超线程争抢。
/// </summary>
public static class CpuTopologyHelper
{
    private static readonly Lazy<IReadOnlyList<CpuCoreInfo>> SystemTopologyLazy =
        new(QuerySystemTopologyOrFallback, LazyThreadSafetyMode.ExecutionAndPublication);

    private static readonly Lazy<IReadOnlyList<int>> SystemPreferredOrderLazy =
        new(() => OrderLogicalProcessors(SystemTopologyLazy.Value), LazyThreadSafetyMode.ExecutionAndPublication);

    public static IReadOnlyList<CpuCoreInfo> GetSystemTopology() => SystemTopologyLazy.Value;

    public static IReadOnlyList<int> GetSystemPreferredLogicalOrder() => SystemPreferredOrderLazy.Value;

    public static IReadOnlyList<CpuCoreInfo> BuildFallbackTopology(int totalLogicalProcessors)
    {
        if (totalLogicalProcessors <= 0)
        {
            return [];
        }

        int physicalCount = (totalLogicalProcessors + 1) / 2;
        List<CpuCoreInfo> cores = new(physicalCount);
        for (int p = 0; p < physicalCount; p++)
        {
            int first = p * 2;
            int second = first + 1;
            List<int> logicalIndices = second < totalLogicalProcessors
                ? [first, second]
                : [first];
            cores.Add(new CpuCoreInfo(0, p, logicalIndices));
        }

        return cores;
    }

    public static IReadOnlyList<int> OrderLogicalProcessors(IReadOnlyList<CpuCoreInfo> cores)
    {
        if (cores.Count == 0)
        {
            return [];
        }

        List<IReadOnlyList<int>> orderedLogicalLists = cores
            .OrderByDescending(c => c.EfficiencyClass)
            .ThenBy(c => c.PhysicalCoreIndex)
            .Select(c => (IReadOnlyList<int>)c.LogicalProcessorIndices
                .Where(idx => idx >= 0)
                .Distinct()
                .OrderBy(idx => idx)
                .ToList())
            .Where(list => list.Count > 0)
            .ToList();

        if (orderedLogicalLists.Count == 0)
        {
            return [];
        }

        int maxSmtWidth = orderedLogicalLists.Max(list => list.Count);
        List<int> result = [];
        HashSet<int> seen = [];

        // 按轮次跨物理核依次抽取第 1、第 2……个逻辑线程，优先铺满不重叠的物理核。
        for (int slot = 0; slot < maxSmtWidth; slot++)
        {
            foreach (IReadOnlyList<int> indices in orderedLogicalLists)
            {
                if (slot < indices.Count && seen.Add(indices[slot]))
                {
                    result.Add(indices[slot]);
                }
            }
        }

        return result;
    }

    public static nint BuildAffinityMaskFromOrder(
        IReadOnlyList<int> preferredOrder,
        int coreCount,
        int startOffset = 0)
    {
        if (preferredOrder.Count == 0 || coreCount <= 0 || coreCount >= preferredOrder.Count)
        {
            return 0;
        }

        int cappedCount = Math.Min(coreCount, ProcessPolicyConsts.MAX_AFFINITY_MASK_BITS);
        int normalizedStart = startOffset <= 0 ? 0 : startOffset % preferredOrder.Count;
        ulong mask = 0;

        for (int i = 0; i < cappedCount; i++)
        {
            int logicalIndex = preferredOrder[(normalizedStart + i) % preferredOrder.Count];
            if (logicalIndex >= 0 && logicalIndex < ProcessPolicyConsts.MAX_AFFINITY_MASK_BITS)
            {
                mask |= 1UL << logicalIndex;
            }
        }

        return unchecked((nint)mask);
    }

    public static IReadOnlyList<CpuCoreInfo> ParseLogicalProcessorInformationBuffer(
        ReadOnlySpan<byte> buffer,
        int pointerSize)
    {
        List<CpuCoreInfo> cores = [];
        int groupAffinitySize = pointerSize + 8;
        int offset = 0;
        int physicalIndex = 0;

        while (offset + 8 <= buffer.Length)
        {
            int relationship = BitConverter.ToInt32(buffer.Slice(offset, 4));
            int size = BitConverter.ToInt32(buffer.Slice(offset + 4, 4));
            if (size < 8 || offset + size > buffer.Length)
            {
                break;
            }

            if (relationship == ProcessPolicyConsts.RELATION_PROCESSOR_CORE && size >= 32)
            {
                byte efficiencyClass = buffer[offset + 9];
                ushort groupCount = BitConverter.ToUInt16(buffer.Slice(offset + 30, 2));
                List<int> logicalIndices = [];

                for (int g = 0; g < groupCount; g++)
                {
                    int groupOffset = offset + 32 + (g * groupAffinitySize);
                    if (groupOffset + groupAffinitySize > offset + size)
                    {
                        break;
                    }

                    ulong mask = pointerSize == 8
                        ? BitConverter.ToUInt64(buffer.Slice(groupOffset, 8))
                        : BitConverter.ToUInt32(buffer.Slice(groupOffset, 4));
                    ushort group = BitConverter.ToUInt16(buffer.Slice(groupOffset + pointerSize, 2));
                    if (group != 0)
                    {
                        continue;
                    }

                    int bitsInMask = pointerSize * 8;
                    for (int bit = 0; bit < bitsInMask; bit++)
                    {
                        if ((mask & (1UL << bit)) != 0)
                        {
                            logicalIndices.Add(bit);
                        }
                    }
                }

                if (logicalIndices.Count > 0)
                {
                    cores.Add(new CpuCoreInfo(efficiencyClass, physicalIndex++, logicalIndices));
                }
            }

            offset += size;
        }

        return cores;
    }

    private static IReadOnlyList<CpuCoreInfo> QuerySystemTopologyOrFallback()
    {
        if (OperatingSystem.IsWindows() && TryQueryWindowsProcessorCores(out IReadOnlyList<CpuCoreInfo> cores) && cores.Count > 0)
        {
            return cores;
        }

        return BuildFallbackTopology(Environment.ProcessorCount);
    }

    private static bool TryQueryWindowsProcessorCores(out IReadOnlyList<CpuCoreInfo> cores)
    {
        cores = [];
        int requiredLength = 0;
        GetLogicalProcessorInformationEx(ProcessPolicyConsts.RELATION_PROCESSOR_CORE, 0, ref requiredLength);
        if (Marshal.GetLastWin32Error() != ProcessPolicyConsts.ERROR_INSUFFICIENT_BUFFER || requiredLength <= 0)
        {
            return false;
        }

        nint bufferPtr = Marshal.AllocHGlobal(requiredLength);
        try
        {
            if (!GetLogicalProcessorInformationEx(ProcessPolicyConsts.RELATION_PROCESSOR_CORE, bufferPtr, ref requiredLength))
            {
                return false;
            }

            byte[] managed = new byte[requiredLength];
            Marshal.Copy(bufferPtr, managed, 0, requiredLength);
            cores = ParseLogicalProcessorInformationBuffer(managed, IntPtr.Size);
            return cores.Count > 0;
        }
        catch
        {
            return false;
        }
        finally
        {
            Marshal.FreeHGlobal(bufferPtr);
        }
    }

    [DllImport("kernel32.dll", SetLastError = true)]
    [DefaultDllImportSearchPaths(DllImportSearchPath.System32)]
    [return: MarshalAs(UnmanagedType.Bool)]
    private static extern bool GetLogicalProcessorInformationEx(
        int relationshipType,
        nint buffer,
        ref int returnedLength);
}
