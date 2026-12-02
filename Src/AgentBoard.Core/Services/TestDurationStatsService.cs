using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

/// <summary>
/// 统计各验证命令在不同核数档位下的历史成功耗时中位数，为测试与合并进度提供可靠预期。
/// </summary>
public sealed class TestDurationStatsService
{
    private readonly ITestQueueStateRepository? _stateRepository;
    private readonly Lock _syncRoot = new();
    private readonly Dictionary<(string CommandKey, int CpuCores), List<long>> _samplesByKeyAndCores = [];
    private readonly Dictionary<string, List<long>> _samplesByKey = new(StringComparer.OrdinalIgnoreCase);

    public TestDurationStatsService(ITestQueueStateRepository? stateRepository = null)
    {
        _stateRepository = stateRepository;
        LoadInitialSamples();
    }

    public void RecordSample(string command, int cpuCores, long durationMs)
    {
        if (string.IsNullOrWhiteSpace(command) || durationMs <= 0)
        {
            return;
        }

        string key = TestStepLabelHelper.NormalizeCommandKey(command);
        int normalizedCores = Math.Max(0, cpuCores);
        DateTimeOffset now = DateTimeOffset.UtcNow;

        lock (_syncRoot)
        {
            AppendInMemoryUnderLock(key, normalizedCores, durationMs);
        }

        try
        {
            _stateRepository?.AppendStepDurationSample(new PersistedStepDurationSample
            {
                CommandKey = key,
                CpuCores = normalizedCores,
                DurationMs = durationMs,
                RecordedAtUtc = now
            });
        }
        catch
        {
            // 历史耗时写入失败不影响主验证流程。
        }
    }

    public long? EstimateStepDurationMs(string command, int cpuCores)
    {
        if (string.IsNullOrWhiteSpace(command))
        {
            return null;
        }

        string key = TestStepLabelHelper.NormalizeCommandKey(command);
        int normalizedCores = Math.Max(0, cpuCores);

        lock (_syncRoot)
        {
            if (_samplesByKeyAndCores.TryGetValue((key, normalizedCores), out List<long>? exactSamples) &&
                exactSamples.Count >= BoardCoreConsts.MIN_EXACT_CORE_DURATION_SAMPLES)
            {
                return ComputeMedian(exactSamples);
            }

            if (_samplesByKey.TryGetValue(key, out List<long>? fallbackSamples) && fallbackSamples.Count > 0)
            {
                return ComputeMedian(fallbackSamples);
            }

            return null;
        }
    }

    private void LoadInitialSamples()
    {
        if (_stateRepository is null)
        {
            return;
        }

        try
        {
            IReadOnlyList<PersistedStepDurationSample> persisted = _stateRepository.LoadRecentStepDurationSamples(
                BoardCoreConsts.MAX_STEP_DURATION_SAMPLES_PER_KEY);
            lock (_syncRoot)
            {
                foreach (PersistedStepDurationSample sample in persisted)
                {
                    if (sample.DurationMs > 0 && !string.IsNullOrWhiteSpace(sample.CommandKey))
                    {
                        AppendInMemoryUnderLock(sample.CommandKey, Math.Max(0, sample.CpuCores), sample.DurationMs);
                    }
                }
            }
        }
        catch
        {
            // 历史样本读取异常时按冷启动处理。
        }
    }

    private void AppendInMemoryUnderLock(string key, int cpuCores, long durationMs)
    {
        if (!_samplesByKeyAndCores.TryGetValue((key, cpuCores), out List<long>? byCores))
        {
            byCores = [];
            _samplesByKeyAndCores[(key, cpuCores)] = byCores;
        }
        byCores.Add(durationMs);
        if (byCores.Count > BoardCoreConsts.MAX_STEP_DURATION_SAMPLES_PER_KEY)
        {
            byCores.RemoveAt(0);
        }

        if (!_samplesByKey.TryGetValue(key, out List<long>? all))
        {
            all = [];
            _samplesByKey[key] = all;
        }
        all.Add(durationMs);
        if (all.Count > BoardCoreConsts.MAX_STEP_DURATION_SAMPLES_PER_KEY * 2)
        {
            all.RemoveAt(0);
        }
    }

    private static long ComputeMedian(List<long> values)
    {
        long[] sorted = [.. values];
        Array.Sort(sorted);
        int mid = sorted.Length / 2;
        if (sorted.Length % 2 == 1)
        {
            return sorted[mid];
        }

        return (sorted[mid - 1] + sorted[mid]) / 2;
    }
}
