using AgentBoard.Core.Configuration;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services.Presets;

/// <summary>
/// 语言/生态相关的零配置智能测试预设发现器。
/// </summary>
public interface ISmartTestPresetProvider
{
    string PresetId { get; }
    string DisplayName { get; }
    bool CanDetect(string repoRoot);
    SmartTestAutoDraftResult DiscoverDraft(string repoRoot, SmartTestConfig? userOverrides = null);
}
