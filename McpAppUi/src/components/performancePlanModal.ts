import type {
  PerformancePlanEventRecord,
  PerformancePlanSnapshot,
  PerformancePreset,
  PerformanceScheduleRule
} from '../types';
import { esc, formatTime } from '../utils';

export interface PerformancePlanModalCallbacks {
  onRefresh: () => Promise<PerformancePlanSnapshot>;
  onSetEnabled: (enabled: boolean) => Promise<PerformancePlanSnapshot>;
  onSavePreset: (preset: Partial<PerformancePreset>) => Promise<PerformancePlanSnapshot>;
  onDeletePreset: (presetId: string) => Promise<PerformancePlanSnapshot>;
  onApplyPreset: (presetId: string, notify: boolean) => Promise<{ record: PerformancePlanEventRecord; snapshot: PerformancePlanSnapshot }>;
  onSaveRule: (rule: Partial<PerformanceScheduleRule>) => Promise<PerformancePlanSnapshot>;
  onDeleteRule: (ruleId: string) => Promise<PerformancePlanSnapshot>;
  onToggleRule: (ruleId: string, enabled: boolean) => Promise<PerformancePlanSnapshot>;
  onApplyTemplate: (replaceExisting: boolean) => Promise<PerformancePlanSnapshot>;
  onConfirm: (title: string, message: string, okText?: string, danger?: boolean) => Promise<boolean>;
  onShowToast: (msg: string) => void;
}

const WEEKDAY_LABELS: Array<{ value: number; label: string }> = [
  { value: 1, label: '周一' },
  { value: 2, label: '周二' },
  { value: 3, label: '周三' },
  { value: 4, label: '周四' },
  { value: 5, label: '周五' },
  { value: 6, label: '周六' },
  { value: 0, label: '周日' }
];

let editingPresetId: string | null = null;
let presetFormOpen = false;
let editingRuleId: string | null = null;
let ruleFormOpen = false;

export function formatDaysOfWeekLabel(days: number[]): string {
  const list = Array.isArray(days) ? days : [];
  const sorted = [...new Set(list)].sort((a, b) => a - b);
  const key = sorted.join(',');
  if (key === '0,1,2,3,4,5,6') return '每天';
  if (key === '1,2,3,4,5') return '工作日 (周一至周五)';
  if (key === '0,6') return '周末 (周六、周日)';
  const order = [1, 2, 3, 4, 5, 6, 0];
  const map: Record<number, string> = { 0: '周日', 1: '周一', 2: '周二', 3: '周三', 4: '周四', 5: '周五', 6: '周六' };
  return order.filter(d => sorted.includes(d)).map(d => map[d]).join('、');
}

export function renderPresetActionChips(preset: PerformancePreset): string {
  const chips: string[] = [];
  if (preset.dispatchPaused === true) {
    chips.push('<span class="tag tag-warn">⏸ 停止派发</span>');
  } else if (preset.dispatchPaused === false) {
    chips.push('<span class="tag tag-ok">▶ 恢复派发</span>');
  }
  if (preset.suspendActiveSessions === true) {
    chips.push('<span class="tag tag-paused">💤 连带休眠会话</span>');
  } else if (preset.suspendActiveSessions === false) {
    chips.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>');
  }
  if (preset.maxCpuPerformancePercent !== null && preset.maxCpuPerformancePercent !== undefined) {
    chips.push(`<span class="tag">CPU ${preset.maxCpuPerformancePercent}%</span>`);
  }
  if (preset.testMaxCpuCores !== null && preset.testMaxCpuCores !== undefined) {
    chips.push(`<span class="tag">测试 ${preset.testMaxCpuCores === 0 ? '满核' : `${preset.testMaxCpuCores} 核`}</span>`);
  }
  if (preset.maxConcurrency !== null && preset.maxConcurrency !== undefined) {
    chips.push(`<span class="tag">AI 槽位 ${preset.maxConcurrency}</span>`);
  }
  if (preset.maxConcurrentTestRuns !== null && preset.maxConcurrentTestRuns !== undefined) {
    chips.push(`<span class="tag">测试并发 ${preset.maxConcurrentTestRuns}</span>`);
  }
  return chips.join('');
}

export function renderPerformancePlanModal(
  snapshot: PerformancePlanSnapshot,
  callbacks: PerformancePlanModalCallbacks
): void {
  const body = document.getElementById('perfPlanModalBody');
  const sub = document.getElementById('perfPlanHeaderSub');
  if (!body) return;

  const cpuText = snapshot.currentMaxCpuPerformancePercent !== null && snapshot.currentMaxCpuPerformancePercent !== undefined
    ? `${snapshot.currentMaxCpuPerformancePercent}%`
    : (snapshot.cpuControlSupported ? '未知' : '当前系统不支持');
  const nextText = snapshot.nextTrigger
    ? `下次自动触发：${snapshot.nextTrigger.displayText} → ${snapshot.nextTrigger.presetName}`
    : (snapshot.enabled ? '暂无已启用的定时规则' : '性能计划总开关已暂停');

  if (sub) {
    sub.textContent = `当前最大 CPU 性能：${cpuText} · ${nextText}`;
  }

  const presets = Array.isArray(snapshot?.presets) ? snapshot.presets : [];
  const rules = Array.isArray(snapshot?.rules) ? snapshot.rules : [];
  const recentEvents = Array.isArray(snapshot?.recentEvents) ? snapshot.recentEvents : [];

  const editingPreset = editingPresetId
    ? presets.find(p => p.id === editingPresetId) || null
    : null;
  const editingRule = editingRuleId
    ? rules.find(r => r.id === editingRuleId) || null
    : null;

  const presetsHtml = presets.length > 0
    ? presets.map(p => {
        const isActive = snapshot.activePresetId === p.id;
        return `
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${isActive ? 'var(--accent)' : 'var(--border-subtle)'};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${esc(p.name)}</strong>
                ${isActive ? '<span class="tag tag-ok">当前生效</span>' : ''}
              </div>
              ${p.description ? `<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${esc(p.description)}</div>` : ''}
              <div class="card-meta">${renderPresetActionChips(p)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${esc(p.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${esc(p.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${esc(p.id)}">删除</button>
            </div>
          </div>
        `;
      }).join('')
    : '<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>';

  const presetMap = new Map(presets.map(p => [p.id, p]));
  const rulesHtml = rules.length > 0
    ? rules.map(r => {
        const preset = presetMap.get(r.presetId);
        const timeHint = r.timeOfDay === '00:00' ? '00:00 (午夜/24:00)' : r.timeOfDay;
        return `
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${r.enabled ? '1' : '0.6'};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${esc(timeHint)}</span>
                <span class="tag">${esc(formatDaysOfWeekLabel(r.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${esc(preset ? preset.name : r.presetId)}</strong>
                ${r.notifyOnTrigger ? '<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>' : ''}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${esc(r.name || '')}${r.lastTriggeredAtUtc ? ` · 上次触发：${formatTime(r.lastTriggeredAtUtc)}` : ''}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${esc(r.id)}" data-next-enabled="${r.enabled ? '0' : '1'}">${r.enabled ? '停用' : '启用'}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${esc(r.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${esc(r.id)}">删除</button>
            </div>
          </div>
        `;
      }).join('')
    : '<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>';

  const eventsHtml = recentEvents.length > 0
    ? recentEvents.slice(0, 10).map(ev => `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${ev.triggerSource === 'schedule' ? 'tag-branch' : ''}">${ev.triggerSource === 'schedule' ? '定时触发' : '手动应用'}</span>
            <strong>${esc(ev.presetName)}</strong>
            <span class="text-muted"> · ${esc(ev.summary)}</span>
            ${ev.errorMessage ? `<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${esc(ev.errorMessage)}</div>` : ''}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${formatTime(ev.triggeredAtUtc)}</span>
        </div>
      `).join('')
    : '<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>';

  const presetDispatchVal = editingPreset?.dispatchPaused === true
    ? 'pause'
    : editingPreset?.dispatchPaused === false
      ? 'resume'
      : 'keep';
  const presetSessionVal = editingPreset?.suspendActiveSessions === true
    ? 'suspend'
    : editingPreset?.suspendActiveSessions === false
      ? 'resume'
      : 'keep';

  const presetFormHtml = presetFormOpen ? `
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${editingPreset ? `编辑预设：${esc(editingPreset.name)}` : '新增性能预设'}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>预设名称 *</span>
          <input id="perfPresetName" type="text" value="${esc(editingPreset?.name || '')}" placeholder="如：夜间静音 75% / 白天满负荷" required />
        </label>
        <label class="field">
          <span>派发工单动作</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${presetDispatchVal === 'keep' ? 'selected' : ''}>保持当前状态不变</option>
            <option value="pause" ${presetDispatchVal === 'pause' ? 'selected' : ''}>⏸ 停止自动派发工单</option>
            <option value="resume" ${presetDispatchVal === 'resume' ? 'selected' : ''}>▶ 恢复自动派发工单</option>
          </select>
        </label>
        <label class="field">
          <span>运行中会话联动</span>
          <select id="perfPresetSessions">
            <option value="keep" ${presetSessionVal === 'keep' ? 'selected' : ''}>保持不变（不操作现有会话）</option>
            <option value="suspend" ${presetSessionVal === 'suspend' ? 'selected' : ''}>💤 连带休眠全部运行中会话</option>
            <option value="resume" ${presetSessionVal === 'resume' ? 'selected' : ''}>▶ 自动恢复休眠中的会话</option>
          </select>
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>最大 CPU 性能 %（5~100，留空=不变）</span>
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${editingPreset?.maxCpuPerformancePercent ?? ''}" placeholder="如 75 或 100" />
        </label>
        <label class="field">
          <span>测试 CPU 核心数（0=满核，留空=不变）</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${editingPreset?.testMaxCpuCores ?? ''}" placeholder="如 8 或 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI 会话并发槽（1~32，可选）</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${editingPreset?.maxConcurrency ?? ''}" placeholder="留空保持不变" />
        </label>
        <label class="field">
          <span>测试并发数（1~16，可选）</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${editingPreset?.maxConcurrentTestRuns ?? ''}" placeholder="留空保持不变" />
        </label>
      </div>
      <label class="field">
        <span>说明备注（可选）</span>
        <input id="perfPresetDesc" type="text" value="${esc(editingPreset?.description || '')}" placeholder="简述适用场景" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存预设</button>
      </div>
    </form>
  ` : '';

  const ruleDays = editingRule?.daysOfWeek || [1, 2, 3, 4, 5];
  const ruleFormHtml = ruleFormOpen ? `
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${editingRule ? `编辑规则：${esc(editingRule.name || editingRule.timeOfDay)}` : '新增定时规则'}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>触发时间（本地时间，00:00 即午夜 24:00）*</span>
          <input id="perfRuleTime" type="time" value="${esc(editingRule?.timeOfDay || '20:00')}" required />
        </label>
        <label class="field">
          <span>应用预设 *</span>
          <select id="perfRulePreset" required>
            ${presets.map(p => `<option value="${esc(p.id)}" ${editingRule?.presetId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
          </select>
        </label>
      </div>
      <label class="field">
        <span>规则名称（可选，留空自动使用预设名）</span>
        <input id="perfRuleName" type="text" value="${esc(editingRule?.name || '')}" placeholder="如：工作日晚上停止派发" />
      </label>
      <div class="field">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span>生效星期 *</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysDailyBtn">每天</button>
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysWorkdayBtn">工作日</button>
            <button type="button" class="btn btn-ghost btn-xs" id="perfDaysWeekendBtn">周末</button>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          ${WEEKDAY_LABELS.map(d => `
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${d.value}" ${ruleDays.includes(d.value) ? 'checked' : ''} />
              <span>${d.label}</span>
            </label>
          `).join('')}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${(editingRule?.notifyOnTrigger ?? true) ? 'checked' : ''} />
        <span>自动触发时发送 Windows 系统消息提示</span>
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存规则</button>
      </div>
    </form>
  ` : '';

  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:14px;background:var(--surface-2);">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <label class="checkbox-inline" style="font-weight:600;">
          <input id="perfPlanGlobalEnabled" type="checkbox" ${snapshot.enabled ? 'checked' : ''} />
          <span>启用自动性能计划</span>
        </label>
        <span class="tag">当前最大 CPU：${esc(cpuText)}</span>
        ${snapshot.nextTrigger ? `<span class="tag tag-branch">下次：${esc(snapshot.nextTrigger.displayText)} · ${esc(snapshot.nextTrigger.presetName)}</span>` : ''}
      </div>
      <div class="action-bar" style="gap:6px;">
        <button type="button" id="perfApplyTemplateBtn" class="btn btn-sm" title="一键创建工作日 20:00 暂停、每日 00:00 75%/8核、工作日 09:00 100%/12核、周末 09:00 暂停的常用模板">✨ 载入推荐作息模板</button>
      </div>
    </div>

    <div class="section">
      <div class="section-head">
        <h3>性能预设（可随时手动一键切换）</h3>
        <button type="button" id="perfAddPresetBtn" class="btn btn-primary btn-sm">+ 新增预设</button>
      </div>
      ${presetsHtml}
      ${presetFormHtml}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${presets.length === 0 ? 'disabled title="请先创建至少一个性能预设"' : ''}>+ 新增定时规则</button>
      </div>
      ${rulesHtml}
      ${ruleFormHtml}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${eventsHtml}
    </div>
  `;

  // 绑定事件
  const globalToggle = body.querySelector<HTMLInputElement>('#perfPlanGlobalEnabled');
  if (globalToggle) {
    globalToggle.onchange = () => {
      void callbacks.onSetEnabled(globalToggle.checked)
        .then(next => {
          callbacks.onShowToast(next.enabled ? '已启用自动性能计划' : '已暂停自动性能计划');
          renderPerformancePlanModal(next, callbacks);
        })
        .catch(err => callbacks.onShowToast(`切换失败：${(err as Error).message}`));
    };
  }

  const templateBtn = body.querySelector<HTMLButtonElement>('#perfApplyTemplateBtn');
  if (templateBtn) {
    templateBtn.onclick = async () => {
      try {
        const hasExisting = presets.length > 0 || rules.length > 0;
        let replace = false;
        if (hasExisting) {
          const confirmed = await callbacks.onConfirm(
            '载入推荐作息模板',
            '将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？',
            '载入模板',
            false
          );
          if (!confirmed) return;
          replace = false;
        }
        const next = await callbacks.onApplyTemplate(replace);
        callbacks.onShowToast('已载入推荐作息预设与定时规则，可按需微调');
        renderPerformancePlanModal(next, callbacks);
      } catch (err) {
        callbacks.onShowToast(`载入模板失败：${(err as Error).message}`);
      }
    };
  }

  const addPresetBtn = body.querySelector<HTMLButtonElement>('#perfAddPresetBtn');
  if (addPresetBtn) {
    addPresetBtn.onclick = () => {
      editingPresetId = null;
      presetFormOpen = true;
      renderPerformancePlanModal(snapshot, callbacks);
    };
  }

  const cancelPresetBtn = body.querySelector<HTMLButtonElement>('#perfCancelPresetFormBtn');
  if (cancelPresetBtn) {
    cancelPresetBtn.onclick = () => {
      editingPresetId = null;
      presetFormOpen = false;
      renderPerformancePlanModal(snapshot, callbacks);
    };
  }

  const presetForm = body.querySelector<HTMLFormElement>('#perfPresetForm');
  if (presetForm) {
    presetForm.onsubmit = async (ev) => {
      ev.preventDefault();
      const name = (body.querySelector<HTMLInputElement>('#perfPresetName')?.value || '').trim();
      const description = (body.querySelector<HTMLInputElement>('#perfPresetDesc')?.value || '').trim();
      const dispatchVal = body.querySelector<HTMLSelectElement>('#perfPresetDispatch')?.value || 'keep';
      const sessionsVal = body.querySelector<HTMLSelectElement>('#perfPresetSessions')?.value || 'keep';
      const cpuRaw = (body.querySelector<HTMLInputElement>('#perfPresetCpu')?.value || '').trim();
      const coresRaw = (body.querySelector<HTMLInputElement>('#perfPresetCores')?.value || '').trim();
      const concRaw = (body.querySelector<HTMLInputElement>('#perfPresetConc')?.value || '').trim();
      const testConcRaw = (body.querySelector<HTMLInputElement>('#perfPresetTestConc')?.value || '').trim();

      const payload: Partial<PerformancePreset> = {
        id: editingPresetId || '',
        name,
        description,
        dispatchPaused: dispatchVal === 'pause' ? true : dispatchVal === 'resume' ? false : null,
        suspendActiveSessions: sessionsVal === 'suspend' ? true : sessionsVal === 'resume' ? false : null,
        maxCpuPerformancePercent: cpuRaw !== '' ? Number(cpuRaw) : null,
        testMaxCpuCores: coresRaw !== '' ? Number(coresRaw) : null,
        maxConcurrency: concRaw !== '' ? Number(concRaw) : null,
        maxConcurrentTestRuns: testConcRaw !== '' ? Number(testConcRaw) : null
      };

      try {
        const next = await callbacks.onSavePreset(payload);
        editingPresetId = null;
        presetFormOpen = false;
        callbacks.onShowToast(`已保存性能预设「${name}」`);
        renderPerformancePlanModal(next, callbacks);
      } catch (err) {
        callbacks.onShowToast(`保存预设失败：${(err as Error).message}`);
      }
    };
  }

  body.querySelectorAll<HTMLButtonElement>('.perf-apply-preset-btn').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.presetId || '';
      btn.disabled = true;
      try {
        const res = await callbacks.onApplyPreset(id, false);
        callbacks.onShowToast(
          res.record.succeeded
            ? `已应用预设「${res.record.presetName}」：${res.record.summary}`
            : `预设「${res.record.presetName}」部分失败：${res.record.errorMessage || res.record.summary}`
        );
        renderPerformancePlanModal(res.snapshot, callbacks);
      } catch (err) {
        callbacks.onShowToast(`应用预设失败：${(err as Error).message}`);
      } finally {
        btn.disabled = false;
      }
    };
  });

  body.querySelectorAll<HTMLButtonElement>('.perf-edit-preset-btn').forEach(btn => {
    btn.onclick = () => {
      editingPresetId = btn.dataset.presetId || null;
      presetFormOpen = true;
      renderPerformancePlanModal(snapshot, callbacks);
    };
  });

  body.querySelectorAll<HTMLButtonElement>('.perf-del-preset-btn').forEach(btn => {
    btn.onclick = async () => {
      try {
        const id = btn.dataset.presetId || '';
        const preset = presets.find(p => p.id === id);
        const ok = await callbacks.onConfirm('删除性能预设', `确定要删除预设「${preset?.name || id}」吗？`, '删除', true);
        if (!ok) return;
        const next = await callbacks.onDeletePreset(id);
        if (editingPresetId === id) {
          editingPresetId = null;
          presetFormOpen = false;
        }
        callbacks.onShowToast('已删除性能预设');
        renderPerformancePlanModal(next, callbacks);
      } catch (err) {
        callbacks.onShowToast(`删除失败：${(err as Error).message}`);
      }
    };
  });

  const addRuleBtn = body.querySelector<HTMLButtonElement>('#perfAddRuleBtn');
  if (addRuleBtn) {
    addRuleBtn.onclick = () => {
      editingRuleId = null;
      ruleFormOpen = true;
      renderPerformancePlanModal(snapshot, callbacks);
    };
  }

  const cancelRuleBtn = body.querySelector<HTMLButtonElement>('#perfCancelRuleFormBtn');
  if (cancelRuleBtn) {
    cancelRuleBtn.onclick = () => {
      editingRuleId = null;
      ruleFormOpen = false;
      renderPerformancePlanModal(snapshot, callbacks);
    };
  }

  const setRuleDays = (days: number[]) => {
    body.querySelectorAll<HTMLInputElement>('.perf-rule-day-cb').forEach(cb => {
      cb.checked = days.includes(Number(cb.value));
    });
  };
  body.querySelector<HTMLButtonElement>('#perfDaysDailyBtn')?.addEventListener('click', () => setRuleDays([0, 1, 2, 3, 4, 5, 6]));
  body.querySelector<HTMLButtonElement>('#perfDaysWorkdayBtn')?.addEventListener('click', () => setRuleDays([1, 2, 3, 4, 5]));
  body.querySelector<HTMLButtonElement>('#perfDaysWeekendBtn')?.addEventListener('click', () => setRuleDays([0, 6]));

  const ruleForm = body.querySelector<HTMLFormElement>('#perfRuleForm');
  if (ruleForm) {
    ruleForm.onsubmit = async (ev) => {
      ev.preventDefault();
      const timeOfDay = (body.querySelector<HTMLInputElement>('#perfRuleTime')?.value || '').trim();
      const presetId = body.querySelector<HTMLSelectElement>('#perfRulePreset')?.value || '';
      const name = (body.querySelector<HTMLInputElement>('#perfRuleName')?.value || '').trim();
      const notifyOnTrigger = body.querySelector<HTMLInputElement>('#perfRuleNotify')?.checked ?? true;
      const daysOfWeek = Array.from(body.querySelectorAll<HTMLInputElement>('.perf-rule-day-cb'))
        .filter(cb => cb.checked)
        .map(cb => Number(cb.value));

      try {
        const next = await callbacks.onSaveRule({
          id: editingRuleId || '',
          name,
          enabled: editingRule?.enabled ?? true,
          presetId,
          daysOfWeek,
          timeOfDay,
          notifyOnTrigger
        });
        editingRuleId = null;
        ruleFormOpen = false;
        callbacks.onShowToast('已保存定时计划规则');
        renderPerformancePlanModal(next, callbacks);
      } catch (err) {
        callbacks.onShowToast(`保存规则失败：${(err as Error).message}`);
      }
    };
  }

  body.querySelectorAll<HTMLButtonElement>('.perf-toggle-rule-btn').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.ruleId || '';
      const nextEnabled = btn.dataset.nextEnabled === '1';
      try {
        const next = await callbacks.onToggleRule(id, nextEnabled);
        callbacks.onShowToast(nextEnabled ? '已启用定时规则' : '已停用定时规则');
        renderPerformancePlanModal(next, callbacks);
      } catch (err) {
        callbacks.onShowToast(`操作失败：${(err as Error).message}`);
      }
    };
  });

  body.querySelectorAll<HTMLButtonElement>('.perf-edit-rule-btn').forEach(btn => {
    btn.onclick = () => {
      editingRuleId = btn.dataset.ruleId || null;
      ruleFormOpen = true;
      renderPerformancePlanModal(snapshot, callbacks);
    };
  });

  body.querySelectorAll<HTMLButtonElement>('.perf-del-rule-btn').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.ruleId || '';
      const ok = await callbacks.onConfirm('删除定时规则', '确定要删除这条定时性能计划规则吗？', '删除', true);
      if (!ok) return;
      try {
        const next = await callbacks.onDeleteRule(id);
        if (editingRuleId === id) {
          editingRuleId = null;
          ruleFormOpen = false;
        }
        callbacks.onShowToast('已删除定时规则');
        renderPerformancePlanModal(next, callbacks);
      } catch (err) {
        callbacks.onShowToast(`删除失败：${(err as Error).message}`);
      }
    };
  });
}
