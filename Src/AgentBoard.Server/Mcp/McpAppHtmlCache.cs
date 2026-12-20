namespace AgentBoard.Server.Mcp;

/// <summary>
/// 共享 MCP App 前端单文件（mcp-app.html）磁盘读取与按修改时间缓存，消除多处重复加载逻辑。
/// </summary>
internal static class McpAppHtmlCache
{
    private const string ENV_APP_HTML_PATH = "AGENTBOARD_APP_HTML";
    private const string DEFAULT_APP_HTML_RELATIVE = "wwwroot/mcp-app.html";

    private const string FALLBACK_MISSING_HTML =
        "<!doctype html><html lang='zh-CN'><body style='background:#0f172a;color:#e2e8f0;font-family:sans-serif;padding:24px'><h3>未找到 mcp-app.html</h3><p>请先运行 Install.ps1 或在 McpAppUi 目录执行 npm run build。</p></body></html>";

    private static readonly Lock CacheLock = new();
    private static string? s_cachedPath;
    private static DateTime s_cachedWriteUtc;
    private static string? s_cachedContent;

    public static string Load(bool fallbackHtmlWhenMissing)
    {
        string targetPath = ResolveHtmlPath(throwIfMissing: !fallbackHtmlWhenMissing);
        if (!File.Exists(targetPath))
        {
            if (fallbackHtmlWhenMissing)
            {
                return FALLBACK_MISSING_HTML;
            }

            throw new FileNotFoundException($"未找到 MCP App 前端单文件：{targetPath}");
        }

        DateTime writeUtc = File.GetLastWriteTimeUtc(targetPath);
        lock (CacheLock)
        {
            if (s_cachedContent is not null &&
                string.Equals(s_cachedPath, targetPath, StringComparison.OrdinalIgnoreCase) &&
                s_cachedWriteUtc == writeUtc)
            {
                return s_cachedContent;
            }
        }

        string html = File.ReadAllText(targetPath);
        lock (CacheLock)
        {
            s_cachedPath = targetPath;
            s_cachedWriteUtc = writeUtc;
            s_cachedContent = html;
        }

        return html;
    }

    private static string ResolveHtmlPath(bool throwIfMissing)
    {
        string? envOverride = Environment.GetEnvironmentVariable(ENV_APP_HTML_PATH);
        if (!string.IsNullOrWhiteSpace(envOverride) && File.Exists(envOverride))
        {
            return Path.GetFullPath(envOverride);
        }

        string outputPath = Path.Combine(AppContext.BaseDirectory, DEFAULT_APP_HTML_RELATIVE);
        if (File.Exists(outputPath))
        {
            return Path.GetFullPath(outputPath);
        }

        string cwdPath = Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), DEFAULT_APP_HTML_RELATIVE));
        if (File.Exists(cwdPath) || !throwIfMissing)
        {
            return cwdPath;
        }

        throw new FileNotFoundException($"未找到 MCP App 前端单文件：{outputPath}");
    }
}
