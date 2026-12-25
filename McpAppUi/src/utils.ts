import type { BoardPayload, FilterState, MergeFailureKind, TagItem } from './types';
import { svgIcon } from './utils/icons';
import { closeModal, openModal, registerModal } from './utils/modalManager';

export const SCOPE_REVISION_STATUS_LABELS: Record<string, string> = {
  Approved: '已批准',
  Pending: '待审批',
  Rejected: '已驳回',
  Superseded: '已失效/终态关闭'
};

export const MERGE_FAILURE_KIND_LABELS: Record<string, string> = {
  None: '无',
  RebaseConflict: '变基冲突',
  VerifyFailed: '验证失败',
  PushRejected: '推送被拒',
  WorkspaceInvalid: '工作区无效',
  InternalError: '内部异常',
  DeliveryVerificationFailed: '交付校验失败',
  TransientNetworkFailed: '纯网络抖动故障'
};

export interface ClassifiedMergeFailure {
  kind: MergeFailureKind;
  label: string;
  isTransientNetwork: boolean;
  hint: string;
}

export function classifyTaskMergeFailure(
  lastError?: string | null,
  events?: Array<{ kind: string; message: string }>
): ClassifiedMergeFailure | null {
  const errText = (lastError || '').trim();
  const latestFailEvent = events
    ?.slice()
    .reverse()
    .find(e => e.kind === 'MergeFailed' || e.kind === 'DeliveryMismatch');
  const combined = `${errText}\n${latestFailEvent?.message || ''}`;
  if (!combined.trim()) return null;

  if (
    /TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(
      combined
    )
  ) {
    return {
      kind: 'TransientNetworkFailed',
      label: MERGE_FAILURE_KIND_LABELS.TransientNetworkFailed,
      isTransientNetwork: true,
      hint: '远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。'
    };
  }
  if (/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(combined)) {
    return {
      kind: 'DeliveryVerificationFailed',
      label: MERGE_FAILURE_KIND_LABELS.DeliveryVerificationFailed,
      isTransientNetwork: false,
      hint: '交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。'
    };
  }
  if (/推送被拒|PUSH_REJECTED/i.test(combined)) {
    return {
      kind: 'PushRejected',
      label: MERGE_FAILURE_KIND_LABELS.PushRejected,
      isTransientNetwork: false,
      hint: '上游主干已推进导致推送被拒，需同步最新主干后重交卷。'
    };
  }
  if (/变基冲突|REBASE_CONFLICT/i.test(combined)) {
    return {
      kind: 'RebaseConflict',
      label: MERGE_FAILURE_KIND_LABELS.RebaseConflict,
      isTransientNetwork: false,
      hint: '合入主干时发生代码变基冲突，需解决冲突后重新验证提交。'
    };
  }
  if (/验证失败|VerifyFailed|测试失败/i.test(combined)) {
    return {
      kind: 'VerifyFailed',
      label: MERGE_FAILURE_KIND_LABELS.VerifyFailed,
      isTransientNetwork: false,
      hint: '合入前构建或测试验证未通过，需修复代码或测试后重新提交。'
    };
  }
  return null;
}

export function resolveDefaultAdapterName(state?: BoardPayload | null): string {
  const configured = state?.config?.defaultAdapter?.trim();
  if (configured && configured !== 'auto') return configured;
  const userEffective = state?.userConfig?.effectiveDefaultAdapter?.trim();
  if (userEffective) return userEffective;
  const available = state?.adapters?.find(a => a.isAvailable)?.name?.trim();
  if (available) return available;
  const first = state?.adapters?.[0]?.name?.trim();
  if (first) return first;
  return 'paseo';
}

export const STATUS_LABELS: Record<string, string> = {
  Draft: '草稿',
  Blocked: '等待前置',
  Queued: '排队就绪',
  Planning: '规划中',
  PlanReady: '待审核',
  Running: '开发中',
  Waiting: '协作等待',
  MergeQueued: '等待合入',
  Done: '已完成',
  Failed: '需介入',
  Cancelled: '已撤销'
};

export const STAGE_COLORS: Record<string, string> = {
  Draft: 'var(--text-faint)',
  Blocked: 'var(--text-muted)',
  Queued: 'var(--border-strong)',
  Planning: 'var(--purple)',
  PlanReady: 'var(--warn)',
  Running: 'var(--info)',
  Waiting: 'var(--orange)',
  MergeQueued: 'var(--cyan)',
  Done: 'var(--ok)',
  Failed: 'var(--err)',
  Cancelled: 'var(--text-faint)'
};

export const MESSAGE_KIND_LABELS: Record<string, string> = {
  Instruction: '紧急指令',
  Question: '提问确认',
  Reply: '回复',
  Notice: '提醒'
};

export function getTaskStatusLabel(status: string, waitKind?: string | null): string {
  if (status === 'Waiting' && waitKind === 'WorkflowApproval') {
    return '待审批';
  }
  if (status === 'Waiting' && waitKind === 'HumanAction') {
    return '待人工处理';
  }
  if (status === 'Waiting' && waitKind === 'UserPaused') {
    return '💤 已休眠';
  }
  return STATUS_LABELS[status] || status;
}

export function esc(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replace(/'/g, '&#39;');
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
  const iconHtml = isError
    ? `<span class="toast-icon toast-icon-err">${svgIcon('alert', 15)}</span>`
    : `<span class="toast-icon toast-icon-info">${svgIcon('check', 15)}</span>`;
  el.innerHTML = `${iconHtml}<span class="toast-text">${esc(msg)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${svgIcon('x', 13)}</button>`;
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
  const roundedEndIso = new Date(Math.ceil(now.getTime() / 60_000) * 60_000).toISOString();
  if (filter.timePreset === '24h') {
    const endMs = Math.ceil(now.getTime() / 60_000) * 60_000;
    params.fromUtc = new Date(endMs - 24 * 3600_000).toISOString();
    params.toUtc = new Date(endMs).toISOString();
  } else if (filter.timePreset === 'today') {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    params.fromUtc = start.toISOString();
    params.toUtc = roundedEndIso;
  } else if (filter.timePreset === '7d') {
    params.fromUtc = new Date(Math.ceil(now.getTime() / 60_000) * 60_000 - 7 * 86400_000).toISOString();
    params.toUtc = roundedEndIso;
  } else if (filter.timePreset === '30d') {
    params.fromUtc = new Date(Math.ceil(now.getTime() / 60_000) * 60_000 - 30 * 86400_000).toISOString();
    params.toUtc = roundedEndIso;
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

let activeConfirmFinish: ((accepted: boolean) => void) | null = null;
let confirmRegistered = false;

export function confirmAction(
  message: string,
  title = '确认操作',
  confirmLabel = '确定',
  danger = false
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

  if (activeConfirmFinish) {
    activeConfirmFinish(false);
  }

  if (!confirmRegistered) {
    confirmRegistered = true;
    registerModal({
      id: 'confirmModal',
      onClose: () => {
        activeConfirmFinish?.(false);
      }
    });
  }

  titleEl.textContent = title;
  msgEl.textContent = message;
  okBtn.textContent = confirmLabel;
  okBtn.className = danger ? 'btn btn-danger btn-sm' : 'btn btn-primary btn-sm';

  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (accepted: boolean) => {
      if (settled) return;
      settled = true;
      activeConfirmFinish = null;
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      closeBtn.onclick = null;
      closeModal('confirmModal');
      resolve(accepted);
    };

    activeConfirmFinish = finish;
    okBtn.onclick = () => finish(true);
    cancelBtn.onclick = () => finish(false);
    closeBtn.onclick = () => finish(false);
    openModal('confirmModal', { focusSelector: '#confirmModalOkBtn' });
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
