import type { BoardTransport } from '../transport';
import type {
  WorkflowAnalyticsPayload,
  WorkflowInputSpec,
  WorkflowLibrarySummary,
  WorkflowRoundAnalyticsItem
} from '../types';
import { esc, formatDuration } from '../utils';

function stripYamlQuotes(raw: string): string {
  const s = raw.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function stripInlineYamlComment(raw: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble && (i === 0 || /\s/.test(raw[i - 1]))) {
      return raw.slice(0, i).trim();
    }
  }
  return raw.trim();
}

/**
 * 从工作流 YAML 文本中解析顶层 `inputs:` 定义，供建单/编辑弹窗动态渲染输入表单。
 */
export function parseWorkflowInputsFromYaml(yamlContent?: string | null): WorkflowInputSpec[] {
  if (!yamlContent) return [];
  const lines = yamlContent.replace(/\r\n/g, '\n').split('\n');
  const result: WorkflowInputSpec[] = [];

  let inInputsBlock = false;
  let inputsIndent = -1;
  let currentIndent = -1;
  let current: WorkflowInputSpec | null = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const indent = rawLine.length - rawLine.trimStart().length;

    if (!inInputsBlock) {
      if (indent === 0 && /^inputs\s*:\s*(#.*)?$/.test(trimmed)) {
        inInputsBlock = true;
        inputsIndent = indent;
      }
      continue;
    }

    if (indent <= inputsIndent) {
      break;
    }

    const cleanLine = stripInlineYamlComment(trimmed);
    const kvIdx = cleanLine.indexOf(':');
    if (kvIdx <= 0) continue;
    const key = cleanLine.slice(0, kvIdx).trim();
    const val = cleanLine.slice(kvIdx + 1).trim();

    if (current === null || indent <= currentIndent) {
      if (current) result.push(current);
      currentIndent = indent;
      current = {
        name: stripYamlQuotes(key),
        type: 'string',
        required: false,
        defaultValue: val ? stripYamlQuotes(val) : undefined
      };
    } else if (current) {
      if (key === 'type' && val) current.type = stripYamlQuotes(val);
      else if (key === 'required') current.required = val.toLowerCase() === 'true';
      else if (key === 'default' && val !== 'null' && val !== '~') current.defaultValue = stripYamlQuotes(val);
      else if (key === 'description' && val) current.description = stripYamlQuotes(val);
    }
  }

  if (current) result.push(current);
  return result;
}

export function formatWorkflowOptionLabel(w: WorkflowLibrarySummary): string {
  const layerTag = w.layer === 'Builtin' ? '内置' : w.layer === 'Repo' ? '仓库' : '全局';
  const title = w.name && w.name !== w.bareId ? `${w.name} (${w.canonicalRef})` : w.canonicalRef;
  return `[${layerTag}] ${title}`;
}

export function formatShortWorkflowRef(workflowId?: string | null): string {
  if (!workflowId) return '';
  return workflowId.replace(/^(builtin|global|repo):/i, '');
}

export function renderWorkflowOptionsHtml(
  workflows: WorkflowLibrarySummary[],
  selectedWorkflowId?: string | null,
  emptyLabel = '— 请选择工作流模板 —'
): string {
  const filtered = workflows.filter(w => !w.kind || w.kind === 'Workflow');
  const list = filtered.length > 0 ? filtered : workflows;
  const options: string[] = [`<option value="">${esc(emptyLabel)}</option>`];
  const hasSelected = Boolean(selectedWorkflowId && list.some(w => w.canonicalRef === selectedWorkflowId));
  if (selectedWorkflowId && !hasSelected) {
    options.push(`<option value="${esc(selectedWorkflowId)}">${esc(selectedWorkflowId)} (已配置)</option>`);
  }
  for (const w of list) {
    options.push(`<option value="${esc(w.canonicalRef)}">${esc(formatWorkflowOptionLabel(w))}</option>`);
  }
  return options.join('');
}

export function renderDynamicWorkflowInputsHtml(
  specs: WorkflowInputSpec[],
  values: Record<string, string>,
  disabled: boolean,
  prefix: string
): string {
  if (specs.length === 0) {
    return '<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>';
  }

  const rows = specs.map((spec) => {
    const val = values[spec.name] ?? spec.defaultValue ?? '';
    const reqMark = spec.required ? ' <span style="color:var(--err);">*</span>' : '';
    const desc = spec.description ? `<span class="text-faint" style="font-size:11px;">${esc(spec.description)}</span>` : '';
    const inputId = `${prefix}_wfInput_${spec.name.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
    return `
      <label class="field">
        <span>${esc(spec.name)}${reqMark} <code class="text-faint">(${esc(spec.type || 'string')})</code></span>
        <input id="${esc(inputId)}" type="text" data-wf-input="${esc(spec.name)}" value="${esc(val)}" placeholder="${esc(spec.defaultValue ?? `输入 ${spec.name}`)}" ${disabled ? 'disabled' : ''} />
        ${desc}
      </label>
    `;
  }).join('');

  return `<div class="wf-inputs-grid">${rows}</div>`;
}

export function collectWorkflowInputValues(container: HTMLElement): Record<string, string> {
  const result: Record<string, string> = {};
  container.querySelectorAll<HTMLInputElement>('[data-wf-input]').forEach(input => {
    const key = input.dataset.wfInput;
    if (key) {
      result[key] = input.value;
    }
  });
  return result;
}

export function normalizeWorkflowInputsForSubmit(values: Record<string, string>): Record<string, string> | undefined {
  const normalized: Record<string, string> = {};
  for (const [k, v] of Object.entries(values)) {
    const key = k.trim();
    if (!key) continue;
    if (v !== '') {
      normalized[key] = v;
    }
  }
  return Object.keys(normalized).length > 0 ? normalized : undefined;
}

const workflowListCache = new Map<string, WorkflowLibrarySummary[]>();
const workflowInputsCache = new Map<string, WorkflowInputSpec[]>();

export function invalidateWorkflowCatalogCache(): void {
  workflowListCache.clear();
  workflowInputsCache.clear();
}

export function getWorkflowRunStatusMeta(status?: string | null): { cls: string; label: string } {
  switch (status) {
    case 'Completed':
      return { cls: 'tag-hash', label: '已完成' };
    case 'WaitingApproval':
      return { cls: 'tag-warn', label: '待人工审批' };
    case 'WaitingVerify':
      return { cls: 'tag-wf', label: '等待验证' };
    case 'WaitingMerge':
      return { cls: 'tag-wf', label: '等待合入' };
    case 'Running':
      return { cls: 'tag-wf', label: '运行中' };
    case 'Failed':
    case 'Escalated':
      return { cls: 'tag-err', label: status === 'Escalated' ? '已升级' : '失败' };
    case 'Cancelled':
      return { cls: '', label: '已取消' };
    default:
      return { cls: '', label: status || '未知' };
  }
}

export function getWorkflowStepStatusMeta(status?: string | null): { cls: string; icon: string; label: string } {
  switch (status) {
    case 'Completed':
    case 'Done':
      return { cls: 'is-done', icon: '✓', label: '已完成' };
    case 'Running':
      return { cls: 'is-running', icon: '●', label: '执行中' };
    case 'WaitingVerify':
      return { cls: 'is-running', icon: '🧪', label: '验证中' };
    case 'WaitingMerge':
      return { cls: 'is-running', icon: '🔀', label: '合入中' };
    case 'WaitingApproval':
      return { cls: 'is-approval', icon: '⏳', label: '待审批' };
    case 'Skipped':
      return { cls: 'is-cancelled', icon: '↷', label: '已跳过' };
    case 'Failed':
    case 'Escalated':
      return { cls: 'is-failed', icon: '✕', label: status === 'Escalated' ? '升级中断' : '失败' };
    case 'Cancelled':
      return { cls: 'is-cancelled', icon: '⊘', label: '已中止' };
    default:
      return { cls: 'is-pending', icon: '○', label: '待执行' };
  }
}

export async function loadWorkflowCatalog(
  transport: BoardTransport,
  repoId: string | null | undefined,
  forceRefresh = false
): Promise<WorkflowLibrarySummary[]> {
  const cacheKey = repoId ?? '__global__';
  if (!forceRefresh) {
    const cached = workflowListCache.get(cacheKey);
    if (cached) {
      return cached;
    }
  }
  const res = await transport.listWorkflows({ kind: 'workflow' });
  const items = Array.isArray(res?.workflows) ? res.workflows : [];
  workflowListCache.set(cacheKey, items);
  return items;
}

export async function loadWorkflowInputs(
  transport: BoardTransport,
  workflowId: string,
  forceRefresh = false
): Promise<WorkflowInputSpec[]> {
  if (!workflowId) return [];
  const cached = !forceRefresh ? workflowInputsCache.get(workflowId) : undefined;
  if (cached) return cached;
  const item = await transport.getWorkflow(workflowId);
  let parsed: WorkflowInputSpec[];
  if (item.definition && item.definition.inputs && typeof item.definition.inputs === 'object') {
    parsed = Object.entries(item.definition.inputs).map(([name, spec]) => ({
      name,
      type: spec?.type || 'string',
      required: Boolean(spec?.required),
      defaultValue: spec?.default != null ? String(spec.default) : '',
      description: spec?.description || ''
    }));
  } else {
    parsed = parseWorkflowInputsFromYaml(item.yamlContent);
  }
  workflowInputsCache.set(workflowId, parsed);
  return parsed;
}

function formatCompactTokens(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return '—';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(Math.round(n));
}

function formatUsd(cost: number | null | undefined): string {
  if (cost == null || !Number.isFinite(cost)) return '—';
  if (cost === 0) return '$0.00';
  if (cost < 0.01) return `$${cost.toFixed(4)}`;
  return `$${cost.toFixed(3)}`;
}

function formatPercentOrDash(ratio: number | null | undefined): string {
  if (ratio == null || !Number.isFinite(ratio)) return '—';
  return `${(ratio * 100).toFixed(1)}%`;
}

function formatMetricNumber(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return '—';
  const abs = Math.abs(v);
  if (abs === 0) return '0';
  if (abs >= 1000) return v.toFixed(1);
  if (abs >= 10) return v.toFixed(2);
  return Number(v.toFixed(4)).toString();
}

function formatSignedDelta(v: number | null | undefined): { text: string; cls: string } {
  if (v == null || !Number.isFinite(v)) return { text: '—', cls: '' };
  const sign = v > 0 ? '+' : '';
  const cls = v > 0 ? 'is-pos' : v < 0 ? 'is-neg' : '';
  return { text: `${sign}${formatMetricNumber(v)}`, cls };
}

function renderRoundKpiCell(round: WorkflowRoundAnalyticsItem): string {
  const keys = Array.from(new Set([
    ...Object.keys(round.metrics || {}),
    ...Object.keys(round.metricDeltas || {})
  ]));
  if (keys.length === 0) return '<span class="text-faint">—</span>';
  return keys.map(k => {
    const val = round.metrics?.[k];
    const delta = round.metricDeltas?.[k];
    const deltaInfo = delta !== undefined ? formatSignedDelta(delta) : null;
    return `<span class="wf-kpi-chip">${esc(k)}=${esc(formatMetricNumber(val))}${
      deltaInfo ? ` <span class="wf-kpi-delta ${deltaInfo.cls}">(${esc(deltaInfo.text)})</span>` : ''
    }</span>`;
  }).join('');
}

function renderRoundGainCell(round: WorkflowRoundAnalyticsItem): string {
  const entries = Object.entries(round.metricGainPerMillionTokens || {});
  if (entries.length === 0) return '<span class="text-faint">—</span>';
  return entries.map(([k, gain]) => {
    if (gain == null || !Number.isFinite(gain)) {
      return `<span class="wf-kpi-chip">${esc(k)}: —</span>`;
    }
    const deltaInfo = formatSignedDelta(gain);
    return `<span class="wf-kpi-chip">${esc(k)}: <span class="wf-kpi-delta ${deltaInfo.cls}">${esc(deltaInfo.text)}/1M</span></span>`;
  }).join('');
}

/**
 * 渲染工作流分轮 Token / Cache 命中率 / 估算成本 / KPI 增量与单位百万 Token 收益账本面板。
 */
export function renderWorkflowRoundAnalyticsHtml(
  analytics: WorkflowAnalyticsPayload | null | undefined,
  opts: {
    loading?: boolean;
    error?: string | null;
    refreshBtnId?: string;
    budgetExceededTriggered?: boolean;
  } = {}
): string {
  const refreshBtn = opts.refreshBtnId
    ? `<button type="button" class="btn btn-ghost btn-xs" id="${esc(opts.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`
    : '';

  if (opts.error) {
    return `
      <div class="wf-analytics-box">
        <div class="wf-analytics-head">
          <strong>分轮 Token / Cache / KPI 账本</strong>
          ${refreshBtn}
        </div>
        <div class="text-faint" style="font-size:11.5px;">读取账本失败：${esc(opts.error)}</div>
      </div>
    `;
  }

  if (!analytics) {
    return `
      <div class="wf-analytics-box">
        <div class="wf-analytics-head">
          <strong>分轮 Token / Cache / KPI 账本</strong>
          ${refreshBtn}
        </div>
        <div class="text-faint" style="font-size:11.5px;">${opts.loading ? '正在加载分轮 Token 与 KPI 收益账本…' : '暂无账本统计数据。'}</div>
      </div>
    `;
  }

  const rounds = Array.isArray(analytics.rounds) ? analytics.rounds : [];
  const overallCacheHit = analytics.totalInputTokens > 0
    ? analytics.totalCachedTokens / analytics.totalInputTokens
    : null;
  const totalTokens = (analytics.totalInputTokens || 0) + (analytics.totalOutputTokens || 0);

  const summaryHtml = `
    <div class="wf-analytics-summary">
      <span class="wf-analytics-stat" title="输入 ${analytics.totalInputTokens} / 输出 ${analytics.totalOutputTokens}">
        总 Token <strong>${esc(formatCompactTokens(totalTokens))}</strong>
        <span class="text-faint">(${esc(formatCompactTokens(analytics.totalInputTokens))} in / ${esc(formatCompactTokens(analytics.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${analytics.totalCachedTokens}">
        Cache 命中 <strong>${esc(formatPercentOrDash(overallCacheHit))}</strong>
        ${analytics.totalCachedTokens > 0 ? `<span class="text-faint">(${esc(formatCompactTokens(analytics.totalCachedTokens))})</span>` : ''}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${esc(formatUsd(analytics.totalEstimatedCostUsd))}</strong>
      </span>
      <span class="wf-analytics-stat">
        轮次 <strong>${rounds.length}</strong>
      </span>
      ${opts.budgetExceededTriggered ? '<span class="tag tag-warn">⚠ 已触发预算上限</span>' : ''}
    </div>
  `;

  const tableHtml = rounds.length > 0
    ? `
      <div class="wf-analytics-table-wrap">
        <table class="wf-analytics-table">
          <thead>
            <tr>
              <th>轮次</th>
              <th>步骤</th>
              <th>耗时</th>
              <th>Input / Output</th>
              <th>Cache 命中率</th>
              <th>估算成本</th>
              <th>KPI 指标 / 增量</th>
              <th>单位 1M Token 收益</th>
            </tr>
          </thead>
          <tbody>
            ${rounds.map(r => {
              const cpTitle = [
                r.startCheckpointId ? `起:${r.startCheckpointId}` : '',
                r.endCheckpointId ? `止:${r.endCheckpointId}` : ''
              ].filter(Boolean).join(' · ');
              const durText = r.durationSeconds != null && Number.isFinite(r.durationSeconds)
                ? formatDuration(r.durationSeconds)
                : '—';
              return `
                <tr>
                  <td class="mono" title="${esc(cpTitle || `第 ${r.roundIndex} 轮`)}">
                    <strong>R${r.roundIndex}</strong>
                    ${cpTitle ? '<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>' : ''}
                  </td>
                  <td class="mono">${r.stepExecutionCount}</td>
                  <td class="mono">${esc(durText)}</td>
                  <td class="mono" title="输入 ${r.inputTokens} / 输出 ${r.outputTokens}">${esc(formatCompactTokens(r.inputTokens))} / ${esc(formatCompactTokens(r.outputTokens))}</td>
                  <td class="mono" title="缓存 ${r.cachedTokens} / 总输入 ${r.inputTokens}">${esc(formatPercentOrDash(r.cacheHitRate))}${r.cachedTokens > 0 ? ` <span class="text-faint">(${esc(formatCompactTokens(r.cachedTokens))})</span>` : ''}</td>
                  <td class="mono">${esc(formatUsd(r.estimatedCostUsd))}</td>
                  <td>${renderRoundKpiCell(r)}</td>
                  <td>${renderRoundGainCell(r)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `
    : '<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>';

  const modelUsageHtml = Array.isArray(analytics.modelUsage) && analytics.modelUsage.length > 0
    ? `<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${analytics.modelUsage.map(m => `<span class="tag mono" title="${esc(`${m.adapterName}/${m.model} · ${m.stepExecutionCount} 步 · cache ${m.cachedTokens}`)}">${esc(m.model)}: ${esc(formatCompactTokens(m.inputTokens + m.outputTokens))} · ${esc(formatUsd(m.estimatedCostUsd))}</span>`).join('')}
      </div>`
    : '';

  return `
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${refreshBtn}
      </div>
      ${summaryHtml}
      ${tableHtml}
      ${modelUsageHtml}
    </div>
  `;
}
