using AgentBoard.Core.Models;

namespace AgentBoard.Core.Storage;

/// <summary>
/// 托管测试队列排队状态与已验证代码树缓存的持久化仓储，用于热更新期间仅排空当前运行中任务并保留其余排队项。
/// </summary>
public interface ITestQueueStateRepository
{
    void Initialize();
    void UpsertQueuedRun(PersistedQueuedTestRun entry);
    void DeleteQueuedRun(string runId);
    IReadOnlyList<PersistedQueuedTestRun> LoadQueuedRuns();
    void UpsertVerifiedTree(PersistedVerifiedTree record);
    IReadOnlyList<PersistedVerifiedTree> LoadVerifiedTrees();
    void AppendStepDurationSample(PersistedStepDurationSample sample) { }
    IReadOnlyList<PersistedStepDurationSample> LoadRecentStepDurationSamples(int maxSamplesPerKey) => [];

    void AppendTestUnitDurationSamples(IReadOnlyList<PersistedTestUnitDurationSample> samples) { }
    IReadOnlyList<PersistedTestUnitDurationSample> LoadRecentTestUnitDurationSamples(int maxSamplesPerSuite) => [];
    void UpsertTestRunProfile(TestRunProfileSummary profile) { }
    TestRunProfileSummary? LoadTestRunProfile(string runId) => null;
    IReadOnlyList<TestRunProfileSummary> LoadRecentTestRunProfiles(int limit) => [];
    void UpsertFlakyRecords(IReadOnlyList<TestFlakyRecord> records) { }
    IReadOnlyList<TestFlakyRecord> LoadFlakyRecords(int limit = 0) => [];
    int PruneNeverFailedFlakyRecords() => 0;
}
