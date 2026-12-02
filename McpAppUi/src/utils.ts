import type { FilterState, TagItem } from './types';

export const COLUMNS = [
  { key: 'draft_blocked', title: '草稿 / 等待前置', statuses: ['Draft', 'Blocked'] },
  { key: 'queued', title: '排队就绪', statuses: ['Queued'] },
  { key: 'active', title: '规划 / 开发中', statuses: ['Planning', 'Running'] },
  { key: 'waiting', title: '协作等待中', statuses: ['Waiting'] },
  { key: 'plan_ready', title: '待批方案', statuses: ['PlanReady'] },
  { key: 'merge', title: '合并队列', statuses: ['MergeQueued'] },
  { key: 'done', title: '已完成', statuses: ['Done'] },
  { key: 'closed', title: '需介入 / 撤销', statuses: ['Failed', 'Cancelled'] }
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
  Planning: '#a77bff',
  PlanReady: '#f5b642',
  Running: '#4f8cff',
  Waiting: '#f97316',
  MergeQueued: '#22d3ee',
  Done: '#3bd189',
  Failed: '#ff6b78',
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

export function formatCountdown(deadlineIso?: string | null): string {
  if (!deadlineIso) return '-';
  const diffSec = Math.round((new Date(deadlineIso).getTime() - Date.now()) / 1000);
  if (diffSec <= 0) return '已超时待唤醒';
  return `剩余 ${formatDuration(diffSec)}`;
}

export function showToast(msg: string): void {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  window.clearTimeout((el as unknown as { _t?: number })._t);
  (el as unknown as { _t?: number })._t = window.setTimeout(() => el.classList.add('hidden'), 3200);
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

export function buildFilterParams(filter: FilterState): Record<string, unknown> {
  const params: Record<string, unknown> = {
    filterTerminalOnly: filter.filterTerminalOnly,
    includeChildTags: filter.includeChildTags,
    includeArchived: filter.includeArchived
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
