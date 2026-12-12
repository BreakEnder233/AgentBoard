using AgentBoard.Core.Configuration;
using AgentBoard.Core.Models;

namespace AgentBoard.Git.Models;

public sealed class ProjectGraphNodeInfo
{
    public required string Id { get; init; }
    public required string Name { get; init; }
    public required string RelativePath { get; init; }
    public required string DirectoryPrefix { get; init; }
    public required bool IsTestProject { get; init; }
    public List<string> References { get; init; } = [];
    public List<string> CoveredTestIds { get; init; } = [];
}

public sealed class SmartTestAutoDraftResult
{
    public required string DetectedPreset { get; init; }
    public required string DisplayName { get; init; }
    public List<string> RecommendedVerifyCommands { get; init; } = [];
    public required SmartTestConfig RecommendedSmartTest { get; init; }
    public List<ProjectGraphNodeInfo> ProjectGraph { get; init; } = [];
    public List<string> Notes { get; init; } = [];
    public string? WrittenFilePath { get; init; }
    public bool ConfigHotReloaded { get; init; }
}

public sealed class SmartTestPreviewResult
{
    public required SmartTestConfigHealthSnapshot ConfigHealth { get; init; }
    public string? DetectedPreset { get; init; }
    public required bool ForceFull { get; init; }
    public List<string> ChangedPaths { get; init; } = [];
    public List<ProjectGraphNodeInfo> ProjectGraph { get; init; } = [];
    public List<TestRunStepPlanItem> PreviewSteps { get; init; } = [];
    public List<TestDiagnosticItem> Diagnostics { get; init; } = [];
}
