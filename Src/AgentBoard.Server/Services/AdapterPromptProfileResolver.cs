using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;

namespace AgentBoard.Server.Services;

/// <summary>
/// 按适配器名称或工单 ID 解析对应的提示词配置（解析不到时安全回退到 Generic）。
/// </summary>
public sealed class AdapterPromptProfileResolver
{
    private readonly HarnessAdapterRegistry _adapterRegistry;
    private readonly TaskBoardService? _boardService;

    public AdapterPromptProfileResolver(
        HarnessAdapterRegistry adapterRegistry,
        TaskBoardService? boardService = null)
    {
        _adapterRegistry = adapterRegistry;
        _boardService = boardService;
    }

    public HarnessPromptProfile ResolveForAdapter(string? adapterName)
    {
        if (!string.IsNullOrWhiteSpace(adapterName) &&
            _adapterRegistry.TryResolve(adapterName, out IHarnessAdapter? adapter) &&
            adapter is not null)
        {
            return adapter.Capabilities.PromptProfile ?? HarnessPromptProfile.Generic;
        }

        return HarnessPromptProfile.Generic;
    }

    public HarnessPromptProfile ResolveForTask(long taskId)
    {
        if (_boardService is not null)
        {
            TaskDetailSnapshot? detail = _boardService.GetTaskDetail(taskId);
            if (detail is not null)
            {
                return ResolveForAdapter(TaskBoardService.ResolveCurrentSessionAdapter(detail.Task));
            }
        }

        return HarnessPromptProfile.Generic;
    }

    public static string BuildWaitCommandInstruction(
        HarnessPromptProfile profile,
        string commandFieldName,
        string tailGuidance)
    {
        string waitGuidance = string.IsNullOrWhiteSpace(profile.WaitCommandGuidance)
            ? HarnessPromptProfile.Generic.WaitCommandGuidance
            : profile.WaitCommandGuidance.Trim();

        string core = $"请使用 {commandFieldName}：{waitGuidance}。{tailGuidance}";
        if (!string.IsNullOrWhiteSpace(profile.IdleNoticeGuidance))
        {
            return $"{core} {profile.IdleNoticeGuidance.Trim()}";
        }

        return core;
    }
}
