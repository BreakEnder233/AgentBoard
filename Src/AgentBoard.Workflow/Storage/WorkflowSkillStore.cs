using System.Reflection;
using System.Text;
using AgentBoard.Workflow.Dsl;
using YamlDotNet.Core;
using YamlDotNet.Core.Events;
using YamlDotNet.Serialization;
using YamlDotNet.Serialization.NamingConventions;

namespace AgentBoard.Workflow.Storage;

public enum WorkflowSkillLayer
{
    Builtin = 0,
    User = 1,
    Global = 2,
    Repo = 3
}

public sealed record WorkflowSkillDocument(
    string CanonicalRef,
    string BareId,
    WorkflowSkillLayer Layer,
    string DiscoverySource,
    string Name,
    string Description,
    IReadOnlyList<string> Tags,
    string Content,
    string RawContent,
    string ContentSha256,
    int ByteLength,
    bool IsReadOnly,
    string? FilePath = null);

public sealed record WorkflowSkillSummary(
    string CanonicalRef,
    string BareId,
    WorkflowSkillLayer Layer,
    string DiscoverySource,
    string Name,
    string Description,
    IReadOnlyList<string> Tags,
    string ContentSha256,
    int ByteLength,
    bool IsReadOnly,
    string? ShadowedBy = null,
    string? FilePath = null);

public sealed record WorkflowSkillResolveResult(
    bool Succeeded,
    WorkflowSkillDocument? Skill,
    WorkflowDiagnostic? Error);

public interface IWorkflowSkillResolver
{
    WorkflowSkillResolveResult ResolveSkill(string skillRef);
}

/// <summary>
/// 跨 Harness 统一 Skill 发现与字面量冻结存储：
/// 解析优先级（高 → 低，显式支持 repo: / global: / user: / builtin: 前缀）：
/// 1) repo:.agentboard/skills/&lt;id&gt;/SKILL.md
/// 2) 仓库内第三方只读发现：&lt;repo&gt;/.agents/skills/&lt;id&gt;/SKILL.md、&lt;repo&gt;/.claude/skills/&lt;id&gt;/SKILL.md
/// 3) global:~/.agentboard/skills/&lt;id&gt;/SKILL.md
/// 4) 用户主目录第三方只读发现：~/.agents/skills/&lt;id&gt;/SKILL.md、~/.gemini/config/skills/&lt;id&gt;/SKILL.md、~/.claude/skills/&lt;id&gt;/SKILL.md
/// 5) builtin:* 嵌入式只读内置技能
///
/// 硬边界：
/// - 仅承载领域知识 Markdown（严禁篡改 model/workspace/exitConditions）；
/// - 严格字面量冻结（绝不进行 {{...}} 模板展开）；
/// - 单 Skill ≤ 32 KB；严格沙箱与防符号链接逃逸校验。
/// </summary>
public sealed class WorkflowSkillStore : IWorkflowSkillResolver
{
    public const string SkillFileName = "SKILL.md";
    public const string RepoAgentBoardSkillsRelativeDir = ".agentboard/skills";
    public const string RepoAgentsSkillsRelativeDir = ".agents/skills";
    public const string RepoClaudeSkillsRelativeDir = ".claude/skills";

    private static readonly IDeserializer FrontmatterDeserializer = new DeserializerBuilder()
        .WithNamingConvention(CamelCaseNamingConvention.Instance)
        .IgnoreUnmatchedProperties()
        .Build();

    private readonly string _globalSkillsRoot;
    private readonly string? _repoRoot;
    private readonly string _userProfileRoot;
    private readonly bool _builtinOnly;
    private readonly Dictionary<string, WorkflowSkillDocument> _builtins;

    public static WorkflowSkillStore BuiltinOnly { get; } = new(builtinOnly: true);

    private WorkflowSkillStore(bool builtinOnly)
    {
        _builtinOnly = builtinOnly;
        _userProfileRoot = string.Empty;
        _globalSkillsRoot = string.Empty;
        _repoRoot = null;
        _builtins = new Dictionary<string, WorkflowSkillDocument>(StringComparer.OrdinalIgnoreCase);
        LoadEmbeddedBuiltins();
    }

    public WorkflowSkillStore(
        string? globalSkillsRoot = null,
        string? repoRoot = null,
        string? userProfileRoot = null,
        IReadOnlyDictionary<string, string>? customBuiltinsOverride = null)
    {
        _userProfileRoot = string.IsNullOrWhiteSpace(userProfileRoot)
            ? Environment.GetFolderPath(Environment.SpecialFolder.UserProfile)
            : Path.GetFullPath(userProfileRoot);

        _globalSkillsRoot = string.IsNullOrWhiteSpace(globalSkillsRoot)
            ? Path.Combine(_userProfileRoot, ".agentboard", "skills")
            : Path.GetFullPath(globalSkillsRoot);

        _repoRoot = string.IsNullOrWhiteSpace(repoRoot)
            ? null
            : Path.GetFullPath(repoRoot);

        _builtins = new Dictionary<string, WorkflowSkillDocument>(StringComparer.OrdinalIgnoreCase);
        if (customBuiltinsOverride is not null)
        {
            foreach ((string id, string raw) in customBuiltinsOverride)
            {
                string bareId = id.Trim();
                if (!WorkflowLimits.IsValidBareSkillId(bareId))
                {
                    continue;
                }

                if (TryBuildSkillDocument(
                    bareId,
                    WorkflowSkillLayer.Builtin,
                    discoverySource: "builtin",
                    rawContent: raw,
                    isReadOnly: true,
                    filePath: null,
                    out WorkflowSkillDocument? doc,
                    out _) && doc is not null)
                {
                    _builtins[bareId] = doc;
                }
            }
        }
        else
        {
            LoadEmbeddedBuiltins();
        }
    }

    public string GlobalSkillsRoot => _globalSkillsRoot;
    public string? RepoSkillsRoot => _repoRoot is null ? null : Path.Combine(_repoRoot, ".agentboard", "skills");
    public string UserProfileRoot => _userProfileRoot;

    public static bool TryParseSkillRef(
        string skillRef,
        out WorkflowSkillLayer? explicitLayer,
        out string bareId,
        out string? error)
    {
        explicitLayer = null;
        bareId = string.Empty;
        error = null;

        if (string.IsNullOrWhiteSpace(skillRef))
        {
            error = "Skill 引用不能为空。";
            return false;
        }

        string trimmed = skillRef.Trim();
        int colon = trimmed.IndexOf(':');
        if (colon >= 0)
        {
            string prefix = trimmed[..colon].Trim().ToLowerInvariant();
            bareId = trimmed[(colon + 1)..].Trim();
            switch (prefix)
            {
                case "repo":
                    explicitLayer = WorkflowSkillLayer.Repo;
                    break;
                case "global":
                    explicitLayer = WorkflowSkillLayer.Global;
                    break;
                case "user":
                    explicitLayer = WorkflowSkillLayer.User;
                    break;
                case "builtin":
                    explicitLayer = WorkflowSkillLayer.Builtin;
                    break;
                default:
                    error = $"无效的 Skill 层级前缀 '{prefix}:'，仅支持 repo: / global: / user: / builtin:。";
                    return false;
            }
        }
        else
        {
            bareId = trimmed;
        }

        if (!WorkflowLimits.IsValidBareSkillId(bareId))
        {
            error = $"Skill ID '{bareId}' 不符合白名单规则（仅允许字母/数字/点/连字符/下划线，长度 1..96，禁止 '..' 与路径分隔符）。";
            return false;
        }

        return true;
    }

    public WorkflowSkillResolveResult ResolveSkill(string skillRef)
    {
        if (!TryParseSkillRef(skillRef, out WorkflowSkillLayer? explicitLayer, out string bareId, out string? parseError))
        {
            return new WorkflowSkillResolveResult(
                false,
                null,
                new WorkflowDiagnostic("INVALID_SKILL_REF", parseError ?? $"无效的 Skill 引用 '{skillRef}'。"));
        }

        IReadOnlyList<SkillSearchRoot> roots = BuildSearchRoots(explicitLayer);
        foreach (SkillSearchRoot root in roots)
        {
            if (root.IsBuiltin)
            {
                if (_builtins.TryGetValue(bareId, out WorkflowSkillDocument? builtinDoc))
                {
                    return new WorkflowSkillResolveResult(true, builtinDoc, null);
                }

                continue;
            }

            if (string.IsNullOrWhiteSpace(root.RootDirectory))
            {
                continue;
            }

            SkillLoadAttempt attempt = TryLoadFromDiskRoot(root, bareId);
            if (attempt.Found && attempt.Document is not null)
            {
                return new WorkflowSkillResolveResult(true, attempt.Document, null);
            }

            if (attempt.Error is not null)
            {
                // 命中沙箱逃逸、超 32KB 上限或恶意 Frontmatter 等硬错误时立即中止，绝不静默降级至低优先级源！
                return new WorkflowSkillResolveResult(false, null, attempt.Error);
            }
        }

        return new WorkflowSkillResolveResult(
            false,
            null,
            new WorkflowDiagnostic("SKILL_NOT_FOUND", $"未找到 Skill '{skillRef}'。"));
    }

    public bool TryGet(string skillRef, out WorkflowSkillDocument? skill, out string? error)
    {
        WorkflowSkillResolveResult result = ResolveSkill(skillRef);
        skill = result.Skill;
        error = result.Error?.Message;
        return result.Succeeded;
    }

    public IReadOnlyList<WorkflowSkillSummary> List(
        WorkflowSkillLayer? layerFilter = null,
        bool includeShadowed = false,
        string? tagFilter = null)
    {
        string? normalizedTag = string.IsNullOrWhiteSpace(tagFilter) ? null : tagFilter.Trim();
        IReadOnlyList<SkillSearchRoot> allRoots = BuildSearchRoots(explicitLayer: null);

        // Track the highest-priority winner for each bareId across all 5 tiers
        Dictionary<string, WorkflowSkillDocument> winnersByBareId = new(StringComparer.OrdinalIgnoreCase);
        List<(SkillSearchRoot Root, WorkflowSkillDocument Doc)> discovered = [];

        foreach (SkillSearchRoot root in allRoots)
        {
            if (root.IsBuiltin)
            {
                foreach (WorkflowSkillDocument builtinDoc in _builtins.Values.OrderBy(d => d.BareId, StringComparer.OrdinalIgnoreCase))
                {
                    discovered.Add((root, builtinDoc));
                    winnersByBareId.TryAdd(builtinDoc.BareId, builtinDoc);
                }
                continue;
            }

            if (string.IsNullOrWhiteSpace(root.RootDirectory) || !Directory.Exists(root.RootDirectory))
            {
                continue;
            }

            foreach (WorkflowSkillDocument diskDoc in EnumerateDiskRoot(root))
            {
                discovered.Add((root, diskDoc));
                winnersByBareId.TryAdd(diskDoc.BareId, diskDoc);
            }
        }

        List<WorkflowSkillSummary> results = [];
        HashSet<string> emittedWinners = new(StringComparer.OrdinalIgnoreCase);

        foreach ((SkillSearchRoot root, WorkflowSkillDocument doc) in discovered)
        {
            if (layerFilter.HasValue && doc.Layer != layerFilter.Value)
            {
                continue;
            }

            if (normalizedTag is not null && !doc.Tags.Any(t => string.Equals(t, normalizedTag, StringComparison.OrdinalIgnoreCase)))
            {
                continue;
            }

            WorkflowSkillDocument winner = winnersByBareId[doc.BareId];
            bool isWinner = ReferenceEquals(winner, doc);
            string? shadowedBy = isWinner
                ? null
                : $"{winner.CanonicalRef} ({winner.DiscoverySource})";

            if (!includeShadowed && !isWinner && !layerFilter.HasValue)
            {
                continue;
            }

            if (!includeShadowed && layerFilter.HasValue)
            {
                // When filtering by a single layer (e.g. repo or user), still avoid emitting duplicate bareIds within the same layer
                string layerKey = $"{doc.Layer}:{doc.BareId}";
                if (!emittedWinners.Add(layerKey))
                {
                    continue;
                }
            }

            results.Add(new WorkflowSkillSummary(
                doc.CanonicalRef,
                doc.BareId,
                doc.Layer,
                doc.DiscoverySource,
                doc.Name,
                doc.Description,
                doc.Tags,
                doc.ContentSha256,
                doc.ByteLength,
                doc.IsReadOnly,
                shadowedBy,
                doc.FilePath));
        }

        return results;
    }

    private IReadOnlyList<SkillSearchRoot> BuildSearchRoots(WorkflowSkillLayer? explicitLayer)
    {
        List<SkillSearchRoot> roots = [];

        if (_builtinOnly)
        {
            if (!explicitLayer.HasValue || explicitLayer.Value == WorkflowSkillLayer.Builtin)
            {
                roots.Add(new SkillSearchRoot(
                    WorkflowSkillLayer.Builtin,
                    "builtin",
                    RootDirectory: null,
                    IsReadOnly: true,
                    IsBuiltin: true));
            }

            return roots;
        }

        if (!explicitLayer.HasValue || explicitLayer.Value == WorkflowSkillLayer.Repo)
        {
            if (!string.IsNullOrWhiteSpace(_repoRoot))
            {
                // Tier 1: repo:.agentboard/skills/<id>/SKILL.md
                roots.Add(new SkillSearchRoot(
                    WorkflowSkillLayer.Repo,
                    "repo:.agentboard/skills",
                    Path.Combine(_repoRoot, ".agentboard", "skills"),
                    IsReadOnly: false,
                    IsBuiltin: false));

                // Tier 2: 仓库内第三方只读发现 (.agents/skills, .claude/skills)
                roots.Add(new SkillSearchRoot(
                    WorkflowSkillLayer.Repo,
                    "repo:.agents/skills",
                    Path.Combine(_repoRoot, ".agents", "skills"),
                    IsReadOnly: true,
                    IsBuiltin: false));

                roots.Add(new SkillSearchRoot(
                    WorkflowSkillLayer.Repo,
                    "repo:.claude/skills",
                    Path.Combine(_repoRoot, ".claude", "skills"),
                    IsReadOnly: true,
                    IsBuiltin: false));
            }
        }

        if (!explicitLayer.HasValue || explicitLayer.Value == WorkflowSkillLayer.Global)
        {
            // Tier 3: global:~/.agentboard/skills/<id>/SKILL.md
            roots.Add(new SkillSearchRoot(
                WorkflowSkillLayer.Global,
                "global:.agentboard/skills",
                _globalSkillsRoot,
                IsReadOnly: false,
                IsBuiltin: false));
        }

        if (!explicitLayer.HasValue || explicitLayer.Value == WorkflowSkillLayer.User)
        {
            // Tier 4: 用户主目录第三方只读发现 (~/.agents/skills, ~/.gemini/config/skills, ~/.claude/skills)
            roots.Add(new SkillSearchRoot(
                WorkflowSkillLayer.User,
                "user:.agents/skills",
                Path.Combine(_userProfileRoot, ".agents", "skills"),
                IsReadOnly: true,
                IsBuiltin: false));

            roots.Add(new SkillSearchRoot(
                WorkflowSkillLayer.User,
                "user:.gemini/config/skills",
                Path.Combine(_userProfileRoot, ".gemini", "config", "skills"),
                IsReadOnly: true,
                IsBuiltin: false));

            roots.Add(new SkillSearchRoot(
                WorkflowSkillLayer.User,
                "user:.claude/skills",
                Path.Combine(_userProfileRoot, ".claude", "skills"),
                IsReadOnly: true,
                IsBuiltin: false));
        }

        if (!explicitLayer.HasValue || explicitLayer.Value == WorkflowSkillLayer.Builtin)
        {
            // Tier 5: builtin:* 嵌入资源内置技能
            roots.Add(new SkillSearchRoot(
                WorkflowSkillLayer.Builtin,
                "builtin",
                RootDirectory: null,
                IsReadOnly: true,
                IsBuiltin: true));
        }

        return roots;
    }

    private SkillLoadAttempt TryLoadFromDiskRoot(SkillSearchRoot root, string bareId)
    {
        if (string.IsNullOrWhiteSpace(root.RootDirectory))
        {
            return SkillLoadAttempt.NotFound();
        }

        // For repository-scoped discovery roots (.agentboard/skills, .agents/skills, .claude/skills),
        // enforce that the discovery root itself and its parent segments do not escape _repoRoot via symlink/junction.
        if (root.Layer == WorkflowSkillLayer.Repo && !string.IsNullOrWhiteSpace(_repoRoot))
        {
            bool rootExistsOrLink = Directory.Exists(root.RootDirectory)
                || new DirectoryInfo(root.RootDirectory).LinkTarget is not null;
            if (!rootExistsOrLink)
            {
                // Even if root doesn't exist directly, check intermediate parent (.agents / .claude / .agentboard) for symlink escape
                string? parentSeg = Path.GetDirectoryName(root.RootDirectory);
                if (!string.IsNullOrWhiteSpace(parentSeg)
                    && (Directory.Exists(parentSeg) || new DirectoryInfo(parentSeg).LinkTarget is not null)
                    && !WorkflowLibraryStore.EnsureNoSymlinkEscape(_repoRoot, parentSeg, out string? parentEscapeErr))
                {
                    return SkillLoadAttempt.Fail(new WorkflowDiagnostic(
                        "SKILL_SANDBOX_VIOLATION",
                        parentEscapeErr ?? $"仓库 Skill 发现目录 '{root.DiscoverySource}' 包含越出仓库根目录的符号链接。"));
                }

                return SkillLoadAttempt.NotFound();
            }

            if (!WorkflowLibraryStore.EnsureNoSymlinkEscape(_repoRoot, root.RootDirectory, out string? rootEscapeErr))
            {
                return SkillLoadAttempt.Fail(new WorkflowDiagnostic(
                    "SKILL_SANDBOX_VIOLATION",
                    rootEscapeErr ?? $"仓库 Skill 发现目录 '{root.DiscoverySource}' 包含越出仓库根目录的符号链接或目录联接。"));
            }
        }
        else if (!Directory.Exists(root.RootDirectory))
        {
            return SkillLoadAttempt.NotFound();
        }

        string relativeSkillPath = $"{bareId}/{SkillFileName}";
        if (!WorkflowLibraryStore.TryResolveSandboxedPath(root.RootDirectory, relativeSkillPath, out string? fullPath, out string? sandboxError)
            || fullPath is null)
        {
            return SkillLoadAttempt.Fail(new WorkflowDiagnostic(
                "SKILL_SANDBOX_VIOLATION",
                sandboxError ?? $"Skill '{bareId}' 路径越出允许根目录 '{root.DiscoverySource}'。"));
        }

        // First check if the skill directory or file exists (including symlink/reparse point)
        string? skillDir = Path.GetDirectoryName(fullPath);
        bool dirOrLinkExists = !string.IsNullOrWhiteSpace(skillDir)
            && (Directory.Exists(skillDir) || new DirectoryInfo(skillDir).LinkTarget is not null);
        bool fileOrLinkExists = File.Exists(fullPath) || new FileInfo(fullPath).LinkTarget is not null;

        if (!dirOrLinkExists && !fileOrLinkExists)
        {
            return SkillLoadAttempt.NotFound();
        }

        // Always enforce symlink escape check before touching file contents!
        if (!WorkflowLibraryStore.EnsureNoSymlinkEscape(root.RootDirectory, fullPath, out string? symlinkError))
        {
            return SkillLoadAttempt.Fail(new WorkflowDiagnostic(
                "SKILL_SANDBOX_VIOLATION",
                symlinkError ?? $"Skill '{bareId}' 包含越出 '{root.DiscoverySource}' 根目录的符号链接。"));
        }

        if (!File.Exists(fullPath))
        {
            return SkillLoadAttempt.NotFound();
        }

        FileInfo fileInfo = new(fullPath);
        if (fileInfo.Length > WorkflowLimits.MaxSkillBytes)
        {
            return SkillLoadAttempt.Fail(new WorkflowDiagnostic(
                "SKILL_TOO_LARGE",
                $"Skill '{LayerToPrefix(root.Layer)}:{bareId}'（来源 {root.DiscoverySource}）体积为 {fileInfo.Length} 字节，超过单 Skill 上限 {WorkflowLimits.MaxSkillBytes} 字节（32 KB）。"));
        }

        string rawContent = File.ReadAllText(fullPath, Encoding.UTF8);
        if (!TryBuildSkillDocument(
            bareId,
            root.Layer,
            root.DiscoverySource,
            rawContent,
            root.IsReadOnly,
            fullPath,
            out WorkflowSkillDocument? doc,
            out WorkflowDiagnostic? buildError) || doc is null)
        {
            return SkillLoadAttempt.Fail(buildError ?? new WorkflowDiagnostic("SKILL_PARSE_ERROR", $"解析 Skill '{bareId}' 失败。"));
        }

        return SkillLoadAttempt.Success(doc);
    }

    private IEnumerable<WorkflowSkillDocument> EnumerateDiskRoot(SkillSearchRoot root)
    {
        if (string.IsNullOrWhiteSpace(root.RootDirectory) || !Directory.Exists(root.RootDirectory))
        {
            yield break;
        }

        if (root.Layer == WorkflowSkillLayer.Repo
            && !string.IsNullOrWhiteSpace(_repoRoot)
            && !WorkflowLibraryStore.EnsureNoSymlinkEscape(_repoRoot, root.RootDirectory, out _))
        {
            yield break;
        }

        string[] subDirs;
        try
        {
            subDirs = Directory.GetDirectories(root.RootDirectory);
        }
        catch
        {
            yield break;
        }

        Array.Sort(subDirs, StringComparer.OrdinalIgnoreCase);
        foreach (string dir in subDirs)
        {
            string bareId = Path.GetFileName(dir);
            if (!WorkflowLimits.IsValidBareSkillId(bareId))
            {
                continue;
            }

            SkillLoadAttempt attempt = TryLoadFromDiskRoot(root, bareId);
            if (attempt.Found && attempt.Document is not null)
            {
                yield return attempt.Document;
            }
        }
    }

    private static bool TryBuildSkillDocument(
        string bareId,
        WorkflowSkillLayer layer,
        string discoverySource,
        string rawContent,
        bool isReadOnly,
        string? filePath,
        out WorkflowSkillDocument? document,
        out WorkflowDiagnostic? error)
    {
        document = null;
        error = null;

        string normalizedRaw = (rawContent ?? string.Empty).TrimStart('\uFEFF');
        int byteLength = Encoding.UTF8.GetByteCount(normalizedRaw);
        if (byteLength > WorkflowLimits.MaxSkillBytes)
        {
            error = new WorkflowDiagnostic(
                "SKILL_TOO_LARGE",
                $"Skill '{LayerToPrefix(layer)}:{bareId}' 体积为 {byteLength} 字节，超过单 Skill 上限 {WorkflowLimits.MaxSkillBytes} 字节（32 KB）。");
            return false;
        }

        if (!TrySplitFrontmatter(normalizedRaw, out string? frontmatterYaml, out string markdownBody))
        {
            frontmatterYaml = null;
            markdownBody = normalizedRaw;
        }

        string name = bareId;
        string description = string.Empty;
        List<string> tags = [];

        if (!string.IsNullOrWhiteSpace(frontmatterYaml))
        {
            if (!ValidateSafeFrontmatterYaml(frontmatterYaml, out string? yamlSafetyError))
            {
                error = new WorkflowDiagnostic(
                    "SKILL_FRONTMATTER_UNSAFE",
                    $"Skill '{LayerToPrefix(layer)}:{bareId}' 的 Frontmatter 存在不安全 YAML 语法：{yamlSafetyError}");
                return false;
            }

            try
            {
                SkillFrontmatterDto? fm = FrontmatterDeserializer.Deserialize<SkillFrontmatterDto>(frontmatterYaml);
                if (fm is not null)
                {
                    if (!string.IsNullOrWhiteSpace(fm.Name))
                    {
                        name = fm.Name.Trim();
                    }

                    if (!string.IsNullOrWhiteSpace(fm.Description))
                    {
                        description = fm.Description.Trim();
                    }

                    tags = NormalizeTags(fm.Tags);
                }
            }
            catch
            {
                // 第三方生态 SKILL.md 的 Frontmatter 可能含非标准格式；安全校验已通过时降级为纯正文解析而不阻断发现
                tags = [];
            }
        }

        string trimmedBody = markdownBody.Trim();
        string sha256 = WorkflowCompiler.ComputeSha256(normalizedRaw);
        string canonicalRef = $"{LayerToPrefix(layer)}:{bareId}";

        document = new WorkflowSkillDocument(
            CanonicalRef: canonicalRef,
            BareId: bareId,
            Layer: layer,
            DiscoverySource: discoverySource,
            Name: name,
            Description: description,
            Tags: tags,
            Content: trimmedBody,
            RawContent: normalizedRaw,
            ContentSha256: sha256,
            ByteLength: byteLength,
            IsReadOnly: isReadOnly,
            FilePath: filePath);
        return true;
    }

    private static bool TrySplitFrontmatter(string content, out string? frontmatterYaml, out string body)
    {
        frontmatterYaml = null;
        body = content;

        if (!content.StartsWith("---", StringComparison.Ordinal))
        {
            return false;
        }

        using StringReader reader = new(content);
        string? firstLine = reader.ReadLine();
        if (firstLine is null || !string.Equals(firstLine.Trim(), "---", StringComparison.Ordinal))
        {
            return false;
        }

        StringBuilder fmBuilder = new();
        bool closed = false;
        while (reader.ReadLine() is { } line)
        {
            if (string.Equals(line.Trim(), "---", StringComparison.Ordinal))
            {
                closed = true;
                break;
            }

            fmBuilder.AppendLine(line);
        }

        if (!closed)
        {
            return false;
        }

        frontmatterYaml = fmBuilder.ToString();
        body = reader.ReadToEnd();
        return true;
    }

    private static bool ValidateSafeFrontmatterYaml(string yamlContent, out string? error)
    {
        error = null;
        try
        {
            using StringReader reader = new(yamlContent);
            Parser parser = new(reader);
            int events = 0;
            while (parser.MoveNext())
            {
                events++;
                if (events > 2000)
                {
                    error = "Frontmatter 事件数超限。";
                    return false;
                }

                ParsingEvent? current = parser.Current;
                if (current is AnchorAlias alias)
                {
                    error = $"禁止使用 YAML alias (*{alias.Value})。";
                    return false;
                }

                if (current is NodeEvent nodeEvent && !nodeEvent.Anchor.IsEmpty)
                {
                    error = $"禁止使用 YAML anchor (&{nodeEvent.Anchor})。";
                    return false;
                }

                if (current is Scalar scalar && string.Equals(scalar.Value, "<<", StringComparison.Ordinal))
                {
                    error = "禁止使用 YAML merge key (<<)。";
                    return false;
                }
            }

            return true;
        }
        catch (YamlException)
        {
            // 非标准 Frontmatter 允许降级
            return true;
        }
    }

    private static List<string> NormalizeTags(object? rawTags)
    {
        if (rawTags is null)
        {
            return [];
        }

        if (rawTags is string single)
        {
            return single
                .Split([',', ';'], StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .Take(16)
                .ToList();
        }

        if (rawTags is IEnumerable<object> enumerable)
        {
            return enumerable
                .Select(o => o?.ToString()?.Trim() ?? string.Empty)
                .Where(s => !string.IsNullOrWhiteSpace(s))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .Take(16)
                .ToList();
        }

        return [];
    }

    private void LoadEmbeddedBuiltins()
    {
        Assembly assembly = typeof(WorkflowSkillStore).Assembly;
        const string prefix = "AgentBoard.Workflow.Builtins.Skills.";
        const string suffix = ".SKILL.md";

        foreach (string resourceName in assembly.GetManifestResourceNames())
        {
            if (!resourceName.StartsWith(prefix, StringComparison.Ordinal)
                || !resourceName.EndsWith(suffix, StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string bareId = resourceName[prefix.Length..^suffix.Length];
            if (!WorkflowLimits.IsValidBareSkillId(bareId))
            {
                continue;
            }

            using Stream? stream = assembly.GetManifestResourceStream(resourceName);
            if (stream is null)
            {
                continue;
            }

            using StreamReader reader = new(stream, Encoding.UTF8);
            string rawContent = reader.ReadToEnd();
            if (TryBuildSkillDocument(
                bareId,
                WorkflowSkillLayer.Builtin,
                discoverySource: "builtin",
                rawContent: rawContent,
                isReadOnly: true,
                filePath: null,
                out WorkflowSkillDocument? doc,
                out _) && doc is not null)
            {
                _builtins[bareId] = doc;
            }
        }
    }

    public static string LayerToPrefix(WorkflowSkillLayer layer) => layer switch
    {
        WorkflowSkillLayer.Repo => "repo",
        WorkflowSkillLayer.Global => "global",
        WorkflowSkillLayer.User => "user",
        WorkflowSkillLayer.Builtin => "builtin",
        _ => "builtin"
    };

    private sealed record SkillSearchRoot(
        WorkflowSkillLayer Layer,
        string DiscoverySource,
        string? RootDirectory,
        bool IsReadOnly,
        bool IsBuiltin);

    private sealed record SkillLoadAttempt(
        bool Found,
        WorkflowSkillDocument? Document,
        WorkflowDiagnostic? Error)
    {
        public static SkillLoadAttempt NotFound() => new(false, null, null);
        public static SkillLoadAttempt Success(WorkflowSkillDocument doc) => new(true, doc, null);
        public static SkillLoadAttempt Fail(WorkflowDiagnostic error) => new(false, null, error);
    }

    private sealed class SkillFrontmatterDto
    {
        public string? Name { get; set; }
        public string? Description { get; set; }
        public object? Tags { get; set; }
    }
}
