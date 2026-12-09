using AgentBoard.Core.Configuration;

namespace AgentBoard.Core.Services;

/// <summary>
/// 将构建、测试与检查命令映射为简洁易懂的中文短标签（支持多语言与仓库自定义规则），并生成用于耗时统计的归一化键。
/// </summary>
public static class TestStepLabelHelper
{
    public static string BuildShortLabel(string command, IReadOnlyList<StepLabelRule>? customRules = null)
    {
        if (string.IsNullOrWhiteSpace(command))
        {
            return "验证步骤";
        }

        string trimmed = command.Trim();
        string lower = trimmed.ToLowerInvariant();

        if (customRules is { Count: > 0 })
        {
            foreach (StepLabelRule rule in customRules)
            {
                if (!string.IsNullOrWhiteSpace(rule.Contains) &&
                    !string.IsNullOrWhiteSpace(rule.Label) &&
                    lower.Contains(rule.Contains.Trim(), StringComparison.OrdinalIgnoreCase))
                {
                    return rule.Label.Trim();
                }
            }
        }

        if (lower.Contains("dotnet build", StringComparison.Ordinal))
        {
            if (lower.Contains("agentboard", StringComparison.Ordinal))
            {
                return "编译 AgentBoard";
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

        if (lower.Contains("pytest", StringComparison.Ordinal))
        {
            return lower.Contains(" -k", StringComparison.Ordinal) ? "Python 定向测试" : "Python 测试";
        }
        if (lower.Contains("vitest", StringComparison.Ordinal) || lower.Contains("jest", StringComparison.Ordinal))
        {
            return "前端单元测试";
        }
        if (lower.Contains("npm test", StringComparison.Ordinal) || lower.Contains("pnpm test", StringComparison.Ordinal))
        {
            return "Node 测试";
        }
        if (lower.Contains("npm run build", StringComparison.Ordinal) || lower.Contains("pnpm build", StringComparison.Ordinal))
        {
            return "构建前端界面";
        }
        if (lower.Contains("cargo test", StringComparison.Ordinal))
        {
            return "Rust 测试";
        }
        if (lower.Contains("cargo build", StringComparison.Ordinal))
        {
            return "Rust 编译";
        }
        if (lower.Contains("go test", StringComparison.Ordinal))
        {
            return "Go 测试";
        }
        if (lower.Contains("mvn test", StringComparison.Ordinal) || lower.Contains("gradle test", StringComparison.Ordinal))
        {
            return "JVM 测试";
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
