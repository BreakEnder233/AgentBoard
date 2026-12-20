using System.Text.Json;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Server.Services;

namespace AgentBoard.Server.Mcp;

/// <summary>
/// 性能计划、手动启动排队工单与快进本地 main 的 MCP UI 工具处理器。
/// </summary>
internal sealed class BoardMcpPerformanceHandler
{
    private readonly PerformancePlanService? _performancePlanService;
    private readonly TaskExecutionCoordinator? _coordinator;

    public BoardMcpPerformanceHandler(
        PerformancePlanService? performancePlanService,
        TaskExecutionCoordinator? coordinator)
    {
        _performancePlanService = performancePlanService;
        _coordinator = coordinator;
    }

    public object HandleStartTaskNow(JsonElement args)
    {
        TaskExecutionCoordinator coordinator = _coordinator ?? throw new NoActiveRepositoryException("当前未选择任何 Git 仓库。");
        long taskId = McpJsonArgReader.RequireLong(args, "taskId");
        TaskItem claimed = coordinator.ManualStartQueuedTask(taskId);
        return new
        {
            claimed.Id,
            status = claimed.Status.ToString()
        };
    }

    public async Task<object> HandleFastForwardMainAsync(JsonElement args, CancellationToken cancellationToken)
    {
        TaskExecutionCoordinator coordinator = _coordinator ?? throw new NoActiveRepositoryException("当前未选择任何 Git 仓库。");
        bool cleanUntracked = McpJsonArgReader.GetBool(args, "cleanUntracked") ?? false;
        FastForwardMainResult result = await coordinator
            .ForceFastForwardLocalMainAsync(cleanUntracked, cancellationToken)
            .ConfigureAwait(false);
        if (!result.Succeeded)
        {
            throw new InvalidOperationException(result.Message);
        }

        return result;
    }

    public async Task<object> HandleManagePerformancePlansAsync(JsonElement args, CancellationToken cancellationToken)
    {
        if (_performancePlanService is null)
        {
            throw new InvalidOperationException("当前服务未启用性能计划子系统。");
        }

        string action = (McpJsonArgReader.GetString(args, "action") ?? "get").Trim().ToLowerInvariant();
        switch (action)
        {
            case "get":
                await _performancePlanService.RefreshCurrentCpuPerformanceAsync(cancellationToken).ConfigureAwait(false);
                return _performancePlanService.GetSnapshot();

            case "set_enabled":
            {
                bool enabled = McpJsonArgReader.GetBool(args, "enabled")
                    ?? throw new ArgumentException("缺少 enabled 参数。");
                return _performancePlanService.SetPlanEnabled(enabled);
            }

            case "save_preset":
            {
                PerformancePreset preset = ParsePreset(args);
                PerformancePreset saved = _performancePlanService.SavePreset(preset);
                return new { preset = saved, snapshot = _performancePlanService.GetSnapshot() };
            }

            case "delete_preset":
            {
                string presetId = McpJsonArgReader.RequireString(args, "presetId");
                _performancePlanService.DeletePreset(presetId);
                return _performancePlanService.GetSnapshot();
            }

            case "apply_preset":
            {
                string presetId = McpJsonArgReader.RequireString(args, "presetId");
                bool notify = McpJsonArgReader.GetBool(args, "notify") ?? false;
                PerformancePlanEventRecord record = await _performancePlanService
                    .ApplyPresetManuallyAsync(presetId, notify, cancellationToken)
                    .ConfigureAwait(false);
                return new { record, snapshot = _performancePlanService.GetSnapshot() };
            }

            case "save_rule":
            {
                PerformanceScheduleRule rule = ParseRule(args);
                PerformanceScheduleRule saved = _performancePlanService.SaveRule(rule);
                return new { rule = saved, snapshot = _performancePlanService.GetSnapshot() };
            }

            case "delete_rule":
            {
                string ruleId = McpJsonArgReader.RequireString(args, "ruleId");
                _performancePlanService.DeleteRule(ruleId);
                return _performancePlanService.GetSnapshot();
            }

            case "toggle_rule":
            {
                string ruleId = McpJsonArgReader.RequireString(args, "ruleId");
                bool enabled = McpJsonArgReader.GetBool(args, "enabled")
                    ?? throw new ArgumentException("缺少 enabled 参数。");
                PerformanceScheduleRule updated = _performancePlanService.ToggleRule(ruleId, enabled);
                return new { rule = updated, snapshot = _performancePlanService.GetSnapshot() };
            }

            case "apply_template":
            {
                bool replaceExisting = McpJsonArgReader.GetBool(args, "replaceExisting") ?? false;
                return _performancePlanService.ApplyRecommendedTemplate(replaceExisting);
            }

            default:
                throw new ArgumentException($"不支持的性能计划操作：{action}");
        }
    }

    private static PerformancePreset ParsePreset(JsonElement args)
    {
        return new PerformancePreset
        {
            Id = McpJsonArgReader.GetString(args, "id") ?? string.Empty,
            Name = McpJsonArgReader.GetString(args, "name") ?? string.Empty,
            Description = McpJsonArgReader.GetString(args, "description") ?? string.Empty,
            DispatchPaused = McpJsonArgReader.GetBool(args, "dispatchPaused"),
            SuspendActiveSessions = McpJsonArgReader.GetBool(args, "suspendActiveSessions"),
            MaxCpuPerformancePercent = McpJsonArgReader.GetInt(args, "maxCpuPerformancePercent"),
            TestMaxCpuCores = McpJsonArgReader.GetInt(args, "testMaxCpuCores"),
            MaxConcurrency = McpJsonArgReader.GetInt(args, "maxConcurrency"),
            MaxConcurrentTestRuns = McpJsonArgReader.GetInt(args, "maxConcurrentTestRuns")
        };
    }

    private static PerformanceScheduleRule ParseRule(JsonElement args)
    {
        List<int> days = [];
        if (args.ValueKind == JsonValueKind.Object &&
            args.TryGetProperty("daysOfWeek", out JsonElement daysEl) &&
            daysEl.ValueKind == JsonValueKind.Array)
        {
            foreach (JsonElement item in daysEl.EnumerateArray())
            {
                if (item.ValueKind == JsonValueKind.Number && item.TryGetInt32(out int val))
                {
                    days.Add(val);
                }
            }
        }

        return new PerformanceScheduleRule
        {
            Id = McpJsonArgReader.GetString(args, "id") ?? string.Empty,
            Name = McpJsonArgReader.GetString(args, "name") ?? string.Empty,
            Enabled = McpJsonArgReader.GetBool(args, "enabled") ?? true,
            PresetId = McpJsonArgReader.GetString(args, "presetId") ?? string.Empty,
            DaysOfWeek = days,
            TimeOfDay = McpJsonArgReader.GetString(args, "timeOfDay") ?? string.Empty,
            NotifyOnTrigger = McpJsonArgReader.GetBool(args, "notifyOnTrigger") ?? true
        };
    }
}
