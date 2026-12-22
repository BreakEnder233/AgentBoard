using System.Text;
using AgentBoard.Workflow.Dsl;
using AgentBoard.Workflow.Storage;

namespace AgentBoard.Workflow.Engine;

public sealed record WorkflowLoadedContextPrefixFile(
    string RelativePath,
    string? Content,
    int ByteLength,
    bool Found,
    bool Truncated = false,
    string? Note = null);

public sealed record WorkflowLoadedContextPrefix(
    string Markdown,
    int TotalBytes,
    IReadOnlyList<WorkflowLoadedContextPrefixFile> Files);

/// <summary>
/// 顶层 contextPrefix 文件加载器（独立于零 I/O 的 WorkflowPromptComposer）：
/// 按声明顺序在沙箱内只读加载背景文件、严格防符号链接逃逸，并按 UTF-8 字节预算确定性截断，最大化 Prefix Cache 命中率。
/// </summary>
public static class WorkflowContextPrefixLoader
{
    public static WorkflowLoadedContextPrefix Load(
        CompiledWorkflowContextPrefix? spec,
        string? workspaceRoot,
        string? storageDir = null,
        WorkflowTemplateContext? inputsContext = null)
    {
        if (spec is null || spec.Files.Count == 0)
        {
            return new WorkflowLoadedContextPrefix(string.Empty, 0, []);
        }

        int budgetBytes = Math.Clamp(
            spec.MaxBytes,
            WorkflowLimits.MinContextPrefixMaxBytes,
            WorkflowLimits.MaxContextPrefixMaxBytes);

        StringBuilder sb = new();
        List<WorkflowLoadedContextPrefixFile> loadedFiles = [];
        int usedBytes = 0;

        foreach (string rawPattern in spec.Files.Take(WorkflowLimits.MaxContextPrefixFiles))
        {
            string rendered = inputsContext is not null && WorkflowTemplateRenderer.ContainsTemplateToken(rawPattern)
                ? WorkflowTemplateRenderer.Render(rawPattern, inputsContext).Trim()
                : rawPattern.Trim();

            if (string.IsNullOrWhiteSpace(rendered))
            {
                continue;
            }

            (string? fullPath, string? errorNote) = ResolveSandboxedContextFile(rendered, workspaceRoot, storageDir);
            if (fullPath is null)
            {
                loadedFiles.Add(new WorkflowLoadedContextPrefixFile(
                    rendered,
                    Content: null,
                    ByteLength: 0,
                    Found: false,
                    Note: errorNote));

                if (spec.IncludeMissingHint)
                {
                    string hintBlock = $"- *(上下文文件缺失/不可读)* `{rendered}`{(string.IsNullOrWhiteSpace(errorNote) ? string.Empty : $"（{errorNote}）")}";
                    string candidate = sb.Length == 0 ? hintBlock : "\n\n" + hintBlock;
                    int hintBytes = Encoding.UTF8.GetByteCount(candidate);
                    if (usedBytes + hintBytes <= budgetBytes)
                    {
                        sb.Append(candidate);
                        usedBytes += hintBytes;
                    }
                }

                continue;
            }

            string rawText;
            try
            {
                rawText = File.ReadAllText(fullPath, Encoding.UTF8).TrimStart('\uFEFF').Trim();
            }
            catch (Exception ex)
            {
                loadedFiles.Add(new WorkflowLoadedContextPrefixFile(
                    rendered,
                    Content: null,
                    ByteLength: 0,
                    Found: false,
                    Note: ex.Message));
                continue;
            }

            string header = $"#### Context File: `{rendered}`\n";
            string separator = sb.Length == 0 ? string.Empty : "\n\n";
            int overheadBytes = Encoding.UTF8.GetByteCount(separator) + Encoding.UTF8.GetByteCount(header);
            int remaining = budgetBytes - usedBytes - overheadBytes;
            if (remaining <= 0)
            {
                loadedFiles.Add(new WorkflowLoadedContextPrefixFile(
                    rendered,
                    Content: null,
                    ByteLength: 0,
                    Found: true,
                    Truncated: true,
                    Note: "超出 contextPrefix 字节预算已省略"));
                break;
            }

            int contentBytes = Encoding.UTF8.GetByteCount(rawText);
            bool truncated = contentBytes > remaining;
            string effectiveText = truncated ? TruncateUtf8Bytes(rawText, remaining) : rawText;
            int effectiveBytes = Encoding.UTF8.GetByteCount(effectiveText);

            sb.Append(separator).Append(header).Append(effectiveText);
            usedBytes += overheadBytes + effectiveBytes;

            loadedFiles.Add(new WorkflowLoadedContextPrefixFile(
                rendered,
                effectiveText,
                effectiveBytes,
                Found: true,
                Truncated: truncated));

            if (truncated)
            {
                break;
            }
        }

        string markdown = sb.ToString();
        return new WorkflowLoadedContextPrefix(markdown, Encoding.UTF8.GetByteCount(markdown), loadedFiles);
    }

    private static (string? FullPath, string? ErrorNote) ResolveSandboxedContextFile(
        string rawPath,
        string? workspaceRoot,
        string? storageDir)
    {
        string scope = "auto";
        string relPath = rawPath;
        if (relPath.StartsWith("workspace:", StringComparison.OrdinalIgnoreCase))
        {
            scope = "workspace";
            relPath = relPath["workspace:".Length..].Trim();
        }
        else if (relPath.StartsWith("storage:", StringComparison.OrdinalIgnoreCase))
        {
            scope = "storage";
            relPath = relPath["storage:".Length..].Trim();
        }

        if (string.IsNullOrWhiteSpace(relPath))
        {
            return (null, "路径为空");
        }

        static (bool Found, string? Path, bool Violation, string? Err) TryRoot(string root, string rel)
        {
            if (!WorkflowLibraryStore.TryResolveSandboxedPath(root, rel, out string? full, out string? pathErr) || full is null)
            {
                return (false, null, true, pathErr ?? "路径越出沙箱");
            }

            if (!WorkflowLibraryStore.EnsureNoSymlinkEscape(root, full, out string? symErr))
            {
                return (false, null, true, symErr ?? "检测到符号链接逃逸");
            }

            return File.Exists(full) ? (true, full, false, null) : (false, null, false, null);
        }

        if (scope == "storage")
        {
            if (string.IsNullOrWhiteSpace(storageDir))
            {
                return (null, "未配置存储目录");
            }

            var res = TryRoot(storageDir, relPath);
            return res.Found ? (res.Path, null) : (null, res.Err ?? "文件不存在");
        }

        if (scope == "workspace")
        {
            if (string.IsNullOrWhiteSpace(workspaceRoot))
            {
                return (null, "未配置工作区目录");
            }

            var res = TryRoot(workspaceRoot, relPath);
            return res.Found ? (res.Path, null) : (null, res.Err ?? "文件不存在");
        }

        // auto: workspace first, then storage
        if (!string.IsNullOrWhiteSpace(workspaceRoot))
        {
            var wsRes = TryRoot(workspaceRoot, relPath);
            if (wsRes.Found)
            {
                return (wsRes.Path, null);
            }

            if (wsRes.Violation)
            {
                return (null, wsRes.Err);
            }
        }

        if (!string.IsNullOrWhiteSpace(storageDir))
        {
            var stRes = TryRoot(storageDir, relPath);
            if (stRes.Found)
            {
                return (stRes.Path, null);
            }

            if (stRes.Violation)
            {
                return (null, stRes.Err);
            }
        }

        return (null, "文件不存在");
    }

    private static string TruncateUtf8Bytes(string text, int maxBytes)
    {
        if (string.IsNullOrEmpty(text) || maxBytes <= 0)
        {
            return string.Empty;
        }

        if (Encoding.UTF8.GetByteCount(text) <= maxBytes)
        {
            return text;
        }

        const string suffix = "\n...(truncated)";
        int suffixBytes = Encoding.UTF8.GetByteCount(suffix);
        int targetBytes = Math.Max(0, maxBytes - suffixBytes);
        StringBuilder sb = new();
        int current = 0;
        foreach (Rune rune in text.EnumerateRunes())
        {
            int len = rune.Utf8SequenceLength;
            if (current + len > targetBytes)
            {
                break;
            }

            sb.Append(rune);
            current += len;
        }

        return sb.Length > 0 ? sb.Append(suffix).ToString() : string.Empty;
    }
}
