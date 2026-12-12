using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services.Presets;

/// <summary>
/// Go 零配置预设：扫描含 `*_test.go` 的包目录并生成带 `-json` 输出的并行分片。
/// </summary>
public sealed class GoAutoSmartTestPresetProvider : ISmartTestPresetProvider
{
    public const string ID = "go-auto";
    public string PresetId => ID;
    public string DisplayName => "Go 包自动预设";

    public bool CanDetect(string repoRoot) => File.Exists(Path.Combine(repoRoot, "go.mod"));

    public SmartTestAutoDraftResult DiscoverDraft(string repoRoot, SmartTestConfig? userOverrides = null)
    {
        string fullRoot = Path.GetFullPath(repoRoot);
        List<string> testFiles = PresetDiscoveryHelper.EnumerateFilesBounded(fullRoot, "*_test.go", maxDepth: 4);

        HashSet<string> packageDirs = new(StringComparer.OrdinalIgnoreCase);
        foreach (string tf in testFiles)
        {
            string? dir = Path.GetDirectoryName(tf);
            if (!string.IsNullOrWhiteSpace(dir))
            {
                packageDirs.Add(Path.GetFullPath(dir));
            }
        }

        List<DeclarativeTestShardConfig> shards = [];
        List<ProjectGraphNodeInfo> graphNodes = [];
        foreach (string pkgDir in packageDirs.OrderBy(d => d, StringComparer.OrdinalIgnoreCase))
        {
            string prefix = PresetDiscoveryHelper.NormalizeRelativeDirPrefix(fullRoot, pkgDir);
            string pkgTarget = string.IsNullOrEmpty(prefix) ? "." : $"./{prefix.TrimEnd('/')}";
            string label = string.IsNullOrEmpty(prefix) ? "root" : prefix.TrimEnd('/');

            graphNodes.Add(new ProjectGraphNodeInfo
            {
                Id = pkgTarget,
                Name = label,
                RelativePath = pkgTarget,
                DirectoryPrefix = prefix,
                IsTestProject = true
            });

            shards.Add(new DeclarativeTestShardConfig
            {
                Label = label,
                ShellCommand = $"go test -json {pkgTarget}",
                MatchPatterns = [string.IsNullOrEmpty(prefix) ? "*.go" : $"{prefix}**"],
                ParallelPolicy = Enum_TestParallelPolicy.LogicFast,
                ParallelGroup = "go-auto-parallel"
            });
        }

        SmartTestConfig generated = new()
        {
            Preset = ID,
            ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore"],
            FallbackFullPatterns = ["go.mod", "go.sum", "go.work"],
            FilterCommandTemplate = "go test -json -run \"{filter}\" ./...",
            FallbackCommand = "go test -json ./...",
            Shards = shards
        };

        return new SmartTestAutoDraftResult
        {
            DetectedPreset = ID,
            DisplayName = DisplayName,
            RecommendedVerifyCommands = ["@smart-test"],
            RecommendedSmartTest = DotnetAutoSmartTestPresetProvider.MergeOverrides(generated, userOverrides),
            ProjectGraph = graphNodes,
            Notes = [$"识别到 {shards.Count} 个含测试的 Go 包目录，已生成并发 `-json` 测试分片以自动采集精确用例耗时。"]
        };
    }
}
