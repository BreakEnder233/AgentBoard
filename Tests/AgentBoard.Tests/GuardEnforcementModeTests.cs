using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Vcs;
using AgentBoard.Git.Models;
using AgentBoard.Git.Services;
using AgentBoard.Git.Vcs;
using AgentBoard.Tests.TestHelpers;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Tests;

public sealed class GuardEnforcementModeTests : IDisposable
{
    private readonly string _tempRoot;

    public GuardEnforcementModeTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-guard-mode-{Guid.NewGuid():N}");
        Directory.CreateDirectory(_tempRoot);
    }

    public void Dispose()
    {
        try
        {
            if (Directory.Exists(_tempRoot))
            {
                Directory.Delete(_tempRoot, recursive: true);
            }
        }
        catch
        {
            // 忽略临时目录释放延迟。
        }
    }

    // 行为: 本仓根目录 .agentboard.json 仅使用 -c Debug、禁用 dotnet-auto 预设，并正确覆盖多端验证预设与声明式分片路由
    [Fact]
    public void RepoAgentBoardJson_EnforcesDebugConfigurationAndDeclarativeMultiStackShards()
    {
        string repoRoot = ResolveRepoRoot();
        string cfgPath = Path.Combine(repoRoot, ".agentboard.json");
        Assert.True(File.Exists(cfgPath), "本仓根目录必须存在 .agentboard.json。");

        string rawJson = File.ReadAllText(cfgPath, Encoding.UTF8);
        Assert.DoesNotContain("-c Release", rawJson, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("dotnet-auto", rawJson, StringComparison.OrdinalIgnoreCase);

        BoardProjectConfig cfg = BoardConfigLoader.Load(repoRoot);
        Assert.Empty(cfg.ConfigDiagnostics);
        Assert.Equal("AgentBoard", cfg.RepositoryName);
        Assert.Equal("main", cfg.BaseBranch);
        Assert.Equal(["dotnet build AgentBoard.sln -c Debug --nologo", "@smart-test"], cfg.VerifyCommands);

        Assert.True(cfg.VerifyPresets.ContainsKey("default"));
        Assert.True(cfg.VerifyPresets.ContainsKey("dotnet-only"));
        Assert.True(cfg.VerifyPresets.ContainsKey("full"));
        Assert.True(cfg.VerifyPresets.ContainsKey("docs-only"));

        List<string> fullPreset = cfg.VerifyPresets["full"];
        Assert.Contains(fullPreset, c => c.Contains("dotnet test AgentBoard.sln -c Debug", StringComparison.Ordinal));
        Assert.Contains(fullPreset, c => c.Contains("dsh-agent-board", StringComparison.Ordinal));
        Assert.Contains(fullPreset, c => c.Contains("paseo-agent-board", StringComparison.Ordinal) && c.Contains("typecheck", StringComparison.Ordinal));
        Assert.Contains(fullPreset, c => c.Contains("paseo-agent-board", StringComparison.Ordinal) && c.Contains("test", StringComparison.Ordinal));
        Assert.Contains(fullPreset, c => c.Contains("McpAppUi", StringComparison.Ordinal) && c.Contains("typecheck", StringComparison.Ordinal));
        Assert.Contains(fullPreset, c => c.Contains("McpAppUi", StringComparison.Ordinal) && c.Contains("check:wwwroot", StringComparison.Ordinal));

        Assert.True(cfg.DoesVerifyPresetCover("full", "default"));
        Assert.True(cfg.DoesVerifyPresetCover("full", "dotnet-only"));
        Assert.True(cfg.DoesVerifyPresetCover("full", "docs-only"));

        Assert.NotNull(cfg.SmartTest);
        Assert.Null(cfg.SmartTest!.Preset);
        Assert.Contains("-c Debug", cfg.SmartTest.FilterCommandTemplate, StringComparison.Ordinal);
        Assert.Contains("{filter}", cfg.SmartTest.FilterCommandTemplate, StringComparison.Ordinal);
        Assert.Contains("-c Debug", cfg.SmartTest.FallbackCommand, StringComparison.Ordinal);
        Assert.NotEmpty(cfg.SmartTest.ZeroImpactPatterns);
        Assert.NotEmpty(cfg.SmartTest.FallbackFullPatterns);

        List<ExpandedVerifyStep> docsSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Docs/guide.md"],
            cfg.SmartTest,
            [],
            TestAffinityConfig.Empty,
            repoRoot,
            forceFullSharded: false,
            customNonCodeDocPatterns: cfg.NonCodeDocPatterns);
        Assert.Empty(docsSteps);

        List<ExpandedVerifyStep> dotnetSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["Src/AgentBoard.Core/Configuration/BoardProjectConfig.cs"],
            cfg.SmartTest,
            [],
            TestAffinityConfig.Empty,
            repoRoot,
            forceFullSharded: false,
            customNonCodeDocPatterns: cfg.NonCodeDocPatterns);
        Assert.Single(dotnetSteps);
        Assert.Contains("dotnet test AgentBoard.sln -c Debug --no-build --nologo", dotnetSteps[0].ShellCommand, StringComparison.Ordinal);

        List<ExpandedVerifyStep> dshSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["dsh-agent-board/lib/index.js"],
            cfg.SmartTest,
            [],
            TestAffinityConfig.Empty,
            repoRoot,
            forceFullSharded: false,
            customNonCodeDocPatterns: cfg.NonCodeDocPatterns);
        Assert.Single(dshSteps);
        Assert.Contains("dsh-agent-board", dshSteps[0].ShellCommand, StringComparison.Ordinal);

        List<ExpandedVerifyStep> paseoSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["paseo-agent-board/client/board-screen.tsx"],
            cfg.SmartTest,
            [],
            TestAffinityConfig.Empty,
            repoRoot,
            forceFullSharded: false,
            customNonCodeDocPatterns: cfg.NonCodeDocPatterns);
        Assert.Equal(2, paseoSteps.Count);
        Assert.Contains(paseoSteps, s => s.ShellCommand?.Contains("paseo-agent-board run typecheck", StringComparison.Ordinal) == true);
        Assert.Contains(paseoSteps, s => s.ShellCommand?.Contains("paseo-agent-board test", StringComparison.Ordinal) == true);

        List<ExpandedVerifyStep> uiSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["McpAppUi/src/entry-web.ts"],
            cfg.SmartTest,
            [],
            TestAffinityConfig.Empty,
            repoRoot,
            forceFullSharded: false,
            customNonCodeDocPatterns: cfg.NonCodeDocPatterns);
        Assert.Equal(2, uiSteps.Count);
        Assert.Contains(uiSteps, s => s.ShellCommand?.Contains("McpAppUi run typecheck", StringComparison.Ordinal) == true);
        Assert.Contains(uiSteps, s => s.ShellCommand?.Contains("McpAppUi run check:wwwroot", StringComparison.Ordinal) == true);

        List<ExpandedVerifyStep> fullFallbackSteps = SmartTestStepExpander.BuildStepsForChangedPaths(
            ["AgentBoard.sln"],
            cfg.SmartTest,
            [],
            TestAffinityConfig.Empty,
            repoRoot,
            forceFullSharded: false,
            customNonCodeDocPatterns: cfg.NonCodeDocPatterns);
        Assert.Equal(cfg.SmartTest.Shards.Count, fullFallbackSteps.Count);
    }

    // 行为: VerifyScalePolicyConfig 新旧配置兼容矩阵严格生效，且仅在真正语义冲突时产出 VERIFY_SCALE_POLICY_CONFLICT 警告
    [Theory]
    [InlineData("{}", Enum_GuardEnforcementMode.Strict, false)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true}}""", Enum_GuardEnforcementMode.Strict, false)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true,"blockOnViolation":true}}""", Enum_GuardEnforcementMode.Strict, false)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true,"blockOnViolation":false}}""", Enum_GuardEnforcementMode.Advisory, false)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true,"enforcementMode":"Strict"}}""", Enum_GuardEnforcementMode.Strict, false)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true,"enforcementMode":"Advisory"}}""", Enum_GuardEnforcementMode.Advisory, false)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true,"enforcementMode":"Strict","blockOnViolation":true}}""", Enum_GuardEnforcementMode.Strict, false)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true,"enforcementMode":"Advisory","blockOnViolation":false}}""", Enum_GuardEnforcementMode.Advisory, false)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true,"enforcementMode":"Strict","blockOnViolation":false}}""", Enum_GuardEnforcementMode.Strict, true)]
    [InlineData("""{"verifyScalePolicy":{"enabled":true,"enforcementMode":"Advisory","blockOnViolation":true}}""", Enum_GuardEnforcementMode.Advisory, true)]
    public void VerifyScalePolicy_CompatibilityMatrixAndConflictDiagnostics(
        string configJson,
        Enum_GuardEnforcementMode expectedMode,
        bool expectConflictWarning)
    {
        string repoDir = CreateTempRepoDir($"compat-{Guid.NewGuid():N}");
        File.WriteAllText(Path.Combine(repoDir, ".agentboard.json"), configJson, Encoding.UTF8);

        BoardProjectConfig loaded = BoardConfigLoader.Load(repoDir);
        Assert.Equal(expectedMode, loaded.VerifyScalePolicy.EffectiveEnforcementMode);

        if (expectConflictWarning)
        {
            Assert.Contains(
                loaded.ConfigDiagnostics,
                d => d.Code == "VERIFY_SCALE_POLICY_CONFLICT" && d.Severity == "Warning");
        }
        else
        {
            Assert.DoesNotContain(loaded.ConfigDiagnostics, d => d.Code == "VERIFY_SCALE_POLICY_CONFLICT");
        }

        // 热重载器同样透出相同冲突诊断
        HotReloadedVerifyConfigResult reloaded = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(loaded, repoDir);
        Assert.Equal(expectedMode, reloaded.EffectiveConfig.VerifyScalePolicy.EffectiveEnforcementMode);
        if (expectConflictWarning)
        {
            Assert.Contains(
                reloaded.Diagnostics,
                d => d.Code == "VERIFY_SCALE_POLICY_CONFLICT" && d.Severity == "Warning");
        }
        else
        {
            Assert.DoesNotContain(reloaded.Diagnostics, d => d.Code == "VERIFY_SCALE_POLICY_CONFLICT");
        }
    }

    // 行为: CodeComplexityPolicyConfig 默认值、0 值显式关闭单维、负数回退默认值与结果模型契约全部正确
    [Fact]
    public void CodeComplexityPolicy_DefaultsZeroDisableAndNegativeFallback()
    {
        string defaultRepo = CreateTempRepoDir("cc-defaults");
        File.WriteAllText(Path.Combine(defaultRepo, ".agentboard.json"), """{"repositoryName":"DefaultCc"}""", Encoding.UTF8);

        BoardProjectConfig defCfg = BoardConfigLoader.Load(defaultRepo);
        CodeComplexityPolicyConfig defPolicy = defCfg.CodeComplexityPolicy;
        Assert.False(defPolicy.Enabled);
        Assert.Equal(Enum_GuardEnforcementMode.Advisory, defPolicy.EnforcementMode);
        Assert.Equal(Enum_CodeComplexityCheckMode.IncrementalOnly, defPolicy.CheckMode);
        Assert.Equal(15, defPolicy.MaxCyclomaticComplexity);
        Assert.Equal(4, defPolicy.MaxNestingDepth);
        Assert.Equal(8, defPolicy.MaxConstructorParameters);
        Assert.True(defPolicy.ExcludePositionalRecords);
        Assert.True(defPolicy.RequireExemptionReason);
        Assert.NotEmpty(defPolicy.IncludePatterns);
        Assert.NotEmpty(defPolicy.ExemptPaths);

        // 0 值显式关闭对应维度，不得回退默认值
        string zeroRepo = CreateTempRepoDir("cc-zero");
        File.WriteAllText(Path.Combine(zeroRepo, ".agentboard.json"), """
        {
          "codeComplexityPolicy": {
            "enabled": true,
            "enforcementMode": "Strict",
            "checkMode": "TouchedFileAll",
            "maxCyclomaticComplexity": 0,
            "maxNestingDepth": 0,
            "maxConstructorParameters": 0,
            "excludePositionalRecords": false,
            "requireExemptionReason": false,
            "includePatterns": ["Src/**/*.cs"],
            "exemptPaths": ["Src/Generated/**"]
          }
        }
        """, Encoding.UTF8);

        BoardProjectConfig zeroCfg = BoardConfigLoader.Load(zeroRepo);
        CodeComplexityPolicyConfig zeroPolicy = zeroCfg.CodeComplexityPolicy;
        Assert.True(zeroPolicy.Enabled);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, zeroPolicy.EnforcementMode);
        Assert.Equal(Enum_CodeComplexityCheckMode.TouchedFileAll, zeroPolicy.CheckMode);
        Assert.Equal(0, zeroPolicy.MaxCyclomaticComplexity);
        Assert.Equal(0, zeroPolicy.MaxNestingDepth);
        Assert.Equal(0, zeroPolicy.MaxConstructorParameters);
        Assert.False(zeroPolicy.ExcludePositionalRecords);
        Assert.False(zeroPolicy.RequireExemptionReason);
        Assert.Equal(["Src/**/*.cs"], zeroPolicy.IncludePatterns);
        Assert.Equal(["Src/Generated/**"], zeroPolicy.ExemptPaths);

        // 负数在 BoardConfigLoader 回退默认值，同时保留同对象中的 0 值与正值
        string negRepo = CreateTempRepoDir("cc-negative");
        File.WriteAllText(Path.Combine(negRepo, ".agentboard.json"), """
        {
          "codeComplexityPolicy": {
            "enabled": true,
            "maxCyclomaticComplexity": -3,
            "maxNestingDepth": 0,
            "maxConstructorParameters": -1
          }
        }
        """, Encoding.UTF8);

        BoardProjectConfig negCfg = BoardConfigLoader.Load(negRepo);
        Assert.Equal(15, negCfg.CodeComplexityPolicy.MaxCyclomaticComplexity);
        Assert.Equal(0, negCfg.CodeComplexityPolicy.MaxNestingDepth);
        Assert.Equal(8, negCfg.CodeComplexityPolicy.MaxConstructorParameters);

        CodeComplexityEvaluationResult emptyResult = CodeComplexityEvaluationResult.Empty(Enum_GuardEnforcementMode.Strict);
        Assert.True(emptyResult.Passed);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, emptyResult.EffectiveEnforcementMode);
        Assert.False(emptyResult.ShouldBlock);
        Assert.Empty(emptyResult.Violations);
        Assert.Empty(emptyResult.SkippedBaselineUnavailableFiles);
        Assert.Empty(emptyResult.ExemptionWarnings);
    }

    // 行为: BoardConfigHotReloader 对 VerifyScalePolicy.EnforcementMode 与 CodeComplexityPolicy 的指纹变更检测及深拷贝隔离生效
    [Fact]
    public void HotReloader_DetectsFingerprintChangesAndDeepClonesGuardPolicies()
    {
        string repoDir = CreateTempRepoDir("hotreload-guards");
        string cfgFile = Path.Combine(repoDir, ".agentboard.json");

        File.WriteAllText(cfgFile, """
        {
          "repositoryName": "GuardHotRepo",
          "verifyScalePolicy": {
            "enabled": true,
            "enforcementMode": "Advisory",
            "maxAddedTestMethods": 10
          },
          "codeComplexityPolicy": {
            "enabled": false,
            "enforcementMode": "Advisory",
            "checkMode": "IncrementalOnly",
            "maxCyclomaticComplexity": 15,
            "includePatterns": ["Src/**/*.cs"],
            "exemptPaths": ["Tests/**"]
          }
        }
        """, Encoding.UTF8);

        BoardProjectConfig liveConfig = BoardConfigLoader.Load(repoDir);
        string fp1 = BoardConfigHotReloader.ComputeVerifyFingerprint(liveConfig);

        // 1. 切换 VerifyScalePolicy.EnforcementMode 为 Strict -> 指纹变更并触发热重载
        File.WriteAllText(cfgFile, """
        {
          "repositoryName": "GuardHotRepo",
          "verifyScalePolicy": {
            "enabled": true,
            "enforcementMode": "Strict",
            "maxAddedTestMethods": 10
          },
          "codeComplexityPolicy": {
            "enabled": false,
            "enforcementMode": "Advisory",
            "checkMode": "IncrementalOnly",
            "maxCyclomaticComplexity": 15,
            "includePatterns": ["Src/**/*.cs"],
            "exemptPaths": ["Tests/**"]
          }
        }
        """, Encoding.UTF8);
        File.SetLastWriteTimeUtc(cfgFile, DateTime.UtcNow.AddSeconds(2));

        HotReloadedVerifyConfigResult reload1 = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(liveConfig, repoDir);
        Assert.True(reload1.HotReloaded);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, reload1.EffectiveConfig.VerifyScalePolicy.EnforcementMode);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, reload1.EffectiveConfig.VerifyScalePolicy.EffectiveEnforcementMode);
        string fp2 = BoardConfigHotReloader.ComputeVerifyFingerprint(reload1.EffectiveConfig);
        Assert.NotEqual(fp1, fp2);

        // 2. 开启并修改 CodeComplexityPolicy -> 指纹再次变更且深拷贝隔离内存对象
        File.WriteAllText(cfgFile, """
        {
          "repositoryName": "GuardHotRepo",
          "verifyScalePolicy": {
            "enabled": true,
            "enforcementMode": "Strict",
            "maxAddedTestMethods": 10
          },
          "codeComplexityPolicy": {
            "enabled": true,
            "enforcementMode": "Strict",
            "checkMode": "TouchedFileAll",
            "maxCyclomaticComplexity": 0,
            "maxNestingDepth": 5,
            "maxConstructorParameters": 6,
            "includePatterns": ["Src/**/*.cs"],
            "exemptPaths": ["Tests/**"]
          }
        }
        """, Encoding.UTF8);
        File.SetLastWriteTimeUtc(cfgFile, DateTime.UtcNow.AddSeconds(4));

        HotReloadedVerifyConfigResult reload2 = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(liveConfig, repoDir);
        Assert.True(reload2.HotReloaded);
        string fp3 = BoardConfigHotReloader.ComputeVerifyFingerprint(reload2.EffectiveConfig);
        Assert.NotEqual(fp2, fp3);

        CodeComplexityPolicyConfig effectiveCc = reload2.EffectiveConfig.CodeComplexityPolicy;
        Assert.NotSame(liveConfig.CodeComplexityPolicy, effectiveCc);
        Assert.True(effectiveCc.Enabled);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, effectiveCc.EnforcementMode);
        Assert.Equal(Enum_CodeComplexityCheckMode.TouchedFileAll, effectiveCc.CheckMode);
        Assert.Equal(0, effectiveCc.MaxCyclomaticComplexity);
        Assert.Equal(5, effectiveCc.MaxNestingDepth);
        Assert.Equal(6, effectiveCc.MaxConstructorParameters);

        // 篡改快照中的集合不得污染缓存与再次重载结果
        effectiveCc.IncludePatterns.Add("MUTATED/**");
        effectiveCc.ExemptPaths.Add("MUTATED_EXEMPT/**");

        HotReloadedVerifyConfigResult reload3 = BoardConfigHotReloader.ResolveEffectiveVerifyConfig(liveConfig, repoDir);
        Assert.DoesNotContain("MUTATED/**", reload3.EffectiveConfig.CodeComplexityPolicy.IncludePatterns);
        Assert.DoesNotContain("MUTATED_EXEMPT/**", reload3.EffectiveConfig.CodeComplexityPolicy.ExemptPaths);

        // 3. 原地刷新主仓内存配置生效
        bool refreshed = BoardConfigHotReloader.TryRefreshMainConfigInPlace(liveConfig);
        Assert.True(refreshed);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, liveConfig.VerifyScalePolicy.EnforcementMode);
        Assert.True(liveConfig.CodeComplexityPolicy.Enabled);
        Assert.Equal(0, liveConfig.CodeComplexityPolicy.MaxCyclomaticComplexity);

        // 磁盘未变更时再次原地刷新应 O(1) 命中缓存短路，不重复覆写配置对象引用
        CodeComplexityPolicyConfig policyRefBefore = liveConfig.CodeComplexityPolicy;
        bool refreshedAgain = BoardConfigHotReloader.TryRefreshMainConfigInPlace(liveConfig);
        Assert.False(refreshedAgain);
        Assert.Same(policyRefBefore, liveConfig.CodeComplexityPolicy);
    }

    // 行为: TestDiffGuardResult 保持旧 7 参构造兼容，且在 Git 场景下按 Strict / Advisory 准确计算 Passed 与 ShouldBlock
    [Fact]
    public async Task TestDiffGuardEvaluator_GitScenario_RespectsStrictAndAdvisoryEnforcementModes()
    {
        // 旧 7 参位置构造兼容校验
        TestDiffGuardResult legacyCtor = new(true, 0, 0, 0, [], [], false);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, legacyCtor.EffectiveEnforcementMode);
        Assert.False(legacyCtor.ShouldBlock);

        string gitDir = CreateTempRepoDir("git-guard-mode");
        ProcessRunner runner = new();
        await TestGitHelper.InitRepoAsync(runner, gitDir);

        Directory.CreateDirectory(Path.Combine(gitDir, "Tests"));
        await File.WriteAllTextAsync(
            Path.Combine(gitDir, "Tests", "ExistingTests.cs"),
            "public class ExistingTests { [Fact] public void BaseTest() {} }\n",
            Encoding.UTF8);
        await TestGitHelper.CommitAllAsync(runner, gitDir, "initial");

        // 新增超限测试文件（含 3 个 [Fact]，超过上限 1）
        string addedRel = "Tests/OversizedNewTests.cs";
        string addedContent = string.Join('\n',
        [
            "public class OversizedNewTests",
            "{",
            "    [Fact] public void Case1() {}",
            "    [Fact] public void Case2() {}",
            "    [Fact] public void Case3() {}",
            "}"
        ]) + "\n";
        await File.WriteAllTextAsync(Path.Combine(gitDir, "Tests", "OversizedNewTests.cs"), addedContent, Encoding.UTF8);

        Dictionary<string, VcsFileEntry> changed = new(StringComparer.OrdinalIgnoreCase)
        {
            [addedRel] = new VcsFileEntry
            {
                RelativePath = addedRel,
                ChangeKind = VcsFileChangeKind.Added,
                SizeBytes = addedContent.Length
            }
        };

        VerifyScalePolicyConfig strictPolicy = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            MaxAddedTestMethods = 1,
            MaxAddedTestLines = 100,
            MaxTotalAddedTestFiles = 5
        };

        TestDiffGuardResult strictRes = await TestDiffGuardEvaluator.EvaluateAsync(
            gitDir,
            "HEAD",
            changed,
            strictPolicy,
            activeWaiver: null,
            runner,
            supportsGitDiff: true);

        Assert.False(strictRes.Passed);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, strictRes.EffectiveEnforcementMode);
        Assert.True(strictRes.ShouldBlock);
        Assert.Equal(3, strictRes.AddedTestMethods);
        Assert.NotEmpty(strictRes.Violations);

        VerifyScalePolicyConfig advisoryPolicy = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Advisory,
            BlockOnViolation = true,
            MaxAddedTestMethods = 1,
            MaxAddedTestLines = 100,
            MaxTotalAddedTestFiles = 5
        };

        TestDiffGuardResult advisoryRes = await TestDiffGuardEvaluator.EvaluateAsync(
            gitDir,
            "HEAD",
            changed,
            advisoryPolicy,
            activeWaiver: null,
            runner,
            supportsGitDiff: true);

        Assert.False(advisoryRes.Passed);
        Assert.Equal(Enum_GuardEnforcementMode.Advisory, advisoryRes.EffectiveEnforcementMode);
        Assert.False(advisoryRes.ShouldBlock);
        Assert.Equal(3, advisoryRes.AddedTestMethods);
        Assert.NotEmpty(advisoryRes.Violations);

        // 旧配置 blockOnViolation=false 且未设 EnforcementMode -> Advisory 且不阻断
        VerifyScalePolicyConfig legacyNonBlocking = new()
        {
            Enabled = true,
            BlockOnViolation = false,
            MaxAddedTestMethods = 1,
            MaxAddedTestLines = 100,
            MaxTotalAddedTestFiles = 5
        };

        TestDiffGuardResult legacyNonBlockingRes = await TestDiffGuardEvaluator.EvaluateAsync(
            gitDir,
            "HEAD",
            changed,
            legacyNonBlocking,
            activeWaiver: null,
            runner,
            supportsGitDiff: true);

        Assert.False(legacyNonBlockingRes.Passed);
        Assert.Equal(Enum_GuardEnforcementMode.Advisory, legacyNonBlockingRes.EffectiveEnforcementMode);
        Assert.False(legacyNonBlockingRes.ShouldBlock);

        // 零违规场景无论 Strict 还是 Advisory 均不阻断
        VerifyScalePolicyConfig generousPolicy = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            MaxAddedTestMethods = 10,
            MaxAddedTestLines = 100,
            MaxTotalAddedTestFiles = 5
        };

        TestDiffGuardResult passRes = await TestDiffGuardEvaluator.EvaluateAsync(
            gitDir,
            "HEAD",
            changed,
            generousPolicy,
            activeWaiver: null,
            runner,
            supportsGitDiff: true);

        Assert.True(passRes.Passed);
        Assert.Equal(Enum_GuardEnforcementMode.Strict, passRes.EffectiveEnforcementMode);
        Assert.False(passRes.ShouldBlock);
    }

    // 行为: TestDiffGuardEvaluator 在 SVN（Isolated 与 InPlaceBackup）场景下按 Strict / Advisory 正确计算 ShouldBlock
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task TestDiffGuardEvaluator_SvnScenario_RespectsStrictAndAdvisoryEnforcementModes(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = CreateTempRepoDir($"svn-guard-{isolationMode}-repo");
        string dataDir = CreateTempRepoDir($"svn-guard-{isolationMode}-data");
        string wtRoot = CreateTempRepoDir($"svn-guard-{isolationMode}-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, ".svn"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Tests"));

        string baseContent = "public class SvnGuardTests\n{\n    [Fact] public void BaseCase() {}\n}\n";
        string relPath = "Tests/SvnGuardTests.cs";
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Tests", "SvnGuardTests.cs"), baseContent, Encoding.UTF8);

        StubProcessRunner fakeSvn = new((_, args) =>
        {
            if (args.Count >= 1 && args[0] == "info")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "Revision: 42\n" };
            }

            if (args.Count >= 1 && args[0] == "status")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty };
            }

            if (args.Count >= 4 && args[0] == "cat" && args[1] == "-r" && args[2] == "BASE")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = baseContent };
            }

            return new CommandExecutionResult { ExitCode = 1, StandardError = "unsupported stub svn command" };
        });

        BoardProjectConfig cfg = new()
        {
            RepositoryName = $"SvnGuard-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = isolationMode
        };

        SvnWorkspaceProvider svnProvider = new(cfg, fakeSvn, NullLogger<SvnWorkspaceProvider>.Instance);
        TaskItem task = new()
        {
            Id = isolationMode == Enum_WorkspaceIsolationMode.Isolated ? 501 : 502,
            Title = $"svn-guard-{isolationMode}",
            AllowedScopes = [relPath]
        };

        VcsWorkspaceLease lease = await svnProvider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        try
        {
            string expanded = baseContent + "[Fact] public void Added1() {}\n[Fact] public void Added2() {}\n[Fact] public void Added3() {}\n";
            await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Tests", "SvnGuardTests.cs"), expanded, Encoding.UTF8);

            VcsCandidateSnapshot snap = await svnProvider.CaptureCandidateAsync(task, CancellationToken.None);

            VerifyScalePolicyConfig strictPolicy = new()
            {
                Enabled = true,
                EnforcementMode = Enum_GuardEnforcementMode.Strict,
                MaxAddedTestMethods = 1,
                MaxAddedTestLines = 100
            };

            TestDiffGuardResult strictRes = await TestDiffGuardEvaluator.EvaluateAsync(
                task.WorktreePath,
                snap.BaselineId,
                snap.Files,
                strictPolicy,
                activeWaiver: null,
                fakeSvn,
                supportsGitDiff: false,
                vcsProvider: svnProvider,
                task: task);

            Assert.False(strictRes.Passed);
            Assert.Equal(Enum_GuardEnforcementMode.Strict, strictRes.EffectiveEnforcementMode);
            Assert.True(strictRes.ShouldBlock);
            Assert.Equal(3, strictRes.AddedTestMethods);

            VerifyScalePolicyConfig advisoryPolicy = new()
            {
                Enabled = true,
                EnforcementMode = Enum_GuardEnforcementMode.Advisory,
                MaxAddedTestMethods = 1,
                MaxAddedTestLines = 100
            };

            TestDiffGuardResult advisoryRes = await TestDiffGuardEvaluator.EvaluateAsync(
                task.WorktreePath,
                snap.BaselineId,
                snap.Files,
                advisoryPolicy,
                activeWaiver: null,
                fakeSvn,
                supportsGitDiff: false,
                vcsProvider: svnProvider,
                task: task);

            Assert.False(advisoryRes.Passed);
            Assert.Equal(Enum_GuardEnforcementMode.Advisory, advisoryRes.EffectiveEnforcementMode);
            Assert.False(advisoryRes.ShouldBlock);
            Assert.Equal(3, advisoryRes.AddedTestMethods);
        }
        finally
        {
            await svnProvider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        }
    }

    // 行为: TestDiffGuardEvaluator 在 Directory（Isolated 与 InPlaceBackup）场景下按 Strict / Advisory 正确计算 ShouldBlock
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task TestDiffGuardEvaluator_DirectoryScenario_RespectsStrictAndAdvisoryEnforcementModes(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = CreateTempRepoDir($"dir-guard-{isolationMode}-repo");
        string dataDir = CreateTempRepoDir($"dir-guard-{isolationMode}-data");
        string wtRoot = CreateTempRepoDir($"dir-guard-{isolationMode}-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "Tests"));

        string baseContent = "public class DirGuardTests\n{\n    [Fact] public void BaseCase() {}\n}\n";
        string relPath = "Tests/DirGuardTests.cs";
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Tests", "DirGuardTests.cs"), baseContent, Encoding.UTF8);

        BoardProjectConfig cfg = new()
        {
            RepositoryName = $"DirGuard-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtRoot,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = isolationMode
        };

        DirectorySnapshotWorkspaceProvider dirProvider = new(cfg);
        TaskItem task = new()
        {
            Id = isolationMode == Enum_WorkspaceIsolationMode.Isolated ? 601 : 602,
            Title = $"dir-guard-{isolationMode}",
            AllowedScopes = [relPath]
        };

        VcsWorkspaceLease lease = await dirProvider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        try
        {
            string expanded = baseContent + "[Fact] public void Extra1() {}\n[Fact] public void Extra2() {}\n[Fact] public void Extra3() {}\n";
            await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Tests", "DirGuardTests.cs"), expanded, Encoding.UTF8);

            VcsCandidateSnapshot snap = await dirProvider.CaptureCandidateAsync(task, CancellationToken.None);
            StubProcessRunner unusedRunner = new((_, _) => new CommandExecutionResult { ExitCode = 1 });

            VerifyScalePolicyConfig strictPolicy = new()
            {
                Enabled = true,
                EnforcementMode = Enum_GuardEnforcementMode.Strict,
                MaxAddedTestMethods = 1,
                MaxAddedTestLines = 100
            };

            TestDiffGuardResult strictRes = await TestDiffGuardEvaluator.EvaluateAsync(
                task.WorktreePath,
                snap.BaselineId,
                snap.Files,
                strictPolicy,
                activeWaiver: null,
                unusedRunner,
                supportsGitDiff: false,
                vcsProvider: dirProvider,
                task: task);

            Assert.False(strictRes.Passed);
            Assert.Equal(Enum_GuardEnforcementMode.Strict, strictRes.EffectiveEnforcementMode);
            Assert.True(strictRes.ShouldBlock);
            Assert.Equal(3, strictRes.AddedTestMethods);

            VerifyScalePolicyConfig advisoryPolicy = new()
            {
                Enabled = true,
                EnforcementMode = Enum_GuardEnforcementMode.Advisory,
                MaxAddedTestMethods = 1,
                MaxAddedTestLines = 100
            };

            TestDiffGuardResult advisoryRes = await TestDiffGuardEvaluator.EvaluateAsync(
                task.WorktreePath,
                snap.BaselineId,
                snap.Files,
                advisoryPolicy,
                activeWaiver: null,
                unusedRunner,
                supportsGitDiff: false,
                vcsProvider: dirProvider,
                task: task);

            Assert.False(advisoryRes.Passed);
            Assert.Equal(Enum_GuardEnforcementMode.Advisory, advisoryRes.EffectiveEnforcementMode);
            Assert.False(advisoryRes.ShouldBlock);
            Assert.Equal(3, advisoryRes.AddedTestMethods);
        }
        finally
        {
            await dirProvider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        }
    }

    private string CreateTempRepoDir(string name)
    {
        string path = Path.Combine(_tempRoot, name);
        Directory.CreateDirectory(path);
        return path;
    }

    private static string ResolveRepoRoot()
    {
        DirectoryInfo? dir = new(AppContext.BaseDirectory);
        while (dir is not null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "AgentBoard.sln")))
            {
                return dir.FullName;
            }

            dir = dir.Parent;
        }

        throw new DirectoryNotFoundException("找不到 AgentBoard.sln。");
    }

    private sealed class StubProcessRunner(Func<string, IReadOnlyList<string>, CommandExecutionResult> handler) : IProcessRunner
    {
        public Task<CommandExecutionResult> RunAsync(
            string fileName,
            IReadOnlyList<string> arguments,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            Task.FromResult(handler(fileName, arguments));

        public Task<CommandExecutionResult> RunShellCommandAsync(
            string shellCommand,
            string workingDirectory,
            TimeSpan timeout,
            CancellationToken cancellationToken) =>
            Task.FromResult(new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty });
    }
}
