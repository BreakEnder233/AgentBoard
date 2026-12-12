using AgentBoard.Core.Enums;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services;

public sealed record ParallelShardCandidate(
    ExpandedVerifyStep Step,
    string? ParallelGroup,
    int? CoreWeight = null,
    int? MinCores = null,
    int? MaxCores = null,
    int? MinBudgetCoresForParallel = null);

/// <summary>
/// 通用多并发组物理核分配器：按步骤声明的 <c>ParallelGroup</c> 与核权重/上下限，
/// 在机器可用核预算内自动规划并行波次并分配互不重叠的物理核区间（无需手算 CoreStartOffset）。
/// </summary>
public static class ParallelCoreBudgetAllocator
{
    public static List<ExpandedVerifyStep> Allocate(
        IReadOnlyList<ParallelShardCandidate> candidates,
        int budgetCores,
        int maxParallelProcessesPerGroup = 0)
    {
        if (candidates.Count == 0)
        {
            return [];
        }

        int normalizedBudget = Math.Max(1, budgetCores);
        Dictionary<string, List<ParallelShardCandidate>> grouped = new(StringComparer.OrdinalIgnoreCase);
        foreach (ParallelShardCandidate candidate in candidates)
        {
            if (string.IsNullOrWhiteSpace(candidate.ParallelGroup))
            {
                continue;
            }

            string groupKey = candidate.ParallelGroup.Trim();
            if (!grouped.TryGetValue(groupKey, out List<ParallelShardCandidate>? list))
            {
                list = [];
                grouped[groupKey] = list;
            }
            list.Add(candidate);
        }

        List<ExpandedVerifyStep> output = new(candidates.Count);
        HashSet<string> emittedGroups = new(StringComparer.OrdinalIgnoreCase);

        foreach (ParallelShardCandidate candidate in candidates)
        {
            if (string.IsNullOrWhiteSpace(candidate.ParallelGroup))
            {
                output.Add(candidate.Step);
                continue;
            }

            string groupKey = candidate.ParallelGroup.Trim();
            if (!emittedGroups.Add(groupKey))
            {
                continue;
            }

            List<ParallelShardCandidate> groupItems = grouped[groupKey];
            output.AddRange(AllocateSingleGroup(groupKey, groupItems, normalizedBudget, maxParallelProcessesPerGroup));
        }

        return output;
    }

    private static List<ExpandedVerifyStep> AllocateSingleGroup(
        string groupKey,
        List<ParallelShardCandidate> items,
        int budgetCores,
        int maxParallelProcessesPerGroup)
    {
        if (items.Count <= 1 || maxParallelProcessesPerGroup == 1)
        {
            return items.Select(c => c.Step).ToList();
        }

        int requiredMinBudget = items
            .Where(i => i.MinBudgetCoresForParallel.HasValue && i.MinBudgetCoresForParallel.Value > 0)
            .Select(i => i.MinBudgetCoresForParallel!.Value)
            .DefaultIfEmpty(0)
            .Max();
        if (requiredMinBudget > 0 && budgetCores < requiredMinBudget)
        {
            return items.Select(c => c.Step).ToList();
        }

        List<NormalizedItem> normalized = items
            .Select((item, idx) => NormalizeItem(item, idx, budgetCores))
            .ToList();

        List<List<NormalizedItem>> waves = BuildWaves(normalized, budgetCores, maxParallelProcessesPerGroup);
        int multiWaveCount = waves.Count(w => w.Count > 1);
        int waveOrdinal = 0;

        List<ExpandedVerifyStep> result = new(items.Count);
        foreach (List<NormalizedItem> wave in waves)
        {
            if (wave.Count == 1)
            {
                result.Add(wave[0].Candidate.Step);
                continue;
            }

            waveOrdinal++;
            string batchId = waves.Count > 1 && multiWaveCount > 1
                ? $"{groupKey}#w{waveOrdinal}"
                : groupKey;
            AllocateWaveCores(wave, budgetCores, batchId, result);
        }

        return result;
    }

    private static NormalizedItem NormalizeItem(ParallelShardCandidate item, int index, int budgetCores)
    {
        int defaultMin = item.Step.ParallelPolicy == Enum_TestParallelPolicy.StrictSingleThread
            ? 1
            : (budgetCores >= 4 ? 2 : 1);
        int minCores = item.MinCores is > 0
            ? Math.Clamp(item.MinCores.Value, 1, budgetCores)
            : Math.Clamp(defaultMin, 1, budgetCores);

        int defaultMax = item.Step.ParallelPolicy == Enum_TestParallelPolicy.StrictSingleThread
            ? Math.Max(minCores, 2)
            : budgetCores;
        int maxCores = item.MaxCores is > 0
            ? Math.Clamp(item.MaxCores.Value, minCores, budgetCores)
            : Math.Clamp(defaultMax, minCores, budgetCores);

        int weight = Math.Max(1, item.CoreWeight ?? 1);
        return new NormalizedItem(item, index, minCores, maxCores, weight);
    }

    private static List<List<NormalizedItem>> BuildWaves(
        List<NormalizedItem> items,
        int budgetCores,
        int maxParallelProcessesPerGroup)
    {
        List<List<NormalizedItem>> waves = [];
        List<NormalizedItem> current = [];
        int currentMinSum = 0;

        foreach (NormalizedItem item in items)
        {
            bool exceedsProcessCap = maxParallelProcessesPerGroup > 0 && current.Count >= maxParallelProcessesPerGroup;
            bool exceedsBudget = current.Count > 0 && currentMinSum + item.MinCores > budgetCores;
            if (exceedsProcessCap || exceedsBudget)
            {
                waves.Add(current);
                current = [];
                currentMinSum = 0;
            }

            current.Add(item);
            currentMinSum += item.MinCores;
        }

        if (current.Count > 0)
        {
            waves.Add(current);
        }

        return waves;
    }

    private static void AllocateWaveCores(
        List<NormalizedItem> wave,
        int budgetCores,
        string batchId,
        List<ExpandedVerifyStep> output)
    {
        int[] alloc = new int[wave.Count];
        int used = 0;
        for (int i = 0; i < wave.Count; i++)
        {
            alloc[i] = wave[i].MinCores;
            used += alloc[i];
        }

        int remaining = Math.Max(0, budgetCores - used);
        while (remaining > 0)
        {
            int totalEligibleWeight = 0;
            for (int i = 0; i < wave.Count; i++)
            {
                if (alloc[i] < wave[i].MaxCores)
                {
                    totalEligibleWeight += wave[i].Weight;
                }
            }

            if (totalEligibleWeight <= 0)
            {
                break;
            }

            int distributed = 0;
            List<(int Index, double Remainder)> remainders = [];
            for (int i = 0; i < wave.Count; i++)
            {
                if (alloc[i] >= wave[i].MaxCores)
                {
                    continue;
                }

                double exactShare = (double)remaining * wave[i].Weight / totalEligibleWeight;
                int floorGain = Math.Min((int)Math.Floor(exactShare), wave[i].MaxCores - alloc[i]);
                if (floorGain > 0)
                {
                    alloc[i] += floorGain;
                    distributed += floorGain;
                }

                if (alloc[i] < wave[i].MaxCores)
                {
                    remainders.Add((i, exactShare - Math.Floor(exactShare)));
                }
            }

            remaining -= distributed;
            if (remaining > 0)
            {
                foreach (var entry in remainders
                    .OrderByDescending(r => r.Remainder)
                    .ThenByDescending(r => wave[r.Index].Weight)
                    .ThenBy(r => r.Index))
                {
                    if (remaining <= 0)
                    {
                        break;
                    }

                    if (alloc[entry.Index] < wave[entry.Index].MaxCores)
                    {
                        alloc[entry.Index]++;
                        remaining--;
                    }
                }
            }
        }

        int offset = 0;
        for (int i = 0; i < wave.Count; i++)
        {
            ExpandedVerifyStep src = wave[i].Candidate.Step;
            int cores = alloc[i];
            output.Add(new ExpandedVerifyStep
            {
                DisplayCommand = src.DisplayCommand,
                ShellCommand = src.ShellCommand,
                Executable = src.Executable,
                Arguments = src.Arguments,
                ParallelBatchId = batchId,
                ParallelPolicy = src.ParallelPolicy,
                OverrideMaxCpuCores = cores,
                OverrideCoreStartOffset = offset
            });
            offset += cores;
        }
    }

    private sealed record NormalizedItem(
        ParallelShardCandidate Candidate,
        int OriginalIndex,
        int MinCores,
        int MaxCores,
        int Weight);
}
