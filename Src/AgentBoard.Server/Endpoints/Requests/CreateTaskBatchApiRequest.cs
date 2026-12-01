using AgentBoard.Core.Models;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class CreateTaskBatchApiRequest
{
    public List<BatchTaskSpec> Tasks { get; set; } = [];
}
