using AgentBoard.Adapters.Constants;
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
    public IReadOnlyList<string> WriteModeExtraArguments { get; init; } = [];
    public int WriteModeFlagInsertIndex { get; init; }
    public IReadOnlyList<string> StrictReadOnlyExtraArguments { get; init; } = [];
    public IReadOnlyList<string> InteractiveReadOnlyExtraArguments { get; init; } = [];
    public IReadOnlyList<string> ReadOnlyExtraArguments { get; init; } = [];
    public int ReadOnlyFlagInsertIndex { get; init; }
    public bool PrependInteractiveReadOnlyPromptNotice { get; init; }
    public IReadOnlyDictionary<string, string>? ModelAliasMap { get; init; }
    public IReadOnlyList<AdapterModelOption> BuiltInModels { get; init; } = [];
    public Func<CancellationToken, Task<IReadOnlyList<AdapterModelOption>>>? DynamicModelDiscoverer { get; init; }
    public bool UseGuidSessionId { get; init; }
    public bool CaptureNativeSessionIdFromOutput { get; init; }
    public bool SupportsLiveSteering { get; init; }
    public string? SteeringDegradationReason { get; init; }
    public string? SessionIdStorePath { get; init; }
    public string OpenHintTemplate { get; init; } = string.Empty;
    public HarnessPromptProfile? PromptProfile { get; init; }

    /// <summary>
    /// 是否支持按本适配器签发的 SessionId 原地续发消息。
    /// 当 <see cref="UseGuidSessionId"/> 为 true（由 CLI 真实识别该会话 ID，如 Claude Code），
    /// 或 <see cref="CaptureNativeSessionIdFromOutput"/> 为 true（从输出实时捕获原生会话 ID 如 Codex thread_id），
    /// 且配置了续发参数模板时返回 true。
    /// </summary>
    public bool SupportsSessionResume =>
        (UseGuidSessionId || CaptureNativeSessionIdFromOutput) &&
        (ResumeArgumentTemplates.Count > 0 || StdinResumeArgumentTemplates.Count > 0);

    public static CliHarnessProfile CreateClaudeCodeProfile(
        string? sessionIdStorePath = null,
        string executable = "claude") => new()
    {
        Name = AdapterConsts.ADAPTER_CLAUDE_CODE,
        Executable = executable,
        ArgumentTemplates = ["--session-id", "{sessionId}", "--output-format", "stream-json", "--verbose", "-p", "{prompt}"],
        ResumeArgumentTemplates = ["--resume", "{sessionId}", "--output-format", "stream-json", "--verbose", "-p", "{prompt}"],
        StdinArgumentTemplates = ["--session-id", "{sessionId}", "--output-format", "stream-json", "--verbose", "-p"],
        StdinResumeArgumentTemplates = ["--resume", "{sessionId}", "--output-format", "stream-json", "--verbose", "-p"],
        ModelArgumentFlag = "--model",
        ModelFlagInsertIndex = 0,
        WriteModeExtraArguments = ["--allowedTools", "Bash(agentboard *)"],
        WriteModeFlagInsertIndex = 0,
        StrictReadOnlyExtraArguments =
        [
            "--permission-mode", "dontAsk",
            "--disallowedTools", "Edit", "Write", "NotebookEdit",
            "--allowedTools", "Read", "Glob", "Grep", "LS",
            "Bash(git status*)", "Bash(git diff*)", "Bash(git log*)", "Bash(git show*)"
        ],
        InteractiveReadOnlyExtraArguments =
        [
            "--permission-mode", "dontAsk",
            "--disallowedTools", "Edit", "Write", "NotebookEdit",
            "--allowedTools", "Read", "Glob", "Grep", "LS",
            "Bash(git status*)", "Bash(git diff*)", "Bash(git log*)", "Bash(git show*)",
            "Bash(agentboard *)"
        ],
        ReadOnlyExtraArguments =
        [
            "--permission-mode", "dontAsk",
            "--disallowedTools", "Edit", "Write", "NotebookEdit",
            "--allowedTools", "Read", "Glob", "Grep", "LS",
            "Bash(git status*)", "Bash(git diff*)", "Bash(git log*)", "Bash(git show*)"
        ],
        ReadOnlyFlagInsertIndex = 0,
        ModelAliasMap = CliModelDiscovery.BuildClaudeCodeAliasMap(),
        BuiltInModels = CliModelDiscovery.BuildClaudeCodeBuiltInModels(),
        DynamicModelDiscoverer = ct => CliModelDiscovery.DiscoverClaudeCodeModelsAsync(cancellationToken: ct),
        UseGuidSessionId = true,
        SupportsLiveSteering = false,
        SteeringDegradationReason = "Claude Code CLI 为一次性无交互子进程，运行中无法安全中插输入；补充指令已安全排队至下一步骤边界注入。",
        SessionIdStorePath = sessionIdStorePath,
        OpenHintTemplate = "claude --resume {sessionId}",
        PromptProfile = HarnessPromptProfile.ClaudeCode
    };

    public static CliHarnessProfile CreateCodexProfile(
        string? sessionIdStorePath = null,
        string executable = "codex") => new()
    {
        Name = AdapterConsts.ADAPTER_CODEX,
        Executable = executable,
        ArgumentTemplates = ["exec", "--json", "{prompt}"],
        ResumeArgumentTemplates = ["exec", "resume", "--json", "{sessionId}", "{prompt}"],
        StdinArgumentTemplates = ["exec", "--json", "-"],
        StdinResumeArgumentTemplates = ["exec", "resume", "--json", "{sessionId}", "-"],
        ModelArgumentFlag = "-m",
        ModelFlagInsertIndex = 1,
        WriteModeExtraArguments = ["-s", "workspace-write", "-c", "sandbox_workspace_write.network_access=true"],
        WriteModeFlagInsertIndex = 1,
        StrictReadOnlyExtraArguments = ["-s", "read-only"],
        InteractiveReadOnlyExtraArguments = ["-s", "workspace-write", "-c", "sandbox_workspace_write.network_access=true"],
        ReadOnlyExtraArguments = ["-s", "read-only"],
        ReadOnlyFlagInsertIndex = 1,
        PrependInteractiveReadOnlyPromptNotice = true,
        BuiltInModels = CliModelDiscovery.BuildCodexBuiltInModels(),
        DynamicModelDiscoverer = ct => CliModelDiscovery.DiscoverCodexModelsAsync(cancellationToken: ct),
        CaptureNativeSessionIdFromOutput = true,
        SupportsLiveSteering = false,
        SteeringDegradationReason = "Codex CLI 为一次性无交互子进程，运行中无法安全中插输入；补充指令已安全排队至下一步骤边界注入。",
        SessionIdStorePath = sessionIdStorePath,
        OpenHintTemplate = "codex resume {sessionId}",
        PromptProfile = HarnessPromptProfile.Codex
    };
}
