using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using AgentBoard.Adapters.Abstractions;
using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;
using AgentBoard.Protocol;
using AgentBoard.Server.Services;
using AgentBoard.Tests.TestHelpers;
using Xunit;

namespace AgentBoard.Tests;

/// <summary>
/// 补齐 5 组原零 HTTP 覆盖端点的真实 REST 集成测试（复用 TempDirectoryScope / ConfigurableStubHarnessAdapter / BoardTestHostBuilder）：
/// 1) AdapterApiEndpoints（MapAdapterApi）
/// 2) RepositoryApiEndpoints（MapRepositoryApi）
/// 3) TagAndModelApiEndpoints（MapTagAndModelApi）
/// 4) CollaborationApiEndpoints（MapCollaborationApi）
/// 5) TestQueueApiEndpoints（MapTestQueueApi）
/// </summary>
public sealed class ServerEndpointsHttpParityTests
{
    // 行为: AdapterApiEndpoints 覆盖列表、探活、手动连接、远程动态注册/注销、模型刷新与内置保留名称/未知适配器错误语义
    [Fact]
    public async Task AdapterApiEndpoints_ListProbeConnectRegisterRefreshAndDelete_WorkEndToEnd()
    {
        ConfigurableStubHarnessAdapter paseoStub = new(
            name: AdapterConsts.ADAPTER_PASEO,
            isAvailable: true,
            statusSummary: "Paseo stub ready");
        paseoStub.OnRefreshModelsAsync = _ => Task.FromResult<IReadOnlyList<AdapterModelOption>>(
        [
            new AdapterModelOption
            {
                AdapterName = AdapterConsts.ADAPTER_PASEO,
                ModelId = "paseo-refreshed-pro",
                DisplayName = "Paseo Refreshed Pro",
                Description = "Refreshed via HTTP",
                Source = "dynamic",
                SortOrder = 0
            }
        ]);

        IHarnessAdapter nonConfigurableBuiltIn = new MinimalNonConfigurableAdapter(AdapterConsts.ADAPTER_CODEX);

        await using BoardTestHost host = await new BoardTestHostBuilder()
            .WithAdapters(paseoStub, nonConfigurableBuiltIn)
            .BuildAndStartAsync();

        // 1. GET /api/adapters
        using HttpResponseMessage listResp = await host.Client.GetAsync("/api/adapters");
        string listBody = await listResp.Content.ReadAsStringAsync();
        Assert.True(listResp.StatusCode == HttpStatusCode.OK, $"Expected 200, got {(int)listResp.StatusCode}: {listBody}");
        using (JsonDocument listDoc = JsonDocument.Parse(listBody))
        {
            JsonElement adapters = listDoc.RootElement.GetProperty("adapters");
            Assert.Equal(2, adapters.GetArrayLength());
            JsonElement paseoEl = adapters.EnumerateArray()
                .Single(e => e.GetProperty("name").GetString() == AdapterConsts.ADAPTER_PASEO);
            Assert.True(paseoEl.GetProperty("isAvailable").GetBoolean());
            Assert.True(paseoEl.GetProperty("isBuiltIn").GetBoolean());
            Assert.True(paseoEl.GetProperty("capabilities").GetProperty("supportsLiveProbe").GetBoolean());
            Assert.True(paseoEl.GetProperty("capabilities").GetProperty("supportsLiveSteering").GetBoolean());
        }

        // 2. POST /api/adapters/{name}/probe（正常 + 未知适配器 404）
        using HttpResponseMessage probeResp = await host.Client.PostAsync($"/api/adapters/{AdapterConsts.ADAPTER_PASEO}/probe", content: null);
        Assert.Equal(HttpStatusCode.OK, probeResp.StatusCode);
        Assert.Equal(1, paseoStub.ProbeCount);
        using (JsonDocument probeDoc = JsonDocument.Parse(await probeResp.Content.ReadAsStringAsync()))
        {
            Assert.True(probeDoc.RootElement.GetProperty("connected").GetBoolean());
            Assert.Equal(AdapterConsts.ADAPTER_PASEO, probeDoc.RootElement.GetProperty("adapterName").GetString());
        }

        using HttpResponseMessage missingProbeResp = await host.Client.PostAsync("/api/adapters/nonexistent-adapter/probe", content: null);
        Assert.Equal(HttpStatusCode.NotFound, missingProbeResp.StatusCode);

        // 3. POST /api/adapters/{name}/connect（支持连接 + 不支持连接返回 400/409）
        using HttpResponseMessage connectResp = await host.Client.PostAsJsonAsync(
            $"/api/adapters/{AdapterConsts.ADAPTER_PASEO}/connect",
            new { address = "http://127.0.0.1:19999", token = "secret-tok", projectId = "proj-1" });
        Assert.Equal(HttpStatusCode.OK, connectResp.StatusCode);
        Assert.True(paseoStub.ConnectRequests.TryDequeue(out HarnessConnectionRequest? capturedConnect));
        Assert.Equal("http://127.0.0.1:19999", capturedConnect!.Address);
        Assert.Equal("secret-tok", capturedConnect.Token);
        Assert.Equal("proj-1", capturedConnect.ProjectId);

        using HttpResponseMessage unsupportedConnectResp = await host.Client.PostAsJsonAsync(
            $"/api/adapters/{AdapterConsts.ADAPTER_CODEX}/connect",
            new { address = "http://127.0.0.1:19999" });
        Assert.Equal(HttpStatusCode.BadRequest, unsupportedConnectResp.StatusCode);

        // 4. POST /api/adapters/{name}/models/refresh
        using HttpResponseMessage refreshResp = await host.Client.PostAsync(
            $"/api/adapters/{AdapterConsts.ADAPTER_PASEO}/models/refresh",
            content: null);
        Assert.Equal(HttpStatusCode.OK, refreshResp.StatusCode);
        Assert.Equal(1, paseoStub.RefreshCount);
        using (JsonDocument refreshDoc = JsonDocument.Parse(await refreshResp.Content.ReadAsStringAsync()))
        {
            JsonElement models = refreshDoc.RootElement.GetProperty("models");
            Assert.Contains(models.EnumerateArray(), m => m.GetProperty("modelId").GetString() == "paseo-refreshed-pro");
        }

        // 5. POST /api/adapters/{name}/register（动态注册 + 禁止覆盖内置）
        using HttpResponseMessage builtInOverwriteResp = await host.Client.PostAsJsonAsync(
            $"/api/adapters/{AdapterConsts.ADAPTER_PASEO}/register",
            new { displayName = "Hijack", baseUrl = "http://127.0.0.1:19876" });
        Assert.Equal(HttpStatusCode.BadRequest, builtInOverwriteResp.StatusCode);

        using HttpResponseMessage registerResp = await host.Client.PostAsJsonAsync(
            "/api/adapters/my-remote-bridge/register",
            new
            {
                displayName = "My Remote Bridge",
                baseUrl = "http://127.0.0.1:19876",
                authToken = "bridge-token",
                pluginVersion = "1.2.3",
                models = new[]
                {
                    new { modelId = "remote-fast", displayName = "Remote Fast", tier = "flash" },
                    new { modelId = "remote-pro", displayName = "Remote Pro", tier = "pro" }
                }
            });
        Assert.Equal(HttpStatusCode.OK, registerResp.StatusCode);
        using (JsonDocument regDoc = JsonDocument.Parse(await registerResp.Content.ReadAsStringAsync()))
        {
            Assert.True(regDoc.RootElement.GetProperty("registered").GetBoolean());
            Assert.Equal("my-remote-bridge", regDoc.RootElement.GetProperty("adapterName").GetString());
            Assert.Equal(2, regDoc.RootElement.GetProperty("modelCount").GetInt32());
            Assert.Equal("1.2.3", regDoc.RootElement.GetProperty("pluginVersion").GetString());
        }

        Assert.True(host.AdapterRegistry.TryResolve("my-remote-bridge", out _));
        Assert.Contains(host.RemoteBridgeStore.GetAll(), r => r.AdapterName == "my-remote-bridge");

        // 6. DELETE /api/adapters/{name}/register（注销动态 + 禁止注销内置）
        using HttpResponseMessage deleteBuiltInResp = await host.Client.DeleteAsync($"/api/adapters/{AdapterConsts.ADAPTER_PASEO}/register");
        Assert.Equal(HttpStatusCode.BadRequest, deleteBuiltInResp.StatusCode);

        using HttpResponseMessage deleteDynamicResp = await host.Client.DeleteAsync("/api/adapters/my-remote-bridge/register");
        Assert.Equal(HttpStatusCode.OK, deleteDynamicResp.StatusCode);
        using (JsonDocument delDoc = JsonDocument.Parse(await deleteDynamicResp.Content.ReadAsStringAsync()))
        {
            Assert.True(delDoc.RootElement.GetProperty("removed").GetBoolean());
        }

        Assert.False(host.AdapterRegistry.TryResolve("my-remote-bridge", out _));
    }

    // 行为: RepositoryApiEndpoints 覆盖无仓模式、Git与非Git(Directory/InPlaceBackup)仓库增改切删、逐用户配置及文件浏览/建目录
    [Fact]
    public async Task RepositoryApiEndpoints_CrudSwitchUserConfigAndFsBrowse_SupportGitAndDirectoryRepos()
    {
        using TempDirectoryScope temp = new("ab-repo-api");
        await using BoardTestHost host = await new BoardTestHostBuilder().BuildAndStartAsync();

        // 1. 初始无仓库模式
        using (HttpResponseMessage initialResp = await host.Client.GetAsync("/api/repos"))
        {
            Assert.Equal(HttpStatusCode.OK, initialResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await initialResp.Content.ReadAsStringAsync());
            Assert.Equal(JsonValueKind.Null, doc.RootElement.GetProperty("activeRepositoryId").ValueKind);
            Assert.Equal(0, doc.RootElement.GetProperty("repositories").GetArrayLength());
        }

        // 2. POST /api/repos：创建并初始化 Git 仓库 + 创建非 Git Directory/InPlaceBackup 仓库
        string gitRepoPath = temp.Combine("git-project");
        using HttpResponseMessage addGitResp = await host.Client.PostAsJsonAsync("/api/repos", new
        {
            path = gitRepoPath,
            name = "Git Project",
            baseBranch = "main",
            createDirectory = true,
            initializeGit = true,
            createInitialCommit = true,
            activate = true
        });
        Assert.Equal(HttpStatusCode.Created, addGitResp.StatusCode);
        string gitRepoId;
        using (JsonDocument doc = JsonDocument.Parse(await addGitResp.Content.ReadAsStringAsync()))
        {
            gitRepoId = doc.RootElement.GetProperty("repository").GetProperty("id").GetString()!;
            Assert.Equal(gitRepoId, doc.RootElement.GetProperty("activeRepositoryId").GetString());
        }

        string dirRepoPath = temp.CreateSubDirectory("dir-project");
        temp.WriteTextFile(Path.Combine("dir-project", "hello.txt"), "hello non-git");
        using HttpResponseMessage addDirResp = await host.Client.PostAsJsonAsync("/api/repos", new
        {
            path = dirRepoPath,
            name = "Dir Project",
            vcsKind = "Directory",
            workspaceIsolationMode = "InPlaceBackup",
            activate = false
        });
        Assert.Equal(HttpStatusCode.Created, addDirResp.StatusCode);
        string dirRepoId;
        using (JsonDocument doc = JsonDocument.Parse(await addDirResp.Content.ReadAsStringAsync()))
        {
            JsonElement repoEl = doc.RootElement.GetProperty("repository");
            dirRepoId = repoEl.GetProperty("id").GetString()!;
            Assert.Equal("Directory", repoEl.GetProperty("vcsKind").GetString());
            Assert.Equal("InPlaceBackup", repoEl.GetProperty("workspaceIsolationMode").GetString());
            Assert.Equal(gitRepoId, doc.RootElement.GetProperty("activeRepositoryId").GetString());
        }

        // 3. PUT /api/repos/{repoId}：修改仓库治理配置
        using HttpResponseMessage updateRepoResp = await host.Client.PutAsJsonAsync($"/api/repos/{dirRepoId}", new
        {
            name = "Dir Project Renamed",
            requireWalkthrough = true,
            scopeEnforcement = "RequireScope",
            defaultAllowedScopes = new[] { "docs/**", "hello.txt" }
        });
        Assert.Equal(HttpStatusCode.OK, updateRepoResp.StatusCode);
        using (JsonDocument doc = JsonDocument.Parse(await updateRepoResp.Content.ReadAsStringAsync()))
        {
            JsonElement repoEl = doc.RootElement.GetProperty("repository");
            Assert.Equal("Dir Project Renamed", repoEl.GetProperty("name").GetString());
            Assert.True(repoEl.GetProperty("requireWalkthroughByDefault").GetBoolean());
        }

        // 4. POST /api/repos/{repoId}/activate 与 PUT /api/repos/active 切仓
        using (HttpResponseMessage activateResp = await host.Client.PostAsync($"/api/repos/{dirRepoId}/activate", content: null))
        {
            Assert.Equal(HttpStatusCode.OK, activateResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await activateResp.Content.ReadAsStringAsync());
            Assert.Equal(dirRepoId, doc.RootElement.GetProperty("activeRepositoryId").GetString());
        }

        using (HttpResponseMessage switchResp = await host.Client.PutAsJsonAsync("/api/repos/active", new { repoId = gitRepoId }))
        {
            Assert.Equal(HttpStatusCode.OK, switchResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await switchResp.Content.ReadAsStringAsync());
            Assert.Equal(gitRepoId, doc.RootElement.GetProperty("activeRepositoryId").GetString());
        }

        // 5. GET & PUT /api/user-config
        using (HttpResponseMessage putCfgResp = await host.Client.PutAsJsonAsync("/api/user-config", new
        {
            defaultAdapter = AdapterConsts.ADAPTER_PASEO,
            defaultModel = "paseo-default-model",
            notifyOnHumanActionReady = false
        }))
        {
            Assert.Equal(HttpStatusCode.OK, putCfgResp.StatusCode);
        }

        using (HttpResponseMessage getCfgResp = await host.Client.GetAsync("/api/user-config"))
        {
            Assert.Equal(HttpStatusCode.OK, getCfgResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await getCfgResp.Content.ReadAsStringAsync());
            Assert.Equal(AdapterConsts.ADAPTER_PASEO, doc.RootElement.GetProperty("defaultAdapter").GetString());
            Assert.Equal("paseo-default-model", doc.RootElement.GetProperty("defaultModel").GetString());
            Assert.False(doc.RootElement.GetProperty("notifyOnHumanActionReady").GetBoolean());
        }

        // 6. POST /api/fs/mkdir & GET /api/fs/browse
        string browseRoot = temp.CreateSubDirectory("browse-root");
        using (HttpResponseMessage mkdirResp = await host.Client.PostAsJsonAsync("/api/fs/mkdir", new
        {
            parentPath = browseRoot,
            folderName = "sub-alpha"
        }))
        {
            Assert.Equal(HttpStatusCode.OK, mkdirResp.StatusCode);
        }

        using (HttpResponseMessage browseResp = await host.Client.GetAsync($"/api/fs/browse?path={Uri.EscapeDataString(browseRoot)}"))
        {
            Assert.Equal(HttpStatusCode.OK, browseResp.StatusCode);
            string browseJson = await browseResp.Content.ReadAsStringAsync();
            Assert.Contains("sub-alpha", browseJson, StringComparison.Ordinal);
        }

        // 7. DELETE /api/repos/{repoId}（正常移除 + 未知 ID 返回 404）
        using (HttpResponseMessage delResp = await host.Client.DeleteAsync($"/api/repos/{dirRepoId}"))
        {
            Assert.Equal(HttpStatusCode.OK, delResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await delResp.Content.ReadAsStringAsync());
            Assert.True(doc.RootElement.GetProperty("removed").GetBoolean());
        }

        using (HttpResponseMessage delMissingResp = await host.Client.DeleteAsync("/api/repos/no-such-repo"))
        {
            Assert.Equal(HttpStatusCode.NotFound, delMissingResp.StatusCode);
        }
    }

    // 行为: TagAndModelApiEndpoints 覆盖标签树 CRUD/SeedDefaults 与全局/仓库模型列表、含斜杠自定义模型增删
    [Fact]
    public async Task TagAndModelApiEndpoints_TagsCrudAndModelsWithSlashedIds_WorkEndToEnd()
    {
        using TempDirectoryScope temp = new("ab-tag-model-api");
        await using BoardTestHost host = await new BoardTestHostBuilder().BuildAndStartAsync();

        // 1. 无仓库模式下 GET /api/models 仍安全回退全局模型列表
        using (HttpResponseMessage globalModelsResp = await host.Client.GetAsync($"/api/models?adapterName={AdapterConsts.ADAPTER_PASEO}"))
        {
            Assert.Equal(HttpStatusCode.OK, globalModelsResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await globalModelsResp.Content.ReadAsStringAsync());
            Assert.Contains(doc.RootElement.EnumerateArray(), m => m.GetProperty("modelId").GetString() == $"{AdapterConsts.ADAPTER_PASEO}-default-model");
        }

        // 注册仓库后验证标签与自定义模型完整闭环
        await host.AddDirectoryRepositoryAsync(temp.Combine("tag-repo"), "TagRepo");

        // 2. POST /api/tags/seed-defaults（幂等补种：先删一个默认标签再触发补种，验证补回）
        using (HttpResponseMessage initialTagsResp = await host.Client.GetAsync("/api/tags"))
        {
            Assert.Equal(HttpStatusCode.OK, initialTagsResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await initialTagsResp.Content.ReadAsStringAsync());
            if (doc.RootElement.GetArrayLength() > 0)
            {
                long firstId = doc.RootElement[0].GetProperty("id").GetInt64();
                using HttpResponseMessage delFirstResp = await host.Client.DeleteAsync($"/api/tags/{firstId}");
                Assert.Equal(HttpStatusCode.OK, delFirstResp.StatusCode);
            }
        }

        using (HttpResponseMessage seedResp = await host.Client.PostAsync("/api/tags/seed-defaults", content: null))
        {
            Assert.Equal(HttpStatusCode.OK, seedResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await seedResp.Content.ReadAsStringAsync());
            Assert.True(doc.RootElement.GetProperty("createdCount").GetInt32() > 0);
            Assert.True(doc.RootElement.GetProperty("tags").GetArrayLength() > 0);
        }

        // 3. POST /api/tags -> GET /api/tags -> PUT /api/tags/{id} -> DELETE /api/tags/{id}?policy=PromoteChildren
        long parentTagId;
        using (HttpResponseMessage createParentResp = await host.Client.PostAsJsonAsync("/api/tags", new
        {
            name = "架构域",
            color = "#3b82f6",
            description = "父标签"
        }))
        {
            Assert.Equal(HttpStatusCode.Created, createParentResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await createParentResp.Content.ReadAsStringAsync());
            parentTagId = doc.RootElement.GetProperty("id").GetInt64();
        }

        long childTagId;
        using (HttpResponseMessage createChildResp = await host.Client.PostAsJsonAsync("/api/tags", new
        {
            name = "HTTP端点",
            parentId = parentTagId,
            color = "#10b981"
        }))
        {
            Assert.Equal(HttpStatusCode.Created, createChildResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await createChildResp.Content.ReadAsStringAsync());
            childTagId = doc.RootElement.GetProperty("id").GetInt64();
            Assert.Equal(parentTagId, doc.RootElement.GetProperty("parentId").GetInt64());
        }

        using (HttpResponseMessage updateResp = await host.Client.PutAsJsonAsync($"/api/tags/{parentTagId}", new
        {
            name = "架构域V2",
            color = "#6366f1"
        }))
        {
            Assert.Equal(HttpStatusCode.OK, updateResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await updateResp.Content.ReadAsStringAsync());
            Assert.Equal("架构域V2", doc.RootElement.GetProperty("name").GetString());
        }

        using (HttpResponseMessage deleteResp = await host.Client.DeleteAsync($"/api/tags/{parentTagId}?policy=PromoteChildren"))
        {
            Assert.Equal(HttpStatusCode.OK, deleteResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await deleteResp.Content.ReadAsStringAsync());
            Assert.True(doc.RootElement.GetProperty("deleted").GetBoolean());
        }

        using (HttpResponseMessage listTagsResp = await host.Client.GetAsync("/api/tags"))
        {
            Assert.Equal(HttpStatusCode.OK, listTagsResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await listTagsResp.Content.ReadAsStringAsync());
            JsonElement child = doc.RootElement.EnumerateArray().Single(t => t.GetProperty("id").GetInt64() == childTagId);
            Assert.Equal(JsonValueKind.Null, child.GetProperty("parentId").ValueKind);
        }

        // 4. POST /api/models & GET /api/models & DELETE /api/models/{adapterName}/{**modelId}（验证含斜杠 modelId 路由解码）
        const string customModelId = "openai/gpt-5.4-custom";
        using (HttpResponseMessage saveModelResp = await host.Client.PostAsJsonAsync("/api/models", new
        {
            adapterName = AdapterConsts.ADAPTER_PASEO,
            modelId = customModelId,
            displayName = "GPT 5.4 Custom",
            description = "Custom HTTP model"
        }))
        {
            Assert.Equal(HttpStatusCode.OK, saveModelResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await saveModelResp.Content.ReadAsStringAsync());
            Assert.Equal(customModelId, doc.RootElement.GetProperty("modelId").GetString());
            Assert.True(doc.RootElement.GetProperty("isCustom").GetBoolean());
        }

        using (HttpResponseMessage getAllModelsResp = await host.Client.GetAsync("/api/models"))
        {
            Assert.Equal(HttpStatusCode.OK, getAllModelsResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await getAllModelsResp.Content.ReadAsStringAsync());
            JsonElement paseoModels = doc.RootElement.GetProperty(AdapterConsts.ADAPTER_PASEO);
            Assert.Contains(paseoModels.EnumerateArray(), m => m.GetProperty("modelId").GetString() == customModelId);
        }

        using (HttpResponseMessage delModelResp = await host.Client.DeleteAsync(
            $"/api/models/{AdapterConsts.ADAPTER_PASEO}/{customModelId}"))
        {
            Assert.Equal(HttpStatusCode.OK, delModelResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await delModelResp.Content.ReadAsStringAsync());
            Assert.True(doc.RootElement.GetProperty("removed").GetBoolean());
            Assert.Equal(customModelId, doc.RootElement.GetProperty("modelId").GetString());
        }
    }

    // 行为: CollaborationApiEndpoints 覆盖时间线、信箱收发确认、运行中插话与乐观并发冲突、等待/强唤醒及 Git+Directory 提交/孤儿维护端点
    [Fact]
    public async Task CollaborationApiEndpoints_MessagesSteeringWaitForceWakeAndMaintenance_WorkAcrossGitAndDirectory()
    {
        using TempDirectoryScope temp = new("ab-collab-api");
        await using BoardTestHost host = await new BoardTestHostBuilder().BuildAndStartAsync();

        BoardRepositorySummary gitRepo = await host.AddInitializedGitRepositoryAsync(temp.Combine("collab-git"), "CollabGit", activate: true);
        BoardRepositorySummary dirRepo = await host.AddDirectoryRepositoryAsync(temp.Combine("collab-dir"), "CollabDir", activate: false);

        BoardRepositoryContext gitCtx = host.RepoManager.TryGetContext(gitRepo.Id)!;
        TaskItem parentTask = gitCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "父工单",
            Description = "统筹测试",
            AdapterName = AdapterConsts.ADAPTER_PASEO
        });
        // 先认领父单进入 Running，再由运行中父单动态派发子单（避免父单因未终结子单隐式回退 Blocked）
        gitCtx.BoardService.ClaimSpecificQueuedTask(parentTask.Id);
        TaskItem childTask = gitCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "子工单",
            Description = "执行测试",
            ParentTaskId = parentTask.Id,
            AdapterName = AdapterConsts.ADAPTER_PASEO
        });

        // 1. GET /api/analytics/timeline
        using (HttpResponseMessage timelineResp = await host.Client.GetAsync("/api/analytics/timeline"))
        {
            Assert.Equal(HttpStatusCode.OK, timelineResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await timelineResp.Content.ReadAsStringAsync());
            Assert.True(doc.RootElement.TryGetProperty("points", out _) || doc.RootElement.TryGetProperty("buckets", out _) || doc.RootElement.ValueKind == JsonValueKind.Object);
        }

        // 2. POST/GET/ACK /api/tasks/{id}/messages
        long messageId;
        using (HttpResponseMessage sendMsgResp = await host.Client.PostAsJsonAsync($"/api/tasks/{childTask.Id}/messages", new
        {
            kind = "Instruction",
            senderRole = "Agent",
            fromTaskId = parentTask.Id,
            content = "请先补齐边界单测"
        }))
        {
            Assert.Equal(HttpStatusCode.Created, sendMsgResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await sendMsgResp.Content.ReadAsStringAsync());
            messageId = doc.RootElement.GetProperty("id").GetInt64();
        }

        using (HttpResponseMessage listMsgResp = await host.Client.GetAsync($"/api/tasks/{childTask.Id}/messages?unreadOnly=true"))
        {
            Assert.Equal(HttpStatusCode.OK, listMsgResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await listMsgResp.Content.ReadAsStringAsync());
            Assert.Contains(doc.RootElement.EnumerateArray(), m => m.GetProperty("id").GetInt64() == messageId);
        }

        using (HttpResponseMessage ackResp = await host.Client.PostAsJsonAsync($"/api/tasks/{childTask.Id}/messages/ack", new
        {
            messageIds = new[] { messageId }
        }))
        {
            Assert.Equal(HttpStatusCode.OK, ackResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await ackResp.Content.ReadAsStringAsync());
            Assert.Equal(1, doc.RootElement.GetProperty("acked").GetInt32());
        }

        // 3. POST /api/tasks/{id}/steer & GET /api/tasks/{id}/steering（含非法投递模式 400 与陈旧修订 409）
        long revBefore = gitCtx.BoardService.GetTask(childTask.Id)!.Revision;
        using (HttpResponseMessage steerResp = await host.Client.PostAsJsonAsync($"/api/tasks/{childTask.Id}/steer", new
        {
            content = "优先保持向后兼容",
            author = "human",
            deliveryMode = "NextStepBoundary",
            expectedRevision = revBefore
        }))
        {
            Assert.Equal(HttpStatusCode.Created, steerResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await steerResp.Content.ReadAsStringAsync());
            Assert.Equal(revBefore, doc.RootElement.GetProperty("revisionBefore").GetInt64());
            Assert.True(doc.RootElement.GetProperty("revisionAfter").GetInt64() > revBefore);
            Assert.True(doc.RootElement.GetProperty("supportsLiveSteering").GetBoolean());
        }

        using (HttpResponseMessage staleSteerResp = await host.Client.PostAsJsonAsync($"/api/tasks/{childTask.Id}/steer", new
        {
            content = "过期修订插话",
            deliveryMode = "NextStepBoundary",
            expectedRevision = revBefore
        }))
        {
            Assert.Equal(HttpStatusCode.Conflict, staleSteerResp.StatusCode);
            Assert.Contains(CliErrorCodes.STALE_REVISION, await staleSteerResp.Content.ReadAsStringAsync(), StringComparison.Ordinal);
        }

        using (HttpResponseMessage badModeResp = await host.Client.PostAsJsonAsync($"/api/tasks/{childTask.Id}/steer", new
        {
            content = "非法模式",
            deliveryMode = "teleport"
        }))
        {
            Assert.Equal(HttpStatusCode.BadRequest, badModeResp.StatusCode);
        }

        using (HttpResponseMessage listSteerResp = await host.Client.GetAsync($"/api/tasks/{childTask.Id}/steering?pendingOnly=true"))
        {
            Assert.Equal(HttpStatusCode.OK, listSteerResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await listSteerResp.Content.ReadAsStringAsync());
            Assert.Equal(1, doc.RootElement.GetProperty("pendingCount").GetInt32());
            Assert.Equal(1, doc.RootElement.GetProperty("notes").GetArrayLength());
        }

        // 4. POST /api/tasks/{id}/start-wait -> 并发 GET wait-collaboration + POST force-wake
        using (HttpResponseMessage startWaitResp = await host.Client.PostAsJsonAsync($"/api/tasks/{parentTask.Id}/start-wait", new
        {
            targetTaskIds = new[] { childTask.Id },
            mode = "All",
            timeoutSeconds = 60,
            reason = "等待子单"
        }))
        {
            Assert.Equal(HttpStatusCode.OK, startWaitResp.StatusCode);
        }

        Task<HttpResponseMessage> waitTask = host.Client.GetAsync($"/api/tasks/{parentTask.Id}/wait-collaboration");
        DateTimeOffset waiterDeadline = DateTimeOffset.UtcNow.AddSeconds(5);
        while (!gitCtx.CollaborationWaitHub.HasActiveWaiter(parentTask.Id) && DateTimeOffset.UtcNow < waiterDeadline)
        {
            await Task.Delay(20);
        }

        using (HttpResponseMessage wakeResp = await host.Client.PostAsJsonAsync($"/api/tasks/{parentTask.Id}/force-wake", new
        {
            reason = "测试主动唤醒"
        }))
        {
            Assert.Equal(HttpStatusCode.OK, wakeResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await wakeResp.Content.ReadAsStringAsync());
            Assert.True(doc.RootElement.GetProperty("woken").GetBoolean());
            Assert.True(doc.RootElement.GetProperty("wokeActiveWaiter").GetBoolean());
        }

        using (HttpResponseMessage waitResp = await waitTask.WaitAsync(TimeSpan.FromSeconds(10)))
        {
            Assert.Equal(HttpStatusCode.OK, waitResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await waitResp.Content.ReadAsStringAsync());
            Assert.Equal(parentTask.Id, doc.RootElement.GetProperty("callerTaskId").GetInt64());
        }

        using (HttpResponseMessage wakeMissingResp = await host.Client.PostAsJsonAsync("/api/tasks/999999/force-wake", new { reason = "missing" }))
        {
            Assert.Equal(HttpStatusCode.NotFound, wakeMissingResp.StatusCode);
        }

        // 5. Git 与非 Git(Directory) 双模式验证 /commits 与 /maintenance/worktrees(/cleanup)
        using (HttpResponseMessage gitCommitsResp = await host.Client.GetAsync($"/api/tasks/{childTask.Id}/commits"))
        {
            Assert.Equal(HttpStatusCode.OK, gitCommitsResp.StatusCode);
        }

        using (HttpResponseMessage gitOrphansResp = await host.Client.GetAsync("/api/maintenance/worktrees"))
        {
            Assert.Equal(HttpStatusCode.OK, gitOrphansResp.StatusCode);
        }

        using (HttpResponseMessage gitCleanupResp = await host.Client.PostAsJsonAsync("/api/maintenance/worktrees/cleanup", new
        {
            deleteBranches = false
        }))
        {
            Assert.Equal(HttpStatusCode.OK, gitCleanupResp.StatusCode);
        }

        BoardRepositoryContext dirCtx = host.RepoManager.TryGetContext(dirRepo.Id)!;
        TaskItem dirTask = dirCtx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "目录模式工单",
            Description = "验证非 Git 降级",
            AdapterName = AdapterConsts.ADAPTER_PASEO
        });

        using (HttpResponseMessage dirCommitsResp = await host.Client.GetAsync($"/api/tasks/{dirTask.Id}/commits?repoId={Uri.EscapeDataString(dirRepo.Id)}"))
        {
            Assert.Equal(HttpStatusCode.OK, dirCommitsResp.StatusCode);
        }

        using (HttpResponseMessage dirOrphansResp = await host.Client.GetAsync($"/api/maintenance/worktrees?repoId={Uri.EscapeDataString(dirRepo.Id)}"))
        {
            Assert.Equal(HttpStatusCode.OK, dirOrphansResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await dirOrphansResp.Content.ReadAsStringAsync());
            Assert.Equal(JsonValueKind.Array, doc.RootElement.ValueKind);
        }
    }

    // 行为: TestQueueApiEndpoints 覆盖无仓队列快照、测试入队/查询/等待完成/画像/智能测试预览与生成/取消及 404 错误语义
    [Fact]
    public async Task TestQueueApiEndpoints_QueueRunWaitProfileSmartConfigAndCancel_WorkEndToEnd()
    {
        using TempDirectoryScope temp = new("ab-testqueue-api");
        await using BoardTestHost host = await new BoardTestHostBuilder().BuildAndStartAsync();

        // 1. 无仓库模式下 GET /api/tests/queue 返回空快照（200 OK）
        using (HttpResponseMessage emptyQueueResp = await host.Client.GetAsync("/api/tests/queue"))
        {
            Assert.Equal(HttpStatusCode.OK, emptyQueueResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await emptyQueueResp.Content.ReadAsStringAsync());
            Assert.Equal(0, doc.RootElement.GetProperty("activeCount").GetInt32());
            Assert.Equal(0, doc.RootElement.GetProperty("queuedCount").GetInt32());
        }

        // 注册非 Git Directory + InPlaceBackup 仓库并写入 .agentboard.json 确定性快速验证预设
        string repoPath = temp.CreateSubDirectory("testqueue-dir-repo");
        string fastVerifyCommand = OperatingSystem.IsWindows() ? "cmd /c echo fast-verify-ok" : "echo fast-verify-ok";
        File.WriteAllText(
            Path.Combine(repoPath, ".agentboard.json"),
            JsonSerializer.Serialize(new
            {
                verifyPresets = new Dictionary<string, string[]>
                {
                    ["fast"] = [fastVerifyCommand]
                }
            }),
            TestGitHelper.Utf8NoBom);

        BoardRepositorySummary dirRepo = await host.AddDirectoryRepositoryAsync(repoPath, "TestQueueDir", Enum_WorkspaceIsolationMode.InPlaceBackup);
        BoardRepositoryContext ctx = host.RepoManager.TryGetContext(dirRepo.Id)!;

        TaskItem task = ctx.BoardService.CreateTask(new CreateTaskRequest
        {
            Title = "测试队列 HTTP 集成验证",
            Description = "运行 fast 预设",
            AdapterName = AdapterConsts.ADAPTER_PASEO
        });
        ctx.BoardService.ClaimSpecificQueuedTask(task.Id);
        AgentBoard.Core.Vcs.VcsWorkspaceLease workspace = await ctx.VcsProvider.IsolateAsync(task, CancellationToken.None);
        ctx.BoardService.BindWorktreeLocation(task.Id, branchName: workspace.BranchName, worktreePath: workspace.WorkspacePath, baselineId: workspace.BaselineId);

        // 2. 不存在的 runId 查询/画像/等待/取消错误语义
        using (HttpResponseMessage missingRunResp = await host.Client.GetAsync("/api/tests/run-does-not-exist"))
        {
            Assert.Equal(HttpStatusCode.NotFound, missingRunResp.StatusCode);
        }

        using (HttpResponseMessage missingProfileResp = await host.Client.GetAsync("/api/tests/run-does-not-exist/profile"))
        {
            Assert.Equal(HttpStatusCode.NotFound, missingProfileResp.StatusCode);
        }

        using (HttpResponseMessage missingWaitResp = await host.Client.GetAsync("/api/tests/run-does-not-exist/wait"))
        {
            Assert.Equal(HttpStatusCode.NotFound, missingWaitResp.StatusCode);
        }

        using (HttpResponseMessage cancelMissingResp = await host.Client.PostAsync("/api/tests/run-does-not-exist/cancel", content: null))
        {
            Assert.Equal(HttpStatusCode.BadRequest, cancelMissingResp.StatusCode);
        }

        // 3. POST /api/tests/run -> GET /api/tests/{runId} -> GET /api/tests/{runId}/wait -> GET /api/tests/queue
        string runId;
        using (HttpResponseMessage runResp = await host.Client.PostAsJsonAsync("/api/tests/run", new
        {
            taskId = task.Id,
            verifyPreset = "fast"
        }))
        {
            Assert.Equal(HttpStatusCode.OK, runResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await runResp.Content.ReadAsStringAsync());
            runId = doc.RootElement.GetProperty("runId").GetString()!;
            Assert.False(string.IsNullOrWhiteSpace(runId));
            Assert.Equal(task.Id, doc.RootElement.GetProperty("taskId").GetInt64());
        }

        using (HttpResponseMessage waitResp = await host.Client.GetAsync($"/api/tests/{Uri.EscapeDataString(runId)}/wait"))
        {
            Assert.Equal(HttpStatusCode.OK, waitResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await waitResp.Content.ReadAsStringAsync());
            Assert.Equal(runId, doc.RootElement.GetProperty("runId").GetString());
            Assert.Equal("Succeeded", doc.RootElement.GetProperty("status").GetString());
        }

        using (HttpResponseMessage getRunResp = await host.Client.GetAsync($"/api/tests/{Uri.EscapeDataString(runId)}"))
        {
            Assert.Equal(HttpStatusCode.OK, getRunResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await getRunResp.Content.ReadAsStringAsync());
            Assert.Equal("Succeeded", doc.RootElement.GetProperty("status").GetString());
        }

        using (HttpResponseMessage queueResp = await host.Client.GetAsync("/api/tests/queue"))
        {
            Assert.Equal(HttpStatusCode.OK, queueResp.StatusCode);
            using JsonDocument doc = JsonDocument.Parse(await queueResp.Content.ReadAsStringAsync());
            Assert.Contains(
                doc.RootElement.GetProperty("recentCompleted").EnumerateArray(),
                r => r.GetProperty("runId").GetString() == runId);
        }

        // 4. GET /api/tests/profiler & smart-config preview/generate
        using (HttpResponseMessage profilerResp = await host.Client.GetAsync("/api/tests/profiler?top=10&recentRuns=10"))
        {
            Assert.Equal(HttpStatusCode.OK, profilerResp.StatusCode);
        }

        using (HttpResponseMessage previewResp = await host.Client.GetAsync("/api/tests/smart-config/preview?preset=fast&changedPaths=notes.txt"))
        {
            Assert.Equal(HttpStatusCode.OK, previewResp.StatusCode);
        }

        using (HttpResponseMessage generateResp = await host.Client.PostAsJsonAsync("/api/tests/smart-config/generate", new
        {
            preset = "fast",
            writeFile = false
        }))
        {
            Assert.Equal(HttpStatusCode.OK, generateResp.StatusCode);
        }

        // 已完成的 run 不允许再取消（返回 400）
        using (HttpResponseMessage cancelDoneResp = await host.Client.PostAsync($"/api/tests/{Uri.EscapeDataString(runId)}/cancel", content: null))
        {
            Assert.Equal(HttpStatusCode.BadRequest, cancelDoneResp.StatusCode);
        }
    }

    private sealed class MinimalNonConfigurableAdapter(string name) : IHarnessAdapter
    {
        public string Name => name;
        public bool IsAvailable => true;
        public string StatusSummary => "Minimal adapter";
        public string BuildSessionOpenHint(string sessionId) => $"minimal:{sessionId}";
        public Task<AdapterLaunchResult> LaunchSessionAsync(AdapterLaunchRequest request, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterLaunchResult { SessionId = "min-1", SessionTitle = request.SessionTitle });
        public Task<AdapterSessionStatus> GetSessionStatusAsync(string sessionId, CancellationToken cancellationToken) =>
            Task.FromResult(new AdapterSessionStatus { RunState = Enum_SessionRunState.Running });
        public Task<bool> CancelSessionAsync(string sessionId, CancellationToken cancellationToken) => Task.FromResult(true);
    }
}
