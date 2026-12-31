using AgentBoard.Core.Constants;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Core.Services;
using AgentBoard.Core.Storage;
using AgentBoard.Tests.TestHelpers;

namespace AgentBoard.Tests;

public sealed class DefaultTagSeedingTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;
    private readonly BoardChangeNotifier _notifier = new();
    private readonly SqliteTaskRepository _taskRepo;
    private readonly SqliteTagRepository _tagRepo;
    private readonly TagService _tagService;

    public DefaultTagSeedingTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "DefaultTagSeedingTests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "board.db");

        _taskRepo = new SqliteTaskRepository(_dbPath);
        _taskRepo.Initialize();
        _tagRepo = new SqliteTagRepository(_dbPath);
        _tagService = new TagService(_tagRepo, _notifier);
    }

    public void Dispose()
    {
        TempDirectoryScope.ClearSqlitePoolsUnderDirectory(_tempDir);
        if (Directory.Exists(_tempDir))
        {
            Directory.Delete(_tempDir, recursive: true);
        }
    }

    [Fact]
    public void EnsureDefaultTagsSeeded_OnFreshDb_SeedsAll18TagsWithHierarchyAndColors()
    {
        int seededCount = _tagService.EnsureDefaultTagsSeeded();
        Assert.Equal(18, seededCount);

        IReadOnlyList<TagItem> allTags = _tagService.GetAllTags();
        Assert.Equal(18, allTags.Count);
        Assert.True(_tagRepo.IsDefaultTagsSeeded());

        Dictionary<(long? ParentId, string Name), TagItem> byKey = allTags.ToDictionary(t => (t.ParentId, t.Name));

        // 独立根标签
        TagItem coord = byKey[(null, "协调")];
        Assert.Equal("一般用于父单", coord.Description);
        Assert.Equal("#6a4ca8", coord.Color);
        Assert.Equal(10, coord.SortOrder);

        TagItem explore = byKey[(null, "探索")];
        Assert.Equal("一般用于可行性探索", explore.Description);
        Assert.Equal("#1b7a78", explore.Color);
        Assert.Equal(20, explore.SortOrder);

        TagItem doc = byKey[(null, "文档")];
        Assert.Equal(string.Empty, doc.Description);
        Assert.Equal("#5d6670", doc.Color);
        Assert.Equal(30, doc.SortOrder);

        // 程序及其子标签
        TagItem prog = byKey[(null, "程序")];
        Assert.Equal("#2b6cb0", prog.Color);
        Assert.Equal(40, prog.SortOrder);
        Assert.Equal("#3b82c4", byKey[(prog.Id, "编码")].Color);
        Assert.Equal("#b83232", byKey[(prog.Id, "BUG")].Color);

        // 艺术及其子标签
        TagItem art = byKey[(null, "艺术")];
        Assert.Equal("#a63a6e", art.Color);
        Assert.Equal(50, art.SortOrder);
        Assert.Equal("#c2487f", byKey[(art.Id, "美术")].Color);
        Assert.Equal("#8b4699", byKey[(art.Id, "音乐")].Color);
        Assert.Equal("#b5537a", byKey[(art.Id, "音效")].Color);
        Assert.Equal("#8f305a", byKey[(art.Id, "导演")].Color);

        // 策划及其子标签
        TagItem design = byKey[(null, "策划")];
        Assert.Equal("#c86428", design.Color);
        Assert.Equal(60, design.SortOrder);
        Assert.Equal("#d47a34", byKey[(design.Id, "关卡")].Color);
        TagItem balance = byKey[(design.Id, "数值")];
        Assert.Equal("用于数值设计、验证", balance.Description);
        Assert.Equal("#b47b2b", balance.Color);
        TagItem system = byKey[(design.Id, "系统")];
        Assert.Equal("一般用于独立系统设计", system.Description);
        Assert.Equal("#9e5a2b", system.Color);

        // QA 及其子标签
        TagItem qa = byKey[(null, "QA")];
        Assert.Equal("#2e8555", qa.Color);
        Assert.Equal(70, qa.SortOrder);
        Assert.Equal("#3a9966", byKey[(qa.Id, "验证")].Color);
        Assert.Equal("#246e48", byKey[(qa.Id, "回归")].Color);

        // 所有根类别颜色各不相同
        string[] rootColors = [coord.Color, explore.Color, doc.Color, prog.Color, art.Color, design.Color, qa.Color];
        Assert.Equal(7, rootColors.Distinct(StringComparer.OrdinalIgnoreCase).Count());
    }

    [Fact]
    public void EnsureDefaultTagsSeeded_CalledTwice_IsIdempotent()
    {
        Assert.Equal(18, _tagService.EnsureDefaultTagsSeeded());
        Assert.Equal(0, _tagService.EnsureDefaultTagsSeeded());
        Assert.Equal(18, _tagService.GetAllTags().Count);
    }

    [Fact]
    public void EnsureDefaultTagsSeeded_AfterUserDeletesAllTags_DoesNotResurrect()
    {
        Assert.Equal(18, _tagService.EnsureDefaultTagsSeeded());

        foreach (TagItem root in _tagService.GetAllTags().Where(t => t.ParentId is null).ToList())
        {
            _tagService.DeleteTag(root.Id, Enum_TagDeletePolicy.DeleteSubtree);
        }

        Assert.Empty(_tagService.GetAllTags());
        Assert.Equal(0, _tagService.EnsureDefaultTagsSeeded());
        Assert.Empty(_tagService.GetAllTags());
    }

    [Fact]
    public void EnsureDefaultTagsSeeded_WhenCustomTagsAlreadyExist_DoesNotInjectDefaults()
    {
        TagItem custom = _tagService.CreateTag(new CreateTagRequest { Name = "自定义标签", Color = "#123456" });

        int seeded = _tagService.EnsureDefaultTagsSeeded();
        Assert.Equal(0, seeded);
        Assert.True(_tagRepo.IsDefaultTagsSeeded());

        IReadOnlyList<TagItem> allTags = _tagService.GetAllTags();
        Assert.Single(allTags);
        Assert.Equal(custom.Id, allTags[0].Id);
    }

    [Fact]
    public void SeedDefaultTags_ManualImport_CreatesOnlyMissingTagsIdempotently()
    {
        TagItem custom = _tagService.CreateTag(new CreateTagRequest { Name = "自定义标签", Color = "#123456" });
        TagItem existingProg = _tagService.CreateTag(new CreateTagRequest { Name = "程序", Color = "#111111" });
        TagItem existingBug = _tagService.CreateTag(new CreateTagRequest { Name = "BUG", ParentId = existingProg.Id, Color = "#222222" });

        IReadOnlyList<TagItem> createdFirst = _tagService.SeedDefaultTags();
        Assert.Equal(16, createdFirst.Count);

        IReadOnlyList<TagItem> allTags = _tagService.GetAllTags();
        Assert.Equal(19, allTags.Count);
        Assert.Contains(allTags, t => t.Id == custom.Id);
        // 保留已有同名标签的颜色与ID，且新增的“编码”挂载到已有“程序”下
        TagItem progAfter = allTags.Single(t => t.Id == existingProg.Id);
        Assert.Equal("#111111", progAfter.Color);
        TagItem bugAfter = allTags.Single(t => t.Id == existingBug.Id);
        Assert.Equal("#222222", bugAfter.Color);
        TagItem codeAfter = allTags.Single(t => t.ParentId == existingProg.Id && t.Name == "编码");
        Assert.Equal("#3b82c4", codeAfter.Color);

        // 再次手动导入不再产生新标签
        IReadOnlyList<TagItem> createdSecond = _tagService.SeedDefaultTags();
        Assert.Empty(createdSecond);
        Assert.Equal(19, _tagService.GetAllTags().Count);
    }
}
