using AgentBoard.Core.Models;

namespace AgentBoard.Core.Services;

public static class TaskFilterMatcher
{
    public static IReadOnlyList<TaskItem> Apply(
        IReadOnlyList<TaskItem> tasks,
        TaskFilterQuery? query,
        TagService? tagService)
    {
        if (query is null)
        {
            return tasks;
        }

        HashSet<long>? matchTagIds = null;
        if (query.TagIds is not null && query.TagIds.Count > 0)
        {
            matchTagIds = query.IncludeChildTags && tagService is not null
                ? tagService.ExpandTagIdsWithDescendants(query.TagIds)
                : query.TagIds.ToHashSet();
        }

        string? search = string.IsNullOrWhiteSpace(query.SearchText) ? null : query.SearchText.Trim();
        bool hasTimeWindow = query.FromUtc.HasValue || query.ToUtc.HasValue;

        List<TaskItem> filtered = [];
        foreach (TaskItem task in tasks)
        {
            if (!query.IncludeArchived && task.IsArchived)
            {
                continue;
            }

            if (query.Status.HasValue && task.Status != query.Status.Value)
            {
                continue;
            }

            if (query.ActiveOnly && TaskStateMachine.IsTerminal(task.Status))
            {
                continue;
            }

            if (query.ParentTaskId.HasValue && task.ParentTaskId != query.ParentTaskId.Value)
            {
                continue;
            }

            if (matchTagIds is not null && !task.TagIds.Any(matchTagIds.Contains))
            {
                continue;
            }

            if (hasTimeWindow)
            {
                bool isTerminal = TaskStateMachine.IsTerminal(task.Status);
                if (!query.FilterTerminalOnly || isTerminal)
                {
                    DateTimeOffset anchor = isTerminal
                        ? (task.CompletedAtUtc ?? task.UpdatedAtUtc)
                        : task.UpdatedAtUtc;
                    if (query.FromUtc.HasValue && anchor < query.FromUtc.Value)
                    {
                        continue;
                    }
                    if (query.ToUtc.HasValue && anchor > query.ToUtc.Value)
                    {
                        continue;
                    }
                }
            }

            if (search is not null && !MatchesSearch(task, search))
            {
                continue;
            }

            filtered.Add(task);
        }

        return filtered;
    }

    private static bool MatchesSearch(TaskItem task, string search)
    {
        string normalized = search.StartsWith('#') ? search[1..] : search;
        if (long.TryParse(normalized, out long parsedId) && task.Id == parsedId)
        {
            return true;
        }

        return task.Title.Contains(search, StringComparison.OrdinalIgnoreCase)
            || task.Description.Contains(search, StringComparison.OrdinalIgnoreCase)
            || (!string.IsNullOrWhiteSpace(task.MergedCommitHash) && task.MergedCommitHash.Contains(search, StringComparison.OrdinalIgnoreCase))
            || (!string.IsNullOrWhiteSpace(task.DeliveredBranchHash) && task.DeliveredBranchHash.Contains(search, StringComparison.OrdinalIgnoreCase))
            || (!string.IsNullOrWhiteSpace(task.BranchName) && task.BranchName.Contains(search, StringComparison.OrdinalIgnoreCase));
    }
}
