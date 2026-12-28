using System.Reflection;
using System.Text;
using AgentBoard.Workflow.Dsl;

namespace AgentBoard.Workflow.Storage;

public sealed record WorkflowLibrarySummary(
    string CanonicalRef,
    string BareId,
    WorkflowSourceLayer Layer,
    WorkflowKind Kind,
    string Name,
    string Description,
    bool IsReadOnly,
    string SourceSha256,
    bool HasCommandVerify,
    string? ShadowedBy = null,
    string? FilePath = null);

public sealed record WorkflowBrickSummary(
    string CanonicalRef,
    string BareId,
    WorkflowSourceLayer Layer,
    string TrustLevel,
    string Name,
    string Description,
    bool IsReadOnly,
    string SourceSha256,
    bool HasCommandVerify,
    WorkflowBrickMetadata Brick,
    IReadOnlyDictionary<string, WorkflowInputSpec> Inputs,
    IReadOnlyList<string> Exits,
    string? ShadowedBy = null,
    string? FilePath = null);

public sealed class WorkflowSaveOptions
{
    public bool RejectCommandVerify { get; init; } = true;
    public string? WorktreeRoot { get; init; }
}

public sealed record WorkflowSaveResult(
    bool Succeeded,
    WorkflowSourceDocument? Document,
    CompiledWorkflowGraph? CompiledGraph,
    IReadOnlyList<WorkflowDiagnostic> Diagnostics);

/// <summary>
/// 三层工作流文件库：repo (&lt;repoRoot&gt;/.agentboard/workflows) &gt; global (~/.agentboard/workflows) &gt; builtin (嵌入式只读资源)。
/// 显式前缀 builtin: / global: / repo: 严格隔离；禁止遮蔽 builtin:*；强制 ID 白名单、256KB 体积限制与 promptFile 根目录沙箱。
/// </summary>
public sealed class WorkflowLibraryStore : IWorkflowSourceResolver, IWorkflowSkillResolver
{
    public const string RepoRelativeWorkflowsDir = ".agentboard/workflows";

    private readonly string _globalRoot;
    private readonly string? _repoRoot;
    private readonly WorkflowSkillStore _skillStore;
    private readonly Dictionary<string, WorkflowSourceDocument> _builtins;
    private readonly Dictionary<string, string> _builtinPromptFiles;

    public WorkflowLibraryStore(
        string? globalWorkflowsRoot = null,
        string? repoRoot = null,
        IReadOnlyDictionary<string, string>? customBuiltinsOverride = null,
        WorkflowSkillStore? skillStore = null,
        string? userProfileRoot = null)
    {
        _globalRoot = string.IsNullOrWhiteSpace(globalWorkflowsRoot)
            ? GetDefaultGlobalWorkflowsRoot()
            : Path.GetFullPath(globalWorkflowsRoot);
        _repoRoot = string.IsNullOrWhiteSpace(repoRoot)
            ? null
            : Path.GetFullPath(repoRoot);
        string derivedGlobalSkillsRoot = Path.Combine(
            Path.GetDirectoryName(_globalRoot) ?? _globalRoot,
            "skills");
        _skillStore = skillStore ?? new WorkflowSkillStore(
            globalSkillsRoot: derivedGlobalSkillsRoot,
            repoRoot: _repoRoot,
            userProfileRoot: userProfileRoot);
        _builtins = new Dictionary<string, WorkflowSourceDocument>(StringComparer.Ordinal);
        _builtinPromptFiles = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

        if (customBuiltinsOverride is not null)
        {
            foreach ((string id, string yaml) in customBuiltinsOverride)
            {
                string bareId = id.Trim();
                _builtins[bareId] = new WorkflowSourceDocument(
                    CanonicalRef: $"builtin:{bareId}",
                    BareId: bareId,
                    Layer: WorkflowSourceLayer.Builtin,
                    YamlContent: yaml,
                    SourceSha256: WorkflowCompiler.ComputeSha256(yaml),
                    RootDirectory: null,
                    FilePath: null,
                    IsReadOnly: true);
            }
        }
        else
        {
            LoadEmbeddedBuiltins();
        }
    }

    public string GlobalWorkflowsRoot => _globalRoot;
    public string? RepoWorkflowsRoot => _repoRoot is null ? null : Path.Combine(_repoRoot, ".agentboard", "workflows");
    public WorkflowSkillStore SkillStore => _skillStore;

    public WorkflowSkillResolveResult ResolveSkill(string skillRef)
    {
        return _skillStore.ResolveSkill(skillRef);
    }

    public static string GetDefaultGlobalWorkflowsRoot()
    {
        string home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
        return Path.Combine(home, ".agentboard", "workflows");
    }

    public static bool TryParseWorkflowRef(string workflowRef, out WorkflowSourceLayer? explicitLayer, out string bareId, out string? error)
    {
        explicitLayer = null;
        bareId = string.Empty;
        error = null;

        if (string.IsNullOrWhiteSpace(workflowRef))
        {
            error = "工作流引用不能为空。";
            return false;
        }

        string trimmed = workflowRef.Trim();
        int colon = trimmed.IndexOf(':');
        if (colon >= 0)
        {
            string prefix = trimmed[..colon];
            bareId = trimmed[(colon + 1)..];
            switch (prefix)
            {
                case "builtin":
                    explicitLayer = WorkflowSourceLayer.Builtin;
                    break;
                case "global":
                    explicitLayer = WorkflowSourceLayer.Global;
                    break;
                case "repo":
                    explicitLayer = WorkflowSourceLayer.Repo;
                    break;
                default:
                    error = $"无效的工作流层级前缀 '{prefix}:'，仅支持 builtin: / global: / repo:。";
                    return false;
            }
        }
        else
        {
            bareId = trimmed;
        }

        if (!WorkflowLimits.IsValidBareWorkflowId(bareId))
        {
            error = $"工作流 ID '{bareId}' 不符合白名单规则（仅允许小写字母/数字/连字符/下划线/斜杠，长度 1..96，禁止 '..' 或首尾 '/'）。";
            return false;
        }

        return true;
    }

    public WorkflowSourceDocument? ResolveWorkflow(string workflowRef)
    {
        return TryGet(workflowRef, out WorkflowSourceDocument? doc, out _) ? doc : null;
    }

    public bool TryGet(string workflowRef, out WorkflowSourceDocument? document, out string? error)
    {
        document = null;
        if (!TryParseWorkflowRef(workflowRef, out WorkflowSourceLayer? explicitLayer, out string bareId, out error))
        {
            return false;
        }

        if (explicitLayer.HasValue)
        {
            return TryLoadFromLayer(explicitLayer.Value, bareId, out document, out error);
        }

        // Unprefixed lookup priority: repo > global > builtin
        if (_repoRoot is not null && TryLoadFromLayer(WorkflowSourceLayer.Repo, bareId, out document, out error))
        {
            return true;
        }
        if (error is not null && !error.StartsWith("NOT_FOUND:", StringComparison.Ordinal))
        {
            return false;
        }

        if (TryLoadFromLayer(WorkflowSourceLayer.Global, bareId, out document, out error))
        {
            return true;
        }
        if (error is not null && !error.StartsWith("NOT_FOUND:", StringComparison.Ordinal))
        {
            return false;
        }

        if (TryLoadFromLayer(WorkflowSourceLayer.Builtin, bareId, out document, out error))
        {
            return true;
        }

        error = $"未找到工作流 '{workflowRef}'。";
        return false;
    }

    public WorkflowSourceDocument GetRequired(string workflowRef)
    {
        if (TryGet(workflowRef, out WorkflowSourceDocument? doc, out string? error) && doc is not null)
        {
            return doc;
        }

        throw new InvalidOperationException(error ?? $"未找到工作流 '{workflowRef}'。");
    }

    public WorkflowCompileResult LoadAndCompile(string workflowRef)
    {
        if (!TryGet(workflowRef, out WorkflowSourceDocument? doc, out string? error) || doc is null)
        {
            return new WorkflowCompileResult(
                false,
                null,
                [new WorkflowDiagnostic("WORKFLOW_NOT_FOUND", error ?? $"未找到工作流 '{workflowRef}'。")]);
        }

        WorkflowCompiler compiler = new(this, _skillStore);
        return compiler.Compile(doc, runValidator: true);
    }

    public WorkflowCompileResult ValidateYaml(
        string yamlContent,
        string bareId = "inline",
        WorkflowSourceLayer targetLayer = WorkflowSourceLayer.Global,
        string? layerRootOverride = null)
    {
        if (!WorkflowLimits.IsValidBareWorkflowId(bareId))
        {
            return new WorkflowCompileResult(
                false,
                null,
                [new WorkflowDiagnostic("INVALID_WORKFLOW_ID", $"工作流 ID '{bareId}' 不符合白名单规则。")]);
        }

        string? rootDir = layerRootOverride ?? targetLayer switch
        {
            WorkflowSourceLayer.Global => _globalRoot,
            WorkflowSourceLayer.Repo => RepoWorkflowsRoot,
            _ => null
        };

        string prefix = LayerToPrefix(targetLayer);
        WorkflowSourceDocument doc = new(
            CanonicalRef: $"{prefix}:{bareId}",
            BareId: bareId,
            Layer: targetLayer,
            YamlContent: yamlContent ?? string.Empty,
            SourceSha256: WorkflowCompiler.ComputeSha256(yamlContent ?? string.Empty),
            RootDirectory: rootDir,
            FilePath: null,
            IsReadOnly: targetLayer == WorkflowSourceLayer.Builtin);

        WorkflowCompiler compiler = new(this, _skillStore);
        return compiler.Compile(doc, runValidator: true);
    }

    public IReadOnlyList<WorkflowLibrarySummary> List(
        WorkflowSourceLayer? layerFilter = null,
        WorkflowKind? kindFilter = null,
        bool includeShadowed = false)
    {
        Dictionary<string, WorkflowSourceDocument> repoDocs = LoadAllFromDiskLayer(WorkflowSourceLayer.Repo, RepoWorkflowsRoot);
        Dictionary<string, WorkflowSourceDocument> globalDocs = LoadAllFromDiskLayer(WorkflowSourceLayer.Global, _globalRoot);

        List<WorkflowLibrarySummary> results = [];
        WorkflowCompiler compiler = new(this, _skillStore);

        void Collect(WorkflowSourceLayer layer, IReadOnlyDictionary<string, WorkflowSourceDocument> docs)
        {
            if (layerFilter.HasValue && layerFilter.Value != layer)
            {
                return;
            }

            foreach ((string bareId, WorkflowSourceDocument doc) in docs.OrderBy(kv => kv.Key, StringComparer.Ordinal))
            {
                string? shadowedBy = null;
                if (layer == WorkflowSourceLayer.Global && repoDocs.ContainsKey(bareId))
                {
                    shadowedBy = $"repo:{bareId}";
                }
                else if (layer == WorkflowSourceLayer.Builtin)
                {
                    if (repoDocs.ContainsKey(bareId))
                    {
                        shadowedBy = $"repo:{bareId}";
                    }
                    else if (globalDocs.ContainsKey(bareId))
                    {
                        shadowedBy = $"global:{bareId}";
                    }
                }

                if (!includeShadowed && shadowedBy is not null && !layerFilter.HasValue)
                {
                    continue;
                }

                WorkflowParseResult parsed = WorkflowYamlParser.Parse(doc.YamlContent);
                if (!parsed.Succeeded || parsed.Definition is null)
                {
                    continue;
                }

                if (kindFilter.HasValue && parsed.Definition.Kind != kindFilter.Value)
                {
                    continue;
                }

                WorkflowCompileResult compiled = compiler.Compile(doc, runValidator: false);
                bool hasCommandVerify = compiled.Graph?.HasCommandVerify
                    ?? parsed.Definition.Steps.Any(s =>
                        s.Kind == WorkflowStepKind.Verify
                        && (s.VerifyMode == WorkflowVerifyMode.Command
                            || string.Equals(s.Mode, "command", StringComparison.OrdinalIgnoreCase)));

                results.Add(new WorkflowLibrarySummary(
                    doc.CanonicalRef,
                    doc.BareId,
                    doc.Layer,
                    parsed.Definition.Kind,
                    string.IsNullOrWhiteSpace(parsed.Definition.Name) ? doc.BareId : parsed.Definition.Name,
                    parsed.Definition.Description ?? string.Empty,
                    doc.IsReadOnly,
                    doc.SourceSha256,
                    hasCommandVerify,
                    shadowedBy,
                    doc.FilePath));
            }
        }

        Collect(WorkflowSourceLayer.Repo, repoDocs);
        Collect(WorkflowSourceLayer.Global, globalDocs);
        Collect(WorkflowSourceLayer.Builtin, _builtins);

        return results;
    }

    /// <summary>
    /// 统一三层工作流库上的 Brick 目录投影视图（不建平行目录，兼容 builtin:*、global:bricks/&lt;id&gt; 与 repo:bricks/&lt;id&gt;）。
    /// </summary>
    public IReadOnlyList<WorkflowBrickSummary> ListBricks(
        string? tagFilter = null,
        string? phaseFilter = null,
        string? capabilityFilter = null,
        string? carrierFilter = null,
        WorkflowSourceLayer? layerFilter = null,
        bool includeDisabled = false,
        bool includeShadowed = false)
    {
        Dictionary<string, WorkflowSourceDocument> repoDocs = LoadAllFromDiskLayer(WorkflowSourceLayer.Repo, RepoWorkflowsRoot);
        Dictionary<string, WorkflowSourceDocument> globalDocs = LoadAllFromDiskLayer(WorkflowSourceLayer.Global, _globalRoot);

        string? normalizedTag = string.IsNullOrWhiteSpace(tagFilter) ? null : tagFilter.Trim();
        string? normalizedPhase = string.IsNullOrWhiteSpace(phaseFilter) ? null : phaseFilter.Trim();
        string? normalizedCapability = string.IsNullOrWhiteSpace(capabilityFilter) ? null : capabilityFilter.Trim();
        string? normalizedCarrier = string.IsNullOrWhiteSpace(carrierFilter) ? null : carrierFilter.Trim();

        List<WorkflowBrickSummary> results = [];
        WorkflowCompiler compiler = new(this, _skillStore);

        void Collect(WorkflowSourceLayer layer, IReadOnlyDictionary<string, WorkflowSourceDocument> docs)
        {
            if (layerFilter.HasValue && layerFilter.Value != layer)
            {
                return;
            }

            foreach ((string bareId, WorkflowSourceDocument doc) in docs.OrderBy(kv => kv.Key, StringComparer.Ordinal))
            {
                string? shadowedBy = null;
                if (layer == WorkflowSourceLayer.Global && repoDocs.ContainsKey(bareId))
                {
                    shadowedBy = $"repo:{bareId}";
                }
                else if (layer == WorkflowSourceLayer.Builtin)
                {
                    if (repoDocs.ContainsKey(bareId))
                    {
                        shadowedBy = $"repo:{bareId}";
                    }
                    else if (globalDocs.ContainsKey(bareId))
                    {
                        shadowedBy = $"global:{bareId}";
                    }
                }

                if (!includeShadowed && shadowedBy is not null && !layerFilter.HasValue)
                {
                    continue;
                }

                WorkflowParseResult parsed = WorkflowYamlParser.Parse(doc.YamlContent);
                if (!parsed.Succeeded || parsed.Definition is null)
                {
                    continue;
                }

                WorkflowDefinition def = parsed.Definition;
                if (def.Kind != WorkflowKind.Subflow || def.Brick is null)
                {
                    continue;
                }

                if (!includeDisabled && !def.Brick.Enabled)
                {
                    continue;
                }

                WorkflowBrickMetadata brick = WorkflowCompiler.CloneBrickMetadata(def.Brick)!;
                if (normalizedPhase is not null
                    && !string.Equals(brick.Phase, normalizedPhase, StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }

                if (normalizedTag is not null
                    && !brick.Tags.Any(t => string.Equals(t, normalizedTag, StringComparison.OrdinalIgnoreCase)))
                {
                    continue;
                }

                if (normalizedCapability is not null
                    && !brick.Capabilities.Any(c => string.Equals(c, normalizedCapability, StringComparison.OrdinalIgnoreCase)))
                {
                    continue;
                }

                if (normalizedCarrier is not null
                    && !brick.CompatibleCarriers.Any(c => string.Equals(c, normalizedCarrier, StringComparison.OrdinalIgnoreCase)))
                {
                    continue;
                }

                WorkflowCompileResult compiled = compiler.Compile(doc, runValidator: false);
                bool hasCommandVerify = compiled.Graph?.HasCommandVerify
                    ?? def.Steps.Any(s =>
                        s.Kind == WorkflowStepKind.Verify
                        && (s.VerifyMode == WorkflowVerifyMode.Command
                            || string.Equals(s.Mode, "command", StringComparison.OrdinalIgnoreCase)));

                string trustLevel = layer == WorkflowSourceLayer.Builtin ? "builtin" : "verified";

                results.Add(new WorkflowBrickSummary(
                    doc.CanonicalRef,
                    doc.BareId,
                    doc.Layer,
                    trustLevel,
                    string.IsNullOrWhiteSpace(def.Name) ? doc.BareId : def.Name,
                    def.Description ?? string.Empty,
                    doc.IsReadOnly,
                    doc.SourceSha256,
                    hasCommandVerify,
                    brick,
                    new Dictionary<string, WorkflowInputSpec>(def.Inputs, StringComparer.Ordinal),
                    [.. def.Exits],
                    shadowedBy,
                    doc.FilePath));
            }
        }

        Collect(WorkflowSourceLayer.Repo, repoDocs);
        Collect(WorkflowSourceLayer.Global, globalDocs);
        Collect(WorkflowSourceLayer.Builtin, _builtins);

        return results;
    }

    public WorkflowSaveResult Save(
        string workflowIdOrRef,
        string yamlContent,
        WorkflowSaveScope scope,
        WorkflowSaveOptions? options = null)
    {
        options ??= new WorkflowSaveOptions();
        if (!TryParseWorkflowRef(workflowIdOrRef, out WorkflowSourceLayer? explicitLayer, out string bareId, out string? parseError))
        {
            return new WorkflowSaveResult(false, null, null, [new WorkflowDiagnostic("INVALID_WORKFLOW_ID", parseError ?? "无效的工作流 ID。")]);
        }

        if (explicitLayer == WorkflowSourceLayer.Builtin)
        {
            return new WorkflowSaveResult(false, null, null, [new WorkflowDiagnostic("BUILTIN_READ_ONLY", "builtin:* 为只读内置工作流，严禁修改或覆盖。")]);
        }

        string? targetRoot = scope switch
        {
            WorkflowSaveScope.Global => _globalRoot,
            WorkflowSaveScope.Repo => RepoWorkflowsRoot,
            WorkflowSaveScope.TaskWorktree => string.IsNullOrWhiteSpace(options.WorktreeRoot)
                ? null
                : Path.Combine(Path.GetFullPath(options.WorktreeRoot), ".agentboard", "workflows"),
            _ => null
        };

        if (string.IsNullOrWhiteSpace(targetRoot))
        {
            return new WorkflowSaveResult(false, null, null, [new WorkflowDiagnostic("SAVE_TARGET_UNAVAILABLE", $"无法解析保存范围 '{scope}' 对应的工作流根目录。")]);
        }

        WorkflowSourceLayer targetLayer = scope == WorkflowSaveScope.Global
            ? WorkflowSourceLayer.Global
            : WorkflowSourceLayer.Repo;

        if (explicitLayer.HasValue && explicitLayer.Value != targetLayer)
        {
            return new WorkflowSaveResult(
                false,
                null,
                null,
                [new WorkflowDiagnostic("SCOPE_PREFIX_MISMATCH", $"显式前缀 '{explicitLayer.Value}' 与保存范围 '{scope}' 不匹配。")]);
        }

        WorkflowCompileResult compileResult = ValidateYaml(yamlContent, bareId, targetLayer, targetRoot);
        if (!compileResult.Succeeded || compileResult.Graph is null)
        {
            return new WorkflowSaveResult(false, null, null, compileResult.Diagnostics);
        }

        if (options.RejectCommandVerify && compileResult.Graph.HasCommandVerify)
        {
            return new WorkflowSaveResult(
                false,
                null,
                null,
                [new WorkflowDiagnostic("COMMAND_VERIFY_SAVE_FORBIDDEN", "当前保存策略禁止写入包含 verify(mode: command) 的工作流定义。")]);
        }

        string? repoBoundaryRoot = targetLayer == WorkflowSourceLayer.Repo
            ? (!string.IsNullOrWhiteSpace(options.WorktreeRoot) ? Path.GetFullPath(options.WorktreeRoot) : _repoRoot)
            : null;
        if (!string.IsNullOrWhiteSpace(repoBoundaryRoot)
            && !EnsureNoSymlinkEscape(repoBoundaryRoot, targetRoot, out string? rootSymlinkError))
        {
            return new WorkflowSaveResult(false, null, null, [new WorkflowDiagnostic("PATH_SANDBOX_VIOLATION", rootSymlinkError ?? "工作流根目录包含越出仓库边界的符号链接。")]);
        }

        if (!TryResolveSandboxedPath(targetRoot, bareId + ".yaml", out string? targetPath, out string? pathError) || targetPath is null)
        {
            return new WorkflowSaveResult(false, null, null, [new WorkflowDiagnostic("PATH_SANDBOX_VIOLATION", pathError ?? "目标路径越出工作流根目录。")]);
        }

        if (!EnsureNoSymlinkEscape(targetRoot, targetPath, out string? symlinkError))
        {
            return new WorkflowSaveResult(false, null, null, [new WorkflowDiagnostic("PATH_SANDBOX_VIOLATION", symlinkError ?? "目标路径包含越出工作流根目录的符号链接。")]);
        }

        string? parentDir = Path.GetDirectoryName(targetPath);
        if (!string.IsNullOrWhiteSpace(parentDir))
        {
            Directory.CreateDirectory(parentDir);
        }

        string tempPath = targetPath + ".tmp." + Guid.NewGuid().ToString("N");
        try
        {
            File.WriteAllText(tempPath, yamlContent, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));
            File.Move(tempPath, targetPath, overwrite: true);
        }
        finally
        {
            if (File.Exists(tempPath))
            {
                try { File.Delete(tempPath); } catch { /* ignore cleanup error */ }
            }
        }

        string prefix = LayerToPrefix(targetLayer);
        WorkflowSourceDocument savedDoc = new(
            CanonicalRef: $"{prefix}:{bareId}",
            BareId: bareId,
            Layer: targetLayer,
            YamlContent: yamlContent,
            SourceSha256: WorkflowCompiler.ComputeSha256(yamlContent),
            RootDirectory: targetRoot,
            FilePath: targetPath,
            IsReadOnly: false);

        return new WorkflowSaveResult(true, savedDoc, compileResult.Graph, compileResult.Diagnostics);
    }

    public bool Delete(string workflowIdOrRef, WorkflowSourceLayer layer, out string? error)
    {
        error = null;
        if (layer == WorkflowSourceLayer.Builtin)
        {
            error = "builtin:* 为只读内置工作流，严禁删除。";
            return false;
        }

        if (!TryParseWorkflowRef(workflowIdOrRef, out WorkflowSourceLayer? explicitLayer, out string bareId, out error))
        {
            return false;
        }

        if (explicitLayer == WorkflowSourceLayer.Builtin)
        {
            error = "builtin:* 为只读内置工作流，严禁删除。";
            return false;
        }

        if (explicitLayer.HasValue && explicitLayer.Value != layer)
        {
            error = $"显式前缀 '{explicitLayer.Value}' 与删除层级 '{layer}' 不匹配。";
            return false;
        }

        string? rootDir = layer == WorkflowSourceLayer.Global ? _globalRoot : RepoWorkflowsRoot;
        if (string.IsNullOrWhiteSpace(rootDir))
        {
            error = $"层级 '{layer}' 未配置工作流根目录。";
            return false;
        }

        if (layer == WorkflowSourceLayer.Repo
            && !string.IsNullOrWhiteSpace(_repoRoot)
            && !EnsureNoSymlinkEscape(_repoRoot, rootDir, out error))
        {
            return false;
        }

        if (!TryResolveSandboxedPath(rootDir, bareId + ".yaml", out string? fullPath, out error) || fullPath is null)
        {
            return false;
        }

        if (!EnsureNoSymlinkEscape(rootDir, fullPath, out error))
        {
            return false;
        }

        if (!File.Exists(fullPath))
        {
            error = $"工作流文件不存在：{LayerToPrefix(layer)}:{bareId}";
            return false;
        }

        File.Delete(fullPath);
        return true;
    }

    public WorkflowPromptFileResult ResolvePromptFile(WorkflowSourceDocument ownerDocument, string promptFileRelativePath)
    {
        if (string.IsNullOrWhiteSpace(promptFileRelativePath))
        {
            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_EMPTY", "promptFile 路径不能为空。"));
        }

        string normalized = promptFileRelativePath.Trim().Replace('\\', '/');
        if (Path.IsPathRooted(normalized) || normalized.StartsWith('/') || normalized.Contains("..", StringComparison.Ordinal))
        {
            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_SANDBOX_VIOLATION", $"promptFile '{promptFileRelativePath}' 严禁使用绝对路径或 '..' 越出所属库根目录。"));
        }

        if (ownerDocument.Layer == WorkflowSourceLayer.Builtin)
        {
            if (_builtinPromptFiles.TryGetValue(normalized, out string? embeddedContent))
            {
                return new WorkflowPromptFileResult(true, embeddedContent, WorkflowCompiler.ComputeSha256(embeddedContent), null);
            }

            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_NOT_FOUND", $"内置工作流库中不存在 promptFile '{promptFileRelativePath}'。"));
        }

        if (string.IsNullOrWhiteSpace(ownerDocument.RootDirectory))
        {
            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_NO_ROOT", $"无法解析 promptFile '{promptFileRelativePath}'：所属工作流未绑定库根目录。"));
        }

        if (ownerDocument.Layer == WorkflowSourceLayer.Repo
            && !string.IsNullOrWhiteSpace(_repoRoot)
            && !EnsureNoSymlinkEscape(_repoRoot, ownerDocument.RootDirectory, out string? rootSymlinkError))
        {
            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_SANDBOX_VIOLATION", rootSymlinkError ?? $"工作流根目录包含越出仓库边界的符号链接。"));
        }

        if (!TryResolveSandboxedPath(ownerDocument.RootDirectory, normalized, out string? fullPath, out string? sandboxError) || fullPath is null)
        {
            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_SANDBOX_VIOLATION", sandboxError ?? $"promptFile '{promptFileRelativePath}' 越出所属库根目录。"));
        }

        if (!EnsureNoSymlinkEscape(ownerDocument.RootDirectory, fullPath, out string? symlinkError))
        {
            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_SANDBOX_VIOLATION", symlinkError ?? $"promptFile '{promptFileRelativePath}' 包含越出所属库根目录的符号链接。"));
        }

        if (!File.Exists(fullPath))
        {
            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_NOT_FOUND", $"promptFile 文件不存在：'{promptFileRelativePath}'。"));
        }

        FileInfo fileInfo = new(fullPath);
        if (fileInfo.Length > WorkflowLimits.MaxYamlBytes)
        {
            return new WorkflowPromptFileResult(
                false,
                null,
                null,
                new WorkflowDiagnostic("PROMPT_FILE_TOO_LARGE", $"promptFile '{promptFileRelativePath}' 体积超过 256KB 上限。"));
        }

        string content = File.ReadAllText(fullPath, Encoding.UTF8);
        return new WorkflowPromptFileResult(true, content, WorkflowCompiler.ComputeSha256(content), null);
    }

    private bool TryLoadFromLayer(
        WorkflowSourceLayer layer,
        string bareId,
        out WorkflowSourceDocument? document,
        out string? error)
    {
        document = null;
        error = null;

        if (layer == WorkflowSourceLayer.Builtin)
        {
            if (_builtins.TryGetValue(bareId, out WorkflowSourceDocument? builtinDoc))
            {
                document = builtinDoc;
                return true;
            }

            error = $"NOT_FOUND:未找到内置工作流 'builtin:{bareId}'。";
            return false;
        }

        string? rootDir = layer == WorkflowSourceLayer.Global ? _globalRoot : RepoWorkflowsRoot;
        if (string.IsNullOrWhiteSpace(rootDir))
        {
            error = $"NOT_FOUND:层级 '{layer}' 未配置工作流目录。";
            return false;
        }

        if (layer == WorkflowSourceLayer.Repo
            && !string.IsNullOrWhiteSpace(_repoRoot)
            && !EnsureNoSymlinkEscape(_repoRoot, rootDir, out string? rootSymlinkError))
        {
            error = rootSymlinkError ?? "仓库工作流根目录包含越出仓库边界的符号链接。";
            return false;
        }

        if (!TryResolveSandboxedPath(rootDir, bareId + ".yaml", out string? fullPath, out string? sandboxError) || fullPath is null)
        {
            error = sandboxError ?? "路径越出工作流根目录。";
            return false;
        }

        if (!EnsureNoSymlinkEscape(rootDir, fullPath, out string? symlinkError))
        {
            error = symlinkError ?? $"工作流文件 '{bareId}.yaml' 包含越出所属库根目录的符号链接。";
            return false;
        }

        if (!File.Exists(fullPath))
        {
            error = $"NOT_FOUND:未找到工作流 '{LayerToPrefix(layer)}:{bareId}'。";
            return false;
        }

        FileInfo fileInfo = new(fullPath);
        if (fileInfo.Length > WorkflowLimits.MaxYamlBytes)
        {
            error = $"工作流文件 '{bareId}.yaml' 体积（{fileInfo.Length} 字节）超过 256KB 上限。";
            return false;
        }

        string yaml = File.ReadAllText(fullPath, Encoding.UTF8);
        document = new WorkflowSourceDocument(
            CanonicalRef: $"{LayerToPrefix(layer)}:{bareId}",
            BareId: bareId,
            Layer: layer,
            YamlContent: yaml,
            SourceSha256: WorkflowCompiler.ComputeSha256(yaml),
            RootDirectory: rootDir,
            FilePath: fullPath,
            IsReadOnly: false);
        return true;
    }

    private Dictionary<string, WorkflowSourceDocument> LoadAllFromDiskLayer(WorkflowSourceLayer layer, string? rootDir)
    {
        Dictionary<string, WorkflowSourceDocument> result = new(StringComparer.Ordinal);
        if (string.IsNullOrWhiteSpace(rootDir) || !Directory.Exists(rootDir))
        {
            return result;
        }

        if (layer == WorkflowSourceLayer.Repo
            && !string.IsNullOrWhiteSpace(_repoRoot)
            && !EnsureNoSymlinkEscape(_repoRoot, rootDir, out _))
        {
            return result;
        }

        string normalizedRoot = Path.GetFullPath(rootDir);
        foreach (string filePath in Directory.EnumerateFiles(normalizedRoot, "*.yaml", SearchOption.AllDirectories))
        {
            string relative = Path.GetRelativePath(normalizedRoot, filePath).Replace('\\', '/');
            if (!relative.EndsWith(".yaml", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }

            string bareId = relative[..^".yaml".Length];
            if (!WorkflowLimits.IsValidBareWorkflowId(bareId))
            {
                continue;
            }

            if (TryLoadFromLayer(layer, bareId, out WorkflowSourceDocument? doc, out _) && doc is not null)
            {
                result[bareId] = doc;
            }
        }

        return result;
    }

    private void LoadEmbeddedBuiltins()
    {
        Assembly assembly = typeof(WorkflowLibraryStore).Assembly;
        const string prefix = "AgentBoard.Workflow.Builtins.";
        foreach (string resourceName in assembly.GetManifestResourceNames())
        {
            if (!resourceName.StartsWith(prefix, StringComparison.Ordinal))
            {
                continue;
            }

            string remainder = resourceName[prefix.Length..];
            using Stream? stream = assembly.GetManifestResourceStream(resourceName);
            if (stream is null)
            {
                continue;
            }

            using StreamReader reader = new(stream, Encoding.UTF8);
            string content = reader.ReadToEnd();

            if (remainder.EndsWith(".yaml", StringComparison.OrdinalIgnoreCase))
            {
                string bareId = remainder[..^".yaml".Length].Replace('.', '/');
                _builtins[bareId] = new WorkflowSourceDocument(
                    CanonicalRef: $"builtin:{bareId}",
                    BareId: bareId,
                    Layer: WorkflowSourceLayer.Builtin,
                    YamlContent: content,
                    SourceSha256: WorkflowCompiler.ComputeSha256(content),
                    RootDirectory: null,
                    FilePath: null,
                    IsReadOnly: true);
            }
            else
            {
                _builtinPromptFiles[remainder] = content;
            }
        }
    }

    public static bool TryResolveSandboxedPath(string rootDirectory, string relativePath, out string? fullPath, out string? error)
    {
        fullPath = null;
        error = null;

        if (string.IsNullOrWhiteSpace(rootDirectory) || string.IsNullOrWhiteSpace(relativePath))
        {
            error = "根目录与相对路径均不能为空。";
            return false;
        }

        if (Path.IsPathRooted(relativePath))
        {
            error = $"禁止使用绝对路径 '{relativePath}'。";
            return false;
        }

        string normalizedRoot = Path.GetFullPath(rootDirectory);
        string candidate = Path.GetFullPath(Path.Combine(normalizedRoot, relativePath.Replace('/', Path.DirectorySeparatorChar)));
        if (!IsPathStrictlyInsideRoot(normalizedRoot, candidate))
        {
            error = $"路径 '{relativePath}' 越出允许根目录 '{normalizedRoot}'。";
            return false;
        }

        fullPath = candidate;
        return true;
    }

    public static bool EnsureNoSymlinkEscape(string rootDirectory, string targetPath, out string? error)
    {
        error = null;
        if (string.IsNullOrWhiteSpace(rootDirectory) || string.IsNullOrWhiteSpace(targetPath))
        {
            error = "根目录与目标路径均不能为空。";
            return false;
        }

        string normalizedRoot = Path.GetFullPath(rootDirectory)
            .TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string normalizedTarget = Path.GetFullPath(targetPath)
            .TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);

        if (!IsPathStrictlyInsideRoot(normalizedRoot, normalizedTarget))
        {
            error = $"路径 '{targetPath}' 越出允许根目录 '{normalizedRoot}'。";
            return false;
        }

        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        string? current = normalizedTarget;
        while (!string.IsNullOrEmpty(current) && !string.Equals(current, normalizedRoot, comparison))
        {
            bool isExistingDir = Directory.Exists(current);
            FileSystemInfo fsi = isExistingDir ? new DirectoryInfo(current) : new FileInfo(current);
            bool isReparseDirectory = isExistingDir && fsi.Exists && fsi.Attributes.HasFlag(FileAttributes.ReparsePoint);
            if (fsi.LinkTarget is not null || isReparseDirectory)
            {
                FileSystemInfo? resolved = null;
                try
                {
                    resolved = fsi.ResolveLinkTarget(returnFinalTarget: true);
                }
                catch
                {
                    // Unresolvable symlink is treated as sandbox escape
                }

                bool inside = resolved is not null && (isExistingDir
                    ? IsPathInsideOrEqualRoot(normalizedRoot, resolved.FullName)
                    : IsPathStrictlyInsideRoot(normalizedRoot, resolved.FullName));
                if (!inside)
                {
                    error = $"路径 '{targetPath}' 包含越出根目录的符号链接或目录联接：'{current}'。";
                    return false;
                }
            }

            string? parent = Path.GetDirectoryName(current);
            if (string.IsNullOrEmpty(parent) || string.Equals(parent, current, comparison))
            {
                break;
            }

            current = parent.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        }

        return true;
    }

    public static bool IsPathInsideOrEqualRoot(string rootDirectory, string candidatePath)
    {
        string normalizedRoot = Path.GetFullPath(rootDirectory).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string normalizedCandidate = Path.GetFullPath(candidatePath).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);

        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        return string.Equals(normalizedCandidate, normalizedRoot, comparison)
            || normalizedCandidate.StartsWith(normalizedRoot + Path.DirectorySeparatorChar, comparison);
    }

    public static bool IsPathStrictlyInsideRoot(string rootDirectory, string candidatePath)
    {
        string normalizedRoot = Path.GetFullPath(rootDirectory).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
        string normalizedCandidate = Path.GetFullPath(candidatePath);
        string rootWithSeparator = normalizedRoot + Path.DirectorySeparatorChar;

        StringComparison comparison = OperatingSystem.IsWindows()
            ? StringComparison.OrdinalIgnoreCase
            : StringComparison.Ordinal;

        return normalizedCandidate.StartsWith(rootWithSeparator, comparison);
    }

    private static string LayerToPrefix(WorkflowSourceLayer layer) => layer switch
    {
        WorkflowSourceLayer.Builtin => "builtin",
        WorkflowSourceLayer.Global => "global",
        WorkflowSourceLayer.Repo => "repo",
        _ => "global"
    };

    public bool TryGetWorkflowCacheKeyAndTimestamp(string workflowRef, out string cacheKey, out DateTime? lastWriteUtc)
    {
        cacheKey = string.Empty;
        lastWriteUtc = null;

        if (!TryParseWorkflowRef(workflowRef, out WorkflowSourceLayer? explicitLayer, out string bareId, out _))
        {
            return false;
        }

        if (explicitLayer == WorkflowSourceLayer.Builtin)
        {
            if (_builtins.ContainsKey(bareId))
            {
                cacheKey = $"builtin:{bareId}";
                return true;
            }
            return false;
        }

        if (explicitLayer == WorkflowSourceLayer.Global)
        {
            return TryGetDiskTimestamp(WorkflowSourceLayer.Global, _globalRoot, bareId, out cacheKey, out lastWriteUtc);
        }

        if (explicitLayer == WorkflowSourceLayer.Repo)
        {
            return TryGetDiskTimestamp(WorkflowSourceLayer.Repo, RepoWorkflowsRoot, bareId, out cacheKey, out lastWriteUtc);
        }

        if (TryGetDiskTimestamp(WorkflowSourceLayer.Repo, RepoWorkflowsRoot, bareId, out cacheKey, out lastWriteUtc))
        {
            return true;
        }

        if (TryGetDiskTimestamp(WorkflowSourceLayer.Global, _globalRoot, bareId, out cacheKey, out lastWriteUtc))
        {
            return true;
        }

        if (_builtins.ContainsKey(bareId))
        {
            cacheKey = $"builtin:{bareId}";
            return true;
        }

        return false;
    }

    private static bool TryGetDiskTimestamp(
        WorkflowSourceLayer layer,
        string? rootDir,
        string bareId,
        out string cacheKey,
        out DateTime? lastWriteUtc)
    {
        cacheKey = string.Empty;
        lastWriteUtc = null;
        if (string.IsNullOrWhiteSpace(rootDir))
        {
            return false;
        }

        if (!TryResolveSandboxedPath(rootDir, bareId + ".yaml", out string? fullPath, out _) || fullPath is null)
        {
            return false;
        }

        if (!File.Exists(fullPath))
        {
            return false;
        }

        cacheKey = $"{LayerToPrefix(layer)}:{bareId}:{fullPath}";
        lastWriteUtc = File.GetLastWriteTimeUtc(fullPath);
        return true;
    }
}
