using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Git.Models;

namespace AgentBoard.Git.Services.Presets;

/// <summary>
/// Rust Cargo 零配置预设：解析根 `Cargo.toml` workspace members 与本地 path 依赖生成 crate 级并行测试分片。
/// </summary>
public sealed partial class RustAutoSmartTestPresetProvider : ISmartTestPresetProvider
{
    public const string ID = "rust-auto";
    public string PresetId => ID;
    public string DisplayName => "Rust Cargo 自动预设";

    public bool CanDetect(string repoRoot) => File.Exists(Path.Combine(repoRoot, "Cargo.toml"));

    public SmartTestAutoDraftResult DiscoverDraft(string repoRoot, SmartTestConfig? userOverrides = null)
    {
        string fullRoot = Path.GetFullPath(repoRoot);
        List<string> manifests = PresetDiscoveryHelper.EnumerateFilesBounded(fullRoot, "Cargo.toml", maxDepth: 4);
        List<ParsedCrate> crates = [];

        foreach (string path in manifests)
        {
            ParsedCrate? parsed = ParseCrate(fullRoot, path);
            if (parsed is not null)
            {
                crates.Add(parsed);
            }
        }

        Dictionary<string, ParsedCrate> byName = crates
            .GroupBy(c => c.Name, StringComparer.OrdinalIgnoreCase)
            .ToDictionary(g => g.Key, g => g.First(), StringComparer.OrdinalIgnoreCase);

        var impactedMap = PresetDiscoveryHelper.ComputeTransitiveImpactedTests(
            crates.Select(c => (
                c.Id,
                IsTest: true,
                (IReadOnlyCollection<string>)c.PathDepNames
                    .Where(byName.ContainsKey)
                    .Select(d => byName[d].Id)
                    .Distinct(StringComparer.OrdinalIgnoreCase)
                    .ToList())));

        List<ProjectGraphNodeInfo> graphNodes = [];
        List<DeclarativeTestShardConfig> shards = [];
        foreach (ParsedCrate crate in crates)
        {
            graphNodes.Add(new ProjectGraphNodeInfo
            {
                Id = crate.Id,
                Name = crate.Name,
                RelativePath = crate.RelativePath,
                DirectoryPrefix = crate.DirectoryPrefix,
                IsTestProject = true,
                References = crate.PathDepNames.Where(byName.ContainsKey).Select(d => byName[d].Id).ToList(),
                CoveredTestIds = impactedMap.TryGetValue(crate.Id, out var cov) ? [.. cov] : []
            });

            HashSet<string> patterns = [string.IsNullOrEmpty(crate.DirectoryPrefix) ? crate.RelativePath : $"{crate.DirectoryPrefix}**"];
            foreach (ParsedCrate other in crates)
            {
                if (impactedMap.TryGetValue(other.Id, out var otherCov) && otherCov.Contains(crate.Id) && !string.IsNullOrEmpty(other.DirectoryPrefix))
                {
                    patterns.Add($"{other.DirectoryPrefix}**");
                }
            }

            shards.Add(new DeclarativeTestShardConfig
            {
                Label = crate.Name,
                ShellCommand = $"cargo test -p {crate.Name}",
                MatchPatterns = patterns.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList(),
                ParallelPolicy = Enum_TestParallelPolicy.LogicFast,
                ParallelGroup = "rust-auto-parallel",
                RequiredFile = crate.RelativePath
            });
        }

        SmartTestConfig generated = new()
        {
            Preset = ID,
            ZeroImpactPatterns = ["docs/**", "**/*.md", ".gitignore"],
            FallbackFullPatterns = ["Cargo.toml", "Cargo.lock", "rust-toolchain.toml"],
            FilterCommandTemplate = "cargo test {filter}",
            FallbackCommand = "cargo test --workspace",
            Shards = shards
        };

        return new SmartTestAutoDraftResult
        {
            DetectedPreset = ID,
            DisplayName = DisplayName,
            RecommendedVerifyCommands = ["@smart-test"],
            RecommendedSmartTest = DotnetAutoSmartTestPresetProvider.MergeOverrides(generated, userOverrides),
            ProjectGraph = graphNodes,
            Notes = [$"识别到 {crates.Count} 个 Cargo crate，已生成基于 crate path 依赖图的并发验证分片。"]
        };
    }

    private static ParsedCrate? ParseCrate(string repoRoot, string manifestPath)
    {
        string full = Path.GetFullPath(manifestPath);
        string dir = Path.GetDirectoryName(full)!;
        string rel = NonCodePathClassifier.NormalizePath(Path.GetRelativePath(repoRoot, full));
        string prefix = PresetDiscoveryHelper.NormalizeRelativeDirPrefix(repoRoot, dir);

        try
        {
            string text = File.ReadAllText(full);
            Match nameMatch = PackageNameRegex().Match(text);
            if (!nameMatch.Success)
            {
                return null;
            }

            string crateName = nameMatch.Groups[1].Value.Trim();
            List<string> pathDeps = [];
            foreach (Match depMatch in PathDependencyRegex().Matches(text))
            {
                string depName = depMatch.Groups[1].Value.Trim();
                if (!string.IsNullOrWhiteSpace(depName))
                {
                    pathDeps.Add(depName);
                }
            }

            return new ParsedCrate(rel, crateName, rel, prefix, pathDeps);
        }
        catch
        {
            return null;
        }
    }

    [GeneratedRegex(@"\[package\][\s\S]*?^\s*name\s*=\s*""([^""]+)""", RegexOptions.Multiline)]
    private static partial Regex PackageNameRegex();

    [GeneratedRegex(@"^\s*([A-Za-z0-9_-]+)\s*=\s*\{[^}]*\bpath\s*=\s*""[^""]+""", RegexOptions.Multiline)]
    private static partial Regex PathDependencyRegex();

    private sealed record ParsedCrate(
        string Id,
        string Name,
        string RelativePath,
        string DirectoryPrefix,
        List<string> PathDepNames);
}
