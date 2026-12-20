import type { BoardTransport } from '../transport';
import type { WorkflowInputSpec, WorkflowLibrarySummary } from '../types';
import { esc } from '../utils';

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
