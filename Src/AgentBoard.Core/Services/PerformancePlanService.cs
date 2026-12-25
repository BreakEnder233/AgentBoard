using System.Globalization;
using System.Text.Json;
using AgentBoard.Core.Constants;
using AgentBoard.Core.Models;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace AgentBoard.Core.Services;

/// <summary>
/// 性能计划管理与调度核心服务：维护性能预设、定时规则、触发防重、执行记录及运行期/系统 CPU 参数切换。
/// </summary>
public sealed class PerformancePlanService : IDisposable
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    private static readonly string[] WeekdayShortNames = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

    private readonly string _storePath;
    private readonly BoardRuntimeController? _runtime;
    private readonly Func<IEnumerable<BoardRuntimeController>>? _runtimeControllersProvider;
    private readonly BoardChangeNotifier _notifier;
    private readonly ISystemCpuPerformanceController _cpuController;
    private readonly ISystemNotificationSender _notificationSender;
    private readonly Func<DateTimeOffset> _localNowProvider;
    private readonly Action? _onTestConcurrencyChanged;
    private readonly ILogger _logger;
    private readonly Lock _lock = new();
    private readonly RefCountedAsyncLock _applyGate = new();
    private volatile ISessionHibernateCoordinator? _hibernateCoordinator;
    private int _disposed;
    private PerformancePlanStoreData _data;
    private int? _cachedCpuPercent;

    public PerformancePlanService(
        string storePath,
        BoardRuntimeController? runtime,
        BoardChangeNotifier notifier,
        ISystemCpuPerformanceController cpuController,
        ISystemNotificationSender notificationSender,
        Func<DateTimeOffset>? localNowProvider = null,
        Action? onTestConcurrencyChanged = null,
        Func<IEnumerable<BoardRuntimeController>>? runtimeControllersProvider = null,
        ISessionHibernateCoordinator? hibernateCoordinator = null,
        ILogger? logger = null)
    {
        _storePath = storePath;
        _runtime = runtime;
        _runtimeControllersProvider = runtimeControllersProvider;
        _notifier = notifier;
        _cpuController = cpuController;
        _notificationSender = notificationSender;
        _localNowProvider = localNowProvider ?? (() => DateTimeOffset.Now);
        _onTestConcurrencyChanged = onTestConcurrencyChanged;
        _hibernateCoordinator = hibernateCoordinator;
        _logger = logger ?? NullLogger<PerformancePlanService>.Instance;
        _data = LoadFromDisk(storePath);

        if (_runtime is not null)
        {
            ApplyActivePresetRuntimeTo(_runtime);
            _runtime.SetManualRuntimeSettingsReconciler(r => ReconcileActivePresetWithRuntime(r));
        }
    }

    public void AttachHibernateCoordinator(ISessionHibernateCoordinator? hibernateCoordinator)
    {
        _hibernateCoordinator = hibernateCoordinator;
    }

    public void Dispose()
    {
        if (Interlocked.Exchange(ref _disposed, 1) == 0)
        {
            _applyGate.RetireAndDisposeIfUnreferenced();
        }
    }

    /// <summary>
    /// 将当前持久化生效的性能预设运行期参数静默回放到目标仓库运行态控制器：
    /// 不新增 RecentEvents、不弹系统通知、不触发多余磁盘写入。
    /// </summary>
    public bool ApplyActivePresetRuntimeTo(BoardRuntimeController runtime)
    {
        ArgumentNullException.ThrowIfNull(runtime);

        PerformancePreset? activePreset;
        lock (_lock)
        {
            if (string.IsNullOrWhiteSpace(_data.ActivePresetId))
            {
                return false;
            }

            PerformancePreset? found = _data.Presets.FirstOrDefault(p =>
                string.Equals(p.Id, _data.ActivePresetId, StringComparison.Ordinal));
            activePreset = found is not null ? ClonePreset(found) : null;
        }

        if (activePreset is null)
        {
            return false;
        }

        bool actualHibernateActive = runtime.HibernateActive;
        bool hibernateConflict =
            (actualHibernateActive && (activePreset.SuspendActiveSessions == false ||
                                       (activePreset.SuspendActiveSessions != true && activePreset.DispatchPaused == false))) ||
            (!actualHibernateActive && activePreset.SuspendActiveSessions == true);
        if (hibernateConflict)
        {
            ReconcileActivePresetWithRuntime(runtime);
            return false;
        }

        bool? effectiveDispatchPaused = activePreset.DispatchPaused
            ?? (activePreset.SuspendActiveSessions == true ? true : null);
        if (actualHibernateActive && effectiveDispatchPaused == false)
        {
            effectiveDispatchPaused = null;
        }
        if (!effectiveDispatchPaused.HasValue &&
            !activePreset.MaxConcurrency.HasValue &&
            !activePreset.MaxConcurrentTestRuns.HasValue &&
            !activePreset.TestMaxCpuCores.HasValue)
        {
            return false;
        }

        runtime.ApplyPresetRuntimeSettings(
            dispatchPaused: effectiveDispatchPaused,
            maxConcurrency: activePreset.MaxConcurrency,
            maxConcurrentTestRuns: activePreset.MaxConcurrentTestRuns,
            testMaxCpuCores: activePreset.TestMaxCpuCores,
            persistDispatchPaused: false);
        return true;
    }

    /// <summary>
    /// 将当前激活性能预设与目标仓库运行态对账：
    /// 若手动修改运行态导致实际参数与激活预设声明冲突，则自动清除过期的 ActivePresetId 并持久化。
    /// </summary>
    public bool ReconcileActivePresetWithRuntime(BoardRuntimeController runtime)
    {
        ArgumentNullException.ThrowIfNull(runtime);

        BoardRuntimeController.RuntimeSettingsSnapshot snapshot = runtime.GetRuntimeSettingsSnapshot();

        bool cleared = false;
        lock (_lock)
        {
            if (string.IsNullOrWhiteSpace(_data.ActivePresetId))
            {
                return false;
            }

            PerformancePreset? activePreset = _data.Presets.FirstOrDefault(p =>
                string.Equals(p.Id, _data.ActivePresetId, StringComparison.Ordinal));
            if (activePreset is null ||
                ConflictsWithPreset(
                    activePreset,
                    snapshot.DispatchPaused,
                    snapshot.HibernateActive,
                    snapshot.EffectiveMaxConcurrency,
                    snapshot.EffectiveMaxConcurrentTestRuns,
                    snapshot.EffectiveTestMaxCpuCores))
            {
                _data.ActivePresetId = null;
                SaveToDiskLocked();
                cleared = true;
            }
        }

        if (cleared)
        {
            _notifier.NotifyChanged("performance_plan_active_preset_cleared");
        }

        return cleared;
    }

    public PerformancePlanSnapshot GetSnapshot()
    {
        DateTimeOffset nowLocal = _localNowProvider();
        lock (_lock)
        {
            string? activePresetName = string.IsNullOrWhiteSpace(_data.ActivePresetId)
                ? null
                : _data.Presets.FirstOrDefault(p => string.Equals(p.Id, _data.ActivePresetId, StringComparison.Ordinal))?.Name;

            return new PerformancePlanSnapshot
            {
                Enabled = _data.Enabled,
                CurrentMaxCpuPerformancePercent = _cachedCpuPercent,
                CpuControlSupported = _cpuController.IsSupported,
                SystemNotificationSupported = _notificationSender.IsSupported,
                ActivePresetId = _data.ActivePresetId,
                ActivePresetName = activePresetName,
                NextTrigger = _data.Enabled ? ComputeNextTriggerLocked(nowLocal) : null,
                Presets = _data.Presets.Select(ClonePreset).ToList(),
                Rules = _data.Rules
                    .OrderBy(r => r.TimeOfDay, StringComparer.Ordinal)
                    .ThenBy(r => r.Name, StringComparer.Ordinal)
                    .Select(CloneRule)
                    .ToList(),
                RecentEvents = _data.RecentEvents.Select(CloneEvent).ToList()
            };
        }
    }

    public async Task RefreshCurrentCpuPerformanceAsync(CancellationToken cancellationToken)
    {
        if (!_cpuController.IsSupported)
        {
            return;
        }

        int? current = await _cpuController.GetMaxCpuPerformancePercentAsync(cancellationToken).ConfigureAwait(false);
        if (!current.HasValue)
        {
            return;
        }

        bool changed;
        lock (_lock)
        {
            changed = _cachedCpuPercent != current;
            _cachedCpuPercent = current;
        }

        if (changed)
        {
            _notifier.NotifyChanged("performance_cpu_percent_refreshed");
        }
    }

    public PerformancePlanSnapshot SetPlanEnabled(bool enabled)
    {
        lock (_lock)
        {
            if (_data.Enabled != enabled)
            {
                _data.Enabled = enabled;
                SaveToDiskLocked();
            }
        }

        _notifier.NotifyChanged("performance_plan_enabled_changed");
        return GetSnapshot();
    }

    public PerformancePreset SavePreset(PerformancePreset input)
    {
        ArgumentNullException.ThrowIfNull(input);
        string name = (input.Name ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException("预设名称不能为空。");
        }

        if (input.MaxCpuPerformancePercent.HasValue &&
            (input.MaxCpuPerformancePercent.Value < PerformancePlanConsts.MIN_CPU_PERFORMANCE_PERCENT ||
             input.MaxCpuPerformancePercent.Value > PerformancePlanConsts.MAX_CPU_PERFORMANCE_PERCENT))
        {
            throw new ArgumentException(
                $"最大 CPU 性能必须在 {PerformancePlanConsts.MIN_CPU_PERFORMANCE_PERCENT}% ~ {PerformancePlanConsts.MAX_CPU_PERFORMANCE_PERCENT}% 之间。");
        }

        if (input.TestMaxCpuCores.HasValue && input.TestMaxCpuCores.Value < 0)
        {
            throw new ArgumentException("测试核心数不能为负数（0 表示不限/满核）。");
        }

        if (input.MaxConcurrency.HasValue && (input.MaxConcurrency.Value < 1 || input.MaxConcurrency.Value > 32))
        {
            throw new ArgumentException("AI 会话运行槽上限必须在 1 ~ 32 之间。");
        }

        if (input.MaxConcurrentTestRuns.HasValue &&
            (input.MaxConcurrentTestRuns.Value < BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS ||
             input.MaxConcurrentTestRuns.Value > BoardCoreConsts.MAX_CONCURRENT_TEST_RUNS))
        {
            throw new ArgumentException(
                $"测试并发上限必须在 {BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS} ~ {BoardCoreConsts.MAX_CONCURRENT_TEST_RUNS} 之间。");
        }

        if (input.SuspendActiveSessions == true && input.DispatchPaused == false)
        {
            throw new ArgumentException("启用连带休眠全部运行中会话时，不能同时设置为恢复派发工单。");
        }

        if (input.SuspendActiveSessions == false && input.DispatchPaused == true)
        {
            throw new ArgumentException("启用自动恢复休眠会话时，不能同时设置为停止派发工单。");
        }

        bool hasAnyAction = input.DispatchPaused.HasValue
            || input.SuspendActiveSessions.HasValue
            || input.MaxCpuPerformancePercent.HasValue
            || input.TestMaxCpuCores.HasValue
            || input.MaxConcurrency.HasValue
            || input.MaxConcurrentTestRuns.HasValue;
        if (!hasAnyAction)
        {
            throw new ArgumentException("请至少为预设配置一项动作（派发开关、会话休眠联动、最大 CPU 性能、测试核数或并发上限）。");
        }

        PerformancePreset saved;
        lock (_lock)
        {
            string id = string.IsNullOrWhiteSpace(input.Id)
                ? $"preset-{Guid.NewGuid():N}"[..15]
                : input.Id.Trim();

            PerformancePreset? existing = _data.Presets.FirstOrDefault(p => string.Equals(p.Id, id, StringComparison.Ordinal));
            if (existing is null)
            {
                existing = new PerformancePreset { Id = id };
                _data.Presets.Add(existing);
            }

            existing.Name = name;
            existing.Description = (input.Description ?? string.Empty).Trim();
            existing.DispatchPaused = input.DispatchPaused;
            existing.SuspendActiveSessions = input.SuspendActiveSessions;
            existing.MaxCpuPerformancePercent = input.MaxCpuPerformancePercent;
            existing.TestMaxCpuCores = input.TestMaxCpuCores;
            existing.MaxConcurrency = input.MaxConcurrency;
            existing.MaxConcurrentTestRuns = input.MaxConcurrentTestRuns;

            SaveToDiskLocked();
            saved = ClonePreset(existing);
        }

        _notifier.NotifyChanged("performance_preset_saved");
        return saved;
    }

    public void DeletePreset(string presetId)
    {
        if (string.IsNullOrWhiteSpace(presetId))
        {
            throw new ArgumentException("预设 ID 不能为空。");
        }

        lock (_lock)
        {
            PerformancePreset? existing = _data.Presets.FirstOrDefault(p => string.Equals(p.Id, presetId, StringComparison.Ordinal));
            if (existing is null)
            {
                throw new KeyNotFoundException($"找不到性能预设 {presetId}。");
            }

            List<PerformanceScheduleRule> referencingRules = _data.Rules
                .Where(r => string.Equals(r.PresetId, presetId, StringComparison.Ordinal))
                .ToList();
            if (referencingRules.Count > 0)
            {
                string ruleNames = string.Join("、", referencingRules.Select(r => string.IsNullOrWhiteSpace(r.Name) ? r.TimeOfDay : r.Name));
                throw new InvalidOperationException($"该预设仍被定时规则引用（{ruleNames}），请先修改或删除相关规则。");
            }

            _data.Presets.Remove(existing);
            if (string.Equals(_data.ActivePresetId, presetId, StringComparison.Ordinal))
            {
                _data.ActivePresetId = null;
            }

            SaveToDiskLocked();
        }

        _notifier.NotifyChanged("performance_preset_deleted");
    }

    public PerformanceScheduleRule SaveRule(PerformanceScheduleRule input)
    {
        ArgumentNullException.ThrowIfNull(input);
        string normalizedTime = NormalizeTimeOfDay(input.TimeOfDay);
        List<int> normalizedDays = NormalizeDaysOfWeek(input.DaysOfWeek);

        PerformanceScheduleRule saved;
        lock (_lock)
        {
            PerformancePreset? preset = _data.Presets.FirstOrDefault(p => string.Equals(p.Id, input.PresetId, StringComparison.Ordinal));
            if (preset is null)
            {
                throw new ArgumentException("请选择一个有效的性能预设。");
            }

            string id = string.IsNullOrWhiteSpace(input.Id)
                ? $"rule-{Guid.NewGuid():N}"[..13]
                : input.Id.Trim();

            PerformanceScheduleRule? existing = _data.Rules.FirstOrDefault(r => string.Equals(r.Id, id, StringComparison.Ordinal));
            if (existing is null)
            {
                existing = new PerformanceScheduleRule { Id = id };
                _data.Rules.Add(existing);
            }
            else if (!string.Equals(existing.TimeOfDay, normalizedTime, StringComparison.Ordinal))
            {
                // 用户调整了触发时间时清掉今日已触发标记，允许按新时间点正常触发。
                existing.LastTriggeredDateKey = null;
            }

            existing.Name = string.IsNullOrWhiteSpace(input.Name) ? preset.Name : input.Name.Trim();
            existing.Enabled = input.Enabled;
            existing.PresetId = preset.Id;
            existing.DaysOfWeek = normalizedDays;
            existing.TimeOfDay = normalizedTime;
            existing.NotifyOnTrigger = input.NotifyOnTrigger;

            SaveToDiskLocked();
            saved = CloneRule(existing);
        }

        _notifier.NotifyChanged("performance_rule_saved");
        return saved;
    }

    public PerformanceScheduleRule ToggleRule(string ruleId, bool enabled)
    {
        PerformanceScheduleRule updated;
        lock (_lock)
        {
            PerformanceScheduleRule? rule = _data.Rules.FirstOrDefault(r => string.Equals(r.Id, ruleId, StringComparison.Ordinal));
            if (rule is null)
            {
                throw new KeyNotFoundException($"找不到性能计划规则 {ruleId}。");
            }

            rule.Enabled = enabled;
            SaveToDiskLocked();
            updated = CloneRule(rule);
        }

        _notifier.NotifyChanged("performance_rule_toggled");
        return updated;
    }

    public void DeleteRule(string ruleId)
    {
        lock (_lock)
        {
            int removed = _data.Rules.RemoveAll(r => string.Equals(r.Id, ruleId, StringComparison.Ordinal));
            if (removed == 0)
            {
                throw new KeyNotFoundException($"找不到性能计划规则 {ruleId}。");
            }

            SaveToDiskLocked();
        }

        _notifier.NotifyChanged("performance_rule_deleted");
    }

    /// <summary>
    /// 一键载入推荐的“工作日/周末作息”预设与定时规则模板。
    /// </summary>
    public PerformancePlanSnapshot ApplyRecommendedTemplate(bool replaceExisting)
    {
        lock (_lock)
        {
            if (replaceExisting)
            {
                _data.Presets.Clear();
                _data.Rules.Clear();
            }

            PerformancePreset pausePreset = EnsureTemplatePreset(new PerformancePreset
            {
                Id = "tpl-pause-ai",
                Name = "暂停 AI 开发",
                Description = "停止派发新工单，将电脑性能让给其他工作或休闲活动（可在编辑预设中勾选连带休眠全部运行中会话）。",
                DispatchPaused = true
            });

            PerformancePreset nightPreset = EnsureTemplatePreset(new PerformancePreset
            {
                Id = "tpl-night-75",
                Name = "夜间静音 75%",
                Description = "午夜恢复自动派发（如存在休眠会话将一并自动恢复），并将最大 CPU 性能限制为 75%、测试核数设为 8。",
                DispatchPaused = false,
                MaxCpuPerformancePercent = 75,
                TestMaxCpuCores = 8
            });

            PerformancePreset daytimeFullPreset = EnsureTemplatePreset(new PerformancePreset
            {
                Id = "tpl-day-full",
                Name = "白天满负荷",
                Description = "恢复自动派发与休眠会话，恢复 100% 最大 CPU 性能并将测试核心数提升至 12 核。",
                DispatchPaused = false,
                MaxCpuPerformancePercent = 100,
                TestMaxCpuCores = 12
            });

            EnsureTemplateRule(new PerformanceScheduleRule
            {
                Id = "tpl-rule-weekday-20",
                Name = "工作日夜间暂停派发",
                Enabled = true,
                PresetId = pausePreset.Id,
                DaysOfWeek = [1, 2, 3, 4, 5],
                TimeOfDay = "20:00",
                NotifyOnTrigger = true
            });

            EnsureTemplateRule(new PerformanceScheduleRule
            {
                Id = "tpl-rule-daily-00",
                Name = "每日午夜恢复派发 (75%)",
                Enabled = true,
                PresetId = nightPreset.Id,
                DaysOfWeek = [0, 1, 2, 3, 4, 5, 6],
                TimeOfDay = "00:00",
                NotifyOnTrigger = true
            });

            EnsureTemplateRule(new PerformanceScheduleRule
            {
                Id = "tpl-rule-weekday-09",
                Name = "工作日早间满负荷 (100% / 12核)",
                Enabled = true,
                PresetId = daytimeFullPreset.Id,
                DaysOfWeek = [1, 2, 3, 4, 5],
                TimeOfDay = "09:00",
                NotifyOnTrigger = true
            });

            EnsureTemplateRule(new PerformanceScheduleRule
            {
                Id = "tpl-rule-weekend-09",
                Name = "周末早间暂停派发",
                Enabled = true,
                PresetId = pausePreset.Id,
                DaysOfWeek = [0, 6],
                TimeOfDay = "09:00",
                NotifyOnTrigger = true
            });

            _data.Enabled = true;
            if (!string.IsNullOrWhiteSpace(_data.ActivePresetId) &&
                !_data.Presets.Any(p => string.Equals(p.Id, _data.ActivePresetId, StringComparison.Ordinal)))
            {
                _data.ActivePresetId = null;
            }

            SaveToDiskLocked();
        }

        _notifier.NotifyChanged("performance_template_applied");
        return GetSnapshot();
    }

    /// <summary>
    /// 手动立即应用指定性能预设。
    /// </summary>
    public Task<PerformancePlanEventRecord> ApplyPresetManuallyAsync(
        string presetId,
        bool sendSystemNotification,
        CancellationToken cancellationToken)
    {
        return ApplyPresetInternalAsync(
            presetId,
            PerformancePlanConsts.TRIGGER_SOURCE_MANUAL,
            sourceRule: null,
            sendSystemNotification,
            cancellationToken);
    }

    /// <summary>
    /// 巡检当前本地时间并触发所有到期的性能计划规则。
    /// </summary>
    public async Task<IReadOnlyList<PerformancePlanEventRecord>> EvaluateAndTriggerDueRulesAsync(CancellationToken cancellationToken)
    {
        DateTimeOffset nowLocal = _localNowProvider();
        string todayKey = nowLocal.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        int todayDayOfWeek = (int)nowLocal.DayOfWeek;
        List<PerformanceScheduleRule> dueRules = [];

        lock (_lock)
        {
            if (!_data.Enabled)
            {
                return [];
            }

            foreach (PerformanceScheduleRule rule in _data.Rules)
            {
                if (!rule.Enabled || string.Equals(rule.LastTriggeredDateKey, todayKey, StringComparison.Ordinal))
                {
                    continue;
                }

                if (!rule.DaysOfWeek.Contains(todayDayOfWeek))
                {
                    continue;
                }

                if (!TryParseTimeOfDay(rule.TimeOfDay, out TimeSpan timeOfDay))
                {
                    continue;
                }

                DateTimeOffset scheduledToday = new(
                    nowLocal.Year,
                    nowLocal.Month,
                    nowLocal.Day,
                    timeOfDay.Hours,
                    timeOfDay.Minutes,
                    0,
                    nowLocal.Offset);

                if (nowLocal >= scheduledToday &&
                    nowLocal < scheduledToday.AddMinutes(PerformancePlanConsts.DEFAULT_TRIGGER_GRACE_MINUTES))
                {
                    rule.LastTriggeredDateKey = todayKey;
                    rule.LastTriggeredAtUtc = nowLocal.ToUniversalTime();
                    dueRules.Add(CloneRule(rule));
                }
            }

            if (dueRules.Count > 0)
            {
                SaveToDiskLocked();
            }
        }

        if (dueRules.Count == 0)
        {
            return [];
        }

        List<PerformancePlanEventRecord> results = [];
        foreach (PerformanceScheduleRule dueRule in dueRules)
        {
            PerformancePlanEventRecord record = await ApplyPresetInternalAsync(
                dueRule.PresetId,
                PerformancePlanConsts.TRIGGER_SOURCE_SCHEDULE,
                dueRule,
                dueRule.NotifyOnTrigger,
                cancellationToken).ConfigureAwait(false);
            results.Add(record);
        }

        return results;
    }

    private async Task<PerformancePlanEventRecord> ApplyPresetInternalAsync(
        string presetId,
        string triggerSource,
        PerformanceScheduleRule? sourceRule,
        bool sendSystemNotification,
        CancellationToken cancellationToken)
    {
        ObjectDisposedException.ThrowIf(Volatile.Read(ref _disposed) != 0 || !_applyGate.TryAddRef(), this);
        bool entered = false;
        try
        {
            await _applyGate.WaitAsync(cancellationToken).ConfigureAwait(false);
            entered = true;
            return await ApplyPresetCoreAsync(
                presetId,
                triggerSource,
                sourceRule,
                sendSystemNotification,
                cancellationToken).ConfigureAwait(false);
        }
        finally
        {
            if (entered)
            {
                _applyGate.ReleaseSemaphore();
            }

            _applyGate.ReleaseRef();
        }
    }

    private async Task<PerformancePlanEventRecord> ApplyPresetCoreAsync(
        string presetId,
        string triggerSource,
        PerformanceScheduleRule? sourceRule,
        bool sendSystemNotification,
        CancellationToken cancellationToken)
    {
        PerformancePreset preset;
        lock (_lock)
        {
            PerformancePreset? found = _data.Presets.FirstOrDefault(p => string.Equals(p.Id, presetId, StringComparison.Ordinal));
            if (found is null)
            {
                throw new KeyNotFoundException($"找不到性能预设 {presetId}。");
            }

            preset = ClonePreset(found);
        }

        List<string> appliedActions = [];
        List<string> errors = [];
        List<BoardRuntimeController> targetRuntimes = ResolveTargetRuntimes();
        BoardRuntimeController? primaryRuntime = targetRuntimes.FirstOrDefault();

        if (preset.DispatchPaused.HasValue ||
            preset.MaxConcurrency.HasValue ||
            preset.MaxConcurrentTestRuns.HasValue ||
            preset.TestMaxCpuCores.HasValue)
        {
            foreach (BoardRuntimeController targetRuntime in targetRuntimes)
            {
                targetRuntime.ApplyPresetRuntimeSettings(
                    dispatchPaused: preset.DispatchPaused,
                    maxConcurrency: preset.MaxConcurrency,
                    maxConcurrentTestRuns: preset.MaxConcurrentTestRuns,
                    testMaxCpuCores: preset.TestMaxCpuCores,
                    persistDispatchPaused: true);
            }

            if (preset.MaxConcurrentTestRuns.HasValue)
            {
                _onTestConcurrencyChanged?.Invoke();
            }

            if (preset.DispatchPaused.HasValue)
            {
                appliedActions.Add(preset.DispatchPaused.Value ? "停止派发工单" : "恢复派发工单");
            }

            if (preset.TestMaxCpuCores.HasValue)
            {
                int effectiveCores = primaryRuntime?.EffectiveTestMaxCpuCores ?? preset.TestMaxCpuCores.Value;
                appliedActions.Add(preset.TestMaxCpuCores.Value == 0
                    ? "测试核数设为满核"
                    : $"测试核数设为 {effectiveCores} 核");
            }

            if (preset.MaxConcurrency.HasValue)
            {
                int effectiveMax = primaryRuntime?.EffectiveMaxConcurrency ?? preset.MaxConcurrency.Value;
                appliedActions.Add($"AI 并发槽设为 {effectiveMax}");
            }

            if (preset.MaxConcurrentTestRuns.HasValue)
            {
                int effectiveTestMax = primaryRuntime?.EffectiveMaxConcurrentTestRuns ?? preset.MaxConcurrentTestRuns.Value;
                appliedActions.Add($"测试并发设为 {effectiveTestMax}");
            }
        }

        ISessionHibernateCoordinator? hibernateCoordinator = _hibernateCoordinator;
        if (preset.SuspendActiveSessions == true)
        {
            if (hibernateCoordinator is not null)
            {
                try
                {
                    HibernateOperationReport suspendReport = await hibernateCoordinator
                        .SuspendAsync(
                            scope: "all",
                            repoId: null,
                            reason: $"性能计划预设「{preset.Name}」触发连带休眠",
                            triggeredBy: $"performance_plan:{triggerSource}",
                            drainMergeTimeoutSeconds: 15,
                            cancellationToken: cancellationToken)
                        .ConfigureAwait(false);

                    string testPart = suspendReport.CancelledTestRunCount > 0
                        ? $"、中止 {suspendReport.CancelledTestRunCount} 个测试"
                        : string.Empty;
                    string mergePart = suspendReport.DrainedMergeCount > 0
                        ? $"、排空 {suspendReport.DrainedMergeCount} 个合并"
                        : string.Empty;
                    appliedActions.Add(
                        $"连带休眠全局会话（冻结 {suspendReport.PausedRepoCount} 仓、挂起 {suspendReport.SuspendedTaskCount} 个会话{testPart}{mergePart}）");

                    if (suspendReport.ManualStopRequired.Count > 0)
                    {
                        string manualItems = string.Join(
                            "、",
                            suspendReport.ManualStopRequired.Select(m => $"#{m.TaskId}({m.AdapterName})"));
                        appliedActions.Add($"需人工停止 {suspendReport.ManualStopRequired.Count} 个会话：{manualItems}");
                    }

                    if (suspendReport.PendingMerges.Count > 0)
                    {
                        appliedActions.Add($"仍有 {suspendReport.PendingMerges.Count} 个在途合并等待完成");
                    }

                    if (suspendReport.Errors.Count > 0)
                    {
                        errors.AddRange(suspendReport.Errors);
                    }
                }
                catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
                {
                    throw;
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "性能计划预设「{PresetName}」触发连带休眠运行中会话失败。", preset.Name);
                    errors.Add($"连带休眠运行中会话失败：{ex.Message}");
                }
            }
            else
            {
                foreach (BoardRuntimeController targetRuntime in targetRuntimes)
                {
                    targetRuntime.SetHibernateState(
                        hibernateActive: true,
                        dispatchPaused: true,
                        queuesPaused: true,
                        persist: true,
                        reconcileWithPerformancePlan: false);
                }

                appliedActions.Add("连带休眠全局会话（已冻结派发与队列）");
            }
        }
        else
        {
            bool shouldResumeHibernated = preset.SuspendActiveSessions == false;
            if (!shouldResumeHibernated && preset.DispatchPaused == false)
            {
                if (hibernateCoordinator is not null)
                {
                    HibernateStatusSnapshot hibernateStatus = hibernateCoordinator.GetStatusSnapshot("all");
                    shouldResumeHibernated = hibernateStatus.HibernateActive || hibernateStatus.UserPausedTaskCount > 0;
                }
                else
                {
                    shouldResumeHibernated = targetRuntimes.Any(r => r.HibernateActive);
                }
            }

            if (shouldResumeHibernated)
            {
                if (hibernateCoordinator is not null)
                {
                    try
                    {
                        ResumeOperationReport resumeReport = await hibernateCoordinator
                            .ResumeAsync(
                                scope: "all",
                                repoId: null,
                                reason: $"性能计划预设「{preset.Name}」触发自动恢复",
                                triggeredBy: $"performance_plan:{triggerSource}",
                                cancellationToken: cancellationToken)
                            .ConfigureAwait(false);

                        string deferredPart = resumeReport.DeferredByConcurrencyCount > 0
                            ? $"、并发延后 {resumeReport.DeferredByConcurrencyCount} 个"
                            : string.Empty;
                        appliedActions.Add(
                            $"恢复休眠会话与队列（恢复 {resumeReport.ResumedRepoCount} 仓、原地续跑 {resumeReport.ResumedInPlaceCount} 个、新会话续跑 {resumeReport.ResumedFreshSessionCount} 个{deferredPart}）");

                        if (resumeReport.Errors.Count > 0)
                        {
                            errors.AddRange(resumeReport.Errors);
                        }
                    }
                    catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
                    {
                        throw;
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "性能计划预设「{PresetName}」触发恢复休眠会话失败。", preset.Name);
                        errors.Add($"恢复休眠会话失败：{ex.Message}");
                    }
                }
                else
                {
                    foreach (BoardRuntimeController targetRuntime in targetRuntimes)
                    {
                        targetRuntime.SetHibernateState(
                            hibernateActive: false,
                            dispatchPaused: false,
                            queuesPaused: false,
                            persist: true,
                            reconcileWithPerformancePlan: false);
                    }

                    appliedActions.Add("恢复休眠会话与队列");
                }
            }
        }

        if (preset.MaxCpuPerformancePercent.HasValue)
        {
            int targetPercent = preset.MaxCpuPerformancePercent.Value;
            if (!_cpuController.IsSupported)
            {
                errors.Add("当前操作系统不支持自动调节最大 CPU 性能。");
            }
            else
            {
                (bool cpuOk, string? cpuErr) = await _cpuController
                    .SetMaxCpuPerformancePercentAsync(targetPercent, cancellationToken)
                    .ConfigureAwait(false);
                if (cpuOk)
                {
                    lock (_lock)
                    {
                        _cachedCpuPercent = targetPercent;
                    }

                    appliedActions.Add($"最大 CPU 性能设为 {targetPercent}%");
                }
                else
                {
                    errors.Add($"设置最大 CPU 性能失败：{cpuErr ?? "未知错误"}");
                }
            }
        }

        bool succeeded = errors.Count == 0;
        string summary = appliedActions.Count > 0
            ? string.Join("，", appliedActions)
            : "无参数变更";
        string? errorMessage = errors.Count > 0 ? string.Join("；", errors) : null;

        PerformancePlanEventRecord record = new()
        {
            EventId = Guid.NewGuid().ToString("N")[..12],
            TriggeredAtUtc = _localNowProvider().ToUniversalTime(),
            TriggerSource = triggerSource,
            RuleId = sourceRule?.Id,
            RuleName = sourceRule?.Name,
            PresetId = preset.Id,
            PresetName = preset.Name,
            Succeeded = succeeded,
            Summary = summary,
            ErrorMessage = errorMessage
        };

        bool hasPrimarySnapshot = primaryRuntime is not null;
        BoardRuntimeController.RuntimeSettingsSnapshot primarySnapshot = primaryRuntime is not null
            ? primaryRuntime.GetRuntimeSettingsSnapshot()
            : default;

        lock (_lock)
        {
            if (succeeded)
            {
                _data.ActivePresetId = preset.Id;
            }
            else if (!string.IsNullOrWhiteSpace(_data.ActivePresetId))
            {
                PerformancePreset? currentActive = _data.Presets.FirstOrDefault(p =>
                    string.Equals(p.Id, _data.ActivePresetId, StringComparison.Ordinal));
                if (currentActive is null ||
                    (hasPrimarySnapshot && ConflictsWithPreset(
                        currentActive,
                        primarySnapshot.DispatchPaused,
                        primarySnapshot.HibernateActive,
                        primarySnapshot.EffectiveMaxConcurrency,
                        primarySnapshot.EffectiveMaxConcurrentTestRuns,
                        primarySnapshot.EffectiveTestMaxCpuCores)))
                {
                    _data.ActivePresetId = null;
                }
            }

            _data.RecentEvents.Insert(0, record);
            if (_data.RecentEvents.Count > PerformancePlanConsts.MAX_RECENT_HISTORY_ENTRIES)
            {
                _data.RecentEvents.RemoveRange(
                    PerformancePlanConsts.MAX_RECENT_HISTORY_ENTRIES,
                    _data.RecentEvents.Count - PerformancePlanConsts.MAX_RECENT_HISTORY_ENTRIES);
            }

            SaveToDiskLocked();
        }

        _notifier.NotifyChanged("performance_plan_applied");

        if (sendSystemNotification && _notificationSender.IsSupported)
        {
            string title = triggerSource == PerformancePlanConsts.TRIGGER_SOURCE_SCHEDULE
                ? $"AgentBoard 性能计划已自动触发：{preset.Name}"
                : $"AgentBoard 已应用性能预设：{preset.Name}";
            string body = succeeded
                ? summary
                : $"{summary}（部分失败：{errorMessage}）";
            try
            {
                await _notificationSender.SendAsync(title, body, cancellationToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "发送性能计划系统通知失败（Preset={PresetName}）。", preset.Name);
            }
        }

        return CloneEvent(record);
    }

    private PerformancePreset EnsureTemplatePreset(PerformancePreset template)
    {
        PerformancePreset? existing = _data.Presets.FirstOrDefault(p =>
            string.Equals(p.Id, template.Id, StringComparison.Ordinal) ||
            string.Equals(p.Name, template.Name, StringComparison.Ordinal));
        if (existing is not null)
        {
            return existing;
        }

        _data.Presets.Add(template);
        return template;
    }

    private void EnsureTemplateRule(PerformanceScheduleRule template)
    {
        if (_data.Rules.Any(r => string.Equals(r.Id, template.Id, StringComparison.Ordinal)))
        {
            return;
        }

        _data.Rules.Add(template);
    }

    private PerformanceNextTriggerInfo? ComputeNextTriggerLocked(DateTimeOffset nowLocal)
    {
        string todayKey = nowLocal.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
        PerformanceNextTriggerInfo? best = null;

        for (int dayOffset = 0; dayOffset <= 7; dayOffset++)
        {
            DateTimeOffset candidateDate = nowLocal.Date.AddDays(dayOffset);
            int dow = (int)candidateDate.DayOfWeek;
            string dateKey = candidateDate.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);

            foreach (PerformanceScheduleRule rule in _data.Rules)
            {
                if (!rule.Enabled || !rule.DaysOfWeek.Contains(dow))
                {
                    continue;
                }

                if (!TryParseTimeOfDay(rule.TimeOfDay, out TimeSpan tod))
                {
                    continue;
                }

                DateTimeOffset triggerAt = new(
                    candidateDate.Year,
                    candidateDate.Month,
                    candidateDate.Day,
                    tod.Hours,
                    tod.Minutes,
                    0,
                    nowLocal.Offset);

                if (dayOffset == 0 &&
                    (triggerAt < nowLocal || string.Equals(rule.LastTriggeredDateKey, todayKey, StringComparison.Ordinal)))
                {
                    continue;
                }

                if (best is not null && triggerAt >= best.TriggerAtLocal)
                {
                    continue;
                }

                string presetName = _data.Presets
                    .FirstOrDefault(p => string.Equals(p.Id, rule.PresetId, StringComparison.Ordinal))?.Name ?? rule.PresetId;
                string dayLabel = dayOffset switch
                {
                    0 => "今天",
                    1 => "明天",
                    _ => WeekdayShortNames[dow]
                };

                best = new PerformanceNextTriggerInfo
                {
                    RuleId = rule.Id,
                    RuleName = string.IsNullOrWhiteSpace(rule.Name) ? presetName : rule.Name,
                    PresetId = rule.PresetId,
                    PresetName = presetName,
                    TriggerAtLocal = triggerAt,
                    DisplayText = $"{dayLabel} {rule.TimeOfDay}"
                };
            }
        }

        return best;
    }

    public static string NormalizeTimeOfDay(string? raw)
    {
        string trimmed = (raw ?? string.Empty).Trim();
        if (string.Equals(trimmed, "24:00", StringComparison.Ordinal))
        {
            return "00:00";
        }

        if (!TryParseTimeOfDay(trimmed, out TimeSpan parsed))
        {
            throw new ArgumentException("触发时间格式必须为 HH:mm（例如 09:00、20:00、00:00）。");
        }

        return $"{parsed.Hours:D2}:{parsed.Minutes:D2}";
    }

    private static bool TryParseTimeOfDay(string? raw, out TimeSpan result)
    {
        result = default;
        if (string.IsNullOrWhiteSpace(raw))
        {
            return false;
        }

        string trimmed = raw.Trim();
        if (string.Equals(trimmed, "24:00", StringComparison.Ordinal))
        {
            result = TimeSpan.Zero;
            return true;
        }

        string[] parts = trimmed.Split(':');
        if (parts.Length != 2)
        {
            return false;
        }

        if (!int.TryParse(parts[0], NumberStyles.None, CultureInfo.InvariantCulture, out int hour) ||
            !int.TryParse(parts[1], NumberStyles.None, CultureInfo.InvariantCulture, out int minute))
        {
            return false;
        }

        if (hour < 0 || hour > 23 || minute < 0 || minute > 59)
        {
            return false;
        }

        result = new TimeSpan(hour, minute, 0);
        return true;
    }

    private static List<int> NormalizeDaysOfWeek(IEnumerable<int>? rawDays)
    {
        if (rawDays is null)
        {
            throw new ArgumentException("请至少选择一个生效星期。");
        }

        List<int> normalized = rawDays
            .Where(d => d >= 0 && d <= 6)
            .Distinct()
            .OrderBy(d => d)
            .ToList();
        if (normalized.Count == 0)
        {
            throw new ArgumentException("请至少选择一个有效星期（0=周日 .. 6=周六）。");
        }

        return normalized;
    }

    private PerformancePlanStoreData LoadFromDisk(string path)
    {
        if (!File.Exists(path))
        {
            return new PerformancePlanStoreData();
        }

        try
        {
            string json = File.ReadAllText(path);
            return JsonSerializer.Deserialize<PerformancePlanStoreData>(json, JsonOptions)
                ?? new PerformancePlanStoreData();
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "读取性能计划持久化文件失败：{Path}，已回退为空默认配置。", path);
            return new PerformancePlanStoreData();
        }
    }

    private void SaveToDiskLocked()
    {
        string? dir = Path.GetDirectoryName(_storePath);
        if (!string.IsNullOrWhiteSpace(dir))
        {
            Directory.CreateDirectory(dir);
        }

        string tmpPath = _storePath + ".tmp";
        string json = JsonSerializer.Serialize(_data, JsonOptions);
        File.WriteAllText(tmpPath, json);
        File.Move(tmpPath, _storePath, overwrite: true);
    }

    private static PerformancePreset ClonePreset(PerformancePreset source) => new()
    {
        Id = source.Id,
        Name = source.Name,
        Description = source.Description,
        DispatchPaused = source.DispatchPaused,
        SuspendActiveSessions = source.SuspendActiveSessions,
        MaxCpuPerformancePercent = source.MaxCpuPerformancePercent,
        TestMaxCpuCores = source.TestMaxCpuCores,
        MaxConcurrency = source.MaxConcurrency,
        MaxConcurrentTestRuns = source.MaxConcurrentTestRuns
    };

    private static PerformanceScheduleRule CloneRule(PerformanceScheduleRule source) => new()
    {
        Id = source.Id,
        Name = source.Name,
        Enabled = source.Enabled,
        PresetId = source.PresetId,
        DaysOfWeek = [.. source.DaysOfWeek],
        TimeOfDay = source.TimeOfDay,
        NotifyOnTrigger = source.NotifyOnTrigger,
        LastTriggeredDateKey = source.LastTriggeredDateKey,
        LastTriggeredAtUtc = source.LastTriggeredAtUtc
    };

    private static PerformancePlanEventRecord CloneEvent(PerformancePlanEventRecord source) => new()
    {
        EventId = source.EventId,
        TriggeredAtUtc = source.TriggeredAtUtc,
        TriggerSource = source.TriggerSource,
        RuleId = source.RuleId,
        RuleName = source.RuleName,
        PresetId = source.PresetId,
        PresetName = source.PresetName,
        Succeeded = source.Succeeded,
        Summary = source.Summary,
        ErrorMessage = source.ErrorMessage
    };

    private static bool ConflictsWithPreset(
        PerformancePreset preset,
        bool actualDispatchPaused,
        bool actualHibernateActive,
        int actualMaxConcurrency,
        int actualMaxConcurrentTestRuns,
        int actualTestMaxCpuCores)
    {
        if (preset.DispatchPaused.HasValue && actualDispatchPaused != preset.DispatchPaused.Value)
        {
            return true;
        }

        if (preset.SuspendActiveSessions.HasValue && actualHibernateActive != preset.SuspendActiveSessions.Value)
        {
            return true;
        }

        if (actualHibernateActive && preset.SuspendActiveSessions != true && preset.DispatchPaused == false)
        {
            return true;
        }

        if (preset.MaxConcurrency.HasValue)
        {
            int expectedMaxConcurrency = Math.Clamp(preset.MaxConcurrency.Value, 1, 32);
            if (actualMaxConcurrency != expectedMaxConcurrency)
            {
                return true;
            }
        }

        if (preset.MaxConcurrentTestRuns.HasValue)
        {
            int expectedMaxTestRuns = Math.Clamp(
                preset.MaxConcurrentTestRuns.Value,
                BoardCoreConsts.MIN_CONCURRENT_TEST_RUNS,
                BoardCoreConsts.MAX_CONCURRENT_TEST_RUNS);
            if (actualMaxConcurrentTestRuns != expectedMaxTestRuns)
            {
                return true;
            }
        }

        if (preset.TestMaxCpuCores.HasValue)
        {
            int expectedTestCores = BoardRuntimeController.NormalizeTestMaxCpuCores(preset.TestMaxCpuCores.Value);
            if (actualTestMaxCpuCores != expectedTestCores)
            {
                return true;
            }
        }

        return false;
    }

    private List<BoardRuntimeController> ResolveTargetRuntimes()
    {
        if (_runtimeControllersProvider is not null)
        {
            return _runtimeControllersProvider()
                .Where(r => r is not null)
                .Distinct()
                .ToList();
        }

        return _runtime is not null ? [_runtime] : [];
    }
}
