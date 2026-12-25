import type { StructuredApiError } from '../types';
import { confirmAction, showToast } from '../utils';

export function isStaleRevisionError(err: unknown): err is StructuredApiError {
  if (!err || typeof err !== 'object') return false;
  const e = err as StructuredApiError;
  if (e.code === 'STALE_REVISION') return true;
  const msg = typeof e.message === 'string' ? e.message : '';
  return e.status === 409 && /STALE_REVISION|修订号已过期|expectedRevision/i.test(msg);
}

export function isWorkspaceDivergedError(err: unknown): err is StructuredApiError {
  if (!err || typeof err !== 'object') return false;
  const e = err as StructuredApiError;
  if (e.code === 'WORKSPACE_DIVERGED') return true;
  const msg = typeof e.message === 'string' ? e.message : '';
  return e.status === 409 && /WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(msg);
}

export async function handleStaleRevisionConflict(
  err: unknown,
  options: {
    actionLabel: string;
    onRefresh: () => Promise<void> | void;
  }
): Promise<boolean> {
  if (!isStaleRevisionError(err)) {
    return false;
  }

  const revParts: string[] = [];
  if (typeof err.expectedRevision === 'number') {
    revParts.push(`页面版本 r${err.expectedRevision}`);
  }
  if (typeof err.currentRevision === 'number') {
    revParts.push(`当前最新 r${err.currentRevision}`);
  }
  const revHint = revParts.length > 0 ? `（${revParts.join(' → ')}）` : '';
  const reasonHint = err.lastReason ? `\n最近变更原因：${err.lastReason}` : '';
  const message =
    `「${options.actionLabel}」已被拦截：工单修订号已过期${revHint}。` +
    `${reasonHint}\n\n为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;

  const shouldRefresh = await confirmAction(
    message,
    '修订号冲突（409 STALE_REVISION）',
    '刷新最新状态',
    false
  );
  if (shouldRefresh) {
    await options.onRefresh();
    showToast('已刷新至最新工单修订状态');
  }
  return true;
}

export async function handleWorkspaceDivergedConflict(
  err: unknown,
  options: {
    checkpointId: string;
    onForceRollback: () => Promise<void>;
  }
): Promise<boolean> {
  if (!isWorkspaceDivergedError(err)) {
    return false;
  }

  const files = Array.isArray(err.divergedFiles) ? err.divergedFiles : [];
  const previewFiles = files.slice(0, 12);
  const fileListText = previewFiles.length > 0
    ? `\n\n检测到分叉文件（${files.length} 个）：\n${previewFiles.map(f => `• ${f}`).join('\n')}${files.length > previewFiles.length ? `\n… 以及其余 ${files.length - previewFiles.length} 个文件` : ''}`
    : '';
  const fpHint = err.expectedFingerprint && err.currentFingerprint
    ? `\n预期指纹：${err.expectedFingerprint.slice(0, 12)} · 当前指纹：${err.currentFingerprint.slice(0, 12)}`
    : '';
  const message =
    `工作区在检查点 ${options.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。` +
    `${fpHint}${fileListText}\n\n如确认放弃上述分叉修改并强制回滚至 ${options.checkpointId}，请点击「强制回滚」。`;

  const confirmed = await confirmAction(
    message,
    '工作区分叉冲突（409 WORKSPACE_DIVERGED）',
    '强制回滚',
    true
  );
  if (confirmed) {
    await options.onForceRollback();
  }
  return true;
}
