namespace AgentBoard.Core.Services;

/// <summary>
/// 将构建、测试与检查命令映射为简洁易懂的中文短标签，并生成用于耗时统计的归一化键。
/// </summary>
public static class TestStepLabelHelper
{
    public static string BuildShortLabel(string command)
    {
        if (string.IsNullOrWhiteSpace(command))
        {
            return "验证步骤";
        }

        string trimmed = command.Trim();
        string lower = trimmed.ToLowerInvariant();

        if (lower.Contains("dotnet build", StringComparison.Ordinal))
        {
            if (lower.Contains("godot", StringComparison.Ordinal))
            {
                return "编译 Godot";
            }
            if (lower.Contains("agentboard", StringComparison.Ordinal))
            {
                return "编译 AgentBoard";
            }
            if (lower.Contains("engine", StringComparison.Ordinal))
            {
                return "编译 Engine";
            }
            return "编译项目";
        }

        if (lower.Contains("dotnet test", StringComparison.Ordinal))
        {
            if (lower.Contains("--filter", StringComparison.Ordinal))
            {
                return "定向单元测试";
            }
            if (lower.Contains("agentboard", StringComparison.Ordinal))
            {
                return "AgentBoard 测试";
            }
            return "全量单元测试";
        }

        if (lower.Contains("testguard", StringComparison.Ordinal))
        {
            return "测试守卫检查";
        }
        if (lower.Contains("testbudget", StringComparison.Ordinal))
        {
            return "测试预算检查";
        }
        if (lower.Contains("testbehaviorindex", StringComparison.Ordinal))
        {
            return "行为索引检查";
        }
        if (lower.Contains("testinventory", StringComparison.Ordinal))
        {
            return "测试查重检查";
        }
        if (lower.Contains("npm run build", StringComparison.Ordinal))
        {
            return "构建前端界面";
        }

        return trimmed.Length <= 24 ? trimmed : $"{trimmed[..22]}…";
    }

    public static string NormalizeCommandKey(string command)
    {
        if (string.IsNullOrWhiteSpace(command))
        {
            return string.Empty;
        }

        string trimmed = command.Trim();
        int filterIdx = trimmed.IndexOf("--filter", StringComparison.OrdinalIgnoreCase);
        if (filterIdx >= 0)
        {
            return trimmed[..filterIdx].Trim().ToLowerInvariant() + " --filter <custom>";
        }

        return trimmed.ToLowerInvariant();
    }
}
