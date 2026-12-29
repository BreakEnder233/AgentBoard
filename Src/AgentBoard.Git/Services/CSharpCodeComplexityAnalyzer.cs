using System.Text;
using System.Text.RegularExpressions;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace AgentBoard.Git.Services;

/// <summary>
/// 生产代码复杂度维度位标记（用于精细豁免与指标判定）。
/// </summary>
[Flags]
public enum CodeComplexityMetricFlags
{
    None = 0,
    CyclomaticComplexity = 1 << 0,
    NestingDepth = 1 << 1,
    ConstructorParameters = 1 << 2,
    All = CyclomaticComplexity | NestingDepth | ConstructorParameters
}

/// <summary>
/// C# 可度量成员类型。
/// </summary>
public enum CSharpComplexityMemberKind
{
    Method = 0,
    Constructor = 1,
    PrimaryConstructor = 2,
    PropertyAccessor = 3,
    IndexerAccessor = 4,
    Operator = 5,
    ConversionOperator = 6
}

/// <summary>
/// 单个 C# 成员的纯语法树复杂度快照。
/// </summary>
public sealed record CSharpMemberComplexitySnapshot
{
    public required string ContainingType { get; init; }
    public required CSharpComplexityMemberKind MemberKind { get; init; }
    public required string LogicalName { get; init; }
    public required string CanonicalSignatureKey { get; init; }
    public required IReadOnlyList<string> ParameterTypes { get; init; }
    public int? CyclomaticComplexity { get; init; }
    public int? MaxNestingDepth { get; init; }
    public int? ConstructorParameterCount { get; init; }
    public int LineNumber { get; init; }
    public CodeComplexityMetricFlags ExemptMetrics { get; init; } = CodeComplexityMetricFlags.None;

    public string DisplayMemberName
    {
        get
        {
            if (string.Equals(ContainingType, "<global>", StringComparison.Ordinal))
            {
                return CanonicalSignatureKey;
            }

            return CanonicalSignatureKey.StartsWith('.')
                ? $"{ContainingType}{CanonicalSignatureKey}"
                : $"{ContainingType}.{CanonicalSignatureKey}";
        }
    }
}

/// <summary>
/// 单个 C# 源文件的纯语法树复杂度分析结果。
/// </summary>
public sealed record CSharpFileComplexitySnapshot
{
    public required string FilePath { get; init; }
    public required IReadOnlyList<CSharpMemberComplexitySnapshot> Members { get; init; }
    public required IReadOnlyList<string> ExemptionWarnings { get; init; }
}

/// <summary>
/// 基于 Roslyn 纯语法树（<see cref="CSharpSyntaxTree.ParseText"/>）的 C# 生产代码结构复杂度分析器：
/// 零编译、零元数据引用，支持单方法圈复杂度、最大控制流嵌套深度、构造函数参数数与语法级豁免解析。
/// </summary>
public static partial class CSharpCodeComplexityAnalyzer
{
    public const string METRIC_CYCLOMATIC_COMPLEXITY = "cyclomatic_complexity";
    public const string METRIC_NESTING_DEPTH = "nesting_depth";
    public const string METRIC_CONSTRUCTOR_PARAMETERS = "constructor_parameters";

    private static readonly CSharpParseOptions PreviewParseOptions = new(LanguageVersion.Preview);

    public static CSharpFileComplexitySnapshot Analyze(
        string sourceText,
        string filePath = "",
        bool excludePositionalRecords = true,
        bool requireExemptionReason = true)
    {
        if (string.IsNullOrWhiteSpace(sourceText))
        {
            return new CSharpFileComplexitySnapshot
            {
                FilePath = filePath,
                Members = [],
                ExemptionWarnings = []
            };
        }

        SyntaxTree tree = CSharpSyntaxTree.ParseText(sourceText, PreviewParseOptions, path: filePath);
        CompilationUnitSyntax root = tree.GetCompilationUnitRoot();

        List<CSharpMemberComplexitySnapshot> members = [];
        List<string> warnings = [];
        HashSet<string> warningDedup = new(StringComparer.Ordinal);

        CodeComplexityMetricFlags fileExempt = ExtractFileLevelExemptions(
            root,
            tree,
            filePath,
            requireExemptionReason,
            warnings,
            warningDedup);

        AnalysisContext ctx = new(
            tree,
            filePath,
            excludePositionalRecords,
            requireExemptionReason,
            members,
            warnings,
            warningDedup);

        VisitNamespaceMembers(root.Members, namespaceStack: [], typeStack: [], fileExempt, ctx);

        return new CSharpFileComplexitySnapshot
        {
            FilePath = filePath,
            Members = members,
            ExemptionWarnings = warnings
        };
    }

    private static void VisitNamespaceMembers(
        SyntaxList<MemberDeclarationSyntax> declarations,
        List<string> namespaceStack,
        List<string> typeStack,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        foreach (MemberDeclarationSyntax decl in declarations)
        {
            switch (decl)
            {
                case BaseNamespaceDeclarationSyntax nsDecl:
                    string nsName = NormalizeTypeSyntax(nsDecl.Name);
                    namespaceStack.Add(nsName);
                    VisitNamespaceMembers(nsDecl.Members, namespaceStack, typeStack, inheritedExempt, ctx);
                    namespaceStack.RemoveAt(namespaceStack.Count - 1);
                    break;

                case TypeDeclarationSyntax typeDecl:
                    VisitTypeDeclaration(typeDecl, namespaceStack, typeStack, inheritedExempt, ctx);
                    break;

                default:
                    VisitMemberDeclaration(decl, BuildContainingTypeName(namespaceStack, typeStack), inheritedExempt, ctx);
                    break;
            }
        }
    }

    private static void VisitTypeDeclaration(
        TypeDeclarationSyntax typeDecl,
        List<string> namespaceStack,
        List<string> typeStack,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        string typeSegment = FormatTypeNameWithArity(typeDecl.Identifier.ValueText, typeDecl.TypeParameterList);
        typeStack.Add(typeSegment);
        string containingType = BuildContainingTypeName(namespaceStack, typeStack);

        SyntaxToken stopBefore = typeDecl.OpenBraceToken.IsKind(SyntaxKind.OpenBraceToken)
            ? typeDecl.OpenBraceToken
            : typeDecl.SemicolonToken;

        CodeComplexityMetricFlags typeExempt = inheritedExempt | ExtractDeclarationExemptions(
            typeDecl,
            typeDecl.AttributeLists,
            stopBefore,
            includeTrailingOnStopToken: stopBefore.RawKind != 0,
            displayTarget: containingType,
            ctx);

        // C# 12 主构造函数检查（默认排除纯数据 positional record）
        if (typeDecl.ParameterList is { } primaryParams)
        {
            bool isPositionalRecord = typeDecl is RecordDeclarationSyntax;
            if (!(isPositionalRecord && ctx.ExcludePositionalRecords))
            {
                IReadOnlyList<string> paramTypes = ExtractParameterTypes(primaryParams.Parameters);
                ctx.Members.Add(new CSharpMemberComplexitySnapshot
                {
                    ContainingType = containingType,
                    MemberKind = CSharpComplexityMemberKind.PrimaryConstructor,
                    LogicalName = ".primary_ctor",
                    CanonicalSignatureKey = $".primary_ctor({string.Join(",", paramTypes)})",
                    ParameterTypes = paramTypes,
                    CyclomaticComplexity = null,
                    MaxNestingDepth = null,
                    ConstructorParameterCount = primaryParams.Parameters.Count,
                    LineNumber = GetLineNumber(ctx.Tree, typeDecl.Identifier),
                    ExemptMetrics = typeExempt
                });
            }
        }

        foreach (MemberDeclarationSyntax member in typeDecl.Members)
        {
            if (member is TypeDeclarationSyntax nestedType)
            {
                VisitTypeDeclaration(nestedType, namespaceStack, typeStack, typeExempt, ctx);
            }
            else
            {
                VisitMemberDeclaration(member, containingType, typeExempt, ctx);
            }
        }

        typeStack.RemoveAt(typeStack.Count - 1);
    }

    private static void VisitMemberDeclaration(
        MemberDeclarationSyntax member,
        string containingType,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        switch (member)
        {
            case MethodDeclarationSyntax method:
                AnalyzeMethod(method, containingType, inheritedExempt, ctx);
                break;

            case ConstructorDeclarationSyntax ctor:
                AnalyzeConstructor(ctor, containingType, inheritedExempt, ctx);
                break;

            case PropertyDeclarationSyntax prop:
                AnalyzeProperty(prop, containingType, inheritedExempt, ctx);
                break;

            case IndexerDeclarationSyntax indexer:
                AnalyzeIndexer(indexer, containingType, inheritedExempt, ctx);
                break;

            case OperatorDeclarationSyntax op:
                AnalyzeOperator(op, containingType, inheritedExempt, ctx);
                break;

            case ConversionOperatorDeclarationSyntax conv:
                AnalyzeConversionOperator(conv, containingType, inheritedExempt, ctx);
                break;
        }
    }

    private static void AnalyzeMethod(
        MethodDeclarationSyntax method,
        string containingType,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        SyntaxNode? bodyNode = (SyntaxNode?)method.Body ?? method.ExpressionBody?.Expression;
        if (bodyNode is null)
        {
            return;
        }

        string explicitPrefix = method.ExplicitInterfaceSpecifier is not null
            ? $"{NormalizeTypeSyntax(method.ExplicitInterfaceSpecifier.Name)}."
            : string.Empty;
        string aritySuffix = method.TypeParameterList is { Parameters.Count: > 0 } tp
            ? $"`{tp.Parameters.Count}"
            : string.Empty;
        string logicalName = $"{explicitPrefix}{method.Identifier.ValueText}{aritySuffix}";
        IReadOnlyList<string> paramTypes = ExtractParameterTypes(method.ParameterList.Parameters);
        string canonicalKey = $"{logicalName}({string.Join(",", paramTypes)})";

        SyntaxToken stopBefore = method.Body is not null
            ? method.Body.OpenBraceToken
            : method.ExpressionBody!.ArrowToken;
        CodeComplexityMetricFlags exempt = inheritedExempt | ExtractDeclarationExemptions(
            method,
            method.AttributeLists,
            stopBefore,
            includeTrailingOnStopToken: method.Body is not null,
            displayTarget: FormatDisplayName(containingType, canonicalKey),
            ctx);

        (int cc, int maxNesting) = MeasureExecutableBody(bodyNode);
        ctx.Members.Add(new CSharpMemberComplexitySnapshot
        {
            ContainingType = containingType,
            MemberKind = CSharpComplexityMemberKind.Method,
            LogicalName = logicalName,
            CanonicalSignatureKey = canonicalKey,
            ParameterTypes = paramTypes,
            CyclomaticComplexity = cc,
            MaxNestingDepth = maxNesting,
            ConstructorParameterCount = null,
            LineNumber = GetLineNumber(ctx.Tree, method.Identifier),
            ExemptMetrics = exempt
        });
    }

    private static void AnalyzeConstructor(
        ConstructorDeclarationSyntax ctor,
        string containingType,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        SyntaxNode? bodyNode = (SyntaxNode?)ctor.Body ?? ctor.ExpressionBody?.Expression;
        bool isStatic = ctor.Modifiers.Any(static m => m.IsKind(SyntaxKind.StaticKeyword));
        string logicalName = isStatic ? ".cctor" : ".ctor";
        IReadOnlyList<string> paramTypes = ExtractParameterTypes(ctor.ParameterList.Parameters);
        string canonicalKey = $"{logicalName}({string.Join(",", paramTypes)})";

        SyntaxToken stopBefore = ctor.Body is not null
            ? ctor.Body.OpenBraceToken
            : (ctor.ExpressionBody is not null ? ctor.ExpressionBody.ArrowToken : ctor.SemicolonToken);

        CodeComplexityMetricFlags exempt = inheritedExempt | ExtractDeclarationExemptions(
            ctor,
            ctor.AttributeLists,
            stopBefore,
            includeTrailingOnStopToken: ctor.Body is not null,
            displayTarget: FormatDisplayName(containingType, canonicalKey),
            ctx);

        int? cc = null;
        int? maxNesting = null;
        if (bodyNode is not null)
        {
            (cc, maxNesting) = MeasureExecutableBody(bodyNode);
        }

        ctx.Members.Add(new CSharpMemberComplexitySnapshot
        {
            ContainingType = containingType,
            MemberKind = CSharpComplexityMemberKind.Constructor,
            LogicalName = logicalName,
            CanonicalSignatureKey = canonicalKey,
            ParameterTypes = paramTypes,
            CyclomaticComplexity = cc,
            MaxNestingDepth = maxNesting,
            ConstructorParameterCount = isStatic ? null : ctor.ParameterList.Parameters.Count,
            LineNumber = GetLineNumber(ctx.Tree, ctor.Identifier),
            ExemptMetrics = exempt
        });
    }

    private static void AnalyzeProperty(
        PropertyDeclarationSyntax prop,
        string containingType,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        string explicitPrefix = prop.ExplicitInterfaceSpecifier is not null
            ? $"{NormalizeTypeSyntax(prop.ExplicitInterfaceSpecifier.Name)}."
            : string.Empty;
        string propName = $"{explicitPrefix}{prop.Identifier.ValueText}";

        SyntaxToken propStop = prop.AccessorList is not null
            ? prop.AccessorList.OpenBraceToken
            : (prop.ExpressionBody is not null ? prop.ExpressionBody.ArrowToken : prop.SemicolonToken);

        CodeComplexityMetricFlags propExempt = inheritedExempt | ExtractDeclarationExemptions(
            prop,
            prop.AttributeLists,
            propStop,
            includeTrailingOnStopToken: prop.AccessorList is not null,
            displayTarget: FormatDisplayName(containingType, propName),
            ctx);

        if (prop.ExpressionBody is not null)
        {
            string key = $"{propName}.get";
            (int cc, int maxNesting) = MeasureExecutableBody(prop.ExpressionBody.Expression);
            ctx.Members.Add(new CSharpMemberComplexitySnapshot
            {
                ContainingType = containingType,
                MemberKind = CSharpComplexityMemberKind.PropertyAccessor,
                LogicalName = key,
                CanonicalSignatureKey = key,
                ParameterTypes = [],
                CyclomaticComplexity = cc,
                MaxNestingDepth = maxNesting,
                ConstructorParameterCount = null,
                LineNumber = GetLineNumber(ctx.Tree, prop.Identifier),
                ExemptMetrics = propExempt
            });
            return;
        }

        if (prop.AccessorList is null)
        {
            return;
        }

        foreach (AccessorDeclarationSyntax accessor in prop.AccessorList.Accessors)
        {
            SyntaxNode? bodyNode = (SyntaxNode?)accessor.Body ?? accessor.ExpressionBody?.Expression;
            if (bodyNode is null)
            {
                continue;
            }

            string accessorKind = accessor.Keyword.ValueText;
            string key = $"{propName}.{accessorKind}";
            SyntaxToken accStop = accessor.Body is not null
                ? accessor.Body.OpenBraceToken
                : accessor.ExpressionBody!.ArrowToken;
            CodeComplexityMetricFlags accExempt = propExempt | ExtractDeclarationExemptions(
                accessor,
                accessor.AttributeLists,
                accStop,
                includeTrailingOnStopToken: accessor.Body is not null,
                displayTarget: FormatDisplayName(containingType, key),
                ctx);

            (int cc, int maxNesting) = MeasureExecutableBody(bodyNode);
            ctx.Members.Add(new CSharpMemberComplexitySnapshot
            {
                ContainingType = containingType,
                MemberKind = CSharpComplexityMemberKind.PropertyAccessor,
                LogicalName = key,
                CanonicalSignatureKey = key,
                ParameterTypes = [],
                CyclomaticComplexity = cc,
                MaxNestingDepth = maxNesting,
                ConstructorParameterCount = null,
                LineNumber = GetLineNumber(ctx.Tree, accessor.Keyword),
                ExemptMetrics = accExempt
            });
        }
    }

    private static void AnalyzeIndexer(
        IndexerDeclarationSyntax indexer,
        string containingType,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        string explicitPrefix = indexer.ExplicitInterfaceSpecifier is not null
            ? $"{NormalizeTypeSyntax(indexer.ExplicitInterfaceSpecifier.Name)}."
            : string.Empty;
        IReadOnlyList<string> paramTypes = ExtractParameterTypes(indexer.ParameterList.Parameters);
        string indexerBase = $"{explicitPrefix}Item[{string.Join(",", paramTypes)}]";

        SyntaxToken idxStop = indexer.AccessorList is not null
            ? indexer.AccessorList.OpenBraceToken
            : (indexer.ExpressionBody is not null ? indexer.ExpressionBody.ArrowToken : indexer.SemicolonToken);

        CodeComplexityMetricFlags idxExempt = inheritedExempt | ExtractDeclarationExemptions(
            indexer,
            indexer.AttributeLists,
            idxStop,
            includeTrailingOnStopToken: indexer.AccessorList is not null,
            displayTarget: FormatDisplayName(containingType, indexerBase),
            ctx);

        if (indexer.ExpressionBody is not null)
        {
            string logicalName = $"{explicitPrefix}Item.get";
            string canonicalKey = $"{indexerBase}.get";
            (int cc, int maxNesting) = MeasureExecutableBody(indexer.ExpressionBody.Expression);
            ctx.Members.Add(new CSharpMemberComplexitySnapshot
            {
                ContainingType = containingType,
                MemberKind = CSharpComplexityMemberKind.IndexerAccessor,
                LogicalName = logicalName,
                CanonicalSignatureKey = canonicalKey,
                ParameterTypes = paramTypes,
                CyclomaticComplexity = cc,
                MaxNestingDepth = maxNesting,
                ConstructorParameterCount = null,
                LineNumber = GetLineNumber(ctx.Tree, indexer.ThisKeyword),
                ExemptMetrics = idxExempt
            });
            return;
        }

        if (indexer.AccessorList is null)
        {
            return;
        }

        foreach (AccessorDeclarationSyntax accessor in indexer.AccessorList.Accessors)
        {
            SyntaxNode? bodyNode = (SyntaxNode?)accessor.Body ?? accessor.ExpressionBody?.Expression;
            if (bodyNode is null)
            {
                continue;
            }

            string accessorKind = accessor.Keyword.ValueText;
            string logicalName = $"{explicitPrefix}Item.{accessorKind}";
            string canonicalKey = $"{indexerBase}.{accessorKind}";
            SyntaxToken accStop = accessor.Body is not null
                ? accessor.Body.OpenBraceToken
                : accessor.ExpressionBody!.ArrowToken;
            CodeComplexityMetricFlags accExempt = idxExempt | ExtractDeclarationExemptions(
                accessor,
                accessor.AttributeLists,
                accStop,
                includeTrailingOnStopToken: accessor.Body is not null,
                displayTarget: FormatDisplayName(containingType, canonicalKey),
                ctx);

            (int cc, int maxNesting) = MeasureExecutableBody(bodyNode);
            ctx.Members.Add(new CSharpMemberComplexitySnapshot
            {
                ContainingType = containingType,
                MemberKind = CSharpComplexityMemberKind.IndexerAccessor,
                LogicalName = logicalName,
                CanonicalSignatureKey = canonicalKey,
                ParameterTypes = paramTypes,
                CyclomaticComplexity = cc,
                MaxNestingDepth = maxNesting,
                ConstructorParameterCount = null,
                LineNumber = GetLineNumber(ctx.Tree, accessor.Keyword),
                ExemptMetrics = accExempt
            });
        }
    }

    private static void AnalyzeOperator(
        OperatorDeclarationSyntax op,
        string containingType,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        SyntaxNode? bodyNode = (SyntaxNode?)op.Body ?? op.ExpressionBody?.Expression;
        if (bodyNode is null)
        {
            return;
        }

        string explicitPrefix = op.ExplicitInterfaceSpecifier is not null
            ? $"{NormalizeTypeSyntax(op.ExplicitInterfaceSpecifier.Name)}."
            : string.Empty;
        string checkedPrefix = op.CheckedKeyword.IsKind(SyntaxKind.CheckedKeyword) ? "checked " : string.Empty;
        string logicalName = $"{explicitPrefix}operator {checkedPrefix}{op.OperatorToken.ValueText}";
        IReadOnlyList<string> paramTypes = ExtractParameterTypes(op.ParameterList.Parameters);
        string canonicalKey = $"{logicalName}({string.Join(",", paramTypes)})";

        SyntaxToken stopBefore = op.Body is not null
            ? op.Body.OpenBraceToken
            : op.ExpressionBody!.ArrowToken;
        CodeComplexityMetricFlags exempt = inheritedExempt | ExtractDeclarationExemptions(
            op,
            op.AttributeLists,
            stopBefore,
            includeTrailingOnStopToken: op.Body is not null,
            displayTarget: FormatDisplayName(containingType, canonicalKey),
            ctx);

        (int cc, int maxNesting) = MeasureExecutableBody(bodyNode);
        ctx.Members.Add(new CSharpMemberComplexitySnapshot
        {
            ContainingType = containingType,
            MemberKind = CSharpComplexityMemberKind.Operator,
            LogicalName = logicalName,
            CanonicalSignatureKey = canonicalKey,
            ParameterTypes = paramTypes,
            CyclomaticComplexity = cc,
            MaxNestingDepth = maxNesting,
            ConstructorParameterCount = null,
            LineNumber = GetLineNumber(ctx.Tree, op.OperatorToken),
            ExemptMetrics = exempt
        });
    }

    private static void AnalyzeConversionOperator(
        ConversionOperatorDeclarationSyntax conv,
        string containingType,
        CodeComplexityMetricFlags inheritedExempt,
        AnalysisContext ctx)
    {
        SyntaxNode? bodyNode = (SyntaxNode?)conv.Body ?? conv.ExpressionBody?.Expression;
        if (bodyNode is null)
        {
            return;
        }

        string explicitPrefix = conv.ExplicitInterfaceSpecifier is not null
            ? $"{NormalizeTypeSyntax(conv.ExplicitInterfaceSpecifier.Name)}."
            : string.Empty;
        string checkedPrefix = conv.CheckedKeyword.IsKind(SyntaxKind.CheckedKeyword) ? "checked " : string.Empty;
        string targetType = NormalizeTypeSyntax(conv.Type);
        string logicalName = $"{explicitPrefix}{conv.ImplicitOrExplicitKeyword.ValueText} operator {checkedPrefix}{targetType}";
        IReadOnlyList<string> paramTypes = ExtractParameterTypes(conv.ParameterList.Parameters);
        string canonicalKey = $"{logicalName}({string.Join(",", paramTypes)})";

        SyntaxToken stopBefore = conv.Body is not null
            ? conv.Body.OpenBraceToken
            : conv.ExpressionBody!.ArrowToken;
        CodeComplexityMetricFlags exempt = inheritedExempt | ExtractDeclarationExemptions(
            conv,
            conv.AttributeLists,
            stopBefore,
            includeTrailingOnStopToken: conv.Body is not null,
            displayTarget: FormatDisplayName(containingType, canonicalKey),
            ctx);

        (int cc, int maxNesting) = MeasureExecutableBody(bodyNode);
        ctx.Members.Add(new CSharpMemberComplexitySnapshot
        {
            ContainingType = containingType,
            MemberKind = CSharpComplexityMemberKind.ConversionOperator,
            LogicalName = logicalName,
            CanonicalSignatureKey = canonicalKey,
            ParameterTypes = paramTypes,
            CyclomaticComplexity = cc,
            MaxNestingDepth = maxNesting,
            ConstructorParameterCount = null,
            LineNumber = GetLineNumber(ctx.Tree, conv.ImplicitOrExplicitKeyword),
            ExemptMetrics = exempt
        });
    }

    private static (int CyclomaticComplexity, int MaxNestingDepth) MeasureExecutableBody(SyntaxNode bodyNode)
    {
        int cc = 1;
        int maxNesting = 0;
        VisitBodyNode(bodyNode, currentDepth: 0, ref cc, ref maxNesting);
        return (cc, maxNesting);
    }

    private static void VisitBodyNode(SyntaxNode node, int currentDepth, ref int cc, ref int maxNesting)
    {
        switch (node)
        {
            // 防御性停止：不跨入意外出现的嵌套类型定义。
            case BaseTypeDeclarationSyntax:
                return;

            // 单表达式 Lambda（如 LINQ 谓词 x => x.A && x.B）不折叠、不累加复杂度；仅折叠语句块 Lambda（Block != null）。
            case LambdaExpressionSyntax lambda:
                if (lambda.Block is not null)
                {
                    VisitBodyNode(lambda.Block, currentDepth, ref cc, ref maxNesting);
                }
                return;

            case AnonymousMethodExpressionSyntax anon:
                if (anon.Block is not null)
                {
                    VisitBodyNode(anon.Block, currentDepth, ref cc, ref maxNesting);
                }
                return;

            // 局部函数显式折叠计入宿主方法。
            case LocalFunctionStatementSyntax localFunc:
                if (localFunc.Body is not null)
                {
                    VisitBodyNode(localFunc.Body, currentDepth, ref cc, ref maxNesting);
                }
                else if (localFunc.ExpressionBody is not null)
                {
                    VisitBodyNode(localFunc.ExpressionBody.Expression, currentDepth, ref cc, ref maxNesting);
                }
                return;

            // if / else if：else if 链展平不累加嵌套深度，但每个 if/else if 仍为圈复杂度 +1。
            case IfStatementSyntax ifStmt:
            {
                cc++;
                int ifDepth = currentDepth + 1;
                if (ifDepth > maxNesting)
                {
                    maxNesting = ifDepth;
                }

                VisitBodyNode(ifStmt.Condition, ifDepth, ref cc, ref maxNesting);
                VisitBodyNode(ifStmt.Statement, ifDepth, ref cc, ref maxNesting);

                if (ifStmt.Else is not null)
                {
                    if (ifStmt.Else.Statement is IfStatementSyntax elseIfStmt)
                    {
                        // else if 展平：传入 currentDepth，使下一环 ifDepth 与当前 if 同级。
                        VisitBodyNode(elseIfStmt, currentDepth, ref cc, ref maxNesting);
                    }
                    else
                    {
                        VisitBodyNode(ifStmt.Else.Statement, ifDepth, ref cc, ref maxNesting);
                    }
                }
                return;
            }

            case ForStatementSyntax forStmt:
            {
                cc++;
                int nextDepth = currentDepth + 1;
                if (nextDepth > maxNesting)
                {
                    maxNesting = nextDepth;
                }

                if (forStmt.Declaration is not null)
                {
                    VisitBodyNode(forStmt.Declaration, nextDepth, ref cc, ref maxNesting);
                }
                foreach (ExpressionSyntax init in forStmt.Initializers)
                {
                    VisitBodyNode(init, nextDepth, ref cc, ref maxNesting);
                }
                if (forStmt.Condition is not null)
                {
                    VisitBodyNode(forStmt.Condition, nextDepth, ref cc, ref maxNesting);
                }
                foreach (ExpressionSyntax inc in forStmt.Incrementors)
                {
                    VisitBodyNode(inc, nextDepth, ref cc, ref maxNesting);
                }
                VisitBodyNode(forStmt.Statement, nextDepth, ref cc, ref maxNesting);
                return;
            }

            case CommonForEachStatementSyntax forEachStmt:
            {
                cc++;
                int nextDepth = currentDepth + 1;
                if (nextDepth > maxNesting)
                {
                    maxNesting = nextDepth;
                }

                VisitBodyNode(forEachStmt.Expression, nextDepth, ref cc, ref maxNesting);
                VisitBodyNode(forEachStmt.Statement, nextDepth, ref cc, ref maxNesting);
                return;
            }

            case WhileStatementSyntax whileStmt:
            {
                cc++;
                int nextDepth = currentDepth + 1;
                if (nextDepth > maxNesting)
                {
                    maxNesting = nextDepth;
                }

                VisitBodyNode(whileStmt.Condition, nextDepth, ref cc, ref maxNesting);
                VisitBodyNode(whileStmt.Statement, nextDepth, ref cc, ref maxNesting);
                return;
            }

            case DoStatementSyntax doStmt:
            {
                cc++;
                int nextDepth = currentDepth + 1;
                if (nextDepth > maxNesting)
                {
                    maxNesting = nextDepth;
                }

                VisitBodyNode(doStmt.Statement, nextDepth, ref cc, ref maxNesting);
                VisitBodyNode(doStmt.Condition, nextDepth, ref cc, ref maxNesting);
                return;
            }

            case SwitchStatementSyntax switchStmt:
            {
                int nextDepth = currentDepth + 1;
                if (nextDepth > maxNesting)
                {
                    maxNesting = nextDepth;
                }

                VisitBodyNode(switchStmt.Expression, nextDepth, ref cc, ref maxNesting);
                foreach (SwitchSectionSyntax section in switchStmt.Sections)
                {
                    VisitBodyNode(section, nextDepth, ref cc, ref maxNesting);
                }
                return;
            }

            // try / catch / finally 同级控制流嵌套（不因 AST 父子关系双重叠加）。
            case TryStatementSyntax tryStmt:
            {
                int nextDepth = currentDepth + 1;
                if (nextDepth > maxNesting)
                {
                    maxNesting = nextDepth;
                }

                VisitBodyNode(tryStmt.Block, nextDepth, ref cc, ref maxNesting);
                foreach (CatchClauseSyntax catchClause in tryStmt.Catches)
                {
                    cc++;
                    if (catchClause.Filter is not null)
                    {
                        cc++; // catch (...) when (...)
                        VisitBodyNode(catchClause.Filter.FilterExpression, nextDepth, ref cc, ref maxNesting);
                    }
                    VisitBodyNode(catchClause.Block, nextDepth, ref cc, ref maxNesting);
                }
                if (tryStmt.Finally is not null)
                {
                    VisitBodyNode(tryStmt.Finally.Block, nextDepth, ref cc, ref maxNesting);
                }
                return;
            }

            case LockStatementSyntax lockStmt:
            {
                int nextDepth = currentDepth + 1;
                if (nextDepth > maxNesting)
                {
                    maxNesting = nextDepth;
                }

                VisitBodyNode(lockStmt.Expression, nextDepth, ref cc, ref maxNesting);
                VisitBodyNode(lockStmt.Statement, nextDepth, ref cc, ref maxNesting);
                return;
            }

            // 块体 using 计入嵌套深度；C# 8 `using var` 为 LocalDeclarationStatementSyntax，不经过此分支，天然不计嵌套。
            case UsingStatementSyntax usingStmt:
            {
                int nextDepth = currentDepth + 1;
                if (nextDepth > maxNesting)
                {
                    maxNesting = nextDepth;
                }

                if (usingStmt.Declaration is not null)
                {
                    VisitBodyNode(usingStmt.Declaration, nextDepth, ref cc, ref maxNesting);
                }
                if (usingStmt.Expression is not null)
                {
                    VisitBodyNode(usingStmt.Expression, nextDepth, ref cc, ref maxNesting);
                }
                VisitBodyNode(usingStmt.Statement, nextDepth, ref cc, ref maxNesting);
                return;
            }

            case CaseSwitchLabelSyntax:
                cc++;
                break;

            case CasePatternSwitchLabelSyntax:
                cc++;
                break;

            case SwitchExpressionArmSyntax arm:
                if (arm.Pattern is not DiscardPatternSyntax)
                {
                    cc++;
                }
                break;

            case WhenClauseSyntax:
                cc++;
                break;

            case ConditionalExpressionSyntax:
                cc++;
                break;

            case BinaryExpressionSyntax bin when bin.Kind() is SyntaxKind.LogicalAndExpression
                or SyntaxKind.LogicalOrExpression
                or SyntaxKind.CoalesceExpression:
                cc++;
                break;

            case AssignmentExpressionSyntax assign when assign.IsKind(SyntaxKind.CoalesceAssignmentExpression):
                cc++;
                break;
        }

        foreach (SyntaxNode child in node.ChildNodes())
        {
            VisitBodyNode(child, currentDepth, ref cc, ref maxNesting);
        }
    }

    private static CodeComplexityMetricFlags ExtractFileLevelExemptions(
        CompilationUnitSyntax root,
        SyntaxTree tree,
        string filePath,
        bool requireExemptionReason,
        List<string> warnings,
        HashSet<string> warningDedup)
    {
        CodeComplexityMetricFlags flags = CodeComplexityMetricFlags.None;
        foreach (AttributeListSyntax attrList in root.AttributeLists)
        {
            foreach (AttributeSyntax attr in attrList.Attributes)
            {
                flags |= TryEvaluateExemptAttribute(
                    attr,
                    tree,
                    filePath,
                    displayTarget: "<assembly>",
                    requireExemptionReason,
                    warnings,
                    warningDedup);
            }
        }

        return flags;
    }

    private static CodeComplexityMetricFlags ExtractDeclarationExemptions(
        SyntaxNode declaration,
        SyntaxList<AttributeListSyntax> attributeLists,
        SyntaxToken stopBeforeToken,
        bool includeTrailingOnStopToken,
        string displayTarget,
        AnalysisContext ctx)
    {
        CodeComplexityMetricFlags flags = CodeComplexityMetricFlags.None;

        // 1) [CodeHealthExempt] / [CodeHealthExemptAttribute] 纯语法名匹配
        foreach (AttributeListSyntax attrList in attributeLists)
        {
            foreach (AttributeSyntax attr in attrList.Attributes)
            {
                flags |= TryEvaluateExemptAttribute(
                    attr,
                    ctx.Tree,
                    ctx.FilePath,
                    displayTarget,
                    ctx.RequireExemptionReason,
                    ctx.Warnings,
                    ctx.WarningDedup);
            }
        }

        // 2) // code-health-ignore: <原因> 及 // code-health-ignore(cc,nesting,ctor-params): <原因>
        foreach (SyntaxTrivia trivia in EnumerateHeaderCommentTrivia(declaration, stopBeforeToken, includeTrailingOnStopToken))
        {
            flags |= TryEvaluateIgnoreComment(
                trivia,
                ctx.Tree,
                ctx.FilePath,
                displayTarget,
                ctx.RequireExemptionReason,
                ctx.Warnings,
                ctx.WarningDedup);
        }

        return flags;
    }

    private static IEnumerable<SyntaxTrivia> EnumerateHeaderCommentTrivia(
        SyntaxNode declaration,
        SyntaxToken stopBeforeToken,
        bool includeTrailingOnStopToken)
    {
        int stopPos = stopBeforeToken.RawKind != 0 ? stopBeforeToken.SpanStart : declaration.Span.End;
        foreach (SyntaxToken token in declaration.DescendantTokens())
        {
            if (token.SpanStart > stopPos)
            {
                break;
            }

            bool isStopToken = stopBeforeToken.RawKind != 0 && token == stopBeforeToken;

            foreach (SyntaxTrivia t in token.LeadingTrivia)
            {
                if (t.IsKind(SyntaxKind.SingleLineCommentTrivia))
                {
                    yield return t;
                }
            }

            if (!isStopToken || includeTrailingOnStopToken)
            {
                foreach (SyntaxTrivia t in token.TrailingTrivia)
                {
                    if (t.IsKind(SyntaxKind.SingleLineCommentTrivia))
                    {
                        yield return t;
                    }
                }
            }

            if (isStopToken)
            {
                break;
            }
        }
    }

    private static CodeComplexityMetricFlags TryEvaluateExemptAttribute(
        AttributeSyntax attr,
        SyntaxTree tree,
        string filePath,
        string displayTarget,
        bool requireExemptionReason,
        List<string> warnings,
        HashSet<string> warningDedup)
    {
        string? simpleName = ExtractRightmostIdentifier(attr.Name);
        if (!string.Equals(simpleName, "CodeHealthExempt", StringComparison.Ordinal) &&
            !string.Equals(simpleName, "CodeHealthExemptAttribute", StringComparison.Ordinal))
        {
            return CodeComplexityMetricFlags.None;
        }

        string? reason = null;
        string? rawDimensions = null;
        if (attr.ArgumentList is not null)
        {
            for (int i = 0; i < attr.ArgumentList.Arguments.Count; i++)
            {
                AttributeArgumentSyntax arg = attr.ArgumentList.Arguments[i];
                string? argName = arg.NameEquals?.Name.Identifier.ValueText
                    ?? arg.NameColon?.Name.Identifier.ValueText;
                string? litValue = TryExtractStringLiteral(arg.Expression);

                if (string.Equals(argName, "Reason", StringComparison.OrdinalIgnoreCase) ||
                    (argName is null && i == 0))
                {
                    reason = litValue;
                }
                else if (string.Equals(argName, "Metrics", StringComparison.OrdinalIgnoreCase) ||
                         string.Equals(argName, "Dimensions", StringComparison.OrdinalIgnoreCase))
                {
                    rawDimensions = litValue;
                }
            }
        }

        int line = GetLineNumber(tree, attr);
        if (requireExemptionReason && string.IsNullOrWhiteSpace(reason))
        {
            AddWarningOnce(
                warnings,
                warningDedup,
                $"{FormatLocation(filePath, line)} ({displayTarget}): [CodeHealthExempt] 缺少豁免原因，已忽略该豁免（requireExemptionReason=true）。");
            return CodeComplexityMetricFlags.None;
        }

        if (string.IsNullOrWhiteSpace(rawDimensions))
        {
            return CodeComplexityMetricFlags.All;
        }

        CodeComplexityMetricFlags parsed = ParseDimensionList(rawDimensions, out List<string> unknown);
        if (unknown.Count > 0)
        {
            AddWarningOnce(
                warnings,
                warningDedup,
                $"{FormatLocation(filePath, line)} ({displayTarget}): [CodeHealthExempt] 包含未识别的复杂度维度：{string.Join(", ", unknown)}。");
        }

        return parsed;
    }

    private static CodeComplexityMetricFlags TryEvaluateIgnoreComment(
        SyntaxTrivia trivia,
        SyntaxTree tree,
        string filePath,
        string displayTarget,
        bool requireExemptionReason,
        List<string> warnings,
        HashSet<string> warningDedup)
    {
        Match match = IgnoreCommentRegex().Match(trivia.ToString());
        if (!match.Success)
        {
            return CodeComplexityMetricFlags.None;
        }

        int line = GetLineNumber(tree, trivia);
        Group dimsGroup = match.Groups["dims"];
        Group reasonGroup = match.Groups["reason"];
        string reason = reasonGroup.Success ? reasonGroup.Value.Trim() : string.Empty;

        if (requireExemptionReason && string.IsNullOrWhiteSpace(reason))
        {
            AddWarningOnce(
                warnings,
                warningDedup,
                $"{FormatLocation(filePath, line)} ({displayTarget}): code-health-ignore 缺少豁免原因，已忽略该豁免（requireExemptionReason=true）。");
            return CodeComplexityMetricFlags.None;
        }

        if (!dimsGroup.Success)
        {
            return CodeComplexityMetricFlags.All;
        }

        string rawDims = dimsGroup.Value.Trim();
        if (string.IsNullOrEmpty(rawDims))
        {
            AddWarningOnce(
                warnings,
                warningDedup,
                $"{FormatLocation(filePath, line)} ({displayTarget}): code-health-ignore() 维度列表为空，已忽略该豁免。");
            return CodeComplexityMetricFlags.None;
        }

        CodeComplexityMetricFlags flags = ParseDimensionList(rawDims, out List<string> unknown);
        if (unknown.Count > 0)
        {
            AddWarningOnce(
                warnings,
                warningDedup,
                $"{FormatLocation(filePath, line)} ({displayTarget}): code-health-ignore 包含未识别的复杂度维度：{string.Join(", ", unknown)}。");
        }

        return flags;
    }

    private static CodeComplexityMetricFlags ParseDimensionList(string rawDims, out List<string> unknownTokens)
    {
        CodeComplexityMetricFlags flags = CodeComplexityMetricFlags.None;
        unknownTokens = [];
        foreach (string part in rawDims.Split(',', StringSplitOptions.RemoveEmptyEntries))
        {
            string token = part.Trim().ToLowerInvariant();
            switch (token)
            {
                case "cc":
                case "cyclomatic":
                case "cyclomatic_complexity":
                case "cyclomatic-complexity":
                    flags |= CodeComplexityMetricFlags.CyclomaticComplexity;
                    break;
                case "nesting":
                case "nesting_depth":
                case "nesting-depth":
                case "depth":
                    flags |= CodeComplexityMetricFlags.NestingDepth;
                    break;
                case "ctor-params":
                case "ctor_params":
                case "constructor-parameters":
                case "constructor_parameters":
                case "ctor":
                    flags |= CodeComplexityMetricFlags.ConstructorParameters;
                    break;
                case "all":
                case "*":
                    flags |= CodeComplexityMetricFlags.All;
                    break;
                default:
                    if (!string.IsNullOrEmpty(token))
                    {
                        unknownTokens.Add(part.Trim());
                    }
                    break;
            }
        }

        return flags;
    }

    private static string? ExtractRightmostIdentifier(NameSyntax name)
    {
        return name switch
        {
            IdentifierNameSyntax id => id.Identifier.ValueText,
            QualifiedNameSyntax q => q.Right.Identifier.ValueText,
            AliasQualifiedNameSyntax a => a.Name.Identifier.ValueText,
            GenericNameSyntax g => g.Identifier.ValueText,
            _ => null
        };
    }

    private static string? TryExtractStringLiteral(ExpressionSyntax expr)
    {
        switch (expr)
        {
            case LiteralExpressionSyntax lit when lit.IsKind(SyntaxKind.StringLiteralExpression):
                return lit.Token.ValueText;
            case BinaryExpressionSyntax bin when bin.IsKind(SyntaxKind.AddExpression):
                string? left = TryExtractStringLiteral(bin.Left);
                string? right = TryExtractStringLiteral(bin.Right);
                return left is not null && right is not null ? left + right : null;
            case ParenthesizedExpressionSyntax paren:
                return TryExtractStringLiteral(paren.Expression);
            default:
                return null;
        }
    }

    private static IReadOnlyList<string> ExtractParameterTypes(SeparatedSyntaxList<ParameterSyntax> parameters)
    {
        if (parameters.Count == 0)
        {
            return [];
        }

        string[] result = new string[parameters.Count];
        for (int i = 0; i < parameters.Count; i++)
        {
            ParameterSyntax p = parameters[i];
            string refPrefix = ExtractParameterRefModifier(p.Modifiers);
            string typeText = p.Type is not null ? NormalizeTypeSyntax(p.Type) : "var";
            result[i] = string.IsNullOrEmpty(refPrefix) ? typeText : $"{refPrefix} {typeText}";
        }

        return result;
    }

    private static string ExtractParameterRefModifier(SyntaxTokenList modifiers)
    {
        foreach (SyntaxToken m in modifiers)
        {
            if (m.Kind() is SyntaxKind.RefKeyword or SyntaxKind.OutKeyword or SyntaxKind.InKeyword)
            {
                return m.ValueText;
            }
        }

        return string.Empty;
    }

    private static string NormalizeTypeSyntax(SyntaxNode typeSyntax)
    {
        StringBuilder sb = new();
        SyntaxToken prev = default;
        foreach (SyntaxToken token in typeSyntax.DescendantTokens())
        {
            if (token.IsMissing)
            {
                continue;
            }

            if (sb.Length > 0 && NeedsSpaceBetweenTokens(prev, token))
            {
                sb.Append(' ');
            }

            sb.Append(token.Text);
            prev = token;
        }

        return sb.ToString();
    }

    private static bool NeedsSpaceBetweenTokens(SyntaxToken prev, SyntaxToken curr)
    {
        bool prevWord = IsWordLikeToken(prev);
        bool currWord = IsWordLikeToken(curr);
        return prevWord && currWord;
    }

    private static bool IsWordLikeToken(SyntaxToken token)
    {
        string text = token.Text;
        if (string.IsNullOrEmpty(text))
        {
            return false;
        }

        char first = text[0];
        return char.IsLetterOrDigit(first) || first == '_' || first == '@';
    }

    private static string FormatTypeNameWithArity(string identifier, TypeParameterListSyntax? typeParams)
    {
        return typeParams is { Parameters.Count: > 0 }
            ? $"{identifier}`{typeParams.Parameters.Count}"
            : identifier;
    }

    private static string BuildContainingTypeName(List<string> namespaceStack, List<string> typeStack)
    {
        if (typeStack.Count == 0)
        {
            return namespaceStack.Count == 0 ? "<global>" : string.Join(".", namespaceStack);
        }

        string typeChain = string.Join("+", typeStack);
        return namespaceStack.Count == 0
            ? typeChain
            : $"{string.Join(".", namespaceStack)}.{typeChain}";
    }

    private static string FormatDisplayName(string containingType, string memberKey)
    {
        if (string.Equals(containingType, "<global>", StringComparison.Ordinal))
        {
            return memberKey;
        }

        return memberKey.StartsWith('.')
            ? $"{containingType}{memberKey}"
            : $"{containingType}.{memberKey}";
    }

    private static string FormatLocation(string filePath, int line)
        => string.IsNullOrEmpty(filePath) ? $"L{line}" : $"{filePath}:{line}";

    private static int GetLineNumber(SyntaxTree tree, SyntaxToken token)
        => tree.GetLineSpan(token.Span).StartLinePosition.Line + 1;

    private static int GetLineNumber(SyntaxTree tree, SyntaxNode node)
        => tree.GetLineSpan(node.Span).StartLinePosition.Line + 1;

    private static int GetLineNumber(SyntaxTree tree, SyntaxTrivia trivia)
        => tree.GetLineSpan(trivia.Span).StartLinePosition.Line + 1;

    private static void AddWarningOnce(List<string> warnings, HashSet<string> dedup, string message)
    {
        if (dedup.Add(message))
        {
            warnings.Add(message);
        }
    }

    [GeneratedRegex(@"^\s*//\s*code-health-ignore(?:\s*\((?<dims>[^)]*)\))?(?:\s*:\s*(?<reason>.*))?$", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex IgnoreCommentRegex();

    private sealed class AnalysisContext(
        SyntaxTree tree,
        string filePath,
        bool excludePositionalRecords,
        bool requireExemptionReason,
        List<CSharpMemberComplexitySnapshot> members,
        List<string> warnings,
        HashSet<string> warningDedup)
    {
        public SyntaxTree Tree { get; } = tree;
        public string FilePath { get; } = filePath;
        public bool ExcludePositionalRecords { get; } = excludePositionalRecords;
        public bool RequireExemptionReason { get; } = requireExemptionReason;
        public List<CSharpMemberComplexitySnapshot> Members { get; } = members;
        public List<string> Warnings { get; } = warnings;
        public HashSet<string> WarningDedup { get; } = warningDedup;
    }
}
