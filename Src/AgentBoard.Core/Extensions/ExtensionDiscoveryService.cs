using System.Text;

namespace AgentBoard.Core.Extensions;

/// <summary>
/// 声明式扩展发现服务（优先级高 -> 低）：
/// 1) 主仓只读配置：<mainRepoRoot>/.agentboard/extensions/<id>/extension.json（严禁从隔离 Worktree 读取！）
/// 2) 用户全局配置：<userHome>/extensions/<id>/extension.json
/// 3) 内置只读示范扩展（builtin:repo-health-audit、builtin:delivery-manifest）
/// </summary>
public sealed class ExtensionDiscoveryService
{
    public const string EXTENSION_MANIFEST_FILE_NAME = "extension.json";

    private readonly string? _mainRepositoryRoot;
    private readonly string? _userHomeDirectory;

    public ExtensionDiscoveryService(string? mainRepositoryRoot, string? userHomeDirectory)
    {
        _mainRepositoryRoot = string.IsNullOrWhiteSpace(mainRepositoryRoot)
            ? null
            : Path.GetFullPath(mainRepositoryRoot);
        _userHomeDirectory = string.IsNullOrWhiteSpace(userHomeDirectory)
            ? null
            : Path.GetFullPath(userHomeDirectory);
    }

    public ExtensionDiscoverySnapshot Discover()
    {
        List<DiscoveredExtension> all = [];
        List<ExtensionDiscoveryIssue> issues = [];
        Dictionary<string, string> activeRefById = new(StringComparer.Ordinal);

        // 1. 主仓层（高优先级；仅信任已登记主仓目录，绝不扫描任何 Worktree）
        if (!string.IsNullOrWhiteSpace(_mainRepositoryRoot))
        {
            string repoExtRoot = Path.Combine(_mainRepositoryRoot, ".agentboard", "extensions");
            ScanDirectory(repoExtRoot, ExtensionLayer.Repo, activeRefById, all, issues);
        }

        // 2. 用户全局层（中优先级）
        if (!string.IsNullOrWhiteSpace(_userHomeDirectory))
        {
            string globalExtRoot = Path.Combine(_userHomeDirectory, "extensions");
            ScanDirectory(globalExtRoot, ExtensionLayer.Global, activeRefById, all, issues);
        }

        // 3. 内置层（低优先级）
        foreach (DiscoveredExtension builtin in BuiltinExtensionCatalog.GetBuiltins())
        {
            bool shadowed = activeRefById.TryGetValue(builtin.Id, out string? winnerRef);
            if (!shadowed)
            {
                activeRefById[builtin.Id] = builtin.Ref;
            }

            all.Add(new DiscoveredExtension
            {
                Ref = builtin.Ref,
                Id = builtin.Id,
                Layer = ExtensionLayer.Builtin,
                SourcePath = null,
                ManifestSha256 = builtin.ManifestSha256,
                Manifest = builtin.Manifest,
                Shadowed = shadowed,
                ShadowedByRef = shadowed ? winnerRef : null
            });
        }

        List<DiscoveredExtension> active = all.Where(e => !e.Shadowed).ToList();
        return new ExtensionDiscoverySnapshot
        {
            Active = active,
            All = all,
            Issues = issues
        };
    }

    public DiscoveredExtension ResolveRequired(string extensionRef)
    {
        if (string.IsNullOrWhiteSpace(extensionRef))
        {
            throw ExtensionException.InvalidInput("缺少必填参数 extensionRef。");
        }

        string trimmed = extensionRef.Trim();
        ExtensionDiscoverySnapshot snapshot = Discover();

        // 精确按 layer:id 匹配（支持直接引用被遮蔽的 builtin:<id> 或 global:<id>）
        DiscoveredExtension? exact = snapshot.All.FirstOrDefault(e =>
            string.Equals(e.Ref, trimmed, StringComparison.OrdinalIgnoreCase));
        if (exact is not null)
        {
            return exact;
        }

        // 按纯 id 匹配最高优先级生效扩展
        DiscoveredExtension? byId = snapshot.Active.FirstOrDefault(e =>
            string.Equals(e.Id, trimmed, StringComparison.OrdinalIgnoreCase));
        if (byId is not null)
        {
            return byId;
        }

        // 若该扩展存在但校验失败，把具体校验错误直接暴露给调用方，避免误报 404
        ExtensionDiscoveryIssue? matchingIssue = snapshot.Issues.FirstOrDefault(issue =>
            issue.SourcePath.Contains($"{Path.DirectorySeparatorChar}{trimmed}{Path.DirectorySeparatorChar}", StringComparison.OrdinalIgnoreCase) ||
            issue.SourcePath.Contains($"/{trimmed}/", StringComparison.OrdinalIgnoreCase));
        if (matchingIssue is not null)
        {
            if (string.Equals(matchingIssue.Code, ExtensionProtocolConsts.ERR_FORBIDDEN, StringComparison.Ordinal))
            {
                throw ExtensionException.Forbidden(matchingIssue.Message, new { extensionRef = trimmed, sourcePath = matchingIssue.SourcePath });
            }

            throw ExtensionException.InvalidInput(matchingIssue.Message, new { extensionRef = trimmed, sourcePath = matchingIssue.SourcePath });
        }

        throw ExtensionException.NotFound(
            $"找不到扩展 '{trimmed}'。",
            new
            {
                extensionRef = trimmed,
                available = snapshot.Active.Select(e => e.Ref).ToArray()
            });
    }

    private static void ScanDirectory(
        string extensionsRoot,
        ExtensionLayer layer,
        Dictionary<string, string> activeRefById,
        List<DiscoveredExtension> all,
        List<ExtensionDiscoveryIssue> issues)
    {
        if (!Directory.Exists(extensionsRoot))
        {
            return;
        }

        string fullRoot = Path.GetFullPath(extensionsRoot);
        string layerPrefix = layer switch
        {
            ExtensionLayer.Repo => "repo",
            ExtensionLayer.Global => "global",
            _ => "builtin"
        };

        string[] subdirs;
        try
        {
            subdirs = Directory.GetDirectories(fullRoot).OrderBy(d => d, StringComparer.OrdinalIgnoreCase).ToArray();
        }
        catch (Exception ex)
        {
            issues.Add(new ExtensionDiscoveryIssue
            {
                Layer = layer,
                SourcePath = fullRoot,
                Code = ExtensionProtocolConsts.ERR_INVALID_INPUT,
                Message = $"扫描扩展目录失败：{ex.Message}"
            });
            return;
        }

        foreach (string subdir in subdirs)
        {
            string dirName = Path.GetFileName(subdir);
            // 拒绝目录级符号链接/Windows Junction 逃逸出受信任扩展根目录
            DirectoryInfo subdirInfo = new(subdir);
            if (!string.IsNullOrWhiteSpace(subdirInfo.LinkTarget))
            {
                issues.Add(new ExtensionDiscoveryIssue
                {
                    Layer = layer,
                    SourcePath = subdir,
                    Code = ExtensionProtocolConsts.ERR_FORBIDDEN,
                    Message = $"拒绝加载符号链接扩展目录：{subdir}"
                });
                continue;
            }

            string manifestPath = Path.GetFullPath(Path.Combine(subdir, EXTENSION_MANIFEST_FILE_NAME));
            if (!IsPathInsideRoot(manifestPath, fullRoot))
            {
                issues.Add(new ExtensionDiscoveryIssue
                {
                    Layer = layer,
                    SourcePath = manifestPath,
                    Code = ExtensionProtocolConsts.ERR_FORBIDDEN,
                    Message = $"扩展清单路径越界：{manifestPath}"
                });
                continue;
            }

            if (!File.Exists(manifestPath))
            {
                continue;
            }

            // 拒绝符号链接跳出受信任扩展根目录
            FileInfo manifestInfo = new(manifestPath);
            if (!string.IsNullOrWhiteSpace(manifestInfo.LinkTarget))
            {
                issues.Add(new ExtensionDiscoveryIssue
                {
                    Layer = layer,
                    SourcePath = manifestPath,
                    Code = ExtensionProtocolConsts.ERR_FORBIDDEN,
                    Message = $"拒绝加载符号链接扩展清单：{manifestPath}"
                });
                continue;
            }

            try
            {
                string rawJson = File.ReadAllText(manifestPath, Encoding.UTF8);
                (ExtensionManifest manifest, string sha256) = ExtensionManifestValidator.ParseAndValidate(rawJson, manifestPath);

                // 目录名必须与 manifest.id 严格一致，防止目录伪造与覆盖混淆
                if (!string.Equals(dirName, manifest.Id, StringComparison.Ordinal))
                {
                    throw ExtensionException.InvalidInput(
                        $"扩展目录名 '{dirName}' 必须与清单 id '{manifest.Id}' 一致。",
                        new { directory = dirName, id = manifest.Id });
                }

                string extRef = $"{layerPrefix}:{manifest.Id}";
                bool shadowed = activeRefById.TryGetValue(manifest.Id, out string? winnerRef);
                if (!shadowed)
                {
                    activeRefById[manifest.Id] = extRef;
                }

                all.Add(new DiscoveredExtension
                {
                    Ref = extRef,
                    Id = manifest.Id,
                    Layer = layer,
                    SourcePath = manifestPath,
                    ManifestSha256 = sha256,
                    Manifest = manifest,
                    Shadowed = shadowed,
                    ShadowedByRef = shadowed ? winnerRef : null
                });
            }
            catch (ExtensionException ex)
            {
                issues.Add(new ExtensionDiscoveryIssue
                {
                    Layer = layer,
                    SourcePath = manifestPath,
                    Code = ex.Code,
                    Message = ex.Message
                });
            }
            catch (Exception ex)
            {
                issues.Add(new ExtensionDiscoveryIssue
                {
                    Layer = layer,
                    SourcePath = manifestPath,
                    Code = ExtensionProtocolConsts.ERR_INVALID_INPUT,
                    Message = $"加载扩展清单失败：{ex.Message}"
                });
            }
        }
    }

    private static bool IsPathInsideRoot(string candidateFullPath, string rootFullPath)
    {
        string normRoot = rootFullPath.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        return candidateFullPath.StartsWith(normRoot, OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal);
    }
}
