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

public sealed class CodeComplexityGuardTests : IDisposable
{
    private readonly string _tempRoot;

    public CodeComplexityGuardTests()
    {
        _tempRoot = Path.Combine(Path.GetTempPath(), $"agentboard-cc-guard-{Guid.NewGuid():N}");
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

    // 行为: 依赖隔离与卫星资源裁剪合规（Roslyn 仅挂 AgentBoard.Git、CLI/Protocol 零引用、Server 仅保留 en 卫星资源）
    [Fact]
    public void ProjectMetadata_EnforcesRoslynIsolationAndServerSatelliteTrimming()
    {
        string repoRoot = ResolveRepoRoot();
        string gitProj = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Git", "AgentBoard.Git.csproj"), Encoding.UTF8);
        string serverProj = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Server", "AgentBoard.Server.csproj"), Encoding.UTF8);
        string cliProj = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Cli", "AgentBoard.Cli.csproj"), Encoding.UTF8);
        string protocolProj = File.ReadAllText(Path.Combine(repoRoot, "Src", "AgentBoard.Protocol", "AgentBoard.Protocol.csproj"), Encoding.UTF8);

        Assert.Contains("Microsoft.CodeAnalysis.CSharp", gitProj, StringComparison.Ordinal);
        Assert.Contains("5.0.0", gitProj, StringComparison.Ordinal);

        Assert.Contains("<SatelliteResourceLanguages>en</SatelliteResourceLanguages>", serverProj, StringComparison.Ordinal);
        Assert.DoesNotContain("zh-Hans", serverProj, StringComparison.OrdinalIgnoreCase);

        Assert.DoesNotContain("Microsoft.CodeAnalysis", cliProj, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("AgentBoard.Git", cliProj, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("Microsoft.CodeAnalysis", protocolProj, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("AgentBoard.Git", protocolProj, StringComparison.OrdinalIgnoreCase);
    }

    // 行为: 圈复杂度精确覆盖全部决策分支、折叠局部函数与语句块 Lambda，且不累加单表达式 LINQ 谓词及 default/_
    [Fact]
    public void Analyzer_CyclomaticComplexity_CoversAllDecisionConstructsAndLambdaFoldingRules()
    {
        const string source = """
            using System;
            using System.Collections.Generic;
            using System.IO;
            using System.Linq;

            namespace Demo;

            public sealed class DecisionSamples
            {
                public int SingleExpressionLinq(IEnumerable<(int A, int B, string? Name)> items)
                {
                    // 单表达式 Lambda 中的 && / || / ?? / ?: 均不计入宿主方法圈复杂度 -> 期望 CC = 1
                    return items
                        .Where(x => (x.A > 0 && x.B > 0) || x.Name != null)
                        .Select(x => (x.Name ?? "fallback").Length > 3 ? x.A : x.B)
                        .Count();
                }

                public int BlockLambdaAndLocalFunction(IEnumerable<int> items, bool flag)
                {
                    // base(1) + 语句块 Lambda 内 if(1) + &&(1) + 局部函数块内 for(1) + if(1) + 表达式局部函数 ?:(1) = 6
                    int sum = items.Sum(x =>
                    {
                        if (x > 0 && flag)
                        {
                            return x;
                        }
                        return 0;
                    });

                    int LocalBlock(int n)
                    {
                        int acc = 0;
                        for (int i = 0; i < n; i++)
                        {
                            if (i % 2 == 0)
                            {
                                acc += i;
                            }
                        }
                        return acc;
                    }

                    int LocalExpr(int v) => v > 10 ? v : 0;
                    return sum + LocalBlock(3) + LocalExpr(sum);
                }

                public int AllDecisionOperators(int x, string? s, List<int> list, Dictionary<int, int> map)
                {
                    // base(1)
                    // if(1) + else if(1) + for(1) + foreach(1) + foreach-var(1) + while(1) + do(1)
                    // switch case 1(1) + case int n when n > 10(case +1, when +1) + default(0)
                    // switch expr: 1 => (1) + > 5 when x < 20 (arm +1, when +1) + _ => (0)
                    // catch IOException when (x > 0) (catch +1, when +1) + catch Exception (1)
                    // ?:(1) + &&(1) + ||(1) + ??(1) + ??=(1)
                    // 合计 = 1 + 2 + 5 + 3 + 3 + 3 + 5 = 22
                    int r = 0;
                    if (x == 1)
                    {
                        r++;
                    }
                    else if (x == 2)
                    {
                        r += 2;
                    }
                    else
                    {
                        r += 3;
                    }

                    for (int i = 0; i < 2; i++) r++;
                    foreach (int item in list) r += item;
                    foreach (var (k, v) in map) r += k + v;
                    while (r < 0) r++;
                    do { r++; } while (r < 0);

                    switch (x)
                    {
                        case 1:
                            r += 10;
                            break;
                        case int n when n > 10:
                            r += n;
                            break;
                        default:
                            break;
                    }

                    int mapped = x switch
                    {
                        1 => 10,
                        > 5 when x < 20 => 20,
                        _ => 30
                    };

                    try
                    {
                        r += mapped;
                    }
                    catch (IOException) when (x > 0)
                    {
                        r = -1;
                    }
                    catch (Exception)
                    {
                        r = -2;
                    }

                    bool ok = (x > 0 && r > 0) || s is not null;
                    string text = s ?? "none";
                    s ??= text;
                    return ok ? s.Length : r;
                }

                public int ComputedProp
                {
                    get
                    {
                        // base(1) + if(1) = 2
                        if (Environment.TickCount > 0) return 1;
                        return 0;
                    }
                }

                public int this[int index]
                {
                    set
                    {
                        // base(1) + if(1) + ||(1) = 3
                        if (index < 0 || value < 0) throw new ArgumentOutOfRangeException(nameof(index));
                    }
                }

                public static int operator +(DecisionSamples a, DecisionSamples b)
                {
                    // base(1) + ?:(1) = 2
                    return a == b ? 1 : 0;
                }

                public static implicit operator int(DecisionSamples s) => s is not null ? 1 : 0;
            }
            """;

        CSharpFileComplexitySnapshot snap = CSharpCodeComplexityAnalyzer.Analyze(source, "Src/DecisionSamples.cs");

        CSharpMemberComplexitySnapshot linq = Assert.Single(snap.Members, m => m.LogicalName == "SingleExpressionLinq");
        Assert.Equal(1, linq.CyclomaticComplexity);
        Assert.Equal(0, linq.MaxNestingDepth);

        CSharpMemberComplexitySnapshot folded = Assert.Single(snap.Members, m => m.LogicalName == "BlockLambdaAndLocalFunction");
        Assert.Equal(6, folded.CyclomaticComplexity);
        Assert.Equal(2, folded.MaxNestingDepth);

        CSharpMemberComplexitySnapshot allOps = Assert.Single(snap.Members, m => m.LogicalName == "AllDecisionOperators");
        Assert.Equal(22, allOps.CyclomaticComplexity);

        CSharpMemberComplexitySnapshot propGet = Assert.Single(snap.Members, m => m.CanonicalSignatureKey == "ComputedProp.get");
        Assert.Equal(2, propGet.CyclomaticComplexity);

        CSharpMemberComplexitySnapshot idxSet = Assert.Single(snap.Members, m => m.CanonicalSignatureKey == "Item[int].set");
        Assert.Equal(3, idxSet.CyclomaticComplexity);

        CSharpMemberComplexitySnapshot opPlus = Assert.Single(snap.Members, m => m.MemberKind == CSharpComplexityMemberKind.Operator);
        Assert.Equal(2, opPlus.CyclomaticComplexity);

        CSharpMemberComplexitySnapshot convOp = Assert.Single(snap.Members, m => m.MemberKind == CSharpComplexityMemberKind.ConversionOperator);
        Assert.Equal(2, convOp.CyclomaticComplexity);
    }

    // 行为: 最大嵌套深度展平 else if 链、排除 C# 8 using var、将 try/catch 视为同级控制流并计入块体 using/lock
    [Fact]
    public void Analyzer_NestingDepth_FlattensElseIfIgnoresUsingVarAndCountsBlockControlFlow()
    {
        const string source = """
            using System;
            using System.IO;
            using System.Threading.Tasks;

            namespace Demo;

            public sealed class NestingSamples
            {
                private readonly object _gate = new();

                public int FlatElseIfChain(int x)
                {
                    if (x == 1) return 1;
                    else if (x == 2) return 2;
                    else if (x == 3) return 3;
                    else if (x == 4) return 4;
                    else if (x == 5) return 5;
                    else return 0;
                }

                public int NestedInsideElseIf(int x, bool flag)
                {
                    if (x == 1)
                    {
                        return 1;
                    }
                    else if (x == 2)
                    {
                        if (flag)
                        {
                            return 2;
                        }
                    }
                    else
                    {
                        return 0;
                    }
                    return -1;
                }

                public async Task<int> UsingVarDeclarationsAreFlat()
                {
                    using var ms = new MemoryStream();
                    await using var ms2 = new MemoryStream();
                    return (int)(ms.Length + ms2.Length);
                }

                public int DeepControlFlow(int[] items, bool flag)
                {
                    // if(1) -> for(2) -> try/catch(3) -> lock(4) -> block using(5) -> switch(6)
                    if (flag)
                    {
                        for (int i = 0; i < items.Length; i++)
                        {
                            try
                            {
                                return i;
                            }
                            catch (Exception)
                            {
                                lock (_gate)
                                {
                                    using (var ms = new MemoryStream())
                                    {
                                        switch (items[i])
                                        {
                                            case 1:
                                                return (int)ms.Length;
                                            default:
                                                break;
                                        }
                                    }
                                }
                            }
                        }
                    }
                    return 0;
                }
            }
            """;

        CSharpFileComplexitySnapshot snap = CSharpCodeComplexityAnalyzer.Analyze(source, "Src/NestingSamples.cs");

        Assert.Equal(1, Assert.Single(snap.Members, m => m.LogicalName == "FlatElseIfChain").MaxNestingDepth);
        Assert.Equal(2, Assert.Single(snap.Members, m => m.LogicalName == "NestedInsideElseIf").MaxNestingDepth);
        Assert.Equal(0, Assert.Single(snap.Members, m => m.LogicalName == "UsingVarDeclarationsAreFlat").MaxNestingDepth);
        Assert.Equal(6, Assert.Single(snap.Members, m => m.LogicalName == "DeepControlFlow").MaxNestingDepth);
    }

    // 行为: 构造函数参数检查覆盖普通构造与 C# 12 主构造，并按 ExcludePositionalRecords 控制 positional record 排除
    [Fact]
    public void Analyzer_ConstructorParameters_CoversNormalPrimaryAndPositionalRecordToggle()
    {
        const string source = """
            namespace Demo;

            public sealed class NormalCtorService
            {
                static NormalCtorService() { }
                public NormalCtorService(int a, int b, int c, int d, int e, int f, int g, int h, int i) { }
            }

            public sealed class PrimaryCtorService(int a, int b, int c, int d, int e, int f, int g, int h, int i)
            {
                public int First => a;
            }

            public sealed record PositionalOrderDto(int A, int B, int C, int D, int E, int F, int G, int H, int I);

            public readonly record struct PositionalPointStruct(int A, int B, int C, int D, int E, int F, int G, int H, int I);
            """;

        CSharpFileComplexitySnapshot excludedRecords = CSharpCodeComplexityAnalyzer.Analyze(
            source,
            "Src/CtorSamples.cs",
            excludePositionalRecords: true);

        CSharpMemberComplexitySnapshot normalCtor = Assert.Single(
            excludedRecords.Members,
            m => m.ContainingType == "Demo.NormalCtorService" && m.LogicalName == ".ctor");
        Assert.Equal(9, normalCtor.ConstructorParameterCount);

        CSharpMemberComplexitySnapshot staticCtor = Assert.Single(
            excludedRecords.Members,
            m => m.ContainingType == "Demo.NormalCtorService" && m.LogicalName == ".cctor");
        Assert.Null(staticCtor.ConstructorParameterCount);

        CSharpMemberComplexitySnapshot primaryCtor = Assert.Single(
            excludedRecords.Members,
            m => m.ContainingType == "Demo.PrimaryCtorService" && m.MemberKind == CSharpComplexityMemberKind.PrimaryConstructor);
        Assert.Equal(9, primaryCtor.ConstructorParameterCount);
        Assert.Equal(".primary_ctor(int,int,int,int,int,int,int,int,int)", primaryCtor.CanonicalSignatureKey);

        Assert.DoesNotContain(excludedRecords.Members, m => m.ContainingType == "Demo.PositionalOrderDto");
        Assert.DoesNotContain(excludedRecords.Members, m => m.ContainingType == "Demo.PositionalPointStruct");

        CSharpFileComplexitySnapshot includedRecords = CSharpCodeComplexityAnalyzer.Analyze(
            source,
            "Src/CtorSamples.cs",
            excludePositionalRecords: false);

        Assert.Contains(
            includedRecords.Members,
            m => m.ContainingType == "Demo.PositionalOrderDto" &&
                 m.MemberKind == CSharpComplexityMemberKind.PrimaryConstructor &&
                 m.ConstructorParameterCount == 9);
        Assert.Contains(
            includedRecords.Members,
            m => m.ContainingType == "Demo.PositionalPointStruct" &&
                 m.MemberKind == CSharpComplexityMemberKind.PrimaryConstructor &&
                 m.ConstructorParameterCount == 9);
    }

    // 行为: 规范签名键准确区分泛型元数、嵌套类型、显式接口、属性/索引器访问器与主构造
    [Fact]
    public void Analyzer_CanonicalSignatureKeys_DistinguishGenericsNestedExplicitInterfaceAndAccessors()
    {
        const string source = """
            namespace MyApp.Domain;

            public interface IFoo
            {
                void Bar(int x);
                int Prop { get; }
                string this[int idx] { set; }
            }

            public sealed class Outer<T>(string name, int count)
            {
                public sealed class Inner<U, V> : IFoo
                {
                    public void Foo<K>(K key, System.Collections.Generic.IReadOnlyList< string > tags) { }
                    void IFoo.Bar(int x) { }
                    int IFoo.Prop => 1;
                    public int LocalProp { get => 1; set { } }
                    string IFoo.this[int idx] { set { } }
                    public string this[int idx] { get => ""; set { } }
                }
            }
            """;

        CSharpFileComplexitySnapshot snap = CSharpCodeComplexityAnalyzer.Analyze(source, "Src/Signatures.cs");

        Assert.Contains(snap.Members, m =>
            m.ContainingType == "MyApp.Domain.Outer`1" &&
            m.CanonicalSignatureKey == ".primary_ctor(string,int)");

        Assert.Contains(snap.Members, m =>
            m.ContainingType == "MyApp.Domain.Outer`1+Inner`2" &&
            m.CanonicalSignatureKey == "Foo`1(K,System.Collections.Generic.IReadOnlyList<string>)");

        Assert.Contains(snap.Members, m =>
            m.ContainingType == "MyApp.Domain.Outer`1+Inner`2" &&
            m.CanonicalSignatureKey == "IFoo.Bar(int)");

        Assert.Contains(snap.Members, m =>
            m.ContainingType == "MyApp.Domain.Outer`1+Inner`2" &&
            m.CanonicalSignatureKey == "IFoo.Prop.get");

        Assert.Contains(snap.Members, m =>
            m.ContainingType == "MyApp.Domain.Outer`1+Inner`2" &&
            m.CanonicalSignatureKey == "LocalProp.get");

        Assert.Contains(snap.Members, m =>
            m.ContainingType == "MyApp.Domain.Outer`1+Inner`2" &&
            m.CanonicalSignatureKey == "LocalProp.set");

        Assert.Contains(snap.Members, m =>
            m.ContainingType == "MyApp.Domain.Outer`1+Inner`2" &&
            m.CanonicalSignatureKey == "IFoo.Item[int].set");

        Assert.Contains(snap.Members, m =>
            m.ContainingType == "MyApp.Domain.Outer`1+Inner`2" &&
            m.CanonicalSignatureKey == "Item[int].set");
    }

    // 行为: 三重豁免（ExemptPaths、[CodeHealthExempt]、// code-health-ignore 精细维度）与 RequireExemptionReason 严格生效
    [Fact]
    public async Task Evaluator_TripleExemptionsAndSingleDimensionDisable_WorkAsSpecified()
    {
        string source = """
            namespace Demo;

            // code-health-ignore(ctor-params): DI 组合根需要 5 个依赖
            public sealed class ExemptionHost(int a, int b, int c, int d, int e)
            {
                [CodeHealthExempt("历史状态机暂不拆分")]
                public int ExemptByShortAttribute(int x)
                {
                    if (x == 1) { if (x == 2) { if (x == 3) return 1; } }
                    return 0;
                }

                [Demo.CodeHealthExemptAttribute(Reason = "代码生成逻辑")]
                public int ExemptByFullAttribute(int x)
                {
                    if (x == 1) { if (x == 2) { if (x == 3) return 1; } }
                    return 0;
                }

                // code-health-ignore(cc): 允许高分支但仍受嵌套深度约束
                public int ExemptOnlyCc(int x)
                {
                    if (x == 1)
                    {
                        if (x == 2)
                        {
                            if (x == 3) return 1;
                        }
                    }
                    return 0;
                }

                // code-health-ignore:
                public int MissingReasonComment(int x)
                {
                    if (x == 1 || x == 2 || x == 3 || x == 4) return 1;
                    return 0;
                }

                [CodeHealthExempt]
                public int MissingReasonAttribute(int x)
                {
                    if (x == 1 || x == 2 || x == 3 || x == 4) return 1;
                    return 0;
                }
            }
            """;

        InMemoryVcsProvider vcs = new(VcsCapabilities.DirectoryDefault);
        vcs.SetCandidate("Src/ExemptionHost.cs", source);
        vcs.SetCandidate("Src/Generated/Auto.cs", BuildComplexMethodClass("AutoGen", "Run", branchCount: 10));
        vcs.SetCandidate("Tests/ExemptionHostTests.cs", BuildComplexMethodClass("HostTests", "TestCase", branchCount: 10));

        Dictionary<string, VcsFileEntry> changed = new(StringComparer.OrdinalIgnoreCase)
        {
            ["Src/ExemptionHost.cs"] = new() { RelativePath = "Src/ExemptionHost.cs", ChangeKind = VcsFileChangeKind.Added },
            ["Src/Generated/Auto.cs"] = new() { RelativePath = "Src/Generated/Auto.cs", ChangeKind = VcsFileChangeKind.Added },
            ["Tests/ExemptionHostTests.cs"] = new() { RelativePath = "Tests/ExemptionHostTests.cs", ChangeKind = VcsFileChangeKind.Added },
            ["Src/Removed.cs"] = new() { RelativePath = "Src/Removed.cs", ChangeKind = VcsFileChangeKind.Deleted }
        };

        CodeComplexityPolicyConfig strictWithReason = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
            MaxCyclomaticComplexity = 3,
            MaxNestingDepth = 2,
            MaxConstructorParameters = 3,
            RequireExemptionReason = true,
            ExemptPaths = ["Src/Generated/**"]
        };

        CodeComplexityEvaluationResult resRequireReason = await CodeComplexityGuardEvaluator.EvaluateAsync(
            changed,
            strictWithReason,
            vcs,
            new TaskItem { Id = 1, Title = "exempt-test" });

        Assert.Equal(1, resRequireReason.EvaluatedFiles); // 排除 Generated、Tests 与 Deleted
        Assert.False(resRequireReason.Passed);
        Assert.True(resRequireReason.ShouldBlock);

        // 主构造被 // code-health-ignore(ctor-params) 豁免，不得报 ctor-params 违规
        Assert.DoesNotContain(resRequireReason.Violations, v => v.Metric == CSharpCodeComplexityAnalyzer.METRIC_CONSTRUCTOR_PARAMETERS);
        // 两个带原因 Attribute 豁免的方法零违规
        Assert.DoesNotContain(resRequireReason.Violations, v => v.MemberName.Contains("ExemptByShortAttribute", StringComparison.Ordinal));
        Assert.DoesNotContain(resRequireReason.Violations, v => v.MemberName.Contains("ExemptByFullAttribute", StringComparison.Ordinal));
        // ExemptOnlyCc 仅豁免 cc，仍报 nesting_depth 违规
        Assert.DoesNotContain(resRequireReason.Violations, v => v.MemberName.Contains("ExemptOnlyCc", StringComparison.Ordinal) && v.Metric == CSharpCodeComplexityAnalyzer.METRIC_CYCLOMATIC_COMPLEXITY);
        Assert.Contains(resRequireReason.Violations, v => v.MemberName.Contains("ExemptOnlyCc", StringComparison.Ordinal) && v.Metric == CSharpCodeComplexityAnalyzer.METRIC_NESTING_DEPTH);
        // 无原因豁免在 RequireExemptionReason=true 下被忽略并产出告警 + 违规
        Assert.Contains(resRequireReason.Violations, v => v.MemberName.Contains("MissingReasonComment", StringComparison.Ordinal));
        Assert.Contains(resRequireReason.Violations, v => v.MemberName.Contains("MissingReasonAttribute", StringComparison.Ordinal));
        Assert.Equal(2, resRequireReason.ExemptionWarnings.Count);

        // RequireExemptionReason=false 时，无原因豁免生效且无告警
        CodeComplexityPolicyConfig allowNoReason = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Advisory,
            MaxCyclomaticComplexity = 3,
            MaxNestingDepth = 2,
            MaxConstructorParameters = 3,
            RequireExemptionReason = false,
            ExemptPaths = ["Src/Generated/**"]
        };

        CodeComplexityEvaluationResult resNoReason = await CodeComplexityGuardEvaluator.EvaluateAsync(
            changed,
            allowNoReason,
            vcs,
            new TaskItem { Id = 2, Title = "exempt-no-reason" });

        Assert.Empty(resNoReason.ExemptionWarnings);
        Assert.DoesNotContain(resNoReason.Violations, v => v.MemberName.Contains("MissingReasonComment", StringComparison.Ordinal));
        Assert.DoesNotContain(resNoReason.Violations, v => v.MemberName.Contains("MissingReasonAttribute", StringComparison.Ordinal));
        Assert.Single(resNoReason.Violations); // 仅剩 ExemptOnlyCc 的 nesting_depth
        Assert.False(resNoReason.ShouldBlock);

        // 单维阈值 0 显式关闭嵌套深度后，零违规通过
        CodeComplexityPolicyConfig disableNesting = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            MaxCyclomaticComplexity = 3,
            MaxNestingDepth = 0,
            MaxConstructorParameters = 3,
            RequireExemptionReason = false,
            ExemptPaths = ["Src/Generated/**"]
        };

        CodeComplexityEvaluationResult resDisabledDim = await CodeComplexityGuardEvaluator.EvaluateAsync(
            changed,
            disableNesting,
            vcs,
            new TaskItem { Id = 3, Title = "disable-dim" });

        Assert.True(resDisabledDim.Passed);
        Assert.False(resDisabledDim.ShouldBlock);
    }

    // 行为: IncrementalOnly 二阶段签名回退防旧大方法加 1 参数翻旧账，且精确识别恶化/全新重载与 TouchedFileAll 差异
    [Fact]
    public async Task Evaluator_IncrementalOnly_TwoStageFallbackHandlesAddedParameterAndWorsening()
    {
        const string baselineCode = """
            namespace Demo;

            public sealed class LegacyOrderProcessor
            {
                public int Process(string orderId, int region, bool rush)
                {
                    int r = 0;
                    if (region == 1) r++;
                    if (region == 2) r++;
                    if (region == 3) r++;
                    if (region == 4) r++;
                    if (rush) r++;
                    return r + orderId.Length;
                }

                public int StableLegacy(int x)
                {
                    int r = 0;
                    if (x == 1) r++;
                    if (x == 2) r++;
                    if (x == 3) r++;
                    if (x == 4) r++;
                    if (x == 5) r++;
                    return r;
                }
            }
            """;

        // 候选 1：旧大方法 Process 加 1 个参数（相似度 2*3/7=0.857 >= 0.6，长度差 1 <= 2），但复杂度未变差（仍为 6） -> 不应翻旧账
        const string candidateAddedParamSameComplexity = """
            using System.Threading;
            namespace Demo;

            public sealed class LegacyOrderProcessor
            {
                public int Process(string orderId, int region, bool rush, CancellationToken ct)
                {
                    ct.ThrowIfCancellationRequested();
                    int r = 0;
                    if (region == 1) r++;
                    if (region == 2) r++;
                    if (region == 3) r++;
                    if (region == 4) r++;
                    if (rush) r++;
                    return r + orderId.Length;
                }

                public int StableLegacy(int x)
                {
                    int r = 0;
                    if (x == 1) r++;
                    if (x == 2) r++;
                    if (x == 3) r++;
                    if (x == 4) r++;
                    if (x == 5) r++;
                    return r;
                }
            }
            """;

        // 候选 2：旧大方法 Process 加 1 参数且再增加 1 个分支（6 -> 7 恶化），同时新增一个参数完全不同的超标重载 Process(decimal, long)
        const string candidateWorsenedAndNewOverload = """
            using System.Threading;
            namespace Demo;

            public sealed class LegacyOrderProcessor
            {
                public int Process(string orderId, int region, bool rush, CancellationToken ct)
                {
                    ct.ThrowIfCancellationRequested();
                    int r = 0;
                    if (region == 1) r++;
                    if (region == 2) r++;
                    if (region == 3) r++;
                    if (region == 4) r++;
                    if (region == 5) r++;
                    if (rush) r++;
                    return r + orderId.Length;
                }

                public int Process(decimal amount, long customerId)
                {
                    int r = 0;
                    if (amount > 1) r++;
                    if (amount > 2) r++;
                    if (amount > 3) r++;
                    if (amount > 4) r++;
                    if (customerId > 0) r++;
                    return r;
                }

                public int StableLegacy(int x)
                {
                    int r = 0;
                    if (x == 1) r++;
                    if (x == 2) r++;
                    if (x == 3) r++;
                    if (x == 4) r++;
                    if (x == 5) r++;
                    return r;
                }
            }
            """;

        InMemoryVcsProvider vcs = new(VcsCapabilities.DirectoryDefault);
        vcs.SetBaseline("Src/LegacyOrderProcessor.cs", baselineCode);
        vcs.SetCandidate("Src/LegacyOrderProcessor.cs", candidateAddedParamSameComplexity);

        Dictionary<string, VcsFileEntry> changed = new(StringComparer.OrdinalIgnoreCase)
        {
            ["Src/LegacyOrderProcessor.cs"] = new() { RelativePath = "Src/LegacyOrderProcessor.cs", ChangeKind = VcsFileChangeKind.Modified }
        };

        CodeComplexityPolicyConfig incrementalPolicy = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
            MaxCyclomaticComplexity = 4,
            MaxNestingDepth = 4,
            MaxConstructorParameters = 8
        };

        CodeComplexityEvaluationResult passSame = await CodeComplexityGuardEvaluator.EvaluateAsync(
            changed,
            incrementalPolicy,
            vcs,
            new TaskItem { Id = 10, Title = "stage2-no-blame" });
        Assert.True(passSame.Passed);
        Assert.Empty(passSame.Violations);

        // TouchedFileAll 模式会对全文件既有超标成员均报违规
        CodeComplexityPolicyConfig touchedAllPolicy = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            CheckMode = Enum_CodeComplexityCheckMode.TouchedFileAll,
            MaxCyclomaticComplexity = 4
        };
        CodeComplexityEvaluationResult touchedAllRes = await CodeComplexityGuardEvaluator.EvaluateAsync(
            changed,
            touchedAllPolicy,
            vcs,
            new TaskItem { Id = 11, Title = "touched-all" });
        Assert.False(touchedAllRes.Passed);
        Assert.Equal(2, touchedAllRes.Violations.Count);

        // 切换至候选 2：恶化的 Process(string,int,bool,CancellationToken) 带 BaselineValue=6，新重载 Process(decimal,long) BaselineValue=null，StableLegacy 不报
        vcs.SetCandidate("Src/LegacyOrderProcessor.cs", candidateWorsenedAndNewOverload);
        CodeComplexityEvaluationResult worsenedRes = await CodeComplexityGuardEvaluator.EvaluateAsync(
            changed,
            incrementalPolicy,
            vcs,
            new TaskItem { Id = 12, Title = "stage2-worsened" });

        Assert.False(worsenedRes.Passed);
        Assert.True(worsenedRes.ShouldBlock);
        Assert.Equal(2, worsenedRes.Violations.Count);

        CodeComplexityViolation worsened = Assert.Single(
            worsenedRes.Violations,
            v => v.MemberName.Contains("Process(string,int,bool,CancellationToken)", StringComparison.Ordinal));
        Assert.Equal(6, worsened.BaselineValue);
        Assert.Equal(7, worsened.ActualValue);

        CodeComplexityViolation newOverload = Assert.Single(
            worsenedRes.Violations,
            v => v.MemberName.Contains("Process(decimal,long)", StringComparison.Ordinal));
        Assert.Null(newOverload.BaselineValue);
        Assert.Equal(6, newOverload.ActualValue);
    }

    // 行为: Git（Worktree 与 InPlaceBackup）下经由 IVcsWorkspaceProvider 完成增量评估并严格区分 Strict 与 Advisory
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task Evaluator_GitWorktreeAndInPlaceBackup_EvaluatesIncrementallyAcrossModes(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = CreateTempDir($"git-cc-{isolationMode}-repo");
        string dataDir = CreateTempDir($"git-cc-{isolationMode}-data");
        string wtDir = CreateTempDir($"git-cc-{isolationMode}-wt");

        ProcessRunner runner = new();
        await TestGitHelper.InitRepoAsync(runner, repoDir);

        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
        string legacyRel = "Src/OrderEngine.cs";
        string baseSource = BuildComplexMethodClass("OrderEngine", "LegacyHotPath", branchCount: 6);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Src", "OrderEngine.cs"), baseSource, Encoding.UTF8);
        await TestGitHelper.CommitAllAsync(runner, repoDir, "initial");

        BoardProjectConfig cfg = new()
        {
            RepositoryName = $"GitCc-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            BaseBranch = "main",
            RemoteName = string.Empty,
            VcsKind = Enum_VcsKind.Git,
            WorkspaceIsolationMode = isolationMode,
            AutoPush = false
        };

        GitWorkspaceManager gitManager = new(cfg, runner);
        GitVcsWorkspaceProvider gitProvider = new(gitManager, cfg, runner);

        Assert.Equal(isolationMode == Enum_WorkspaceIsolationMode.InPlaceBackup, gitProvider.Capabilities.UsesInPlaceWorkspace);

        TaskItem task = new()
        {
            Id = isolationMode == Enum_WorkspaceIsolationMode.Isolated ? 101 : 102,
            Title = $"git-cc-{isolationMode}",
            AllowedScopes = ["Src/**"]
        };

        VcsWorkspaceLease lease = await gitProvider.IsolateAsync(task, CancellationToken.None);
        task.BranchName = lease.BranchName;
        task.WorktreePath = lease.WorkspacePath;
        task.BaselineCommitHash = lease.BaselineId;

        try
        {
            // 1) 在已有超标文件内仅新增一个简单方法（旧超标方法未恶化） -> 应通过
            string safeModified = BuildComplexMethodClass("OrderEngine", "LegacyHotPath", branchCount: 6, extraMethod: "public int CleanHelper(int a) => a + 1;");
            await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Src", "OrderEngine.cs"), safeModified, Encoding.UTF8);
            await TestGitHelper.CommitAllAsync(runner, lease.WorkspacePath, "add clean helper");

            VcsCandidateSnapshot cleanSnap = await gitProvider.CaptureCandidateAsync(task, CancellationToken.None);
            CodeComplexityPolicyConfig strictPolicy = new()
            {
                Enabled = true,
                EnforcementMode = Enum_GuardEnforcementMode.Strict,
                CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
                MaxCyclomaticComplexity = 4
            };

            CodeComplexityEvaluationResult cleanRes = await CodeComplexityGuardEvaluator.EvaluateAsync(
                cleanSnap.Files,
                strictPolicy,
                gitProvider,
                task);
            Assert.True(cleanRes.Passed);
            Assert.False(cleanRes.ShouldBlock);
            Assert.Empty(cleanRes.SkippedBaselineUnavailableFiles);

            // 2) 恶化旧方法（6 -> 7 分支）并新增一个超标文件 -> Strict 阻断、Advisory 放行
            string worsened = BuildComplexMethodClass("OrderEngine", "LegacyHotPath", branchCount: 7);
            await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Src", "OrderEngine.cs"), worsened, Encoding.UTF8);
            await File.WriteAllTextAsync(
                Path.Combine(lease.WorkspacePath, "Src", "NewHeavyService.cs"),
                BuildComplexMethodClass("NewHeavyService", "Execute", branchCount: 6),
                Encoding.UTF8);
            await TestGitHelper.CommitAllAsync(runner, lease.WorkspacePath, "worsen legacy and add heavy service");

            VcsCandidateSnapshot badSnap = await gitProvider.CaptureCandidateAsync(task, CancellationToken.None);

            CodeComplexityEvaluationResult strictRes = await CodeComplexityGuardEvaluator.EvaluateAsync(
                badSnap.Files,
                strictPolicy,
                gitProvider,
                task);
            Assert.False(strictRes.Passed);
            Assert.True(strictRes.ShouldBlock);
            Assert.Equal(2, strictRes.Violations.Count);
            Assert.Contains(strictRes.Violations, v => v.FilePath == legacyRel && v.BaselineValue == 7 && v.ActualValue == 8);
            Assert.Contains(strictRes.Violations, v => v.FilePath == "Src/NewHeavyService.cs" && v.BaselineValue is null && v.ActualValue == 7);

            CodeComplexityPolicyConfig advisoryPolicy = new()
            {
                Enabled = true,
                EnforcementMode = Enum_GuardEnforcementMode.Advisory,
                CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
                MaxCyclomaticComplexity = 4
            };
            CodeComplexityEvaluationResult advisoryRes = await CodeComplexityGuardEvaluator.EvaluateAsync(
                badSnap.Files,
                advisoryPolicy,
                gitProvider,
                task);
            Assert.False(advisoryRes.Passed);
            Assert.False(advisoryRes.ShouldBlock);
            Assert.Equal(Enum_GuardEnforcementMode.Advisory, advisoryRes.EffectiveEnforcementMode);
        }
        finally
        {
            task.Status = Enum_TaskStatus.Cancelled;
            await gitProvider.ReleaseIsolationAsync(task, deleteBranch: true, CancellationToken.None);
        }
    }

    // 行为: SVN（Isolated 与 InPlaceBackup）下经由 IVcsWorkspaceProvider 正确执行增量评估与真新建校验
    [Theory]
    [InlineData(Enum_WorkspaceIsolationMode.Isolated)]
    [InlineData(Enum_WorkspaceIsolationMode.InPlaceBackup)]
    public async Task Evaluator_SvnIsolatedAndInPlaceBackup_EvaluatesIncrementallyAndNewFiles(
        Enum_WorkspaceIsolationMode isolationMode)
    {
        string repoDir = CreateTempDir($"svn-cc-{isolationMode}-repo");
        string dataDir = CreateTempDir($"svn-cc-{isolationMode}-data");
        string wtDir = CreateTempDir($"svn-cc-{isolationMode}-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, ".svn"));
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));

        string baseSource = BuildComplexMethodClass("SvnEngine", "LegacyStep", branchCount: 6);
        string legacyRel = "Src/SvnEngine.cs";
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Src", "SvnEngine.cs"), baseSource, Encoding.UTF8);

        StubProcessRunner fakeSvn = new((_, args) =>
        {
            if (args.Count >= 1 && args[0] == "info")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = "Revision: 77\n" };
            }

            if (args.Count >= 1 && args[0] == "status")
            {
                return new CommandExecutionResult { ExitCode = 0, StandardOutput = string.Empty };
            }

            if (args.Count >= 4 && args[0] == "cat" && args[1] == "-r" && args[2] == "BASE")
            {
                if (args[3].Contains("SvnEngine.cs", StringComparison.OrdinalIgnoreCase))
                {
                    return new CommandExecutionResult { ExitCode = 0, StandardOutput = baseSource };
                }

                return new CommandExecutionResult { ExitCode = 1, StandardError = "svn: warning: W155010: not under version control" };
            }

            return new CommandExecutionResult { ExitCode = 1, StandardError = "unsupported stub svn command" };
        });

        BoardProjectConfig cfg = new()
        {
            RepositoryName = $"SvnCc-{isolationMode}",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Svn,
            WorkspaceIsolationMode = isolationMode
        };

        using SvnWorkspaceProvider svnProvider = new(cfg, fakeSvn, NullLogger<SvnWorkspaceProvider>.Instance);
        TaskItem task = new()
        {
            Id = isolationMode == Enum_WorkspaceIsolationMode.Isolated ? 201 : 202,
            Title = $"svn-cc-{isolationMode}",
            AllowedScopes = ["Src/**"]
        };

        VcsWorkspaceLease lease = await svnProvider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        try
        {
            // 旧方法未恶化 + 新增超标文件
            string unchangedLegacy = BuildComplexMethodClass("SvnEngine", "LegacyStep", branchCount: 6, extraMethod: "public int Ok() => 1;");
            await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Src", "SvnEngine.cs"), unchangedLegacy, Encoding.UTF8);
            await File.WriteAllTextAsync(
                Path.Combine(lease.WorkspacePath, "Src", "AddedWorker.cs"),
                BuildComplexMethodClass("AddedWorker", "Run", branchCount: 6),
                Encoding.UTF8);

            VcsCandidateSnapshot snap = await svnProvider.CaptureCandidateAsync(task, CancellationToken.None);

            // 确保非 git 路径完全消费 changedFiles，不依赖 git diff
            Dictionary<string, VcsFileEntry> files = new(snap.Files, StringComparer.OrdinalIgnoreCase);
            if (!files.ContainsKey("Src/AddedWorker.cs"))
            {
                files["Src/AddedWorker.cs"] = new VcsFileEntry
                {
                    RelativePath = "Src/AddedWorker.cs",
                    ChangeKind = VcsFileChangeKind.Added
                };
            }

            CodeComplexityPolicyConfig policy = new()
            {
                Enabled = true,
                EnforcementMode = Enum_GuardEnforcementMode.Strict,
                CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
                MaxCyclomaticComplexity = 4
            };

            CodeComplexityEvaluationResult result = await CodeComplexityGuardEvaluator.EvaluateAsync(
                files,
                policy,
                svnProvider,
                task);

            Assert.False(result.Passed);
            Assert.True(result.ShouldBlock);
            Assert.Empty(result.SkippedBaselineUnavailableFiles);
            // 旧文件未恶化不报，仅新文件报违规
            CodeComplexityViolation onlyViolation = Assert.Single(result.Violations);
            Assert.Equal("Src/AddedWorker.cs", onlyViolation.FilePath);
            Assert.Null(onlyViolation.BaselineValue);
            Assert.DoesNotContain(result.Violations, v => v.FilePath == legacyRel);
        }
        finally
        {
            task.Status = Enum_TaskStatus.Cancelled;
            await svnProvider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        }
    }

    // 行为: Directory Isolated 模式下完整执行增量对比（旧债不翻旧账、恶化与新建准确报违规）
    [Fact]
    public async Task Evaluator_DirectoryIsolated_EvaluatesIncrementalAndNewFilesAccurately()
    {
        string repoDir = CreateTempDir("dir-iso-repo");
        string dataDir = CreateTempDir("dir-iso-data");
        string wtDir = CreateTempDir("dir-iso-wt");
        Directory.CreateDirectory(Path.Combine(repoDir, "Src"));

        string legacySource = BuildComplexMethodClass("DirService", "LegacyRun", branchCount: 6);
        await File.WriteAllTextAsync(Path.Combine(repoDir, "Src", "DirService.cs"), legacySource, Encoding.UTF8);

        BoardProjectConfig cfg = new()
        {
            RepositoryName = "DirIsoCc",
            RepositoryRoot = repoDir,
            DataDirectory = dataDir,
            WorktreeRoot = wtDir,
            VcsKind = Enum_VcsKind.Directory,
            WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.Isolated
        };

        using DirectorySnapshotWorkspaceProvider dirProvider = new(cfg);
        TaskItem task = new()
        {
            Id = 301,
            Title = "dir-iso-cc",
            AllowedScopes = ["Src/**"]
        };

        VcsWorkspaceLease lease = await dirProvider.IsolateAsync(task, CancellationToken.None);
        task.WorktreePath = lease.WorkspacePath;
        try
        {
            string worsenedLegacy = BuildComplexMethodClass("DirService", "LegacyRun", branchCount: 8);
            await File.WriteAllTextAsync(Path.Combine(lease.WorkspacePath, "Src", "DirService.cs"), worsenedLegacy, Encoding.UTF8);
            await File.WriteAllTextAsync(
                Path.Combine(lease.WorkspacePath, "Src", "BrandNew.cs"),
                BuildComplexMethodClass("BrandNew", "Compute", branchCount: 6),
                Encoding.UTF8);

            VcsCandidateSnapshot snap = await dirProvider.CaptureCandidateAsync(task, CancellationToken.None);
            CodeComplexityPolicyConfig policy = new()
            {
                Enabled = true,
                EnforcementMode = Enum_GuardEnforcementMode.Strict,
                CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
                MaxCyclomaticComplexity = 4
            };

            CodeComplexityEvaluationResult res = await CodeComplexityGuardEvaluator.EvaluateAsync(
                snap.Files,
                policy,
                dirProvider,
                task);

            Assert.False(res.Passed);
            Assert.True(res.ShouldBlock);
            Assert.Equal(2, res.EvaluatedFiles);
            Assert.Empty(res.SkippedBaselineUnavailableFiles);
            Assert.Contains(res.Violations, v => v.FilePath == "Src/DirService.cs" && v.BaselineValue == 7 && v.ActualValue == 9);
            Assert.Contains(res.Violations, v => v.FilePath == "Src/BrandNew.cs" && v.BaselineValue is null && v.ActualValue == 7);
        }
        finally
        {
            task.Status = Enum_TaskStatus.Cancelled;
            await dirProvider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
        }
    }

    // 行为: Directory InPlaceBackup 完整覆盖有/无 AllowedScopes 及 StatIndex 截断/非截断场景，严格区分 InvalidOperationException 与 null
    [Fact]
    public async Task Evaluator_DirectoryInPlaceBackup_CoversScopedUnscopedAndTruncatedBaselineGuards()
    {
        CodeComplexityPolicyConfig strictPolicy = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
            MaxCyclomaticComplexity = 4
        };

        // 场景 A：有 AllowedScopes + 非截断 -> 预备份命中干净基线，增量对比精确生效
        {
            string repoDir = CreateTempDir("dir-inplace-scoped-repo");
            string dataDir = CreateTempDir("dir-inplace-scoped-data");
            Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
            string legacyPath = Path.Combine(repoDir, "Src", "ScopedLegacy.cs");
            await File.WriteAllTextAsync(legacyPath, BuildComplexMethodClass("ScopedLegacy", "Work", branchCount: 6), Encoding.UTF8);

            BoardProjectConfig cfg = new()
            {
                RepositoryName = "DirInPlaceScoped",
                RepositoryRoot = repoDir,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
            };

            using DirectorySnapshotWorkspaceProvider provider = new(cfg);
            TaskItem task = new()
            {
                Id = 401,
                Title = "dir-inplace-scoped",
                AllowedScopes = ["Src/**"]
            };

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.WorktreePath = lease.WorkspacePath;
            try
            {
                // 旧方法复杂度保持 7，仅新增一个简单方法 -> 应通过
                await File.WriteAllTextAsync(
                    legacyPath,
                    BuildComplexMethodClass("ScopedLegacy", "Work", branchCount: 6, extraMethod: "public int Small() => 1;"),
                    Encoding.UTF8);
                VcsCandidateSnapshot snapClean = await provider.CaptureCandidateAsync(task, CancellationToken.None);
                CodeComplexityEvaluationResult cleanRes = await CodeComplexityGuardEvaluator.EvaluateAsync(
                    snapClean.Files, strictPolicy, provider, task);
                Assert.True(cleanRes.Passed);
                Assert.Empty(cleanRes.SkippedBaselineUnavailableFiles);

                // 旧方法恶化（6 -> 8 分支） -> 报违规并带 BaselineValue=7
                await File.WriteAllTextAsync(legacyPath, BuildComplexMethodClass("ScopedLegacy", "Work", branchCount: 8), Encoding.UTF8);
                VcsCandidateSnapshot snapBad = await provider.CaptureCandidateAsync(task, CancellationToken.None);
                CodeComplexityEvaluationResult badRes = await CodeComplexityGuardEvaluator.EvaluateAsync(
                    snapBad.Files, strictPolicy, provider, task);
                Assert.False(badRes.Passed);
                Assert.True(badRes.ShouldBlock);
                CodeComplexityViolation v = Assert.Single(badRes.Violations);
                Assert.Equal(7, v.BaselineValue);
                Assert.Equal(9, v.ActualValue);
            }
            finally
            {
                task.Status = Enum_TaskStatus.Cancelled;
                await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
            }
        }

        // 场景 B：无 AllowedScopes + 非截断 -> 真新建文件返回 null 按全量新文件校验；未备份的既有文件改写后抛 InvalidOperationException 按基线不可信跳过
        {
            string repoDir = CreateTempDir("dir-inplace-unscoped-repo");
            string dataDir = CreateTempDir("dir-inplace-unscoped-data");
            Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
            string existingPath = Path.Combine(repoDir, "Src", "UnbackedExisting.cs");
            await File.WriteAllTextAsync(existingPath, BuildComplexMethodClass("UnbackedExisting", "OldHeavy", branchCount: 6), Encoding.UTF8);
            File.SetLastWriteTimeUtc(existingPath, DateTime.UtcNow.AddSeconds(-3));

            BoardProjectConfig cfg = new()
            {
                RepositoryName = "DirInPlaceUnscoped",
                RepositoryRoot = repoDir,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup
            };

            using DirectorySnapshotWorkspaceProvider provider = new(cfg);
            TaskItem task = new()
            {
                Id = 402,
                Title = "dir-inplace-unscoped",
                AllowedScopes = []
            };

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.WorktreePath = lease.WorkspacePath;
            try
            {
                // 1) 真新建超标文件（不在 Entries 也不在 StatIndex -> ExportBaselineBytesAsync 返回 null）
                string newFilePath = Path.Combine(repoDir, "Src", "TrulyNewHeavy.cs");
                await File.WriteAllTextAsync(newFilePath, BuildComplexMethodClass("TrulyNewHeavy", "Run", branchCount: 6), Encoding.UTF8);

                // 2) 未备份既有文件被修改（在 StatIndex 且磁盘已改 -> ExportBaselineBytesAsync 抛 InvalidOperationException）
                await File.WriteAllTextAsync(existingPath, BuildComplexMethodClass("UnbackedExisting", "OldHeavy", branchCount: 6, extraMethod: "public int T() => 0;"), Encoding.UTF8);

                Dictionary<string, VcsFileEntry> changed = new(StringComparer.OrdinalIgnoreCase)
                {
                    ["Src/TrulyNewHeavy.cs"] = new() { RelativePath = "Src/TrulyNewHeavy.cs", ChangeKind = VcsFileChangeKind.Added },
                    ["Src/UnbackedExisting.cs"] = new() { RelativePath = "Src/UnbackedExisting.cs", ChangeKind = VcsFileChangeKind.Modified }
                };

                CodeComplexityEvaluationResult res = await CodeComplexityGuardEvaluator.EvaluateAsync(
                    changed, strictPolicy, provider, task);

                Assert.False(res.Passed);
                Assert.True(res.ShouldBlock);
                Assert.Equal(1, res.EvaluatedFiles);
                CodeComplexityViolation v = Assert.Single(res.Violations);
                Assert.Equal("Src/TrulyNewHeavy.cs", v.FilePath);
                Assert.Null(v.BaselineValue);
                Assert.Equal(["Src/UnbackedExisting.cs"], res.SkippedBaselineUnavailableFiles);
            }
            finally
            {
                task.Status = Enum_TaskStatus.Cancelled;
                await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
            }
        }

        // 场景 C：StatIndex 截断（InPlaceStatIndexMaxFiles=1）-> 即使文件被标为 ChangeKind.Added，也必须先探测 ExportBaselineBytesAsync 并捕获 InvalidOperationException 保守跳过，严禁伪装新建全量误报
        {
            string repoDir = CreateTempDir("dir-inplace-trunc-repo");
            string dataDir = CreateTempDir("dir-inplace-trunc-data");
            Directory.CreateDirectory(Path.Combine(repoDir, "Src"));
            Directory.CreateDirectory(Path.Combine(repoDir, "Other"));

            string scopedPath = Path.Combine(repoDir, "Src", "InScope.cs");
            string truncFile1 = Path.Combine(repoDir, "Other", "OutsideA.cs");
            string truncFile2 = Path.Combine(repoDir, "Other", "OutsideB.cs");
            await File.WriteAllTextAsync(scopedPath, BuildComplexMethodClass("InScope", "Run", branchCount: 6), Encoding.UTF8);
            await File.WriteAllTextAsync(truncFile1, BuildComplexMethodClass("OutsideA", "LegacyBig", branchCount: 8), Encoding.UTF8);
            await File.WriteAllTextAsync(truncFile2, BuildComplexMethodClass("OutsideB", "LegacyBig", branchCount: 8), Encoding.UTF8);

            DateTime oldTime = DateTime.UtcNow.AddSeconds(-3);
            File.SetLastWriteTimeUtc(scopedPath, oldTime);
            File.SetLastWriteTimeUtc(truncFile1, oldTime);
            File.SetLastWriteTimeUtc(truncFile2, oldTime);

            BoardProjectConfig cfg = new()
            {
                RepositoryName = "DirInPlaceTrunc",
                RepositoryRoot = repoDir,
                DataDirectory = dataDir,
                VcsKind = Enum_VcsKind.Directory,
                WorkspaceIsolationMode = Enum_WorkspaceIsolationMode.InPlaceBackup,
                InPlaceStatIndexMaxFiles = 1
            };

            using DirectorySnapshotWorkspaceProvider provider = new(cfg);
            TaskItem task = new()
            {
                Id = 403,
                Title = "dir-inplace-truncated",
                AllowedScopes = ["Src/**"]
            };

            VcsWorkspaceLease lease = await provider.IsolateAsync(task, CancellationToken.None);
            task.WorktreePath = lease.WorkspacePath;
            try
            {
                // 范围内文件（有干净备份）保持不变复杂度 -> 不违规
                await File.WriteAllTextAsync(
                    scopedPath,
                    BuildComplexMethodClass("InScope", "Run", branchCount: 6, extraMethod: "public int Ok() => 1;"),
                    Encoding.UTF8);

                // 范围外文件在截断模式下即使以 ChangeKind=Added 传入，ExportBaselineBytesAsync 会抛 InvalidOperationException -> 必须跳过并记入 SkippedBaselineUnavailableFiles
                await File.WriteAllTextAsync(
                    truncFile2,
                    BuildComplexMethodClass("OutsideB", "LegacyBig", branchCount: 8, extraMethod: "public int Touch() => 2;"),
                    Encoding.UTF8);

                Dictionary<string, VcsFileEntry> changed = new(StringComparer.OrdinalIgnoreCase)
                {
                    ["Src/InScope.cs"] = new() { RelativePath = "Src/InScope.cs", ChangeKind = VcsFileChangeKind.Modified },
                    ["Other/OutsideB.cs"] = new() { RelativePath = "Other/OutsideB.cs", ChangeKind = VcsFileChangeKind.Added }
                };

                CodeComplexityEvaluationResult res = await CodeComplexityGuardEvaluator.EvaluateAsync(
                    changed, strictPolicy, provider, task);

                Assert.True(res.Passed);
                Assert.False(res.ShouldBlock);
                Assert.Equal(1, res.EvaluatedFiles);
                Assert.Empty(res.Violations);
                Assert.Equal(["Other/OutsideB.cs"], res.SkippedBaselineUnavailableFiles);
            }
            finally
            {
                task.Status = Enum_TaskStatus.Cancelled;
                await provider.ReleaseIsolationAsync(task, deleteBranch: false, CancellationToken.None);
            }
        }
    }

    // 行为: 非 Added 文件在基线返回 null、二进制文件或超过 2MB 上限时安全降级跳过而不崩溃
    [Fact]
    public async Task Evaluator_MissingBaselineNullBinaryAndOversizedFiles_DegradeSafely()
    {
        InMemoryVcsProvider vcs = new(VcsCapabilities.DirectoryDefault);
        // Modified 文件基线返回 null -> 保守跳过并记入 SkippedBaselineUnavailableFiles
        vcs.SetCandidate("Src/NoBaselineModified.cs", BuildComplexMethodClass("NoBase", "Run", branchCount: 10));
        // 二进制（含 NUL 字节）-> 跳过
        vcs.SetCandidateBytes("Src/BinaryFile.cs", [0x41, 0x00, 0x42, 0x43]);
        // 超过 2MB -> 跳过
        vcs.SetCandidateBytes("Src/HugeFile.cs", new byte[2 * 1024 * 1024 + 16]);

        Dictionary<string, VcsFileEntry> changed = new(StringComparer.OrdinalIgnoreCase)
        {
            ["Src/NoBaselineModified.cs"] = new() { RelativePath = "Src/NoBaselineModified.cs", ChangeKind = VcsFileChangeKind.Modified },
            ["Src/BinaryFile.cs"] = new() { RelativePath = "Src/BinaryFile.cs", ChangeKind = VcsFileChangeKind.Added },
            ["Src/HugeFile.cs"] = new() { RelativePath = "Src/HugeFile.cs", ChangeKind = VcsFileChangeKind.Added }
        };

        CodeComplexityPolicyConfig policy = new()
        {
            Enabled = true,
            EnforcementMode = Enum_GuardEnforcementMode.Strict,
            CheckMode = Enum_CodeComplexityCheckMode.IncrementalOnly,
            MaxCyclomaticComplexity = 3
        };

        CodeComplexityEvaluationResult res = await CodeComplexityGuardEvaluator.EvaluateAsync(
            changed,
            policy,
            vcs,
            new TaskItem { Id = 500, Title = "edge-degrade" });

        Assert.True(res.Passed);
        Assert.Equal(0, res.EvaluatedFiles);
        Assert.Equal(["Src/NoBaselineModified.cs"], res.SkippedBaselineUnavailableFiles);
    }

    private static string BuildComplexMethodClass(string className, string methodName, int branchCount, string? extraMethod = null)
    {
        StringBuilder sb = new();
        sb.AppendLine("namespace Demo;");
        sb.AppendLine();
        sb.AppendLine($"public sealed class {className}");
        sb.AppendLine("{");
        sb.AppendLine($"    public int {methodName}(int x)");
        sb.AppendLine("    {");
        sb.AppendLine("        int acc = 0;");
        for (int i = 1; i <= branchCount; i++)
        {
            sb.AppendLine($"        if (x == {i}) acc += {i};");
        }
        sb.AppendLine("        return acc;");
        sb.AppendLine("    }");
        if (!string.IsNullOrWhiteSpace(extraMethod))
        {
            sb.AppendLine($"    {extraMethod}");
        }
        sb.AppendLine("}");
        return sb.ToString();
    }

    private string CreateTempDir(string name)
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

    private sealed class InMemoryVcsProvider(VcsCapabilities capabilities) : IVcsWorkspaceProvider
    {
        private readonly Dictionary<string, byte[]> _candidates = new(StringComparer.OrdinalIgnoreCase);
        private readonly Dictionary<string, byte[]> _baselines = new(StringComparer.OrdinalIgnoreCase);

        public VcsCapabilities Capabilities { get; } = capabilities;

        public void SetCandidate(string path, string content) => _candidates[path] = Encoding.UTF8.GetBytes(content);
        public void SetCandidateBytes(string path, byte[] bytes) => _candidates[path] = bytes;
        public void SetBaseline(string path, string content) => _baselines[path] = Encoding.UTF8.GetBytes(content);

        public Task<byte[]?> ExportBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult(_candidates.TryGetValue(relativePath, out byte[]? bytes) ? bytes : null);

        public Task<byte[]?> ExportBaselineBytesAsync(TaskItem task, string relativePath, CancellationToken cancellationToken)
            => Task.FromResult(_baselines.TryGetValue(relativePath, out byte[]? bytes) ? bytes : null);

        public Task<string?> GetBaselineIdAsync(bool refreshRemote, CancellationToken cancellationToken) => Task.FromResult<string?>("mem-base");
        public Task<VcsWorkspaceLease> IsolateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotSupportedException();
        public Task ReleaseIsolationAsync(TaskItem task, bool deleteBranch, CancellationToken cancellationToken) => Task.CompletedTask;
        public Task<IReadOnlySet<string>?> ListChangedPathsAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult<IReadOnlySet<string>?>(null);
        public Task<VcsCandidateSnapshot> CaptureCandidateAsync(TaskItem task, CancellationToken cancellationToken) => throw new NotSupportedException();
        public Task<VcsApplyResult> ApplyToBaselineAsync(TaskItem task, VcsCandidateSnapshot? expectedSubmittedCandidate, Func<VcsPreCommitGuardContext, Task<string?>>? preCommitGuard, CancellationToken cancellationToken) => throw new NotSupportedException();
        public Task<bool> VerifyCleanAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
        public Task<bool> HasActiveWorkspaceAsync(TaskItem task, CancellationToken cancellationToken) => Task.FromResult(true);
    }
}
