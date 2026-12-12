using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services.Presets;

/// <summary>
/// Python PyTest 零配置预设：扫描 `tests/` 子目录并与 `src/&lt;mod&gt;` 或 `&lt;mod&gt;` 建立映射。
/// </summary>
public sealed class PythonAutoSmartTestPresetProvider : ISmartTestPresetProvider
{
    public const string ID = "python-auto";
    public string PresetId => ID;
    public string DisplayName => "Python PyTest 自动预设";

    public bool CanDetect(string repoRoot)
    {
        return File.Exists(Path.Combine(repoRoot, "pyproject.toml"))
            || File.Exists(Path.Combine(repoRoot, "pytest.ini"))
            || Directory.Exists(Path.Combine(repoRoot, "tests"));
    }

    public SmartTestAutoDraftResult DiscoverDraft(string repoRoot, SmartTestConfig? userOverrides = null)
    {
        string fullRoot = Path.GetFullPath(repoRoot);
        string testsRoot = Path.Combine(fullRoot, "tests");
        List<DeclarativeTestShardConfig> shards = [];
        List<ProjectGraphNodeInfo> graphNodes = [];

        if (Directory.Exists(testsRoot))
        {
            foreach (string subDir in Directory.EnumerateDirectories(testsRoot).OrderBy(d => d, StringComparer.OrdinalIgnoreCase))
            {
                string name = Path.GetFileName(subDir);
                if (name.StartsWith('.') || string.Equals(name, "__pycache__", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                List<string> patterns = [$"tests/{name}/**"];
                if (Directory.Exists(Path.Combine(fullRoot, "src", name)))
                {
                    patterns.Add($"src/{name}/**");
                }
                if (Directory.Exists(Path.Combine(fullRoot, "app", name)))
                {
                    patterns.Add($"app/{name}/**");
                }
                if (Directory.Exists(Path.Combine(fullRoot, name)))
                {
                    patterns.Add($"{name}/**");
                }

                graphNodes.Add(new ProjectGraphNodeInfo
                {
                    Id = $"tests/{name}",
                    Name = name,
                    RelativePath = $"tests/{name}",
                    DirectoryPrefix = $"tests/{name}/",
                    IsTestProject = true
                });

                shards.Add(new DeclarativeTestShardConfig
                {
                    Label = name,
                    ShellCommand = $"pytest -q tests/{name}",
                    MatchPatterns = patterns,
                    ParallelPolicy = Enum_TestParallelPolicy.LogicFast,
                    ParallelGroup = "python-auto-parallel"
                });
            }
        }

        if (shards.Count == 0)
        {
            shards.Add(new DeclarativeTestShardConfig
            {
                Label = "pytest",
                ShellCommand = "pytest -q",
                MatchPatterns = ["**/*.py"],
                ParallelPolicy = Enum_TestParallelPolicy.LogicFast
            });
        }

        SmartTestConfig generated = new()
        {
            Preset = ID,
            ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore"],
            FallbackFullPatterns = ["pyproject.toml", "pytest.ini", "requirements*.txt", "setup.cfg"],
            FilterCommandTemplate = "pytest -q -k \"{filter}\" {target}",
            FallbackCommand = "pytest -q",
            Shards = shards
        };

        return new SmartTestAutoDraftResult
        {
            DetectedPreset = ID,
            DisplayName = DisplayName,
            RecommendedVerifyCommands = ["@smart-test"],
            RecommendedSmartTest = DotnetAutoSmartTestPresetProvider.MergeOverrides(generated, userOverrides),
            ProjectGraph = graphNodes,
            Notes = [$"识别到 Python/PyTest 仓库（{shards.Count} 个分片），已支持自动 JUnit XML 报告采集与并发执行。"]
        };
    }
}
