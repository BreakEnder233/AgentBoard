using AgentBoard.Core.Enums;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class RetryTaskApiRequest
{
    public Enum_WorkflowRetryMode? RetryMode { get; set; }
}
