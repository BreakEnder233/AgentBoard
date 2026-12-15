using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Storage;

namespace AgentBoard.Core.Services;

public sealed class TagService
{
    private readonly ITagRepository _tagRepository;
    private readonly BoardChangeNotifier _notifier;
    private readonly Lock _lock = new();

    public TagService(ITagRepository tagRepository, BoardChangeNotifier notifier)
    {
        _tagRepository = tagRepository;
        _notifier = notifier;
    }

    public IReadOnlyList<TagItem> GetAllTags() => _tagRepository.GetAllTags();

    public TagItem? GetTag(long tagId) => _tagRepository.GetTag(tagId);

    public TagItem CreateTag(CreateTagRequest request)
    {
        string name = ValidateName(request.Name);
        TagItem created;
        lock (_lock)
        {
            IReadOnlyList<TagItem> allTags = _tagRepository.GetAllTags();
            if (request.ParentId.HasValue && allTags.All(t => t.Id != request.ParentId.Value))
            {
                throw new KeyNotFoundException($"找不到父标签 #{request.ParentId.Value}。");
            }

            EnsureUniqueSiblingName(allTags, request.ParentId, name, excludeTagId: null);

            DateTimeOffset now = DateTimeOffset.UtcNow;
            created = new TagItem
            {
                Name = name,
                ParentId = request.ParentId,
                Color = string.IsNullOrWhiteSpace(request.Color) ? BoardCoreConsts.DEFAULT_TAG_COLOR : request.Color.Trim(),
                Description = request.Description?.Trim() ?? string.Empty,
                DefaultModel = NormalizeOptional(request.DefaultModel),
                DefaultVerifyPreset = NormalizeOptional(request.DefaultVerifyPreset),
                DefaultRequireWalkthrough = request.DefaultRequireWalkthrough,
                DefaultWorkflowId = NormalizeOptional(request.DefaultWorkflowId),
                DefaultWorkflowInputs = TaskBoardService.NormalizeWorkflowInputs(request.DefaultWorkflowInputs),
                PromptHint = NormalizeOptional(request.PromptHint),
                SortOrder = request.SortOrder,
                CreatedAtUtc = now,
                UpdatedAtUtc = now
            };

            _tagRepository.InsertTag(created);
        }

        _notifier.NotifyChanged($"tag_created:{created.Id}");
        return created;
    }

    public TagItem UpdateTag(long tagId, UpdateTagRequest request)
    {
        TagItem updated;
        lock (_lock)
        {
            IReadOnlyList<TagItem> allTags = _tagRepository.GetAllTags();
            TagItem existing = allTags.FirstOrDefault(t => t.Id == tagId)
                ?? throw new KeyNotFoundException($"找不到标签 #{tagId}。");

            string nextName = request.Name is not null ? ValidateName(request.Name) : existing.Name;
            long? nextParentId = request.ClearParentId
                ? null
                : request.ParentId.HasValue ? request.ParentId.Value : existing.ParentId;

            if (nextParentId.HasValue)
            {
                if (nextParentId.Value == tagId)
                {
                    throw new InvalidOperationException("标签不能将自己设为父标签。");
                }

                if (allTags.All(t => t.Id != nextParentId.Value))
                {
                    throw new KeyNotFoundException($"找不到父标签 #{nextParentId.Value}。");
                }

                EnsureNoTagCycle(allTags, tagId, nextParentId.Value);
            }

            EnsureUniqueSiblingName(allTags, nextParentId, nextName, excludeTagId: tagId);

            existing.Name = nextName;
            existing.ParentId = nextParentId;
            if (!string.IsNullOrWhiteSpace(request.Color))
            {
                existing.Color = request.Color.Trim();
            }
            if (request.Description is not null)
            {
                existing.Description = request.Description.Trim();
            }
            if (request.ClearDefaultModel)
            {
                existing.DefaultModel = null;
            }
            else if (request.DefaultModel is not null)
            {
                existing.DefaultModel = NormalizeOptional(request.DefaultModel);
            }

            if (request.ClearDefaultVerifyPreset)
            {
                existing.DefaultVerifyPreset = null;
            }
            else if (request.DefaultVerifyPreset is not null)
            {
                existing.DefaultVerifyPreset = NormalizeOptional(request.DefaultVerifyPreset);
            }

            if (request.ClearDefaultRequireWalkthrough)
            {
                existing.DefaultRequireWalkthrough = null;
            }
            else if (request.DefaultRequireWalkthrough.HasValue)
            {
                existing.DefaultRequireWalkthrough = request.DefaultRequireWalkthrough.Value;
            }

            if (request.ClearDefaultWorkflowId)
            {
                existing.DefaultWorkflowId = null;
            }
            else if (request.DefaultWorkflowId is not null)
            {
                existing.DefaultWorkflowId = NormalizeOptional(request.DefaultWorkflowId);
            }

            if (request.ClearDefaultWorkflowInputs)
            {
                existing.DefaultWorkflowInputs = null;
            }
            else if (request.DefaultWorkflowInputs is not null)
            {
                existing.DefaultWorkflowInputs = TaskBoardService.NormalizeWorkflowInputs(request.DefaultWorkflowInputs);
            }

            if (request.ClearPromptHint)
            {
                existing.PromptHint = null;
            }
            else if (request.PromptHint is not null)
            {
                existing.PromptHint = NormalizeOptional(request.PromptHint);
            }

            if (request.SortOrder.HasValue)
            {
                existing.SortOrder = request.SortOrder.Value;
            }

            existing.UpdatedAtUtc = DateTimeOffset.UtcNow;
            _tagRepository.UpdateTag(existing);
            updated = existing;
        }

        _notifier.NotifyChanged($"tag_updated:{updated.Id}");
        return updated;
    }

    public void DeleteTag(long tagId, Enum_TagDeletePolicy policy = Enum_TagDeletePolicy.PromoteChildren)
    {
        lock (_lock)
        {
            if (_tagRepository.GetTag(tagId) is null)
            {
                throw new KeyNotFoundException($"找不到标签 #{tagId}。");
            }

            _tagRepository.DeleteTag(tagId, policy);
        }

        _notifier.NotifyChanged($"tag_deleted:{tagId}");
    }

    public HashSet<long> ExpandTagIdsWithDescendants(IReadOnlyCollection<long> rootTagIds)
    {
        IReadOnlyList<TagItem> allTags = _tagRepository.GetAllTags();
        Dictionary<long, List<long>> childrenByParent = [];
        foreach (TagItem tag in allTags)
        {
            if (tag.ParentId.HasValue)
            {
                if (!childrenByParent.TryGetValue(tag.ParentId.Value, out List<long>? children))
                {
                    children = [];
                    childrenByParent[tag.ParentId.Value] = children;
                }
                children.Add(tag.Id);
            }
        }

        HashSet<long> expanded = [];
        Queue<long> queue = new();
        foreach (long id in rootTagIds)
        {
            if (expanded.Add(id))
            {
                queue.Enqueue(id);
            }
        }

        while (queue.Count > 0)
        {
            long current = queue.Dequeue();
            if (!childrenByParent.TryGetValue(current, out List<long>? children))
            {
                continue;
            }

            foreach (long childId in children)
            {
                if (expanded.Add(childId))
                {
                    queue.Enqueue(childId);
                }
            }
        }

        return expanded;
    }

    public (string? DefaultModel, string? DefaultVerifyPreset, string? DefaultWorkflowId, Dictionary<string, string>? DefaultWorkflowInputs) ResolveInheritedDefaults(IReadOnlyList<long> tagIds)
    {
        if (tagIds.Count == 0)
        {
            return (null, null, null, null);
        }

        Dictionary<long, TagItem> tagById = _tagRepository.GetAllTags().ToDictionary(t => t.Id);
        string? resolvedModel = null;
        string? resolvedPreset = null;
        string? resolvedWorkflowId = null;
        Dictionary<string, string> mergedWorkflowInputs = new(StringComparer.Ordinal);

        foreach (long tagId in tagIds)
        {
            long? cursor = tagId;
            HashSet<long> visited = [];
            while (cursor.HasValue && visited.Add(cursor.Value) && tagById.TryGetValue(cursor.Value, out TagItem? current))
            {
                resolvedModel ??= current.DefaultModel;
                resolvedPreset ??= current.DefaultVerifyPreset;
                resolvedWorkflowId ??= current.DefaultWorkflowId;
                if (current.DefaultWorkflowInputs is { Count: > 0 })
                {
                    foreach ((string key, string value) in current.DefaultWorkflowInputs)
                    {
                        string trimmedKey = key.Trim();
                        if (!string.IsNullOrEmpty(trimmedKey))
                        {
                            mergedWorkflowInputs.TryAdd(trimmedKey, value ?? string.Empty);
                        }
                    }
                }
                cursor = current.ParentId;
            }
        }

        return (
            resolvedModel,
            resolvedPreset,
            resolvedWorkflowId,
            mergedWorkflowInputs.Count > 0 ? mergedWorkflowInputs : null);
    }

    public bool? ResolveInheritedRequireWalkthrough(IReadOnlyList<long> tagIds)
    {
        if (tagIds.Count == 0)
        {
            return null;
        }

        Dictionary<long, TagItem> tagById = _tagRepository.GetAllTags().ToDictionary(t => t.Id);
        foreach (long tagId in tagIds)
        {
            long? cursor = tagId;
            HashSet<long> visited = [];
            while (cursor.HasValue && visited.Add(cursor.Value) && tagById.TryGetValue(cursor.Value, out TagItem? current))
            {
                if (current.DefaultRequireWalkthrough.HasValue)
                {
                    return current.DefaultRequireWalkthrough.Value;
                }
                cursor = current.ParentId;
            }
        }

        return null;
    }

    public IReadOnlyList<string> CollectPromptHints(IReadOnlyList<long> tagIds)
    {
        if (tagIds.Count == 0)
        {
            return [];
        }

        Dictionary<long, TagItem> tagById = _tagRepository.GetAllTags().ToDictionary(t => t.Id);
        List<string> hints = [];
        HashSet<long> visitedTags = [];

        foreach (long tagId in tagIds)
        {
            Stack<TagItem> lineage = new();
            long? cursor = tagId;
            HashSet<long> localGuard = [];
            while (cursor.HasValue && localGuard.Add(cursor.Value) && tagById.TryGetValue(cursor.Value, out TagItem? tag))
            {
                lineage.Push(tag);
                cursor = tag.ParentId;
            }

            while (lineage.Count > 0)
            {
                TagItem tag = lineage.Pop();
                if (visitedTags.Add(tag.Id) && !string.IsNullOrWhiteSpace(tag.PromptHint))
                {
                    hints.Add($"[{tag.Name}] {tag.PromptHint}");
                }
            }
        }

        return hints;
    }

    public void EnsureTagsExist(IReadOnlyCollection<long> tagIds)
    {
        if (tagIds.Count == 0)
        {
            return;
        }

        HashSet<long> existingIds = _tagRepository.GetAllTags().Select(t => t.Id).ToHashSet();
        foreach (long tagId in tagIds)
        {
            if (!existingIds.Contains(tagId))
            {
                throw new KeyNotFoundException($"找不到标签 #{tagId}。");
            }
        }
    }

    public int EnsureDefaultTagsSeeded()
    {
        List<TagItem> created;
        lock (_lock)
        {
            if (_tagRepository.IsDefaultTagsSeeded())
            {
                return 0;
            }

            if (_tagRepository.GetAllTags().Count > 0)
            {
                _tagRepository.MarkDefaultTagsSeeded();
                return 0;
            }

            created = SeedDefaultTagsCore();
            _tagRepository.MarkDefaultTagsSeeded();
        }

        if (created.Count > 0)
        {
            _notifier.NotifyChanged($"default_tags_seeded:{created.Count}");
        }

        return created.Count;
    }

    public IReadOnlyList<TagItem> SeedDefaultTags()
    {
        List<TagItem> created;
        lock (_lock)
        {
            created = SeedDefaultTagsCore();
            _tagRepository.MarkDefaultTagsSeeded();
        }

        if (created.Count > 0)
        {
            _notifier.NotifyChanged($"default_tags_seeded:{created.Count}");
        }

        return created;
    }

    private List<TagItem> SeedDefaultTagsCore()
    {
        List<TagItem> allTags = [.. _tagRepository.GetAllTags()];
        List<TagItem> created = [];
        DateTimeOffset now = DateTimeOffset.UtcNow;

        foreach (DefaultTagDefinition rootDef in DefaultTagCatalog.Items)
        {
            TagItem parent = EnsureTagExists(allTags, created, rootDef, parentId: null, now);
            if (rootDef.Children is not { Count: > 0 })
            {
                continue;
            }

            foreach (DefaultTagDefinition childDef in rootDef.Children)
            {
                EnsureTagExists(allTags, created, childDef, parentId: parent.Id, now);
            }
        }

        return created;
    }

    private TagItem EnsureTagExists(
        List<TagItem> allTags,
        List<TagItem> created,
        DefaultTagDefinition definition,
        long? parentId,
        DateTimeOffset now)
    {
        TagItem? existing = allTags.FirstOrDefault(t =>
            t.ParentId == parentId &&
            string.Equals(t.Name, definition.Name, StringComparison.OrdinalIgnoreCase));
        if (existing is not null)
        {
            return existing;
        }

        TagItem tag = new()
        {
            Name = definition.Name,
            ParentId = parentId,
            Color = definition.Color,
            Description = definition.Description,
            SortOrder = definition.SortOrder,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
        _tagRepository.InsertTag(tag);
        allTags.Add(tag);
        created.Add(tag);
        return tag;
    }

    private static string ValidateName(string rawName)
    {
        string trimmed = rawName?.Trim() ?? string.Empty;
        if (string.IsNullOrWhiteSpace(trimmed))
        {
            throw new ArgumentException("标签名称不能为空。");
        }
        if (trimmed.Length > BoardCoreConsts.MAX_TAG_NAME_LENGTH)
        {
            throw new ArgumentException($"标签名称不能超过 {BoardCoreConsts.MAX_TAG_NAME_LENGTH} 个字符。");
        }
        return trimmed;
    }

    private static string? NormalizeOptional(string? value)
    {
        return string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    }

    private static void EnsureUniqueSiblingName(IReadOnlyList<TagItem> allTags, long? parentId, string name, long? excludeTagId)
    {
        bool duplicate = allTags.Any(t =>
            t.Id != excludeTagId &&
            t.ParentId == parentId &&
            string.Equals(t.Name, name, StringComparison.OrdinalIgnoreCase));
        if (duplicate)
        {
            throw new InvalidOperationException($"同层级下已存在同名标签：{name}");
        }
    }

    private static void EnsureNoTagCycle(IReadOnlyList<TagItem> allTags, long tagId, long candidateParentId)
    {
        Dictionary<long, long?> parentMap = allTags.ToDictionary(t => t.Id, t => t.ParentId);
        long? cursor = candidateParentId;
        HashSet<long> visited = [];
        while (cursor.HasValue && visited.Add(cursor.Value))
        {
            if (cursor.Value == tagId)
            {
                throw new InvalidOperationException("标签父子关系形成循环引用，无法保存。");
            }
            parentMap.TryGetValue(cursor.Value, out cursor);
        }
    }
}
