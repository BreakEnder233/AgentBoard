using System.Text.RegularExpressions;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Services.Presets;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;

namespace AgentBoard.Tests;

public sealed partial class RepoSelfConfigValidationTests : IDisposable
{
    private readonly string _tempDataDir;

    public RepoSelfConfigValidationTests()
    {
        _tempDataDir = Path.Combine(Path.GetTempPath(), $"ab-repo-self-cfg-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempDataDir);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempDataDir);
        try
        {
            if (Directory.Exists(_tempDataDir))
            {
                Directory.Delete(_tempDataDir, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录清理占用
        }
    }

    // 行为: 本仓 .agentboard.json 零告警加载，完整启用 verifyScalePolicy / codeComplexityPolicy / smartTest.profiling 且绝不含 Release 配置命令
    [Fact]
    public void RepoAgentBoardJson_LoadsWithZeroDiagnostics_AndEnablesAllGovernancePolicies()
    {
        string repoRoot = LocateRepositoryRoot();
        BoardProjectConfig config = BoardConfigLoader.Load(repoRoot);
        HotReloadedVerifyConfigResult reload = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(config, repoRoot);

        Assert.NotNull(reload.ConfigSourcePath);
        Assert.Equal(
            Path.GetFullPath(Path.Combine(repoRoot, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME)),
            Path.GetFullPath(reload.ConfigSourcePath!));
        Assert.Empty(config.ConfigDiagnostics);
        Assert.DoesNotContain(reload.Diagnostics, d =>
            string.Equals(d.Severity, "Warning", StringComparison.OrdinalIgnoreCase) ||
            string.Equals(d.Severity, "Error", StringComparison.OrdinalIgnoreCase));

        // VerifyScalePolicy (Advisory)
        Assert.True(config.VerifyScalePolicy.Enabled);
        Assert.Equal(Enum_GuardEnforcementMode.Advisory, config.VerifyScalePolicy.EffectiveEnforcementMode);

        // CodeComplexityPolicy (Advisory + IncrementalOnly + 本仓阈值)
        Assert.True(config.CodeComplexityPolicy.Enabled);
        Assert.Equal(Enum_GuardEnforcementMode.Advisory, config.CodeComplexityPolicy.EnforcementMode);
        Assert.Equal(Enum_CodeComplexityCheckMode.IncrementalOnly, config.CodeComplexityPolicy.CheckMode);
        Assert.Equal(18, config.CodeComplexityPolicy.MaxCyclomaticComplexity);
        Assert.Equal(4, config.CodeComplexityPolicy.MaxNestingDepth);
        Assert.Equal(8, config.CodeComplexityPolicy.MaxConstructorParameters);
        Assert.True(config.CodeComplexityPolicy.ExcludePositionalRecords);

        // SmartTest.Profiling 本仓短板配置
        Assert.NotNull(config.SmartTest);
        Assert.NotNull(config.SmartTest!.Profiling);
        Assert.True(config.SmartTest.Profiling!.SuppressDebugBuildHint);
        Assert.Equal(60_000, config.SmartTest.Profiling.AdvisorySlowClassMs);
        Assert.Equal(5_000, config.SmartTest.Profiling.AdvisorySlowCaseMs);
        Assert.Equal(40.0, config.SmartTest.Profiling.SlowClassWallSharePercent);

        // 静态命令面校验：全部 verifyCommands / verifyPresets / smartTest 命令不得出现 -c Release / --configuration Release
        foreach (string cmd in config.VerifyCommands)
        {
            AssertNoReleaseFlag(cmd, "verifyCommands");
        }

        foreach ((string presetName, List<string> cmds) in config.VerifyPresets)
        {
            foreach (string cmd in cmds)
            {
                AssertNoReleaseFlag(cmd, $"verifyPresets.{presetName}");
            }
        }

        AssertNoReleaseFlag(config.SmartTest.FilterCommandTemplate ?? string.Empty, "smartTest.filterCommandTemplate");
        AssertNoReleaseFlag(config.SmartTest.FallbackCommand ?? string.Empty, "smartTest.fallbackCommand");
        foreach (DeclarativeTestShardConfig shard in config.SmartTest.Shards)
        {
            AssertNoReleaseFlag(shard.ShellCommand ?? string.Empty, $"smartTest.shards[{shard.Label}]");
        }
    }

    // 行为: 本仓 PreviewSmartTestAsync 在 .cs / McpAppUi / dsh-agent-board / paseo-agent-board / forceFull=true 场景下均零 -c Release / --configuration Release
    [Fact]
    public async Task RepoSmartTestPreview_NeverContainsReleaseConfiguration_AcrossAllChangeMatrices()
    {
        string repoRoot = LocateRepositoryRoot();
        BoardProjectConfig config = BoardConfigLoader.Load(repoRoot);
        config.DataDirectory = _tempDataDir;

        string dbPath = config.ResolveDatabasePath();
        SqliteTaskRepository taskRepo = new(dbPath);
        taskRepo.Initialize();
        BoardChangeNotifier notifier = new();
        TaskBoardService board = new(taskRepo, config, notifier);
        SmartTestAdvisorService advisor = new(board, new ProcessRunner(), notifier);

        (string Scenario, IReadOnlyList<string>? ChangedPaths, bool ForceFull, string ExpectedCommandToken)[] scenarios =
        [
            (".cs 源码改动", ["Src/AgentBoard.Core/Services/TaskBoardService.cs"], false, "dotnet test"),
            ("McpAppUi 改动", ["McpAppUi/src/types.ts"], false, "McpAppUi"),
            ("dsh-agent-board 改动", ["dsh-agent-board/index.mjs"], false, "dsh-agent-board"),
            ("paseo-agent-board 改动", ["paseo-agent-board/src/index.ts"], false, "paseo-agent-board"),
            ("强制全量 forceFull=true", null, true, "dotnet test")
        ];

        foreach ((string scenario, IReadOnlyList<string>? changedPaths, bool forceFull, string expectedToken) in scenarios)
        {
            SmartTestPreviewResult preview = await advisor.PreviewSmartTestAsync(
                preset: null,
                changedPaths: changedPaths,
                forceFull: forceFull,
                cancellationToken: CancellationToken.None);

            Assert.NotNull(preview.ConfigHealth);
            Assert.Empty(preview.ConfigHealth.Warnings);
            Assert.Equal(60_000, preview.ConfigHealth.AdvisorySlowClassMs);
            Assert.Equal(5_000, preview.ConfigHealth.AdvisorySlowCaseMs);
            Assert.NotEmpty(preview.PreviewSteps);
            Assert.Contains(
                preview.PreviewSteps,
                step => step.Command.Contains(expectedToken, StringComparison.OrdinalIgnoreCase));

            foreach (TestRunStepPlanItem step in preview.PreviewSteps)
            {
                AssertNoReleaseFlag(step.Command, $"PreviewSmartTestAsync({scenario}) -> {step.ShortLabel}");
            }
        }
    }

    private static string LocateRepositoryRoot()
    {
        DirectoryInfo? current = new(AppContext.BaseDirectory);
        for (int depth = 0; depth < 12 && current is not null; depth++)
        {
            if (File.Exists(Path.Combine(current.FullName, "AgentBoard.sln")) &&
                File.Exists(Path.Combine(current.FullName, BoardCoreConsts.DEFAULT_CONFIG_FILE_NAME)))
            {
                return current.FullName;
            }

            current = current.Parent;
        }

        throw new DirectoryNotFoundException($"无法从 '{AppContext.BaseDirectory}' 向上定位包含 AgentBoard.sln 与 .agentboard.json 的仓库根目录。");
    }

    private static void AssertNoReleaseFlag(string command, string context)
    {
        Assert.False(
            ReleaseConfigFlagRegex().IsMatch(command),
            $"[{context}] 严禁出现 Release 配置参数（后台服务占用 bin/Release），实际命令：{command}");
    }

    [GeneratedRegex(@"(?:^|\s)(?:-c|--configuration)(?:\s+|=)Release(?:\s|$)", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex ReleaseConfigFlagRegex();
}
