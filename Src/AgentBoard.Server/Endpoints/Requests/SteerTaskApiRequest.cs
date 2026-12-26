namespace AgentBoard.Server.Endpoints.Requests;

public sealed record SteerTaskApiRequest(
    string Content,
    string? Author = null,
    string? DeliveryMode = null,
    bool? Live = null,
    string? WorkflowRunId = null,
    long? ExpectedRevision = null);
