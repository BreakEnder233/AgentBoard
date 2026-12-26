using AgentBoard.Core.Models;
using AgentBoard.Protocol;

namespace AgentBoard.Server.Endpoints.Requests;

public sealed class AntigravityHandshakeRequest : AntigravityHandshakeRequestDto
{
    public List<AdapterModelOption>? Models { get; set; }
}
