using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

/// <summary>
/// 工单最近一次失败托管测试证据的只读提供者接口（由托管测试队列维护并在复测通过后清除）。
/// </summary>
public interface ITestFailureEvidenceProvider
{
    TestFailureEvidence? GetLatestFailureEvidence(long taskId);
}
