using AgentBoard.Server.Services;
using Microsoft.Extensions.Primitives;

namespace AgentBoard.Server.Endpoints;

internal static class RepoRequestResolver
{
    public const string HEADER_REPO = "X-AgentBoard-Repo";

    public static string? ExtractRepoSelector(HttpContext httpContext)
    {
        if (httpContext.Request.Query.TryGetValue("repo", out StringValues repo) && !string.IsNullOrWhiteSpace(repo))
        {
            return repo.ToString().Trim();
        }

        if (httpContext.Request.Query.TryGetValue("repoId", out StringValues repoId) && !string.IsNullOrWhiteSpace(repoId))
        {
            return repoId.ToString().Trim();
        }

        if (httpContext.Request.Headers.TryGetValue(HEADER_REPO, out StringValues header) && !string.IsNullOrWhiteSpace(header))
        {
            return header.ToString().Trim();
        }

        return null;
    }

    public static BoardRepositoryContext ResolveRequired(HttpContext httpContext, BoardRepositoryManager manager)
    {
        return manager.ResolveRequiredContext(ExtractRepoSelector(httpContext));
    }

    public static BoardRepositoryContext? ResolveOptional(HttpContext httpContext, BoardRepositoryManager manager)
    {
        return manager.TryGetContext(ExtractRepoSelector(httpContext));
    }
}
