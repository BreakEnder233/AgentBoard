using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;

namespace AgentBoard.Adapters.Cli;

public sealed class CliHarnessProfile
{
    public required string Name { get; init; }
    public required string Executable { get; init; }
    public required IReadOnlyList<string> ArgumentTemplates { get; init; }
    public IReadOnlyList<string> ResumeArgumentTemplates { get; init; } = [];
    public IReadOnlyList<string> StdinArgumentTemplates { get; init; } = [];
    public IReadOnlyList<string> StdinResumeArgumentTemplates { get; init; } = [];
    public string? ModelArgumentFlag { get; init; }
    public int ModelFlagInsertIndex { get; init; }
    public IReadOnlyList<string> ReadOnlyExtraArguments { get; init; } = [];
    public int ReadOnlyFlagInsertIndex { get; init; }
    public IReadOnlyDictionary<string, string>? ModelAliasMap { get; init; }
    public IReadOnlyList<AdapterModelOption> BuiltInModels { get; init; } = [];
    public Func<CancellationToken, Task<IReadOnlyList<AdapterModelOption>>>? DynamicModelDiscoverer { get; init; }
    public bool UseGuidSessionId { get; init; }
    public string OpenHintTemplate { get; init; } = string.Empty;
    public HarnessPromptProfile? PromptProfile { get; init; }

    /// <summary>
    /// 是否支持按本适配器签发的 SessionId 原地续发消息。
    /// 仅当 <see cref="UseGuidSessionId"/> 为 true（由 CLI 真实识别该会话 ID，如 Claude Code）
    /// 且配置了续发参数模板时返回 true；非 GUID 伪会话 ID（如 Codex）必须诚实返回 false。
    /// </summary>
    public bool SupportsSessionResume =>
        UseGuidSessionId &&
        (ResumeArgumentTemplates.Count > 0 || StdinResumeArgumentTemplates.Count > 0);
}
