using AgentBoard.Adapters.Constants;
using AgentBoard.Adapters.Models;
using AgentBoard.Adapters.Paseo;
using AgentBoard.Core.Enums;
using AgentBoard.Core.Models;

namespace AgentBoard.Tests;

public sealed class PaseoHarnessAdapterTests
{
    // 行为: AgentBoard/Paseo模型别名与跨提供商解析
    [Theory]
    [InlineData(null, "antigravity", "gemini-4-neon")]
    [InlineData("pro", "antigravity", "gemini-4-neon")]
    [InlineData("flash", "antigravity", "gemini-4-hydrogen")]
    [InlineData("flash_lite", "antigravity", "gemini-4-hydrogen")]
    [InlineData("claude-opus-5-5", "antigravity", "claude-opus-5-5")]
    [InlineData("codex/gpt-5.4", "codex", "gpt-5.4")]
    [InlineData("antigravity/pro", "antigravity", "gemini-4-neon")]
    public void ResolveProviderAndModel_MapsAliasesAndExplicitProviders(
        string? input,
        string expectedProvider,
        string expectedModel)
    {
        (string provider, string model) = PaseoModelResolver.ResolveProviderAndModel(input);
        Assert.Equal(expectedProvider, provider);
        Assert.Equal(expectedModel, model);
    }

    // 行为: AgentBoard/Paseo直连启动会话在主仓库项目下创建同名工单工作区并传递标签参数
    [Fact]
    public async Task LaunchSessionAsync_DirectMode_CreatesNamedTaskWorkspaceUnderMainProject()
    {
        string repoRoot = Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar);
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        runner.Enqueue(new PaseoCliResult(
            0,
            $$"""[{"projectId":"prj_galaxybox","path":"{{repoRoot.Replace("\\", "\\\\")}}"}]""",
            string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"workspaceId":"wks_task_42"}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_paseo_001"}}""", string.Empty));
        PaseoHarnessAdapter adapter = new(runner, repoRoot);

        AdapterLaunchResult result = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 42, Title = "适配测试", Model = "flash" },
            SessionTitle = "[#42][Dev] 适配测试",
            Prompt = "第一行\n第二行",
            ExecutionMode = Enum_ExecutionMode.AutoImplement,
            WorktreePath = Path.Combine(repoRoot, "pool-6"),
            Tags = ["agentboard", "auto-implement"]
        }, CancellationToken.None);

        Assert.Equal("ag_paseo_001", result.SessionId);
        Assert.Equal("paseo agent open ag_paseo_001", result.OpenHint);
        Assert.Equal(4, runner.Invocations.Count);
        Assert.Equal(["workspace", "ls", "--json"], runner.Invocations[0]);
        Assert.Equal("project", runner.Invocations[1][0]);
        Assert.Equal("workspace", runner.Invocations[2][0]);
        Assert.Contains("prj_galaxybox", runner.Invocations[2]);
        Assert.Contains("[#42][Dev] 适配测试", runner.Invocations[2]);
        IReadOnlyList<string> args = runner.Invocations[3];
        Assert.Equal("run", args[0]);
        Assert.Contains("--workspace", args);
        Assert.Contains("wks_task_42", args);
        Assert.DoesNotContain("--cwd", args);
        Assert.Contains("gemini-4-hydrogen", args);
        Assert.Equal("第一行\n第二行", args[^1]);
    }

    // 行为: AgentBoard/Paseo批处理降级模式创建工作区失败时回退主仓库目录并通过单轮磁盘提示词文件直接拉起执行
    [Fact]
    public async Task LaunchSessionAsync_NonDirectMultiLine_FallsBackToRepoCwdAndSingleTurnPromptFile()
    {
        string repoRoot = Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar);
        string promptDir = Path.Combine(Path.GetTempPath(), $"paseo-pt1-{Guid.NewGuid():N}");
        Directory.CreateDirectory(promptDir);
        try
        {
            FakePaseoCliRunner runner = new(supportsDirectMultiLine: false);
            runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
            runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
            runner.Enqueue(new PaseoCliResult(1, string.Empty, "create failed"));
            runner.Enqueue(new PaseoCliResult(0, """{"id":"ag_paseo_002"}""", string.Empty));

            PaseoHarnessAdapter adapter = new(runner, repoRoot);
            AdapterLaunchResult result = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = new TaskItem { Id = 7, Title = "长提示词", Model = "pro" },
                SessionTitle = "[#7][Dev] 长提示词",
                Prompt = "多行任务\n详细说明",
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                WorktreePath = Path.Combine(repoRoot, "pool-6"),
                PromptTempDirectory = promptDir
            }, CancellationToken.None);

            Assert.Equal("ag_paseo_002", result.SessionId);
            Assert.Equal(4, runner.Invocations.Count);
            Assert.Contains("--cwd", runner.Invocations[3]);
            Assert.Contains(repoRoot, runner.Invocations[3]);
            string directArg = runner.Invocations[3][^1];
            Assert.DoesNotContain('\n', directArg);
            Assert.DoesNotContain("已就绪", directArg);

            string[] files = Directory.GetFiles(promptDir, "dispatch-prompt-7-*.md");
            Assert.Single(files);
            string normalizedPromptPath = files[0].Replace('\\', '/');
            Assert.Contains(normalizedPromptPath, directArg);
            Assert.DoesNotContain('\\', directArg);
            Assert.Equal("多行任务\n详细说明", File.ReadAllText(files[0]));
        }
        finally
        {
            if (Directory.Exists(promptDir)) Directory.Delete(promptDir, recursive: true);
        }
    }

    // 行为: AgentBoard/Paseo会话状态查询与缺失处理
    [Theory]
    [InlineData(0, """{"agent":{"status":"running","title":"[#1] 测试"}}""", "", Enum_SessionRunState.Running)]
    [InlineData(0, """{"status":"idle","name":"[#1] 测试"}""", "", Enum_SessionRunState.Idle)]
    [InlineData(0, """{"status":"idle","archived":true}""", "", Enum_SessionRunState.Exited)]
    [InlineData(1, "", """{"error":{"code":"AGENT_NOT_FOUND","message":"not found"}}""", Enum_SessionRunState.NotFound)]
    [InlineData(1, "", """{"error":{"code":"DAEMON_NOT_RUNNING","message":"daemon stopped"}}""", Enum_SessionRunState.Unknown)]
    public async Task GetSessionStatusAsync_MapsPaseoResponsesToRunState(
        int exitCode,
        string stdOut,
        string stdErr,
        Enum_SessionRunState expectedState)
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(exitCode, stdOut, stdErr));
        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        AdapterSessionStatus status = await adapter.GetSessionStatusAsync("ag_123", CancellationToken.None);

        Assert.Equal(expectedState, status.RunState);
        Assert.Equal("paseo agent open ag_123", status.OpenHint);
    }

    // 行为: AgentBoard/Paseo会话取消归档合入标记与专属工作区联动
    [Fact]
    public async Task LifecycleOperations_InvokeCorrespondingPaseoCommandsAndSyncTaskWorkspace()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        // CancelSessionAsync
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        // ArchiveSessionAsync: archive agent -> ls --global --all -> workspace ls -> workspace archive
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_other","workspaceId":"wks_other"},{"id":"ag_a","workspaceId":"wks_task_9","archived":true}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_task_9","name":"[#9][Dev] 示例"}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        // MarkSessionMergedAsync: agent update -> ls --global --all -> workspace ls -> workspace rename
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_a","workspaceId":"wks_task_9"}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_task_9","name":"[#9][Dev] 示例"}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        // ListTaskSessionIdsAsync
        runner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_a"},{"agentId":"ag_b"}]""", string.Empty));
        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        Assert.True(await adapter.CancelSessionAsync("ag_a", CancellationToken.None));
        Assert.True(await adapter.ArchiveSessionAsync("ag_a", archived: true, CancellationToken.None));
        Assert.True(await adapter.MarkSessionMergedAsync("ag_a", 9, "[#9][Dev] 示例", "1234567890abcdef", CancellationToken.None));
        IReadOnlyList<string> ids = await adapter.ListTaskSessionIdsAsync(9, CancellationToken.None);

        Assert.Equal(["ag_a", "ag_b"], ids);
        Assert.Contains(runner.Invocations, inv => inv.SequenceEqual(["workspace", "archive", "wks_task_9", "--json"]));
        Assert.Contains(runner.Invocations, inv => inv.SequenceEqual(["workspace", "rename", "wks_task_9", "[已合入] [#9][Dev] 示例", "--json"]));
    }

    // 行为: AgentBoard/Paseo归档会话时保护用户共享main工作区不被误归档
    [Fact]
    public async Task ArchiveSessionAsync_DoesNotArchiveSharedMainWorkspace()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_main","workspaceId":"wks_main","archived":true}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_main","name":"main"}]""", string.Empty));
        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        Assert.True(await adapter.ArchiveSessionAsync("ag_main", archived: true, CancellationToken.None));
        Assert.DoesNotContain(runner.Invocations, inv => inv.Count >= 2 && inv[0] == "workspace" && inv[1] == "archive");
    }

    // 行为: AgentBoard/Paseo会话已归档时仍幂等清理未归档的工单专属工作区
    [Fact]
    public async Task ArchiveSessionAsync_AlreadyArchivedAgent_StillArchivesOwnedWorkspaceAndReturnsTrue()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(1, string.Empty, """{"error":{"code":"AGENT_ALREADY_ARCHIVED","message":"Agent ag_done is already archived"}}"""));
        runner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_done","workspaceId":"wks_task_11","archived":true}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_task_11","name":"[#11][Dev] 历史残留"}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        Assert.True(await adapter.ArchiveSessionAsync("ag_done", archived: true, CancellationToken.None));
        Assert.Contains(runner.Invocations, inv => inv.SequenceEqual(["workspace", "archive", "wks_task_11", "--json"]));
    }

    // 行为: AgentBoard/Paseo守护进程探活与动态模型同步解析（同步属性零阻塞，异步探活/刷新后反映最新CLI状态）
    [Fact]
    public async Task DaemonProbeAndModelCatalog_ReflectCliState()
    {
        // 1) 首次冷态同步访问必须零阻塞返回安全默认值（未就绪 + 内置档位）
        TaskCompletionSource<PaseoCliResult> holdGate = new(TaskCreationOptions.RunContinuationsAsynchronously);
        PaseoHarnessAdapter coldAdapter = new(
            new DelegatingPaseoCliRunner((_, _) => holdGate.Task),
            Path.GetTempPath());
        Assert.False(coldAdapter.IsAvailable);
        Assert.Contains("检测", coldAdapter.StatusSummary);
        IReadOnlyList<AdapterModelOption> coldModels = coldAdapter.GetBuiltInModels();
        Assert.Contains(coldModels, m => m.ModelId == "pro");
        holdGate.TrySetResult(new PaseoCliResult(0, """{"localDaemon":"ready","listen":"127.0.0.1:6767"}""", string.Empty));

        // 2) 显式异步探活与模型刷新后，同步属性立即可见最新探活与动态模型结果
        PaseoHarnessAdapter adapter = new(
            new DelegatingPaseoCliRunner((args, _) =>
            {
                if (args.SequenceEqual(["daemon", "status", "--json"]))
                {
                    return Task.FromResult(new PaseoCliResult(0, """{"localDaemon":"ready","listen":"127.0.0.1:6767"}""", string.Empty));
                }

                if (args.SequenceEqual(["provider", "ls", "--json"]))
                {
                    return Task.FromResult(new PaseoCliResult(0, """[{"id":"antigravity","available":true}]""", string.Empty));
                }

                if (args.Count >= 4 && args[0] == "provider" && args[1] == "models" && args[2] == "antigravity")
                {
                    return Task.FromResult(new PaseoCliResult(0, """[{"id":"gemini-4-neon","name":"Gemini 4 Neon"}]""", string.Empty));
                }

                return Task.FromResult(new PaseoCliResult(1, string.Empty, "unexpected"));
            }),
            Path.GetTempPath());

        HarnessProbeResult probe = await adapter.ProbeAsync(clearOnFailure: false, CancellationToken.None);
        Assert.True(probe.Connected);
        Assert.True(adapter.IsAvailable);
        Assert.Contains("127.0.0.1:6767", adapter.StatusSummary);

        IReadOnlyList<AdapterModelOption> refreshed = await adapter.RefreshModelsAsync(CancellationToken.None);
        Assert.Contains(refreshed, m => m.ModelId == "pro");
        Assert.Contains(refreshed, m => m.ModelId == "gemini-4-neon" && m.Source == "paseo");

        IReadOnlyList<AdapterModelOption> models = adapter.GetBuiltInModels();
        Assert.Contains(models, m => m.ModelId == "pro");
        Assert.Contains(models, m => m.ModelId == "gemini-4-neon" && m.Source == "paseo");
    }

    // 行为: AgentBoard/Paseo只读审计与交互只读会话统一使用full-access与只读提示词且复用或创建[#taskId]工单工作区
    [Fact]
    public async Task LaunchSessionAsync_ReadOnlyModes_UseFullAccessPromptGuardAndTaskWorkspace()
    {
        string repoRoot = Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar);

        // 1) StrictNoNetwork + 已有 [#68] 工作区 -> 直接复用、full-access、前置 [只读审查模式] 与只读标签
        List<IReadOnlyList<string>> reuseInvocations = [];
        PaseoHarnessAdapter reuseTrackingAdapter = new(new DelegatingPaseoCliRunner((args, _) =>
        {
            reuseInvocations.Add(args.ToList());
            if (args.SequenceEqual(["workspace", "ls", "--json"]))
            {
                return Task.FromResult(new PaseoCliResult(0, $$"""[{"workspaceId":"wks_task_68","title":"[#68][收尾] 统筹父单","path":"{{repoRoot.Replace("\\", "\\\\")}}"}]""", string.Empty));
            }
            if (args[0] == "run")
            {
                return Task.FromResult(new PaseoCliResult(0, """{"agentId":"ag_audit_68"}""", string.Empty));
            }
            return Task.FromResult(new PaseoCliResult(0, "{}", string.Empty));
        }), repoRoot);

        AdapterLaunchResult strictRes = await reuseTrackingAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 68, Title = "统筹父单", Model = "flash" },
            SessionTitle = "[#68][ParentAudit-R1]",
            Prompt = "执行独立审计",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = repoRoot,
            WorktreePath = Path.Combine(repoRoot, "wt-68"),
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.StrictNoNetwork,
            Tags = ["agentboard", "task-68", "parent-audit-r1"]
        }, CancellationToken.None);

        Assert.Equal("ag_audit_68", strictRes.SessionId);
        Assert.DoesNotContain(reuseInvocations, inv => inv.Count >= 2 && inv[0] == "workspace" && inv[1] == "create");
        IReadOnlyList<string> strictArgs = reuseInvocations.Single(inv => inv[0] == "run");
        Assert.Contains("--workspace", strictArgs);
        Assert.Contains("wks_task_68", strictArgs);
        Assert.DoesNotContain("--cwd", strictArgs);
        int strictModeIdx = strictArgs.ToList().IndexOf("--mode");
        Assert.True(strictModeIdx >= 0 && strictArgs[strictModeIdx + 1] == AdapterConsts.PASEO_DEFAULT_MODE);
        Assert.DoesNotContain(AdapterConsts.PASEO_READ_ONLY_MODE, strictArgs);
        Assert.Contains("read_only=true", strictArgs);
        Assert.Contains("read_only_kind=strict_no_network", strictArgs);
        Assert.Contains("[只读审查模式]", strictArgs[^1]);

        // 2) 无已有工作区 + SessionTitle 缺少 [# -> 自动补 [#99] 前缀创建工作区；InteractiveCli 使用 full-access + [只读模式（InteractiveCli）]
        FakePaseoCliRunner createRunner = new(supportsDirectMultiLine: true);
        createRunner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        createRunner.Enqueue(new PaseoCliResult(
            0,
            $$"""[{"projectId":"prj_ab","path":"{{repoRoot.Replace("\\", "\\\\")}}"}]""",
            string.Empty));
        createRunner.Enqueue(new PaseoCliResult(0, """{"workspaceId":"wks_task_99"}""", string.Empty));
        createRunner.Enqueue(new PaseoCliResult(0, """{"agentId":"ag_ro_99"}""", string.Empty));
        PaseoHarnessAdapter createAdapter = new(createRunner, repoRoot);

        AdapterLaunchResult interactiveRes = await createAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 99, Title = "只读步骤", Model = "flash" },
            SessionTitle = "无编号标题",
            Prompt = "检查代码",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = repoRoot,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.InteractiveCli
        }, CancellationToken.None);

        Assert.Equal("ag_ro_99", interactiveRes.SessionId);
        IReadOnlyList<string> createArgs = createRunner.Invocations.Single(inv => inv.Count >= 2 && inv[0] == "workspace" && inv[1] == "create");
        Assert.Contains("[#99] 无编号标题", createArgs);
        IReadOnlyList<string> interactiveRunArgs = createRunner.Invocations.Single(inv => inv[0] == "run");
        Assert.Contains("--workspace", interactiveRunArgs);
        Assert.Contains("wks_task_99", interactiveRunArgs);
        Assert.DoesNotContain("--cwd", interactiveRunArgs);
        int interModeIdx = interactiveRunArgs.ToList().IndexOf("--mode");
        Assert.True(interModeIdx >= 0 && interactiveRunArgs[interModeIdx + 1] == AdapterConsts.PASEO_DEFAULT_MODE);
        Assert.DoesNotContain(AdapterConsts.PASEO_READ_ONLY_MODE, interactiveRunArgs);
        Assert.Contains("read_only=true", interactiveRunArgs);
        Assert.Contains("read_only_kind=interactive_cli", interactiveRunArgs);
        Assert.Contains("[只读模式（InteractiveCli）]", interactiveRunArgs[^1]);

        // 2b) 已自带 [READ-ONLY MODE] 或 [只读 前缀时不重复叠加横幅
        FakePaseoCliRunner dedupRunner = new(supportsDirectMultiLine: true);
        dedupRunner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_task_68","title":"[#68] 只读审查"}]""", string.Empty));
        dedupRunner.Enqueue(new PaseoCliResult(0, """{"agentId":"ag_ro_dedup"}""", string.Empty));
        PaseoHarnessAdapter dedupAdapter = new(dedupRunner, repoRoot);
        await dedupAdapter.LaunchSessionAsync(new AdapterLaunchRequest
        {
            Task = new TaskItem { Id = 68, Title = "双端防重", Model = "flash" },
            SessionTitle = "[#68][Review]",
            Prompt = "  [READ-ONLY MODE] Already guarded\n\n检查变更",
            ExecutionMode = Enum_ExecutionMode.PlanOnly,
            RepositoryRoot = repoRoot,
            ReadOnlyModeKind = Enum_ReadOnlyModeKind.StrictNoNetwork
        }, CancellationToken.None);
        IReadOnlyList<string> dedupRunArgs = dedupRunner.Invocations.Single(inv => inv[0] == "run");
        Assert.Equal("  [READ-ONLY MODE] Already guarded\n\n检查变更", dedupRunArgs[^1]);
        Assert.DoesNotContain("[只读审查模式]", dedupRunArgs[^1], StringComparison.Ordinal);

        // 3) 归档：当工作区仍有另一活跃会话时保留工作区；最后一个会话归档时联动归档工作区
        FakePaseoCliRunner sharedArchiveRunner = new(supportsDirectMultiLine: true);
        sharedArchiveRunner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        sharedArchiveRunner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_parent_68","workspaceId":"wks_task_68","archived":false},{"id":"ag_audit_68","workspaceId":"wks_task_68","archived":true}]""", string.Empty));
        PaseoHarnessAdapter sharedArchiveAdapter = new(sharedArchiveRunner, repoRoot);
        Assert.True(await sharedArchiveAdapter.ArchiveSessionAsync("ag_audit_68", archived: true, CancellationToken.None));
        Assert.DoesNotContain(sharedArchiveRunner.Invocations, inv => inv.Count >= 2 && inv[0] == "workspace" && inv[1] == "archive");

        FakePaseoCliRunner lastArchiveRunner = new(supportsDirectMultiLine: true);
        lastArchiveRunner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        lastArchiveRunner.Enqueue(new PaseoCliResult(0, """[{"id":"ag_ro_99","workspaceId":"wks_task_99","archived":true}]""", string.Empty));
        lastArchiveRunner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_task_99","title":"","name":"[#99] 无编号标题"}]""", string.Empty));
        lastArchiveRunner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        PaseoHarnessAdapter lastArchiveAdapter = new(lastArchiveRunner, repoRoot);
        Assert.True(await lastArchiveAdapter.ArchiveSessionAsync("ag_ro_99", archived: true, CancellationToken.None));
        Assert.Contains(lastArchiveRunner.Invocations, inv => inv.SequenceEqual(["workspace", "archive", "wks_task_99", "--json"]));
    }

    // 行为: AgentBoard/Paseo直连模式下超长提示词落盘并通过单轮直接指令读取，消除两轮握手开销
    [Fact]
    public async Task LaunchSessionAsync_DirectMode_LongPrompt_UsesSingleTurnPromptFile()
    {
        string repoRoot = Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar);
        string promptDir = Path.Combine(Path.GetTempPath(), $"paseo-pt2-{Guid.NewGuid():N}");
        Directory.CreateDirectory(promptDir);
        try
        {
            FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
            runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
            runner.Enqueue(new PaseoCliResult(
                0,
                $$"""[{"projectId":"prj_galaxybox","path":"{{repoRoot.Replace("\\", "\\\\")}}"}]""",
                string.Empty));
            runner.Enqueue(new PaseoCliResult(0, """{"workspaceId":"wks_task_397"}""", string.Empty));
            runner.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_paseo_397"}}""", string.Empty));

            string longPrompt = string.Concat(Enumerable.Repeat(
                "瘦身 ClientText 并拆分离线工作区层 \"引号\" 与 \\反斜杠\\ 上下文切片内容\n",
                800));
            Assert.True(longPrompt.Length > 30_000);

            PaseoHarnessAdapter adapter = new(runner, repoRoot);
            AdapterLaunchResult result = await adapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = new TaskItem { Id = 397, Title = "超长提示词", Model = "pro" },
                SessionTitle = "[#397][Dev] 超长提示词",
                Prompt = longPrompt,
                ExecutionMode = Enum_ExecutionMode.AutoImplement,
                WorktreePath = Path.Combine(repoRoot, "pool-0"),
                PromptTempDirectory = promptDir,
                Tags = ["agentboard", "task-397", "auto-implement"]
            }, CancellationToken.None);

            Assert.Equal("ag_paseo_397", result.SessionId);
            Assert.Equal(4, runner.Invocations.Count);
            IReadOnlyList<string> runArgs = runner.Invocations[3];
            Assert.Equal("run", runArgs[0]);
            Assert.NotEqual(longPrompt, runArgs[^1]);
            Assert.True(runArgs[^1].Length < 500);
            Assert.DoesNotContain("已就绪", runArgs[^1]);

            string[] files = Directory.GetFiles(promptDir, "dispatch-prompt-397-*.md");
            Assert.Single(files);
            string normalizedPromptPath = files[0].Replace('\\', '/');
            Assert.Contains(normalizedPromptPath, runArgs[^1]);
            Assert.DoesNotContain('\\', runArgs[^1]);
            Assert.Equal(longPrompt, File.ReadAllText(files[0]));
        }
        finally
        {
            if (Directory.Exists(promptDir)) Directory.Delete(promptDir, recursive: true);
        }
    }

    // 行为: AgentBoard/Paseo启动进程异常时自动归档已创建的工单专属工作区避免泄漏
    [Fact]
    public async Task LaunchSessionAsync_WhenRunThrows_ArchivesOwnedTaskWorkspace()
    {
        string repoRoot = Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar);
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
        runner.Enqueue(new PaseoCliResult(
            0,
            $$"""[{"projectId":"prj_galaxybox","path":"{{repoRoot.Replace("\\", "\\\\")}}"}]""",
            string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"workspaceId":"wks_task_397_throw"}""", string.Empty));
        runner.EnqueueException(new System.ComponentModel.Win32Exception(206, "文件名或扩展名太长"));
        runner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_task_397_throw","name":"[#397][Dev] 启动异常"}]""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));

        PaseoHarnessAdapter adapter = new(runner, repoRoot);
        await Assert.ThrowsAsync<System.ComponentModel.Win32Exception>(() =>
            adapter.LaunchSessionAsync(new AdapterLaunchRequest
            {
                Task = new TaskItem { Id = 397, Title = "启动异常", Model = "pro" },
                SessionTitle = "[#397][Dev] 启动异常",
                Prompt = "短提示词",
                ExecutionMode = Enum_ExecutionMode.AutoImplement
            }, CancellationToken.None));

        Assert.DoesNotContain(runner.Invocations, inv => inv.Count >= 1 && inv[0] == "archive");
        Assert.Contains(runner.Invocations, inv => inv.SequenceEqual(["workspace", "archive", "wks_task_397_throw", "--json"]));
    }

    // 行为: AgentBoard/Paseo单轮大提示词启动失败时清理临时指令文件并回滚归档新建工作区
    [Fact]
    public async Task LaunchSessionAsync_WhenSingleTurnRunFails_CleansPromptFileAndArchivesOwnedWorkspace()
    {
        string repoRoot = Path.GetFullPath(Path.GetTempPath()).TrimEnd(Path.DirectorySeparatorChar);
        string promptDir = Path.Combine(Path.GetTempPath(), $"paseo-fail-{Guid.NewGuid():N}");
        Directory.CreateDirectory(promptDir);
        try
        {
            FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
            runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));
            runner.Enqueue(new PaseoCliResult(
                0,
                $$"""[{"projectId":"prj_galaxybox","path":"{{repoRoot.Replace("\\", "\\\\")}}"}]""",
                string.Empty));
            runner.Enqueue(new PaseoCliResult(0, """{"workspaceId":"wks_task_397_run_fail"}""", string.Empty));
            runner.Enqueue(new PaseoCliResult(1, string.Empty, """{"error":{"code":"RUN_FAILED","message":"launch error"}}"""));
            runner.Enqueue(new PaseoCliResult(0, """[{"workspaceId":"wks_task_397_run_fail","name":"[#397][Dev] 启动失败"}]""", string.Empty));
            runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));

            string longPrompt = new('测', 25_000);
            PaseoHarnessAdapter adapter = new(runner, repoRoot);
            InvalidOperationException ex = await Assert.ThrowsAsync<InvalidOperationException>(() =>
                adapter.LaunchSessionAsync(new AdapterLaunchRequest
                {
                    Task = new TaskItem { Id = 397, Title = "启动失败", Model = "pro" },
                    SessionTitle = "[#397][Dev] 启动失败",
                    Prompt = longPrompt,
                    ExecutionMode = Enum_ExecutionMode.AutoImplement,
                    PromptTempDirectory = promptDir
                }, CancellationToken.None));

            Assert.Contains("launch error", ex.Message, StringComparison.Ordinal);
            Assert.Empty(Directory.GetFiles(promptDir, "dispatch-prompt-*.md"));
            Assert.DoesNotContain(runner.Invocations, inv => inv.Count >= 1 && inv[0] == "send");
            Assert.Contains(runner.Invocations, inv => inv.SequenceEqual(["workspace", "archive", "wks_task_397_run_fail", "--json"]));
        }
        finally
        {
            if (Directory.Exists(promptDir)) Directory.Delete(promptDir, recursive: true);
        }
    }

    // 行为: AgentBoard/Paseo子进程启动时剥离宿主临时会话上下文环境变量但保留配置目录
    [Fact]
    public void BuildStartInfo_StripsTransientPaseoContextEnvVarsWhileKeepingPaseoHome()
    {
        string tempCli = Path.Combine(Path.GetTempPath(), $"paseo-test-{Guid.NewGuid():N}.cmd");
        File.WriteAllText(tempCli, "@echo off\r\n");

        try
        {
            Dictionary<string, string?> sourceEnv = new(StringComparer.OrdinalIgnoreCase)
            {
                [AdapterConsts.ENV_PASEO_AGENT_ID] = "caller-agent-123",
                [AdapterConsts.ENV_PASEO_WORKSPACE_ID] = "wks_caller_123",
                [AdapterConsts.ENV_PASEO_AGENT_CWD] = Path.GetTempPath(),
                ["PASEO_HOME"] = @"C:\CustomPaseoHome"
            };

            PaseoCliRunner runner = new(tempCli);
            System.Diagnostics.ProcessStartInfo startInfo = runner.BuildStartInfo(
                ["run", "--json"],
                workingDirectory: null,
                sourceEnv: sourceEnv);

            Assert.False(startInfo.Environment.ContainsKey(AdapterConsts.ENV_PASEO_AGENT_ID));
            Assert.False(startInfo.Environment.ContainsKey(AdapterConsts.ENV_PASEO_WORKSPACE_ID));
            Assert.False(startInfo.Environment.ContainsKey(AdapterConsts.ENV_PASEO_AGENT_CWD));
            Assert.Equal(@"C:\CustomPaseoHome", startInfo.Environment["PASEO_HOME"]);
        }
        finally
        {
            if (File.Exists(tempCli))
            {
                File.Delete(tempCli);
            }
        }
    }

    // 行为: Paseo WaitForSessionExitAndUsageAsync 在会话刚推进仍处于 running 时有界轮询直到拿到 LastUsage，避免异步刷盘竞态漏采
    [Fact]
    public async Task WaitForSessionExitAndUsageAsync_PollsWhileRunning_UntilLastUsageArrives()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        // Poll 1: running, lastUsage=null
        runner.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_poll_1","provider":"claude","status":"running","lastUsage":null}}""", string.Empty));
        // Poll 2: idle, lastUsage populated
        runner.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_poll_1","provider":"claude","status":"idle","lastUsage":{"inputTokens":2400,"outputTokens":600,"cachedInputTokens":800,"costUsd":0.032}}}""", string.Empty));

        PaseoHarnessAdapter adapter = new(runner)
        {
            UsageBackfillMaxWait = TimeSpan.FromSeconds(10),
            UsageBackfillPollInterval = TimeSpan.FromMilliseconds(20)
        };

        AdapterSessionUsage? usage = await adapter.WaitForSessionExitAndUsageAsync("ag_poll_1", CancellationToken.None);
        Assert.NotNull(usage);
        Assert.Equal(2400L, usage!.InputTokens);
        Assert.Equal(600L, usage.OutputTokens);
        Assert.Equal(800L, usage.CachedTokens);
        Assert.Equal(0.032m, usage.EstimatedCostUsd);
        Assert.Equal("paseo:inspect", usage.Source);
        Assert.Equal(2, runner.Invocations.Count);
        Assert.All(runner.Invocations, inv => Assert.Equal("inspect", inv[0]));
    }

    // 行为: Paseo WaitForSessionExitAndUsageAsync 在会话已进入 idle/completed 且 inspect 无 usage 时，兜底查一次 logs；若 logs 也无 usage 则立即早退不空等
    [Fact]
    public async Task WaitForSessionExitAndUsageAsync_WhenIdleWithoutUsage_FallsBackToLogsOnceAndEarlyExits()
    {
        // Case A: Antigravity 等无 usage 字段的 Provider，已 idle -> inspect 一次 + logs 一次立即返回 null（0 次多余轮询）
        FakePaseoCliRunner runnerNoUsage = new(supportsDirectMultiLine: true);
        runnerNoUsage.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_idle_ag","provider":"antigravity","status":"idle","lastUsage":null}}""", string.Empty));
        runnerNoUsage.Enqueue(new PaseoCliResult(0, """{"entries":[{"type":"user_message"},{"type":"assistant_message"}]}""", string.Empty));

        PaseoHarnessAdapter adapterNoUsage = new(runnerNoUsage)
        {
            UsageBackfillMaxWait = TimeSpan.FromSeconds(10),
            UsageBackfillPollInterval = TimeSpan.FromMilliseconds(250)
        };

        AdapterSessionUsage? noUsage = await adapterNoUsage.WaitForSessionExitAndUsageAsync("ag_idle_ag", CancellationToken.None);
        Assert.Null(noUsage);
        Assert.Equal(2, runnerNoUsage.Invocations.Count);
        Assert.Equal("inspect", runnerNoUsage.Invocations[0][0]);
        Assert.Equal("logs", runnerNoUsage.Invocations[1][0]);

        // Case B: inspect 为 completed 且 lastUsage=null，但 logs 包含 result usage -> 立即命中 logs 返回
        FakePaseoCliRunner runnerFromLogs = new(supportsDirectMultiLine: true);
        runnerFromLogs.Enqueue(new PaseoCliResult(0, """{"agent":{"id":"ag_idle_codex","provider":"codex","status":"completed","lastUsage":null}}""", string.Empty));
        runnerFromLogs.Enqueue(new PaseoCliResult(0, """{"entries":[{"type":"result","usage":{"input_tokens":1500,"output_tokens":350,"cached_input_tokens":500},"total_cost_usd":0.015}]}""", string.Empty));

        PaseoHarnessAdapter adapterFromLogs = new(runnerFromLogs)
        {
            UsageBackfillMaxWait = TimeSpan.FromSeconds(10),
            UsageBackfillPollInterval = TimeSpan.FromMilliseconds(250)
        };

        AdapterSessionUsage? logsUsage = await adapterFromLogs.WaitForSessionExitAndUsageAsync("ag_idle_codex", CancellationToken.None);
        Assert.NotNull(logsUsage);
        Assert.Equal(1500L, logsUsage!.InputTokens);
        Assert.Equal(350L, logsUsage.OutputTokens);
        Assert.Equal(500L, logsUsage.CachedTokens);
        Assert.Equal("paseo:logs", logsUsage.Source);
        Assert.Equal(2, runnerFromLogs.Invocations.Count);
    }

    // 行为: Paseo WaitForSessionExitAndUsageAsync 在会话持续 running 超出上限时间后安全终止并做最终 logs 兜底，不阻塞工作流
    [Fact]
    public async Task WaitForSessionExitAndUsageAsync_RespectsBoundedMaxWait_WhenSessionStaysRunning()
    {
        int inspectCalls = 0;
        int logsCalls = 0;
        DelegatingPaseoCliRunner runner = new((args, _) =>
        {
            if (args.Count > 0 && args[0] == "inspect")
            {
                Interlocked.Increment(ref inspectCalls);
                return Task.FromResult(new PaseoCliResult(0, """{"agent":{"id":"ag_stuck","provider":"antigravity","status":"running","lastUsage":null}}""", string.Empty));
            }
            if (args.Count > 0 && args[0] == "logs")
            {
                Interlocked.Increment(ref logsCalls);
                return Task.FromResult(new PaseoCliResult(0, """{"entries":[{"type":"assistant_message"}]}""", string.Empty));
            }
            return Task.FromResult(new PaseoCliResult(0, "{}", string.Empty));
        });

        PaseoHarnessAdapter adapter = new(runner)
        {
            UsageBackfillMaxWait = TimeSpan.FromMilliseconds(400),
            UsageBackfillPollInterval = TimeSpan.FromMilliseconds(20)
        };

        AdapterSessionUsage? result = await adapter.WaitForSessionExitAndUsageAsync("ag_stuck", CancellationToken.None);
        Assert.Null(result);
        Assert.True(inspectCalls >= 2, $"预期有界轮询多次 inspect，实际仅 {inspectCalls} 次。");
        Assert.Equal(1, logsCalls);
    }

    // 行为: AgentBoard/Paseo兼容paseo inspect --json的PascalCase字段准确识别Idle/Running/Archived与更新时间
    [Fact]
    public async Task GetSessionStatusAsync_ParsesPascalCaseInspectJsonAccurately()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        // 1) Idle 状态（真实 paseo v0.22.4 inspect --json PascalCase 输出）
        runner.Enqueue(new PaseoCliResult(0, """
            {
              "Id": "0492b6ae-ffa7-40e4-bc99-93bedacce14a",
              "Name": "AI研发主管：残余偶发测试根因排查与修复",
              "Status": "idle",
              "Archived": false,
              "UpdatedAt": "2026-12-30T17:40:56.803Z",
              "LastUsage": { "InputTokens": 5622, "OutputTokens": 1096, "CachedTokens": 85757, "CostUsd": 0 }
            }
            """, string.Empty));
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty)); // logs fallback for Idle summary

        // 2) Running 状态
        runner.Enqueue(new PaseoCliResult(0, """{"Id":"ag_run","Name":"执行中会话","Status":"running","Archived":false,"UpdatedAt":"2026-12-30T18:00:00Z"}""", string.Empty));

        // 3) Archived: true -> 强制映射为 Exited
        runner.Enqueue(new PaseoCliResult(0, """{"Id":"ag_arch","Name":"已归档会话","Status":"idle","Archived":true,"UpdatedAt":"2026-12-30T18:10:00Z"}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));

        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        AdapterSessionStatus idleStatus = await adapter.GetSessionStatusAsync("0492b6ae-ffa7-40e4-bc99-93bedacce14a", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Idle, idleStatus.RunState);
        Assert.Equal("AI研发主管：残余偶发测试根因排查与修复", idleStatus.Title);
        Assert.NotNull(idleStatus.UpdateTimeUtc);

        AdapterSessionStatus runningStatus = await adapter.GetSessionStatusAsync("ag_run", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Running, runningStatus.RunState);
        Assert.Equal("执行中会话", runningStatus.Title);

        AdapterSessionStatus archivedStatus = await adapter.GetSessionStatusAsync("ag_arch", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Exited, archivedStatus.RunState);
    }

    // 行为: AgentBoard/Paseo实时热插话使用--behavior steer而普通续发保持--behavior queue
    [Fact]
    public async Task SendLiveSteeringPromptAsync_UsesSteerBehavior_WhileSendPromptUsesQueue()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));
        runner.Enqueue(new PaseoCliResult(0, """{"ok":true}""", string.Empty));

        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        Assert.True(await adapter.SendLiveSteeringPromptAsync("ag_live", "补充热纠偏", CancellationToken.None));
        Assert.True(await adapter.SendPromptToSessionAsync("ag_idle", "空闲唤醒", CancellationToken.None));

        Assert.Equal(2, runner.Invocations.Count);
        IReadOnlyList<string> steerArgs = runner.Invocations[0];
        int steerIdx = steerArgs.ToList().IndexOf("--behavior");
        Assert.True(steerIdx >= 0 && steerArgs[steerIdx + 1] == "steer", $"期望 --behavior steer，实际：{string.Join(' ', steerArgs)}");

        IReadOnlyList<string> queueArgs = runner.Invocations[1];
        int queueIdx = queueArgs.ToList().IndexOf("--behavior");
        Assert.True(queueIdx >= 0 && queueArgs[queueIdx + 1] == "queue", $"期望 --behavior queue，实际：{string.Join(' ', queueArgs)}");
    }

    // 行为: #B1 Paseo 重启后未归档且 Capabilities.Persistence=true 的 closed 会话应识别为 Idle（closed(persistent)），仅归档或非持久化 closed 映射为 Exited
    [Fact]
    public async Task GetSessionStatusAsync_ClosedPersistentUnarchived_MapsToIdle_WhileNonPersistentOrArchivedMapsToExited()
    {
        FakePaseoCliRunner runner = new(supportsDirectMultiLine: true);
        // 1) closed + !archived + Capabilities.Persistence=true (PascalCase) -> Idle + Summary="closed(persistent)"
        runner.Enqueue(new PaseoCliResult(0, """
            {
              "Id": "ag_persist_1",
              "Name": "重启后持久化会话",
              "Status": "closed",
              "Archived": false,
              "Capabilities": { "Persistence": true }
            }
            """, string.Empty));
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty)); // logs empty -> preserves Summary="closed(persistent)"

        // 2) closed + !archived + capabilities.persistence=false (camelCase) -> Exited
        runner.Enqueue(new PaseoCliResult(0, """
            {
              "agent": {
                "id": "ag_ephemeral_2",
                "status": "closed",
                "archived": false,
                "capabilities": { "persistence": false }
              }
            }
            """, string.Empty));
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));

        // 3) closed + archived=true + Capabilities.Persistence=true -> Exited
        runner.Enqueue(new PaseoCliResult(0, """
            {
              "Id": "ag_archived_3",
              "Status": "closed",
              "Archived": true,
              "Capabilities": { "Persistence": true }
            }
            """, string.Empty));
        runner.Enqueue(new PaseoCliResult(0, "[]", string.Empty));

        PaseoHarnessAdapter adapter = new(runner, Path.GetTempPath());

        AdapterSessionStatus persistent = await adapter.GetSessionStatusAsync("ag_persist_1", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Idle, persistent.RunState);
        Assert.Equal("closed(persistent)", persistent.Summary);

        AdapterSessionStatus ephemeral = await adapter.GetSessionStatusAsync("ag_ephemeral_2", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Exited, ephemeral.RunState);

        AdapterSessionStatus archived = await adapter.GetSessionStatusAsync("ag_archived_3", CancellationToken.None);
        Assert.Equal(Enum_SessionRunState.Exited, archived.RunState);
    }

    // 行为: #B1 PaseoPromptFileStore 写入单轮提示词指令中的路径统一使用正斜杠 '/' 避免 Windows 混斜杠
    [Fact]
    public void PromptFileStore_NormalizesPathSeparatorsToForwardSlash()
    {
        string taskInstr = PaseoPromptFileStore.BuildSingleTurnPromptInstruction(
            636,
            "[#636] 路径归一",
            @"D:\Workspace\AgentBoard\.agentboard\task-636\dispatch-prompt-636-abcd1234.md");
        Assert.Contains("D:/Workspace/AgentBoard/.agentboard/task-636/dispatch-prompt-636-abcd1234.md", taskInstr);
        Assert.DoesNotContain('\\', taskInstr);

        string delInstr = PaseoPromptFileStore.BuildSingleTurnPromptInstructionForDelegation(
            "wfd_123",
            "只读探索",
            @"C:\Users\dev\.agentboard\delegations\wfd_123\dispatch-prompt-wfd_123-11223344.md");
        Assert.Contains("C:/Users/dev/.agentboard/delegations/wfd_123/dispatch-prompt-wfd_123-11223344.md", delInstr);
        Assert.DoesNotContain('\\', delInstr);
    }

    // 行为: #B3 PaseoHarnessAdapter 默认异步用量回填窗口为 30s / 1s 轮询间隔
    [Fact]
    public void DefaultUsageBackfillSettings_Use30sMaxWaitAnd1sPollInterval()
    {
        PaseoHarnessAdapter adapter = new(new FakePaseoCliRunner(supportsDirectMultiLine: true));
        Assert.Equal(TimeSpan.FromSeconds(30), adapter.UsageBackfillMaxWait);
        Assert.Equal(TimeSpan.FromSeconds(1), adapter.UsageBackfillPollInterval);
    }

    // 行为: #B3 Paseo inspect LastUsage 正确将未缓存 InputTokens 与 CachedTokens 归一为总输入，避免丢弃未缓存输入或伪造 100% 命中率
    [Fact]
    public void TryParseUsageFromInspectJson_NormalizesPaseoExclusiveLastUsage_WithoutDiscardingUncachedOrFaking100PercentCache()
    {
        // 1) 真实 Paseo 输出：InputTokens(未缓存)=5622 < CachedTokens(缓存命中)=85757 -> 总输入=91379，Cached=85757
        string realInspectJson = """
            {
              "Id": "ag_usage_1",
              "Status": "idle",
              "Model": "gemini-4-neon",
              "LastUsage": {
                "InputTokens": 5622,
                "OutputTokens": 1096,
                "CachedTokens": 85757,
                "CostUsd": 0.042
              }
            }
            """;
        AdapterSessionUsage? usage1 = PaseoHarnessAdapter.TryParseUsageFromInspectJson("ag_usage_1", realInspectJson);
        Assert.NotNull(usage1);
        Assert.Equal(91379L, usage1!.InputTokens);
        Assert.Equal(1096L, usage1.OutputTokens);
        Assert.Equal(85757L, usage1.CachedTokens);
        Assert.True(usage1.CachedTokens < usage1.InputTokens);
        Assert.Equal(0.042m, usage1.EstimatedCostUsd);

        // 2) 未缓存输入大于缓存命中时（12000 uncached + 4000 cached）同样相加为 16000
        string uncachedLargerJson = """
            {
              "agent": {
                "id": "ag_usage_2",
                "lastUsage": {
                  "inputTokens": 12000,
                  "outputTokens": 500,
                  "cachedTokens": 4000,
                  "costUsd": 0.015
                }
              }
            }
            """;
        AdapterSessionUsage? usage2 = PaseoHarnessAdapter.TryParseUsageFromInspectJson("ag_usage_2", uncachedLargerJson);
        Assert.NotNull(usage2);
        Assert.Equal(16000L, usage2!.InputTokens);
        Assert.Equal(500L, usage2.OutputTokens);
        Assert.Equal(4000L, usage2.CachedTokens);

        // 3) 显式标记 inputTokensIncludesCached=true 时保持原值不重复累加
        string explicitInclusiveJson = """
            {
              "Id": "ag_usage_3",
              "LastUsage": {
                "InputTokens": 10000,
                "OutputTokens": 300,
                "CachedTokens": 4000,
                "inputTokensIncludesCached": true
              }
            }
            """;
        AdapterSessionUsage? usage3 = PaseoHarnessAdapter.TryParseUsageFromInspectJson("ag_usage_3", explicitInclusiveJson);
        Assert.NotNull(usage3);
        Assert.Equal(10000L, usage3!.InputTokens);
        Assert.Equal(4000L, usage3.CachedTokens);
    }

    private sealed class FakePaseoCliRunner : IPaseoCliRunner
    {
        private readonly Queue<Func<IReadOnlyList<string>, PaseoCliResult>> _responses = new();
        private readonly Action<IReadOnlyList<string>>? _onRun;

        public FakePaseoCliRunner(bool supportsDirectMultiLine, Action<IReadOnlyList<string>>? onRun = null)
        {
            SupportsDirectMultiLineArgs = supportsDirectMultiLine;
            _onRun = onRun;
        }

        public List<IReadOnlyList<string>> Invocations { get; } = [];
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs { get; }
        public string? ResolvedCliPath => "paseo";

        public void Enqueue(PaseoCliResult result) => _responses.Enqueue(_ => result);

        public void EnqueueException(Exception exception) => _responses.Enqueue(_ => throw exception);

        public Task<PaseoCliResult> RunAsync(
            IReadOnlyList<string> arguments,
            string? workingDirectory,
            CancellationToken cancellationToken)
        {
            Invocations.Add(arguments.ToList());
            _onRun?.Invoke(arguments);
            if (_responses.Count > 0)
            {
                try
                {
                    Func<IReadOnlyList<string>, PaseoCliResult> handler = _responses.Dequeue();
                    return Task.FromResult(handler(arguments));
                }
                catch (Exception ex)
                {
                    return Task.FromException<PaseoCliResult>(ex);
                }
            }

            return Task.FromResult(new PaseoCliResult(0, "{}", string.Empty));
        }
    }

    private sealed class DelegatingPaseoCliRunner(Func<IReadOnlyList<string>, CancellationToken, Task<PaseoCliResult>> handler) : IPaseoCliRunner
    {
        public bool IsCliInstalled => true;
        public bool SupportsDirectMultiLineArgs => true;
        public string? ResolvedCliPath => "paseo";

        public Task<PaseoCliResult> RunAsync(
            IReadOnlyList<string> arguments,
            string? workingDirectory,
            CancellationToken cancellationToken)
        {
            return handler(arguments, cancellationToken);
        }
    }
}
