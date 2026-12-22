import type { BoardTransport } from '../transport';
import type {
  BoardPayload,
  WorkflowCheckItemSpec,
  WorkflowDefinition,
  WorkflowKnowledgeSpec,
  WorkflowLibrarySummary,
  WorkflowParallelBranchDefinition,
  WorkflowSchemaDescription,
  WorkflowSkillSummary,
  WorkflowStepDefinition
} from '../types';
import { esc, showToast } from '../utils';
import {
  mountModelSelector,
  renderTierShortcutBar,
  type ModelSelectorController
} from './modelSelector';
import { normalizeStepKind, type DanglingEdgeInfo } from '../utils/dagLayout';
import { renameStepIdCascade } from '../utils/workflowClipboard';

export interface WorkflowInspectorContext {
  transport: BoardTransport;
  boardState: BoardPayload | null;
  def: WorkflowDefinition;
  selectedStepIds: string[];
  readOnly: boolean;
  skills: WorkflowSkillSummary[];
  schema: WorkflowSchemaDescription | null;
  subflows: WorkflowLibrarySummary[];
  danglingByStep: Record<string, DanglingEdgeInfo[]>;
  onMutate: (mutator: (draft: WorkflowDefinition) => void, label?: string) => void;
  onSelectSteps: (ids: string[]) => void;
  onResolveDangling: (stepId: string, info: DanglingEdgeInfo, targetId: string) => void;
  onDismissDangling: (stepId: string, idx: number) => void;
  onCopySelection: () => void;
  onDeleteSelection: () => void;
  onSaveAsSubflow: () => void;
  onForkWorkflow: () => void;
  onOpenUserTierConfig?: () => void;
  onCloseSheet?: () => void;
}

export interface WorkflowInspectorController {
  render(ctx: WorkflowInspectorContext): void;
  destroy(): void;
}

const CHECK_KINDS: Array<[string, string]> = [
  ['artifact_exists', 'artifact_exists (产物存在)'],
  ['required_outputs', 'required_outputs (必填产物)'],
  ['verdict', 'verdict (审阅结论)'],
  ['reviewer_independent', 'reviewer_independent (独立审阅)'],
  ['test_passed', 'test_passed (测试通过)'],
  ['workspace_clean', 'workspace_clean (工作区干净)'],
  ['has_changes', 'has_changes (存在有效改动)'],
  ['scope_compliant', 'scope_compliant (范围合规)'],
  ['expression', 'expression (安全表达式)']
];

function toSnakeCaseEnum(raw?: string | null): string {
  if (!raw) return '';
  return raw
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/-/g, '_')
    .toLowerCase();
}

const fOpt = (items: Array<[string, string]>, cur: string): string =>
  items.map(([v, l]) => `<option value="${esc(v)}"${cur === v ? ' selected' : ''}>${esc(l)}</option>`).join('');

const fInput = (
  label: string,
  id: string,
  val: string | number,
  ro: boolean,
  opts: { type?: string; cls?: string; ph?: string; min?: number; max?: number } = {}
): string =>
  `<label class="field"><span>${label}</span><input id="${id}" type="${opts.type || 'text'}"${opts.cls ? ` class="${opts.cls}"` : ''} value="${esc(String(val))}"${opts.ph ? ` placeholder="${esc(opts.ph)}"` : ''}${opts.min !== undefined ? ` min="${opts.min}"` : ''}${opts.max !== undefined ? ` max="${opts.max}"` : ''}${ro ? ' disabled' : ''}/></label>`;

const fSelect = (label: string, id: string, optionsHtml: string, ro: boolean, attr = ''): string =>
  `<label class="field"><span>${label}</span><select${id ? ` id="${id}"` : ''}${attr ? ` ${attr}` : ''}${ro ? ' disabled' : ''}>${optionsHtml}</select></label>`;

function renderTargetOptions(def: WorkflowDefinition, selected: string | null | undefined, excludeId?: string): string {
  const cur = (selected || '').trim();
  const items: Array<[string, string]> = [['', '— 未连接 —']];
  const known = new Set<string>(['', '$escalate', '$fail']);
  for (const s of def.steps || []) {
    if (s.id === excludeId) continue;
    known.add(s.id);
    items.push([s.id, s.title ? `${s.id} (${s.title})` : s.id]);
  }
  if (def.kind?.toLowerCase() === 'subflow') {
    for (const ex of def.exits || []) {
      known.add(ex);
      items.push([ex, `出口: ${ex}`]);
    }
  }
  items.push(['$escalate', '$escalate (人工介入)'], ['$fail', '$fail (失败终止)']);
  if (cur && !known.has(cur)) items.push([cur, `${cur} (未定义)`]);
  return fOpt(items, cur);
}

function parseBudgetScalar(raw: string): string | number | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (/^\d+(\.\d+)?$/.test(trimmed)) {
    const n = Number(trimmed);
    if (Number.isFinite(n)) return n;
  }
  return trimmed;
}

function renderSkillPickerHtml(selected: string[], allSkills: WorkflowSkillSummary[], ro: boolean, prefix: string): string {
  const active = selected || [];
  const chips = active.map(ref =>
    `<span class="wf-skill-tag"><span>${esc(ref)}</span>${ro ? '' : `<button type="button" class="wf-tag-x" data-rm-skill="${esc(ref)}" data-skill-prefix="${prefix}">×</button>`}</span>`
  ).join('');
  const avail = allSkills.filter(s => !active.includes(s.canonicalRef) && !active.includes(s.bareId));
  const sel = !ro && active.length < 8
    ? `<select class="wf-mini-select" data-add-skill="${prefix}"><option value="">+ 添加 Skill (${active.length}/8)…</option>${avail.map(s => `<option value="${esc(s.canonicalRef)}">[${esc(s.layer)}] ${esc(s.name || s.bareId)} (${(s.byteLength / 1024).toFixed(1)}KB)</option>`).join('')}</select>`
      + `<div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${prefix}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${prefix}">+ 模板</button></div>`
    : '';
  return `<div class="wf-skill-picker"><div class="wf-skill-chips">${chips || '<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${sel}</div>`;
}

function renderKnowledgeFieldsHtml(know: WorkflowKnowledgeSpec | null | undefined, ro: boolean, prefix: string): string {
  const k = know || {};
  const dis = ro ? ' disabled' : '';
  return `<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${prefix}KnowEnabled" type="checkbox"${k.enabled ? ' checked' : ''}${dis}/><strong>启用仓库经验注入 (knowledge)</strong></label>`
    + (k.enabled
      ? `<div class="wf-insp-row" style="margin-top:6px;">`
        + fSelect('模式 (mode)', `${prefix}KnowMode`, fOpt([['', 'search (默认检索)'], ['search', 'search (动态检索)'], ['pinned', 'pinned (固定前缀缓存)']], toSnakeCaseEnum(k.mode)), ro)
        + fSelect('范围 (scope)', `${prefix}KnowScope`, fOpt([['', 'repo (默认仓库)'], ['repo', 'repo (仅仓库)'], ['task', 'task (仅任务)'], ['task_first', 'task_first (任务优先)']], toSnakeCaseEnum(k.scope)), ro)
        + `</div>`
        + `<div class="wf-insp-row">`
        + fSelect('来源 (sourceKind)', `${prefix}KnowSource`, fOpt(['all', 'lesson', 'task', 'audit', 'workflow'].map(s => [s, s]), k.sourceKind || 'all'), ro)
        + fInput('分类 (category)', `${prefix}KnowCategory`, k.category || '', ro, { cls: 'mono', ph: '如 architecture' })
        + `</div>`
        + `<div class="wf-insp-row">`
        + fInput('条数', `${prefix}KnowMaxItems`, k.maxItems ?? 5, ro, { type: 'number', min: 1, max: 20 })
        + fInput('字节', `${prefix}KnowMaxBytes`, k.maxBytes ?? 2048, ro, { type: 'number', min: 256, max: 16384 })
        + `</div>`
        + fInput('查询词 (query)', `${prefix}KnowQuery`, k.query || '', ro, { ph: '默认按任务标题检索' })
      : '')
    + `</div>`;
}

function renderChecksBuilderHtml(checks: WorkflowCheckItemSpec[], ro: boolean, groupKey: string): string {
  const dis = ro ? ' disabled' : '';
  const rows = checks.map((ck, idx) => {
    const k = toSnakeCaseEnum(ck.kind || 'artifact_exists') || 'artifact_exists';
    let extra = '';
    if (k === 'artifact_exists') {
      extra = `<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${idx}" value="${esc(ck.artifactPath || '')}" placeholder="artifactPath (如 plan.md)"${dis}/>`
        + `<div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${idx}"${dis}>${fOpt([['', 'scope: storage'], ['workspace', 'workspace'], ['auto', 'auto']], toSnakeCaseEnum(ck.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${idx}"${ck.nonEmpty ? ' checked' : ''}${dis}/>非空</label></div>`
        + `<div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${idx}" value="${esc(ck.minBytes != null ? String(ck.minBytes) : '')}" placeholder="minBytes (可选)"${dis}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${idx}" value="${esc(ck.maxBytes != null ? String(ck.maxBytes) : '')}" placeholder="maxBytes (防膨胀上限)"${dis}/></div>`;
    } else if (k === 'verdict') {
      extra = `<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${idx}" value="${esc(ck.artifactPath || '')}" placeholder="产物路径 (可选)"${dis}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${idx}" value="${esc((ck.passValues || []).join(','))}" placeholder="passValues"${dis}/><input type="text" data-ck-field="failValues" data-ck-idx="${idx}" value="${esc((ck.failValues || []).join(','))}" placeholder="failValues"${dis}/></div>`;
    } else if (k === 'reviewer_independent') {
      const matchModeVal = ck.requireCandidateMatchMode != null ? String(ck.requireCandidateMatchMode).toLowerCase() : '';
      extra = `<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${idx}" value="${esc(ck.againstStepId || '')}" placeholder="againstStepId (如 implement)"${dis}/>`
        + `<input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${idx}" value="${esc((ck.stepIds || []).join(', '))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${dis}/>`
        + `<div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${idx}"${ck.requireDistinctReviewers !== false ? ' checked' : ''}${dis}/>多审阅者互异</label>`
        + `<select data-ck-field="requireCandidateMatchMode" data-ck-idx="${idx}"${dis}>${fOpt([['', '候选指纹: 默认'], ['auto', 'auto'], ['true', 'true (强制匹配)'], ['false', 'false (不要求)']], matchModeVal)}</select></div>`;
    } else if (k === 'test_passed') {
      extra = `<input type="text" data-ck-field="verifyPreset" data-ck-idx="${idx}" value="${esc(ck.verifyPreset || '')}" placeholder="verifyPreset (默认 default)"${dis}/>`;
    } else if (k === 'expression') {
      extra = `<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${idx}" value="${esc(ck.expression || '')}" placeholder="安全布尔表达式"${dis}/>`;
    }
    return `<div class="wf-check-card" data-ck-group="${groupKey}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${idx}"${dis}>${fOpt(CHECK_KINDS, k)}</select>${ro ? '' : `<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${idx}" data-ck-group="${groupKey}">✕</button>`}</div>${extra}</div>`;
  }).join('');
  return `<div class="wf-checks-list" data-ck-container="${groupKey}">${rows || '<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${ro ? '' : `<button type="button" class="btn btn-xs" data-ck-add="${groupKey}">+ 添加确定性检查</button>`}</div>`;
}

export function createWorkflowPropertyInspector(hostEl: HTMLElement): WorkflowInspectorController {
  let activeModelSelectors: ModelSelectorController[] = [];

  const cleanupSelectors = () => {
    for (const ms of activeModelSelectors) {
      try { ms.destroy(); } catch { /* ignore */ }
    }
    activeModelSelectors = [];
  };

  const bindChecksBuilder = (
    container: HTMLElement,
    groupKey: string,
    getChecks: (d: WorkflowDefinition) => WorkflowCheckItemSpec[],
    setChecks: (d: WorkflowDefinition, next: WorkflowCheckItemSpec[]) => void,
    ctx: WorkflowInspectorContext
  ) => {
    const box = container.querySelector<HTMLElement>(`[data-ck-container="${groupKey}"]`);
    if (!box) return;
    box.querySelector<HTMLButtonElement>(`[data-ck-add="${groupKey}"]`)?.addEventListener('click', () => {
      ctx.onMutate(d => setChecks(d, [...getChecks(d), { kind: 'artifact_exists', artifactPath: '', nonEmpty: true }]));
    });
    box.querySelectorAll<HTMLButtonElement>(`[data-ck-rm][data-ck-group="${groupKey}"]`).forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.ckRm);
        ctx.onMutate(d => setChecks(d, getChecks(d).filter((_, i) => i !== idx)));
      };
    });
    box.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-ck-field]').forEach(el => {
      el.onchange = () => {
        const idx = Number(el.dataset.ckIdx);
        const field = el.dataset.ckField!;
        ctx.onMutate(d => {
          const list = [...getChecks(d)];
          if (field === 'kind') {
            const nextKind = el.value.trim() || 'artifact_exists';
            list[idx] = nextKind === 'artifact_exists'
              ? { kind: nextKind, artifactPath: '', nonEmpty: true }
              : { kind: nextKind };
          } else {
            const item = { ...(list[idx] || { kind: 'artifact_exists' }) };
            if (field === 'nonEmpty') item.nonEmpty = (el as HTMLInputElement).checked;
            else if (field === 'requireDistinctReviewers') item.requireDistinctReviewers = (el as HTMLInputElement).checked;
            else if (field === 'minBytes' || field === 'maxBytes') {
              const raw = el.value.trim();
              const n = raw === '' ? undefined : Number(raw);
              item[field] = n !== undefined && Number.isFinite(n) && n >= 0 ? Math.floor(n) : undefined;
            }
            else if (field === 'passValues' || field === 'failValues' || field === 'stepIds') {
              const arr = el.value.split(',').map(s => s.trim()).filter(Boolean);
              item[field] = arr.length > 0 ? arr : undefined;
            }
            else (item as Record<string, unknown>)[field] = el.value.trim() || undefined;
            list[idx] = item;
          }
          setChecks(d, list);
        });
      };
    });
  };

  const mountModelControls = (
    tierHost: HTMLElement | null,
    selectorHost: HTMLElement | null,
    adapterName: string,
    modelValue: string,
    ctx: WorkflowInspectorContext,
    onApply: (model: string | undefined) => void
  ) => {
    if (ctx.readOnly) {
      if (selectorHost) selectorHost.innerHTML = `<div class="mono text-muted" style="font-size:11.5px;">${esc(modelValue || '继承默认模型')}</div>`;
      return;
    }
    if (tierHost) {
      renderTierShortcutBar(
        tierHost,
        ctx.boardState,
        { adapterName: adapterName || 'auto', model: modelValue || '' },
        { onSelectTier: (tierKey) => onApply(tierKey), onOpenTierConfig: ctx.onOpenUserTierConfig }
      );
    }
    if (selectorHost) {
      activeModelSelectors.push(mountModelSelector(selectorHost, {
        transport: ctx.transport,
        boardState: ctx.boardState,
        adapterName: adapterName || ctx.boardState?.config?.defaultAdapter || 'antigravity',
        value: modelValue || '',
        allowEmpty: true,
        emptyLabel: '继承默认 / 不指定',
        includeTierOptions: true,
        allowCustom: true,
        allowSaveCustom: false,
        onChange: (val) => onApply(val || undefined)
      }));
    }
  };

  const bindKnowledgeControls = (
    prefix: string,
    getKnow: (d: WorkflowDefinition) => WorkflowKnowledgeSpec | null | undefined,
    setKnow: (d: WorkflowDefinition, next: WorkflowKnowledgeSpec | undefined) => void,
    ctx: WorkflowInspectorContext
  ) => {
    hostEl.querySelector<HTMLInputElement>(`#${prefix}KnowEnabled`)?.addEventListener('change', (ev) => {
      const checked = (ev.target as HTMLInputElement).checked;
      ctx.onMutate(d => { setKnow(d, checked ? { ...(getKnow(d) || {}), enabled: true } : undefined); });
    });
    const bindK = (suffix: string, fn: (k: WorkflowKnowledgeSpec, v: string) => void) => {
      const el = hostEl.querySelector<HTMLInputElement | HTMLSelectElement>(`#${prefix}${suffix}`);
      if (el) {
        el.onchange = () => ctx.onMutate(d => {
          const next: WorkflowKnowledgeSpec = { ...(getKnow(d) || {}), enabled: true };
          fn(next, el.value);
          setKnow(d, next);
        });
      }
    };
    bindK('KnowMode', (k, v) => { k.mode = v || undefined; });
    bindK('KnowScope', (k, v) => { k.scope = v || undefined; });
    bindK('KnowSource', (k, v) => { k.sourceKind = v || undefined; });
    bindK('KnowCategory', (k, v) => { k.category = v.trim() || undefined; });
    bindK('KnowMaxItems', (k, v) => { const n = Number(v); k.maxItems = Number.isFinite(n) && n >= 1 ? Math.floor(n) : 5; });
    bindK('KnowMaxBytes', (k, v) => { const n = Number(v); k.maxBytes = Number.isFinite(n) && n >= 256 ? Math.floor(n) : 2048; });
    bindK('KnowQuery', (k, v) => { k.query = v.trim() || undefined; });
  };

  const renderWorkflowLevel = (ctx: WorkflowInspectorContext) => {
    const { def, readOnly: ro, skills, schema } = ctx;
    const dis = ro ? ' disabled' : '';
    const defaults = def.defaults || {};
    const know = defaults.knowledge || {};
    const ctxPrefix = def.contextPrefix || {};
    const budgets = def.budgets || {};
    const isSubflow = (def.kind || '').toLowerCase() === 'subflow';
    const inputs = Object.entries(def.inputs || {});
    const exits = def.exits || [];
    const adapters = schema?.availableAdapters?.length ? schema.availableAdapters : (ctx.boardState?.adapters || []).map(a => a.name);
    const verifyPresets = schema?.verifyPresets?.length ? schema.verifyPresets : (ctx.boardState?.config?.verifyPresets || ['default', 'affected', 'fast', 'docs-only']);
    const hasCmd = (def.steps || []).some(s => normalizeStepKind(s.kind) === 'verify' && (s.verifyMode === 'Command' || (s.mode || '').toLowerCase() === 'command'));

    hostEl.innerHTML = `<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${def.steps?.length || 0} 步骤</span></div><div class="action-bar">${ro ? '<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>' : ''}${ctx.onCloseSheet ? '<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>' : ''}</div></div>`
      + `<div class="wf-insp-body">`
      + (ro ? '<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>' : '')
      + (hasCmd ? '<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>' : '')
      + `<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>`
      + fInput('名称', 'wfMetaName', def.name || '', ro)
      + `<div class="wf-insp-row">${fInput('流程 ID', 'wfMetaId', def.id || '', ro, { cls: 'mono' })}${fSelect('类型', 'wfMetaKind', fOpt([['workflow', '主流程 (workflow)'], ['subflow', '子流程 (subflow)']], (def.kind || 'workflow').toLowerCase()), ro)}</div>`
      + `<div class="wf-insp-row">${fSelect('入口步骤', 'wfMetaEntry', fOpt((def.steps || []).map(s => [s.id, s.id]), def.entry || ''), ro)}${fInput('最大步数', 'wfMetaMaxSteps', def.maxTotalSteps ?? 50, ro, { type: 'number', min: 1, max: 1000 })}</div>`
      + `<label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${dis}>${esc(def.description || '')}</textarea></label></div>`
      + (!isSubflow
        ? `<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div>`
          + `<div class="wf-insp-row">${fInput('最大 Token（数字或 {{inputs.*}}）', 'wfBudgetTokens', budgets.maxTotalTokens ?? '', ro, { cls: 'mono', ph: '如 300000 或 {{inputs.maxTokens}}' })}${fInput('最大估算成本 USD', 'wfBudgetCost', budgets.maxEstimatedCostUsd ?? '', ro, { cls: 'mono', ph: '如 2.5 或 {{inputs.maxCost}}' })}</div>`
          + fSelect('超预算跳转 (onBudgetExceeded)', 'wfBudgetExceeded', renderTargetOptions(def, budgets.onBudgetExceeded), ro)
          + `</div>`
        : '')
      + `<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div>`
      + `<label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${dis}>${esc((ctxPrefix.files || []).join('\n'))}</textarea></label>`
      + `<div class="wf-insp-row">${fInput('最大字节 (maxBytes)', 'wfCtxPrefixMaxBytes', ctxPrefix.maxBytes ?? '', ro, { type: 'number', min: 256, max: 32768, ph: '默认 6144' })}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${ctxPrefix.includeMissingHint ? ' checked' : ''}${dis}/>缺失文件提示</label></div>`
      + `</div>`
      + `<div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div>`
      + `<div class="wf-insp-row" style="margin-top:6px;">${fSelect('默认 Adapter', 'wfDefAdapter', fOpt([['', '自动'], ...adapters.map(a => [a, a] as [string, string])], defaults.adapter || ''), ro)}${fSelect('VerifyPreset', 'wfDefVerifyPreset', fOpt([['', '默认'], ...verifyPresets.map(p => [p, p] as [string, string])], defaults.verifyPreset || ''), ro)}</div>`
      + `<div class="wf-insp-row">${fSelect('Workspace', 'wfDefWorkspace', fOpt([['', '未指定'], ['inherit', 'inherit'], ['read_only', 'read_only'], ['isolated', 'isolated']], toSnakeCaseEnum(defaults.workspace)), ro)}${fSelect('Session', 'wfDefSession', fOpt([['', '未指定'], ['reuse', 'reuse'], ['fresh', 'fresh']], toSnakeCaseEnum(defaults.session)), ro)}</div>`
      + `<div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${renderSkillPickerHtml(defaults.skills || [], skills, ro, 'defaults')}</div>`
      + renderKnowledgeFieldsHtml(know, ro, 'wfDef')
      + `</div>`
      + `<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${ro ? '' : '<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`
      + (inputs.length === 0 ? '<div class="text-faint" style="font-size:11px;">暂无 inputs</div>' : inputs.map(([k, spec]) =>
          `<div class="wf-kv-card" data-input-name="${esc(k)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${esc(k)}" value="${esc(k)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${dis}/><select data-in-field="type"${dis}>${fOpt([['string', 'string'], ['boolean', 'boolean'], ['number', 'number']], spec.type || 'string')}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${spec.required ? ' checked' : ''}${dis}/>必填</label>${ro ? '' : `<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${esc(k)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${esc(spec.default ?? '')}" placeholder="默认值"${dis}/><input type="text" data-in-field="description" value="${esc(spec.description || '')}" placeholder="说明"${dis}/></div></div>`
        ).join(''))
      + `</div></div>`
      + (isSubflow ? `<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${ro ? '' : '<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${exits.map(ex => `<span class="wf-skill-tag mono">${esc(ex)}${ro ? '' : `<button type="button" class="wf-tag-x" data-rm-exit="${esc(ex)}">×</button>`}</span>`).join('') || '<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>` : '')
      + `</div>`;

    hostEl.querySelector('#wfInspForkBtn')?.addEventListener('click', () => ctx.onForkWorkflow());
    hostEl.querySelector('#wfInspBackBtn')?.addEventListener('click', () => ctx.onCloseSheet?.());

    mountModelControls(hostEl.querySelector('#wfDefTierHost'), hostEl.querySelector('#wfDefModelHost'), defaults.adapter || '', defaults.model || '', ctx, (model) => {
      ctx.onMutate(d => { d.defaults = { ...(d.defaults || {}), model }; });
    });
    if (ro) return;

    const bindVal = (id: string, fn: (d: WorkflowDefinition, val: string) => void) => {
      const el = hostEl.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`#${id}`);
      if (el) el.onchange = () => ctx.onMutate(d => fn(d, el.value));
    };
    const cleanupBudgets = (d: WorkflowDefinition) => {
      if (d.budgets && d.budgets.maxTotalTokens == null && d.budgets.maxEstimatedCostUsd == null && !d.budgets.onBudgetExceeded) {
        d.budgets = undefined;
      }
    };
    const cleanupContextPrefix = (d: WorkflowDefinition) => {
      if (d.contextPrefix && (!d.contextPrefix.files || d.contextPrefix.files.length === 0) && d.contextPrefix.maxBytes == null && !d.contextPrefix.includeMissingHint) {
        d.contextPrefix = undefined;
      }
    };
    bindVal('wfMetaName', (d, v) => { d.name = v.trim(); });
    bindVal('wfMetaId', (d, v) => { if (v.trim()) d.id = v.trim(); });
    bindVal('wfMetaKind', (d, v) => { d.kind = v; if (v === 'subflow') { if (!d.exits || d.exits.length === 0) d.exits = ['done']; d.budgets = undefined; } });
    bindVal('wfMetaEntry', (d, v) => { d.entry = v; });
    bindVal('wfMetaMaxSteps', (d, v) => { const n = Number(v); d.maxTotalSteps = Number.isFinite(n) && n > 0 ? n : 50; });
    bindVal('wfMetaDesc', (d, v) => { d.description = v.trim(); });
    bindVal('wfBudgetTokens', (d, v) => {
      d.budgets = { ...(d.budgets || {}), maxTotalTokens: parseBudgetScalar(v) ?? null };
      cleanupBudgets(d);
    });
    bindVal('wfBudgetCost', (d, v) => {
      d.budgets = { ...(d.budgets || {}), maxEstimatedCostUsd: parseBudgetScalar(v) ?? null };
      cleanupBudgets(d);
    });
    bindVal('wfBudgetExceeded', (d, v) => {
      d.budgets = { ...(d.budgets || {}), onBudgetExceeded: v.trim() || undefined };
      cleanupBudgets(d);
    });
    bindVal('wfCtxPrefixFiles', (d, v) => {
      const files = v.split(/[\n,]/).map(s => s.trim()).filter(Boolean).slice(0, 5);
      d.contextPrefix = { ...(d.contextPrefix || {}), files };
      cleanupContextPrefix(d);
    });
    bindVal('wfCtxPrefixMaxBytes', (d, v) => {
      const n = v.trim() === '' ? undefined : Number(v);
      d.contextPrefix = { ...(d.contextPrefix || {}), maxBytes: n !== undefined && Number.isFinite(n) ? Math.floor(n) : undefined };
      cleanupContextPrefix(d);
    });
    hostEl.querySelector<HTMLInputElement>('#wfCtxPrefixHint')?.addEventListener('change', (ev) => {
      const checked = (ev.target as HTMLInputElement).checked;
      ctx.onMutate(d => {
        d.contextPrefix = { ...(d.contextPrefix || {}), includeMissingHint: checked || undefined };
        cleanupContextPrefix(d);
      });
    });
    bindVal('wfDefAdapter', (d, v) => { d.defaults = { ...(d.defaults || {}), adapter: v || undefined }; });
    bindVal('wfDefVerifyPreset', (d, v) => { d.defaults = { ...(d.defaults || {}), verifyPreset: v || undefined }; });
    bindVal('wfDefWorkspace', (d, v) => { d.defaults = { ...(d.defaults || {}), workspace: v || undefined }; });
    bindVal('wfDefSession', (d, v) => { d.defaults = { ...(d.defaults || {}), session: v || undefined }; });
    bindKnowledgeControls(
      'wfDef',
      d => d.defaults?.knowledge,
      (d, next) => { d.defaults = { ...(d.defaults || {}), knowledge: next }; },
      ctx
    );

    const addDefaultSkill = (val: string) => {
      const trimmed = val.trim();
      if (!trimmed) return;
      ctx.onMutate(d => {
        const cur = [...(d.defaults?.skills || [])];
        if (!cur.includes(trimmed) && cur.length < 8) cur.push(trimmed);
        d.defaults = { ...(d.defaults || {}), skills: cur };
      });
    };
    hostEl.querySelector<HTMLSelectElement>('[data-add-skill="defaults"]')?.addEventListener('change', (ev) => {
      addDefaultSkill((ev.target as HTMLSelectElement).value);
    });
    hostEl.querySelector<HTMLButtonElement>('[data-add-custom-skill-btn="defaults"]')?.addEventListener('click', () => {
      const inp = hostEl.querySelector<HTMLInputElement>('[data-add-custom-skill-input="defaults"]');
      if (inp?.value.trim()) addDefaultSkill(inp.value);
    });
    hostEl.querySelectorAll<HTMLButtonElement>('[data-rm-skill][data-skill-prefix="defaults"]').forEach(btn => {
      btn.onclick = () => ctx.onMutate(d => { d.defaults = { ...(d.defaults || {}), skills: (d.defaults?.skills || []).filter(x => x !== btn.dataset.rmSkill) }; });
    });
    hostEl.querySelector('#wfAddInputBtn')?.addEventListener('click', () => {
      ctx.onMutate(d => {
        d.inputs = d.inputs || {};
        let idx = Object.keys(d.inputs).length + 1;
        while (d.inputs[`param_${idx}`]) idx++;
        d.inputs[`param_${idx}`] = { type: 'string', required: false, default: '', description: '' };
      });
    });
    hostEl.querySelectorAll<HTMLButtonElement>('[data-rm-input]').forEach(btn => {
      btn.onclick = () => ctx.onMutate(d => { if (d.inputs) delete d.inputs[btn.dataset.rmInput!]; });
    });
    hostEl.querySelectorAll<HTMLElement>('[data-input-name]').forEach(card => {
      const name = card.dataset.inputName!;
      const renameEl = card.querySelector<HTMLInputElement>('[data-in-rename]');
      if (renameEl) {
        renameEl.onchange = () => {
          const nextName = renameEl.value.trim();
          if (!nextName || nextName === name) {
            renameEl.value = name;
            return;
          }
          if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(nextName)) {
            showToast('输入参数名仅支持字母、数字、下划线和短横线');
            renameEl.value = name;
            return;
          }
          if (def.inputs && def.inputs[nextName] !== undefined) {
            showToast(`输入参数 '${nextName}' 已存在`);
            renameEl.value = name;
            return;
          }
          ctx.onMutate(d => {
            if (!d.inputs || d.inputs[name] === undefined) return;
            const nextInputs: Record<string, typeof d.inputs[string]> = {};
            for (const [k, v] of Object.entries(d.inputs)) {
              nextInputs[k === name ? nextName : k] = v;
            }
            d.inputs = nextInputs;
          });
        };
      }
      card.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-in-field]').forEach(el => {
        el.onchange = () => ctx.onMutate(d => {
          d.inputs = d.inputs || {};
          const spec = { ...(d.inputs[name] || { type: 'string' }) };
          const f = el.dataset.inField!;
          if (f === 'required') spec.required = (el as HTMLInputElement).checked;
          else if (f === 'default') spec.default = el.value === '' ? undefined : el.value;
          else if (f === 'type') spec.type = el.value;
          else if (f === 'description') spec.description = el.value.trim() || undefined;
          d.inputs[name] = spec;
        });
      });
    });
    hostEl.querySelector('#wfAddExitBtn')?.addEventListener('click', () => {
      ctx.onMutate(d => {
        d.exits = [...(d.exits || [])];
        let idx = d.exits.length + 1;
        while (d.exits.includes(`exit_${idx}`)) idx++;
        d.exits.push(`exit_${idx}`);
      });
    });
    hostEl.querySelectorAll<HTMLButtonElement>('[data-rm-exit]').forEach(btn => {
      btn.onclick = () => ctx.onMutate(d => { d.exits = (d.exits || []).filter(x => x !== btn.dataset.rmExit); });
    });
  };

  const renderSingleStep = (ctx: WorkflowInspectorContext, step: WorkflowStepDefinition) => {
    const { def, readOnly: ro, skills, schema, subflows } = ctx;
    const dis = ro ? ' disabled' : '';
    const kind = normalizeStepKind(step.kind);
    const danglingList = ctx.danglingByStep[step.id] || [];
    const adapters = schema?.availableAdapters?.length ? schema.availableAdapters : (ctx.boardState?.adapters || []).map(a => a.name);
    const verifyPresets = schema?.verifyPresets?.length ? schema.verifyPresets : (ctx.boardState?.config?.verifyPresets || ['default', 'affected', 'fast', 'docs-only']);
    const checkPresets = schema?.checkPresets || [];
    const verifyMode = toSnakeCaseEnum(step.verifyMode || step.mode || 'test_queue') || 'test_queue';
    const deliverMode = toSnakeCaseEnum(step.deliverMode || step.mode || 'auto') || 'auto';
    const publishMode = toSnakeCaseEnum(step.publishMode || step.mode || 'push_branch') || 'push_branch';

    const varChips = [
      ...Object.keys(def.inputs || {}).map(k => `{{inputs.${k}}}`),
      ...(def.steps || []).filter(s => s.id !== step.id).slice(0, 4).map(s => `{{steps.${s.id}.summary}}`),
      '{{task.title}}', '{{task.branch}}', '{{run.storageDir}}', '{{run.round}}', '{{run.lastCheckpointId}}'
    ];

    const danglingHtml = danglingList.length > 0
      ? `<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${danglingList.length} 条悬空出边</div>${danglingList.map((de, idx) =>
          `<div class="wf-dangling-row"><span><code>${esc(de.edgeKind)}</code> 原→<code>${esc(de.originalTarget)}</code></span><div class="action-bar">${!ro && de.suggestedTarget ? `<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${idx}">一键连向 ${esc(de.suggestedTarget)}</button>` : ''}${!ro ? `<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${idx}">忽略</button>` : ''}</div></div>`
        ).join('')}</div>`
      : '';

    const diffFieldsHtml = (kind === 'agent' || kind === 'decision')
      ? `<div class="wf-insp-row" style="margin-top:4px;">${fSelect('自动注入 Diff (includeDiff)', 'wfStepIncludeDiff', fOpt([['', 'none (不注入)'], ['round', 'round (本轮增量)'], ['cumulative', 'cumulative (相对基线累计)']], toSnakeCaseEnum(step.includeDiff)), ro)}${fInput('Diff 上限字节', 'wfStepDiffMaxBytes', step.diffMaxBytes ?? '', ro, { type: 'number', min: 1024, max: 65536, ph: '默认 16384' })}</div>`
      : '';

    let kindHtml = '';
    if (kind === 'agent') {
      const outputs = step.outputs || [];
      kindHtml = `<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div>`
        + `<div class="wf-insp-row" style="margin-top:6px;">${fSelect('Adapter', 'wfStepAdapter', fOpt([['', '继承'], ...adapters.map(a => [a, a] as [string, string])], step.adapter || ''), ro)}${fSelect('Workspace', 'wfStepWorkspace', fOpt([['', '继承'], ['inherit', 'inherit'], ['read_only', 'read_only'], ['isolated', 'isolated']], toSnakeCaseEnum(step.workspace)), ro)}${fSelect('Session', 'wfStepSession', fOpt([['', '继承'], ['reuse', 'reuse'], ['fresh', 'fresh']], toSnakeCaseEnum(step.session)), ro)}</div>`
        + `<div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${renderSkillPickerHtml(step.skills || [], skills, ro, 'step')}</div>`
        + renderKnowledgeFieldsHtml(step.knowledge, ro, 'wfStep')
        + diffFieldsHtml
        + `</div>`
        + `<div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>`
        + (ro ? '' : `<div class="wf-var-chips">${varChips.map(v => `<button type="button" class="wf-var-chip mono" data-insert-var="${esc(v)}">${esc(v)}</button>`).join('')}</div>`)
        + `<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${dis}>${esc(step.prompt || '')}</textarea>`
        + `<div class="wf-insp-row">${fSelect('证据类型', 'wfStepEvidence', fOpt(['', 'none', 'plan', 'review', 'code', 'walkthrough', 'artifact'].map(e => [e, e || '默认']), toSnakeCaseEnum(step.evidenceKind)), ro)}${fSelect('治理桥接', 'wfStepBridge', fOpt(['', 'none', 'submit_plan', 'update_plan', 'record_review', 'record_parent_audit', 'record_lesson'].map(g => [g, g || '无']), toSnakeCaseEnum(step.governanceBridge)), ro)}</div>`
        + `<div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${ro ? '' : '<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`
        + (outputs.map((o, idx) => `<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${idx}" value="${esc(o.path)}" placeholder="plan.md"${dis}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${idx}"${o.required !== false ? ' checked' : ''}${dis}/>必填</label>${ro ? '' : `<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${idx}">✕</button>`}</div>`).join('') || '<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')
        + `</div></div>`
        + `<div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${fSelect('匹配模式', 'wfExitMatch', fOpt([['all', 'all (全部满足)'], ['any', 'any (任一满足)']], (step.exitConditions?.match || 'all').toLowerCase()), ro)}${fInput('最大拒退', 'wfExitMaxRej', step.exitConditions?.maxRejections ?? 3, ro, { type: 'number', min: 1, max: 10 })}</div>${renderChecksBuilderHtml(step.exitConditions?.checks || [], ro, 'exit')}</div>`;
    } else if (kind === 'parallel') {
      const pBranches = step.parallelBranches || [];
      const joinModeVal = toSnakeCaseEnum(step.joinMode || 'all') || 'all';
      kindHtml = `<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${pBranches.length}/6)</span>${!ro && pBranches.length < 6 ? '<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>' : ''}</div>`
        + `<div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${esc(step.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`
        + fSelect('汇合策略 (joinMode)', 'wfParallelJoinMode', fOpt([['all', 'all (等待全部完成)'], ['fail_fast', 'fail_fast (遇失败立即中止其余)']], joinModeVal), ro)
        + `<div class="wf-kv-list" style="margin-top:4px;">`
        + (pBranches.length === 0
            ? '<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>'
            : pBranches.map((pb, idx) => `
              <details class="wf-parallel-branch-editor" ${idx === 0 ? 'open' : ''}>
                <summary>
                  <span class="mono">⑂ ${esc(pb.id || `branch_${idx + 1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(pb.title || '')}</span>
                  ${pb.model ? `<span class="tag">${esc(pb.model)}</span>` : ''}
                  ${ro ? '' : `<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${idx}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${idx}" value="${esc(pb.id)}"${dis}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${idx}" value="${esc(pb.title || '')}" placeholder="独立评审 A"${dis}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${idx}" value="${esc(pb.adapter || '')}" placeholder="继承或 {{inputs.*}}"${dis}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${idx}" value="${esc(pb.model || '')}" placeholder="pro / flash / {{inputs.*}}"${dis}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${idx}" value="${esc(pb.when || '')}" placeholder="可选 inputs.* 表达式"${dis}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${idx}"${dis}>${fOpt([['', '继承/none'], ['none', 'none'], ['round', 'round'], ['cumulative', 'cumulative']], toSnakeCaseEnum(pb.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${idx}" value="${esc(pb.diffMaxBytes != null ? String(pb.diffMaxBytes) : '')}" placeholder="16384"${dis}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${idx}"${dis}>${fOpt(['', 'none', 'plan', 'review', 'code', 'walkthrough', 'artifact'].map(e => [e, e || '默认']), toSnakeCaseEnum(pb.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${idx}"${dis}>${fOpt(['', 'none', 'submit_plan', 'update_plan', 'record_review', 'record_parent_audit', 'record_lesson'].map(g => [g, g || '无']), toSnakeCaseEnum(pb.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${idx}" value="${esc((pb.skills || []).join(', '))}" placeholder="可选"${dis}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${idx}" value="${esc((pb.outputs || []).map(o => o.path).join(', '))}" placeholder="review-a.md"${dis}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${idx}" placeholder="输入该并行分支的独立审阅/分析指令..."${dis}>${esc(pb.prompt || '')}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${renderChecksBuilderHtml(pb.exitConditions?.checks || [], ro, `pb_exit_${idx}`)}
                  </div>
                </div>
              </details>
            `).join(''))
        + `</div></div>`;
    } else if (kind === 'approval') {
      kindHtml = `<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${dis}>${esc(step.prompt || '')}</textarea></label>${fInput('关联产物路径（逗号分隔）', 'wfStepArtifacts', (step.artifactPaths || []).join(', '), ro, { cls: 'mono', ph: 'plan.md, review.md' })}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${step.requireNoteOnReject ? ' checked' : ''}${dis}/>驳回时必须填写原因说明</label></div>`;
    } else if (kind === 'verify') {
      const checks = step.checks?.length ? step.checks : (step.check?.checks || []);
      const cpOpts: Array<[string, string]> = [['', '— 选择预设 —'], ...checkPresets.map(cp => [cp.name, cp.description ? `${cp.name} · ${cp.description}` : cp.name] as [string, string])];
      if (step.checkPreset && !checkPresets.some(c => c.name === step.checkPreset)) cpOpts.push([step.checkPreset, step.checkPreset]);
      kindHtml = `<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>`
        + fSelect('验证模式 (mode)', 'wfVerifyMode', fOpt([['test_queue', 'test_queue (托管测试队列)'], ['check_preset', 'check_preset (受信任预设)'], ['check', 'check (确定性门禁)'], ['command', 'command (自定义命令 · 需授信)']], verifyMode), ro)
        + (verifyMode === 'command' ? '<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>' : '')
        + (verifyMode === 'test_queue' ? `<div class="wf-insp-row">${fSelect('VerifyPreset', 'wfStepVerifyPreset', fOpt([['', '默认'], ...verifyPresets.map(p => [p, p] as [string, string])], step.verifyPreset || ''), ro)}${fInput('Filter', 'wfStepFilter', step.filter || '', ro, { cls: 'mono' })}</div>` : '')
        + (verifyMode === 'check_preset' ? fSelect('CheckPreset', 'wfStepCheckPreset', fOpt(cpOpts, step.checkPreset || ''), ro) : '')
        + (verifyMode === 'check' ? `${fSelect('匹配模式', 'wfVerifyMatch', fOpt([['all', 'all'], ['any', 'any']], (step.match || step.check?.match || 'all').toLowerCase()), ro)}${renderChecksBuilderHtml(checks, ro, 'verify')}` : '')
        + (verifyMode === 'command' ? `${fInput('命令 (command)', 'wfStepCommand', step.command || '', ro, { cls: 'mono' })}<div class="wf-insp-row">${fInput('工作目录', 'wfStepWorkDir', step.workingDirectory || '', ro, { cls: 'mono' })}${fInput('超时(秒)', 'wfStepTimeout', step.timeoutSeconds ?? 300, ro, { type: 'number', min: 5, max: 3600 })}</div>` : '')
        + `</div>`;
    } else if (kind === 'decision') {
      const branches = step.branches || [];
      kindHtml = `<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${ro ? '' : '<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div>`
        + `<label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${dis}>${esc(step.prompt || '')}</textarea></label>`
        + diffFieldsHtml
        + `<div class="wf-kv-list">`
        + (branches.map((b, idx) => `<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${idx}" value="${esc(b.name)}" placeholder="分支名"${dis}/><select data-br-field="role" data-br-idx="${idx}"${dis}>${fOpt([['pass', 'pass'], ['fail', 'fail'], ['escalate', 'escalate']], (b.role || 'pass').toLowerCase())}</select>${ro ? '' : `<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${idx}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${idx}"${dis}>${renderTargetOptions(def, b.target, step.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${idx}"${(b.countsTowardLoop ?? b.role?.toLowerCase() === 'fail') ? ' checked' : ''}${dis}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${idx}"${b.startsNewRound ? ' checked' : ''}${dis}/>开启新轮次 (startsNewRound)</label></div></div>`).join('') || '<div class="text-faint" style="font-size:11px;">暂无分支</div>')
        + `</div></div>`;
    } else if (kind === 'publish') {
      kindHtml = `<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${fSelect('发布模式', 'wfPublishMode', fOpt([['push_branch', 'push_branch (推任务分支)'], ['merge_branch', 'merge_branch (合入目标分支并推)']], publishMode), ro)}<div class="wf-insp-row">${fInput('目标分支', 'wfStepTargetBranch', step.targetBranch || '', ro, { cls: 'mono', ph: 'dev / {{inputs.stageBranch}}' })}${fInput('远端分支', 'wfStepRemoteBranch', step.remoteBranch || '', ro, { cls: 'mono' })}</div></div>`;
    } else if (kind === 'deliver') {
      kindHtml = `<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${fSelect('交付模式', 'wfDeliverMode', fOpt([['auto', 'auto'], ['merge_queue', 'merge_queue'], ['branch_only', 'branch_only'], ['complete', 'complete']], deliverMode), ro)}<div class="wf-insp-row">${fInput('目标分支', 'wfStepTargetBranch', step.targetBranch || '', ro, { cls: 'mono', ph: '默认主干' })}${fInput('Walkthrough', 'wfStepWalkthrough', step.walkthroughPath || '', ro, { cls: 'mono' })}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${step.pushBranch ? ' checked' : ''}${dis}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${dis}>${esc(step.summaryTemplate || '')}</textarea></label></div>`;
    } else if (kind === 'subflow') {
      const sfOpts: Array<[string, string]> = [['', '— 选择子流程 —'], ...subflows.map(sf => [sf.canonicalRef, `${sf.name || sf.bareId} (${sf.canonicalRef})`] as [string, string])];
      if (step.uses && !subflows.some(sf => sf.canonicalRef === step.uses || sf.bareId === step.uses)) sfOpts.push([step.uses, step.uses]);
      const exitsMap = Object.entries(step.exits || {});
      kindHtml = `<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${fSelect('引用子流程 (uses)', 'wfStepUses', fOpt(sfOpts, step.uses || ''), ro)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${ro ? '' : '<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${exitsMap.map(([exName, target]) => `<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${esc(exName)}" value="${esc(exName)}" style="max-width:96px;"${dis}/><select data-sf-exit="${esc(exName)}"${dis}>${renderTargetOptions(def, target, step.id)}</select>${ro ? '' : `<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${esc(exName)}">✕</button>`}</div>`).join('') || '<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`;
    }

    const checkpointLockHtml = kind !== 'subflow'
      ? `<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div>`
        + `<div class="wf-insp-row">${fSelect('检查点 (checkpoint)', 'wfStepCheckpoint', fOpt([['', 'none (不保存)'], ['before', 'before (步前)'], ['after', 'after (步后)'], ['both', 'both (步前后)']], toSnakeCaseEnum(step.checkpoint)), ro)}${fInput('检查点标签', 'wfStepCheckpointLabel', step.checkpointLabel || '', ro, { cls: 'mono', ph: '可选，如 round-{{run.round}}' })}</div>`
        + fInput('宿主互斥资源锁 (resourceLock)', 'wfStepResourceLock', step.resourceLock || '', ro, { cls: 'mono', ph: '如 gpu-0 或 {{inputs.benchLock}}' })
        + `</div>`
      : '';

    let routeHtml = '';
    if (kind === 'agent' || kind === 'parallel') routeHtml = fSelect('下一步 (next)', '', renderTargetOptions(def, step.next, step.id), ro, 'data-edge-field="next"');
    else if (kind === 'approval') routeHtml = `<div class="wf-insp-row">${fSelect('批准 (onApprove)', '', renderTargetOptions(def, step.onApprove, step.id), ro, 'data-edge-field="onApprove"')}${fSelect('驳回 (onReject)', '', renderTargetOptions(def, step.onReject, step.id), ro, 'data-edge-field="onReject"')}</div>`;
    else if (kind === 'verify' || kind === 'publish') routeHtml = `<div class="wf-insp-row">${fSelect('通过 (onPass)', '', renderTargetOptions(def, step.onPass, step.id), ro, 'data-edge-field="onPass"')}${fSelect('失败 (onFail)', '', renderTargetOptions(def, step.onFail, step.id), ro, 'data-edge-field="onFail"')}</div>`;
    else if (kind === 'deliver') routeHtml = fSelect('合入失败 (onMergeFail)', '', renderTargetOptions(def, step.onMergeFail, step.id), ro, 'data-edge-field="onMergeFail"');

    hostEl.innerHTML = `<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(step.title || step.id)}</strong><span class="tag">${esc(kind)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${ro ? '' : '<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${ctx.onCloseSheet ? '<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>' : ''}</div></div>`
      + `<div class="wf-insp-body">${danglingHtml}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div>`
      + `<div class="wf-insp-row">${fInput('步骤 ID（级联重命名）', 'wfStepId', step.id, ro, { cls: 'mono' })}${fSelect('类型', 'wfStepKind', fOpt(['agent', 'parallel', 'approval', 'verify', 'decision', 'publish', 'deliver', 'subflow'].map(k => [k, k]), kind), ro)}</div>`
      + `<div class="wf-insp-row">${fInput('显示标题', 'wfStepTitle', step.title || '', ro, { ph: '步骤标题' })}${fInput('条件跳过 (when)', 'wfStepWhen', step.when || '', ro, { cls: 'mono', ph: "inputs.skip != 'true'" })}</div></div>`
      + kindHtml
      + checkpointLockHtml
      + `<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${routeHtml}<div class="wf-insp-row" style="margin-top:4px;">${fInput('最大循环', 'wfStepMaxIter', step.maxIterations ?? '', ro, { type: 'number', min: 1, max: 50, ph: '无限制' })}${fSelect('超限逃逸', '', renderTargetOptions(def, step.onMaxIterations, step.id), ro, 'data-edge-field="onMaxIterations"')}</div></div></div>`;

    hostEl.querySelector('#wfStepCopyBtn')?.addEventListener('click', () => ctx.onCopySelection());
    hostEl.querySelector('#wfStepDelBtn')?.addEventListener('click', () => ctx.onDeleteSelection());
    hostEl.querySelector('#wfInspBackBtn')?.addEventListener('click', () => ctx.onCloseSheet?.());

    hostEl.querySelectorAll<HTMLButtonElement>('[data-dangling-connect]').forEach(btn => {
      btn.onclick = () => {
        const info = danglingList[Number(btn.dataset.danglingConnect)];
        if (info?.suggestedTarget) ctx.onResolveDangling(step.id, info, info.suggestedTarget);
      };
    });
    hostEl.querySelectorAll<HTMLButtonElement>('[data-dangling-dismiss]').forEach(btn => {
      btn.onclick = () => ctx.onDismissDangling(step.id, Number(btn.dataset.danglingDismiss));
    });

    if (kind === 'agent') {
      mountModelControls(hostEl.querySelector('#wfStepTierHost'), hostEl.querySelector('#wfStepModelHost'), step.adapter || def.defaults?.adapter || '', step.model || '', ctx, (model) => {
        ctx.onMutate(d => { const st = d.steps.find(s => s.id === step.id); if (st) st.model = model; });
      });
    }
    if (ro) return;

    const updateStep = (fn: (st: WorkflowStepDefinition) => void) => {
      ctx.onMutate(d => { const st = d.steps.find(s => s.id === step.id); if (st) fn(st); });
    };

    const stepIdInput = hostEl.querySelector<HTMLInputElement>('#wfStepId');
    if (stepIdInput) {
      stepIdInput.onchange = () => {
        const nextId = stepIdInput.value.trim();
        if (!nextId || nextId === step.id) return;
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(nextId)) {
          showToast('步骤 ID 仅支持字母、数字、下划线和短横线');
          stepIdInput.value = step.id;
          return;
        }
        if (def.steps.some(s => s.id === nextId)) {
          showToast(`步骤 ID '${nextId}' 已存在`);
          stepIdInput.value = step.id;
          return;
        }
        ctx.onMutate(d => {
          const renamed = renameStepIdCascade(d, step.id, nextId);
          d.entry = renamed.entry;
          d.budgets = renamed.budgets;
          d.steps = renamed.steps;
        });
        ctx.onSelectSteps([nextId]);
      };
    }

    const bindStepVal = (id: string, fn: (st: WorkflowStepDefinition, val: string) => void) => {
      const el = hostEl.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`#${id}`);
      if (el) el.onchange = () => updateStep(st => fn(st, el.value));
    };
    bindStepVal('wfStepKind', (st, v) => {
      st.kind = v;
      st.mode = undefined;
      st.verifyMode = undefined;
      st.deliverMode = undefined;
      st.publishMode = undefined;
      if (v === 'verify') st.mode = 'test_queue';
      else if (v === 'deliver') st.mode = 'auto';
      else if (v === 'publish') st.mode = 'push_branch';
      else if (v === 'parallel') {
        st.joinMode = st.joinMode || 'all';
        if (!st.parallelBranches || st.parallelBranches.length === 0) {
          st.parallelBranches = [
            { id: 'reviewer_a', title: '独立评审 A', workspace: 'read_only', session: 'fresh', prompt: '请独立审查当前变更。' },
            { id: 'reviewer_b', title: '独立评审 B', workspace: 'read_only', session: 'fresh', prompt: '请从独立视角审查当前变更。' }
          ];
        }
      }
    });
    bindStepVal('wfStepTitle', (st, v) => { st.title = v.trim() || undefined; });
    bindStepVal('wfStepWhen', (st, v) => { st.when = v.trim() || undefined; });
    bindStepVal('wfStepAdapter', (st, v) => { st.adapter = v || undefined; });
    bindStepVal('wfStepWorkspace', (st, v) => { st.workspace = v || undefined; });
    bindStepVal('wfStepSession', (st, v) => { st.session = v || undefined; });
    bindStepVal('wfStepPrompt', (st, v) => { st.prompt = v || undefined; });
    bindStepVal('wfStepEvidence', (st, v) => { st.evidenceKind = v || undefined; });
    bindStepVal('wfStepBridge', (st, v) => { st.governanceBridge = v || undefined; });
    bindStepVal('wfStepCheckpoint', (st, v) => { st.checkpoint = v || undefined; });
    bindStepVal('wfStepCheckpointLabel', (st, v) => { st.checkpointLabel = v.trim() || undefined; });
    bindStepVal('wfStepIncludeDiff', (st, v) => { st.includeDiff = v || undefined; });
    bindStepVal('wfStepDiffMaxBytes', (st, v) => {
      const n = v.trim() === '' ? undefined : Number(v);
      st.diffMaxBytes = n !== undefined && Number.isFinite(n) && n >= 1024 ? Math.floor(n) : undefined;
    });
    bindStepVal('wfStepResourceLock', (st, v) => { st.resourceLock = v.trim() || undefined; });
    bindStepVal('wfParallelJoinMode', (st, v) => { st.joinMode = v || 'all'; });
    bindStepVal('wfStepArtifacts', (st, v) => { st.artifactPaths = v.split(',').map(s => s.trim()).filter(Boolean); });
    bindStepVal('wfVerifyMode', (st, v) => { st.mode = v; st.verifyMode = undefined; });
    bindStepVal('wfStepVerifyPreset', (st, v) => { st.verifyPreset = v || undefined; });
    bindStepVal('wfStepFilter', (st, v) => { st.filter = v.trim() || undefined; });
    bindStepVal('wfStepCheckPreset', (st, v) => { st.checkPreset = v || undefined; });
    bindStepVal('wfVerifyMatch', (st, v) => { st.match = v; });
    bindStepVal('wfStepCommand', (st, v) => { st.command = v.trim() || undefined; });
    bindStepVal('wfStepWorkDir', (st, v) => { st.workingDirectory = v.trim() || undefined; });
    bindStepVal('wfStepTimeout', (st, v) => { st.timeoutSeconds = Number(v) || undefined; });
    bindStepVal('wfPublishMode', (st, v) => { st.mode = v; st.publishMode = undefined; });
    bindStepVal('wfDeliverMode', (st, v) => { st.mode = v; st.deliverMode = undefined; });
    bindStepVal('wfStepTargetBranch', (st, v) => { st.targetBranch = v.trim() || undefined; });
    bindStepVal('wfStepRemoteBranch', (st, v) => { st.remoteBranch = v.trim() || undefined; });
    bindStepVal('wfStepWalkthrough', (st, v) => { st.walkthroughPath = v.trim() || undefined; });
    bindStepVal('wfStepSummaryTpl', (st, v) => { st.summaryTemplate = v || undefined; });
    bindStepVal('wfStepUses', (st, v) => { st.uses = v || undefined; });
    bindStepVal('wfStepMaxIter', (st, v) => { const n = Number(v); st.maxIterations = Number.isFinite(n) && n >= 1 ? n : undefined; });
    bindStepVal('wfExitMatch', (st, v) => { st.exitConditions = { ...(st.exitConditions || {}), match: v }; });
    bindStepVal('wfExitMaxRej', (st, v) => { st.exitConditions = { ...(st.exitConditions || {}), maxRejections: Number(v) || 3 }; });

    hostEl.querySelector<HTMLInputElement>('#wfStepReqNote')?.addEventListener('change', (ev) => updateStep(st => { st.requireNoteOnReject = (ev.target as HTMLInputElement).checked; }));
    hostEl.querySelector<HTMLInputElement>('#wfStepPushBranch')?.addEventListener('change', (ev) => updateStep(st => { st.pushBranch = (ev.target as HTMLInputElement).checked; }));

    hostEl.querySelectorAll<HTMLButtonElement>('[data-insert-var]').forEach(btn => {
      btn.onclick = () => {
        const ta = hostEl.querySelector<HTMLTextAreaElement>('#wfStepPrompt');
        const tok = btn.dataset.insertVar || '';
        if (!ta || !tok) return;
        const s = ta.selectionStart ?? ta.value.length;
        const e = ta.selectionEnd ?? ta.value.length;
        ta.value = ta.value.slice(0, s) + tok + ta.value.slice(e);
        ta.focus();
        ta.setSelectionRange(s + tok.length, s + tok.length);
        updateStep(st => { st.prompt = ta.value; });
      };
    });

    const addStepSkill = (val: string) => {
      const trimmed = val.trim();
      if (!trimmed) return;
      updateStep(st => {
        const cur = [...(st.skills || [])];
        if (!cur.includes(trimmed) && cur.length < 8) cur.push(trimmed);
        st.skills = cur;
      });
    };
    hostEl.querySelector<HTMLSelectElement>('[data-add-skill="step"]')?.addEventListener('change', (ev) => {
      addStepSkill((ev.target as HTMLSelectElement).value);
    });
    hostEl.querySelector<HTMLButtonElement>('[data-add-custom-skill-btn="step"]')?.addEventListener('click', () => {
      const inp = hostEl.querySelector<HTMLInputElement>('[data-add-custom-skill-input="step"]');
      if (inp?.value.trim()) addStepSkill(inp.value);
    });
    hostEl.querySelectorAll<HTMLButtonElement>('[data-rm-skill][data-skill-prefix="step"]').forEach(btn => {
      btn.onclick = () => updateStep(st => { st.skills = (st.skills || []).filter(x => x !== btn.dataset.rmSkill); });
    });

    if (kind === 'agent') {
      bindKnowledgeControls(
        'wfStep',
        d => d.steps.find(s => s.id === step.id)?.knowledge,
        (d, next) => { const st = d.steps.find(s => s.id === step.id); if (st) st.knowledge = next; },
        ctx
      );
    }

    if (kind === 'parallel') {
      hostEl.querySelector('#wfAddParallelBranchBtn')?.addEventListener('click', () => updateStep(st => {
        const list = [...(st.parallelBranches || [])];
        if (list.length >= 6) return;
        let idx = list.length + 1;
        while (list.some(b => b.id === `branch_${idx}`)) idx++;
        list.push({
          id: `branch_${idx}`,
          title: `并行分支 ${idx}`,
          workspace: 'read_only',
          session: 'fresh',
          prompt: '请独立完成分析并汇报结果。'
        });
        st.parallelBranches = list;
      }));
      hostEl.querySelectorAll<HTMLButtonElement>('[data-pb-rm]').forEach(btn => {
        btn.onclick = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          const idx = Number(btn.dataset.pbRm);
          updateStep(st => {
            st.parallelBranches = (st.parallelBranches || []).filter((_, i) => i !== idx);
          });
        };
      });
      hostEl.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[data-pb-field]').forEach(el => {
        el.onchange = () => {
          const idx = Number(el.dataset.pbIdx);
          const field = el.dataset.pbField!;
          const raw = el.value;
          updateStep(st => {
            const list = [...(st.parallelBranches || [])];
            const pb: WorkflowParallelBranchDefinition | undefined = list[idx];
            if (!pb) return;
            if (field === 'id') {
              const clean = raw.trim();
              if (!clean || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(clean)) {
                showToast('分支 ID 仅支持字母、数字、下划线和短横线');
                el.value = pb.id;
                return;
              }
              if (list.some((other, oi) => oi !== idx && other.id === clean)) {
                showToast(`并行分支 ID '${clean}' 已存在`);
                el.value = pb.id;
                return;
              }
              pb.id = clean;
            } else if (field === 'diffMaxBytes') {
              const n = raw.trim() === '' ? undefined : Number(raw);
              pb.diffMaxBytes = n !== undefined && Number.isFinite(n) && n >= 1024 ? Math.floor(n) : undefined;
            } else if (field === 'skills') {
              pb.skills = raw.split(',').map(s => s.trim()).filter(Boolean).slice(0, 8);
            } else if (field === 'outputs') {
              pb.outputs = raw.split(',').map(s => s.trim()).filter(Boolean).map(p => ({ path: p, required: true }));
            } else if (field === 'prompt') {
              pb.prompt = raw || undefined;
            } else {
              (pb as unknown as Record<string, unknown>)[field] = raw.trim() || undefined;
            }
            st.parallelBranches = list;
          });
        };
      });
      (step.parallelBranches || []).forEach((_, idx) => {
        bindChecksBuilder(
          hostEl,
          `pb_exit_${idx}`,
          d => d.steps.find(s => s.id === step.id)?.parallelBranches?.[idx]?.exitConditions?.checks || [],
          (d, next) => {
            const pb = d.steps.find(s => s.id === step.id)?.parallelBranches?.[idx];
            if (pb) pb.exitConditions = next.length > 0 ? { ...(pb.exitConditions || {}), checks: next } : undefined;
          },
          ctx
        );
      });
    }

    hostEl.querySelector('#wfAddOutputBtn')?.addEventListener('click', () => updateStep(st => { st.outputs = [...(st.outputs || []), { path: 'artifact.md', required: true }]; }));
    hostEl.querySelectorAll<HTMLInputElement>('[data-out-path]').forEach(el => { el.onchange = () => updateStep(st => { if (st.outputs?.[Number(el.dataset.outPath)]) st.outputs[Number(el.dataset.outPath)].path = el.value.trim(); }); });
    hostEl.querySelectorAll<HTMLInputElement>('[data-out-req]').forEach(el => { el.onchange = () => updateStep(st => { if (st.outputs?.[Number(el.dataset.outReq)]) st.outputs[Number(el.dataset.outReq)].required = el.checked; }); });
    hostEl.querySelectorAll<HTMLButtonElement>('[data-out-rm]').forEach(btn => { btn.onclick = () => updateStep(st => { st.outputs = (st.outputs || []).filter((_, i) => i !== Number(btn.dataset.outRm)); }); });

    bindChecksBuilder(hostEl, 'exit', d => d.steps.find(s => s.id === step.id)?.exitConditions?.checks || [], (d, next) => {
      const st = d.steps.find(s => s.id === step.id);
      if (st) st.exitConditions = next.length > 0 ? { ...(st.exitConditions || {}), checks: next } : undefined;
    }, ctx);
    bindChecksBuilder(hostEl, 'verify', d => { const st = d.steps.find(s => s.id === step.id); return st?.checks?.length ? st.checks : (st?.check?.checks || []); }, (d, next) => {
      const st = d.steps.find(s => s.id === step.id);
      if (st) { st.checks = next; st.check = undefined; }
    }, ctx);

    hostEl.querySelector('#wfAddBranchBtn')?.addEventListener('click', () => updateStep(st => {
      st.branches = [...(st.branches || []), { name: `branch_${(st.branches?.length || 0) + 1}`, target: '', role: 'pass' }];
    }));
    hostEl.querySelectorAll<HTMLButtonElement>('[data-br-rm]').forEach(btn => { btn.onclick = () => updateStep(st => { st.branches = (st.branches || []).filter((_, i) => i !== Number(btn.dataset.brRm)); }); });
    hostEl.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-br-field]').forEach(el => {
      el.onchange = () => updateStep(st => {
        const br = st.branches?.[Number(el.dataset.brIdx)];
        if (!br) return;
        const f = el.dataset.brField!;
        if (f === 'countsTowardLoop') br.countsTowardLoop = (el as HTMLInputElement).checked;
        else if (f === 'startsNewRound') br.startsNewRound = (el as HTMLInputElement).checked || undefined;
        else if (f === 'name') br.name = el.value.trim();
        else if (f === 'role') br.role = el.value;
        else if (f === 'target') br.target = el.value;
      });
    });

    hostEl.querySelector('#wfAddSfExitBtn')?.addEventListener('click', () => updateStep(st => {
      st.exits = { ...(st.exits || {}) };
      let idx = Object.keys(st.exits).length + 1;
      let name = idx === 1 ? 'done' : `exit_${idx}`;
      while (st.exits[name] !== undefined) { idx++; name = `exit_${idx}`; }
      st.exits[name] = '';
    }));
    hostEl.querySelectorAll<HTMLInputElement>('[data-sf-exit-rename]').forEach(el => {
      el.onchange = () => {
        const oldName = el.dataset.sfExitRename!;
        const nextName = el.value.trim();
        if (!nextName || nextName === oldName) {
          el.value = oldName;
          return;
        }
        if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(nextName)) {
          showToast('出口名仅支持字母、数字、下划线和短横线');
          el.value = oldName;
          return;
        }
        if (step.exits && step.exits[nextName] !== undefined) {
          showToast(`出口 '${nextName}' 已存在`);
          el.value = oldName;
          return;
        }
        updateStep(st => {
          if (!st.exits || st.exits[oldName] === undefined) return;
          const nextExits: Record<string, string> = {};
          for (const [k, v] of Object.entries(st.exits)) {
            nextExits[k === oldName ? nextName : k] = v;
          }
          st.exits = nextExits;
        });
      };
    });
    hostEl.querySelectorAll<HTMLSelectElement>('[data-sf-exit]').forEach(el => { el.onchange = () => updateStep(st => { st.exits = { ...(st.exits || {}), [el.dataset.sfExit!]: el.value }; }); });
    hostEl.querySelectorAll<HTMLButtonElement>('[data-sf-exit-rm]').forEach(btn => { btn.onclick = () => updateStep(st => { if (st.exits) delete st.exits[btn.dataset.sfExitRm!]; }); });

    hostEl.querySelectorAll<HTMLSelectElement>('[data-edge-field]').forEach(sel => {
      sel.onchange = () => updateStep(st => { (st as unknown as Record<string, unknown>)[sel.dataset.edgeField!] = sel.value || undefined; });
    });
  };

  const renderMultiSelection = (ctx: WorkflowInspectorContext) => {
    const { def, selectedStepIds, readOnly: ro, skills } = ctx;
    const selectedSet = new Set(selectedStepIds);
    const selectedSteps = (def.steps || []).filter(s => selectedSet.has(s.id));
    const agentCount = selectedSteps.filter(s => normalizeStepKind(s.kind) === 'agent').length;

    hostEl.innerHTML = `<div class="wf-insp-head"><strong>已多选 ${selectedSteps.length} 个节点</strong>${ctx.onCloseSheet ? '<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>' : ''}</div>`
      + `<div class="wf-insp-body"><div class="wf-skill-chips">${selectedSteps.map(s => `<span class="tag mono">${esc(s.id)}</span>`).join('')}</div>`
      + `<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${selectedSteps.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${ro ? '' : '<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`
      + (!ro && agentCount > 0 ? `<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${agentCount} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${skills.map(s => `<option value="${esc(s.canonicalRef)}">[${esc(s.layer)}] ${esc(s.name || s.bareId)}</option>`).join('')}</select></div>` : '')
      + `</div>`;

    hostEl.querySelector('#wfInspBackBtn')?.addEventListener('click', () => ctx.onCloseSheet?.());
    hostEl.querySelector('#wfMultiCopyBtn')?.addEventListener('click', () => ctx.onCopySelection());
    hostEl.querySelector('#wfMultiSubflowBtn')?.addEventListener('click', () => ctx.onSaveAsSubflow());
    hostEl.querySelector('#wfMultiDelBtn')?.addEventListener('click', () => ctx.onDeleteSelection());

    hostEl.querySelectorAll<HTMLButtonElement>('[data-batch-tier]').forEach(btn => {
      btn.onclick = () => {
        const tier = btn.dataset.batchTier || undefined;
        ctx.onMutate(d => { for (const s of d.steps) if (selectedSet.has(s.id) && normalizeStepKind(s.kind) === 'agent') s.model = tier; });
        showToast(`已批量设置 ${agentCount} 个节点模型档位`);
      };
    });
    hostEl.querySelector<HTMLSelectElement>('#wfBatchAddSkill')?.addEventListener('change', (ev) => {
      const ref = (ev.target as HTMLSelectElement).value;
      if (!ref) return;
      ctx.onMutate(d => {
        for (const s of d.steps) {
          if (selectedSet.has(s.id) && normalizeStepKind(s.kind) === 'agent') {
            const cur = [...(s.skills || [])];
            if (!cur.includes(ref) && cur.length < 8) cur.push(ref);
            s.skills = cur;
          }
        }
      });
      showToast(`已向 ${agentCount} 个节点追加 Skill`);
    });
  };

  return {
    render(ctx) {
      cleanupSelectors();
      if (ctx.selectedStepIds.length > 1) renderMultiSelection(ctx);
      else if (ctx.selectedStepIds.length === 1) {
        const step = (ctx.def.steps || []).find(s => s.id === ctx.selectedStepIds[0]);
        if (step) renderSingleStep(ctx, step);
        else renderWorkflowLevel(ctx);
      } else renderWorkflowLevel(ctx);
    },
    destroy() { cleanupSelectors(); }
  };
}
