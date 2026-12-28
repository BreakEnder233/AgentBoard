namespace AgentBoard.Core.Enums;

public enum Enum_WorkflowRetryMode
{
    ResumeFailedStep = 0,
    RestartWorkflow = 1
}

public static class WorkflowRetryModeParser
{
    public static bool TryParse(string? raw, out Enum_WorkflowRetryMode mode)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            mode = Enum_WorkflowRetryMode.ResumeFailedStep;
            return true;
        }

        string normalized = raw.Trim().Replace("_", string.Empty, StringComparison.Ordinal).Replace("-", string.Empty, StringComparison.Ordinal);
        if (string.Equals(normalized, "resumefailedstep", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalized, "resume", StringComparison.OrdinalIgnoreCase))
        {
            mode = Enum_WorkflowRetryMode.ResumeFailedStep;
            return true;
        }

        if (string.Equals(normalized, "restartworkflow", StringComparison.OrdinalIgnoreCase)
            || string.Equals(normalized, "restart", StringComparison.OrdinalIgnoreCase))
        {
            mode = Enum_WorkflowRetryMode.RestartWorkflow;
            return true;
        }

        return Enum.TryParse(raw.Trim(), ignoreCase: true, out mode);
    }

    public static Enum_WorkflowRetryMode ParseOrDefault(string? raw, string paramName = "retryMode")
    {
        if (TryParse(raw, out Enum_WorkflowRetryMode parsed))
        {
            return parsed;
        }

        throw new ArgumentException(
            $"参数 '{paramName}' 值 '{raw}' 无效（支持 ResumeFailedStep / resume_failed_step / RestartWorkflow / restart_workflow）。",
            paramName);
    }
}
