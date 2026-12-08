import type { BoardPayload, FilterState, TagItem } from './types';

export function resolveDefaultAdapterName(state?: BoardPayload | null): string {
  const userEffective = state?.userConfig?.effectiveDefaultAdapter?.trim();
  if (userEffective) return userEffective;
  const configured = state?.config?.defaultAdapter?.trim();
  if (configured && configured !== 'auto') return configured;
  const available = state?.adapters?.find(a => a.isAvailable)?.name?.trim();
  if (available) return available;
  const first = state?.adapters?.[0]?.name?.trim();
  if (first) return first;
  return 'paseo';
}

export interface ColumnDef {
  key: string;
  title: string;
  dotColor: string;
  statuses: string[];
  collapsible?: boolean;
  columnClass?: string;
}

export const COLUMNS: ColumnDef[] = [
  { key: 'failed', title: '需介入', dotColor: 'var(--err)', statuses: ['Failed'], columnClass: 'column-urgent' },
  { key: 'plan_ready', title: '待批方案', dotColor: 'var(--warn)', statuses: ['PlanReady'], columnClass: 'column-plan' },
  { key: 'active', title: '执行中', dotColor: 'var(--accent)', statuses: ['Planning', 'Running', 'Waiting'] },
  { key: 'merge', title: '合并队列', dotColor: 'var(--cyan)', statuses: ['MergeQueued'] },
  { key: 'backlog', title: '待派发', dotColor: '#8c97ad', statuses: ['Queued', 'Blocked', 'Draft'] },
  { key: 'done', title: '已完成', dotColor: 'var(--ok)', statuses: ['Done', 'Cancelled'], collapsible: true }
];

export const STATUS_LABELS: Record<string, string> = {
  Draft: '草稿',
  Blocked: '等待前置',
  Queued: '排队就绪',
  Planning: '规划中',
  PlanReady: '待批方案',
  Running: '开发中',
  Waiting: '协作等待',
  MergeQueued: '等待合入',
  Done: '已完成',
  Failed: '需介入',
  Cancelled: '已撤销'
};

export const STAGE_COLORS: Record<string, string> = {
  Draft: '#59657d',
  Blocked: '#6b7280',
  Queued: '#8b95a9',
  Planning: '#a78bfa',
  PlanReady: '#f0ad3e',
  Running: '#5e8bff',
  Waiting: '#f97316',
  MergeQueued: '#22d3ee',
  Done: '#30c48d',
  Failed: '#f26874',
  Cancelled: '#64748b'
};

export const MESSAGE_KIND_LABELS: Record<string, string> = {
  Instruction: '紧急指令',
  Question: '提问确认',
  Reply: '回复',
  Notice: '提醒'
};

export function esc(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function shortHash(hash?: string | null): string {
  return hash ? hash.slice(0, 10) : '';
}

export function formatTime(iso?: string | null): string {
  if (!iso) return '-';
  return new Date(iso).toLocaleString('zh-CN', { hour12: false });
}

export function formatShortTime(iso: string): string {
  const d = new Date(iso);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${mm}-${dd} ${hh}:${mi}`;
}

export function formatClockTime(ms: number, includeDate: boolean): string {
  const d = new Date(ms);
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  if (!includeDate) {
    return `${hh}:${mi}`;
  }
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${mm}-${dd} ${hh}:${mi}`;
}

export function formatClockTimeWithSeconds(ms: number): string {
  const d = new Date(ms);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${mm}-${dd} ${hh}:${mi}:${ss}`;
}

export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  if (total < 60) return `${total}s`;
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  if (mins < 60) return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hours}h ${remMins}m` : `${hours}h`;
}

export function formatMsDuration(ms?: number | null): string {
  if (ms === null || ms === undefined || !Number.isFinite(ms)) return '';
  return formatDuration(Math.max(0, ms) / 1000);
}

export function formatCountdown(deadlineIso?: string | null): string {
  if (!deadlineIso) return '-';
  const diffSec = Math.round((new Date(deadlineIso).getTime() - Date.now()) / 1000);
  if (diffSec <= 0) return '已超时待唤醒';
  return `剩余 ${formatDuration(diffSec)}`;
}

interface ToastElement extends HTMLElement {
  _t?: number;
  _duration?: number;
  _hovered?: boolean;
  _wired?: boolean;
}

const TOAST_INFO_DURATION_MS = 4500;
const TOAST_ERROR_DURATION_MS = 10000;

function isLikelyErrorToast(msg: string): boolean {
  return /(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(msg);
}

export function showToast(msg: string, options?: { isError?: boolean; durationMs?: number }): void {
  const el = document.getElementById('toast') as ToastElement | null;
  if (!el) return;

  const isError = options?.isError ?? isLikelyErrorToast(msg);
  const durationMs = options?.durationMs ?? (isError ? TOAST_ERROR_DURATION_MS : TOAST_INFO_DURATION_MS);
  el._duration = durationMs;

  const clearTimer = () => {
    window.clearTimeout(el._t);
    el._t = undefined;
  };

  const scheduleHide = () => {
    clearTimer();
    el._t = window.setTimeout(() => {
      if (!el._hovered) {
        el.classList.add('hidden');
      }
    }, el._duration ?? TOAST_INFO_DURATION_MS);
  };

  if (!el._wired) {
    el._wired = true;
    el.addEventListener('mouseenter', () => {
      el._hovered = true;
      clearTimer();
    });
    el.addEventListener('mouseleave', () => {
      el._hovered = false;
      if (!el.classList.contains('hidden')) {
        scheduleHide();
      }
    });
  }

  el.classList.toggle('toast-error', isError);
  el.innerHTML = `<span class="toast-text">${esc(msg)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">✕</button>`;
  const closeBtn = el.querySelector<HTMLButtonElement>('.toast-close-btn');
  if (closeBtn) {
    closeBtn.onclick = () => {
      clearTimer();
      el._hovered = false;
      el.classList.add('hidden');
    };
  }

  el.classList.remove('hidden');
  if (!el._hovered) {
    scheduleHide();
  }
}

export function copyTextWithToast(text: string, label = '已复制'): void {
  if (!navigator.clipboard) {
    showToast(text);
    return;
  }
  void navigator.clipboard.writeText(text).then(() => showToast(`${label}：${text}`)).catch(() => showToast(text));
}

export interface FlatTagNode {
  tag: TagItem;
  depth: number;
  fullPath: string;
}

export function buildFlatTagTree(tags: TagItem[]): FlatTagNode[] {
  const byParent = new Map<number | null, TagItem[]>();
  const idSet = new Set(tags.map(t => t.id));
  for (const tag of tags) {
    const pid = tag.parentId && idSet.has(tag.parentId) ? tag.parentId : null;
    const list = byParent.get(pid) || [];
    list.push(tag);
    byParent.set(pid, list);
  }
  for (const list of byParent.values()) {
    list.sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
  }

  const result: FlatTagNode[] = [];
  const visited = new Set<number>();

  const walk = (parentId: number | null, depth: number, prefix: string) => {
    const children = byParent.get(parentId) || [];
    for (const tag of children) {
      if (visited.has(tag.id)) continue;
      visited.add(tag.id);
      const fullPath = prefix ? `${prefix} / ${tag.name}` : tag.name;
      result.push({ tag, depth, fullPath });
      walk(tag.id, depth + 1, fullPath);
    }
  };
  walk(null, 0, '');
  return result;
}

export function buildFilterParams(filter: FilterState, overrideIncludeArchived?: boolean): Record<string, unknown> {
  const params: Record<string, unknown> = {
    filterTerminalOnly: filter.filterTerminalOnly,
    includeChildTags: filter.includeChildTags,
    includeArchived: overrideIncludeArchived ?? false
  };

  const now = new Date();
  if (filter.timePreset === 'today') {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    params.fromUtc = start.toISOString();
  } else if (filter.timePreset === '7d') {
    params.fromUtc = new Date(now.getTime() - 7 * 86400_000).toISOString();
  } else if (filter.timePreset === '30d') {
    params.fromUtc = new Date(now.getTime() - 30 * 86400_000).toISOString();
  } else if (filter.timePreset === 'custom') {
    if (filter.customFrom) params.fromUtc = new Date(filter.customFrom).toISOString();
    if (filter.customTo) {
      const end = new Date(filter.customTo);
      end.setHours(23, 59, 59, 999);
      params.toUtc = end.toISOString();
    }
  }

  if (filter.search.trim()) {
    params.search = filter.search.trim();
  }
  if (filter.selectedTagId !== null) {
    params.tagIds = [filter.selectedTagId];
  }

  return params;
}

export function confirmAction(
  message: string,
  title = '确认操作',
  confirmLabel = '确定'
): Promise<boolean> {
  const modal = document.getElementById('confirmModal');
  const titleEl = document.getElementById('confirmModalTitle');
  const msgEl = document.getElementById('confirmModalMessage');
  const okBtn = document.getElementById('confirmModalOkBtn') as HTMLButtonElement | null;
  const cancelBtn = document.getElementById('confirmModalCancelBtn') as HTMLButtonElement | null;
  const closeBtn = document.getElementById('confirmModalCloseBtn') as HTMLButtonElement | null;

  if (!modal || !titleEl || !msgEl || !okBtn || !cancelBtn || !closeBtn) {
    return Promise.resolve(false);
  }

  titleEl.textContent = title;
  msgEl.textContent = message;
  okBtn.textContent = confirmLabel;
  modal.classList.remove('hidden');

  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (accepted: boolean) => {
      if (settled) return;
      settled = true;
      modal.classList.add('hidden');
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      closeBtn.onclick = null;
      modal.onclick = null;
      window.removeEventListener('keydown', onKeyDown, true);
      resolve(accepted);
    };

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        finish(false);
      }
    };

    okBtn.onclick = () => finish(true);
    cancelBtn.onclick = () => finish(false);
    closeBtn.onclick = () => finish(false);
    modal.onclick = (ev) => {
      if (ev.target === modal) finish(false);
    };
    window.addEventListener('keydown', onKeyDown, true);
    okBtn.focus();
  });
}

export interface PrecheckOutcomeDisplay {
  label: string;
  tagClass: string;
  boxClass: string;
}

export function describePrecheckOutcome(outcome?: string | null): PrecheckOutcomeDisplay {
  switch (outcome) {
    case 'Healthy':
      return { label: '✓ 健康跳过', tagClass: 'tag-hash', boxClass: 'is-healthy' };
    case 'Triggered':
      return { label: '⚡ 已触发建单', tagClass: 'tag-warn', boxClass: 'is-triggered' };
    case 'Failed':
      return { label: '✕ 检查失败', tagClass: 'tag-err', boxClass: 'is-failed' };
    default:
      return { label: '待首次检查', tagClass: '', boxClass: '' };
  }
}
