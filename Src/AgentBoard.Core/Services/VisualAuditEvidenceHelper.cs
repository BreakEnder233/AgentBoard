using System.Text;
using AgentBoard.Core.Configuration;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public sealed record VisualEvidenceFileInfo(
    long OwnerTaskId,
    string RelativePath,
    string FullPath,
    long SizeBytes,
    DateTimeOffset LastWriteUtc);

public sealed record VisualAuditInspectionContext(
    IReadOnlyList<string> MatchedVisualAssets,
    IReadOnlyList<VisualEvidenceFileInfo> EvidenceFiles,
    string? RubricDocRelativePath,
    string? RubricDocFullPath)
{
    public bool HasVisualAssets => MatchedVisualAssets.Count > 0;
    public bool HasVisualEvidence => EvidenceFiles.Count > 0;
}

/// <summary>
/// VCS 中立的视觉/渲染资产审查上下文辅助类：
/// 负责识别命中视觉资产路径的改动文件、扫描父单/子单受管存储区中的渲染截图与对比图板、
/// 安全解析视觉评审宪章文档路径，并生成注入独立 Diff 审查与父单独立审计 Prompt 的视觉核验指引。
/// </summary>
public static class VisualAuditEvidenceHelper
{
    private const int MAX_REPORTED_EVIDENCE_FILES = 48;
    private const int MAX_REPORTED_VISUAL_ASSETS = 40;

    public static VisualAuditInspectionContext Inspect(
        IReadOnlyCollection<string>? changedPaths,
        TaskStorageService storageService,
        long primaryTaskId,
        IReadOnlyList<TaskItem>? effectiveSubtasks,
        string repositoryRoot,
        string? activeWorktreePath,
        VisualAuditConfig? config)
    {
        ArgumentNullException.ThrowIfNull(storageService);
        VisualAuditConfig cfg = config ?? new VisualAuditConfig();

        List<string> matchedAssets = FindMatchedVisualAssets(changedPaths, cfg);
        List<VisualEvidenceFileInfo> evidence = DiscoverVisualEvidenceInStorage(
            storageService,
            primaryTaskId,
            effectiveSubtasks,
            cfg);
        (string? rubricRel, string? rubricFull) = TryResolveRubricDocPath(
            repositoryRoot,
            activeWorktreePath,
            cfg);

        return new VisualAuditInspectionContext(
            MatchedVisualAssets: matchedAssets,
            EvidenceFiles: evidence,
            RubricDocRelativePath: rubricRel,
            RubricDocFullPath: rubricFull);
    }

    public static List<string> FindMatchedVisualAssets(
        IReadOnlyCollection<string>? changedPaths,
        VisualAuditConfig? config)
    {
        if (changedPaths is null || changedPaths.Count == 0)
        {
            return [];
        }

        IReadOnlyList<string> patterns = config?.AssetPathPatterns is { Count: > 0 }
            ? config.AssetPathPatterns
            : [];
        if (patterns.Count == 0)
        {
            return [];
        }

        ScopePathMatcher.ScopeRuleSet ruleSet = ScopePathMatcher.Compile(patterns);
        HashSet<string> matched = new(StringComparer.OrdinalIgnoreCase);
        foreach (string raw in changedPaths)
        {
            string normalized = ScopePathMatcher.NormalizePath(raw, allowTrailingSlash: false);
            if (!string.IsNullOrEmpty(normalized) && ruleSet.IsMatch(normalized))
            {
                matched.Add(normalized);
            }
        }

        return matched.OrderBy(p => p, StringComparer.OrdinalIgnoreCase).ToList();
    }

    public static List<VisualEvidenceFileInfo> DiscoverVisualEvidenceInStorage(
        TaskStorageService storageService,
        long primaryTaskId,
        IReadOnlyList<TaskItem>? effectiveSubtasks,
        VisualAuditConfig? config)
    {
        IReadOnlyList<string> patterns = config?.EvidencePathPatterns is { Count: > 0 }
            ? config.EvidencePathPatterns
            : [];
        if (patterns.Count == 0)
        {
            return [];
        }

        ScopePathMatcher.ScopeRuleSet ruleSet = ScopePathMatcher.Compile(patterns);
        List<long> taskIdsToScan = [primaryTaskId];
        if (effectiveSubtasks is { Count: > 0 })
        {
            foreach (TaskItem sub in effectiveSubtasks)
            {
                if (sub.Status != Enum_TaskStatus.Cancelled && sub.Id > 0 && sub.Id != primaryTaskId)
                {
                    taskIdsToScan.Add(sub.Id);
                }
            }
        }

        List<VisualEvidenceFileInfo> results = [];
        foreach (long tid in taskIdsToScan.Distinct())
        {
            string storageDir;
            try
            {
                storageDir = storageService.GetTaskStorageDir(tid, createIfMissing: false);
            }
            catch
            {
                continue;
            }

            if (string.IsNullOrWhiteSpace(storageDir) || !Directory.Exists(storageDir))
            {
                continue;
            }

            IEnumerable<string> files;
            try
            {
                files = Directory.EnumerateFiles(storageDir, "*", SearchOption.AllDirectories);
            }
            catch
            {
                continue;
            }

            foreach (string fullPath in files)
            {
                string rel = Path.GetRelativePath(storageDir, fullPath).Replace('\\', '/');
                if (string.IsNullOrWhiteSpace(rel) || IsInternalStoragePath(rel))
                {
                    continue;
                }

                if (!ruleSet.IsMatch(rel))
                {
                    continue;
                }

                try
                {
                    FileInfo info = new(fullPath);
                    if (!info.Exists || info.Length <= 0)
                    {
                        continue;
                    }

                    results.Add(new VisualEvidenceFileInfo(
                        OwnerTaskId: tid,
                        RelativePath: rel,
                        FullPath: fullPath,
                        SizeBytes: info.Length,
                        LastWriteUtc: info.LastWriteTimeUtc));
                }
                catch
                {
                    // 忽略无法访问的瞬态文件。
                }
            }
        }

        return results
            .OrderByDescending(f => f.OwnerTaskId == primaryTaskId)
            .ThenByDescending(f => f.LastWriteUtc)
            .ThenBy(f => f.RelativePath, StringComparer.OrdinalIgnoreCase)
            .Take(MAX_REPORTED_EVIDENCE_FILES)
            .ToList();
    }

    public static (string? RelativePath, string? FullPath) TryResolveRubricDocPath(
        string repositoryRoot,
        string? activeWorktreePath,
        VisualAuditConfig? config)
    {
        if (config is null || string.IsNullOrWhiteSpace(config.RubricDocPath))
        {
            return (null, null);
        }

        string rawRel = config.RubricDocPath.Trim().Replace('\\', '/');
        if (Path.IsPathRooted(rawRel) || rawRel.StartsWith("../", StringComparison.Ordinal) || rawRel.Contains("/../", StringComparison.Ordinal))
        {
            return (null, null);
        }

        string[] probeRoots = !string.IsNullOrWhiteSpace(activeWorktreePath) && Directory.Exists(activeWorktreePath)
            ? [activeWorktreePath, repositoryRoot]
            : [repositoryRoot];

        foreach (string root in probeRoots)
        {
            if (string.IsNullOrWhiteSpace(root) || !Directory.Exists(root))
            {
                continue;
            }

            string fullRoot = Path.GetFullPath(root);
            string rootPrefix = fullRoot.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
                + Path.DirectorySeparatorChar;
            string candidate = Path.GetFullPath(Path.Combine(fullRoot, rawRel));
            StringComparison cmp = OperatingSystem.IsWindows()
                ? StringComparison.OrdinalIgnoreCase
                : StringComparison.Ordinal;
            if (!candidate.StartsWith(rootPrefix, cmp))
            {
                continue;
            }

            if (File.Exists(candidate))
            {
                return (rawRel, candidate);
            }
        }

        return (rawRel, null);
    }

    public static void AppendVisualReviewGuidanceSection(
        StringBuilder sb,
        VisualAuditInspectionContext ctx,
        bool isParentAudit,
        bool capAutoConvergeDisabledForVisual)
    {
        if (!ctx.HasVisualAssets && !ctx.HasVisualEvidence)
        {
            return;
        }

        sb.AppendLine();
        sb.AppendLine("## 视觉与渲染资产实图核验要求（严禁仅凭文本 Diff 放行）");
        if (ctx.HasVisualAssets)
        {
            sb.AppendLine($"- **命中视觉/渲染资产改动（共 {ctx.MatchedVisualAssets.Count} 个）**：纯文本 Unified Diff 无法反映 3D 模型轮廓、材质贴图、着色器光影、墨线与 UI 渲染效果，严禁仅凭脚本代码或数值自检日志签发 `Passed`。");
            foreach (string asset in ctx.MatchedVisualAssets.Take(MAX_REPORTED_VISUAL_ASSETS))
            {
                sb.AppendLine($"  - `{asset}`");
            }
            if (ctx.MatchedVisualAssets.Count > MAX_REPORTED_VISUAL_ASSETS)
            {
                sb.AppendLine($"  - … 等共 {ctx.MatchedVisualAssets.Count} 个视觉资产");
            }
        }

        if (!string.IsNullOrWhiteSpace(ctx.RubricDocRelativePath))
        {
            sb.AppendLine(!string.IsNullOrWhiteSpace(ctx.RubricDocFullPath)
                ? $"- **仓库视觉验收宪章（必读并逐条对照）**：`{ctx.RubricDocRelativePath}`（路径：`{ctx.RubricDocFullPath}`）"
                : $"- **仓库视觉验收宪章**：`{ctx.RubricDocRelativePath}`");
        }

        if (ctx.HasVisualEvidence)
        {
            sb.AppendLine($"- **工单存储区已检出渲染图/对比图证据（共 {ctx.EvidenceFiles.Count} 张，必须亲自读图核验）**：请使用只读看图/读文件能力逐张检查下方渲染图与对比图板，定位具体画面区域与部件缺陷，严禁不看图直接通过：");
            foreach (VisualEvidenceFileInfo img in ctx.EvidenceFiles)
            {
                double kb = img.SizeBytes / 1024.0;
                sb.AppendLine($"  - `[task-{img.OwnerTaskId}] {img.RelativePath}`（{kb:0.#} KB，更新于 `{img.LastWriteUtc:yyyy-MM-dd HH:mm:ss}Z`）-> `{img.FullPath}`");
            }
        }
        else if (ctx.HasVisualAssets)
        {
            sb.AppendLine("- **⚠️ 视觉证据缺失警告**：当前工单及关联子单的受管存储区内**未检出任何渲染图/对比图板（PNG/JPG/WEBP）**！你无法仅凭文本 Diff 确认实际画面与原图还原度。若改动影响可见画面且缺少实机渲染证据，请明确指出视觉证据缺失并返回 `NeedsChanges`（标为 `[P1]`）要求补拍并上传渲染图后再复审，严禁盲审放水！");
        }

        if (isParentAudit && capAutoConvergeDisabledForVisual)
        {
            sb.AppendLine("- **视觉单终轮防放水红线**：本父单涉及视觉/渲染资产改动，**已自动禁用终轮自动收敛**；任何未解视觉/几何硬伤（`[P1]` 及以上）在上限轮均不得降级为 `[Nit]` 放行，须如实判 `NeedsChanges`/`Blocked` 交人类裁决。");
        }
    }

    private static bool IsInternalStoragePath(string relativePath)
    {
        string normalized = relativePath.Replace('\\', '/').TrimStart('/');
        return normalized.StartsWith(BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME + "/", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalized, BoardCoreConsts.INTERNAL_STORAGE_DIR_NAME, StringComparison.OrdinalIgnoreCase);
    }
}
